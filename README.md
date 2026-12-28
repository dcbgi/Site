# Berry Better Solutions — Personal Profile Site

A personal portfolio website that showcases projects I've built. The entire site is vanilla HTML, CSS, and JavaScript — no build tools, no frameworks, no dependencies at runtime.

---

## Table of Contents

1. [Project Structure](#project-structure)
2. [How the Code Works Together](#how-the-code-works-together)
   - [Shared Design System](#shared-design-system-sharedcss)
   - [Main Portfolio Page](#main-portfolio-page-indexhtml--stylescsss--scriptjs)
   - [TV Show Tracker](#tv-show-tracker-experiencestvtrackerindexhtml--stylecss--scriptjs)
   - [Book Challenge](#book-challenge-experiencesbookchallengeindexhtml--stylecss--scriptjs--firebase-configjs)
   - [Code Cracker](#code-cracker-experiencescodecrackerindexhtml--stylecss--scriptjs)
   - [How's Your Day?](#hows-your-day-experienceshowsyourdayindexhtml--stylecss--scriptjs)
   - [2026 Advent Calendar](#2026-advent-calendar-experiencesadventindexhtml--stylecss--scriptjs)
3. [Adding a New Project](#adding-a-new-project)
4. [Running Locally](#running-locally)
5. [Testing](#testing)
6. [Deploying to Vercel](#deploying-to-vercel)

---

## Project Structure

| File | Purpose |
|------|---------|
| `shared.css` | Design tokens (CSS variables), reset, base body/link styles, and shared navbar — loaded first by every page |
| `index.html` | Main portfolio page — personal welcome (greeting + quote + clock), experiences grid, and low-priority live feeds |
| `styles.css` | Layout, components, and styles specific to `index.html` and `more.html` |
| `script.js` | Project data arrays + functions to render cards and set the footer year |
| `home.js` | Homepage behaviour — rotating regional greeting, philosopher quote, live clock, and lazy feed snippets from the Firebase experiences |
| `more.html` | Secondary "More Projects" page — smaller builds reached from the main hub |
| `experiences/tvtracker/` | TV show watch-log app (Firebase) — `index.html`, `style.css`, `script.js`, `firebase-config.js` |
| `experiences/bookchallenge/` | Shared reading challenge (Firebase) — `index.html`, `style.css`, `script.js`, `firebase-config.js` |
| `experiences/howsyourday/` | Mood-check mini-app — `index.html`, `style.css`, `script.js` |
| `experiences/codecracker/` | Break-the-code game — `index.html`, `style.css`, `script.js` |
| `experiences/advent/` | 2026 Advent Calendar (archived; linked from `more.html`) — `index.html`, `style.css`, `script.js` |
| `experiences/kingofthecourt/` | King of the Court, an 1885 Chicago courting life sim — the game is in `v2/`; `index.html` only forwards old links there |
| `api/bug-report.js` | Vercel function: turns a King of the Court report into a GitHub issue. Needs `GITHUB_ISSUES_TOKEN` set in Vercel |
| `tests/projects.test.js` | Jest tests for project data schema and rendering logic |

---

## How the Code Works Together

### Shared Design System (`shared.css`)

`shared.css` is the single source of truth for design tokens and base styles. It is loaded first by **every** HTML page, ensuring a consistent look and feel across the site without duplicating variables.

```
shared.css
  ├── CSS custom properties (:root)
  │     --bg, --surface, --surface2, --border,
  │     --accent, --accent-lt, --text, --text-muted,
  │     --radius, --shadow, --transition
  │
  ├── Reset (*, *::before, *::after box-sizing / margin / padding)
  ├── Base body styles (background, color, font-family, line-height)
  ├── Global link styles (a, a:hover)
  └── Shared navbar layout (.navbar, .nav-logo)
```

Each page then loads its own stylesheet on top of `shared.css` for page-specific layout and components.

---

### Main Portfolio Page (`index.html` + `styles.css` + `script.js` + `home.js`)

The main hub is the landing page: a personal welcome header (rotating regional
greeting, a philosopher quote, and a live clock) above the grid of experience
tiles, with a low-priority strip of live feeds from the Firebase experiences at
the bottom.

```
Browser loads index.html
  │
  ├── <link rel="stylesheet" href="shared.css" />
  │     └── Design tokens, reset, base styles, shared navbar
  │
  ├── <link rel="stylesheet" href="styles.css" />
  │     └── Hub layout: welcome header, experience grid, feed strip,
  │           footer, responsive rules
  │
  ├── <script src="script.js"></script>  (at bottom of <body>)
  │     │
  │     ├── projects[]      — main-hub tiles (data source)
  │     ├── moreProjects[]  — secondary-page tiles (more.html)
  │     │
  │     ├── renderProjects(list, containerId)
  │     │     • Builds one <a class="experience-tile"> per entry
  │     │     • Calls escapeHtml() on every data-driven string (XSS protection)
  │     │     • Injects into #projects-grid (index.html) or
  │     │       #more-projects-grid (more.html)
  │     │
  │     ├── escapeHtml(str)  — &  <  >  "  '  → HTML entities
  │     ├── setYear()        — stamps the current year into <span id="year">
  │     └── DOMContentLoaded — renders both grids and sets the year
  │
  └── <script type="module" src="home.js"></script>
        │
        ├── GREETINGS[] / QUOTES[]  — one of each picked per load
        ├── renderIdentity()        — greeting + quote, drawn once
        ├── renderWelcome()         — date + clock, ticks every second
        └── loadFirestoreFeeds()    — lazily pulls Book Challenge + TV Tracker
              snippets (public reads); skipped silently if a config is a
              placeholder or the network is unavailable
```

**Data flow:** The only place you edit to add or change a project is the
`projects` (or `moreProjects`) array in `script.js`. On load the browser parses
`index.html`, applies `shared.css` then `styles.css`, runs `script.js` to fill
the tile grids, then `home.js` renders the welcome header and loads the feeds.

---

### TV Show Tracker (`experiences/tvtracker/index.html` + `style.css` + `script.js` + `firebase-config.js`)

A single-owner watch tracker backed by **Firebase Firestore**. Anyone can VIEW
the tracker (public read), but adding, editing, or deleting a show requires
signing in with **Google as the owner** — enforced by email in Firestore's
security rules, not just "any authenticated user." One document per show tracks
its status (want to watch / watching / completed), current season+episode, a
per-episode watch-history log, an overall show rating, and notes.

```
Browser loads index.html
  │
  ├── <link rel="stylesheet" href="../../shared.css" />
  │     └── Design tokens, reset, base styles, shared navbar
  │
  ├── <link rel="stylesheet" href="style.css" />
  │     └── App tokens, form/filter layout, card grids, responsive rules
  │
  └── <script type="module" src="script.js"></script>
        │
        ├── Firebase init (from firebase-config.js)
        │     • initializeApp(), getFirestore(), getAuth()
        │
        ├── Auth (Google)
        │     • onAuthStateChanged → sets isOwner, re-renders owner controls
        │     • sign-in / sign-out buttons
        │
        ├── Firestore "shows" collection
        │     • onSnapshot(query(..., orderBy("updatedAt","desc"))) → live shows[]
        │     • one doc per show: { title, status, season, episode,
        │       episodeLog[], showRating, notes, updatedAt }
        │
        ├── Episode log helpers
        │     • withLoggedEpisode() / averageEpisodeRating() — per-episode
        │       entries, each independently ratable
        │
        ├── Rendering
        │     • renderAll() → renderWatching() / renderToWatch() / renderCompleted()
        │
        └── Owner writes (addDoc / updateDoc / deleteDoc)
              • Allowed only for the owner; a non-owner account gets a
                permission-denied error straight from Firestore's rules
```

---

### Book Challenge (`experiences/bookchallenge/index.html` + `style.css` + `script.js` + `firebase-config.js`)

A shared, cross-device reading challenge backed by **Firebase Firestore**. Every
browser gets a silent **anonymous** auth session (no login UI); that session's
uid tags anything it creates, which the security rules use to allow deleting
only your own entries. The data is publicly readable — it's a shared scoreboard.

```
Browser loads index.html
  │
  ├── shared.css + style.css
  │
  └── <script type="module" src="script.js"></script>
        │
        ├── Firebase init (+ optional App Check / reCAPTCHA v3)
        ├── signInAnonymously() → silent session, uid tags created docs
        │
        ├── Firestore collections (both live via onSnapshot)
        │     • "readers" — { name, goalBooks, creatorUid }
        │     • "entries" — { readerName, title, pages, loggedAt, creatorUid }
        │
        ├── Scoring
        │     • computeBaseline() — community average pages/book
        │     • bookCredit() — a book's weight relative to that baseline
        │
        └── renderAll() → scoreboard, readers table, log table
```

---

### Code Cracker (`experiences/codecracker/index.html` + `style.css` + `script.js`)

A self-contained break-the-code game — no backend, no storage. Guess a 4-peg
secret colour code in 7 attempts, with green/yellow feedback after each guess.

```
Browser loads index.html
  │
  ├── shared.css + style.css
  │
  └── <script src="script.js"></script>
        │
        ├── generateCode() — random 4-peg secret from 6 colours
        ├── guess/feedback loop — green = right colour+spot, yellow = right
        │     colour wrong spot; 7 attempts max
        ├── endGame(won) — win/lose message + revealSecret()
        └── newGame() — resets the board
```

---

### How's Your Day? (`experiences/howsyourday/index.html` + `style.css` + `script.js`)

```
Browser loads experiences/howsyourday/index.html
  │
  ├── <link rel="stylesheet" href="../../shared.css" />
  │     └── Design tokens, reset, base styles, shared navbar
  │
  ├── <link rel="stylesheet" href="style.css" />
  │     └── Layout (flex column body), mood buttons, emoji overlay,
  │           animations (@keyframes pop, fadein), footer
  │
  └── <script src="script.js"></script>
        │
        ├── Mood button click listener (forEach on .mood-btn)
        │     1. Reads data-emoji and data-label from the clicked button
        │     2. Clones the #overlay-emoji node to restart the CSS animation
        │     3. Updates overlay content and adds class "visible"
        │     4. Moves focus to the overlay for keyboard/screen-reader users
        │
        ├── Overlay close handlers
        │     • Click anywhere on overlay → removes "visible" class
        │     • Keydown "Escape"          → removes "visible" class
        │
        └── Footer year stamp
```

---

### 2026 Advent Calendar (`experiences/advent/index.html` + `style.css` + `script.js`)

Archived: listed on the More Projects page (`moreProjects` in `script.js`), not
the main hub, and pinned to December 2026 (`ADVENT_YEAR` in its `script.js`).

A one-screen advent calendar drawn as a little shop. 24 doors (Dec 1–24),
shuffled across a 4×8 facade of mixed-size windows. No backend.

```
script.js
  ├── CATEGORIES[]  — draw, journal, write, kindness, cozy (label, icon, colour)
  ├── DAYS[24]      — one fixed prompt per category per day (index 0 = Dec 1)
  ├── SLOTS[24]     — which day sits in which window (grid column/row)
  ├── unlockedThrough(date) — 0 before December, today's date in Dec, max 24
  ├── loadOpened/saveOpened — opened days in localStorage "advent_opened_<year>"
  ├── loadDone/saveDone — what you marked done, per day, in localStorage
  │     "advent_done_<year>" → { "1": ["draw", "kindness"], ... }
  └── initAdvent()  — builds doors; click → door swings open + sparkles →
        day card where you pick a category to see its prompt, and tap
        "I did this" to log it (any number per day). Opened doors stay open
        and show a coloured dot per category done. "✨ My December" opens the
        recap: every logged item flies across the screen, then totals count
        up ("3 drawings, 4 journal entries…") with a 24-day strip.

Log in a link
  └── encodeLog/decodeLog pack the whole log (24 opened bits + 24×5 done bits
        = 18 bytes) into 24 URL-safe characters. The address bar is kept as
        …/advent/index.html#log=<year>.1<code>, so bookmarking the page saves
        the log with it. Opening a log link merges it into this device's log.
        "Copy my link" on the recap copies it. No accounts, no backend.
```

Add `?unlock` to the URL to preview every door before its date. To edit a
prompt, change the matching entry in `DAYS`; to add a category, add it to
`CATEGORIES` and give every day a prompt under the same key.

---

## Adding a New Project

Open `script.js` and add an object to the `projects` array:

```js
{
  title: "My Project",
  icon:  "🚀",
  desc:  "Short description of what this project does.",
  tags:  ["Python", "FastAPI"],
  github: "https://github.com/dcbgi/my-project",  // optional
  demo:   "https://my-project.example.com",         // optional
}
```

Save the file — the card appears automatically on the page. No HTML changes are needed.

---

## Running Locally

Open `index.html` directly in a browser, or serve with any static file server:

```bash
npx serve .
```

---

## Testing

Tests live in `tests/` and use [Jest](https://jestjs.io/) with the jsdom environment.

| Test file | What it covers |
|-----------|----------------|
| `tests/projects.test.js` | Project data schema, `escapeHtml`, card rendering, XSS protection, deployment config |

```bash
npm install   # first time only
npm test
```

King of the Court is also played in a real browser, on every change to `release` (`.github/workflows/browser.yml`):

```bash
npx playwright install chromium   # first time only
npm run test:browser
```

Each project in the `projects` array is checked to ensure it:
- Has required non-empty string fields: `title`, `icon`, `desc`
- Has `tags` as an array of non-empty strings
- Uses a valid HTTPS URL for the optional `github` field
- Uses a valid HTTPS URL or non-empty relative path for the optional `demo` field

Additional tests verify that HTML special characters in project data are escaped (XSS protection) and that the card renderer produces the expected output.

---

## Deploying to Vercel

This is a static site with no build step, so Vercel can deploy it as-is.

**Setup (one-time):**
1. Import this repository into [Vercel](https://vercel.com/new).
2. Leave the Framework Preset as **Other** and the build command empty — Vercel serves the repo's static files directly.

**Deploying updates:**
- Push commits to `main` — Vercel automatically builds and deploys on every push, with preview deployments for pull requests.

