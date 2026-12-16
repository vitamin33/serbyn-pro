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
import { POG_AUDIT_PY } from '@/lib/tools/sources/proof-of-green';

const PAGE_URL = `${siteConfig.url}/tools/claude-code-codex-session-log-audit`;
const REPO = 'https://github.com/vitamin33/proof-of-green';
const DESCRIPTION =
  'One command reads your local Claude Code and Codex session logs. It prints counts of how often the agent said done and how often a test ran after its last edit. Free, nothing leaves your machine.';
const ORIGIN =
  'Copied from github.com/vitamin33/proof-of-green at commit 1aaec70eaecc1f516fa60404ec74ca8d1d22ece3.';

export const metadata = createMetadata({
  title: 'Audit Claude Code and Codex session logs locally',
  description: DESCRIPTION,
  canonicalUrl: PAGE_URL,
});

const jsonLd = sourceCodeLd({
  name: 'Claude Code and Codex session log audit',
  url: PAGE_URL,
  description: DESCRIPTION,
  repo: REPO,
  language: 'Python',
  personId: PERSON_ID,
});

const SAMPLE = `proof-of-green audit, local history since 2026-10-04 (counts only, nothing uploaded)

  Claude Code    sessions   51  turns  4144  edit turns  505  claims  588  no fresh test run  294 (50%)  would warn  52  then failed   2
  Codex          sessions   27  turns  1120  edit turns  249  claims  639  no fresh test run  154 (24%)  would warn  63  then failed  11

  claims with no test run after the last code edit: 448 of 1227 (37%)
  would-warn cases: 115; of those, the next test run on the same code failed: 13
  test runs: 6403, output not parsed: 3851 (60%)`;

export default function SessionLogAuditPage() {
  return (
    <ToolFrame jsonLd={jsonLd}>
      <header className="ds-tool-head">
        <Eyebrow tone="accent">Tool · Local audit command</Eyebrow>
        <h1 className="ds-h1" data-size="index">
          Audit your Claude Code and Codex session logs in one command
        </h1>
        <Verdict>
          In my history, 448 of 1,227 claims had no test run after the last
          edit. 3 of 46 such flags held up.
        </Verdict>
        <p className="ds-intro">
          Claude Code and Codex already keep a log of every session on your
          laptop. This script reads those logs and prints one block of counts.
          They show how often the agent said &quot;done&quot;, &quot;fixed&quot;
          or &quot;tests pass&quot;, and how often a test ran after its last
          code change. It needs Python 3.9 and nothing else, makes no network
          calls, and takes under a minute for two months of history.
        </p>
        <SourceLabel claimLabel={false}>
          The block holds counts and 6-character hashes of project folders. No
          prompt, reply, command, file name or code appears in it. Tested on
          macOS and Linux. Windows is untested.
        </SourceLabel>
      </header>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Run it</Eyebrow>
        <h2 className="ds-h2">Three commands</h2>
        <p>
          Run this on your own machine. Pick <code>--since</code> so that it
          covers at least a few hundred claims. Below that the percentages jump
          around.
        </p>
        <Commands
          lines={[
            'git clone https://github.com/vitamin33/proof-of-green',
            'cd proof-of-green',
            'python3 analysis/audit.py --since 2026-09-01 --out audit.txt',
          ]}
        />
        <p>
          <code>audit.txt</code> is the block. It is safe to share.
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Where the logs are</Eyebrow>
        <h2 className="ds-h2">Two folders on your laptop</h2>
        <p>
          Claude Code writes one folder per project under{' '}
          <code>~/.claude/projects</code>, and one <code>.jsonl</code> file per
          session. Codex writes each session as a <code>.jsonl</code> file, one
          JSON event per line, under <code>~/.codex/sessions</code>. Archived
          Codex sessions are in <code>~/.codex/archived_sessions</code>. Both
          hold every tool call the agent made, so you can check after the fact
          what it ran before it said &quot;done&quot;.
        </p>
        <p>
          I only read the Codex fields from my own sessions on one version of
          Codex, so the format may change. I did not compare it with the
          official docs.
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">The script</Eyebrow>
        <h2 className="ds-h2">audit.py, in full</h2>
        <p>
          <code>audit.py</code> runs two parsers from the same repo,{' '}
          <TextLink href={`${REPO}/blob/main/analysis/backfill.py`} external>
            analysis/backfill.py
          </TextLink>{' '}
          for Claude Code and{' '}
          <TextLink
            href={`${REPO}/blob/main/analysis/backfill_codex.py`}
            external
          >
            analysis/backfill_codex.py
          </TextLink>{' '}
          for Codex. It then prints the block. The two parsers are longer, so
          they stay in the repo. You can read all three before you run anything.
        </p>
        <CodeBlock
          title="analysis/audit.py"
          code={POG_AUDIT_PY}
          origin={ORIGIN}
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What it prints</Eyebrow>
        <h2 className="ds-h2">The block from my own history</h2>
        <p>
          This is real output from my sessions since 2026-10-04. If you have
          only one of the two agents installed, the other row says no data and
          the totals cover the one you have.
        </p>
        <Commands lines={[SAMPLE]} />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">How to read it</Eyebrow>
        <h2 className="ds-h2">Each number, in plain words</h2>
        <ul className="ds-tool-plain">
          <li>
            Edit turns are replies in which the agent changed code. Test files
            and docs do not count.
          </li>
          <li>
            Claims are replies that end with &quot;done&quot;,
            &quot;fixed&quot;, &quot;verified&quot;, &quot;deployed&quot; or
            &quot;tests pass&quot;, in English or Ukrainian. In a sample of 30,
            the detection found a real claim 26 times, so a few wrong hits are
            in the count.
          </li>
          <li>
            No fresh test run means that after the agent&apos;s last code
            change, no test command ran before the claim. It is a flag, and only
            a flag. In my history about 1 in 15 such flags held up when read by
            hand.
          </li>
          <li>
            Would warn is the subset where the plugin, in warn mode, would have
            shown the agent a one-line notice.
          </li>
          <li>
            Then failed is the stricter signal. The agent claimed, and the next
            test run on the same code failed. Read those by hand first. In my
            history most were runs that were meant to fail, like a mutation
            check or a new test written to fail first.
          </li>
          <li>
            Output not parsed is how much the tool could not read. In the block
            above, which covers both agents, that was 60% of test runs. A run
            the parser cannot read counts as unknown, never as a pass. This is
            the main reason the flags are so often wrong.
          </li>
        </ul>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What it does not catch</Eyebrow>
        <h2 className="ds-h2">It tells you where to look</h2>
        <ul className="ds-tool-plain">
          <li>
            It does not judge test quality. A weak suite that passes counts as a
            pass.
          </li>
          <li>
            It misses claims phrased in other ways, and checks done outside the
            session, in CI or by a reviewer.
          </li>
          <li>
            It does not know what reached production. A claim with no test run
            can still be correct, and a passing run can still ship a bug.
          </li>
          <li>
            My numbers are one engineer with a review step around the agents. I
            do not know what a team of 5 to 20 developers without that step
            would see.
          </li>
        </ul>
        <p>
          If you lead a team and want a one-page read of your developers&apos;
          blocks, see <TextLink href="/audit">the audit</TextLink>.
        </p>
      </section>

      <RelatedLinks
        repo={REPO}
        repoLabel="github.com/vitamin33/proof-of-green, analysis/ and docs/AUDIT.md"
        posts={[
          {
            slug: 'audit-claude-code-codex-session-logs-locally',
            title:
              'How to see Codex logs and Claude Code session logs, and audit them locally in one command',
          },
          {
            slug: 'proof-of-green-checks-every-done',
            title:
              'I built a tool to catch agents saying "tests pass" without proof. It was wrong 43 times out of 46.',
          },
          {
            slug: 'does-codex-cli-have-hooks',
            title:
              'Does Codex CLI have hooks? What they send, and what they leave out',
          },
        ]}
      />
      <OtherTools current="/tools/claude-code-codex-session-log-audit" />
    </ToolFrame>
  );
}
