# SEO backlog

Niche: agent reliability, Claude Code / Codex cost, evals, hooks. Not broad "AI".

How the daily draft task uses this file: take the first row in **Next** with
status `ready`, check the live SERP and the **Published** table for overlap,
write one draft, set the row to `drafted (PR #n)`. The weekly task refills it.

Rules for rows:
- `Query source` says where the target query came from. `GSC` rows are real
  queries the site already got impressions for (window, impressions, avg
  position). `hypothesis` rows have no data behind them yet; treat them as
  lower priority than any GSC row.
- `Grounding` names the repo, log or data the post will be built on. A row
  with no real grounding stays `needs-grounding` and is skipped.
- No search volumes here unless they come from a tool output that is linked.

Status values: `ready` · `needs-serp-check` · `needs-grounding` · `covered (slug, pos p)` · `drafted (PR #n)` · `published (date)` · `dropped (reason)`

## Next

| # | Topic | Target query | Intent | Query source | Grounding | Overlap risk | Status |
|---|---|---|---|---|---|---|---|
| 1 | Refresh: add the exact Claude Code message "the prompt cache has likely expired, so your next message will re-cache" as an H2 with what it means and what it costs | the prompt cache has likely expired, so your next message will re-cache | troubleshooting | GSC 2026-09-01..12-02: 2 impr, pos 62–69, on /blog/claude-code-prompt-cache-rebuild-triggers | existing triggers + cost posts; github.com/vitamin33/claude-code-statusline (cache analyzer) | it IS that post: refresh, not a new URL | drafted (PR #25) |
| 2 | Where Codex CLI keeps its logs and how to read them | how to see codex logs | how-to | GSC 2026-09-01..12-02: "how to see codex logs" 1 impr pos 8; "codex logs" 2 impr pos 27, both on the audit post | github.com/vitamin33/proof-of-green `analysis/audit.py` (reads `~/.codex/sessions`) | /blog/audit-claude-code-codex-session-logs-locally covers Codex logs in passing; new post must be Codex-only and link to it | drafted (PR #27, as refresh of the audit post) |
| 3 | Collecting logs and traces from the Claude Agent SDK | how do i collect logs and traces from the claude agent sdk | how-to | GSC 2026-09-01..12-02: 3 impr, pos 5.7, on the audit post | none yet: needs a real Agent SDK run with tracing from Vitalii's own code | low: audit post is about CLI transcripts, not SDK telemetry | needs-grounding |
| 4 | Claude Code audit logs for a team (who ran what, where it is recorded) | claude audit logs | informational, likely admin/compliance | GSC 2026-09-01..12-02: "claude audit logs" 7 impr pos 70; "add audit logs to claude code app" 5 impr pos 76 | proof-of-green audit script; official Anthropic docs for anything about admin features (link, do not paraphrase from memory) | medium: audit post ranks for it at pos 70; decide new post vs. refresh after SERP check | dropped (SERP: top results are hook/OpenTelemetry/Enterprise guides with first-hand setups, audit post already covers local transcripts) |
| 5 | A cost-aware status line for Claude Code: what the next message will cost before you send it | claude code statusline cost | how-to | hypothesis | github.com/vitamin33/claude-code-statusline | low: /tools page is the calculator, no post on the status line yet; link both ways | drafted (PR #30) |
| 6 | Pre-registered thresholds for agent evals: deciding what "fail" means before the run | pre-registered agent eval | informational | hypothesis | github.com/vitamin33/agent-eval-labs | medium: /blog/same-model-0-and-100-… targets "how to evaluate AI agents" | drafted (PR #33) |
| 7 | Codex CLI vs Claude Code: cost per finished task on the same work | codex vs claude code cost | comparison | hypothesis | none yet: needs Vitalii's own paired runs with token logs | low | needs-grounding |
| 8 | What the Claude Code status line "prompt cache warm" countdown means and when it resets | prompt cache warm about 60 minutes left | troubleshooting | GSC 2026-11-06..12-04: 2 impr, pos 81.5, on /blog/claude-code-prompt-cache-rebuild-triggers | github.com/vitamin33/claude-code-statusline (cache analyzer) | medium: overlaps row 1 refresh and row 5; decide refresh vs new post after SERP check | dropped (SERP: top 10 are dedicated cache-countdown status line tools and an explainer titled with this exact query; we have nothing first-hand beyond PR #30) |
| 9 | Where Claude Code keeps its logs and how to read them | claude code logs | how-to | GSC 2026-11-06..12-04: "claude code log" 2 impr pos 81, "claude code logs" 1 impr pos 68, "claude code session logs" 1 impr pos 80, all on the audit post | github.com/vitamin33/proof-of-green `analysis/audit.py` (reads `~/.claude/projects`) | high: audit post (refresh in PR #27) already targets this; only worth a new URL if the SERP shows a Claude-only gap | dropped (SERP: top 10 are dedicated where-are-Claude-Code-logs-stored guides; audit post already covers it, refresh in PR #27 merged) |
| 10 | Catching "tests pass" claims from a coding agent that never ran the tests | claude code says tests pass but did not run them | troubleshooting | hypothesis | github.com/vitamin33/proof-of-green (per-reply record of whether tests ran) | medium: /blog/what-is-a-false-green-ai-coding-agent and the stop-hook post cover the mechanism; this one must be the symptom-first how-to | dropped (SERP: top 10 are first-hand dev.to posts, a GitHub issue with measured counts and Stop-hook plugins; our proof-of-green and stop-hook posts already cover it) |
| 11 | How many runs before an agent eval pass rate means anything | how many runs to evaluate an ai agent | informational | hypothesis | github.com/vitamin33/agent-eval-labs (run ledgers with n per cell) | medium: /blog/the-calibration-ledger-58-runs-93-pass-n-is-small covers n=58; this must add a worked interval, not repeat it | dropped (SERP: top results are arXiv papers with worked Wilson intervals (AgentAssay, 45 of 50) and a practitioner post on 4 of 5 runs; our checkpoint and verifier-gap posts already carry the 40-per-arm Wilson intervals from agent-eval-labs, nothing new to add) |

## Published

Primary keyword = first entry of `keywords` in the post's frontmatter. Use this
table for the cannibalization check before drafting.

| Date | Slug | Primary keyword |
|---|---|---|
| 2026-12-19 | claude-code-after-an-hour-idle-continue-compact-or-new-session | claude code compact or clear |
| 2026-11-20 | claude-code-prompt-cache-rebuild-cost | claude code prompt cache |
| 2026-11-20 | claude-code-prompt-cache-rebuild-triggers | claude code cache invalidation |
| 2026-10-25 | audit-claude-code-codex-session-logs-locally | claude code session logs |
| 2026-10-25 | claude-code-stop-hook-test-after-last-edit | claude code stop hook |
| 2026-10-25 | does-codex-cli-have-hooks | does codex cli have hooks |
| 2026-10-25 | what-is-a-false-green-ai-coding-agent | false green |
| 2026-10-22 | proof-of-green-checks-every-done | false green detection |
| 2026-09-30 | enforced-checkpoint-0-of-40-silent-failures-vs-22-of-40 | agent reliability |
| 2026-09-22 | self-verification-cost-1-64x-and-caught-nothing | LLM cost optimization |
| 2026-09-22 | the-api-served-a-different-model-and-my-check-passed | model pinning |
| 2026-09-08 | nine-times-the-eval-tried-to-lie-to-me | eval harness false green |
| 2026-09-06 | same-model-0-and-100-where-the-verifier-gap-actually-lives | how to evaluate AI agents |
| 2026-06-23 | the-arc-since-the-six-were-caught | trajectory evaluation |
| 2026-06-17 | the-calibration-ledger-58-runs-93-pass-n-is-small | agent calibration ledger |
| 2026-06-12 | false-greens-three-structural-observations | false green agent eval |
| 2026-06-08 | one-sided-contracts-break-agent-pipelines | agent contract drift |
| 2026-06-03 | qa-is-only-as-honest-as-its-coverage | false green CI |
| 2026-05-30 | permissive-parsing-is-a-false-green-factory | permissive parsing |
| 2026-05-26 | six-false-greens-in-a-self-auditing-agent-pipeline | false green detection |
