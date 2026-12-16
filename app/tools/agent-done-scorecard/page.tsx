import '@/styles/tools.css';
import { Eyebrow, SourceLabel, TextLink, Verdict } from '@/components/ds';
import { Scorecard } from '@/components/tools/scorecard';
import { resultEmailsConfigured } from '@/lib/newsletter-subscribe';
import { createMetadata, PERSON_ID, siteConfig } from '@/lib/seo';
import {
  BANDS,
  FIXES,
  MAX_POINTS,
  NOT_A_BENCHMARK,
  QUESTIONS,
} from '@/lib/tools/scorecard';

const PAGE_URL = `${siteConfig.url}/tools/agent-done-scorecard`;
const DESCRIPTION =
  'Twelve questions about how your team checks what AI coding agents report as done. You get a score, a band and the three fixes that matter most for your answers. Nothing is sent unless you ask.';

// Re-rendered hourly so the email wording follows the environment.
export const revalidate = 3600;

export const metadata = createMetadata({
  title: "Can you trust your agent's 'done'?",
  description: DESCRIPTION,
  canonicalUrl: PAGE_URL,
});

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: "Can you trust your agent's 'done'? A self-check",
  url: PAGE_URL,
  description: DESCRIPTION,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Any (runs in the browser)',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@id': PERSON_ID },
};

// One link per post. Some posts back more than one question.
const SOURCE_POSTS = Array.from(
  new Map(
    QUESTIONS.map(q => [FIXES[q.id].post.href, FIXES[q.id].post])
  ).values()
);

export default function AgentDoneScorecardPage() {
  const resultEmails = resultEmailsConfigured();
  return (
    <div className="ds-tool">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="ds-wrap ds-tool-wrap">
        <header className="ds-tool-head">
          <Eyebrow tone="accent">Tool · Agent reliability</Eyebrow>
          <h1 className="ds-h1" data-size="index">
            Can you trust your agent&apos;s &lsquo;done&rsquo;?
          </h1>
          <Verdict>
            Twelve questions. A score and three fixes, right away.
          </Verdict>
          <p className="ds-intro">
            A false green is a success message with nothing behind it. The agent
            writes &ldquo;done&rdquo; or &ldquo;tests pass&rdquo; and the work
            was never checked. This page asks how your team checks that claim,
            for coding agents like Claude Code and Codex and for agents in
            production. Each question comes from a failure I measured on my own
            systems.
          </p>
          <SourceLabel claimLabel={false}>
            Your answers stay in this tab. The only request the page can make is
            the optional email form at the end.
          </SourceLabel>
        </header>

        <Scorecard resultEmails={resultEmails} />

        <section className="ds-tool-sec">
          <Eyebrow as="p">How the score is built</Eyebrow>
          <h2 className="ds-h2">A checklist from my own failures</h2>
          <p>{NOT_A_BENCHMARK}</p>
          <p>
            Each of the {QUESTIONS.length} questions gets 0 to 3 points. The
            best answer is 3. The total is out of {MAX_POINTS} and is rescaled
            to 100. The bands start at {BANDS.map(b => b.from).join(', ')}. The
            three fixes are the questions where you lost the most points. A
            question counts for more when its failure reached a merge or a
            record that people trust. I set those priorities by hand from the
            posts, and they only order the fixes. They do not change the score.
          </p>
          <p>
            The questions assume code reads what the agent returns. If you have
            no such step, some questions will not fit well. Pick the closest
            answer.
          </p>
          <p>
            The failures behind the questions are written up, with the numbers,
            in these posts.
          </p>
          <ul className="ds-tool-plain">
            {SOURCE_POSTS.map(p => (
              <li key={p.href}>
                <TextLink href={p.href}>{p.title}</TextLink>
              </li>
            ))}
          </ul>
        </section>

        <section className="ds-tool-sec">
          <Eyebrow as="p">More</Eyebrow>
          <h2 className="ds-h2">Other free tools, and your own sessions</h2>
          <p>
            The other free checks are on the{' '}
            <TextLink href="/tools">tools page</TextLink>. If you want the same
            counts from your own team&apos;s sessions, see{' '}
            <TextLink href="/session-log-review">
              the session log review
            </TextLink>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
