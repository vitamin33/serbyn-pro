# Tool: agent done scorecard

Page: https://serbyn.io/tools/agent-done-scorecard
Angle: what the tool does not catch, and the strongest result behind one question. It is a checklist from my own failures.
Sources: the tool page and lib/tools/scorecard.ts (the fix texts and NOT_A_BENCHMARK). The 22 of 40, 6 of 40, 0 of 40 and 1.94 times figures are in the fix text and in content/blog/enforced-checkpoint-0-of-40-silent-failures-vs-22-of-40.mdx.

## Reddit

Subreddit: r/ChatGPTCoding. The questions cover coding agents and agents in production, which fits a general agents audience.

Title: 22 of 40 agent runs with no check finished wrong and claimed success. With the check forced in code, 0 of 40

Body:

I made a free self-check of twelve questions about how a team verifies what an agent reports as done. You get a score, a band and the three fixes that matter most for your answers. It covers coding agents like Claude Code and Codex, and agents in production.

Every question comes from a failure I measured on my own systems. One example is the one in the title. I planted one wrong tool result in each run. With no checkpoint, 22 of 40 runs finished wrong and claimed success. With the check offered to the agent as a tool, 6 of 40. With the code around the agent forcing the check on every tool result, 0 of 40, at the same cost per run as no check. The optional tool version cost 1.94 times as much. That was one model and a synthetic environment.

The question that goes with it asks who runs the check, the agent or the code around it.

The limits. It is a checklist built from failures I measured. I have not tested whether a score says anything about how often your agents are wrong. The questions assume that code reads what the agent returns, so some will fit badly if you have no such step.

I wrote it. Your answers stay in the browser tab. The only request the page can make is an optional email form at the end. Each fix links to the post with the numbers: https://serbyn.io/tools/agent-done-scorecard

For Vitalii: Check the subreddit rules on self-promotion before posting.

## Hacker News

Weak fit, skip. It is a questionnaire with no source to read or run, and it has no public repository, so Show HN does not apply. A plain link to a questionnaire tends to get little attention on HN.

Title if you ever submit it: Twelve questions on whether you can trust an AI agent's "done"

URL to submit: https://serbyn.io/tools/agent-done-scorecard

## LinkedIn

In my test, 22 of 40 agent runs with no check finished wrong and claimed success. When the code around the agent forced the check, it was 0 of 40.

I plant one wrong tool result in each run. If the agent can choose to run the check, 6 of 40 still got through, and it cost 1.94 times as much. One model and a synthetic environment, so read it as a direction.

That is one of twelve questions in a free self-check I built for CTOs and heads of AI. Each question comes from a failure I measured on my own systems. For example: what confirms a "merged" or "deployed"? What does your pipeline do when the agent's result is missing? You get a score and the three fixes that matter most for your answers.

I will say what it is. It is a checklist from my failures, and I have not tested whether a score says anything about how often your agents are wrong. Some questions fit badly if no code reads what the agent returns.

For the engineer: each fix links to the post with the numbers and the baseline. Answers stay in your browser tab. I wrote it.

Try it on your own setup and see where you lose points.

#AIEngineering #AgentReliability #LLMOps

For Vitalii: put the link in the first comment: https://serbyn.io/tools/agent-done-scorecard
