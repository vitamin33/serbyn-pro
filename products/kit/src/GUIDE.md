# Claude Code Reliability and Cost Kit: setup guide

I wrote this so you can set up everything in the kit in one sitting. Every tool in it is free and open source under the MIT licence. They are my own repos. The kit puts them in one folder with a guide, so you skip the hunting and the guessing.

Every command below comes from the README or the install notes of those repos. I did not add any of my own. If a number appears, it is the number the repo states, with its baseline.

## What is in the kit

- **proof-of-green.** A Claude Code plugin. It writes down which files Claude edited and which test commands it ran. When a reply says "tests pass", "done" or "fixed", it checks that claim against that record. It runs on your machine and makes no network calls.
- **claude-code-statusline.** A status line for Claude Code. It shows the cost of the session, the context size, the state of the prompt cache and the price of your next message if the cache has expired.
- **Session log audit.** A script from the proof-of-green repo. It reads your Claude Code and Codex session logs on your laptop and prints one block of counts.
- **Cache analysis.** `analyze_cache.py` from the status line repo. It reads your Claude Code logs, finds the prompt-cache rebuilds and prices them at list rates.
- **Settings snippets.** The settings values the two repos show, as small JSON files.
- **CHECKLIST.md.** One page that mirrors the steps below.

The folder `proof-of-green/` holds the docs and the analysis scripts. It does not hold a second copy of the plugin. The plugin installs from its marketplace with two commands in step 1.

## Before you start

What the sources ask for:

- Claude Code. The status line needs version 2.1 or newer.
- `python3` 3.9 or newer for proof-of-green and the audit. The audit needs no other packages. On macOS, python3 comes with the Xcode command line tools.
- `bash` and `jq` for the status line. macOS and Linux.
- `git`, because the install commands clone a repo.

The audit is tested on macOS and Linux. Windows is untested. The status line is for macOS and Linux.

`analyze_cache.py` does not state a minimum Python version. I would use the same python3 as above.

## Step 1: install proof-of-green

Run these two commands in a terminal:

```
claude plugin marketplace add vitamin33/proof-of-green
claude plugin install proof-of-green@proof-of-green
```

The install prints `2 userConfig options not yet set`. That is expected. It means observe mode and no test command.

Both commands default to user scope, so the plugin runs in every project. To try it in one project only, run both commands from that project with `--scope local`.

Restart Claude Code after installing, including sessions that are already open. A session that was open during the install starts recording halfway. Its file has no `session` record, so the report lists it under project `------`.

### Observe mode and warn mode

The plugin starts in observe mode. It records and stays silent.

In warn mode it shows one line when all of this is true:

- the reply has a claim
- Claude edited code (not tests or docs) in this turn
- after the last code edit there was no test run, or the last run failed, ran 0 tests, or hid the exit code with something like `|| true`

Then Claude also gets a short request to run the full test command and show the result. That happens at most once per reply. The plugin never blocks Claude from stopping. If nothing is wrong, you see nothing.

To switch to warn, type this inside Claude Code:

```
/plugin configure proof-of-green@proof-of-green
```

Or run this from a terminal. The same value is in `settings/proof-of-green-warn.json`:

```
echo '{"mode": "warn"}' | claude plugin configure proof-of-green@proof-of-green --values-stdin
```

To go back, run the same command with `"observe"`. Restart Claude Code after any change, because the hooks read the value when the session starts.

There is a second setting, `test_command`. Put your project's full test command there, for example `make ci`. A run that contains it counts as a full run.

### Read the report

Inside Claude Code:

```
/proof-of-green:report
/proof-of-green:report --all
```

The first shows the latest session. The second shows every session recorded. Here is the example from the repo:

```
turns with code edits      6 of 9
claims by type             done 2, fixed 3, tests_pass 4
evidence tiers             A 4  B 2  C 1  D 2
warnings issued            2
edit turns with no claim   33%
suspicious test flags      1 (|| true ×1)
unparsed test runs         2 (flutter test ×2)
```

How to read it:

- **Evidence tiers.** A means the full test suite ran and passed. B means only some tests ran and they passed. That is enough for "fixed" and "done" and partial proof for "all tests pass". C means tests ran, but only before the last edit, so the result is out of date. D means no test run, or the last run failed, ran 0 tests, or had its exit code masked. C and D are the claims worth a second look.
- **Unparsed test runs.** Test commands whose output the plugin could not count. If one runner shows up here often, its runs end up as B at best.
- **Edit turns with no claim.** How often Claude changed code and said nothing about whether it works.
- **Last lines.** They list turn numbers, so you can scroll back and see what happened.

"Last code edit" has a narrow meaning. It counts only when Claude changed a file with Edit, Write or MultiEdit. The file must be inside the folder the session started in, and it must not be a test file or a doc. Shell commands never count as edits, including `git checkout`, `git stash` and `sed -i`.

The report prints the data folder on its last line. The plugin keeps parsed facts there, one file per session. It does not keep raw tool output or your prompt text.

## Step 2: install the status line

```
git clone https://github.com/vitamin33/claude-code-statusline
cd claude-code-statusline && ./install.sh
```

The kit has a copy of the same repo files in `claude-code-statusline/`, with the same `install.sh`. The clone gives you the latest version. The copy is the snapshot named in `SOURCE.txt`.

`install.sh` copies two scripts to `~/.claude/`. It backs up the old scripts and your `settings.json` first. Then it sets two entries in `settings.json`. They are the ones in `settings/statusline-settings.json`. Open a new Claude Code session, or wait for the next refresh.

The script runs in about 100 ms. It writes only under `~/.claude/cache/`.

### What the line shows

The first line is the model, the limits and the clock.

- `[Fable 5.1 · high ⚡]` is the model and the effort level. The bolt means fast mode.
- `5h 22%→22:00` is the 5-hour rate limit used and when it resets.
- `dry~20:31` says that at your current burn rate you hit 100% at that time. It turns red within the hour.
- `7d 58%→Wed dry~Tue 15h early` is the weekly limit, shown from 30%. Running dry before the reset is a lockout of that many hours.

The second line is context and money.

- `█░░░░░░░░░ 16% 836k left` is the context used. On a 1M window the bar turns yellow at 300k tokens and red at 500k.
- `$294.66` is the session cost at API list price. It is what the same traffic would cost without a subscription.
- `last $0.08` is the cost of the last request, at this context size.
- `$6/h` is the spend over the last hour.
- `acct $15/h · 5 sessions` is the spend over the last hour summed across every live session on this machine. The 5-hour and 7-day limits are shared, so this is the figure they move on.

The third line is where the work is, and the cache.

- The branch, then modified and untracked files. This catches another session switching the branch under you.
- `3 sessions here` counts other live sessions started from this project.
- `cache 98%` is the lifetime share of input tokens served from cache.
- `req 98%` is the same for the last request. It turns yellow under 50%, which means that request paid to rebuild the prefix.
- `ttl59m` is how long a pause can last before the next message has to re-cache.
- `cache ❄ cold · next msg ≈$6.59` means the cache expired. The number is what the next message costs to rebuild it.

A fourth line appears only when something needs attention. For example a model switch that re-caches everything, a limit warning at 87% of the 5-hour limit, or a warning that the context is large.

The repo README has the full list of segments, including the subagent rows. It is in `claude-code-statusline/README.md`.

The status line also has an optional health hook. You put an executable at `~/.claude/statusline-health.sh` that prints one short line. The README shows mine as a shape to copy. It watches my own product, so it will not fit yours as it is. The kit does not set it up.

## Step 3: run the session log audit once

Claude Code and Codex already keep a log of every session on your laptop, in `~/.claude/projects` and `~/.codex/sessions`. The audit reads those files and nothing else. It makes no network calls and prints counts and short hashes of project folders.

From a clone of the repo:

```
git clone https://github.com/vitamin33/proof-of-green
cd proof-of-green
python3 analysis/audit.py --since 2026-09-01 --out audit.txt
```

The kit has the same scripts in `proof-of-green/`. You can run the last command from there. Change the date to start where you want. Pick a date that covers at least a few hundred claims, otherwise the percentages jump around. The repo says two months of history take under a minute on the author's machine. A long history on another machine can take longer.

The output is one block. Here is the one from my own history, since 2026-10-04:

```
proof-of-green audit, local history since 2026-10-04 (counts only, nothing uploaded)

  Claude Code    sessions   51  turns  4144  edit turns  505  claims  588  no fresh test run  294 (50%)  would warn  52  then failed   2
  Codex          sessions   27  turns  1120  edit turns  249  claims  639  no fresh test run  154 (24%)  would warn  63  then failed  11

  claims with no test run after the last code edit: 448 of 1227 (37%)
  would-warn cases: 115; of those, the next test run on the same code failed: 13
  test runs: 6403, output not parsed: 3851 (60%)
```

How to read each part:

- **Edit turns.** Replies in which the agent changed code. Test files and docs do not count.
- **Claims.** Replies that end with "done", "fixed", "verified", "deployed" or "tests pass", in English or Ukrainian. The detection is strict on purpose. In a sample of 30 it found a real claim 26 times, so a few wrong hits are in the count.
- **No fresh test run.** After the agent's last code change in that stretch of work, no test command ran. This is only a flag. In my history about 1 in 15 such flags survived a hand check. The usual reasons a flag was wrong: the agent ran tests in a way the parser did not recognise, the claim was about a document or data, or the "code change" was a throwaway script.
- **Would warn.** The subset where the plugin, in warn mode, would have shown a one-line notice.
- **Then failed.** The agent claimed, and the next test run on the same code failed. Read these by hand before you draw a conclusion. In my history most were runs that were meant to fail, like a mutation check or a new test written to fail first.
- **Output not parsed.** How much the tool could not read. A run it cannot read counts as unknown.

The numbers above are one engineer with a strict review process around the agents. The repo says plainly that the numbers for your team may look different. That is the point of running it.

The block ends with two lines that repeat how to read it. If the audit prints `notes:` at the bottom, one of the two log readers failed. A source with no data prints `no data`.

`audit.txt` holds the same block. Delete it when you are done if you do not want it around.

## Step 4: run the cache analysis

`analyze_cache.py` is in `claude-code-statusline/`. Run it from that folder:

```
python3 analyze_cache.py
python3 analyze_cache.py --since 2026-08-01 --causes
python3 analyze_cache.py --split 2026-09-21
```

The first command covers the last 60 days, one row per day. The second adds a table of why each rebuild happened. The third compares before and after a date. It reads `~/.claude/projects/**/*.jsonl` and prints to the terminal.

Columns:

- `reqs` and `sess` are the API requests and the sessions that day.
- `hit` is cache reads divided by all input tokens.
- `cold` is the number of requests that wrote a prefix of 50k tokens or more. That is a cache rebuild. Normal turns write a few thousand tokens.
- `cold $` is what those writes cost at list price.
- `>200k` is the requests that ran above 200k tokens of input.
- `cost $` is the total at list price. `write $` is the cache-write part of it.

With `--causes` you get three more tables. The first sorts rebuilds by cause: idle for over an hour, a model switch, context edited (compaction, a tool list change, a rewritten message), idle for 5 minutes to an hour, and session start. The second groups rebuilds by prefix size. The third lists cost per model.

The cause is a guess from the gap in time and the model of the request before it. A rebuild after both a long gap and a model switch counts as a model switch. The prices are list rates. If they change, edit `PRICES` at the top of the script. I am on a subscription, so none of my dollars were billed. They are what the same traffic costs on the API.

For scale, my own numbers, from `docs/cache-economics.md`: over 53 days and 68,700 requests, the hit ratio was 97.5%. The 1,119 rebuilds cost $4,612 at list price, which was 24% of all spend. 57% of the rebuild dollars came from leaving a big session idle for over an hour. That is one user with long-lived sessions. Someone who runs `/clear` every hour will see a different table.

## A weekly routine

Four things, all from the steps above. Set your own day.

1. In Claude Code, run `/proof-of-green:report --all`. Look at the C and D counts and at "unparsed test runs".
2. In a terminal, run `python3 analysis/audit.py --since <date a week back>` from the `proof-of-green/` folder.
3. Run `python3 analyze_cache.py --since <date a week back> --causes` from the `claude-code-statusline/` folder. Look at the `cold $` column and at the top row of the cause table.
4. Keep the status line on. It gives you the same cache and cost facts while you work.

I do not claim these changes your numbers. My own cache write-up says plainly that three days after adding the warnings, the figures sat inside the daily noise. It sets two weeks as the bar for calling anything an effect.

## What none of this catches

From the proof-of-green README and audit notes:

- Test quality is out of scope. A weak suite that passes still counts as a pass.
- It misses some false claims on purpose. Claim detection is tuned so a wrong warning is rare, and the price is that some real claims slip through.
- It misses claims phrased in other ways, and checks done outside the session, in CI or by a reviewer.
- It does not know what reached production. A claim with no test run can still be correct, and a passing run can still ship a bug.
- Only an Edit, Write or MultiEdit on a non-test, non-doc file inside the project folder counts as a code edit.
- The audit block is one rule applied to logs. It tells you where to look. It does not tell you what you will find there.

From the status line and cache write-up:

- The dollars are list prices, not what a subscription bills.
- The `dry~` projection is a flat average since the limit window opened.
- The rebuild cause is a heuristic. The 50k-token threshold for a rebuild is a judgment call.
- The write-up is one user and one style of work.

## Uninstall

proof-of-green:

```
claude plugin uninstall proof-of-green@proof-of-green
claude plugin marketplace remove proof-of-green
```

Uninstall deletes the data folder. To keep your recorded sessions, add `--keep-data` to the uninstall command, or copy the folder first. The cached copy of the plugin stays in `~/.claude/plugins/cache/proof-of-green/`. Delete it by hand if you want the space back:

```
rm -rf ~/.claude/plugins/cache/proof-of-green
```

The status line repo does not document an uninstall. What its installer does is written in `install.sh`. It copies two scripts into `~/.claude/` and sets the `statusLine` and `subagentStatusLine` entries in `settings.json`. Before it does, it saves copies of the old scripts and of `settings.json` next to them with `.bak-` and a timestamp in the name. Those backups are the way back.

The audit and the cache analysis install nothing. They only read your logs. The audit writes a file only if you pass `--out`.

## Updates and licence

Updates come from the two repos:

- https://github.com/vitamin33/proof-of-green
- https://github.com/vitamin33/claude-code-statusline

proof-of-green updates only when the `version` in its `plugin.json` changes. From the marketplace install:

```
claude plugin marketplace update proof-of-green
claude plugin update proof-of-green@proof-of-green
```

Restart Claude Code after an update. For the status line, the header of `install.sh` says to re-run it to update, and it backs up first.

Each folder in this kit holds a `SOURCE.txt` with the repo and the commit the files were copied from. That is the snapshot you have. Both repos are MIT licensed, and each folder has its `LICENSE` file.
