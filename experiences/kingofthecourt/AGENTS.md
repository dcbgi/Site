# King of the Court: how to build this game

A life sim set in Chicago, starting in the 1880s. The game is in `v2/` (plain JavaScript, no build
step). "The designer" owns the game and makes the design decisions.

This file is only about **how to work and how to code**. What happens in the game (dates, jobs,
characters, prices) is a design decision and doesn't go here.

## 1. Before you write any code
For every request, in this order:
1. Reply with what you understood: what will change, what won't, and anything you had to assume.
2. Wait for the designer to confirm it.
3. Build only what was confirmed. Anything else you think of is a suggestion, not a change.
4. Report back against that same list: done, not done, and any number or wording you made up.

## 2. Define a standard, never patch a case
When something goes wrong in one place, ask what rule should have covered it.
1. If a standard exists, make the code or data follow it.
2. If none exists, define one, use it everywhere it applies, write it here, and add a test.
3. Remove the old way. There are never two mechanisms for the same job.

Shared code looks at an item's **data and tags**. It never names one item, and never guesses from an
item's wording or its code.

## 3. The standards

**Time.** `v2/js/systems/calendar.js` alone decides when something can happen. Start with the day,
then filter: year → season → day → weekday or weekend → working day or holiday → part of the day.
To change when something happens, edit its row in `WHEN`, `SHIFTS`, `WHEREABOUTS` or `VENUES`.

**Choices.** Everything the game needs to know about a choice is in its tags
(`v2/js/courting/scene-engine.js`):

| Tag | Meaning | Needed on |
|---|---|---|
| `lasting` / `passing` | does its effect outlive the moment? | every choice with an effect (`fx`) or a price (`needs`) |
| `asks` | does it get to know her? | exactly one choice in every topic she brings up. What she tells you is its `note`. Only one can be asked in a conversation or date |

When a choice fails, the game says the line she'd care least about, and never a `lasting` one.

**What she feels.** The code only names what happened. Tables hold every amount, and only
`courting/her-view.js` changes what she thinks of you.
- *Something you say:* the choice has an id (`line:'...'`). Each woman has her own numbers for it, with a
  reason, in `v2/js/data/feelings/<her id>.js`. A line can be shared, but no two women feel the same about it.
- *Anything else* (showing up, outings, gifts, not being able to pay): a named row in `v2/js/data/outcomes.js`.
- *What her family thinks:* the same as her lines, with `fam:'...'` on the choice and a table for each family in
  `v2/js/data/families.js`.
- *What her family makes of your work and home:* each position (`v2/js/data/ladder.js`) and home
  (`v2/js/data/homes.js`) has labels (`is`) for what it really is, and each family has a feeling about every
  label in `v2/js/data/family-views.js`. `familyCheck` adds them up and answers `family_check_pass` or
  `family_check_fail_work`. A new position or home only needs labels; never compare jobs with each other in code.
- *Her own words* for the moments every woman has are in her file in `v2/js/women/`; the moments are listed
  in `courting/own-moments.js`.

To add a woman or a line, fill in the same tables. The tests say what's missing.

**How far things have gone.** `v2/js/courting/courtship.js` alone decides it: `seeing`, `serious` or `promised`, from what
you've done, and each stage's row in `STAGES` says what follows from it (whether she minds you being seen with
somebody else, and how you call it off). Ask `stageWith(id)`; never work it out from outings or invitations.

**Chance.** To put a list in a random order, use `shuffle` (`v2/js/core/config.js`). Sorting by a coin flip isn't a
fair shuffle: things near the start stay near the start.

**Checks.** There are two kinds. Both give back a named result, `{pass, outcome}`, and `follow(check,{pass,fail})`
runs what comes next.
- *Circumstance checks* (`v2/js/systems/circumstances.js`): can you do this, as things stand? Money, opening hours,
  shifts, being hurt, clothes. No dice. Whatever needs something lists it, like `{open:'bakery',money:.2}`, and
  `circumstanceCheck` answers `circumstance_check_pass` or `circumstance_check_fail_insufficientfunds`. Passing pays
  the price. Things to buy are rows in `v2/js/data/items.js`. A new kind of need is a row in `NEEDS`.
- *Skill checks* (`skillCheck` in `v2/js/systems/rolls.js`): dice. They answer `nerve_check_pass`, `might_check_fail`.

At a place, a failed circumstance check greys the action out and shows why. On a date, the failure is a row in
`OUTCOMES`, and its `next` says what the game does. Never compare money, or take it, by hand.

**Prices and wages.** Tables hold the starting (1880s) amount. Whoever shows or charges one goes through
`todays(n)` in `v2/js/systems/economy.js`, which adds the years. Paychecks are in the same file. Homes and their prices
are rows in `v2/js/data/homes.js`; rent, moving and house payments are in `v2/js/systems/homes.js`. Code that
means "where you live" asks `homeAt()`, never the boarding house by name.

**Jobs.** Titles, pay, what a promotion takes and how each minigame plays are rows in `v2/js/data/ladder.js`, one for
each step of each job. Code asks `jobTitle(job)`, `wage(job,score)` and `step(job).game`; it never writes them itself.

**Achievements.** Each is a row in `v2/js/data/achievements.js`, with a `done` that looks at a life. It's done or it isn't:
no counts. They're checked whenever a life is saved and when it ends, and kept apart from the save, so they last. Don't
add code where the thing happens.

**Encounters.** A row in `v2/js/data/encounters.js`. One at a place never plays when the place is closed; `on` is a
calendar rule for anything the opening hours don't settle. `gives` is what it changes for the shift or fight
it happens in.

**Conversations.** What she says answers what was just asked or is happening in front of you both. Never add
a line to the end of another answer. If she has something to tell, give it a topic with its own question.

**Longer talks.** A subject is a tree. Each answer can lead to a branch (`to`, in the topic's own `tree`), branches
split again, and they all come back around, so a talk is short or long depending on what you say and always
ends the same way. A branch has to follow from every answer that leads to it: it can carry on, or be a
natural break and turn to something else, as long as it makes sense. Never let it mention what only another path has said. Each place has several things that can
happen there (`THERE`, in her file); what only fits one lecture is marked with its subject (`on`, `data/lectures.js`). Each moment of a longer talk counts for `TUNING.talk.share` of its row, so
talking longer isn't an easier way to win her. Every woman has them. No two branches are the same.

**What fits where.** One rule, for everything that can come up in more than one place: a subject, the short lines between
subjects, what she says to a gift, why she likes a thing, the moment she says she likes you, a choice. Each says where it
doesn't fit (`no`), in the words of `placeIs` (`v2/js/courting/outings.js`): the place, what it's like there (`SETTING`,
and `USUAL` for where you usually find her), the part of the day, `here` or `away` from her usual place, `home` or `out`.
`no:[]` means it fits anywhere. Never leave it out, never decide by wording, and never check a place any other way.
- A line is a list of versions, `[{no:[…],txt:"…"}]`. The first that fits is the one you get. If the first doesn't fit
  everywhere, write another that does, in her voice. Never change the first to make it fit.
- Read all of it, every branch, before you decide: what she's holding, what she does, whether she's on her feet, who else
  is there, how loud it is.
- Where you are is given once, to `runScene` (`at`). A new place needs its row in `SETTING`.

**From one subject to the next.** Every subject says what it's `about`, and so does a branch that ends up somewhere
else. The next subject shares one of those words if it can, and she gets to it in her own words (`FLOW`, in her
file). Every woman has one.

**Both sides.** A talk is what she says, what you can say back, and what she says to that. On every path:
- Each answer you can pick fits what she just said, and what's happening. That includes how an outing starts
(`VIEWS`) and every place you can find her (`AWAY`): each has its own answers, not shared ones.
- Her reply fits that answer, and what comes next follows from all of them. If only one answer has you holding
her hand, the next line can't say she lets go of it.
- You don't know what a stranger couldn't, and she doesn't use a name you haven't heard.
- The talk goes on after a subject ends, so a subject can't skip to the end of the night or leave you somewhere else.

**Women.** Shared code never names a woman. What sets her apart is a row in `WAYS`
(`v2/js/data/women.js`); her scenes are in `SCENES` (`v2/js/women/registry.js`), with the same names
for every woman.

**Where she is.** Her rows in `WHEREABOUTS` (`v2/js/systems/calendar.js`): her usual place first, then any
other place or holiday. A name on a button never means two different things. Where you walk up to somebody you
don't know is a corner (`CORNERS`, `v2/js/data/women.js`), and a corner is one button: with two women there, you go, and then
you choose. Each of her other places needs her words for it, and your own answers to them, in `AWAY`, in her own file.

**Undo.** Two in a life (`TUNING.undo`), one step each: back to just before the tap that moved the time on (`v2/js/systems/undo.js`). It's a copy of `S`, so anything
that matters to a life has to be in `S`. Only `advance` and `endDay` (`v2/js/systems/time.js`) may move the time.

**Numbers.** Tuning numbers live in `v2/js/data/tuning.js`, each marked as the designer's or a draft.

**Names.** Keep button and menu names short, a name rather than a description: "My home", not "What your home
has". They have to be easy to refer to later. Details go on the line underneath.

**Theme.** New code uses the theme: the colors defined at the top of `v2/css/style.css`. Need a color
that isn't there? Ask to add it to the theme; don't write it by hand. White isn't in the theme. The game is
dark only: there is no light mode, so never write one.

**Scrolling.** The browser page never scrolls, on the main screen or on a pop-up. The main screen
always fits. Menus and lists may scroll inside their own pop-up.

## 4. Every rule needs a check
A rule that relies on someone remembering it isn't finished. When you add a rule, add the check too.

| Rule | Checked by |
|---|---|
| One calendar; holidays aren't working days | `tests/kingofthecourt.test.js` |
| Choice tags are present; wording and code are never read | `tests/kingofthecourt.test.js` |
| Every line has a feeling and a reason for every woman, in the allowed sizes, never the same for two | `tests/kingofthecourt.test.js` |
| Every gift is loved, liked or hated, and can be learned | `tests/kingofthecourt.test.js` |
| No amounts or old scoring outside the tables | `tests/kingofthecourt.test.js` |
| Money and other needs are circumstance checks, never compared by hand; every need and item exists | `tests/kingofthecourt.test.js` |
| Prices go through `todays`; encounters happen at places and jobs that exist | `tests/kingofthecourt.test.js` |
| Every position and home has labels, and every family has a feeling and a reason for each | `tests/kingofthecourt.test.js` |
| Every line said to a family has a favor and a reason, in the allowed sizes | `tests/kingofthecourt.test.js` |
| Her hand is only asked for at a dinner with her family, on a later day; whoever says no has a reason in her own words | `tests/kingofthecourt.test.js` |
| Every answer in a longer talk leads somewhere, subjects split and come back around, and every place has at least three things happen | `tests/kingofthecourt.test.js` |
| Every place says what it's like; everything that can come up in more than one place says where it doesn't fit, and something fits wherever and whenever she can be. Whether a mark is right is for whoever writes it | `tests/kingofthecourt.test.js` |
| No two branches of a woman's talks are the same; every subject says what it's about and she has words to get to it | `tests/kingofthecourt.test.js` |
| Shared code never names a woman | `tests/kingofthecourt.test.js` |
| Every place she goes has her words for it, and your own answers; she says who she is before you talk; some women are out on every holiday | `tests/kingofthecourt.test.js` |
| Theme colors only, no white | `tests/kingofthecourt.test.js` (old ones are counted; the count may only go down) |
| Every name follows the naming rules, is used, and means one thing | `tests/kingofthecourt.test.js` |
| Lists are only mixed with the one fair shuffle; poker hands rank in the right order | `tests/kingofthecourt.test.js` |
| The page never scrolls | `tests/kingofthecourt.test.js` |
| The main menu shows the latest live release | `tests/kingofthecourt.test.js` |
| Confirm the request first; report against it | The written list in steps 1 and 4 of section 1 |
| Existing saves keep working | `tests/browser/old-saves.js`. Changed what a save holds? Add one from the version before |
| Every answer to a proposal, and its reason, is the one the tables give | `tests/browser/dinners.js` |
| Every home can be taken, furnished and lived in, in order | `tests/browser/homes.js` |
| Every wedding and ending page fits its box | `tests/browser/endings.js` |
| Every achievement is done by doing it, lasts into the next life, and is on its page | `tests/browser/achievements.js` |
| Two buttons in a menu never have the same name; two women at one corner are one button, and you choose there | `tests/browser/menus.js` |
| Undo puts back whatever moved the time, exactly, and only that; two in a life | `tests/browser/undo.js` |
| After an outing, how she found the place and everything she told you is in the notebook, or it says something slipped | `tests/browser/notebook.js` |
| Being out with several women, and calling it off, costs what its stage says and nothing else | `tests/browser/courtship.js` |
| What comes up on the screen is the version that fits where you really are | `tests/browser/places.js` |
| No life runs into errors, screens you can't leave, broken text or a page that scrolls | `tests/browser/lives.js` |

Run `npm test` from the repo root. GitHub runs it on every change to `release` and `main`.

The checks in `tests/browser/` (in this folder) play the real game in a browser: `npm run test:browser`. GitHub
runs them on every change to `release` only. Run them yourself before you push there. A new screen or a new way
to spend a day should be something the lives can do. How a minigame feels, and how a screen looks, still needs a person.

## 5. Naming
One name means one thing, everywhere. (Once, the wedding page and the docks' sliding bar were both called
`slide`, and the bar squashed the wedding.)
- **Styles** are `<where it belongs>-<what it is>`: `ending-page`, `ship-river`, `notebook-tabs`. The first word is
  one of `STYLE_AREAS` in `tests/kingofthecourt.test.js`; a new screen or game adds its own there.
- **`ui-` is shared** by every screen and **`game-`** by every job game. Changing one changes it everywhere, so to
  change one screen, give that screen its own name.
- **`is-` is how something is right now**: `is-picked`, `is-gone`. It's only styled together with its owner:
  `.cards-row .is-picked`, never `.is-picked` alone.
- **Whole words**, no `nbt` or `wc1`.
- **A name's look is written in one place.** The same goes for functions and tables: no two files share a name.

## 6. Talking to the designer
The designer also plays the game, and the interactions are partly a surprise. Don't give away
intimate details of them: say what kind of thing changed, not the lines, a woman's secrets or what
she likes. Show details only when the designer asks for them.

## 7. Getting changes out
Work on a branch → `release` when the designer approves → `main` (the live site) only when they say
so. Update `CHANGELOG.md` with every change. When it goes live, give its heading a short name and the date, and put
the same two in `RELEASE` (`v2/js/data/release.js`): the main menu shows them. Undecided questions go in `docs/OPEN_DECISIONS.md`;
decided but unbuilt work goes in `docs/PROPOSALS.md`.

## 8. Still to bring up to standard
- Many ids are short (`cl`, `cont`, `tm`). They only name one button on one pop-up, but they aren't whole words.
- Older colors written by hand.
- Code comments point to `docs/SPEC.txt`, which isn't in the repo.
