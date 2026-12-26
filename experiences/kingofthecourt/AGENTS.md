# King of the Court: rules for anyone writing code here

A life sim set in Chicago, starting in the 1880s. The game is in `v2/` (plain JavaScript, no
build step). "The designer" is the person who owns this game and makes the design decisions.

## The main rule

**Define a standard, then follow it. Never patch one case as it comes up.**

When something goes wrong in one place, ask what rule should have covered it.

1. If a standard exists, fix the data or the code so it follows the standard.
2. If none exists, define one, use it everywhere it applies, write it here, and add a test.
3. Remove the old way. There are never two mechanisms for the same job.

Shared code looks at an item's **data and tags**. It never checks which item it is
(`if (id === 'jo')`), and never guesses from an item's wording or its code.

## The standards

### Time: one calendar
- `v2/js/systems/calendar.js` alone decides when something can happen.
- Start with the day, then filter: year → season → day → weekday or weekend → working day or
  holiday → part of the day.
- A holiday can fall on any day and is never a working day. Saturday is a weekend day, and also a
  working day for jobs that work Saturdays.
- To change when something happens, edit its row in `WHEN`, `SHIFTS`, `WHEREABOUTS` or `VENUES`.
  Opening hours on screen are written from the same rows.

### Choices: tags
- Every choice with an effect (`fx`) is tagged:
  - `lasting`: changes the story, your money, or where things stand, beyond good, neutral or bad.
  - `passing`: something small that doesn't outlive the moment.
- When a choice fails, the game never picks a `lasting` one for you. It checks the tag.
- A choice that needs its own way of failing gets a `fail` outcome (see the kiss).
- A choice is worth 1.5 (perfect), 1 (good), 0 (neutral) or −1 (bad). Nothing else.
- Succeeding at a choice doesn't mean she likes it. A well-delivered line she hates is still a miss.
- There is always a way to leave a conversation or an encounter.

### Dates
- Every date starts where you call for her. You travel and arrive together.
- Always tell the player where a date starts: when choosing it, once it's set, in the notebook, and
  at the place it goes on to. Hold this for every woman and every outing.
- Only offer dates that can happen. `possibleDates` lists them from the calendar.
- If you can't pay, she pays and it costs you a lot with her, unless she likes you enough to elope.
- A woman who refuses you, or whose family does, is out of the game: no card, meetings or dates.

### What the player sees
- Never show skill names, checks, gains or effects on choices.
- Never two encounters back to back.
- The main screen never scrolls. Keep the dark sepia look; don't add white or pale areas.

### Numbers
- Tuning numbers live in `v2/js/data/tuning.js`. Mark each as the designer's or a draft.

## Working with the designer
- Do what was asked. Don't guess at intent, and don't add features nobody asked for. Ideas are
  welcome as suggestions.
- Saying what they like about a character is not a request to change her.
- Show new or changed lines for the women in chat before they go in the game.
- Never reveal the women's secrets or hidden traits. The designer plays the game too and wants
  the surprise.
- Say plainly which numbers and lines you made up.

## Getting changes out
- Work on a branch. Finished work goes to `release` when the designer approves it. `release` goes to
  `main` only when they say so; `main` is the live site.
- Update `CHANGELOG.md` with every change. Undecided questions go in `docs/OPEN_DECISIONS.md`;
  decided but unbuilt work goes in `docs/PROPOSALS.md`.
- Existing saves must keep working.
- Run `npm test` from the repo root. `tests/kingofthecourt.test.js` checks the standards above
  that a test can check. A new standard gets a new test.

## Known breaks from the main rule
Fix these as standards, not one at a time. Don't add to them.
- Shared code that checks for one woman by name: `courting/dates.js`, `courting/outings.js`,
  `courting/shared-stages.js`, `data/women.js`, `systems/places.js`. The test holds the count where it is; lower it as they go.
- `courting/her-view.js` guesses from wording whether a choice is charming, funny or a question, and
  reads a choice's code to see if it uses something you remembered. These should be tags.
- Outings score outside the four choice values (`genericOut` in `courting/outings.js`, and gifts).
- Code comments point to `docs/SPEC.txt`, which isn't in the repo.
