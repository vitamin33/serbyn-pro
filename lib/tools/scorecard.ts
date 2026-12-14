// Scoring for /tools/agent-done-scorecard. Pure and deterministic: the same
// answers always give the same score, band and fixes. No imports, so the page,
// the client component, the API route and the tests can all load it.
//
// Every question comes from one failure documented in a published post, and
// each fix links to that post. Numbers in a fix text are copied from the post
// with their baseline. The score is a checklist total, not a benchmark.

export type QuestionId =
  | 'proof-after-edit'
  | 'exit-code'
  | 'non-code'
  | 'silent-first'
  | 'parse'
  | 'landed'
  | 'scope'
  | 'contract'
  | 'self-check'
  | 'enforced'
  | 'baseline'
  | 'served-model';

export type Option = { label: string; points: 0 | 1 | 2 | 3 };

export type Question = {
  id: QuestionId;
  text: string;
  /** 1 to 3. Only orders the fixes, never changes the score. */
  priority: 1 | 2 | 3;
  options: readonly Option[];
};

export type Fix = {
  id: QuestionId;
  tag: string;
  /** the failure the question comes from, one sentence */
  failure: string;
  text: string;
  post: { href: string; title: string };
};

export const MAX_ANSWER_POINTS = 3;

export const QUESTIONS: readonly Question[] = [
  {
    id: 'proof-after-edit',
    text: "An agent says 'done' or 'tests pass'. What checks that a test ran after its last code edit?",
    priority: 3,
    options: [
      { label: "Nothing. We read the agent's message.", points: 0 },
      { label: 'A person looks at the transcript when it matters.', points: 1 },
      {
        label:
          'An automatic check, but it only sees edits made through the editor tool.',
        points: 2,
      },
      {
        label:
          'An automatic check records every edit, shell writes included, and every test run.',
        points: 3,
      },
    ],
  },
  {
    id: 'exit-code',
    text: 'How do you read the result of a test run the agent started?',
    priority: 1,
    options: [
      { label: 'From what the agent tells us.', points: 0 },
      {
        label:
          'From the output text. The command is often piped through tail or grep.',
        points: 1,
      },
      {
        label:
          'From an exit code, but we have not checked what a pipe does to it.',
        points: 2,
      },
      {
        label:
          'From the exit code and the pass and fail counts of the test command itself.',
        points: 3,
      },
    ],
  },
  {
    id: 'non-code',
    text: "The agent says 'done' about something that is not code: a document, a data change, a review or a deploy. What counts as proof?",
    priority: 1,
    options: [
      { label: 'Nothing is defined. We take its word.', points: 0 },
      { label: 'A test run, whatever the kind of work.', points: 1 },
      { label: 'We decide case by case.', points: 2 },
      {
        label: 'Each kind of work has a written proof that a check can read.',
        points: 3,
      },
    ],
  },
  {
    id: 'silent-first',
    text: 'You add an automatic check that warns or blocks the agent. How do you start it?',
    priority: 2,
    options: [
      { label: 'Switch it on and see.', points: 0 },
      { label: 'We have no checks like that yet.', points: 1 },
      { label: 'Try it on a few sessions first.', points: 2 },
      {
        label:
          'Run it silently for a week or more, then read the flags one by one before it speaks.',
        points: 3,
      },
    ],
  },
  {
    id: 'parse',
    text: "The agent's final result is missing, empty or unreadable. What does your pipeline do?",
    priority: 3,
    options: [
      {
        label: 'Carries on with a default, usually a pass. Or we do not know.',
        points: 0,
      },
      { label: 'Logs a warning and carries on.', points: 1 },
      { label: 'Stops, but only in some of the steps.', points: 2 },
      {
        label: 'Stops and says why. A missing result is never a pass.',
        points: 3,
      },
    ],
  },
  {
    id: 'landed',
    text: "A step says 'merged' or 'deployed'. What confirms it?",
    priority: 3,
    options: [
      { label: 'The message from the step or the agent.', points: 0 },
      { label: 'Someone looks later, if they remember.', points: 1 },
      {
        label: 'A check runs, but it reads the same step that did the work.',
        points: 2,
      },
      {
        label:
          'A separate check reads the remote or the live system, and the pipeline stops when it disagrees.',
        points: 3,
      },
    ],
  },
  {
    id: 'scope',
    text: 'A check reports green. How do you know what it covered?',
    priority: 3,
    options: [
      { label: 'We do not look. Green is green.', points: 0 },
      { label: 'We know for the main checks, from memory.', points: 1 },
      { label: 'Each check names its scope.', points: 2 },
      {
        label:
          'A merge needs a named list of checks, the full test suite included. A missing or unreadable one stops it.',
        points: 3,
      },
    ],
  },
  {
    id: 'contract',
    text: 'A step in your pipeline accepts only exact values from the agent, such as a status word or a field name. How does the agent learn them?',
    priority: 2,
    options: [
      {
        label: 'It does not, or the prompt describes them in plain words.',
        points: 0,
      },
      { label: 'Someone typed the list into the prompt.', points: 1 },
      {
        label:
          'The list is in the prompt and in the checker. We keep them in step by hand.',
        points: 2,
      },
      {
        label:
          'The prompt is generated from the same schema the checker uses. A test fails if the two differ.',
        points: 3,
      },
    ],
  },
  {
    id: 'self-check',
    text: 'On work with many steps, what protects you from a wrong early result that the agent then builds on?',
    priority: 2,
    options: [
      { label: 'We ask the agent to check its own work.', points: 0 },
      { label: 'A person reviews the end result.', points: 1 },
      { label: 'Automatic checks at the end of the run.', points: 2 },
      {
        label: 'Automatic checks at each hand-off, outside the agent.',
        points: 3,
      },
    ],
  },
  {
    id: 'enforced',
    text: 'Who decides when your verification runs?',
    priority: 3,
    options: [
      {
        label: 'The agent, when its instructions tell it to verify.',
        points: 0,
      },
      { label: 'The agent, through a tool it may call.', points: 1 },
      {
        label: 'Forced on some steps and optional on others.',
        points: 2,
      },
      {
        label: 'The code around the agent, on every tool result or step.',
        points: 3,
      },
    ],
  },
  {
    id: 'baseline',
    text: "Do you know how often your agent's first attempt is wrong on your own tasks?",
    priority: 1,
    options: [
      { label: 'No.', points: 0 },
      { label: 'We have a feeling.', points: 1 },
      { label: 'We measured it once.', points: 2 },
      {
        label: 'We measure it from logs, and it decides where review goes.',
        points: 3,
      },
    ],
  },
  {
    id: 'served-model',
    text: 'How do you know which model answered a request?',
    priority: 2,
    options: [
      { label: 'We know the name in our config.', points: 0 },
      { label: 'We log the name we sent.', points: 1 },
      { label: 'We log the model id the API returned.', points: 2 },
      {
        label: 'We log both and fail a run when they differ.',
        points: 3,
      },
    ],
  },
];

const BLOG = '/blog/';

export const FIXES: Readonly<Record<QuestionId, Fix>> = {
  'proof-after-edit': {
    id: 'proof-after-edit',
    tag: "No proof behind 'done'",
    failure:
      'A success message with no passing test run after the last code edit.',
    text: "Record every code edit and every test command with its exit code. Then ask one question of each 'done': did a passing run happen after the last code edit? Count shell writes such as sed -i and cat > file as edits. In my Claude Code history, two thirds of code edits came that way, so a check that only watches the editor tool is blind to most of them.",
    post: {
      href: `${BLOG}claude-code-stop-hook-test-after-last-edit`,
      title:
        'A Claude Code Stop hook that checks a test actually ran after the last edit',
    },
  },
  'exit-code': {
    id: 'exit-code',
    tag: "Read the test's own exit code",
    failure:
      'A failing run hidden behind a pipe, so the exit code belongs to tail or grep.',
    text: 'Judge a run by the exit code and counts of the test command itself. The last command in a pipe has an exit code of its own. In my history, 684 test runs showed failures in the output while the exit code said 0, usually because the command was piped into tail or grep. I read the 40 that were followed by a claim, and the agent had missed the failure in none of them. So the risk is real, and in my sessions it did not turn into a wrong claim.',
    post: {
      href: `${BLOG}what-is-a-false-green-ai-coding-agent`,
      title: "What is a false green in an AI coding agent's work?",
    },
  },
  'non-code': {
    id: 'non-code',
    tag: 'One proof per kind of work',
    failure:
      'A claim about a document, a data check or a review, where a test run is the wrong proof.',
    text: "A test run is the wrong proof for a document, a data check or a review. Decide what 'done' needs for each kind of work and write it where both the agent and the check can read it. Of the 43 flags of mine that did not hold up, 12 were claims about a document, a data check or a review.",
    post: {
      href: `${BLOG}what-is-a-false-green-ai-coding-agent`,
      title: "What is a false green in an AI coding agent's work?",
    },
  },
  'silent-first': {
    id: 'silent-first',
    tag: 'Run a new check silently first',
    failure: 'A rule that flagged far more claims than were wrong.',
    text: 'Before a check warns or blocks the agent, let it record and say nothing for a week. Then read what it would have said. In one week my rule flagged 315 of 948 completion claims as unverified. Read one by one, 3 of 46 flags held up. Claude did those hand checks, so read the number as rough.',
    post: {
      href: `${BLOG}proof-of-green-checks-every-done`,
      title:
        'I built a tool to catch agents saying "tests pass" without proof. It was wrong 43 times out of 46.',
    },
  },
  parse: {
    id: 'parse',
    tag: 'A missing result is a stop',
    failure: 'A verdict that was never read, recorded as a pass.',
    text: "Treat a missing, empty or unreadable result as a stop. Read the last fenced result block of the agent's output as the verdict. The first match can be a fragment from its reasoning. The absence of a signal must never count as a positive one. My pipeline recorded passes on runs where the agent's verdict had never been read.",
    post: {
      href: `${BLOG}permissive-parsing-is-a-false-green-factory`,
      title: 'Permissive Parsing Is a False-Green Factory',
    },
  },
  landed: {
    id: 'landed',
    tag: 'Merged has to mean landed',
    failure: 'A merge step that returned success while nothing landed.',
    text: 'After a merge or a deploy, check the result against the remote. The return value of the step that did it proves nothing. In my pipeline the merge step returned success four times in a row, on four consecutive specs, and the branch never landed. A separate check that trusted nothing reported it each time.',
    post: {
      href: `${BLOG}six-false-greens-in-a-self-auditing-agent-pipeline`,
      title: 'Six False-Greens in a Self-Auditing Agent Pipeline',
    },
  },
  scope: {
    id: 'scope',
    tag: 'Name what the green covered',
    failure:
      'A green from a subset of the tests, merged over a red full suite.',
    text: 'Label every green with what it covered. A check that ran only a subset is a partial green. List the conditions a merge needs, the full test suite included, and stop when any of them is missing or unreadable. In my case a PR merged over red CI while my own QA step said green, because that step ran only the curated subset.',
    post: {
      href: `${BLOG}qa-is-only-as-honest-as-its-coverage`,
      title: 'QA Is Only as Honest as Its Coverage',
    },
  },
  contract: {
    id: 'contract',
    tag: 'Give the agent the exact words',
    failure:
      'A strict checker and an agent that was never told its exact words.',
    text: 'Where the next step accepts only exact values, give the agent those values word for word. Generate them from the same schema the checker uses, and add a test that fails when the two lists differ. My agent wrote outcome: success, a fair English word. The checker accepted only ready_for_gate, ready_for_human_gate or complete, so it rejected a clean run.',
    post: {
      href: `${BLOG}one-sided-contracts-break-agent-pipelines`,
      title: 'One-Sided Contracts Break Agent Pipelines',
    },
  },
  'self-check': {
    id: 'self-check',
    tag: 'Self-checks miss early errors',
    failure:
      'An agent that finished wrong and reported success on a long task.',
    text: "Do not make 'check your work' the safety net for work with many steps. I tested a twelve-step task with one quietly corrupted tool result. The agent flagged the corrupted value in 8 of 70 counted runs, and all 45 runs that ended wrong reported success. Adding a check-your-work instruction moved detection from 3 of 35 runs to 5 of 35. That was one model on a small simulated order desk.",
    post: {
      href: `${BLOG}same-model-0-and-100-where-the-verifier-gap-actually-lives`,
      title: 'When an AI Agent Says Done: 0% vs 100% False Greens',
    },
  },
  enforced: {
    id: 'enforced',
    tag: 'Make the check unskippable',
    failure:
      'A check the agent could choose to run, and often aimed at the wrong thing.',
    text: 'Run the check in the code around the agent, on every tool result, and hand the agent both answers. In my test, with one planted wrong tool result per run and 40 runs per arm, 22 of 40 runs with no checkpoint finished wrong and claimed success. With the check offered as a tool it was 6 of 40. With the code forcing it, 0 of 40, at the same cost per run as no check. The tool version cost 1.94 times as much. One model, a synthetic environment.',
    post: {
      href: `${BLOG}enforced-checkpoint-0-of-40-silent-failures-vs-22-of-40`,
      title:
        'The Check the Agent Cannot Skip: 0 of 40 Silent Failures vs 22 of 40',
    },
  },
  baseline: {
    id: 'baseline',
    tag: 'Measure before you add review',
    failure: 'A self-check that cost more and caught nothing.',
    text: 'Measure how often the first attempt is wrong on your own tasks before you buy a review step. On ten small coding tasks my model got 49 of 50 right on the first try. A self-check turn cost 1.64 times the baseline, $0.3285 against $0.2004 for 50 tasks, and caught nothing, because nothing wrong reached it. That says nothing about tasks a model often gets wrong. Put the review where the errors are.',
    post: {
      href: `${BLOG}self-verification-cost-1-64x-and-caught-nothing`,
      title: 'Self-Verification Cost 1.64x and Caught Nothing',
    },
  },
  'served-model': {
    id: 'served-model',
    tag: 'Log the model that answered',
    failure:
      'A pinned model id, a different model served, and a check that passed.',
    text: 'Store the model id the API returned next to the one you asked for, on every call, and fail a run where they differ. I asked for deepseek-v4-flash. A month later all 200 responses came back labelled deepseek-flash, and my check, which only tested that a run used a single model, passed.',
    post: {
      href: `${BLOG}the-api-served-a-different-model-and-my-check-passed`,
      title: 'The API Served a Different Model and My Check Passed',
    },
  },
};

export const QUESTION_IDS: readonly QuestionId[] = QUESTIONS.map(q => q.id);

export function isFixId(v: unknown): v is QuestionId {
  return (
    typeof v === 'string' && (QUESTION_IDS as readonly string[]).includes(v)
  );
}

export const MAX_POINTS = QUESTIONS.length * MAX_ANSWER_POINTS;

export type Answers = readonly (number | null)[];

export type BandId = 'on-trust' | 'thin' | 'partial' | 'checked';

export type Band = {
  id: BandId;
  name: string;
  /** lowest score in the band */
  from: number;
  text: string;
};

export const BANDS: readonly Band[] = [
  {
    id: 'on-trust',
    name: "'Done' means the agent said so",
    from: 0,
    text: "On these answers, almost nothing outside the agent confirms its 'done'. The fixes below are the cheapest places to start.",
  },
  {
    id: 'thin',
    name: 'A few checks, big gaps',
    from: 25,
    text: "Some checks exist, and several kinds of 'done' still go through on the agent's word.",
  },
  {
    id: 'partial',
    name: 'Checked in places',
    from: 50,
    text: "Most of the common paths have a check. The gaps below are the ones that let a wrong 'done' through in my own systems.",
  },
  {
    id: 'checked',
    name: "'Done' has proof behind it",
    from: 75,
    text: 'Your answers match most of the practice I describe. A high score only says your answers match this checklist. It says nothing about whether your agents are right.',
  },
];

export function isBandId(v: unknown): v is BandId {
  return typeof v === 'string' && BANDS.some(b => b.id === v);
}

export function bandFor(score: number): Band {
  let found = BANDS[0];
  for (const b of BANDS) if (score >= b.from) found = b;
  return found;
}

export function bandById(id: BandId): Band {
  return BANDS.find(b => b.id === id) ?? BANDS[0];
}

function pointsFor(q: Question, a: number | null | undefined): number | null {
  if (a === null || a === undefined) return null;
  if (!Number.isInteger(a) || a < 0 || a >= q.options.length) return null;
  return q.options[a].points;
}

/** True when every question has a valid answer. */
export function isComplete(answers: Answers): boolean {
  return (
    answers.length === QUESTIONS.length &&
    QUESTIONS.every((q, i) => pointsFor(q, answers[i]) !== null)
  );
}

/** 0 to 100, the share of the 36 available points. Unanswered counts as 0. */
export function scoreAnswers(answers: Answers): number {
  let total = 0;
  QUESTIONS.forEach((q, i) => {
    total += pointsFor(q, answers[i]) ?? 0;
  });
  return Math.round((total / MAX_POINTS) * 100);
}

/**
 * The fixes to show, most valuable first. Value is the points lost on a
 * question times its priority. Ties go to the higher priority, then to the
 * question order. Questions answered with full points never appear.
 */
export function selectFixes(answers: Answers, n = 3): QuestionId[] {
  const rows: {
    id: QuestionId;
    gap: number;
    priority: number;
    index: number;
  }[] = [];
  QUESTIONS.forEach((q, i) => {
    const pts = pointsFor(q, answers[i]);
    if (pts === null) return;
    const lost = MAX_ANSWER_POINTS - pts;
    if (lost > 0) {
      rows.push({
        id: q.id,
        gap: lost * q.priority,
        priority: q.priority,
        index: i,
      });
    }
  });
  rows.sort(
    (a, b) => b.gap - a.gap || b.priority - a.priority || a.index - b.index
  );
  return rows.slice(0, n).map(r => r.id);
}

/** One digit per question, the index of the chosen option. */
export function encodeAnswers(answers: Answers): string {
  return QUESTIONS.map((_, i) => String(answers[i] ?? '-')).join('');
}

/** The reverse. Returns null unless every digit is a valid option. */
export function decodeAnswers(code: string): number[] | null {
  if (code.length !== QUESTIONS.length) return null;
  const out: number[] = [];
  for (let i = 0; i < QUESTIONS.length; i++) {
    if (!/^[0-9]$/.test(code[i])) return null;
    const n = Number(code[i]);
    if (n >= QUESTIONS[i].options.length) return null;
    out.push(n);
  }
  return out;
}

const NOT_A_BENCHMARK =
  'This is a checklist built from failures I measured on my own systems. It is not a benchmark. I have not tested whether a score says anything about how often your agents are wrong.';

/** Plain text for the copy button. */
export function resultText(answers: Answers, pageUrl: string): string {
  const score = scoreAnswers(answers);
  const band = bandFor(score);
  const fixes = selectFixes(answers);
  const lines = [
    "Can you trust your agent's 'done'?",
    `Score ${score} of 100: ${band.name}.`,
    '',
  ];
  if (fixes.length) {
    lines.push('Top fixes:');
    fixes.forEach((id, i) => lines.push(`${i + 1}. ${FIXES[id].tag}`));
    lines.push('');
  }
  lines.push(pageUrl);
  return lines.join('\n');
}

export type ResultEmail = { subject: string; text: string };

/**
 * The result email, built only from known ids and the copy in this file.
 * Nothing from the request body is placed in it.
 */
export function emailContent(
  score: number,
  bandId: BandId,
  fixIds: readonly QuestionId[],
  baseUrl: string
): ResultEmail {
  const band = bandById(bandId);
  const lines = [
    `Your score: ${score} of 100. ${band.name}.`,
    '',
    band.text,
    '',
  ];
  if (fixIds.length) {
    lines.push('Your top fixes, most valuable first:', '');
    fixIds.forEach((id, i) => {
      const f = FIXES[id];
      lines.push(
        `${i + 1}. ${f.tag}`,
        f.text,
        `From: ${baseUrl}${f.post.href}`,
        ''
      );
    });
  } else {
    lines.push('Your answers left no gaps in this checklist.', '');
  }
  lines.push(
    NOT_A_BENCHMARK,
    '',
    `Take it again: ${baseUrl}/tools/agent-done-scorecard`,
    '',
    'You are also subscribed to False Green, my newsletter. It comes 1-2 times a month.',
    '',
    'Vitalii'
  );
  return {
    subject: `Your agent 'done' scorecard: ${score} of 100`,
    text: lines.join('\n'),
  };
}

export { NOT_A_BENCHMARK };
