/**
 * King of the Court: rules the designer set for how the code works.
 *  - One calendar: only systems/calendar.js works out days, seasons and opening times.
 *  - Choice tags: every choice with an effect says whether it is lasting or passing.
 *  - No special cases: shared code never checks for one woman by name.
 * The standards are in experiences/kingofthecourt/AGENTS.md.
 */
const fs = require("fs");
const path = require("path");

const JS = path.join(__dirname, "..", "experiences", "kingofthecourt", "v2", "js");
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? files(path.join(dir, f.name)) : f.name.endsWith(".js") ? [path.join(dir, f.name)] : []);
const code = (f) => fs.readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function calendar(day, blk = 0) {
  const src = fs.readFileSync(path.join(JS, "systems", "calendar.js"), "utf8");
  const S = { day, blk, startYear: 1886 };
  return new Function("S", "WD", "SEAS", `${src}; return {dayOf, WHEN, whyNot, closed, noShift, expected, onShift, placeHours, SHIFTS};`)(
    S, ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], ["Spring", "Summer", "Autumn", "Winter"]);
}
const HOLIDAYS = [4, 9, 17, 23];

test("only the calendar does date arithmetic", () => {
  const bad = files(JS).filter((f) => !f.endsWith("calendar.js") && !f.endsWith("words.js"))
    .filter((f) => /%\s*7\b|%\s*4\)?\]|\/\s*28\b/.test(code(f)));
  expect(bad).toEqual([]);
});

test("a holiday is never a working day, for any job", () => {
  for (const d of HOLIDAYS) {
    const C = calendar(d);
    expect(C.dayOf(d).holiday).not.toBe("");
    for (const k of Object.keys(C.SHIFTS)) expect([k, d, C.expected(k)]).toEqual([k, d, false]);
  }
});

test("shifts fall on the right days", () => {
  const C = calendar(0);
  const days = (k, from = 0) => [0, 1, 2, 3, 4, 5, 6].filter((i) => C.expected(k, from + i));
  expect(days("clerk", 28 * 2 + 7)).toEqual([0, 1, 3, 4, 5]); // Independence Day on Wednesday
  expect(days("bartend")).toEqual([5]); // Decoration Day on Friday
  expect(days("bartend", 7)).toEqual([4, 5]);
  expect(days("dock", 21)).toEqual([]); // frozen river
  expect(C.onShift("dock", 0, 1)).toBe(true);
  expect(C.onShift("clerk", 0, 0)).toBe(false);
});

test("places open when they should", () => {
  expect(calendar(6, 0).closed("store")).toBe("Closed on Sunday.");
  expect(calendar(9, 1).closed("store")).toBe("Closed for Independence Day.");
  expect(calendar(9, 2).closed("saloon")).toBe("");
  expect(calendar(26, 1).closed("races")).toBe("No racing in winter.");
  expect(calendar(5, 0).closed("trade")).toBe("The exchange is closed on weekends.");
  expect(calendar(0).placeHours("store")).toBe("Mon–Sat · 7am–6pm");
});

test("every choice with an effect is tagged lasting or passing", () => {
  const missing = [];
  for (const f of files(path.join(JS, "women")).concat(files(path.join(JS, "courting")))) {
    const src = code(f);
    for (const m of src.matchAll(/(?<![\w.])fx:/g))
      if (!/tags:\['(lasting|passing)'\],$/.test(src.slice(0, m.index))) missing.push(`${path.basename(f)}: ${src.slice(m.index, m.index + 50)}`);
  }
  expect(missing).toEqual([]);
});

// Known special cases, to be replaced by data. These numbers may only go down.
const KNOWN = { "courting/dates.js": 9, "courting/outings.js": 2, "courting/shared-stages.js": 3, "data/women.js": 3, "systems/places.js": 3 };

test("shared code has no new special cases for one woman", () => {
  const names = "greta|nora|clara|eleanor|vivienne|hannah|maggie|lillian|addie|jo|isabel";
  const special = new RegExp(`(?:id|who|k)\\s*[!=]==?\\s*'(?:${names})'|\\[(?:'(?:${names})',?)+\\]\\.includes`, "g");
  const tooMany = [];
  for (const f of files(JS)) {
    const rel = path.relative(JS, f).split(path.sep).join("/");
    if (rel.startsWith("women/")) continue; // each woman's own scenes
    const n = (code(f).match(special) || []).length;
    if (n > (KNOWN[rel] || 0)) tooMany.push(`${rel}: ${n} special cases, ${KNOWN[rel] || 0} allowed`);
  }
  expect(tooMany).toEqual([]); // use data or a tag instead: see AGENTS.md
});
