'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Eyebrow, TextLink, Verdict, buttonProps } from '@/components/ds';
import { track } from '@/lib/analytics';
import {
  FIXES,
  NOT_A_BENCHMARK,
  QUESTIONS,
  bandFor,
  decodeAnswers,
  encodeAnswers,
  isComplete,
  resultText,
  scoreAnswers,
  selectFixes,
} from '@/lib/tools/scorecard';

// Everything runs in the visitor's tab. The answers live in component state
// and, once the result shows, in the URL hash (#r=...) so the result can be
// shared or revisited. The hash never goes to a server. The only request this
// component can make is the optional email form, and it sends the address, the
// score, the band and up to three fix ids. Never the answers.

const HASH_KEY = '#r=';
const TOOL = 'agent-done-scorecard';

type Sending = 'idle' | 'sending' | 'done' | 'error';

export function Scorecard({ resultEmails }: { resultEmails: boolean }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    QUESTIONS.map(() => null)
  );
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState<Sending>('idle');
  const [emailed, setEmailed] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const tracked = useRef(false);

  // A shared or revisited link: #r= and one digit per question.
  useEffect(() => {
    const h = window.location.hash;
    if (!h.startsWith(HASH_KEY)) return;
    const decoded = decodeAnswers(h.slice(HASH_KEY.length));
    if (decoded) {
      setAnswers(decoded);
      setShown(true);
    }
  }, []);

  const answered = answers.filter(a => a !== null).length;
  const complete = isComplete(answers);
  const score = scoreAnswers(answers);
  const band = bandFor(score);
  const fixIds = selectFixes(answers);

  function choose(q: number, o: number) {
    setAnswers(prev => prev.map((a, i) => (i === q ? o : a)));
    setShown(false);
    setCopied('idle');
  }

  function showResult() {
    if (!complete) return;
    setShown(true);
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}${HASH_KEY}${encodeAnswers(answers)}`
    );
    if (!tracked.current) {
      tracked.current = true;
      track('tool_used', { tool: TOOL });
    }
    requestAnimationFrame(() =>
      resultRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    );
  }

  function startOver() {
    setAnswers(QUESTIONS.map(() => null));
    setShown(false);
    setCopied('idle');
    setSending('idle');
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${window.location.search}`
    );
    window.scrollTo({ top: 0 });
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(
        resultText(answers, window.location.href)
      );
      setCopied('ok');
    } catch {
      setCopied('fail');
    }
  }

  async function onEmail(e: FormEvent) {
    e.preventDefault();
    setSending('sending');
    try {
      const res = await fetch('/api/scorecard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, score, band: band.id, fixes: fixIds }),
      });
      if (!res.ok) {
        setSending('error');
        return;
      }
      const data = (await res.json()) as { emailed?: boolean };
      setEmailed(Boolean(data.emailed));
      setSending('done');
      setEmail('');
      track('newsletter_subscribe', { location: 'tool_scorecard' });
    } catch {
      setSending('error');
    }
  }

  const heading = resultEmails
    ? 'Email me this result'
    : 'Get the next field report by email';

  return (
    <div className="ph-no-capture" data-tool={TOOL}>
      <div className="ds-sc-progress">
        <p className="ds-tool-cap" role="status" data-testid="sc-progress">
          {answered} of {QUESTIONS.length} answered
        </p>
        <div className="ds-tool-progress" aria-hidden="true">
          <span style={{ width: `${(answered / QUESTIONS.length) * 100}%` }} />
        </div>
      </div>

      <form
        className="ds-sc-form"
        onSubmit={e => {
          e.preventDefault();
          showResult();
        }}
      >
        {QUESTIONS.map((q, qi) => (
          <fieldset key={q.id} className="ds-sc-q" data-testid={`sc-q-${q.id}`}>
            <legend>
              <span className="ds-sc-num">
                {String(qi + 1).padStart(2, '0')}
              </span>
              {q.text}
            </legend>
            <div className="ds-sc-opts">
              {q.options.map((o, oi) => {
                const id = `sc-${q.id}-${oi}`;
                return (
                  <label key={id} htmlFor={id} className="ds-sc-opt">
                    <input
                      id={id}
                      type="radio"
                      name={`sc-${q.id}`}
                      value={oi}
                      checked={answers[qi] === oi}
                      onChange={() => choose(qi, oi)}
                      data-testid={id}
                    />
                    <span>{o.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}

        <div className="ds-tool-actions">
          <button
            type="submit"
            disabled={!complete}
            data-testid="sc-show"
            {...buttonProps()}
          >
            Show my result
          </button>
          {!complete && (
            <span className="ds-tool-status">
              Answer all {QUESTIONS.length} questions to see it.
            </span>
          )}
        </div>
      </form>

      {shown && complete && (
        <div
          className="ds-tool-result"
          data-testid="sc-result"
          ref={resultRef}
          tabIndex={-1}
        >
          <div className="ds-tool-headline">
            <div>
              <Eyebrow as="p" tone="claim">
                Your score
              </Eyebrow>
              <p className="ds-tool-share" data-testid="sc-score">
                {score}
                <span className="ds-sc-of"> / 100</span>
              </p>
            </div>
            <div>
              <Verdict>
                <span data-testid="sc-band">{band.name}</span>
              </Verdict>
              <div
                className="ds-tool-bar"
                role="img"
                aria-label={`${score} out of 100`}
              >
                <span style={{ width: `${score}%` }} />
              </div>
              <p className="ds-tool-cap" style={{ marginTop: 10 }}>
                {band.text}
              </p>
            </div>
          </div>

          <section className="ds-tool-sec">
            <Eyebrow as="p" tone="accent">
              What to change
            </Eyebrow>
            <h2 className="ds-h2">
              {fixIds.length
                ? `Your ${fixIds.length === 1 ? 'fix' : `${fixIds.length} fixes`}, most valuable first`
                : 'No gaps in these answers'}
            </h2>
            {fixIds.length === 0 && (
              <p>
                Every answer got full points. The checklist has nothing more to
                add. Keep measuring your own false-green rate, because the list
                only covers the failures I have measured.
              </p>
            )}
            <ol className="ds-tool-fixes" data-testid="sc-fixes">
              {fixIds.map((id, i) => {
                const f = FIXES[id];
                return (
                  <li
                    key={id}
                    className="ds-tool-fix"
                    data-top={i === 0}
                    data-fix={id}
                  >
                    <p className="ds-tool-fix-tag">{f.tag}</p>
                    <div>
                      <p>{f.text}</p>
                      <p className="ds-tool-cap" style={{ marginTop: 8 }}>
                        From:{' '}
                        <TextLink href={f.post.href}>{f.post.title}</TextLink>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <p className="ds-tool-warn">{NOT_A_BENCHMARK}</p>

          <div className="ds-tool-actions" style={{ marginTop: 24 }}>
            <button
              type="button"
              onClick={copyResult}
              data-testid="sc-copy"
              {...buttonProps({ variant: 'secondary' })}
            >
              Copy result
            </button>
            <button
              type="button"
              onClick={startOver}
              {...buttonProps({ variant: 'secondary' })}
            >
              Start over
            </button>
            <span className="ds-tool-status" role="status">
              {copied === 'ok' && 'Copied. The link in it opens this result.'}
              {copied === 'fail' &&
                'The browser blocked copying. The address bar link opens this result.'}
            </span>
          </div>

          <section className="ds-tool-sec" aria-labelledby="sc-email-h">
            <Eyebrow as="p">Optional</Eyebrow>
            <h2 className="ds-h2" id="sc-email-h">
              {heading}
            </h2>
            <p>
              {resultEmails
                ? 'I will send this score and these fixes to your inbox. '
                : ''}
              This also subscribes you to False Green, my newsletter, 1-2 emails
              a month. Only the address, the score, the band and the fix names
              are sent. Your answers stay in this tab.
            </p>
            {sending === 'done' ? (
              <p className="ds-field-done" role="status" data-testid="sc-done">
                <span aria-hidden="true">✓</span>
                {emailed
                  ? 'sent, and you are subscribed to False Green.'
                  : 'subscribed to False Green.'}
              </p>
            ) : (
              <form className="ds-field" onSubmit={onEmail}>
                <label htmlFor="sc-email" className="sr-only">
                  Email
                </label>
                <input
                  id="sc-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  data-testid="sc-email"
                />
                <button
                  className="ds-btn"
                  type="submit"
                  disabled={sending === 'sending'}
                  data-testid="sc-send"
                >
                  {sending === 'sending'
                    ? 'sending…'
                    : resultEmails
                      ? 'Email me'
                      : 'Subscribe'}
                </button>
                {sending === 'sending' && (
                  <span className="ds-field-scan" aria-hidden="true" />
                )}
              </form>
            )}
            {sending === 'error' && (
              <p className="ds-field-err" role="alert">
                something went wrong, try again.
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
