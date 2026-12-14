// ─────────────────────────────────────────────────────────────────────────
// Canonical facts for serbyn.io — the SINGLE source of publishable numbers,
// claims, prices, and their honest source-labels. Nothing quantified should be
// hard-coded in a component; import it from here so the whole site stays
// consistent (one canonical set) and every claim carries its context label.
//
// SOURCE-LABEL RULE: every quantified claim carries `label`:
//   - self-built systems  → "systems I designed and built" / "on <system>, a
//                            system I designed and built"
//   - employment results  → "as engineer at <employer>" / "in an employed role"
//   - own-platform savings → "on my own platform"
// ─────────────────────────────────────────────────────────────────────────

export const CONTACT = {
  name: 'Vitalii Serbyn',
  role: 'Agentic Systems Architect',
  email: 'serbyn.vitalii@gmail.com',
  booking: 'https://calendly.com/serbyn-vitalii/consulting',
  github: 'https://github.com/vitamin33',
  linkedin: 'https://www.linkedin.com/in/vitalii-serbyn-b517a083',
  company: 'Easelect LTD', // UK LTD — see VS-TODO:company-spelling
  location: 'Kyiv, Ukraine',
} as const;

// Freshness cue — bump when content is materially refreshed. Today: 2026-12.
export const UPDATED = 'December 2026';

// Proof-of-method artifacts (home §04). GATED: a card renders only when its
// artifact is real. The sample report is a build-time file check for
// public/sample-audit-report.pdf; the walkthrough renders only when the Loom URL
// below is set. No placeholders — see components/site/proof-of-method.tsx.
export const PROOF_LOOM_URL: string | undefined = undefined; // [VS-TODO:loom]

// Trust chips shown under the hero CTA.
export const TRUST_CHIPS = [
  'Fixed-scope audits',
  'Read-only by default',
  'NDA on request',
  'US/UK/EU remote',
] as const;

// ── Quantified results (each carries an inline source-label per R2) ──────────
export interface Claim {
  value: string;
  caption: string;
  label: string;
}

export const RESULTS: Claim[] = [
  {
    value: '18+',
    caption: 'mature agents (27 total)',
    label: 'on Ascend, a system I designed and built',
  },
  {
    value: '1,178',
    caption: 'automated tests',
    label: 'on Ascend, a system I designed and built',
  },
  {
    value: '101',
    caption: 'logged pipeline runs · 0.94 pass rate',
    label: 'on DW, a system I designed and built',
  },
  {
    value: '-58%',
    caption: 'LLM bill: $82 → $34 / month',
    label: 'on my own platform — small bill, same levers scale with spend',
  },
  {
    value: '100M+',
    caption: 'app downloads · Google Play Editor’s Choice (Top 100)',
    label: 'as engineer, in an employed role',
  },
  {
    value: '80–90%',
    caption: 'RPC cost reduction on a Web3 platform',
    label: 'as engineer, in an employed role',
  },
];

// ── Systems I designed and built (Home §4) ───────────────────────────────────
export interface BuiltSystem {
  id: string;
  name: string;
  tagline: string;
  metric: Claim; // one hard metric, labeled
  repo?: string; // undefined → VS-TODO placeholder
  repoTodo?: string;
  linkLabel?: string; // overrides the default "View on GitHub" link text
}

export const SYSTEMS: BuiltSystem[] = [
  {
    id: 'ascend',
    name: 'Ascend',
    tagline:
      'Multi-agent orchestration daemon: trust-tiered L0–L4 execution, policy gates, budget guards, and audit logging across live projects.',
    metric: {
      value: '1,178 tests',
      caption: '6-provider LLM fallback · 18+ mature agents (27 total)',
      label: 'a system I designed and built',
    },
    repo: 'https://github.com/vitamin33/ascend-core',
  },
  {
    id: 'dw',
    name: 'DW',
    tagline:
      'Autonomous spec-driven development pipeline: a spec goes in, working change comes out, gated by acceptance checks before it lands.',
    metric: {
      value: '101 runs · 0.94 pass',
      caption: 'logged runs, methodology defined',
      label: 'a system I designed and built',
    },
    // No public repo yet — the card links to /methodology instead of showing a
    // placeholder. [VS-TODO:dw-github] set `repo` to auto-render a GitHub link.
    repo: undefined,
  },
  {
    id: 'crest',
    name: 'Crest',
    tagline:
      'Content marketing engine: a research engine that ranks topics, drafting with editorial and fabrication checks, tiered multi-model routing, and publishing to LinkedIn and X.',
    // crest approved_facts fact-crest-content-scale, as_of 2026-08-17:
    // 1,455 generated (never "shipped"), 109 published
    metric: {
      value: '109 published',
      caption: '1,455 posts generated · as of Aug 2026',
      label: 'a system I designed and built',
    },
    repo: 'https://usecrest.io',
    linkLabel: 'Visit usecrest.io',
  },
];

// ── Offers / pricing (canonical — publish exactly) ───────────────────────────
export interface Offer {
  id: string;
  name: string;
  price: string;
  terms: string;
  summary: string;
  href: string;
}

export const OFFERS: Offer[] = [
  {
    id: 'audit',
    name: 'AI Agent Production-Readiness Audit',
    price: '$3,500',
    terms: 'flat · ~2 weeks · fixed scope',
    summary:
      'A ground-truth read on whether your agents are safe to run in production: trajectory evals, false-green metering, evidence-binding gaps, and a prioritized fix list.',
    href: '/audit',
  },
  {
    id: 'llm-cost-teardown',
    name: 'LLM Cost Teardown',
    price: 'from $2,000',
    terms: '~1 week',
    summary:
      'A line-by-line teardown of where your LLM spend goes and the six levers that bring it down — without lowering output quality.',
    href: '/llm-cost-teardown',
  },
  {
    id: 'fractional',
    name: 'Fractional AI Architect',
    price: 'from $4,000/mo',
    terms: '~1 day/week · 3-month minimum',
    summary:
      'Ongoing architectural ownership of your agent platform: reliability, cost, and the gated rollout discipline to keep both in line as you scale.',
    href: '/fractional',
  },
];

// Entry offers: small fixed-price steps below the three main offers. Kept out of
// OFFERS so the home "Fixed-scope offers" row and its tests stay at three; the
// nav, footer, llms.txt and the offer template read both lists.
// PRICE: a starting value chosen on 2026-12-14, not tested with buyers. Change
// it here and it changes everywhere.
export const ENTRY_OFFERS: Offer[] = [
  {
    id: 'session-log-review',
    name: 'Team Session Log Review',
    price: '$300',
    terms: 'flat · about 1 week · up to 10 developers',
    summary:
      'Each developer runs one local command on their Claude Code and Codex history. I read the counts for the team and send a one-page read, then walk you through it on a call.',
    href: '/session-log-review',
  },
];

export const ALL_OFFERS: Offer[] = [...OFFERS, ...ENTRY_OFFERS];

// Credit wording for the entry offer (review → audit).
export const ENTRY_UPSELL =
  'Review fee credited against an audit started within 60 days.';

// Paid kit. GATED: the page at /kit and every link to it render only when
// `checkoutUrl` is set, the same rule as the sample report and the walkthrough.
// Set it to the hosted checkout link (Lemon Squeezy, Polar or Stripe) once the
// kit archive exists. `contents` must list only files that are in the archive.
export const KIT: {
  name: string;
  price: string;
  checkoutUrl: string | undefined;
  summary: string;
  contents: { title: string; detail: string }[];
} = {
  name: 'Claude Code Reliability and Cost Kit',
  price: '$39',
  checkoutUrl: undefined, // [VS-TODO:kit-checkout]
  summary:
    'The hooks, status line and settings I run on my own machine, packed so a developer can set them up in one sitting.',
  contents: [
    {
      title: 'Setup guide, as Markdown and PDF',
      detail:
        'One sitting, four steps: install proof-of-green, install the status line, run the session log audit once, run the cache analysis. It says how to read every line of the output, gives a short weekly routine, lists what none of this catches and shows how to uninstall.',
    },
    {
      title: 'One-page checklist',
      detail:
        'A tick list that follows the guide step by step, so you can see where you stopped.',
    },
    {
      title: 'proof-of-green docs and audit scripts',
      detail:
        'The README, the install notes and the audit notes, plus the session log audit script with the code it calls. The plugin itself installs from its marketplace with two commands in the guide.',
    },
    {
      title: 'The status line and the cache analysis script',
      detail:
        'The status line scripts with their installer, the script that prices the cache rebuilds in your own Claude Code logs, and my write-up of what it showed on my logs.',
    },
    {
      title: 'Settings snippets',
      detail:
        'The status line entries for settings.json, and the value that switches proof-of-green between observe and warn. Copied as the two repos show them.',
    },
    {
      title: 'Licences and source commits',
      detail:
        'Each folder has the MIT licence file and a note naming the repo and the commit the files were copied from.',
    },
  ],
};

// Advisory is a lighter engagement without its own page (surfaced on /fractional).
export const ADVISORY = {
  name: 'Advisory',
  price: '$200/hr',
  terms: '10-hour minimum block',
  summary:
    'Direct architectural advice on agent reliability and LLM cost, booked in a 10-hour block.',
} as const;

// Upsell wording (audit → retainer, NOT audit → build).
export const UPSELL =
  'Audit fee credited against a retainer started within 60 days.';

// ── Own-platform cost case (methodology example, honest label) ───────────────
export const COST_CASE = {
  before: '$82',
  after: '$34',
  delta: '-58%',
  label: 'on my own platform — small bill, same levers scale with spend',
} as const;

// Six LLM-cost levers (qualitative only — no invented percentages; cite impact
// only as "typical published ranges").
export const COST_LEVERS = [
  {
    name: 'Model routing',
    detail:
      'Send each call to the cheapest model that clears the quality bar for that step; reserve frontier models for the hard hops.',
  },
  {
    name: 'Semantic caching',
    detail:
      'Cache on meaning, not exact strings, so near-duplicate requests never hit the model twice.',
  },
  {
    name: 'Prompt compression',
    detail:
      'Trim system prompts, context, and few-shot bloat that silently inflate every single call.',
  },
  {
    name: 'Batch / async pricing',
    detail:
      'Move latency-tolerant work onto batch and async tiers that price well below interactive rates.',
  },
  {
    name: 'Provider arbitrage',
    detail:
      'Price the same capability across providers and route by current cost, not by habit.',
  },
  {
    name: 'Fallback chains',
    detail:
      'Degrade gracefully to cheaper providers on error or overload instead of paying a premium to retry.',
  },
] as const;

// ── How I work — operator protocol (Home §6) ─────────────────────────────────
export const PROTOCOL = [
  {
    step: 'Ground-truth audit first',
    detail:
      'Before changing anything, I measure what your agents actually do — real trajectories, real pass/fail, real cost — not what the dashboard claims.',
  },
  {
    step: 'Evals before changes',
    detail:
      'I build the trajectory and false-green evals that turn "seems fine" into a number, so every later change is judged against a fixed bar.',
  },
  {
    step: 'Evidence-binding',
    detail:
      'Every "green" has to point at the evidence that earned it. Claims that cannot cite their proof are treated as failures.',
  },
  {
    step: 'Gated rollout',
    detail:
      'Changes ship behind trust tiers and budget guards, promoting only when the evals and cost metrics hold — with a fast path back.',
  },
] as const;

export const YEARS_EXPERIENCE = '13+';
