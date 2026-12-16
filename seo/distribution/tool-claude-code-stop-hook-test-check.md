# Tool: Claude Code Stop hook, test after the last edit

Page: https://serbyn.io/tools/claude-code-stop-hook-test-check
Repo: https://github.com/vitamin33/proof-of-green
Angle: the mechanism. A Stop hook cannot see tools, and two thirds of edits bypass the editor tool.
Sources: the tool page and content/blog/claude-code-stop-hook-test-after-last-edit.md (two thirds comes from the post, 315 of 948 and 3 of 46 from the page and post).

## Reddit

Subreddit: r/ClaudeAI. This is a how-to on hooks, which suits a general Claude audience. Use r/ClaudeCode instead if you posted proof-of-green to r/ClaudeAI the same week.

Title: Two thirds of my Claude Code edits came through shell commands, so a hook that watches only Edit misses them

Body:

A Stop hook in Claude Code runs when the agent finishes a reply. It gets the reply text and nothing about which tools ran. So on its own it cannot tell if the tests ran.

What worked for me is a record. PostToolUse hooks write down each file edit, and each test command with its exit code and pass and fail counts. At Stop, the hook reads the record and asks one question: was there a test run after the last code edit?

One detail changed the design. In my history, two thirds of code edits came through shell commands such as sed -i or cat > file. A record that watches only the editor tool misses most of the edits, so shell writes count as edits too.

The hook never blocks. The script always exits 0, so a broken hook does not get in the way of a session.

In one week of my real sessions the rule flagged 315 of 948 completion claims. When I read 46 of the flags, 3 held up. Claude did those hand checks, so read that as about 1 in 15. In 22 cases the tests had run in a form the parser did not recognise. That is why I run the hook silently.

I wrote it. The hooks.json and the Python source are on the page in full, with the commit named under each file: https://serbyn.io/tools/claude-code-stop-hook-test-check

For Vitalii: Check the subreddit rules on self-promotion before posting.

## Hacker News

Weak fit, skip. The repository is the same one as the proof-of-green item, so a second Show HN for it would split attention and look like repeat posting. The page is a code walk-through of one rule, which is a thin link for a general HN reader. If you want to try anyway, submit it as a plain link without the Show HN prefix.

Title if you do: A Claude Code Stop hook that checks a test ran after the last edit

URL to submit: https://serbyn.io/tools/claude-code-stop-hook-test-check

## LinkedIn

Two thirds of the code edits in my Claude Code history came through shell commands such as sed -i.

That one fact decides whether an automatic check on agent work sees anything. A check that watches only the editor tool is blind to most of the changes.

I found it while building a check for one question: after the agent's last code change, did a test run before it said "done"? A hook at the end of the reply cannot see which tools ran. So I added hooks that write down every edit and every test command, and the end-of-reply hook reads that record.

For a CTO or head of AI: if you rely on a tool that says it verifies agent work, ask what it counts as an edit. The answer tells you what it cannot see.

On my real sessions the rule flagged 315 of 948 completion claims. 3 of 46 flags held up when read by hand. Claude did those checks, so I read it as about 1 in 15. It is one engineer's week.

For the engineer: the hooks.json and the Python are on the page in full. The hook never blocks the agent, and it exits 0 even if something inside it breaks. I wrote it and it is free.

#ClaudeCode #AIEngineering #DevTools

For Vitalii: put the link in the first comment: https://serbyn.io/tools/claude-code-stop-hook-test-check
