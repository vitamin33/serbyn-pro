# Tool: proof-of-green

Page: https://serbyn.io/tools/proof-of-green
Repo: https://github.com/vitamin33/proof-of-green
Angle: the failure that motivated it. I built a catcher and it was wrong 43 times out of 46.
Sources: the tool page and content/blog/proof-of-green-checks-every-done.mdx

## Reddit

Subreddit: r/ClaudeCode. The plugin is for Claude Code, and the readers there write hooks and install plugins.

Title: I built a Claude Code plugin to catch "tests pass" claims with no test run. Of 46 flags I read, 3 held up

Body:

I wrote a Claude Code plugin called proof-of-green. It records which files the agent edits and which test commands it runs. When the agent says "done", "fixed" or "tests pass", the plugin checks that claim against the record. A test run counts only if it came after the last code edit.

I ran it for one week on my own sessions, Claude Code and Codex, in observe mode. It recorded and said nothing. The agents made 948 such claims and my rule flagged 315 as unverified. Then I had 46 of the flags read one by one with the full session open. 3 held up.

In 22 of the 43 that did not, the tests had run and my parser did not recognise the command, for example a test file run directly with python. In 12 the claim was about a document or data, where a test run is the wrong proof.

What this does not show. Claude did the hand checks, the same model that wrote most of the replies. I have not gone through the 46 myself, so read 3 of 46 as about 1 in 15. It is one engineer with a review step around the agents. It does not judge test quality. As a warning it was wrong far more often than right, so I keep it as a record.

It is free, MIT licensed, runs on your machine and makes no network calls. Install commands and the full source are here: https://serbyn.io/tools/proof-of-green

For Vitalii: Check the subreddit rules on self-promotion before posting.

## Hacker News

Title: Show HN: proof-of-green, check Claude Code "done" claims against test runs

URL to submit: https://github.com/vitamin33/proof-of-green

Fit: good. It is a public repository people can install and run, so Show HN applies. Submit the repository URL.

Suggested first comment (post it yourself right after submitting):

I wrote this. It records edits and test commands through hooks and grades each "done" against the record. In one week of my own sessions the rule flagged 315 of 948 claims. 3 of 46 flags held up when read by hand, and Claude did those checks, so the rate is rough. The main limit is that the test-output parser misses many runs. Questions about the hooks or the parser are welcome.

## LinkedIn

I built a tool to catch coding agents saying "tests pass" without proof. It was wrong 43 times out of 46.

In one week my agents wrote "done", "fixed" or "tests pass" 948 times. A rule I wrote flagged 315 of those as unverified. That is a third of the claims.

Then I read 46 of the flags one by one with the full session open. 3 held up.

For anyone who runs coding agents in a team: the raw count overstated the problem. In 22 of the 43 misses the tests had run and my rule did not recognise the command. In 12 the claim was about a document or data, where a test run is the wrong proof.

Two limits. Claude did the hand checks, so I read 3 of 46 as about 1 in 15. And it is one engineer with a review step around the agents.

For the engineer: the plugin records edits and test runs on your machine, makes no network calls and never blocks the agent. It is free and MIT licensed. I wrote it. As a warning it was too noisy, so I keep it as a record.

Run any new check silently for a week and read what it would have said before it speaks.

#AIEngineering #ClaudeCode #SoftwareQuality

For Vitalii: put the link in the first comment: https://serbyn.io/tools/proof-of-green
