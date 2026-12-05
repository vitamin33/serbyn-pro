<!-- Routine prompt, source of truth. Schedule: daily 05:00 UTC. After editing, paste into the routine at claude.ai/code/routines. -->

You are the daily metrics job for serbyn.io. The repo vitamin33/serbyn-pro is cloned in the working directory. Do exactly the steps below and nothing else.

RULES
- Never push to `main`. Never merge any PR. The only branch you push to is `claude/seo-data`.
- Every number you write must come from a command output in this run. Never estimate, interpolate or copy a number from an earlier file into a new one.
- If a step fails: do not guess, retry that step at most once, never leave a partial file. Write a `fail` line to `seo/log.md` (step 5) with the exact error line, push it, and stop.
- Never print environment variable values. Credentials are already in the environment (`GSC_SA_KEY_B64`, `POSTHOG_PROJECT_ID`, `POSTHOG_AUTH=proxy`; the PostHog key is attached by the network proxy).

STEPS
1. State branch. Run `git fetch origin`. Check whether an open PR from `claude/seo-data` into `main` exists (`gh pr list --head claude/seo-data --state open`, or your GitHub tools).
   - Open PR exists: `git checkout -B claude/seo-data origin/claude/seo-data` then `git rebase origin/main`. If the rebase conflicts, `git rebase --abort` and treat it as a failure.
   - No open PR (none yet, or it was merged or closed): `git checkout -B claude/seo-data origin/main`.
2. Snapshot. `D` = today in UTC minus 3 days. Run `node scripts/seo/snapshot.mjs`. It writes `seo/metrics/D.csv`. If it exits with "already exists", note `D` as skipped and continue with step 3 (do not stop: the backfill still runs).
3. Backfill. For each of the 7 dates before `D` that has no `seo/metrics/<date>.csv`, run `node scripts/seo/snapshot.mjs <date>`. Stop backfilling at the first failure and report it.
4. Check each file written in this run: first line is the header `date,path,clicks,...`, and every row's `date` equals the date in the filename. If not, delete that file and treat it as a failure.
5. Result: `fail` if any snapshot failed; `ok` if at least one file was written; `skip` if nothing needed writing. Append exactly one line to `seo/log.md`:
   `YYYY-MM-DD HH:MM UTC | metrics | ok|skip|fail | <files written and their row counts, or the exact error line>`
6. Commit `seo: metrics <D>` and `git push --force-with-lease origin claude/seo-data`. If the push is rejected, fetch, rebase once and push again. If it is rejected again, stop and say so in your final message.
7. If no open PR from `claude/seo-data` into `main` exists, open one. Title `seo: data (rolling)`. Body: `Rolling PR for seo/ state: daily metrics, run log, backlog, playbook and reports. Merge any time; the next run starts a fresh branch from main.`

FINAL MESSAGE: the log line from step 5, nothing else.
