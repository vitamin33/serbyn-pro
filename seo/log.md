# SEO run log

One line per run, newest last. Format:
`YYYY-MM-DD HH:MM UTC | task | result | details`
task = setup · metrics · draft · refresh · weekly · monthly. result = ok · fail · skip.

2026-12-05 | setup | ok | seo/ created; first snapshot seo/metrics/2026-12-02.csv (gsc 7 paths, posthog 0 pageviews that day)
2026-12-06 16:40 UTC | metrics | fail | [snapshot] ERROR scripts/seo/posthog.mjs failed: [posthog] ERROR query HTTP 403: {"type":"authentication_error","code":"not_authenticated","detail":"Authentication credentials were not provided.","attr":null}
