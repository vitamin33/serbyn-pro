import '@/styles/tools.css';
import { Eyebrow, SourceLabel, TextLink, Verdict } from '@/components/ds';
import {
  CodeBlock,
  Commands,
  OtherTools,
  RelatedLinks,
  sourceCodeLd,
  ToolFrame,
} from '@/components/tools/tool-page-parts';
import { createMetadata, PERSON_ID, siteConfig } from '@/lib/seo';
import {
  ANALYZE_CACHE_PY,
  STATUSLINE_INSTALL_SH,
  STATUSLINE_SH,
  SUBAGENT_STATUSLINE_SH,
} from '@/lib/tools/sources/claude-code-statusline';

const PAGE_URL = `${siteConfig.url}/tools/claude-code-statusline`;
const REPO = 'https://github.com/vitamin33/claude-code-statusline';
const DESCRIPTION =
  'A free Claude Code status line that shows the prompt-cache countdown, the price of the next message and what a session costs. Install command and full source, MIT licensed.';
const ORIGIN =
  'Copied from github.com/vitamin33/claude-code-statusline at commit 7c5c85f5d557ec9064a97fa9a66f70a6f8e6a4f7.';

export const metadata = createMetadata({
  title: 'Claude Code status line with a cache countdown and cost',
  description: DESCRIPTION,
  canonicalUrl: PAGE_URL,
});

const jsonLd = sourceCodeLd({
  name: 'claude-code-statusline',
  url: PAGE_URL,
  description: DESCRIPTION,
  repo: REPO,
  language: 'Shell',
  personId: PERSON_ID,
});

const SETTINGS = `"statusLine":         { "type": "command", "command": "~/.claude/statusline.sh", "refreshInterval": 60, "hideVimModeIndicator": true },
"subagentStatusLine": { "type": "command", "command": "~/.claude/subagent-statusline.sh" }`;

export default function StatuslinePage() {
  return (
    <ToolFrame jsonLd={jsonLd}>
      <header className="ds-tool-head">
        <Eyebrow tone="accent">Tool · Status line</Eyebrow>
        <h1 className="ds-h1" data-size="index">
          A Claude Code status line that shows the cache countdown and what the
          next message costs
        </h1>
        <Verdict>
          My cache hit ratio was 97.5%. Rebuilds still cost 24% of spend.
        </Verdict>
        <p className="ds-intro">
          claude-code-statusline is a status line for Claude Code. It shows how
          long the prompt cache will last, and when the cache has expired it
          shows the price of the next message in dollars. I built it after
          counting 68,700 of my own requests. The cache hit ratio was 97.5%, and
          1,119 cache rebuilds still cost $4,612 at list price, which was 24% of
          everything my sessions would have cost on the API. It is free and runs
          as two shell scripts.
        </p>
        <SourceLabel claimLabel={false}>
          Dollars are API list prices. I am on a subscription, so none of them
          were billed to me. They are what the same traffic would cost on the
          API.
        </SourceLabel>
      </header>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Install</Eyebrow>
        <h2 className="ds-h2">Clone it and run install.sh</h2>
        <p>
          You need <code>bash</code>, <code>jq</code> and Claude Code 2.1 or
          newer. It works on macOS and Linux.
        </p>
        <Commands
          lines={[
            'git clone https://github.com/vitamin33/claude-code-statusline',
            'cd claude-code-statusline && ./install.sh',
          ]}
        />
        <p>
          The installer copies both scripts to <code>~/.claude</code>, backs up
          the previous ones and your <code>settings.json</code>, and sets the
          two entries below. Open a new Claude Code session, or wait for the
          next refresh. <code>refreshInterval</code> keeps the countdown and the
          clock moving while a session is idle.
        </p>
        <CodeBlock
          title="settings.json entries written by install.sh"
          code={SETTINGS}
        />
        <CodeBlock
          title="install.sh"
          code={STATUSLINE_INSTALL_SH}
          origin={ORIGIN}
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What you see</Eyebrow>
        <h2 className="ds-h2">The cache segments</h2>
        <p>
          The status line has up to four lines. These are the segments about the
          cache and the cost. The full list of segments is in the{' '}
          <TextLink href={`${REPO}#what-each-number-means`} external>
            README
          </TextLink>
          .
        </p>
        <ul className="ds-tool-plain">
          <li>
            <code>cache 98%</code> is the lifetime share of input tokens served
            from the cache. <code>req 98%</code> is the same for the last
            request. It turns yellow under 50%, which means that request paid to
            rebuild the prefix.
          </li>
          <li>
            <code>ttl59m</code> is how long a pause can last before the next
            message re-caches. It turns yellow under 5 minutes.
          </li>
          <li>
            <code>cache ❄ cold · next msg ≈$6.59</code> shows when the cache
            has expired, and what the next message will cost to rebuild. It uses
            the write rate of the cache&apos;s own lifetime, 2 times the input
            price for 1 hour and 1.25 times for 5 minutes.
          </li>
          <li>
            <code>last $0.08</code> is the cost of the last request, so you see
            what one message costs at this context size. <code>$294.66</code>{' '}
            style numbers are the session cost at API list price.
          </li>
          <li>
            A warning line appears when a model switch will re-cache a big
            context, and on a 1M window the context bar turns yellow at 300k
            tokens and red at 500k.
          </li>
          <li>
            It also reads the other live Claude Code sessions on the machine,
            for the account spend per hour and for sessions on the same
            checkout. Every session leaves a small file in{' '}
            <code>~/.claude/cache/statusline_sessions/</code>.
          </li>
        </ul>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">The scripts</Eyebrow>
        <h2 className="ds-h2">Both files, in full</h2>
        <p>
          Everything comes from the JSON that Claude Code pipes to the status
          line. The script runs in about 100 ms. It writes only under{' '}
          <code>~/.claude/cache/</code>, and anything older than 7 days is
          deleted. The subagent script draws one row per subagent: what it is
          doing, model, tokens as a share of its context, elapsed time and
          status. A running subagent whose token count has not moved for 6 ticks
          is marked <code>stalled?</code>.
        </p>
        <CodeBlock
          title="subagent-statusline.sh"
          code={SUBAGENT_STATUSLINE_SH}
          origin={ORIGIN}
        />
        <CodeBlock
          title="statusline.sh"
          code={STATUSLINE_SH}
          origin={ORIGIN}
          collapsed
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Measure first</Eyebrow>
        <h2 className="ds-h2">The analysis script that came before it</h2>
        <p>
          The repo has the Python script I used for the count. It reads{' '}
          <code>~/.claude/projects/**/*.jsonl</code>, takes one usage record per
          request and prices it at the public list rates. Edit the prices in the
          file when they change. If you prefer not to install anything, the{' '}
          <TextLink href="/tools/claude-code-cache-rebuilds">
            cache rebuild checker
          </TextLink>{' '}
          does the same count in your browser.
        </p>
        <Commands
          lines={[
            'python3 analyze_cache.py',
            'python3 analyze_cache.py --since 2026-08-01 --causes',
            'python3 analyze_cache.py --split 2026-09-21',
          ]}
        />
        <CodeBlock
          title="analyze_cache.py"
          code={ANALYZE_CACHE_PY}
          origin={ORIGIN}
          collapsed
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What it did for me</Eyebrow>
        <h2 className="ds-h2">It showed the price. The habit stayed.</h2>
        <p>
          Three days after I added the warnings, the numbers were inside the
          daily noise. Two months later, rebuilds per request had not changed,
          and I still come back to big sessions after an hour about 17 times a
          day. A warning I can see did not change the habit. What I find useful
          is the price on the screen. I now know that &quot;ok continue&quot; in
          an old session costs about $3 before any work starts.
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What it does not do</Eyebrow>
        <h2 className="ds-h2">The limits</h2>
        <ul className="ds-tool-plain">
          <li>
            It is built from one user&apos;s way of working: long sessions, big
            contexts and many subagents. Someone who clears the session every
            hour will see a different picture.
          </li>
          <li>
            The dollars are list price. On a subscription they are a measure of
            load, and I did not check how they map to the usage limits.
          </li>
          <li>
            The causes of a rebuild are a rule applied to timestamps and model
            names. The logs do not record why the cache missed.
          </li>
          <li>
            The README says model switches were 24% of the rebuild cost in my
            first study. I later found that number was too high, because
            subagents on another model were counted as switches. The{' '}
            <TextLink href="/blog/claude-code-prompt-cache-rebuild-cost">
              cost post
            </TextLink>{' '}
            has the correction.
          </li>
        </ul>
      </section>

      <RelatedLinks
        repo={REPO}
        repoLabel="github.com/vitamin33/claude-code-statusline (MIT)"
        posts={[
          {
            slug: 'claude-code-prompt-cache-rebuild-cost',
            title: '24% of my Claude Code spend was prompt-cache rebuilds',
          },
          {
            slug: 'claude-code-prompt-cache-rebuild-triggers',
            title:
              'Claude Code "prompt cache has likely expired": what triggers the rebuild',
          },
        ]}
      />
      <OtherTools current="/tools/claude-code-statusline" />
    </ToolFrame>
  );
}
