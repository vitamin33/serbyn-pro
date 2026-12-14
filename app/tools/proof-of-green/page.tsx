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
  POG_HOOKS_JSON,
  POG_PLUGIN_JSON,
  POG_REPORT_COMMAND,
} from '@/lib/tools/sources/proof-of-green';

const PAGE_URL = `${siteConfig.url}/tools/proof-of-green`;
const REPO = 'https://github.com/vitamin33/proof-of-green';
const DESCRIPTION =
  'proof-of-green is a free Claude Code plugin that checks each "done" or "tests pass" against the test runs that really happened. Install command and full source. Local only.';
const ORIGIN =
  'Copied from github.com/vitamin33/proof-of-green at commit 1aaec70eaecc1f516fa60404ec74ca8d1d22ece3.';

export const metadata = createMetadata({
  title: 'proof-of-green: a Claude Code plugin that checks "done"',
  description: DESCRIPTION,
  canonicalUrl: PAGE_URL,
});

const jsonLd = sourceCodeLd({
  name: 'proof-of-green',
  url: PAGE_URL,
  description: DESCRIPTION,
  repo: REPO,
  language: 'Python',
  personId: PERSON_ID,
});

export default function ProofOfGreenPage() {
  return (
    <ToolFrame jsonLd={jsonLd}>
      <header className="ds-tool-head">
        <Eyebrow tone="accent">Tool · Claude Code plugin</Eyebrow>
        <h1 className="ds-h1" data-size="index">
          proof-of-green: check that &quot;done&quot; had a test run behind it
        </h1>
        <Verdict>
          In one week, 3 of 46 flags held up. I keep it for the record.
        </Verdict>
        <p className="ds-intro">
          proof-of-green is a Claude Code plugin that records which files the
          agent edited and which test commands it ran. When the agent says
          &quot;done&quot;, &quot;fixed&quot; or &quot;tests pass&quot;, the
          plugin checks that claim against the record. In one week of my own
          sessions the agents made 948 such claims and my rule flagged 315 as
          unverified. I read 46 of those flags by hand with the full session
          open, and 3 held up. It is free, it runs on your machine and it makes
          no network calls.
        </p>
        <SourceLabel claimLabel={false}>
          Numbers are from my own week, 2026-10-04 to 10-11. The hand checks
          were done by Claude, so read 3 of 46 as about 1 in 15.
        </SourceLabel>
      </header>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Install</Eyebrow>
        <h2 className="ds-h2">Two commands</h2>
        <p>
          The plugin is not in the plugin directory yet. The repo is its own
          marketplace, so you install from GitHub. You need <code>python3</code>{' '}
          3.9 or newer.
        </p>
        <Commands
          lines={[
            'claude plugin marketplace add vitamin33/proof-of-green',
            'claude plugin install proof-of-green@proof-of-green',
          ]}
        />
        <p>
          Restart Claude Code after the install, including sessions that are
          already open. The plugin starts in observe mode. It records and says
          nothing. To turn on the one-line warning, run this and restart again.
        </p>
        <Commands
          lines={[
            `echo '{"mode": "warn"}' | claude plugin configure proof-of-green@proof-of-green --values-stdin`,
          ]}
        />
        <p>
          Updating, uninstalling and installing from a local clone are in{' '}
          <TextLink href={`${REPO}/blob/main/docs/INSTALL.md`} external>
            docs/INSTALL.md
          </TextLink>
          .
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">How it works</Eyebrow>
        <h2 className="ds-h2">
          A record, then a check at the end of the reply
        </h2>
        <p>
          Small hooks write down what happens in the session. One records each
          file the agent edits. Another records each shell command that looks
          like a test run, with its exit code and the pass and fail counts. A
          third runs when the agent finishes a reply. It looks for a claim in
          the reply, in English or Ukrainian, and grades it against the record.
        </p>
        <p>
          The grade depends on what happened after the last edit to code. A full
          test run that passed is A. A partial run that passed is B. Test runs
          only from before the edit are C. No run, a failed run, a run of 0
          tests or a run whose exit code was hidden is D. In warn mode the
          plugin speaks only for C and D, and only when the agent edited code in
          that turn. It shows you one line and asks the agent once to run the
          full test command.
        </p>
        <p>
          &quot;Code&quot; has a narrow meaning. It is a file the agent changed
          with Edit, Write or MultiEdit, or by a shell command that writes a
          file, inside the folder the session started in. Test files and docs do
          not count. The rule is shown in full on the{' '}
          <TextLink href="/tools/claude-code-stop-hook-test-check">
            Stop hook page
          </TextLink>
          .
        </p>
        <CodeBlock
          title="hooks/hooks.json"
          code={POG_HOOKS_JSON}
          origin={ORIGIN}
        />
        <p>
          The same file registers the hooks in Codex. The last PostToolUse entry
          matches Codex tool names. I wrote up what Codex sends, and what it
          leaves out, in{' '}
          <TextLink href="/blog/does-codex-cli-have-hooks">
            Does Codex CLI have hooks?
          </TextLink>
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">The report</Eyebrow>
        <h2 className="ds-h2">/proof-of-green:report</h2>
        <p>
          The plugin adds one slash command. It prints how often claims in the
          latest session were backed by a test run after the last edit. Pass{' '}
          <code>--all</code> for every recorded session. It also tells you if
          the current session is not being recorded.
        </p>
        <CodeBlock
          title="commands/report.md"
          code={POG_REPORT_COMMAND}
          origin={ORIGIN}
        />
        <p>The README shows this output for a small test repo.</p>
        <Commands
          lines={[
            'turns with code edits      6 of 9',
            'claims by type             done 2, fixed 3, tests_pass 4',
            'evidence tiers             A 4  B 2  C 1  D 2',
            'warnings issued            2',
          ]}
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">The manifest</Eyebrow>
        <h2 className="ds-h2">Two settings</h2>
        <p>
          <code>mode</code> is <code>observe</code> or <code>warn</code>.{' '}
          <code>test_command</code> is your project&apos;s full test command,
          for example <code>make ci</code>. A run that contains it counts as a
          full run.
        </p>
        <CodeBlock
          title=".claude-plugin/plugin.json"
          code={POG_PLUGIN_JSON}
          origin={ORIGIN}
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Your data</Eyebrow>
        <h2 className="ds-h2">What it stores and where</h2>
        <p>
          One JSONL file per session, in the plugin&apos;s own data folder under{' '}
          <code>~/.claude/plugins/data</code>. The files hold parsed facts only:
          the command, the exit code, the counts. The project is stored as a
          short hash of its folder path. Raw tool output and your prompt text
          are never stored, and the plugin never opens the conversation
          transcript. To delete everything, delete that folder.
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What it does not catch</Eyebrow>
        <h2 className="ds-h2">The limits I know about</h2>
        <ul className="ds-tool-plain">
          <li>
            It does not judge test quality. A weak suite that passes counts as a
            pass.
          </li>
          <li>
            It misses some false claims on purpose. Claim detection is tuned so
            a wrong warning is rare. In a sample of 30, it found a real claim 26
            times.
          </li>
          <li>
            It cannot see checks done outside the session, in CI or by a
            reviewer.
          </li>
          <li>
            As a warning it was wrong far more often than right. Of 46 flags
            read by hand, 22 were tests that ran in a form the parser did not
            recognise. 12 were claims about a document or data, where a test run
            is the wrong proof.
          </li>
          <li>
            The week is one engineer with a review step around the agents. A
            team without one would get a different picture.
          </li>
        </ul>
      </section>

      <RelatedLinks
        repo={REPO}
        repoLabel="github.com/vitamin33/proof-of-green (MIT)"
        posts={[
          {
            slug: 'proof-of-green-checks-every-done',
            title:
              'I built a tool to catch agents saying "tests pass" without proof. It was wrong 43 times out of 46.',
          },
          {
            slug: 'what-is-a-false-green-ai-coding-agent',
            title: "What is a false green in an AI coding agent's work?",
          },
          {
            slug: 'does-codex-cli-have-hooks',
            title:
              'Does Codex CLI have hooks? What they send, and what they leave out',
          },
        ]}
      />
      <OtherTools current="/tools/proof-of-green" />
    </ToolFrame>
  );
}
