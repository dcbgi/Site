// ─── Advent Calendar ─────────────────────────────────────────────────────────
// 24 doors, one per day of December up to Christmas Eve. Opening a door shows
// a card where you pick a category; each category has one fixed prompt per day.
// Doors you've opened stay open, and tapping "I did this" logs a category as
// done for that day (any number per day). The log is kept in this browser and
// also packed into a short code in the page link (#log=…), so a bookmarked or
// copied link carries your log to another device or restores it. No accounts.
// The "My December" recap parades everything you did, then shows totals.
// Doors for days that haven't arrived yet are locked. Add ?unlock to the URL
// to preview every door regardless of the date.

// ─── Categories ──────────────────────────────────────────────────────────────
// `key` matches the field name on each DAYS entry. To add a category, add it
// here and give every day a prompt with the same key.
const CATEGORIES = [
  { key: "draw",     label: "Draw",     icon: "🎨", color: "#e63946" },
  { key: "journal",  label: "Journal",  icon: "📔", color: "#2a9d5c" },
  { key: "write",    label: "Write",    icon: "🖋️", color: "#e9a320" },
  { key: "kindness", label: "Kindness", icon: "💌", color: "#e05297" },
  { key: "cozy",     label: "Cozy",     icon: "☕", color: "#3a86c8" },
];

// ─── Daily prompts ───────────────────────────────────────────────────────────
// Index 0 = December 1. Journal prompts are built on exercises from therapy
// approaches (CBT, ACT, self-compassion, IFS, narrative therapy, NVC,
// positive psychology). Write prompts are philosophical / existential
// questions — deliberately separate from the journal, about ideas rather
// than about you.
const DAYS = [
  { // 1
    draw: "A frog",
    journal: "What are you carrying into this December that you'd like to set down? What would it feel like to put it down, even just for today?",
    write: "If you could know the exact date of your death, would you want to? Why?",
    kindness: "Text someone you haven't talked to in a while — just to say hi.",
    cozy: "Make a hot drink and have it somewhere other than your usual spot.",
  },
  { // 2
    draw: "A snow globe with something unexpected inside",
    journal: "Write to yourself the way you would write to a close friend going through exactly what you're going through right now.",
    write: "Is a memory that only you remember still real?",
    kindness: "Leave a kind note somewhere for a stranger to find.",
    cozy: "Light a candle and do nothing at all for ten minutes.",
  },
  { // 3
    draw: "Your favorite mug",
    journal: "Think of a recent moment you felt anxious. What was the thought underneath it? What evidence do you actually have for it — and against it?",
    write: "Almost every part of you has been replaced since you were a child. In what sense are you still the same person?",
    kindness: "Compliment someone on something that has nothing to do with how they look.",
    cozy: "Watch a holiday movie you've never seen before.",
  },
  { // 4
    draw: "A penguin wearing a scarf",
    journal: "What does \"enough\" look like for you this month — enough rest, enough plans, enough giving? Who decided what enough was?",
    write: "Can you choose what you believe, or does belief just happen to you?",
    kindness: "Give a big, specific thank-you to someone who helps you regularly.",
    cozy: "Build a blanket nest and read in it.",
  },
  { // 5
    draw: "The view from your window",
    journal: "Which part of you has been working the hardest lately? What do you think it's trying to protect you from?",
    write: "Is it possible to be happy doing something that never ends and never gets finished?",
    kindness: "Let someone go ahead of you in line.",
    cozy: "Take a walk after dark to look at the lights.",
  },
  { // 6
    draw: "A gingerbread house",
    journal: "Name three values that matter most to you. Where did you live out one of them this week? Where did you drift from one?",
    write: "If a machine could give you a perfectly happy life and you'd never know it wasn't real, would you plug in?",
    kindness: "Donate one thing you own but don't use.",
    cozy: "Bake something — from scratch or from a box, it counts.",
  },
  { // 7
    draw: "A cat asleep somewhere it shouldn't be",
    journal: "What feeling have you been avoiding? If it could speak, what would it want you to know?",
    write: "Is it better to be loved or to be understood?",
    kindness: "Send a voice memo instead of a text to someone you love.",
    cozy: "Make a winter playlist.",
  },
  { // 8
    draw: "A single lost mitten",
    journal: "Describe a time you set a boundary and survived it. What did it cost you, and what did it give you?",
    write: "If no one would ever find out, what would you do differently? What does that say about why you're good?",
    kindness: "Tell someone a memory of them they might not know you remember.",
    cozy: "Take a long, hot shower or bath with music on.",
  },
  { // 9
    draw: "A reindeer with something stuck in its antlers",
    journal: "What role do you play in your family when everyone's together? Is that story still true about you?",
    write: "Do we have free will if every choice is shaped by things we never chose?",
    kindness: "Make a snack or a drink for someone without being asked.",
    cozy: "Put on your fuzziest socks and do a puzzle.",
  },
  { // 10
    draw: "Hot cocoa with too many marshmallows",
    journal: "Write about something you're grieving this year — big or small, even if it feels silly to grieve it.",
    write: "What do you owe to strangers?",
    kindness: "Write a good review for a small business you love.",
    cozy: "Cut out paper snowflakes.",
  },
  { // 11
    draw: "A pine tree in the snow",
    journal: "What would you do differently tomorrow if you weren't afraid of being judged?",
    write: "Is the meaning of life something you find, or something you make?",
    kindness: "Check on the friend who's always checking on everyone else.",
    cozy: "Have breakfast for dinner.",
  },
  { // 12
    draw: "Your favorite snack",
    journal: "Where in your body do you hold stress? Put your attention there for a minute — what do you notice? What does it need?",
    write: "If you could live forever, would anything still matter?",
    kindness: "Tip a little extra today.",
    cozy: "Write a wish list just for fun — nothing too big, nothing too silly.",
  },
  { // 13
    draw: "A snail wearing a tiny wreath",
    journal: "What's one belief about yourself you picked up as a kid? Are you still deciding whether to keep it?",
    write: "Is a promise you made to your past self still binding?",
    kindness: "Put your phone away for an entire conversation with someone.",
    cozy: "Fall asleep to rain or crackling fireplace sounds.",
  },
  { // 14
    draw: "A candle and its shadow",
    journal: "Write down three things that went well today, and why each one happened.",
    write: "Can a person be good and still do something unforgivable?",
    kindness: "Be kind to yourself: cancel one thing you're dreading, if you can.",
    cozy: "Try a tea you've never had.",
  },
  { // 15
    draw: "A polar bear",
    journal: "What are you resentful about right now? What need of yours isn't being met underneath it?",
    write: "Why is there something rather than nothing?",
    kindness: "Send a holiday card to someone who wouldn't expect one.",
    cozy: "Rewatch a movie you loved as a kid.",
  },
  { // 16
    draw: "A teapot with a face",
    journal: "If your inner critic had a name and a face, what would they look like? What do they think they're protecting you from?",
    write: "If you lost every memory but kept your personality, would you still be you?",
    kindness: "Pick up litter on your next walk.",
    cozy: "Make a homemade ornament.",
  },
  { // 17
    draw: "A fox curled up in the snow",
    journal: "Describe an ordinary Tuesday one year from now, if things went the way you hope.",
    write: "Can you ever truly know what someone else is experiencing?",
    kindness: "Send someone a song that made you think of them.",
    cozy: "Have a slow morning — no phone for the first hour.",
  },
  { // 18
    draw: "Your own hand",
    journal: "Who do you feel the most like yourself around? What is it about them?",
    write: "Does something beautiful that no one will ever see still have value?",
    kindness: "Ask someone how they are — then ask again: \"no, really?\"",
    cozy: "Make a pot of soup.",
  },
  { // 19
    draw: "A Christmas ornament with a pattern you invent",
    journal: "What are you holding onto \"just in case\"? What would happen if you let it go?",
    write: "Life can only be understood looking back, but it has to be lived going forward. What does living forward mean to you?",
    kindness: "Put out food for the birds.",
    cozy: "Look through old photos.",
  },
  { // 20
    draw: "A house inside a mushroom",
    journal: "Write about a mistake you made this year with as much kindness and as little defensiveness as you can.",
    write: "Is it ever right to lie to someone to protect their happiness?",
    kindness: "Forgive a small thing out loud.",
    cozy: "Sit by a window and watch the weather for a while.",
  },
  { // 21
    draw: "The moon on the longest night",
    journal: "Make two columns: what was in your control this year, and what wasn't. What do you notice?",
    write: "What would a world without any suffering lose?",
    kindness: "Tell a teacher, mentor, or old boss how they shaped you.",
    cozy: "Make a mug cake.",
  },
  { // 22
    draw: "A sled at the top of a hill",
    journal: "When did you last feel truly rested? What made that possible?",
    write: "Are you responsible for the person you'll be in twenty years?",
    kindness: "Offer to help someone with a chore.",
    cozy: "Wrap presents with a movie on.",
  },
  { // 23
    draw: "A present wrapped very badly",
    journal: "What do you need to forgive yourself for before this year ends?",
    write: "If the universe has no purpose, does your life need one?",
    kindness: "Call a family member just to chat.",
    cozy: "Read a short story out loud.",
  },
  { // 24
    draw: "Yourself as a Christmas ornament",
    journal: "Write a letter to yourself to open next December. What do you hope is still true? What do you hope has changed?",
    write: "What would you want to be true about you that no one will ever know?",
    kindness: "Do something kind for yourself — without earning it first.",
    cozy: "Stay in pajamas all day.",
  },
];

// ─── Door layout ─────────────────────────────────────────────────────────────
// Positions on a 4-column × 8-row facade, mixing single, wide, and tall
// windows so it looks like a building rather than a grid. `day` is which
// number sits in that window — shuffled like a real advent calendar.
const SLOTS = [
  { day: 23, col: "1 / 3", row: "1" },
  { day: 7,  col: "3",     row: "1" },
  { day: 15, col: "4",     row: "1" },
  { day: 3,  col: "1",     row: "2" },
  { day: 17, col: "2",     row: "2 / 4" },
  { day: 10, col: "3",     row: "2" },
  { day: 12, col: "4",     row: "2 / 4" },
  { day: 5,  col: "1",     row: "3" },
  { day: 21, col: "3",     row: "3" },
  { day: 1,  col: "1",     row: "4 / 6" },
  { day: 11, col: "2 / 4", row: "4" },
  { day: 19, col: "4",     row: "4" },
  { day: 8,  col: "2",     row: "5" },
  { day: 24, col: "3",     row: "5" },
  { day: 13, col: "4",     row: "5" },
  { day: 4,  col: "1",     row: "6" },
  { day: 20, col: "2",     row: "6" },
  { day: 2,  col: "3 / 5", row: "6" },
  { day: 16, col: "1",     row: "7 / 9" },
  { day: 9,  col: "2",     row: "7" },
  { day: 6,  col: "3",     row: "7" },
  { day: 22, col: "4",     row: "7 / 9" },
  { day: 14, col: "2",     row: "8" },
  { day: 18, col: "3",     row: "8" },
];

const DOOR_COLORS = ["red", "green", "gold", "teal", "pink", "plum"];
const NUM_FONTS = ["f-xmas", "f-serif", "f-round"];
const LIGHT_COLORS = ["#ff4d5e", "#ffd23f", "#3ddc84", "#4cc9f0", "#ff8fd1"];

// How each category reads in the recap totals ("11 drawings").
const TOTAL_WORDS = {
  draw:     ["drawing", "drawings"],
  journal:  ["journal entry", "journal entries"],
  write:    ["big question", "big questions"],
  kindness: ["kind act", "kind acts"],
  cozy:     ["cozy moment", "cozy moments"],
};

// ─── Date logic ──────────────────────────────────────────────────────────────
// This page is archived as the 2026 Advent Calendar: it always shows
// December 2026 (all doors open now that it's past), whatever today's date.
// To run a new year, make a copy of this folder and change this number.
const ADVENT_YEAR = 2026;

// Which December the page shows: in November and December it's this year's;
// from January through October it's last year's, so your recap is still
// there after New Year.
function calendarYear(now = new Date()) {
  return now.getMonth() >= 10 ? now.getFullYear() : now.getFullYear() - 1;
}

// Highest day number that may be opened in December of `year` (0 = none).
// Before that December nothing is open; Dec 1–24 opens up to today; once
// it's past Christmas Eve everything is open.
function unlockedThrough(now = new Date(), year = now.getFullYear()) {
  const y = now.getFullYear();
  if (y < year || (y === year && now.getMonth() < 11)) return 0;
  if (y === year) return Math.min(now.getDate(), 24);
  return 24;
}

// ─── Log state ───────────────────────────────────────────────────────────────
// Two things are remembered per year:
//   opened — which doors have been opened             e.g. [1, 2, 5]
//   done   — which categories you marked as done, per day
//            e.g. { "1": ["draw", "kindness"], "2": ["journal"] }
// They're saved in this browser (localStorage) and mirrored into the page
// link as a short code — see encodeLog / decodeLog below.
function storageKey(year) {
  return `advent_opened_${year}`;
}
function doneKey(year) {
  return `advent_done_${year}`;
}

function loadOpened(year) {
  try {
    const raw = localStorage.getItem(storageKey(year));
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr.filter((n) => Number.isInteger(n)) : []);
  } catch (e) {
    return new Set();
  }
}

function saveOpened(year, set) {
  try {
    localStorage.setItem(storageKey(year), JSON.stringify([...set].sort((a, b) => a - b)));
  } catch (e) { /* storage unavailable — doors just won't be remembered */ }
}

// Keeps only real day numbers (1–24) and known category keys.
function cleanDone(obj) {
  const valid = new Set(CATEGORIES.map((c) => c.key));
  const out = {};
  if (!obj || typeof obj !== "object") return out;
  Object.keys(obj).forEach((k) => {
    const day = Number(k);
    if (!Number.isInteger(day) || day < 1 || day > 24 || !Array.isArray(obj[k])) return;
    const cats = [...new Set(obj[k].filter((c) => valid.has(c)))];
    out[day] = cats;
  });
  return out;
}

function loadDone(year) {
  try {
    const raw = localStorage.getItem(doneKey(year));
    return cleanDone(raw ? JSON.parse(raw) : {});
  } catch (e) {
    return {};
  }
}

function saveDone(year, done) {
  try {
    localStorage.setItem(doneKey(year), JSON.stringify(done));
  } catch (e) { /* storage unavailable */ }
}

// Combines two copies of the log (e.g. this device + your account): anything
// opened or marked done in either copy is kept.
function mergeLogs(a, b) {
  const opened = [...new Set([...(a.opened || []), ...(b.opened || [])])]
    .filter((n) => Number.isInteger(n) && n >= 1 && n <= 24)
    .sort((x, y) => x - y);
  const da = cleanDone(a.done);
  const db = cleanDone(b.done);
  const done = {};
  new Set([...Object.keys(da), ...Object.keys(db)]).forEach((day) => {
    const order = CATEGORIES.map((c) => c.key);
    const cats = [...new Set([...(da[day] || []), ...(db[day] || [])])]
      .sort((x, y) => order.indexOf(x) - order.indexOf(y));
    done[day] = cats;
  });
  return { opened, done };
}

// Counts done items per category: { draw: 3, journal: 5, ... }
function tallyDone(done) {
  const totals = {};
  CATEGORIES.forEach((c) => { totals[c.key] = 0; });
  Object.values(cleanDone(done)).forEach((cats) => {
    cats.forEach((k) => { totals[k] += 1; });
  });
  return totals;
}

// "1 drawing" / "11 drawings"
function totalPhrase(key, n) {
  const [one, many] = TOTAL_WORDS[key] || [key, key];
  return `${n} ${n === 1 ? one : many}`;
}

// ─── Log in a link ───────────────────────────────────────────────────────────
// The whole log is 24 "opened" bits + 24×5 "done" bits = 144 bits = 18 bytes,
// written as 24 URL-safe characters. The link looks like
//   …/advent/index.html#log=2026.1Q7f2kX9aP0mZ…
// "2026" is the year, "1" is the format version. Category order in the code
// follows CATEGORIES, so don't reorder categories (adding new ones at the end
// would need a new version).
const LOG_VERSION = "1";

function toBase64Url(bytes) {
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "===".slice((b64.length + 3) % 4));
  return Array.from(bin, (c) => c.charCodeAt(0));
}

function encodeLog(log) {
  const bytes = new Array(18).fill(0);
  const set = (bit) => { bytes[bit >> 3] |= 1 << (bit & 7); };
  (log.opened || []).forEach((day) => {
    if (Number.isInteger(day) && day >= 1 && day <= 24) set(day - 1);
  });
  const done = cleanDone(log.done);
  Object.keys(done).forEach((day) => {
    done[day].forEach((key) => {
      const i = CATEGORIES.findIndex((c) => c.key === key);
      if (i >= 0) set(24 + (Number(day) - 1) * 5 + i);
    });
  });
  return LOG_VERSION + toBase64Url(bytes);
}

function decodeLog(code) {
  if (typeof code !== "string" || code[0] !== LOG_VERSION) return null;
  let bytes;
  try { bytes = fromBase64Url(code.slice(1)); } catch (e) { return null; }
  if (bytes.length !== 18) return null;
  const get = (bit) => (bytes[bit >> 3] >> (bit & 7)) & 1;
  const opened = [];
  const done = {};
  for (let day = 1; day <= 24; day++) {
    if (get(day - 1)) opened.push(day);
    const cats = CATEGORIES.filter((c, i) => get(24 + (day - 1) * 5 + i)).map((c) => c.key);
    if (cats.length) done[day] = cats;
  }
  return { opened, done };
}

// Reads "#log=2026.1xxxx" → { year, log } (or null if there's no valid code)
function readLogHash(hash) {
  const m = /^#?log=(\d{4})\.([A-Za-z0-9_-]+)$/.exec(hash || "");
  if (!m) return null;
  const log = decodeLog(m[2]);
  return log ? { year: Number(m[1]), log } : null;
}

function logHash(year, log) {
  return `#log=${year}.${encodeLog(log)}`;
}

// ─── Page ────────────────────────────────────────────────────────────────────
function initAdvent() {
  const doorsEl = document.getElementById("doors");
  if (!doorsEl) return;

  const preview = new URLSearchParams(location.search).has("unlock");
  // A log link (#log=YEAR.code) opens that year's December; otherwise the
  // current one. The link's log is combined with anything already saved here.
  const fromLink = readLogHash(location.hash);
  const year = fromLink ? fromLink.year : ADVENT_YEAR;
  const limit = preview ? 24 : unlockedThrough(new Date(), year);
  let opened = loadOpened(year);
  let done = loadDone(year);
  if (fromLink) {
    const merged = mergeLogs({ opened: [...opened], done }, fromLink.log);
    opened = new Set(merged.opened);
    done = merged.done;
    saveOpened(year, opened);
    saveDone(year, done);
  }
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const catByKey = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]));
  const now = new Date();
  const todayDay = now.getFullYear() === year && now.getMonth() === 11 && now.getDate() <= 24 ? now.getDate() : 0;
  updateLink();

  // Snow + roof lights
  buildSnow(reduceMotion);
  buildLights();
  fitBuilding();

  // Doors
  const doorByDay = {};
  SLOTS.forEach((slot, i) => {
    const day = slot.day;
    const isWide = slot.col.includes("/");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `slot c-${DOOR_COLORS[i % DOOR_COLORS.length]}${isWide ? " wide" : ""}`;
    btn.style.gridColumn = slot.col;
    btn.style.gridRow = slot.row;
    btn.dataset.day = day;
    if (day === todayDay && !preview) btn.classList.add("today");

    const numFont = NUM_FONTS[(day * 7) % NUM_FONTS.length];
    const leaves = isWide
      ? `<span class="leaf left"><span class="num ${numFont}">${day}</span></span><span class="leaf right"></span>`
      : `<span class="leaf"><span class="num ${numFont}">${day}</span></span>`;

    btn.innerHTML = `
      <span class="sill" aria-hidden="true"></span>
      <span class="frame">
        <span class="inside" aria-hidden="true"><span class="dots"></span></span>
        <span class="leaves" aria-hidden="true">${leaves}</span>
      </span>`;

    btn.addEventListener("click", () => onDoorClick(btn, day));
    doorsEl.appendChild(btn);
    doorByDay[day] = btn;
  });
  renderAllDoors();

  function renderAllDoors() {
    SLOTS.forEach(({ day }) => renderDoor(day));
  }

  function renderDoor(day) {
    const btn = doorByDay[day];
    const isOpen = opened.has(day);
    const isLocked = day > limit;
    const cats = done[day] || [];
    btn.classList.toggle("open", isOpen);
    btn.classList.toggle("locked", isLocked && !isOpen);
    btn.querySelector(".dots").innerHTML = cats
      .map((k) => `<span class="dot" style="--dot:${catByKey[k].color}"></span>`)
      .join("");
    let label = `December ${day}` + (isOpen ? ", opened" : isLocked ? ", not yet" : ", ready to open");
    if (cats.length) label += `, done: ${cats.map((k) => catByKey[k].label).join(", ")}`;
    btn.setAttribute("aria-label", label);
  }

  function persist() {
    saveOpened(year, opened);
    saveDone(year, done);
    updateLink();
  }

  // Keeps the address bar's link in step with the log, so bookmarking the
  // page (or adding it to a home screen) saves the log with it.
  function myLink() {
    const url = new URL(location.href);
    url.search = preview ? "?unlock" : "";
    url.hash = logHash(year, getLog());
    return url.toString();
  }
  function updateLink() {
    try { history.replaceState(null, "", myLink()); } catch (e) { /* ignore */ }
  }

  function getLog() {
    return { opened: [...opened].sort((a, b) => a - b), done: JSON.parse(JSON.stringify(done)) };
  }

  function onDoorClick(btn, day) {
    if (btn.classList.contains("locked")) {
      btn.classList.remove("shake");
      void btn.offsetWidth; // restart animation
      btn.classList.add("shake");
      const wait = limit === 0
        ? `Opens December ${day} 🎄`
        : `No peeking! Opens December ${day} ⭐`;
      showToast(wait);
      return;
    }

    if (btn.classList.contains("open")) {
      openCard(day);
      return;
    }

    opened.add(day);
    persist();
    btn.classList.add("opening");
    renderDoor(day);
    burst(btn, reduceMotion);
    setTimeout(() => {
      btn.classList.remove("opening");
      openCard(day);
    }, reduceMotion ? 50 : 950);
  }

  // ── Day card ──
  const modal = document.getElementById("modal");
  const card = document.getElementById("card");
  const catsEl = document.getElementById("cats");
  const promptEl = document.getElementById("prompt");
  const hintEl = document.getElementById("card-hint");
  const saveNote = document.getElementById("save-note");
  let lastFocus = null;
  let cardDay = null;

  function isDone(day, key) {
    return (done[day] || []).includes(key);
  }

  function setDone(day, key, value) {
    const cats = new Set(done[day] || []);
    if (value) cats.add(key); else cats.delete(key);
    const order = CATEGORIES.map((c) => c.key);
    done[day] = [...cats].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    persist();
    renderDoor(day);
  }

  function openCard(day) {
    const entry = DAYS[day - 1];
    cardDay = day;
    lastFocus = document.activeElement;
    document.getElementById("modal-kicker").textContent = `December ${day}`;
    document.getElementById("modal-title").textContent = `Day ${day}`;
    hintEl.hidden = false;
    promptEl.innerHTML = "";
    promptEl.className = "prompt";
    card.style.removeProperty("--cat");
    updateSaveNote();

    catsEl.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cat";
      b.dataset.key = cat.key;
      b.style.setProperty("--cat", cat.color);
      b.setAttribute("aria-pressed", "false");
      b.innerHTML = `<span class="cat-icon" aria-hidden="true">${cat.icon}</span><span>${cat.label}</span><span class="cat-check" aria-hidden="true">✓</span>`;
      b.classList.toggle("is-done", isDone(day, cat.key));
      b.addEventListener("click", () => {
        catsEl.querySelectorAll(".cat").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        showPrompt(day, cat, entry[cat.key]);
      });
      catsEl.appendChild(b);
    });

    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("show"));
    catsEl.querySelector(".cat").focus();
  }

  function showPrompt(day, cat, text) {
    hintEl.hidden = true;
    card.style.setProperty("--cat", cat.color);
    promptEl.className = "prompt";
    void promptEl.offsetWidth;
    promptEl.classList.add("reveal");
    promptEl.innerHTML = "";
    const label = document.createElement("p");
    label.className = "prompt-label";
    label.textContent = `${cat.icon} ${cat.label}`;
    const body = document.createElement("p");
    body.className = "prompt-text";
    body.textContent = text;

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.className = "done-btn";
    const paint = () => {
      const on = isDone(day, cat.key);
      doneBtn.classList.toggle("on", on);
      doneBtn.setAttribute("aria-pressed", String(on));
      doneBtn.textContent = on ? "✓ Done!" : "I did this";
      const chip = catsEl.querySelector(`.cat[data-key="${cat.key}"]`);
      if (chip) chip.classList.toggle("is-done", on);
    };
    doneBtn.addEventListener("click", () => {
      const now = !isDone(day, cat.key);
      setDone(day, cat.key, now);
      paint();
      if (now) {
        doneBtn.classList.remove("pop");
        void doneBtn.offsetWidth;
        doneBtn.classList.add("pop");
        burst(doneBtn, reduceMotion, 12);
      }
    });
    paint();

    promptEl.append(label, body, doneBtn);
  }

  function updateSaveNote() {
    saveNote.textContent = "Saved on this device · copy your link from ✨ My December to keep it safe";
  }

  function closeCard() {
    modal.classList.remove("show");
    setTimeout(() => { modal.hidden = true; }, 250);
    cardDay = null;
    if (lastFocus) lastFocus.focus();
  }

  document.getElementById("card-close").addEventListener("click", closeCard);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCard(); });

  // ── Recap ──
  const recap = document.getElementById("recap");
  const parade = document.getElementById("parade");
  const totalsWrap = document.getElementById("recap-totals");
  const recapBtn = document.getElementById("recap-btn");
  let paradeTimers = [];

  // After Christmas Eve the recap button sparkles to say "your month is done"
  if (unlockedThrough(now, year) === 24 && !todayDay) recapBtn.classList.add("ready");

  recapBtn.addEventListener("click", openRecap);
  document.getElementById("recap-close").addEventListener("click", closeRecap);
  document.getElementById("recap-skip").addEventListener("click", showTotals);
  document.getElementById("recap-replay").addEventListener("click", openRecap);
  document.getElementById("recap-copy").addEventListener("click", copyLink);

  function copyLink() {
    const link = myLink();
    const ok = () => showToast("Link copied — bookmark it or send it to yourself");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(ok, () => fallbackCopy(link, ok));
    } else {
      fallbackCopy(link, ok);
    }
  }
  function fallbackCopy(link, ok) {
    const ta = document.createElement("textarea");
    ta.value = link;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); ok(); }
    catch (e) { window.prompt("Copy your link:", link); }
    ta.remove();
  }

  function doneItems() {
    const items = [];
    for (let day = 1; day <= 24; day++) {
      (done[day] || []).forEach((k) => items.push({ day, cat: catByKey[k], text: DAYS[day - 1][k] }));
    }
    return items;
  }

  function openRecap() {
    clearParade();
    recap.hidden = false;
    recap.classList.remove("totals-in");
    requestAnimationFrame(() => recap.classList.add("show"));
    document.getElementById("recap-year").textContent = `December ${year}`;

    const items = doneItems();
    if (!items.length || reduceMotion) {
      showTotals();
      return;
    }
    recap.classList.add("parading");
    // Every completed item flies across the screen; the whole parade stays
    // under ~9 seconds however many items there are.
    const gap = Math.max(110, Math.min(550, 8000 / items.length));
    const lanes = 5;
    items.forEach((it, i) => {
      paradeTimers.push(setTimeout(() => {
        const el = document.createElement("div");
        el.className = "float";
        el.style.setProperty("--cat", it.cat.color);
        el.style.top = `${12 + (i % lanes) * (72 / lanes) + Math.random() * 4}%`;
        el.style.animationDuration = `${2.6 + Math.random() * 0.8}s`;
        const d = document.createElement("span");
        d.className = "float-day";
        d.textContent = `Dec ${it.day}`;
        const t = document.createElement("span");
        t.className = "float-text";
        t.textContent = `${it.cat.icon} ${it.text}`;
        el.append(d, t);
        parade.appendChild(el);
        el.addEventListener("animationend", () => el.remove());
      }, i * gap));
    });
    paradeTimers.push(setTimeout(showTotals, items.length * gap + 2600));
  }

  function clearParade() {
    paradeTimers.forEach(clearTimeout);
    paradeTimers = [];
    parade.innerHTML = "";
  }

  function showTotals() {
    clearParade();
    recap.classList.remove("parading");
    const totals = tallyDone(done);
    const items = doneItems();
    totalsWrap.innerHTML = "";

    const grand = document.getElementById("recap-grand");
    grand.textContent = items.length
      ? `${items.length} thing${items.length === 1 ? "" : "s"} done across ${Object.values(done).filter((c) => c.length).length} days`
      : "Nothing checked off yet — open a door and tap “I did this”.";

    CATEGORIES.forEach((cat, i) => {
      const tile = document.createElement("div");
      tile.className = "total";
      tile.style.setProperty("--cat", cat.color);
      tile.style.animationDelay = `${i * 0.12}s`;
      const icon = document.createElement("span");
      icon.className = "total-icon";
      icon.textContent = cat.icon;
      const num = document.createElement("span");
      num.className = "total-num";
      num.textContent = "0";
      const word = document.createElement("span");
      word.className = "total-word";
      word.textContent = totalPhrase(cat.key, totals[cat.key]).replace(/^\d+ /, "");
      tile.append(icon, num, word);
      totalsWrap.appendChild(tile);
      countUp(num, totals[cat.key], reduceMotion ? 0 : 900 + i * 120);
    });

    document.getElementById("recap-sentence").textContent = items.length
      ? CATEGORIES.filter((c) => totals[c.key]).map((c) => totalPhrase(c.key, totals[c.key])).join(", ")
      : "";

    // Little 24-day strip: each day shows a dot per category done
    const strip = document.getElementById("recap-days");
    strip.innerHTML = "";
    for (let day = 1; day <= 24; day++) {
      const cell = document.createElement("div");
      cell.className = "day-cell" + ((done[day] || []).length ? " has" : "");
      cell.title = (done[day] || []).map((k) => catByKey[k].label).join(", ");
      cell.innerHTML = `<span class="day-n">${day}</span><span class="day-dots">${(done[day] || [])
        .map((k) => `<i style="--dot:${catByKey[k].color}"></i>`).join("")}</span>`;
      strip.appendChild(cell);
    }

    recap.classList.add("totals-in");
  }

  function countUp(el, target, ms) {
    if (!ms || !target) { el.textContent = String(target); return; }
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / ms);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function closeRecap() {
    clearParade();
    recap.classList.remove("show");
    setTimeout(() => { recap.hidden = true; }, 250);
    recapBtn.focus();
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!recap.hidden) closeRecap();
    else if (!modal.hidden) closeCard();
  });

  // ── Toast ──
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

}

// Sizes the building to fill the space under the navbar, keeping its tall
// shop shape (width = 0.6 × height), shrinking further if the window is narrow.
// Done in JS rather than CSS aspect-ratio because Safari sizes that
// combination inconsistently.
function fitBuilding() {
  const stage = document.querySelector(".stage");
  const building = document.querySelector(".building");
  if (!stage || !building) return;
  const fit = () => {
    const cs = getComputedStyle(stage);
    const availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const h = Math.max(320, availH);
    const w = Math.min(availW, h * 0.6);
    building.style.height = `${Math.round(h)}px`;
    building.style.width = `${Math.round(w)}px`;
  };
  fit();
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(fit).observe(stage);
  else window.addEventListener("resize", fit);
}

// Sparkle burst out of an element (a door opening, a "done" tap)
function burst(el, reduceMotion, count = 22) {
  if (reduceMotion) return;
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const glyphs = ["✦", "★", "❄", "•", "✧"];
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.textContent = glyphs[i % glyphs.length];
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
    const dist = 50 + Math.random() * 80;
    s.style.left = `${cx}px`;
    s.style.top = `${cy}px`;
    s.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    s.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    s.style.color = LIGHT_COLORS[i % LIGHT_COLORS.length];
    s.style.fontSize = `${10 + Math.random() * 12}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }
}

function buildSnow(reduceMotion) {
  const snow = document.getElementById("snow");
  if (!snow || reduceMotion) return;
  for (let i = 0; i < 50; i++) {
    const f = document.createElement("span");
    f.className = "flake";
    f.textContent = i % 3 === 0 ? "❄" : "•";
    f.style.left = `${Math.random() * 100}%`;
    f.style.fontSize = `${6 + Math.random() * 12}px`;
    f.style.animationDuration = `${8 + Math.random() * 10}s`;
    f.style.animationDelay = `${-Math.random() * 18}s`;
    f.style.opacity = `${0.4 + Math.random() * 0.6}`;
    snow.appendChild(f);
  }
}

function buildLights() {
  const lights = document.getElementById("lights");
  if (!lights) return;
  for (let i = 0; i < 14; i++) {
    const li = document.createElement("li");
    li.style.setProperty("--bulb", LIGHT_COLORS[i % LIGHT_COLORS.length]);
    li.style.animationDelay = `${(i % 5) * 0.3}s`;
    lights.appendChild(li);
  }
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initAdvent);
}

// ─── Test exports (Node / Jest only) ─────────────────────────────────────────
if (typeof module !== "undefined") {
  module.exports = {
    CATEGORIES, DAYS, SLOTS, TOTAL_WORDS, unlockedThrough, calendarYear, storageKey, loadOpened, saveOpened,
    doneKey, loadDone, saveDone, cleanDone, mergeLogs, tallyDone, totalPhrase,
    encodeLog, decodeLog, readLogHash, logHash,
  };
}
