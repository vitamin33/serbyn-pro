# Claude Code Reliability and Cost Kit: checklist

Tick each box as you go. The details are in GUIDE.md under the same step number.

## Before you start

- [ ] Claude Code is installed. The status line needs version 2.1 or newer.
- [ ] `python3` is 3.9 or newer.
- [ ] `bash`, `jq` and `git` are installed.
- [ ] You are on macOS or Linux. The audit is untested on Windows.

## Step 1: proof-of-green

- [ ] `claude plugin marketplace add vitamin33/proof-of-green`
- [ ] `claude plugin install proof-of-green@proof-of-green`
- [ ] You saw `2 userConfig options not yet set`. That is expected.
- [ ] Claude Code is restarted, including sessions that were already open.
- [ ] You know the plugin starts in observe mode. It records and stays silent.
- [ ] Optional: you switched to warn with `/plugin configure proof-of-green@proof-of-green`, then restarted.
- [ ] Optional: you set `test_command` to your project's full test command.
- [ ] After a session with some edits, `/proof-of-green:report` shows numbers.

## Step 2: status line

- [ ] `git clone https://github.com/vitamin33/claude-code-statusline`
- [ ] `cd claude-code-statusline && ./install.sh`
- [ ] You opened a new Claude Code session and the status line shows.
- [ ] You found the cache segment (`cache`, `req`, `ttl`) on the third line.
- [ ] You know where the backups are: `*.bak-` files in `~/.claude/`.

## Step 3: session log audit

- [ ] `git clone https://github.com/vitamin33/proof-of-green` and `cd proof-of-green`, or use the `proof-of-green/` folder in the kit.
- [ ] `python3 analysis/audit.py --since <date> --out audit.txt`
- [ ] You read the "no fresh test run" count as a flag. It tells you where to look.
- [ ] You looked at the "then failed" cases by hand.

## Step 4: cache analysis

- [ ] `python3 analyze_cache.py` from the `claude-code-statusline/` folder.
- [ ] `python3 analyze_cache.py --since <date> --causes`
- [ ] You know your hit ratio, your `cold $` and the top cause of rebuilds.

## Each week

- [ ] `/proof-of-green:report --all`
- [ ] `python3 analysis/audit.py --since <date a week back>`
- [ ] `python3 analyze_cache.py --since <date a week back> --causes`

## Know the limits

- [ ] A passing test suite can still be a weak one. None of this checks test quality.
- [ ] A flag is a place to look. It is not proof of a problem.
- [ ] The dollars are list prices.
