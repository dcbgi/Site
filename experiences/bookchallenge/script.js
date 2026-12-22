// ── Book Challenge ────────────────────────────────────────────────────────
// A shared, cross-device reading challenge backed by Firebase Firestore.
// Every browser gets a silent anonymous auth session (no login UI) — that
// session's uid tags anything it creates, which Firestore security rules
// use to allow only the creator to delete their own entries. Anyone can
// still log a book for anyone (the "reader" field is independent of the
// browser's own auth identity).
//
// See firebase-config.js for one-time setup instructions, and
// firestore.rules.txt for the security rules to publish.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { initializeAppCheck, ReCaptchaV3Provider } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app-check.js";
import {
  getFirestore, collection, addDoc, deleteDoc, doc, updateDoc,
  onSnapshot, query, orderBy, serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { firebaseConfig, recaptchaSiteKey } from "./firebase-config.js";

// ── esc ───────────────────────────────────────────────────────────────────
// Escapes the five HTML-special characters before inserting any user data
// into innerHTML — the primary XSS defence for this page.
function esc(str) {
  var map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(str).replace(/[&<>"']/g, function (c) { return map[c]; });
}

function fmtDate(ts, utc) {
  if (!ts) return "just now";
  var d = ts.toDate ? ts.toDate() : new Date(ts);
  var opts = { month: "short", day: "numeric", year: "numeric" };
  if (utc) opts.timeZone = "UTC";
  return d.toLocaleDateString(undefined, opts);
}

// ── Scoring ───────────────────────────────────────────────────────────────
// Baseline is the community average page count across every logged entry —
// it self-adjusts as more books are added. Each entry's "book credit" is its
// page count relative to that baseline (a book at exactly the average is
// worth 1 book; a book 50% longer is worth 1.5).
function computeBaseline(entries) {
  if (entries.length === 0) return null;
  var total = entries.reduce(function (sum, e) { return sum + e.pages; }, 0);
  return total / entries.length;
}
function bookCredit(pages, baseline) {
  if (!baseline) return 0;
  return pages / baseline;
}
function totalCreditsFor(readerName, entries, baseline) {
  return entries
    .filter(function (e) { return e.readerName === readerName; })
    .reduce(function (sum, e) { return sum + bookCredit(e.pages, baseline); }, 0);
}
function actualBooksFor(readerName, entries) {
  return entries.filter(function (e) { return e.readerName === readerName; }).length;
}

var showAdjusted = false; // Toggled by the "Show adjusted score" checkbox

// ── Challenge years ───────────────────────────────────────────────────────
// Entries from 2027 on carry a `dateRead` picked by the person, plus the
// automatic `loggedAt` time they were entered. An entry belongs to the year
// of its date read; entries from before date read existed (the 2026 ones)
// only have `loggedAt`, so they go by that and are left as they were. Readers carry over from year
// to year, but each year has its own goal, stored in the reader's `goals` map
// ({ "2027": 20, ... }). Readers saved before goals went per-year only have
// `goalBooks`, which was their 2026 goal. The page opens on the current
// calendar year; earlier years stay viewable from the year picker.
var LEGACY_YEAR = 2026;
var CURRENT_YEAR = new Date().getFullYear();
var selectedYear = CURRENT_YEAR;
var readerFilter = ""; // "" = everyone

function toJsDate(ts) {
  return ts.toDate ? ts.toDate() : new Date(ts);
}

function entryYear(e) {
  if (e.dateRead) return toJsDate(e.dateRead).getUTCFullYear(); // See parseDateInput
  if (!e.loggedAt) return CURRENT_YEAR; // Server timestamp not written back yet
  return toJsDate(e.loggedAt).getFullYear();
}

// The reader's goal for a year, or null if they haven't set one.
function goalFor(reader, year) {
  if (reader.goals) {
    var g = reader.goals[String(year)];
    return typeof g === "number" && g > 0 ? g : null;
  }
  return year === LEGACY_YEAR && reader.goalBooks > 0 ? reader.goalBooks : null;
}

function goalYearsOf(reader) {
  if (reader.goals) return Object.keys(reader.goals).map(Number);
  return reader.goalBooks > 0 ? [LEGACY_YEAR] : [];
}

// ── Firebase init ─────────────────────────────────────────────────────────
var configIsPlaceholder = Object.keys(firebaseConfig).some(function (key) {
  return String(firebaseConfig[key]).indexOf("REPLACE_WITH_YOUR") === 0;
});

var app, db, auth;
var currentUid = null;
var readers = [];    // [{ id, name, goalBooks, goals, creatorUid }] — every reader, all years
var allEntries = []; // [{ id, readerName, title, pages, dateRead?, loggedAt, creatorUid }] across every year
var entries = [];    // allEntries logged in selectedYear

function showBanner(text, kind) {
  var el = document.getElementById("status-banner");
  el.textContent = text;
  el.className = "banner visible " + (kind || "info");
}
function hideBanner() {
  document.getElementById("status-banner").className = "banner";
}

if (configIsPlaceholder) {
  showBanner(
    "⚠️ Firebase isn't configured yet — this page can't load or save data until firebase-config.js is filled in (see the comments in that file for setup steps).",
    "warn"
  );
} else {
  try {
    app = initializeApp(firebaseConfig);

    // App Check is optional until you've completed the setup steps in
    // firebase-config.js — skip it silently rather than breaking the page
    // if the site key is still a placeholder.
    if (recaptchaSiteKey.indexOf("REPLACE_WITH_YOUR") !== 0) {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(recaptchaSiteKey),
        isTokenAutoRefreshEnabled: true,
      });
    }

    db = getFirestore(app);
    auth = getAuth(app);
    showBanner("Connecting…", "info");

    onAuthStateChanged(auth, function (user) {
      if (user) {
        currentUid = user.uid;
        hideBanner();
        renderAll(); // Re-render so "your" delete buttons appear once known
      }
    });
    signInAnonymously(auth).catch(function (err) {
      showBanner("⚠️ Couldn't connect: " + err.message, "error");
    });

    onSnapshot(collection(db, "readers"), function (snap) {
      readers = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
      refresh();
    }, function (err) {
      showBanner("⚠️ Couldn't load readers: " + err.message, "error");
    });

    onSnapshot(query(collection(db, "entries"), orderBy("loggedAt", "desc")), function (snap) {
      allEntries = snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
      refresh();
    }, function (err) {
      showBanner("⚠️ Couldn't load entries: " + err.message, "error");
    });
  } catch (err) {
    showBanner("⚠️ Firebase failed to initialize: " + err.message, "error");
  }
}

// ── Rendering ─────────────────────────────────────────────────────────────
// Re-slices the data for the selected year, then redraws everything.
function refresh() {
  entries = allEntries.filter(function (e) { return entryYear(e) === selectedYear; });
  populateYearSelect();
  populateReaderSelect();
  populateFilterSelect();
  renderYearLabels();
  renderAll();
}

function renderYearLabels() {
  document.getElementById("header-year").textContent = selectedYear;
  document.querySelectorAll(".year-label").forEach(function (el) { el.textContent = selectedYear; });
  document.title = selectedYear + " Book Challenge – dcbgi";

  renderLogYearNote();
}

// Tells the person when the date they picked puts the book in a different
// year from the one they're looking at.
function renderLogYearNote() {
  var note = document.getElementById("log-year-note");
  var picked = parseDateInput(document.getElementById("input-date").value);
  if (!picked || picked.getUTCFullYear() === selectedYear) {
    note.style.display = "none";
  } else {
    note.textContent = "You're viewing " + selectedYear + ". This book will count toward " + picked.getUTCFullYear() + ", the year of its date read.";
    note.style.display = "";
  }
}

// "yyyy-mm-dd" from a date input → noon UTC on that day, or null if
// blank/invalid. A date read is a calendar day, not a moment, so it's stored
// and read back in UTC: everyone sees the same day (and year) whatever
// their time zone.
function parseDateInput(value) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || "");
  if (!m) return null;
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
}

function toDateInputValue(d) {
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

// Shows every year from 2026 through next year (so next year's goals can be
// set ahead of time), plus any other year that has entries or goals.
function populateYearSelect() {
  var years = [selectedYear];
  for (var y = LEGACY_YEAR; y <= CURRENT_YEAR + 1; y++) years.push(y);
  allEntries.forEach(function (e) { years.push(entryYear(e)); });
  readers.forEach(function (r) { years = years.concat(goalYearsOf(r)); });
  years = years
    .filter(function (y, i) { return years.indexOf(y) === i; })
    .sort(function (a, b) { return a - b; });
  document.getElementById("year-toggle").innerHTML = years.map(function (y) {
    var on = y === selectedYear;
    return '<button type="button" class="year-option' + (on ? " active" : "") + '" role="radio"' +
      ' aria-checked="' + on + '" data-year="' + y + '">' + y + "</button>";
  }).join("");
}

function populateFilterSelect() {
  var html = '<option value="">Everyone</option>';
  readers
    .slice()
    .sort(function (a, b) { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); })
    .forEach(function (r) {
      html += '<option value="' + esc(r.name) + '">' + esc(r.name) + "</option>";
    });
  var select = document.getElementById("filter-reader");
  select.innerHTML = html;
  select.value = readerFilter;
}

function renderAll() {
  renderScoreboard();
  renderReadersTable();
  renderLogTable();
}

function renderScoreboard() {
  var baseline = computeBaseline(entries);
  document.getElementById("baseline-badge").textContent =
    baseline ? "Avg: " + Math.round(baseline) + " pages/book" : "No entries yet";

  var list = document.getElementById("scoreboard-list");
  var emptyState = document.getElementById("scoreboard-empty-state");

  // A reader is in this year's challenge if they set a goal for it or logged a book in it.
  var inYear = readers.filter(function (r) {
    return goalFor(r, selectedYear) !== null || actualBooksFor(r.name, entries) > 0;
  });

  if (inYear.length === 0) {
    list.innerHTML = "";
    emptyState.style.display = "flex";
    return;
  }
  emptyState.style.display = "none";

  var ranked = inYear
    .map(function (r) {
      var goal = goalFor(r, selectedYear);
      var actual = actualBooksFor(r.name, entries);
      var adjusted = totalCreditsFor(r.name, entries, baseline);
      var actualPct = goal ? Math.min(100, (actual / goal) * 100) : 0;
      var adjustedPct = goal ? Math.min(100, (adjusted / goal) * 100) : 0;
      return { reader: r, goal: goal, actual: actual, adjusted: adjusted, actualPct: actualPct, adjustedPct: adjustedPct };
    })
    .sort(function (a, b) { return b.adjustedPct - a.adjustedPct; });

  list.innerHTML = ranked.map(function (row, i) {
    return (
      '<div class="score-row">' +
        '<div class="score-row-top">' +
          '<span><span class="score-rank">#' + (i + 1) + "</span>" +
          '<span class="score-name">' + esc(row.reader.name) + "</span></span>" +
          '<span class="score-goal">' + (row.goal ? "Goal: " + row.goal + " books" : "No " + selectedYear + " goal set") + "</span>" +
        "</div>" +
        '<div class="score-metric">' +
          '<span class="score-metric-label"><span class="metric-name">Actual</span><span>' + row.actual + " / " + (row.goal || "–") + " books (" + Math.round(row.actualPct) + "%)</span></span>" +
          '<div class="progress-track"><div class="progress-fill' + (row.actualPct >= 100 ? " complete" : "") + '" style="width:' + row.actualPct + '%"></div></div>' +
        "</div>" +
        (showAdjusted
          ? '<div class="score-metric">' +
              '<span class="score-metric-label"><span class="metric-name">Adjusted</span><span>' + row.adjusted.toFixed(1) + " / " + (row.goal || "–") + " books (" + Math.round(row.adjustedPct) + "%)</span></span>" +
              '<div class="progress-track"><div class="progress-fill adjusted' + (row.adjustedPct >= 100 ? " complete" : "") + '" style="width:' + row.adjustedPct + '%"></div></div>' +
            "</div>"
          : "") +
      "</div>"
    );
  }).join("");
}

function renderReadersTable() {
  var tbody = document.getElementById("readers-tbody");
  var table = document.getElementById("readers-table");
  var emptyState = document.getElementById("readers-empty-state");

  if (readers.length === 0) {
    tbody.innerHTML = "";
    table.style.display = "none";
    emptyState.style.display = "flex";
    return;
  }
  table.style.display = "";
  emptyState.style.display = "none";

  tbody.innerHTML = readers
    .slice()
    .sort(function (a, b) { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); })
    .map(function (r) {
      return (
        '<tr data-reader-id="' + esc(r.id) + '">' +
          '<td data-label="Name"><span class="cell-name">' + esc(r.name) + "</span></td>" +
          '<td data-label="Goal">' +
            '<input class="form-input goal-input" type="number" min="1" max="999" placeholder="Not set" value="' + esc(goalFor(r, selectedYear) || "") + '" data-reader-id="' + esc(r.id) + '" style="max-width:6rem" />' +
          "</td>" +
          '<td class="col-actions" data-label="">' +
            '<button class="btn btn-sm btn-primary save-goal-btn" data-reader-id="' + esc(r.id) + '">Save</button>' +
          "</td>" +
        "</tr>"
      );
    }).join("");
}

function renderLogTable() {
  var baseline = computeBaseline(entries); // Baseline always uses everyone's entries for the year
  var shown = readerFilter
    ? entries.filter(function (e) { return e.readerName === readerFilter; })
    : entries;
  document.getElementById("entry-count").textContent = shown.length;
  document.getElementById("log-empty-text").textContent = readerFilter
    ? readerFilter + " hasn't logged any books in " + selectedYear + " yet."
    : "No books logged in " + selectedYear + " yet — add one above!";

  var tbody = document.getElementById("log-tbody");
  var table = document.getElementById("log-table");
  var emptyState = document.getElementById("log-empty-state");

  if (shown.length === 0) {
    tbody.innerHTML = "";
    table.style.display = "none";
    emptyState.style.display = "flex";
    return;
  }
  table.style.display = "";
  emptyState.style.display = "none";

  // The Date Read column only appears when some listed entry has one, so
  // 2026 (which predates it) looks the way it always did.
  var anyDateRead = shown.some(function (e) { return e.dateRead; });
  table.querySelector("th.col-date-read").style.display = anyDateRead ? "" : "none";

  tbody.innerHTML = shown.map(function (e) {
    var credit = bookCredit(e.pages, baseline);
    var canDelete = currentUid && e.creatorUid === currentUid;
    return (
      '<tr data-entry-id="' + esc(e.id) + '">' +
        '<td data-label="Reader"><span class="cell-name">' + esc(e.readerName) + "</span></td>" +
        '<td data-label="Book">' + esc(e.title) + "</td>" +
        '<td data-label="Pages"><span class="cell-pill">' + esc(e.pages) + "</span></td>" +
        '<td data-label="Book Credit"><span class="cell-pill">' + credit.toFixed(2) + "</span></td>" +
        (anyDateRead
          ? '<td class="col-date-read" data-label="Date Read"><span class="cell-date">' + (e.dateRead ? fmtDate(e.dateRead, true) : "–") + "</span></td>"
          : "") +
        '<td data-label="Logged"><span class="cell-date">' + fmtDate(e.loggedAt) + "</span></td>" +
        '<td class="col-actions" data-label="">' +
          (canDelete
            ? '<button class="btn btn-icon btn-icon-danger delete-entry-btn" data-entry-id="' + esc(e.id) + '" title="Delete this entry" aria-label="Delete this entry">✕</button>'
            : "") +
        "</td>" +
      "</tr>"
    );
  }).join("");
}

function populateReaderSelect() {
  var select = document.getElementById("input-reader");
  var current = select.value;
  var html = '<option value="">Select a reader…</option>';
  readers
    .slice()
    .sort(function (a, b) { return a.name.toLowerCase().localeCompare(b.name.toLowerCase()); })
    .forEach(function (r) {
      html += '<option value="' + esc(r.name) + '">' + esc(r.name) + "</option>";
    });
  select.innerHTML = html;
  if (readers.some(function (r) { return r.name === current; })) select.value = current;
}

// ── Add reader ───────────────────────────────────────────────────────────
document.getElementById("reader-form").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!db || !currentUid) { showBanner("⚠️ Still connecting — try again in a moment.", "warn"); return; }

  var nameEl = document.getElementById("input-reader-name");
  var goalEl = document.getElementById("input-reader-goal");
  var name = nameEl.value.trim();
  var goal = parseInt(goalEl.value, 10);

  if (!name) { nameEl.focus(); return; }
  if (!goal || goal < 1) { goalEl.focus(); return; }
  if (readers.some(function (r) { return r.name.toLowerCase() === name.toLowerCase(); })) {
    showBanner("⚠️ " + name + " is already a reader — set their " + selectedYear + " goal in the table below.", "warn");
    return;
  }

  var goals = {};
  goals[String(selectedYear)] = goal;
  // goalBooks is still written because the Firestore rules require it on create.
  addDoc(collection(db, "readers"), { name: name, goalBooks: goal, goals: goals, creatorUid: currentUid })
    .catch(function (err) { showBanner("⚠️ Couldn't add reader: " + err.message, "error"); });

  nameEl.value = "";
  goalEl.value = "";
  nameEl.focus();
});

// ── Edit a reader's goal ──────────────────────────────────────────────────
document.getElementById("readers-tbody").addEventListener("click", function (e) {
  var btn = e.target.closest(".save-goal-btn");
  if (!btn) return;
  if (!db || !currentUid) { showBanner("⚠️ Still connecting — try again in a moment.", "warn"); return; }

  var readerId = btn.dataset.readerId;
  var input = document.querySelector('.goal-input[data-reader-id="' + readerId + '"]');
  var goal = parseInt(input.value, 10);
  if (!goal || goal < 1) { input.focus(); return; }

  var reader = readers.find(function (r) { return r.id === readerId; });
  var update = {};
  if (reader && !reader.goals) {
    // First per-year goal for an older reader: move their existing goal
    // under 2026 so it isn't lost.
    var goals = {};
    if (reader.goalBooks > 0) goals[String(LEGACY_YEAR)] = reader.goalBooks;
    goals[String(selectedYear)] = goal;
    update.goals = goals;
  } else {
    update["goals." + selectedYear] = goal;
  }
  updateDoc(doc(db, "readers", readerId), update)
    .catch(function (err) { showBanner("⚠️ Couldn't update goal: " + err.message, "error"); });
});

// ── Log a book ────────────────────────────────────────────────────────────
document.getElementById("log-entry-form").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!db || !currentUid) { showBanner("⚠️ Still connecting — try again in a moment.", "warn"); return; }

  var readerEl = document.getElementById("input-reader");
  var titleEl = document.getElementById("input-title");
  var pagesEl = document.getElementById("input-pages");

  var readerName = readerEl.value;
  var title = titleEl.value.trim();
  var pages = parseInt(pagesEl.value, 10);
  var dateEl = document.getElementById("input-date");
  var dateRead = parseDateInput(dateEl.value);

  if (!readerName) { readerEl.focus(); return; }
  if (!title) { titleEl.focus(); return; }
  if (!pages || pages < 1) { pagesEl.focus(); return; }
  if (!dateRead) { dateEl.focus(); return; }

  addDoc(collection(db, "entries"), {
    readerName: readerName,
    title: title,
    pages: pages,
    dateRead: dateRead,          // Picked by the person; saved by Firestore as a Timestamp
    loggedAt: serverTimestamp(), // When it was entered
    creatorUid: currentUid,
  }).catch(function (err) { showBanner("⚠️ Couldn't log book: " + err.message, "error"); });

  titleEl.value = "";
  pagesEl.value = "";
  titleEl.focus();
});

// ── Delete an entry (only rendered for its own creator; rules enforce it too) ──
document.getElementById("log-tbody").addEventListener("click", function (e) {
  var btn = e.target.closest(".delete-entry-btn");
  if (!btn) return;
  if (!confirm("Delete this entry?")) return;

  deleteDoc(doc(db, "entries", btn.dataset.entryId))
    .catch(function (err) { showBanner("⚠️ Couldn't delete entry: " + err.message, "error"); });
});

// ── Date picker: defaults to today ────────────────────────────────────────
var dateInput = document.getElementById("input-date");
dateInput.value = toDateInputValue(new Date());
dateInput.addEventListener("input", renderLogYearNote);

// ── Switch challenge year ─────────────────────────────────────────────────
document.getElementById("year-toggle").addEventListener("click", function (e) {
  var btn = e.target.closest(".year-option");
  if (!btn) return;
  selectedYear = parseInt(btn.dataset.year, 10);
  readerFilter = "";
  refresh();
});

// ── Filter entries by reader ───────────────────────────────────────────────
document.getElementById("filter-reader").addEventListener("change", function (e) {
  readerFilter = e.target.value;
  renderLogTable();
});

// ── Toggle the Adjusted metric ─────────────────────────────────────────────
document.getElementById("toggle-adjusted").addEventListener("change", function (e) {
  showAdjusted = e.target.checked;
  renderScoreboard();
});

// ── Footer year ───────────────────────────────────────────────────────────
var yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
