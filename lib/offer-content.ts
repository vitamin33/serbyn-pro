// Content model for the three offer pages (/audit, /llm-cost-teardown,
// /fractional). Prices/terms are pulled from `OFFERS`/`ADVISORY` in facts.ts so
// they stay canonical and render exactly once (in the hero) per page (T8).

export interface Deliverable {
  title: string;
  detail: string;
}
export interface MethodItem {
  name: string;
  detail: string;
}
export interface TimelinePhase {
  phase: string;
  when: string;
  detail: string;
}
export interface Faq {
  q: string;
  a: string;
}

export interface OfferPageContent {
  offerId: string; // key into OFFERS
  kicker: string;
  h1: string;
  promise: string;
  deliverablesHeading: string;
  deliverables: Deliverable[];
  methodHeading: string;
  methodIntro?: string;
  method: MethodItem[];
  timeline: TimelinePhase[];
  forYou: string[];
  notForYou: string[];
  scopingNote?: string;
  faq: Faq[];
}

export const AUDIT_CONTENT: OfferPageContent = {
  offerId: 'audit',
  kicker: 'ai agent production-readiness audit',
  h1: 'Find out where your agents will fail in production — before your users do.',
  promise:
    'A fixed-scope, two-week audit that measures your agents the way production will: real trajectories, real pass/fail, real cost — and hands you a prioritized, evidence-backed fix list.',
  deliverablesHeading: 'What you get in the audit',
  deliverables: [
    {
      title: 'Trajectory evaluation suite',
      detail:
        'A set of replayable evals over your agents’ real execution paths, so “it works on my machine” becomes a measured pass rate.',
    },
    {
      title: 'False-green-rate report',
      detail:
        'Where your pipeline reports success it hasn’t earned — the silent failures that pass CI and break in production.',
    },
    {
      title: 'Evidence-binding gap analysis',
      detail:
        'Every “green” checked against the evidence that should back it; claims that can’t cite their proof are flagged.',
    },
    {
      title: 'Trust-tier & permission review',
      detail:
        'What your agents are allowed to do vs. what they should be gated on — mapped to an L0–L4 trust model.',
    },
    {
      title: 'Prioritized fix list',
      detail:
        'Findings ranked by production risk and effort, each with a concrete remediation — not a wall of observations.',
    },
    {
      title: 'Readout call + written report',
      detail:
        'A live walkthrough plus the sanitized written report you can circulate to your team and stakeholders.',
    },
  ],
  methodHeading: 'How the audit runs',
  methodIntro:
    'The same operator protocol every engagement uses — measure first, gate on evidence.',
  method: [
    {
      name: 'Ground-truth audit first',
      detail:
        'I instrument your agents and capture what they actually do before proposing a single change.',
    },
    {
      name: 'Evals before opinions',
      detail:
        'I build trajectory and false-green evals so findings are numbers you can re-run, not vibes.',
    },
    {
      name: 'Evidence-binding',
      detail:
        'Each result is tied to the evidence that earned it; unsupported greens are treated as failures.',
    },
    {
      name: 'Gated remediation plan',
      detail:
        'The fix list is sequenced for a gated rollout — trust tiers and budget guards, with a fast path back.',
    },
  ],
  timeline: [
    {
      phase: 'Phase 0 — Kickoff & access',
      when: 'Days 1–2',
      detail:
        'Scope confirmation, read-only access, and a shared definition of “production-ready” for your system.',
    },
    {
      phase: 'Phase 1 — Instrument & measure',
      when: 'Week 1',
      detail:
        'Capture real trajectories, build the eval suite, and meter false-greens and cost.',
    },
    {
      phase: 'Phase 2 — Analyze & report',
      when: 'Week 2',
      detail:
        'Findings, severity, evidence, and the prioritized fix list — delivered as a written report and a readout call.',
    },
  ],
  forYou: [
    'You run LLM agents in — or close to — production and need to trust them.',
    'You have a mainstream Python or TypeScript agent stack.',
    'You want a fixed price and a fixed scope, not an open-ended engagement.',
  ],
  notForYou: [
    'You’re at the idea stage with no working agent to measure yet.',
    'You want implementation capacity — this is an audit, not a build.',
    'You’re looking only for prompt tweaks rather than reliability engineering.',
  ],
  scopingNote:
    'The flat price covers mainstream Python/TS agent stacks (LangChain/LangGraph, custom orchestrators, OpenAI/Anthropic/Vercel AI SDKs). Custom or unusual stacks require a short scoping call first so the fixed scope stays honest.',
  faq: [
    {
      q: 'What access do you need?',
      a: 'Read-only by default: the repository, run logs/traces, and a way to replay representative agent runs. Write access is only requested if we later agree on a change, and it stays scoped and gated.',
    },
    {
      q: 'What if the audit finds nothing serious?',
      a: 'That’s a valid — and reassuring — outcome. You still get the eval suite and the report documenting what was tested and why it holds, which is exactly what you want to show stakeholders.',
    },
    {
      q: 'How long does it take?',
      a: 'About two weeks end to end, on the phased timeline above. Scheduling depends on access being ready at kickoff.',
    },
    {
      q: 'What happens after the audit?',
      a: 'Most teams take the fix list and run it themselves. If you’d rather I own the reliability and cost work ongoing, the audit fee is credited against a Fractional AI Architect retainer started within 60 days.',
    },
  ],
};

export const TEARDOWN_CONTENT: OfferPageContent = {
  offerId: 'llm-cost-teardown',
  kicker: 'llm cost teardown',
  h1: 'Cut your LLM bill with six levers — without lowering output quality.',
  promise:
    'A one-week teardown of where your LLM spend actually goes, which of six levers move it, and how much each is worth against your own traffic and quality bar — no guesswork, no quality regressions.',
  deliverablesHeading: 'What you get in the teardown',
  deliverables: [
    {
      title: 'Spend map',
      detail:
        'Your LLM cost broken down by service, model, and route, so the expensive paths stop hiding inside one monthly total.',
    },
    {
      title: 'Per-lever opportunity assessment',
      detail:
        'Each of the six levers modeled against your actual traffic — what it would save you, not a headline number from someone else’s workload.',
    },
    {
      title: 'Quality-guardrail plan',
      detail:
        'The evals and checks that keep output quality fixed while cost comes down, so savings don’t quietly cost you accuracy.',
    },
    {
      title: 'Routing & caching recommendations',
      detail:
        'Concrete model-routing and semantic-caching changes, sequenced by savings-per-effort.',
    },
    {
      title: 'Prioritized savings roadmap',
      detail:
        'A ranked plan you can hand to your team — highest-impact, lowest-risk levers first.',
    },
    {
      title: 'Readout call',
      detail:
        'A live walkthrough of the findings and roadmap, plus the written teardown.',
    },
  ],
  methodHeading: 'The six levers',
  methodIntro:
    'Public benchmarks put each lever’s savings in a broad range — but the only number that matters is yours, so I model each one against your real traffic and quality bar instead of quoting a headline percentage.',
  method: [
    {
      name: '1 · Model routing',
      detail:
        'Send each call to the cheapest model that clears the quality bar for that step; reserve frontier models for the hard hops.',
    },
    {
      name: '2 · Semantic caching',
      detail:
        'Cache on meaning, not exact strings, so near-duplicate requests never hit the model twice.',
    },
    {
      name: '3 · Prompt compression',
      detail:
        'Trim system prompts, context, and few-shot bloat that silently inflate every single call.',
    },
    {
      name: '4 · Batch / async pricing',
      detail:
        'Move latency-tolerant work onto batch and async tiers that price well below interactive rates.',
    },
    {
      name: '5 · Provider arbitrage',
      detail:
        'Price the same capability across providers and route by current cost, not by habit.',
    },
    {
      name: '6 · Fallback chains',
      detail:
        'Degrade gracefully to cheaper providers on error or overload instead of paying a premium to retry.',
    },
  ],
  timeline: [
    {
      phase: 'Phase 0 — Instrument spend',
      when: 'Days 1–2',
      detail:
        'Read-only access to billing and logs; build the spend map by service, model, and route.',
    },
    {
      phase: 'Phase 1 — Model the levers',
      when: 'Days 3–4',
      detail:
        'Estimate each lever against your real traffic and define the quality guardrails that protect output.',
    },
    {
      phase: 'Phase 2 — Roadmap & readout',
      when: 'Day 5',
      detail:
        'Deliver the prioritized savings roadmap and walk through it live.',
    },
  ],
  forYou: [
    'Your monthly LLM bill is large enough that a week of engineering pays for itself.',
    'You need savings that don’t come at the cost of output quality.',
    'You want a concrete roadmap, not a vendor pitch.',
  ],
  notForYou: [
    'Your spend is trivial and not worth optimizing yet.',
    'You want someone to implement every change for you this week — the teardown is analysis and a roadmap.',
    'You’re unwilling to define a quality bar to protect.',
  ],
  faq: [
    {
      q: 'Will cutting cost hurt quality?',
      a: 'No — that’s the whole point of doing it as engineering rather than blunt downgrades. Every lever is modeled against a quality bar you define, and the guardrail plan keeps output fixed while cost moves.',
    },
    {
      q: 'How much can I actually save?',
      a: 'It depends entirely on your traffic mix, so I won’t quote a made-up percentage. Published ranges for these levers are wide; the teardown replaces them with a number modeled on your own usage. See the own-platform example above for how the levers compound.',
    },
    {
      q: 'What access do you need?',
      a: 'Read-only: your billing/usage export and enough logs or traces to see the cost distribution across models and routes.',
    },
    {
      q: 'What’s the deliverable?',
      a: 'A written teardown — spend map, per-lever assessment, quality-guardrail plan, and a prioritized roadmap — plus a live readout.',
    },
  ],
};

export const FRACTIONAL_CONTENT: OfferPageContent = {
  offerId: 'fractional',
  kicker: 'fractional ai architect',
  h1: 'Keep your agent platform reliable and cheap as it scales — with an architect on the hook.',
  promise:
    'Ongoing architectural ownership of your agent platform, about one day a week: I hold the reliability and cost lines so quality and spend stay in control while your team keeps shipping.',
  deliverablesHeading: 'What you get with the retainer',
  deliverables: [
    {
      title: 'Standing reliability & cost ownership',
      detail:
        'A named architect accountable for whether your agents stay trustworthy and affordable — not a one-off report.',
    },
    {
      title: 'Evals & guardrails, maintained',
      detail:
        'The trajectory and false-green evals stay current as your agents change, so regressions surface before users find them.',
    },
    {
      title: 'Pre-ship architecture review',
      detail:
        'New agents and major changes get reviewed against the trust and cost model before they reach production.',
    },
    {
      title: 'Gated-rollout discipline',
      detail:
        'Changes promote through trust tiers and budget guards with a fast path back — the same protocol, applied continuously.',
    },
    {
      title: 'Monthly reliability & cost report',
      detail:
        'A short written read on where reliability and spend stand, and what to do next.',
    },
    {
      title: 'Direct async access',
      detail:
        'A direct line for architectural questions between sessions — not a ticket queue.',
    },
  ],
  methodHeading: 'What ongoing ownership looks like',
  methodIntro:
    'A predictable weekly cadence built on the same operator protocol as the audit.',
  method: [
    {
      name: 'Weekly cadence',
      detail:
        'About one focused day a week on your platform — reviewing, measuring, and moving the reliability and cost work forward.',
    },
    {
      name: 'Evidence-gated changes',
      detail:
        'Every change I recommend or make is gated on evals and cost metrics, promoted only when they hold.',
    },
    {
      name: 'Cost tracking',
      detail:
        'Per-service cost stays instrumented so spend never drifts quietly upward as traffic grows.',
    },
    {
      name: 'Escalation & handover',
      detail:
        'Clear escalation for incidents and clean documentation so your team is never dependent on me being online.',
    },
  ],
  timeline: [
    {
      phase: 'Month 1 — Baseline',
      when: 'Weeks 1–2',
      detail:
        'Establish the reliability and cost baseline, stand up (or adopt) the evals, and agree the rollout gates.',
    },
    {
      phase: 'Ongoing — Weekly cadence',
      when: 'Every week',
      detail:
        'Roughly one day a week owning the reliability and cost work; monthly written report.',
    },
    {
      phase: 'Quarterly — Direction',
      when: 'Each quarter',
      detail:
        'Step back on architecture direction, scaling risks, and where to invest next.',
    },
  ],
  forYou: [
    'You’re running agents in production and need someone accountable for reliability and cost over time.',
    'You want senior architectural judgment without a full-time hire.',
    'You can commit to at least three months so the work compounds.',
  ],
  notForYou: [
    'You need a full-time engineer or an implementation team — this is ~one day a week of architecture.',
    'You want a one-off deliverable — start with an audit or teardown instead.',
    'You’re not ready to gate changes on evidence.',
  ],
  faq: [
    {
      q: 'What’s the time commitment?',
      a: 'About one day a week, with a three-month minimum so the reliability and cost work has time to compound. Scope can flex up by agreement.',
    },
    {
      q: 'Can it start from an audit?',
      a: 'Yes — that’s the usual path. The Production-Readiness Audit gives us a shared baseline, and its fee is credited against a retainer started within 60 days.',
    },
    {
      q: 'Do you take write access to our systems?',
      a: 'Read-only by default. Write access is scoped to agreed changes and everything ships through the same gated rollout.',
    },
    {
      q: 'What if we need less than a full engagement?',
      a: 'Then advisory is the better fit — direct architectural advice booked in a 10-hour block, without the ongoing commitment.',
    },
  ],
};

// Entry offer (ENTRY_OFFERS in facts.ts). The numbers in this block are from my
// own history, published in content/blog/proof-of-green-checks-every-done.mdx
// and in docs/AUDIT.md of github.com/vitamin33/proof-of-green.
export const SESSION_REVIEW_CONTENT: OfferPageContent = {
  offerId: 'session-log-review',
  kicker: 'team session log review',
  h1: 'How often do your coding agents say "done" with no test run behind it?',
  promise:
    'Each developer runs one local command on their Claude Code and Codex history. It prints counts only. You send me the blocks, and I send back one page on where your team stands and what to check first.',
  deliverablesHeading: 'What you get',
  deliverables: [
    {
      title: 'One page on your team',
      detail:
        'The counts for every developer side by side, next to my own baseline: 448 of 1,227 claims in my history had no test run after the last code change.',
    },
    {
      title: 'Where the risk sits',
      detail:
        'Which agent and which kind of claim carry most of the flags, and which developers or repos stand out from the rest of the team.',
    },
    {
      title: 'What to read by hand',
      detail:
        'The short list of cases worth opening first. A flag is only a place to look. When 46 of mine were read one by one, 3 held up as a real problem.',
    },
    {
      title: 'Would a check at "done" pay off',
      detail:
        'A plain answer on whether the proof-of-green plugin in warn mode is worth turning on for your team, and with which test command.',
    },
    {
      title: 'A 45-minute readout call',
      detail:
        'We go through the page together and I answer questions from the people who will act on it.',
    },
  ],
  methodHeading: 'How the review runs',
  methodIntro:
    'The script is open source and makes no network calls. You can read all three files before anyone runs it.',
  method: [
    {
      name: 'Run the command',
      detail:
        'Each developer clones proof-of-green and runs analysis/audit.py. It needs Python 3.9 or newer and nothing else. Two months of history take under a minute.',
    },
    {
      name: 'Send the blocks',
      detail:
        'The output is a few lines of counts and short hashes of project folders. No prompt, no reply, no command, no file name and no code is in it.',
    },
    {
      name: 'I read them',
      detail:
        'I compare the developers with each other and with my baseline, and write down what stands out and what the counts cannot tell.',
    },
    {
      name: 'Readout',
      detail:
        'You get the page, then the call. If the numbers say there is nothing to fix, the page says so.',
    },
  ],
  timeline: [
    {
      phase: 'Collect',
      when: 'Day 1–2',
      detail: 'Your developers run the command and you send me the blocks.',
    },
    {
      phase: 'Read',
      when: 'Day 3–4',
      detail: 'I write the one-page read.',
    },
    {
      phase: 'Readout',
      when: 'Day 5',
      detail:
        'The call. The dates are an estimate and depend on how fast the blocks arrive.',
    },
  ],
  forYou: [
    'You lead 3 to 10 developers who work with Claude Code or Codex every day.',
    'You want a number for how the agents verify their work before you change any process.',
    'Your code and your session logs must stay on your machines.',
  ],
  notForYou: [
    'You work alone. Run the command yourself, the post explains how to read the block.',
    'Your agents run in production for end users. The audit is the right offer for that.',
    'You need a judgement on test quality. The counts cannot give one.',
  ],
  scopingNote:
    'Tested on macOS and Linux. Windows is untested. More than 10 developers: write to me first.',
  faq: [
    {
      q: 'What leaves our machines?',
      a: 'Only the printed block: counts and 6-character hashes of project folders. The script makes no network calls and you can read it before running it.',
    },
    {
      q: 'Can we do this ourselves for free?',
      a: 'Yes. The script and the guide to reading its output are free and open. The review adds my read across the whole team, the comparison with a baseline, and the call.',
    },
    {
      q: 'How reliable are the flags?',
      a: 'Not very, on their own. In my history about 1 in 15 flags held up when read one by one. That is why the page tells you where to look and does not call any developer wrong.',
    },
    {
      q: 'What if the review shows a bigger problem?',
      a: 'Then the audit is the next step, and the review fee is credited against an audit started within 60 days.',
    },
    {
      q: 'How do we pay?',
      a: 'By invoice from Easelect LTD in USD, GBP or EUR.',
    },
  ],
};
