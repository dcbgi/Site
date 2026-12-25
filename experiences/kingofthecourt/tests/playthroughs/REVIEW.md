# v2 playthrough review — 5 lives × 56 game days (2 game years)

Bot: tests/playthroughs/run.py (logs: run_A … run_E.json). Shortcuts: job, gambling and
amateur-night minigames are simulated with quality q = 0.4–0.95 feeding the real payout()/done();
the reveal delay is skipped; gifts/calling cards bought by direct state change; bank deposits via bankUI.
Strategies: A courtship, B jobs, C money/progression, D all three, E jobs + city activities.
No page errors in any run.

## Skills (per game year; target imagined: a focused skill ≈ 1–1.5/yr so it tops out in ~5–8 years)
| Skill | Observed /yr (focused) | 2 yrs | 8 yrs (projected) | Verdict | Source |
|---|---|---|---|---|---|
| Might | +4.5 to +6 (docks/forge) | hits 10 by day ~40–45 in B,C,D,E | capped yr 2 | far too fast | dock/forge payout gains `.3q+.1` / `.35q+.1` per shift (minigames, not in TUNING) + yearly .25 |
| Acumen | +7 (telegraph, A: 3→10 in year 1); +1–3 from books/lectures | 10 in yr 1 | capped | far too fast for telegraph | telegraph payout `.3q+.1`/shift (~48 shifts in 2 yrs); library gainMin/Max .25–.45 is reasonable |
| Charisma | +2.5–3.5 (bartend + clerk) | 8–10 | capped yr 3 | too fast | bar/clerk payout `.25q+.08`/shift |
| Humor | +1.2–2 | 4.7–6.4 | 10 by yr 4–5 | a bit fast | bar `.08`/shift, saloonVisitHumor .05, paperHumor .03, yearly .25 |
| Stamina | +1.5–2.5 (strolls, gym) | 4–8 | capped yr 4–5 | slightly fast for E/D (2.7/yr) | exerciseStamina .1 × ~15–30 strolls/yr |
| Reflexes | +0.6–1.6 (pool, gym pair) | 2.4–6.3 | 7–10 | about right | activity .15, pairShare 1/3 |
| Nerve | +0.25–0.6 | 1.6–4.3 | 3–6 | too slow (only yearly .25, check successes, rare faro/amateur) | yearlyGain .25, checkSuccessGain .25 |
| Odds | fixed | — | — | as designed | — |

Main finding: job shifts are the dominant skill source and are ~4–6× faster than a 2–8 year game
supports; those per-shift gains live in the minigame files, not in TUNING.

## Systems
- Injuries: none in ~150 dangerous shifts/fights. Bug: hurt if d20 + Odds die + Reflexes die ≤ floor(risk×20);
  the minimum roll is 3, so nobody can be hurt above ~64 Health (5% → threshold 1, 9% → 1, 14.6% → 2).
- Health: inert. Min Health 98–100 in B–E, 70 in A. Nightly rest +8 outweighs every loss for a fed worker
  (TUNING.health.rest). Combined with the injury bug, Health never matters.
- Money: two jobs (dock + bar) net ≈ $10–15 per game year ($22–34 after 2 yrs). Telegraph-only (A) stays at $2–4.
- Means/Prestige: capped at 3.5–4 with the available jobs (trader 5.5 only if you trade). Parents who expect
  6–9 (Eleanor, Vivienne, Lillian, Isabel) can't be satisfied by any reachable job.
- Courtship: only dates move courtship. A (7 dates with Greta): court 9.5/10, liking 15.8 by day 56; her yes bar
  (12) was passed around day ~45. Women never dated stay at liking 2–7. Charm saturates fast (Eleanor charm
  10 with 0 dates) while funny lags (2–4): answerKind defaults unknown answers to "charming", and the women
  who weight funny 0.5 are held down by that.
- Encounters: 21–31 distinct per 2 years of 68 → the no-repeat pool runs dry around year 4–5 (chance .075 ×
  several place visits per day).
- Turner Hall: events, class, gym and amateur night all work once the bot spreads its time.
- Library: works; a book read only between other activities usually goes back unfinished (progress resets).
- Reputation: drifts negative in every run (−4 to −7), mostly from being fired: the game lets you take a clerk
  job whose hours clash with the docks, then fires you (−2). Nothing warns about the clash.
- Hiring: "Take the job" shows at the workplace whenever an opening exists; buying the paper isn't needed.
- Rule violation: clothier options still state effects ("+1 to Charisma checks", "+2 …").

## Monotony (observed in bot days)
B/C/D/E settle into the same week from week 2 on: docks morning+afternoon, saloon Fri/Sat evenings,
stroll or pool in the remaining evenings. Encounters are the only variation on work days.
