// The free tools library. One entry per tool page under /tools. The hub page,
// the sitemap and llms.txt read from this list.

export type ToolGroup = 'reliability' | 'cost';

export type LibraryEntry = {
  slug: string;
  name: string;
  /** One line: the job the tool does. */
  job: string;
  /** What it is, for example "Claude Code plugin". */
  kind: string;
  /** Where it runs. */
  runsWhere: string;
  /** Public repository, or null when the tool has none. */
  repo: string | null;
  /** Slugs of the related posts under /blog. */
  posts: string[];
  href: string;
  group: ToolGroup;
};

export const GROUPS: { id: ToolGroup; title: string; blurb: string }[] = [
  {
    id: 'reliability',
    title: 'Check that done means done',
    blurb:
      'Tools that compare what an agent said with what it ran before it said it.',
  },
  {
    id: 'cost',
    title: 'See where the spend goes',
    blurb: 'Tools that read your own session logs and price what they find.',
  },
];

const POG_REPO = 'https://github.com/vitamin33/proof-of-green';
const STATUSLINE_REPO = 'https://github.com/vitamin33/claude-code-statusline';

export const LIBRARY: LibraryEntry[] = [
  {
    slug: 'agent-done-scorecard',
    name: "Can you trust your agent's 'done'?",
    job: 'Twelve questions on how your team checks what an agent reports as finished, with the three fixes that matter most for your answers.',
    kind: 'Self-check',
    runsWhere: 'In your browser. Answers stay on the page.',
    repo: null,
    posts: ['what-is-a-false-green-ai-coding-agent'],
    href: '/tools/agent-done-scorecard',
    group: 'reliability',
  },
  {
    slug: 'proof-of-green',
    name: 'proof-of-green',
    job: 'Records edits and test runs, then checks each "done" or "tests pass" against them.',
    kind: 'Claude Code plugin',
    runsWhere: 'On your machine. No network calls.',
    repo: POG_REPO,
    posts: [
      'proof-of-green-checks-every-done',
      'what-is-a-false-green-ai-coding-agent',
      'does-codex-cli-have-hooks',
    ],
    href: '/tools/proof-of-green',
    group: 'reliability',
  },
  {
    slug: 'claude-code-stop-hook-test-check',
    name: 'Stop hook: was a test run after the last edit?',
    job: 'The rule behind proof-of-green, with the hooks and the grading code in full.',
    kind: 'Stop hook',
    runsWhere: 'In Claude Code, when a reply ends',
    repo: POG_REPO,
    posts: [
      'claude-code-stop-hook-test-after-last-edit',
      'proof-of-green-checks-every-done',
    ],
    href: '/tools/claude-code-stop-hook-test-check',
    group: 'reliability',
  },
  {
    slug: 'claude-code-codex-session-log-audit',
    name: 'Session log audit for Claude Code and Codex',
    job: 'Reads your local session logs and prints one block of counts: claims, and test runs after the last edit.',
    kind: 'Local audit command',
    runsWhere: 'On your machine. Prints counts only.',
    repo: POG_REPO,
    posts: [
      'audit-claude-code-codex-session-logs-locally',
      'proof-of-green-checks-every-done',
    ],
    href: '/tools/claude-code-codex-session-log-audit',
    group: 'reliability',
  },
  {
    slug: 'claude-code-cache-rebuilds',
    name: 'Cache rebuild cost checker',
    job: 'Counts the prompt-cache rebuilds in your Claude Code logs and prices them.',
    kind: 'Browser tool',
    runsWhere: 'In your browser. Nothing is uploaded.',
    repo: STATUSLINE_REPO,
    posts: [
      'claude-code-prompt-cache-rebuild-cost',
      'claude-code-prompt-cache-rebuild-triggers',
    ],
    href: '/tools/claude-code-cache-rebuilds',
    group: 'cost',
  },
  {
    slug: 'claude-code-statusline',
    name: 'claude-code-statusline',
    job: 'A status line with a cache countdown, the price of the next message and session cost.',
    kind: 'Status line',
    runsWhere: 'In your terminal, inside Claude Code',
    repo: STATUSLINE_REPO,
    posts: [
      'claude-code-prompt-cache-rebuild-cost',
      'claude-code-prompt-cache-rebuild-triggers',
    ],
    href: '/tools/claude-code-statusline',
    group: 'cost',
  },
];

export function entriesIn(group: ToolGroup): LibraryEntry[] {
  return LIBRARY.filter(e => e.group === group);
}
