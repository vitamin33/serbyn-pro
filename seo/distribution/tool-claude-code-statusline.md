# Tool: claude-code-statusline

Page: https://serbyn.io/tools/claude-code-statusline
Repo: https://github.com/vitamin33/claude-code-statusline
Angle: Reddit and Hacker News lead with the number (a 97.5% hit ratio hid 24% of spend). LinkedIn leads with what the tool did not change: my habit.
Sources: the tool page and content/blog/claude-code-prompt-cache-rebuild-cost.md (20.5%, 1.63% and 69% come from the post).

## Reddit

Subreddit: r/ClaudeCode. Readers there use Claude Code all day, see the cache message, and customise the status line.

Title: My Claude Code cache hit ratio was 97.5%, and rebuilds still cost 24% of spend at API list price

Body:

I counted 68,700 of my own Claude Code requests. The cache hit ratio was 97.5%, which looks like nothing to fix. But 1,119 prompt-cache rebuilds cost $4,612 at list price, which was 24% of what my sessions would have cost on the API. I count a request as a rebuild when it writes 50,000 tokens or more into the cache.

A written token costs far more than a read one. Rebuilds were 1.63% of requests. The biggest cause was coming back to a big session after more than an hour. A second run on 104,756 requests gave 20.5%.

I am on a subscription, so none of this was billed to me. The dollars are what the same traffic costs at API list price.

So I wrote a status line. It shows a countdown to when the cache expires. When the cache is cold it shows the price of the next message in dollars. It is two shell scripts.

What it does not do. It did not change my habit. Two months later I still come back to big sessions after an hour about 17 times a day. What I find useful is the price on the screen. "ok continue" in an old session costs about $3 before any work starts. The numbers come from one user with long sessions and big contexts.

I wrote it, MIT licensed. Install command and full source: https://serbyn.io/tools/claude-code-statusline

For Vitalii: Check the subreddit rules on self-promotion before posting.

## Hacker News

Title: Show HN: Claude Code status line with cache countdown and next-message cost

URL to submit: https://github.com/vitamin33/claude-code-statusline

Fit: good. It is a public repository people can install and run, so Show HN applies. It ships with the analysis script for counting rebuilds from your own logs. Submit the repository URL.

Suggested first comment (post it yourself right after submitting):

I wrote this. In my logs the cache hit ratio was 97.5% over 68,700 requests, and 1,119 rebuilds still cost 24% of spend at API list price. I am on a subscription, so those dollars were not billed. The status line shows the cache countdown and the price of the next message. It did not change my habits. It shows the price, which I find useful. My first study blamed model switches for too many rebuilds because I counted subagents as switches. The correction is in the cost post linked from the repository.

## LinkedIn

Two months after I put cost warnings in my Claude Code status line, I still came back to big sessions after an hour about 17 times a day.

The warnings worked as information. They did not change what I do.

Here is the background. My cache hit ratio was 97.5%, which looks healthy. But 1,119 cache rebuilds cost $4,612 at API list price. That was 24% of everything my sessions would have cost on the API. I am on a subscription, so none of it was billed to me.

For a CTO or head of AI: a ratio on a dashboard can be fine while the money sits in under 2% of requests. If your team uses coding agents on the API, ask what one request costs when the cache is cold. The hit rate will not tell you.

What I got from the status line is the price on the screen. I now know that "ok continue" in an old session costs about $3 before any work starts. A habit is a different problem, and a tool alone did not fix it.

For the engineer: two shell scripts, MIT licensed, I wrote it. It shows a cache countdown and the cost of the next message. My numbers are one user with long sessions and big contexts.

#ClaudeCode #LLMCost #DevTools

For Vitalii: put the link in the first comment: https://serbyn.io/tools/claude-code-statusline
