# Tool: session log audit for Claude Code and Codex

Page: https://serbyn.io/tools/claude-code-codex-session-log-audit
Repo: https://github.com/vitamin33/proof-of-green (analysis/audit.py)
Angle: your own numbers. The logs are already on the laptop, and 60% of my test runs could not be read.
Sources: the tool page and content/blog/audit-claude-code-codex-session-logs-locally.md (the sample block, since 2026-10-04).

## Reddit

Subreddit: r/ChatGPTCoding. The audit covers Codex and Claude Code, and that subreddit is about coding agents in general.

Title: In my Claude Code and Codex logs, 448 of 1,227 "done" claims had no test run after the last edit

Body:

Claude Code writes its sessions to ~/.claude/projects. Codex writes them to ~/.codex/sessions, with archived ones in ~/.codex/archived_sessions. Both hold every tool call the agent made, so you can check after the fact what it ran before it said "done".

I wrote a Python script that reads both folders and prints one block of counts. It needs Python 3.9, makes no network calls and took under a minute on two months of my history. The block holds counts and short hashes of project folders, with no prompts, replies, commands or file names.

In my history since 2026-10-04, 448 of 1,227 claims had no test run after the last code edit. That was 294 of 588 for Claude Code and 154 of 639 for Codex.

Read that number with care. It is a flag, and only a flag. About 1 in 15 such flags held up when read by hand, and Claude did those checks. The main reason is that 3,851 of 6,403 test runs, 60%, printed output the parser could not read. An unreadable run counts as unknown, never as a pass.

It also does not judge test quality. I only read the Codex fields from my own sessions on one version of Codex, so the format may change. Windows is untested.

I wrote it. The script, the sample block and how to read each number are here: https://serbyn.io/tools/claude-code-codex-session-log-audit

For Vitalii: Check the subreddit rules on self-promotion before posting.

## Hacker News

Weak fit, skip. It lives in the same repository as proof-of-green, so a Show HN for it would repeat that submission. The page is a how-to for the log formats of two specific tools, which is narrow for HN. If you want to submit it anyway, use a plain link without the Show HN prefix.

Title if you do: Audit Claude Code and Codex session logs locally in one command

URL to submit: https://serbyn.io/tools/claude-code-codex-session-log-audit

## LinkedIn

60% of the test runs in my own Claude Code and Codex history printed output that my parser could not read.

I found that by auditing my own session logs. Both agents keep a full log of every session on the laptop. A short script reads them and prints one block of counts. It shows how often the agent said "done" and how often a test ran after its last code change.

The headline count was 448 of 1,227 claims with no test run after the last edit. The 60% is the main reason the flags are so often wrong. A run the tool cannot read counts as unknown, never as a pass. About 1 in 15 of those flags held up when read by hand, and Claude did the reading.

For a CTO or head of AI: you can see how your own agents behave without sending anything anywhere. The block holds counts and short folder hashes. It has no prompts, replies, commands or file names, so it is safe to share.

I do not know what a team of 5 to 20 developers without a review step would see. My numbers are one engineer's.

For the engineer: Python 3.9, no network calls, under a minute for two months of history. I wrote it and it is free.

#AIEngineering #ClaudeCode #Codex

For Vitalii: put the link in the first comment: https://serbyn.io/tools/claude-code-codex-session-log-audit
