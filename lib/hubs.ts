// Topic hubs: one curated guide page per subject, listing every post and free
// tool on it. Every published post belongs to exactly one hub (tests/refactor/
// hubs.spec.ts checks this). The copy is written from the posts themselves:
// each number appears in the post it is attributed to, with the same baseline.

export type HubPost = {
  slug: string;
  /** One line on what the reader learns, taken from the post's own content. */
  learn: string;
};

export type HubSection = {
  id: string;
  heading: string;
  /** One or two sentences of context before the list. */
  context: string;
  posts: HubPost[];
};

export type HubFaq = {
  id: string;
  q: string;
  /** Plain text. It is shown on the page and sent as FAQPage structured data. */
  a: string;
  /** The post the answer comes from. The page links to it. */
  postSlug: string;
};

/** The closing sentence is built from text and links. */
export type OfferPart = { text: string } | { href: string; label: string };

export type Hub = {
  slug: 'claude-code-cost' | 'ai-agent-reliability';
  href: string;
  /** Page title (the site name is added by createMetadata). */
  title: string;
  /** Short name used in "Part of: ..." lines on posts. */
  shortTitle: string;
  h1: string;
  /** Meta description, 50 to 160 characters. */
  description: string;
  intro: string;
  /** Post slugs for the "Start here" block, in reading order. */
  startHere: string[];
  sections: HubSection[];
  /** Hrefs of the /tools pages that belong to this hub. */
  tools: string[];
  faq: HubFaq[];
  offer: OfferPart[];
  ogStrip: string[];
};

const COST: Hub = {
  slug: 'claude-code-cost',
  href: '/claude-code-cost',
  title: 'Claude Code cost and the prompt cache',
  shortTitle: 'Claude Code cost and the prompt cache',
  h1: 'Claude Code cost and the prompt cache',
  description:
    'What a Claude Code session costs, what makes the prompt cache rebuild, and how to see it. My own logs, two posts and two free tools that run locally.',
  intro:
    'Claude Code sends the whole conversation with every request. The prompt cache lets the API read most of it at a small part of the normal price. When the cached copy is gone, the next request writes it again, and a long session pays for that write. These posts count what that cost me and what caused it. The numbers come from my own session logs, one user and one way of working, so check them against yours.',
  startHere: [
    'claude-code-prompt-cache-rebuild-cost',
    'claude-code-prompt-cache-rebuild-triggers',
  ],
  sections: [
    {
      id: 'what-it-costs',
      heading: 'What the rebuilds cost',
      context:
        'I priced every request in my own logs at list price and counted the ones that wrote the conversation into the cache again. The cache hit ratio looked fine the whole time, and the cost sat somewhere else.',
      posts: [
        {
          slug: 'claude-code-prompt-cache-rebuild-cost',
          learn:
            'Over 53 days, 1,119 prompt-cache rebuilds cost $4,612 at list price. That was 24% of what my sessions would have cost on the API. A second count gave 20.5%. It also covers the cause I got wrong the first time.',
        },
      ],
    },
    {
      id: 'what-triggers-them',
      heading: 'What triggers a rebuild',
      context:
        'This post goes through the triggers one by one. For each it says whether I measured it, whether Anthropic documents it, or whether I could not check it.',
      posts: [
        {
          slug: 'claude-code-prompt-cache-rebuild-triggers',
          learn:
            'What the "prompt cache has likely expired" message means, and the 7 triggers I checked in 30 days of my own logs. 486 of 502 messages sent after more than an hour away rebuilt the cache, and all 27 model switches did too.',
        },
      ],
    },
    {
      id: 'after-a-break',
      heading: 'Coming back after a break',
      context:
        'The long break was the most expensive trigger in my logs. This post counts what each return cost and how much work came after it.',
      posts: [
        {
          slug: 'claude-code-after-an-hour-idle-continue-compact-or-new-session',
          learn:
            'Over 60 days I came back to a session after more than an hour 1,484 times. The average rebuild cost $0.78 under 100k tokens of context and $6.06 at 600k and more. 238 rebuilds were followed by five requests or fewer.',
        },
      ],
    },
    {
      id: 'how-to-see-it',
      heading: 'How to see the cost while you work',
      context:
        'A session total does not say which message was expensive. This post is about putting the price on the screen before the message is sent.',
      posts: [
        {
          slug: 'claude-code-statusline-cost-next-message',
          learn:
            'A status line that shows the session cost at list price, the cost of the last request, a countdown to cache expiry, and a price in dollars when the cache is cold. It covers the fields Claude Code gives a status line and where the script is.',
        },
      ],
    },
  ],
  tools: ['/tools/claude-code-cache-rebuilds', '/tools/claude-code-statusline'],
  faq: [
    {
      id: 'what-is-a-rebuild',
      q: 'What is a prompt-cache rebuild in Claude Code?',
      a: 'It is a request that writes a large part of the conversation into the prompt cache again, because the cached copy expired or no longer matches. I count a request as a rebuild when it writes 50,000 tokens or more.',
      postSlug: 'claude-code-prompt-cache-rebuild-cost',
    },
    {
      id: 'how-much-do-rebuilds-cost',
      q: 'How much of Claude Code spend goes to cache rebuilds?',
      a: 'In my logs, 1,119 rebuilds over 53 days cost $4,612 at list price, which was 24% of all spend. A second 30-day run gave 20.5%. I am on a subscription, so none of these dollars were billed to me. They are what the same traffic costs on the API at public prices.',
      postSlug: 'claude-code-prompt-cache-rebuild-cost',
    },
    {
      id: 'is-a-high-hit-ratio-enough',
      q: 'Is a 97% cache hit ratio good enough?',
      a: 'The ratio was 97.5% in the first study and 98.3% in the second, and rebuilds still cost a fifth to a quarter of spend. The ratio counts tokens. A written token costs 40 times more than a read token on Opus 5.5.',
      postSlug: 'claude-code-prompt-cache-rebuild-cost',
    },
    {
      id: 'how-long-is-the-cache-kept',
      q: 'How long does Claude Code keep the prompt cache?',
      a: 'In my logs the main conversation always wrote with the one-hour lifetime, and subagents almost always wrote with the five-minute lifetime. Each read refreshes the entry, so the time counts from the last request.',
      postSlug: 'claude-code-prompt-cache-rebuild-triggers',
    },
    {
      id: 'does-switching-models-reset-the-cache',
      q: 'Does switching models in Claude Code reset the cache?',
      a: 'In my logs, yes. All 27 model changes inside a conversation were followed by a rebuild, with an average of 235k tokens written.',
      postSlug: 'claude-code-prompt-cache-rebuild-triggers',
    },
  ],
  offer: [
    {
      text: 'If rebuilds turn out to be a large share of an API bill, an ',
    },
    { href: '/llm-cost-teardown', label: 'LLM cost teardown' },
    { text: ' is where I would look at it with you.' },
  ],
  ogStrip: ['Own session logs', 'List-price dollars', 'Free tools'],
};

const RELIABILITY: Hub = {
  slug: 'ai-agent-reliability',
  href: '/ai-agent-reliability',
  title: 'Verifying what AI agents report as done',
  shortTitle: 'Verifying what AI agents report as done',
  h1: 'Verifying what AI agents report as done',
  description:
    'False greens in AI agents and how to check them: coding agents, agent pipelines, evals and hooks. Posts and free tools, all from my own runs.',
  intro:
    'When an AI agent says it is done, that is a claim. A false green is a success report with nothing behind it. These posts are what I measured, and what I got wrong, while checking those claims. I looked in three places: coding agents on my own machine, an agent pipeline I run alone, and the evals I used to judge them. Every number comes from my own runs.',
  startHere: [
    'what-is-a-false-green-ai-coding-agent',
    'proof-of-green-checks-every-done',
    'same-model-0-and-100-where-the-verifier-gap-actually-lives',
  ],
  sections: [
    {
      id: 'coding-agents',
      heading: 'Coding agents: did a test run before "done"?',
      context:
        'These posts come from one week of my own Claude Code and Codex sessions and the plugin I built to check them. The check I wrote was wrong more often than it was right, and the posts say how I found out.',
      posts: [
        {
          slug: 'what-is-a-false-green-ai-coding-agent',
          learn:
            'A false green is a success message with no passing run behind it. The three shapes it took in my sessions, and why "lying" is the wrong word.',
        },
        {
          slug: 'proof-of-green-checks-every-done',
          learn:
            'A rule flagged 315 of 948 completion claims in one week as unverified. Read one by one, 3 of 46 flags held up. The hand check was done by Claude, so treat that as rough.',
        },
        {
          slug: 'claude-code-stop-hook-test-after-last-edit',
          learn:
            'The hooks.json and the one rule behind it: a test run counts only if it ran after the last change to code. I run it silently, and the post says why.',
        },
        {
          slug: 'does-codex-cli-have-hooks',
          learn:
            "Codex CLI runs hooks at four points. It sends a shell command's output with no exit code, which changes how you judge a test run.",
        },
        {
          slug: 'audit-claude-code-codex-session-logs-locally',
          learn:
            'Where Codex and Claude Code keep their session logs, and a script that prints counts of "done" claims with and without a test run after the last edit. Nothing leaves your machine.',
        },
      ],
    },
    {
      id: 'self-checks',
      heading: 'Can a model check its own work?',
      context:
        'Small experiments on one model, with the hypotheses written before any data and the raw records public. They test what a self-check catches, what it costs and what does work.',
      posts: [
        {
          slug: 'same-model-0-and-100-where-the-verifier-gap-actually-lives',
          learn:
            'One model rejected all 50 planted bugs when it reviewed a single answer. On 12-step tasks it noticed an injected error in 8 of 70 runs, and all 45 wrong runs claimed success.',
        },
        {
          slug: 'enforced-checkpoint-0-of-40-silent-failures-vs-22-of-40',
          learn:
            'A check the agent cannot skip left 0 of 40 silent failures, against 22 of 40 with no check. The same check offered as an optional tool left 6 of 40 and cost 1.94x. One model, on a small synthetic task set.',
        },
        {
          slug: 'self-verification-cost-1-64x-and-caught-nothing',
          learn:
            'A "now check your answer" turn cost 1.64 times the baseline and caught nothing, because the model was right 98% of the time on the first try. Measure first-try accuracy before you buy a review step.',
        },
      ],
    },
    {
      id: 'evals',
      heading: 'Evals that can lie',
      context:
        'A number from an eval is only as honest as the instrument that produced it. These posts are about my own instruments going wrong.',
      posts: [
        {
          slug: 'nine-times-the-eval-tried-to-lie-to-me',
          learn:
            'Nine defects in my own eval, each of which would have changed a number I was about to publish. They range from a grader a script could forge to a comparison decided by noise.',
        },
        {
          slug: 'the-api-served-a-different-model-and-my-check-passed',
          learn:
            'I pinned one model id. A month later all 200 responses came back labelled with a different model, and my same-model check still passed. The check that would have caught it.',
        },
        {
          slug: 'the-calibration-ledger-58-runs-93-pass-n-is-small',
          learn:
            'An append-only ledger of about 58 autonomous runs at about 93% pass, and why it is early evidence and does not prove reliability.',
        },
        {
          slug: 'pre-registered-agent-eval-thresholds-before-the-run',
          learn:
            'I wrote five numeric pass and fail thresholds before the first run. Four were falsified and the fifth could not be decided. It also shows the test that stops the thresholds from moving afterwards.',
        },
      ],
    },
    {
      id: 'pipelines',
      heading: 'False greens in an agent pipeline',
      context:
        'These are the field reports that started the series. They come from a spec-driven pipeline I run alone, where the system said it had succeeded and the check behind it was missing, too narrow or one-sided. Read them in order.',
      posts: [
        {
          slug: 'six-false-greens-in-a-self-auditing-agent-pipeline',
          learn:
            'Six ways my autonomous dev loop reported success when nothing had landed, and the checks that caught each one by refusing to treat silence as success.',
        },
        {
          slug: 'permissive-parsing-is-a-false-green-factory',
          learn:
            "How a missing verdict in an agent's output was read as a pass. The fix is to read the last result block in the reply and stop when it is missing.",
        },
        {
          slug: 'qa-is-only-as-honest-as-its-coverage',
          learn:
            "A PR merged over a red CI job while my dev loop's QA said green, because QA ran only a curated subset. The fix was a second required check on the full suite.",
        },
        {
          slug: 'one-sided-contracts-break-agent-pipelines',
          learn:
            'A clean run was rejected because the agent wrote "success" and the checker accepts only three exact words. Both sides need the same list from one source.',
        },
        {
          slug: 'false-greens-three-structural-observations',
          learn:
            'The three design choices behind catching the six. Treat silence as failure, know what a run with no human watching takes away from an agent, and turn each incident into a test.',
        },
        {
          slug: 'the-arc-since-the-six-were-caught',
          learn:
            'After the six were fixed I added a check that reads the steps the agent took. A search step that ran but read nothing is flagged.',
        },
      ],
    },
  ],
  tools: [
    '/tools/agent-done-scorecard',
    '/tools/proof-of-green',
    '/tools/claude-code-stop-hook-test-check',
    '/tools/claude-code-codex-session-log-audit',
  ],
  faq: [
    {
      id: 'what-is-a-false-green',
      q: 'What is a false green in an AI coding agent?',
      a: 'A false green is a success message with nothing behind it. The agent writes "all tests pass" or "done", and no passing test run happened after its last change to the code.',
      postSlug: 'what-is-a-false-green-ai-coding-agent',
    },
    {
      id: 'do-agents-say-tests-pass-when-they-fail',
      q: 'Do AI coding agents say tests pass when they actually fail?',
      a: 'In my data, almost never in the plain sense. Over two months, 5 of 52 "tests pass" claims with a known next run were followed by a failure on the same code. Every one of the 5 was a run that was supposed to fail. The common case is a skipped rerun after a small change.',
      postSlug: 'what-is-a-false-green-ai-coding-agent',
    },
    {
      id: 'how-to-check-my-own-sessions',
      q: 'How do I check for false greens in my own sessions?',
      a: 'Take one session, find the agent\'s last "tests pass" or "done", and look for a test run after its last code edit. If there is none, read what the agent did instead. In my sessions the answer was usually a run in a form my parser could not read.',
      postSlug: 'what-is-a-false-green-ai-coding-agent',
    },
    {
      id: 'can-an-llm-verify-its-own-output',
      q: 'Can an LLM reliably verify its own output?',
      a: 'It depends on what it is verifying. In this study the model rejected all 50 planted bugs when reviewing a single short answer. Verifying its own multi-step work, it noticed an injected error in only 8 of 70 runs, and all 45 runs that ended wrong claimed success. That was one model on small tasks.',
      postSlug: 'same-model-0-and-100-where-the-verifier-gap-actually-lives',
    },
    {
      id: 'does-a-checking-tool-help',
      q: 'Does giving the agent a tool that checks its work help?',
      a: 'It helped, and less than forcing it. Used as an optional tool, silent failures fell from 22 of 40 to 6 of 40, at 1.94x the cost. Forced on every call, none remained, at the cost of no check. That was one model on a synthetic task set.',
      postSlug: 'enforced-checkpoint-0-of-40-silent-failures-vs-22-of-40',
    },
  ],
  offer: [
    { text: "For coding agents on your developers' machines I do a paid " },
    { href: '/session-log-review', label: 'session log review' },
    { text: ', and for agents running in production there is the ' },
    { href: '/audit', label: 'audit' },
    { text: '.' },
  ],
  ogStrip: ['Own runs', 'Checks and hooks', 'Free tools'],
};

export const HUBS: Hub[] = [COST, RELIABILITY];

export function getHub(slug: string): Hub | undefined {
  return HUBS.find(h => h.slug === slug);
}

/** Every post slug a hub lists, in reading order. */
export function hubPostSlugs(hub: Hub): string[] {
  return hub.sections.flatMap(s => s.posts.map(p => p.slug));
}

/** The hub a post belongs to, or undefined for a post no hub lists. */
export function hubForPost(slug: string): Hub | undefined {
  return HUBS.find(h => hubPostSlugs(h).includes(slug));
}
