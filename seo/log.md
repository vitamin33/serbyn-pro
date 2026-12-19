# SEO run log

One line per run, newest last. Format:
`YYYY-MM-DD HH:MM UTC | task | result | details`
task = setup · metrics · draft · refresh · weekly · monthly · distribute. result = ok · fail · skip.

2026-12-05 | setup | ok | seo/ created; first snapshot seo/metrics/2026-12-02.csv (gsc 7 paths, posthog 0 pageviews that day)
2026-12-06 16:40 UTC | metrics | fail | [snapshot] ERROR scripts/seo/posthog.mjs failed: [posthog] ERROR query HTTP 403: {"type":"authentication_error","code":"not_authenticated","detail":"Authentication credentials were not provided.","attr":null}
2026-12-06 17:33 UTC | metrics | ok | 2026-12-03.csv 9 rows, 2026-12-01.csv 6, 2026-11-30.csv 5, 2026-11-29.csv 3, 2026-11-28.csv 5, 2026-11-27.csv 7, 2026-11-26.csv 9
2026-12-06 17:41 UTC | refresh | ok | https://github.com/vitamin33/serbyn-pro/pull/25
2026-12-07 05:02 UTC | metrics | ok | 2026-12-04.csv 7 rows
2026-12-07 06:05 UTC | refresh | ok | https://github.com/vitamin33/serbyn-pro/pull/27 (draft row 2 switched to refresh: audit post at pos 8)
2026-12-07 07:40 UTC | weekly | ok | hold at 2-3/week, https://github.com/vitamin33/serbyn-pro/pull/28
2026-12-08 05:02 UTC | metrics | ok | 2026-12-05.csv 5 rows
2026-12-08 06:12 UTC | draft | ok | https://github.com/vitamin33/serbyn-pro/pull/30 (row 4 dropped on SERP)
2026-12-09 05:01 UTC | metrics | ok | 2026-12-06.csv 3 rows
2026-12-09 06:20 UTC | draft | ok | https://github.com/vitamin33/serbyn-pro/pull/33
2026-12-10 05:02 UTC | metrics | ok | 2026-12-07.csv 10 rows
2026-12-10 06:25 UTC | draft | skip | rows 8, 9, 10 dropped on SERP check (all crowded with first-hand posts); row 11 untouched, needs a fresh run
2026-12-11 05:02 UTC | metrics | ok | 2026-12-08.csv 9 rows
2026-12-11 06:20 UTC | draft | skip | row 11 dropped on SERP check (worked Wilson intervals already ranking, our posts already cover n=40 and n=58); rows 3 and 7 need-grounding; backlog empty, needs a weekly refill
2026-12-12 05:03 UTC | metrics | ok | 2026-12-09.csv 12 rows
2026-12-12 06:12 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill
2026-12-13 05:02 UTC | metrics | ok | 2026-12-10.csv 11 rows
2026-12-13 06:12 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill
2026-12-14 05:02 UTC | metrics | ok | 2026-12-11.csv 5 rows
2026-12-14 06:12 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill (3rd day in a row)
2026-12-14 07:11 UTC | weekly | fail | repo listing (gh api users/vitamin33/repos) returned HTTP 403 twice, so backlog refill, report and playbook not done; steps 1-6 done: hold 2-3/week (impr 297 for 12-05..12-11 vs 100 for 11-28..12-04, 7 CSV days each, but only 1 comparable week; both 11-20 posts indexed), https://github.com/vitamin33/serbyn-pro/pull/34
2026-12-15 05:02 UTC | metrics | ok | 2026-12-12.csv 5 rows
2026-12-15 06:15 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill (4th day in a row, last weekly refill failed on repo listing 403)
2026-12-16 05:02 UTC | metrics | ok | 2026-12-13.csv 6 rows
2026-12-16 06:15 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill (5th day in a row)
2026-12-17 05:02 UTC | metrics | ok | 2026-12-14.csv 12 rows
2026-12-17 06:10 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill (6th day in a row)
2026-12-18 05:02 UTC | metrics | ok | 2026-12-15.csv 14 rows
2026-12-18 06:12 UTC | draft | skip | no ready rows in Next (rows 3 and 7 still needs-grounding, rest drafted or dropped); backlog needs a weekly refill (7th day in a row)
