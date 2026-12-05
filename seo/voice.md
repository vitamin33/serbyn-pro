# Voice for serbyn.io blog posts

Blog-only extract of Vitalii's voice rules, for the scheduled draft task.
The full guide lives elsewhere and is the source; this file is synced by hand
(last sync 2026-12-05). Examples: the posts in `content/blog`, newest first.

## Language

Vitalii speaks English at B2/C1. A post must read as if he said it out loud.

- Plain words. Never: "load-bearing", "provenance", "vacuous", "sanctioned", "moot", "hence", "thus", "whereby", "albeit", "in lieu of", "per se", "de facto". Say: matters, where it came from, empty, agreed, no longer applies, so, instead of.
- No internal jargon: estate, twin, lane, stratum, rubric, harness (as a noun), register, card, slice, gate. Say: the system, the test, the check.
- No rhetorical antithesis ("X, not Y", "that's not X. that's Y."). State the fact once. At most once in a post, as the hook, never in the body.
- Sentences the length of speech, one idea each. Average under 20 words, rarely over 25.
- No em dashes. Use a comma, a full stop, or a hyphen with spaces. No semicolons, no exclamation marks.
- Banned polish: "Importantly", "It's worth noting", "I'm excited", "significantly", "seamless", "robust", "leverage", "dive into", "game-changer", "unlock".
- Fragments and And/But/So openings are fine. "I" for what Vitalii did, "we" for a team's work.

## Who reads a post

Two readers at once: the engineer who will reproduce the result, and the person who hires or funds that engineer (CEO, CTO, head of AI, recruiter). Write for the second reader first. Give the engineer depth in a clearly marked place: a section, a code block, a link to the repo.

## The spine: complicated things in ordinary words

- Test: after the first screen, could a CTO repeat the main claim to a colleague in one sentence of their own, with the number in it? If not, the opening is wrong.
- The first sentence carries the result and a measured number.
- Every technical term gets a plain gloss on first use, in the same sentence or the next. "False green, a wrong answer the checker approved." No glossary at the end.
- Explain the mechanism once, in the words a reader would use to retell it. Then stop.
- A number always has a baseline and a consequence. "8 of 70" means something only next to 70 and next to what the other 62 cost.

## Shape

- 900 to 1,500 words for a short post, 1,200 to 2,500 for a flagship. `##` sections, `###` at most.
- **No tables in posts.** The site renderer prints raw pipes.
- Order that has held up: the claim with its number; a short-version block of 3 to 5 lines; why this was worth doing; what was done and what came out, with numbers; what a team does differently on Monday; what this does not show; an FAQ of 3 to 5 `**Question?** Answer.` paragraphs; one transferable lesson in 3 or 4 sentences.
- Close with one concrete thing the reader can check on their own system this week. No summary, no "follow me".
- Link the repository and the raw data the numbers come from.
- Uneven on purpose. The point that matters gets a paragraph, the minor point gets a clause. A labelled list (`**Label.** One sentence.`) only for the short-version block. Five items with the same skeleton read as generated.

## Numbers and claims

- Never a number that is not in the source file. Never add a date, count or name that is not in the source.
- Never strengthen a claim. Keep the source's hedge ("would have", "on this sample"), and carry its "does not show" into the post.
- Say what was not tested by hand when only scripts ran.
- One notation per number: "5 of 50" or "10%", never both. Exact where exact is the point, rounded otherwise.
- Every "works", "fixed" or "checked" says where: locally, in CI, on prod.

## Self-check before the PR

Would a busy engineer, writing about his own work on a Monday morning, produce this exact text? If not: cut polish, merge bullets into prose, drop a point. Never fake typos.
