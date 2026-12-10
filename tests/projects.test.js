/**
 * Tests to ensure the projects array and rendering logic stay healthy
 * when new projects are added to script.js.
 */

const fs   = require("fs");
const path = require("path");
const { projects, moreProjects, renderProjects, escapeHtml } = require("../script.js");
const { GREETINGS, QUOTES } = require("../home.js");

// ─── Nav-logo home link ───────────────────────────────────────────────────────

describe("index.html nav-logo", () => {
  let indexDoc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
    indexDoc = new DOMParser().parseFromString(html, "text/html");
  });

  test("nav-logo is an anchor tag", () => {
    const logo = indexDoc.querySelector(".nav-logo");
    expect(logo).not.toBeNull();
    expect(logo.tagName.toLowerCase()).toBe("a");
  });

  test("nav-logo links to index.html", () => {
    const logo = indexDoc.querySelector(".nav-logo");
    expect(logo.getAttribute("href")).toBe("index.html");
  });
});

// ─── Project data schema ──────────────────────────────────────────────────────

describe.each([
  ["projects", projects],
  ["moreProjects", moreProjects],
])("%s array", (arrayName, list) => {
  test("is a non-empty array", () => {
    expect(Array.isArray(list)).toBe(true);
    expect(list.length).toBeGreaterThan(0);
  });

  list.forEach((project, index) => {
    describe(`project[${index}] "${project.title ?? "(no title)"}"`, () => {
      test("has a non-empty string title", () => {
        expect(typeof project.title).toBe("string");
        expect(project.title.trim().length).toBeGreaterThan(0);
      });

      test("has a non-empty string icon", () => {
        expect(typeof project.icon).toBe("string");
        expect(project.icon.trim().length).toBeGreaterThan(0);
      });

      test("has a non-empty string desc", () => {
        expect(typeof project.desc).toBe("string");
        expect(project.desc.trim().length).toBeGreaterThan(0);
      });

      test("has tags as an array", () => {
        expect(Array.isArray(project.tags)).toBe(true);
      });

      test("every tag is a non-empty string", () => {
        project.tags.forEach((tag) => {
          expect(typeof tag).toBe("string");
          expect(tag.trim().length).toBeGreaterThan(0);
        });
      });

      if (project.github !== undefined) {
        test("github is a valid HTTPS URL", () => {
          expect(() => new URL(project.github)).not.toThrow();
          expect(new URL(project.github).protocol).toBe("https:");
        });
      }

      if (project.demo !== undefined) {
        test("demo is a non-empty string (relative path or HTTPS URL)", () => {
          expect(typeof project.demo).toBe("string");
          expect(project.demo.trim().length).toBeGreaterThan(0);
        });

        if (project.demo.startsWith("https://")) {
          test("demo is a valid HTTPS URL", () => {
            expect(() => new URL(project.demo)).not.toThrow();
            expect(new URL(project.demo).protocol).toBe("https:");
          });
        }
      }
    });
  });
});

// ─── External CSS / JS references ────────────────────────────────────────────
// After extracting inline styles and scripts to separate files, each HTML page
// must reference those files via <link> and <script src="..."> tags.

describe.each([
  ["index.html", "index.html"],
  ["more.html", "more.html"],
])("%s external assets", (label, file) => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("links shared.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("shared.css");
  });

  test("links styles.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("styles.css");
  });

  test("has no inline <style> block", () => {
    expect(doc.querySelectorAll("style").length).toBe(0);
  });
});

describe("more.html navigation", () => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "more.html"), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("nav-logo links back to index.html", () => {
    const logo = doc.querySelector(".nav-logo");
    expect(logo).not.toBeNull();
    expect(logo.getAttribute("href")).toBe("index.html");
  });

  test("nav-back link points to index.html", () => {
    const back = doc.querySelector(".nav-back");
    expect(back).not.toBeNull();
    expect(back.getAttribute("href")).toBe("index.html");
  });
});


describe("experiences/codecracker/index.html external assets", () => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/codecracker/index.html"), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("links shared.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("../../shared.css");
  });

  test("links style.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("style.css");
  });

  test("loads script.js via <script src>", () => {
    const scripts = [...doc.querySelectorAll("script[src]")].map((s) => s.getAttribute("src"));
    expect(scripts).toContain("script.js");
  });

  test("has no inline <style> block", () => {
    expect(doc.querySelectorAll("style").length).toBe(0);
  });

  test("has no inline <script> block", () => {
    const inlineScripts = [...doc.querySelectorAll("script")].filter((s) => !s.getAttribute("src"));
    expect(inlineScripts.length).toBe(0);
  });
});

describe("experiences/howsyourday/index.html external assets", () => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/howsyourday/index.html"), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("links shared.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("../../shared.css");
  });

  test("links style.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("style.css");
  });

  test("loads script.js via <script src>", () => {
    const scripts = [...doc.querySelectorAll("script[src]")].map((s) => s.getAttribute("src"));
    expect(scripts).toContain("script.js");
  });

  test("has no inline <style> block", () => {
    expect(doc.querySelectorAll("style").length).toBe(0);
  });

  test("has no inline <script> block", () => {
    const inlineScripts = [...doc.querySelectorAll("script")].filter((s) => !s.getAttribute("src"));
    expect(inlineScripts.length).toBe(0);
  });
});

describe("experiences/tvtracker/index.html external assets", () => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/tvtracker/index.html"), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("links shared.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("../../shared.css");
  });

  test("links style.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("style.css");
  });

  test("loads script.js via <script src>", () => {
    const scripts = [...doc.querySelectorAll("script[src]")].map((s) => s.getAttribute("src"));
    expect(scripts).toContain("script.js");
  });

  test("has no inline <style> block", () => {
    expect(doc.querySelectorAll("style").length).toBe(0);
  });

  test("has no inline <script> block", () => {
    const inlineScripts = [...doc.querySelectorAll("script")].filter((s) => !s.getAttribute("src"));
    expect(inlineScripts.length).toBe(0);
  });
});

describe("experiences/bookchallenge/index.html external assets", () => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/bookchallenge/index.html"), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("links shared.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("../../shared.css");
  });

  test("links style.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("style.css");
  });

  test("loads script.js as a module via <script src>", () => {
    const scripts = [...doc.querySelectorAll("script[src]")].map((s) => s.getAttribute("src"));
    expect(scripts).toContain("script.js");
  });

  test("has no inline <style> block", () => {
    expect(doc.querySelectorAll("style").length).toBe(0);
  });

  test("has no inline <script> block", () => {
    const inlineScripts = [...doc.querySelectorAll("script")].filter((s) => !s.getAttribute("src"));
    expect(inlineScripts.length).toBe(0);
  });
});

// ─── Navigation / routing ─────────────────────────────────────────────────────

describe("sub-page back links point to index.html", () => {
  const subPages = ["experiences/codecracker/index.html", "experiences/howsyourday/index.html", "experiences/tvtracker/index.html", "experiences/bookchallenge/index.html", "experiences/bookmarks/index.html", "experiences/advent/index.html"];

  subPages.forEach((page) => {
    describe(page, () => {
      let doc;

      beforeAll(() => {
        const html = fs.readFileSync(path.join(__dirname, "..", page), "utf8");
        doc = new DOMParser().parseFromString(html, "text/html");
      });

      test("nav-logo links back to index.html", () => {
        const logo = doc.querySelector(".nav-logo");
        expect(logo).not.toBeNull();
        expect(logo.getAttribute("href")).toBe("../../index.html");
      });

      test("nav-back link points to index.html", () => {
        const back = doc.querySelector(".nav-back");
        expect(back).not.toBeNull();
        expect(back.getAttribute("href")).toBe("../../index.html");
      });
    });
  });
});

describe.each([
  ["index.html", projects, "projects-grid"],
  ["more.html", moreProjects, "more-projects-grid"],
])("%s links forward to every local demo page", (label, list, containerId) => {
  let pageDoc;

  beforeAll(() => {
    document.body.innerHTML = `<div id="${containerId}"></div>`;
    renderProjects(list, containerId);
    pageDoc = document;
  });

  const localDemos = list
    .filter((p) => p.demo && !p.demo.startsWith("https://"))
    .map((p) => p.demo);

  if (localDemos.length === 0) {
    // Jest rejects a describe block that has beforeAll()/afterAll() but ends
    // up with zero test()s inside it (e.g. moreProjects currently has no
    // local-demo entries), so this branch always registers one real test
    // rather than letting localDemos.forEach() register nothing. It checks
    // that the empty result is actually correct — every entry points
    // elsewhere (GitHub or an external demo) — not just silently empty.
    test("every entry has a github link or an external demo (no local demo expected)", () => {
      list.forEach((p) => {
        expect(Boolean(p.github) || Boolean(p.demo && p.demo.startsWith("https://"))).toBe(true);
      });
    });
  }

  localDemos.forEach((demoFile) => {
    test(`contains a link to ${demoFile}`, () => {
      const links = [...pageDoc.querySelectorAll("a")].map((a) => a.getAttribute("href"));
      expect(links).toContain(demoFile);
    });

    test(`${demoFile} exists on disk`, () => {
      const filePath = path.join(__dirname, "..", demoFile);
      expect(fs.existsSync(filePath)).toBe(true);
    });
  });
});

// ─── escapeHtml ───────────────────────────────────────────────────────────────

describe("escapeHtml", () => {
  test("escapes &", () => expect(escapeHtml("a & b")).toBe("a &amp; b"));
  test("escapes <", () => expect(escapeHtml("<div>")).toBe("&lt;div&gt;"));
  test("escapes >", () => expect(escapeHtml("a > b")).toBe("a &gt; b"));
  test('escapes "', () => expect(escapeHtml('"hi"')).toBe("&quot;hi&quot;"));
  test("escapes '", () => expect(escapeHtml("it's")).toBe("it&#39;s"));
  test("leaves safe strings unchanged", () => {
    expect(escapeHtml("Hello World")).toBe("Hello World");
  });
  test("coerces non-strings to string", () => {
    expect(escapeHtml(42)).toBe("42");
  });
});

// ─── renderProjects ───────────────────────────────────────────────────────────

describe("renderProjects", () => {
  let grid;

  beforeEach(() => {
    document.body.innerHTML = '<div id="projects-grid"></div>';
    grid = document.getElementById("projects-grid");
  });

  test("renders one tile per project", () => {
    renderProjects();
    const tiles = grid.querySelectorAll(".experience-tile");
    expect(tiles.length).toBe(projects.length);
  });

  test("each tile contains its project title", () => {
    renderProjects();
    const tiles = grid.querySelectorAll(".experience-tile");
    tiles.forEach((tile, i) => {
      expect(tile.textContent).toContain(projects[i].title);
    });
  });

  test("demo projects link directly to their demo page", () => {
    renderProjects();
    const demoProjects = projects.filter((p) => p.demo);
    demoProjects.forEach((p) => {
      const tile = [...grid.querySelectorAll(".experience-tile")].find((t) => t.textContent.includes(p.title));
      expect(tile).not.toBeUndefined();
      expect(tile.getAttribute("href")).toBe(p.demo);
    });
  });

  test("github-only projects link to their repo", () => {
    renderProjects();
    const ghOnly = projects.filter((p) => p.github && !p.demo);
    ghOnly.forEach((p) => {
      const tile = [...grid.querySelectorAll(".experience-tile")].find((t) => t.textContent.includes(p.title));
      expect(tile).not.toBeUndefined();
      expect(tile.getAttribute("href")).toBe(p.github);
    });
  });

  test("XSS characters in title are escaped in the DOM", () => {
    const originalProjects = [...projects];
    projects.length = 0;
    projects.push({
      title: '<script>alert("xss")</script>',
      icon: "⚠️",
      desc: "test",
      tags: [],
    });

    renderProjects();
    expect(grid.innerHTML).not.toContain("<script>");

    projects.length = 0;
    projects.push(...originalProjects);
  });

  test("shows empty-state message when no projects exist", () => {
    const originalProjects = [...projects];
    projects.length = 0;

    renderProjects();
    expect(grid.textContent).toContain("No experiences yet");

    projects.push(...originalProjects);
  });
});

// ─── Bookmarks experience (private, Firebase-backed) ──────────────────────────

describe("experiences/bookmarks/index.html external assets", () => {
  let doc;

  beforeAll(() => {
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/bookmarks/index.html"), "utf8");
    doc = new DOMParser().parseFromString(html, "text/html");
  });

  test("links shared.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("../../shared.css");
  });

  test("links style.css", () => {
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("style.css");
  });

  test("loads script.js as a module via <script src>", () => {
    const moduleScripts = [...doc.querySelectorAll('script[src]')]
      .filter((s) => s.getAttribute("type") === "module")
      .map((s) => s.getAttribute("src"));
    expect(moduleScripts).toContain("script.js");
  });

  test("has no inline <style> block", () => {
    expect(doc.querySelectorAll("style").length).toBe(0);
  });

  test("has no inline <script> block", () => {
    const inlineScripts = [...doc.querySelectorAll("script")].filter((s) => !s.getAttribute("src"));
    expect(inlineScripts.length).toBe(0);
  });

  test("gates content behind a Google sign-in button", () => {
    expect(doc.getElementById("sign-in-btn")).not.toBeNull();
    expect(doc.getElementById("auth-gate")).not.toBeNull();
  });
});

describe("Bookmarks tile in the projects hub", () => {
  test("exactly one project titled 'Bookmarks'", () => {
    const matches = projects.filter((p) => p.title === "Bookmarks");
    expect(matches.length).toBe(1);
  });

  test("links to the bookmarks experience page", () => {
    const bm = projects.find((p) => p.title === "Bookmarks");
    expect(bm).toBeDefined();
    expect(bm.demo).toBe("experiences/bookmarks/index.html");
  });

  test("the linked demo page exists on disk", () => {
    const bm = projects.find((p) => p.title === "Bookmarks");
    const filePath = path.join(__dirname, "..", bm.demo);
    expect(fs.existsSync(filePath)).toBe(true);
  });
});

describe("bookmarks seed file is kept private (gitignored)", () => {
  test(".gitignore excludes experiences/bookmarks/my-bookmarks.js", () => {
    const gitignore = fs.readFileSync(path.join(__dirname, "..", ".gitignore"), "utf8");
    const lines = gitignore.split(/\r?\n/).map((l) => l.trim());
    expect(lines).toContain("experiences/bookmarks/my-bookmarks.js");
  });
});

// ─── Homepage greetings & quotes (home.js) ────────────────────────────────────

describe("home.js GREETINGS", () => {
  test("is a non-empty array", () => {
    expect(Array.isArray(GREETINGS)).toBe(true);
    expect(GREETINGS.length).toBeGreaterThan(0);
  });

  GREETINGS.forEach((g, i) => {
    test(`greeting[${i}] has non-empty text and region strings`, () => {
      expect(typeof g.text).toBe("string");
      expect(g.text.trim().length).toBeGreaterThan(0);
      expect(typeof g.region).toBe("string");
      expect(g.region.trim().length).toBeGreaterThan(0);
    });
  });
});

describe("home.js QUOTES", () => {
  test("is an array with a deep roster (>= 50)", () => {
    expect(Array.isArray(QUOTES)).toBe(true);
    expect(QUOTES.length).toBeGreaterThanOrEqual(50);
  });

  QUOTES.forEach((q, i) => {
    test(`quote[${i}] has non-empty text and author`, () => {
      expect(typeof q.text).toBe("string");
      expect(q.text.trim().length).toBeGreaterThan(0);
      expect(typeof q.author).toBe("string");
      expect(q.author.trim().length).toBeGreaterThan(0);
    });

    test(`quote[${i}] is short (<= 200 chars)`, () => {
      expect(q.text.length).toBeLessThanOrEqual(200);
    });
  });

  test("has no duplicate quote texts", () => {
    const texts = QUOTES.map((q) => q.text);
    expect(new Set(texts).size).toBe(texts.length);
  });

  test("quote text stays generic — never name-drops a philosopher", () => {
    // The quote line itself should read generically; only the attribution
    // underneath names the author. This guards the 'no names/places in the
    // text' requirement (e.g. the removed 'Sisyphus' line).
    const authorNames = QUOTES.map((q) => q.author);
    QUOTES.forEach((q) => {
      authorNames.forEach((name) => {
        expect(q.text).not.toContain(name);
      });
      expect(q.text).not.toContain("Sisyphus");
    });
  });
});



// ─── Advent calendar ──────────────────────────────────────────────────────────

describe("experiences/advent", () => {
  const advent = require("../experiences/advent/script.js");
  const {
    CATEGORIES, DAYS, SLOTS, TOTAL_WORDS, unlockedThrough, calendarYear, storageKey, loadOpened, saveOpened,
    loadDone, saveDone, cleanDone, mergeLogs, tallyDone, totalPhrase,
    encodeLog, decodeLog, readLogHash, logHash,
  } = advent;

  test("index.html links shared.css, style.css and script.js with no inline blocks", () => {
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/advent/index.html"), "utf8");
    const doc = new DOMParser().parseFromString(html, "text/html");
    const links = [...doc.querySelectorAll('link[rel="stylesheet"]')].map((l) => l.getAttribute("href"));
    expect(links).toContain("../../shared.css");
    expect(links).toContain("style.css");
    expect([...doc.querySelectorAll("script[src]")].map((s) => s.getAttribute("src"))).toContain("script.js");
    expect(doc.querySelectorAll("style").length).toBe(0);
    expect([...doc.querySelectorAll("script")].filter((s) => !s.getAttribute("src")).length).toBe(0);
  });

  test("has exactly 24 days", () => {
    expect(DAYS.length).toBe(24);
  });

  test("every day has a non-empty prompt for every category", () => {
    DAYS.forEach((day) => {
      CATEGORIES.forEach((cat) => {
        expect(typeof day[cat.key]).toBe("string");
        expect(day[cat.key].trim().length).toBeGreaterThan(0);
      });
    });
  });

  test("includes draw, journal and write categories", () => {
    const keys = CATEGORIES.map((c) => c.key);
    expect(keys).toEqual(expect.arrayContaining(["draw", "journal", "write"]));
  });

  test("day 1 draw prompt is a frog", () => {
    expect(DAYS[0].draw.toLowerCase()).toContain("frog");
  });

  test("no prompt repeats within a category", () => {
    CATEGORIES.forEach((cat) => {
      const texts = DAYS.map((d) => d[cat.key]);
      expect(new Set(texts).size).toBe(texts.length);
    });
  });

  test("layout has one slot per day, each day exactly once", () => {
    expect(SLOTS.length).toBe(24);
    expect(SLOTS.map((s) => s.day).sort((a, b) => a - b)).toEqual(Array.from({ length: 24 }, (_, i) => i + 1));
  });

  test("layout fills the 4x8 facade with no overlaps or gaps", () => {
    const span = (v) => {
      const [a, b] = v.split("/").map((x) => parseInt(x, 10));
      return b ? [a, b] : [a, a + 1];
    };
    const cells = new Set();
    SLOTS.forEach((s) => {
      const [c0, c1] = span(s.col);
      const [r0, r1] = span(s.row);
      for (let c = c0; c < c1; c++) for (let r = r0; r < r1; r++) {
        const k = `${c},${r}`;
        expect(cells.has(k)).toBe(false);
        cells.add(k);
      }
    });
    expect(cells.size).toBe(32);
  });

  test("unlockedThrough: nothing before December, up to today in December, capped at 24", () => {
    expect(unlockedThrough(new Date(2026, 10, 30))).toBe(0);
    expect(unlockedThrough(new Date(2026, 11, 1))).toBe(1);
    expect(unlockedThrough(new Date(2026, 11, 13))).toBe(13);
    expect(unlockedThrough(new Date(2026, 11, 25))).toBe(24);
  });

  test("opened days round-trip through localStorage per year", () => {
    localStorage.clear();
    saveOpened(2026, new Set([3, 1]));
    expect([...loadOpened(2026)].sort()).toEqual([1, 3]);
    expect(loadOpened(2027).size).toBe(0);
    localStorage.setItem(storageKey(2026), "not json");
    expect(loadOpened(2026).size).toBe(0);
  });

  test("no Firebase / sign-in: no cloud.js and no Firebase imports", () => {
    expect(fs.existsSync(path.join(__dirname, "..", "experiences/advent/cloud.js"))).toBe(false);
    const html = fs.readFileSync(path.join(__dirname, "..", "experiences/advent/index.html"), "utf8");
    const js = fs.readFileSync(path.join(__dirname, "..", "experiences/advent/script.js"), "utf8");
    expect(html).not.toMatch(/firebase|cloud\.js|auth-btn/i);
    expect(js).not.toMatch(/firebase/i);
  });

  test("log code round-trips opened doors and done categories", () => {
    const log = { opened: [1, 2, 9, 24], done: { 1: ["draw", "kindness"], 9: ["journal"], 24: ["draw", "journal", "write", "kindness", "cozy"] } };
    const code = encodeLog(log);
    expect(code).toMatch(/^1[A-Za-z0-9_-]{24}$/);
    expect(decodeLog(code)).toEqual(log);
  });

  test("an empty log and a full log both round-trip", () => {
    expect(decodeLog(encodeLog({ opened: [], done: {} }))).toEqual({ opened: [], done: {} });
    const all = { opened: Array.from({ length: 24 }, (_, i) => i + 1), done: {} };
    for (let d = 1; d <= 24; d++) all.done[d] = CATEGORIES.map((c) => c.key);
    expect(decodeLog(encodeLog(all))).toEqual(all);
  });

  test("bad codes are rejected instead of crashing", () => {
    expect(decodeLog("")).toBeNull();
    expect(decodeLog("9AAAA")).toBeNull();
    expect(decodeLog("1abc")).toBeNull();
    expect(decodeLog("1!!!!!!!!!!!!!!!!!!!!!!!!")).toBeNull();
    expect(readLogHash("#something-else")).toBeNull();
  });

  test("link hash carries the year and the log", () => {
    const log = { opened: [3], done: { 3: ["cozy"] } };
    const hash = logHash(2026, log);
    expect(hash.startsWith("#log=2026.1")).toBe(true);
    expect(readLogHash(hash)).toEqual({ year: 2026, log });
  });

  test("calendarYear: Nov–Dec is this year, Jan–Oct is last December", () => {
    expect(calendarYear(new Date(2026, 11, 9))).toBe(2026);
    expect(calendarYear(new Date(2026, 10, 30))).toBe(2026);
    expect(calendarYear(new Date(2027, 0, 5))).toBe(2026);
    expect(calendarYear(new Date(2027, 9, 31))).toBe(2026);
  });

  test("unlockedThrough: a past December stays fully open for the recap", () => {
    expect(unlockedThrough(new Date(2027, 0, 5), 2026)).toBe(24);
    expect(unlockedThrough(new Date(2026, 11, 9), 2026)).toBe(9);
    expect(unlockedThrough(new Date(2026, 10, 9), 2026)).toBe(0);
  });

  test("every category has recap wording", () => {
    CATEGORIES.forEach((c) => {
      expect(Array.isArray(TOTAL_WORDS[c.key])).toBe(true);
      expect(TOTAL_WORDS[c.key].length).toBe(2);
    });
  });

  test("totalPhrase uses singular for 1 and plural otherwise", () => {
    expect(totalPhrase("draw", 1)).toBe("1 drawing");
    expect(totalPhrase("draw", 11)).toBe("11 drawings");
    expect(totalPhrase("journal", 18)).toBe("18 journal entries");
    expect(totalPhrase("kindness", 6)).toBe("6 kind acts");
    expect(totalPhrase("cozy", 0)).toBe("0 cozy moments");
  });

  test("cleanDone drops bad days, unknown categories and duplicates", () => {
    expect(cleanDone({ 1: ["draw", "draw", "nope"], 0: ["draw"], 25: ["draw"], x: ["draw"], 2: "draw" }))
      .toEqual({ 1: ["draw"] });
    expect(cleanDone(null)).toEqual({});
  });

  test("tallyDone counts multiple categories on the same day", () => {
    expect(tallyDone({ 1: ["draw", "kindness"], 2: ["draw"], 3: [] }))
      .toEqual({ draw: 2, journal: 0, write: 0, kindness: 1, cozy: 0 });
  });

  test("mergeLogs keeps everything from both copies", () => {
    const merged = mergeLogs(
      { opened: [1, 2], done: { 1: ["draw"], 2: ["cozy"] } },
      { opened: [2, 3], done: { 1: ["kindness"], 3: ["journal"] } },
    );
    expect(merged.opened).toEqual([1, 2, 3]);
    expect(merged.done).toEqual({ 1: ["draw", "kindness"], 2: ["cozy"], 3: ["journal"] });
    expect(mergeLogs({}, {})).toEqual({ opened: [], done: {} });
  });

  test("done log round-trips through localStorage per year", () => {
    localStorage.clear();
    saveDone(2026, { 1: ["draw", "write"] });
    expect(loadDone(2026)).toEqual({ 1: ["draw", "write"] });
    expect(loadDone(2027)).toEqual({});
  });
});
