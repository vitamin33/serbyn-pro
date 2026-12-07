# SEO playbook

What works for serbyn.io, based on its own data. Each entry has a date and its
evidence. The weekly task adds to **Observations** and only promotes something
to **Rules** after it has held for at least 4 weeks of data. Nothing goes in
here from general SEO advice without a link to the source.

## Rules (hard, from Vitalii)

- Never merge, never push to `main`. Every change is a PR from a `claude/*` branch.
- No invented numbers, quotes or benchmarks. Every claim traces to a repo, a
  log, `seo/metrics/*.csv`, or a linked source.
- If a tool or data source fails, write it to `log.md` and stop. Never fill a
  gap with an estimate.
- Merging a post PR publishes it. Drafts in PRs are publish-ready: no
  `draft: true` in the frontmatter.
- Publishing cadence: Vitalii merges 2–3 posts a week. Recommend 4–5 only when
  new posts index within days and impressions grow week over week; otherwise
  hold or cut.

## Data sources

| What | Command | Notes |
|---|---|---|
| Daily per-URL snapshot | `node scripts/seo/snapshot.mjs [date]` | default date = today − 3 (GSC lag); writes `seo/metrics/<date>.csv`; refuses to overwrite |
| GSC per-URL | `node scripts/seo/gsc.mjs pages <start> [end]` | final data only |
| GSC per-URL + query | `node scripts/seo/gsc.mjs queries <start> [end]` | most queries are anonymized at this volume |
| GSC index status | `node scripts/seo/gsc.mjs inspect <url>` | URL Inspection API, 2,000/day per property |
| Visits + conversions per path | `node scripts/seo/posthog.mjs visits <start> [end]` | pageviews, visitors, newsletter_subscribe, blog_cta_click (Calendly link), crosslink_click |
| IndexNow ping | runs on every production build (`postbuild`) | goes via Seznam / Yep / Yandex; api.indexnow.org and bing.com reject the key |

Known gaps: completed Calendly bookings are not recorded
(`CALENDLY_WEBHOOK_SIGNING_KEY` unset in Vercel); newsletter signups go to
Resend, not beehiiv. GSC days are US Pacific time, PostHog days are the project
timezone, so the two can disagree by a few hours at day edges.

## Baseline (2026-12-05)

- 19 blog posts, all published, dated 2026-05-26 to 2026-11-20.
- GSC overview (screenshot, 2026-12-04): 34 pages indexed, 17 not indexed.
- GSC 2026-09-01..12-02, all pages: 3 clicks total. Most impressions:
  /blog/audit-claude-code-codex-session-logs-locally 107 impr, avg pos 28.6;
  / 54 impr, pos 4.7; /blog/what-is-a-false-green-ai-coding-agent 27 impr,
  pos 12.9; /blog/claude-code-prompt-cache-rebuild-triggers 22 impr, pos 41.4.
- PostHog, $pageview on serbyn.io: 36 in November 2026; 2–15 per week since
  September.

## Observations (to test, not rules yet)

- 2026-12-05: the queries that reach the site are long and literal: an exact
  Claude Code UI message ("the prompt cache has likely expired, so your next
  message will re-cache"), and full questions ("how do i collect logs and
  traces from the claude agent sdk?", pos 5.7). Evidence: GSC queries
  2026-09-01..12-02. Hypothesis: titles and H2s that quote the exact message
  or question get impressions faster than coined terms like "false green".
- 2026-12-05: the coined-term posts ("false green") get few impressions:
  /blog/what-is-a-false-green-ai-coding-agent 27 impr in 3 months, while the
  how-to post on session logs got 107. Same window. Too little data to call.
- 2026-12-07: new posts get impressions inside the CSV window, but first-impression day cannot be dated. Both 2026-11-20 posts already show impressions on 2026-11-26, the first CSV day (6 days after their date; earlier days are not in the CSVs). Both are `Submitted and indexed` per URL Inspection (last crawl 2026-11-24 and 2026-11-25). Evidence: seo/metrics 2026-11-26..12-04 (9 days), gsc inspect 2026-12-07.
- 2026-12-07: position, not CTR, is the bottleneck. 0 clicks on 139 impressions across all paths; the two pages with >=20 impressions sit at avg position 52.4 (audit post, 50 impr) and 43.4 (cache-triggers post, 28 impr). Evidence: seo/metrics 2026-11-26..12-04 (9 days). Title/description rewrites cannot help until a page ranks in the top 20.
