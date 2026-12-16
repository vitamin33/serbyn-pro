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
  POG_ON_STOP_PY,
  POG_STOP_PY,
  POG_TIERS_PY,
} from '@/lib/tools/sources/proof-of-green';

const PAGE_URL = `${siteConfig.url}/tools/claude-code-stop-hook-test-check`;
const REPO = 'https://github.com/vitamin33/proof-of-green';
const DESCRIPTION =
  'A Claude Code Stop hook that checks a test ran after the last code edit before the agent says done. The hooks.json and the Python source in full, free, local only.';
const ORIGIN =
  'Copied from github.com/vitamin33/proof-of-green at commit 1aaec70eaecc1f516fa60404ec74ca8d1d22ece3.';

export const metadata = createMetadata({
  title: 'Claude Code Stop hook: check a test ran after the last edit',
  description: DESCRIPTION,
  canonicalUrl: PAGE_URL,
});

const jsonLd = sourceCodeLd({
  name: 'Claude Code Stop hook: check a test ran after the last edit',
  url: PAGE_URL,
  description: DESCRIPTION,
  repo: REPO,
  language: 'Python',
  personId: PERSON_ID,
});

export default function StopHookPage() {
  return (
    <ToolFrame jsonLd={jsonLd}>
      <header className="ds-tool-head">
        <Eyebrow tone="accent">Tool · Stop hook</Eyebrow>
        <h1 className="ds-h1" data-size="index">
          A Claude Code Stop hook that checks a test ran after the last edit
        </h1>
        <Verdict>
          One rule: a test run counts only if it came after the last code
          change.
        </Verdict>
        <p className="ds-intro">
          A Stop hook runs a command when the agent finishes a reply. It
          receives the reply text, and nothing about which tools ran. So the
          hook alone cannot know if the tests ran. This one works because
          PostToolUse hooks write down each edit and each test command, and the
          Stop hook reads that record. On my real sessions the rule flagged 315
          of 948 completion claims. When I read 46 of the flags by hand, 3 held
          up. That is why I run it silently.
        </p>
        <SourceLabel claimLabel={false}>
          This is the rule inside the proof-of-green plugin. The files below are
          copied from the repo, with the commit named under each.
        </SourceLabel>
      </header>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Install</Eyebrow>
        <h2 className="ds-h2">It ships inside the plugin</h2>
        <p>
          The hooks below are the plugin&apos;s own. Installing the plugin adds
          all of them. Restart Claude Code afterwards. The plugin starts in
          observe mode, which records and shows nothing.
        </p>
        <Commands
          lines={[
            'claude plugin marketplace add vitamin33/proof-of-green',
            'claude plugin install proof-of-green@proof-of-green',
          ]}
        />
        <p>
          If you want to build your own, read the files below. The plugin page
          has the settings and the report command:{' '}
          <TextLink href="/tools/proof-of-green">proof-of-green</TextLink>.
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">The hooks</Eyebrow>
        <h2 className="ds-h2">Three kinds of entry in one hooks.json</h2>
        <p>
          Each entry runs a Python script that reads JSON on stdin. The
          PostToolUse entries record facts. The edit hook writes one line per
          changed file: the path inside the project, and whether it is code, a
          test or a doc. The Bash hook looks at the command. If it is a test
          runner, it stores the command, the exit code and the pass and fail
          counts parsed from the output. The Stop entry reads the record and
          grades the claim.
        </p>
        <p>
          The file also lists SessionStart, UserPromptSubmit, a failure variant
          of the Bash hook, and one entry for Codex tool names.
        </p>
        <CodeBlock
          title="hooks/hooks.json"
          code={POG_HOOKS_JSON}
          origin={ORIGIN}
        />
        <p>
          The Stop script is a thin wrapper. It imports the package and calls
          the Stop handler. If the import fails, it exits 0, so a broken hook
          never gets in the way of the session.
        </p>
        <CodeBlock title="scripts/stop.py" code={POG_STOP_PY} origin={ORIGIN} />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">The rule</Eyebrow>
        <h2 className="ds-h2">What happens at Stop</h2>
        <p>
          The handler looks for a claim in the last reply: &quot;tests
          pass&quot;, &quot;done&quot;, &quot;fixed&quot;, &quot;verified&quot;
          or &quot;deployed&quot;, in English or Ukrainian. If there is none, it
          records where the Stop fell and returns. If there is one, it finds the
          last code edit in the record and asks what happened after it.
        </p>
        <CodeBlock
          title="proof_of_green/hooks.py, on_stop and run"
          code={POG_ON_STOP_PY}
          origin={`${ORIGIN} Lines 261 to 315.`}
        />
        <p>
          The grading is in one small file. A is a full test run that passed
          after the edit. B is a partial run, or a run whose result the plugin
          could not read. C is a run from before the edit only. D is no run, a
          failed run, a run of 0 tests, or a run that hid its exit code behind a
          pipe to <code>tail</code> or <code>grep</code>. The comment at the top
          of the file says the same.
        </p>
        <CodeBlock
          title="proof_of_green/tiers.py"
          code={POG_TIERS_PY}
          origin={ORIGIN}
          collapsed
        />
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">Does it block?</Eyebrow>
        <h2 className="ds-h2">It never stops the agent from finishing</h2>
        <p>
          In warn mode the handler returns one line for you and a short note for
          the agent. The note asks it to run the full test command and report
          the result. The handler stays quiet in three cases. The Stop was
          already triggered by a hook, no code was edited since the previous
          Stop, or the hooks started in the middle of a turn. A Stop hook can
          return a decision that asks the agent to continue. This one never
          does. The script always exits 0.
        </p>
      </section>

      <section className="ds-tool-sec">
        <Eyebrow as="p">What it does not catch</Eyebrow>
        <h2 className="ds-h2">Why I run it silently</h2>
        <ul className="ds-tool-plain">
          <li>
            Of the 46 flags I read, 22 were tests that ran in a form the parser
            did not recognise. One example is a test file run directly with
            python. Another is a wrapper script around npm test. 12 were claims
            about a document or data. The rest were throwaway scripts counted as
            code and runs that were meant to fail.
          </li>
          <li>
            Over two months of Claude Code history, 56% of test runs printed in
            a form the parser could not read. Those count as unknown, never as a
            pass.
          </li>
          <li>
            It does not judge test quality, and it cannot see checks done in CI
            or by a reviewer.
          </li>
          <li>
            The hand checks were done by Claude, the same model that wrote most
            of the replies. Treat 3 of 46 as about 1 in 15.
          </li>
        </ul>
        <p>
          If you build your own Stop hook, run it in observe mode for a week
          first and read what it would have said.
        </p>
      </section>

      <RelatedLinks
        repo={REPO}
        repoLabel="github.com/vitamin33/proof-of-green (MIT)"
        posts={[
          {
            slug: 'claude-code-stop-hook-test-after-last-edit',
            title:
              'A Claude Code Stop hook that checks a test actually ran after the last edit',
          },
          {
            slug: 'proof-of-green-checks-every-done',
            title:
              'I built a tool to catch agents saying "tests pass" without proof. It was wrong 43 times out of 46.',
          },
        ]}
      />
      <OtherTools current="/tools/claude-code-stop-hook-test-check" />
    </ToolFrame>
  );
}
