# Launch: the free tools library

Hub: https://serbyn.io/tools
Strongest measured result: 24% of my Claude Code spend, at API list price, was prompt-cache rebuilds (1,119 rebuilds, $4,612, 68,700 requests, and 20.5% on a second run). Source: content/blog/claude-code-prompt-cache-rebuild-cost.md and the tool pages for the cache checker and the status line.
Six pages in the library, from lib/tools/library.ts: scorecard, proof-of-green, Stop hook, session log audit, cache rebuild checker, status line.

## Reddit

Subreddit: r/ClaudeAI. Post it in a week when you have not posted another draft there.

Title: 24% of my Claude Code spend at API list price was prompt-cache rebuilds. I put the free tools from my logs on one page

Body:

I counted 68,700 of my own Claude Code requests. 1,119 prompt-cache rebuilds cost $4,612 at API list price. That was 24% of everything my sessions would have cost on the API. A second run on 104,756 requests gave 20.5%. I am on a subscription, so none of it was billed to me.

I have since put the tools I built from my own session logs on one page. They are free.

For cost. A browser tool that counts the rebuilds in your Claude Code logs and prices them, with nothing uploaded. And a status line with a cache countdown and the price of the next message.

For checking that "done" means done. A Claude Code plugin called proof-of-green that checks each "done" or "tests pass" against the test runs that happened. The Stop hook behind it, with the code in full. A local command that audits your Claude Code and Codex session logs and prints counts only. And a twelve-question self-check.

A caution on the reliability tools. In one week my rule flagged 315 of 948 completion claims, and 3 of 46 flags held up when read by hand. Claude did those hand checks, so read it as about 1 in 15. I use the plugin as a record.

The numbers are one user with long sessions and big contexts. I wrote all of it. The page: https://serbyn.io/tools

For Vitalii: Check the subreddit rules on self-promotion before posting.

## LinkedIn

24% of what my Claude Code sessions would have cost on the API went to prompt-cache rebuilds.

That is from 68,700 of my own requests. 1,119 rebuilds cost $4,612 at list price. A second count on 104,756 requests gave 20.5%. I am on a subscription, so none of it was billed to me. The dollars show load.

My cache hit ratio was 97.5%. That number alone said nothing needed fixing.

I measured it from the session logs that Claude Code and Codex already keep on the laptop. The tools I built for that are now on one page, and they are free.

For cost, there is a browser checker for your own logs and a status line that shows the price of the next message. For reliability, there is a plugin that checks each "done" against the test runs behind it, a local log audit that prints counts only, and a twelve-question self-check.

For a CTO or head of AI: the same approach works on a team. Read the logs, count, and look at the dollars of single requests instead of the average. One caution. In my reliability numbers, 3 of 46 flags held up when read by hand, and Claude did that reading.

For the engineer: the code is on each page.

#AIEngineering #ClaudeCode #LLMCost

For Vitalii: put the link in the first comment: https://serbyn.io/tools
