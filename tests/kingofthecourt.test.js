/**
 * King of the Court: rules the designer set for how the code works.
 *  - One calendar: only systems/calendar.js works out days, seasons and opening times.
 *  - Choice tags: the game reads a choice's tags, never its wording or code.
 *  - No special cases: shared code never names one woman.
 *  - Screens: the page never scrolls, and styles use the theme's colors.
 * The standards are in experiences/kingofthecourt/AGENTS.md.
 */
const fs = require("fs");
const path = require("path");

const JS = path.join(__dirname, "..", "experiences", "kingofthecourt", "v2", "js");
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? files(path.join(dir, f.name)) : f.name.endsWith(".js") ? [path.join(dir, f.name)] : []);
const code = (f) => fs.readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

function calendar(day, blk = 0, more = {}) {
  const src = fs.readFileSync(path.join(JS, "systems", "calendar.js"), "utf8");
  const S = { day, blk, startYear: 1886, ...more };
  return new Function("S", "WD", "SEAS", `${src}; return {dayOf, WHEN, whyNot, closed, noShift, expected, onShift, shiftSpan, placeHours, SHIFTS, shiftOf};`)(
    S, ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], ["Spring", "Summer", "Autumn", "Winter"]);
}
const HOLIDAYS = [4, 9, 17, 23];

test("the week shows one long tag for a shift that takes several parts of the day", () => {
  const D = new Function(`${read("data", "ladder.js")}; return LADDER;`)();
  for (const job in D) D[job].forEach((_, r) => {
    const C = calendar(1, 0, { rung: { [job]: r } });
    for (let d = 0; d < 28; d++) {
      const s = C.shiftSpan(job, d), J = C.shiftOf(job, d);
      expect(!!s).toBe(C.expected(job, d));
      if (!s) continue;
      expect([s.parts, s.any]).toEqual(J.once ? [J.starts.length, true] : [J.long, false]);
      expect(s.from + s.parts).toBeLessThanOrEqual(3);
    }
  });
  expect(calendar(1).shiftSpan("dock", 1)).toEqual({ from: 0, parts: 2, any: false });
  expect(calendar(1).shiftSpan("telegraph", 1)).toEqual({ from: 0, parts: 3, any: true });
});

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

test("on a holiday you can only pick up a shift where the place is open", () => {
  for (const d of HOLIDAYS) {
    const C = calendar(d);
    for (const [k, J] of Object.entries(C.SHIFTS)) expect([k, d, !C.noShift(k, d)]).toEqual([k, d, !C.whyNot(C.WHEN[J.at], d)]);
    expect(C.noShift("bartend", d, 2)).toBeFalsy();
    expect(C.noShift("clerk", d, 1)).toBeTruthy();
  }
});

test("Turner Hall is open on every holiday, all day", () => {
  for (const d of HOLIDAYS) for (const b of [0, 1, 2]) expect([d, b, calendar(d, b).closed("turner")]).toEqual([d, b, ""]);
});

test("every holiday has its own events at Turner Hall, day and evening, and you can volunteer on two", () => {
  const src = read("places", "turner-hall.js"), S = { day: 0 }, helped = [];
  for (const d of HOLIDAYS) {
    S.day = d;
    const C = calendar(d), on = new Function("S", "TUNING", "rnd", "shuffle", "season", "year", "onPlace", "dayOf", "whyNot", "WHEN", `${src}; return turnerEvents();`)(
      S, { turner: { priceFree: 0, priceConcert: 0.25, priceShow: 0.1 } }, Math.random, SHUFFLE(), () => C.dayOf(d).season, () => 1887, () => {}, C.dayOf, C.whyNot, C.WHEN);
    const own = on.filter((e) => e.k === "holiday"), blks = own.map((e) => e.blk);
    expect([d, on.length - own.length, new Set(blks).size, blks.includes(2), blks.some((b) => b < 2)]).toEqual([d, 1, own.length, true, true]);
    for (const e of own) expect(!!(e.n && e.txt && e.c >= 0)).toBe(true);
    for (const e of own.filter((x) => x.rep)) { helped.push([d, e.n, e.blk]); expect(read("data", "tuning.js")).toMatch(`${e.rep}:.25`); }
  }
  expect(helped).toEqual([[17, "Food pantry", 0], [23, "Toy drive", 0]]);
});

test("Turner Hall is closed on Tuesdays and every other Monday, and open on Sundays", () => {
  for (let wk = 0; wk < 8; wk++) {
    const shut = (d) => calendar(wk * 7 + d).closed("turner");
    expect([0, 1, 2, 3, 4, 5, 6].map(shut)).toEqual([wk % 2 ? "Closed for cleaning." : "", "Closed on Tuesday.", "", "", "", "", ""]);
  }
  expect(calendar(0).placeHours("turner")).toMatch(/^Wed–Mon /);
  expect(calendar(0).placeHours("store")).toMatch(/^Mon–Sat /);
});

const ladder = () => new Function(`${fs.readFileSync(path.join(JS, "data", "ladder.js"), "utf8")}; return LADDER;`)();

test("every promotion pays more, asks more of you, and gives you a new game or a shorter one", () => {
  const KINDS = ["boards", "crew", "ships", "irons", "pieces", "count", "customers", "waves"], kind = (g) => KINDS.find((k) => g[k]);
  const rounds = (g) => g[kind(g)].length || g[kind(g)];
  for (const [k, steps] of Object.entries(ladder())) {
    expect([k, steps.length]).toEqual([k, k === "smithy" ? 2 : 3]);
    steps.slice(1).forEach((s, i) => {
      const was = steps[i];
      expect([s.title, s.pay[1] > was.pay[1], kind(s.game) !== kind(was.game) || rounds(s.game) < rounds(was.game), s.after > (was.after || 0), s.skill.length]).toEqual([s.title, true, true, true, 2]);
    });
  }
});

test("a gang boss's crew is judged as a whole: the men even each other out, and the further you miss the less you get", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "hiring.js"), "utf8");
  const score = new Function(`${src.slice(src.indexOf("const CREW_DROP"), src.indexOf("/* A face made up"))} return crewScore;`)();
  const M = new Function(`${fs.readFileSync(path.join(JS, "data", "dock-men.js"), "utf8")}; return DOCK_MEN;`)();
  const [least, most] = ladder().dock[1].game.crew, { lumber } = M.jobs;
  const strong = { strength: 5, balance: 1 }, steady = { strength: 1, balance: 5 };
  expect(score(lumber, 4, [strong, steady, strong, steady])).toBe(1);
  expect(score(lumber, 4, [strong, strong, strong, strong])).toBeLessThan(1);
  for (const J of Object.values(M.jobs)) {
    const men = (n, v) => Array(n).fill(Object.fromEntries(Object.keys(M.stats).map((t) => [t, v])));
    for (let n = least; n <= most; n++) {
      expect([score(J, n, men(n, 5)), score(J, n, [])]).toEqual([1, 0]);
      const falling = [n, n - 1, n - 2, 0].map((k) => score(J, n, men(k, J.enough)));
      expect(falling).toEqual([...falling].sort((a, b) => b - a));
      expect(falling[1]).toBeLessThan(1);
      const pts = (short) => score(J, n, [...men(n - 1, J.enough), Object.fromEntries(Object.keys(M.stats).map((t) => [t, J.enough - short]))]);
      expect(pts(1)).toBeGreaterThan(0.75);
      expect(pts(1) - pts(2)).toBeGreaterThan(1 - pts(1));
    }
    Object.entries(J.takes).forEach(([t, how]) => expect([!!M.stats[t], !!how.good, !!how.bad, !!J.pic]).toEqual([true, true, true, true]));
  }
  expect(M.names.length).toBeGreaterThanOrEqual(4 * most);
});

test("the superintendent's ships can always be brought in, and losing one costs little", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "berths.js"), "utf8"), G = ladder().dock[2].game;
  const { shipLine, clearable } = new Function("rnd", "shuffle", `${src.slice(src.indexOf("const shipGap"), src.indexOf("/* One hull"))} return { shipLine, clearable };`)(Math.random, SHUFFLE());
  const missScore = new Function(`${fs.readFileSync(path.join(JS, "minigames", "shell.js"), "utf8").match(/const missScore=.*/)[0]} return missScore;`)();
  const pay = [0, 1, 2, 3, G.lost, 12].map((n) => missScore(n, G.lost));
  expect([pay[0], pay[4], pay[5]]).toEqual([1, 0, 0]);
  expect(pay[1]).toBeGreaterThan(0.85);
  expect(pay[1] - pay[2]).toBeGreaterThan(pay[0] - pay[1]);
  expect(clearable([2, 2, 2, 2, 1, 1, 0, 0], G)).toBe(false);
  for (let k = 0; k < 200; k++) {
    const line = shipLine(G);
    expect(G.ships.map((_, size) => line.filter((s) => s === size).length)).toEqual(G.ships);
    expect(clearable(line, G)).toBe(true);
  }
});

test("every iron in the fire can be pulled out white hot, one at a time", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "irons.js"), "utf8"), G = ladder().smithy[0].game;
  const fireLine = new Function("rnd", `${src.slice(src.indexOf("const FIRE_SPOTS"), src.indexOf("function mgIrons"))} return fireLine;`)(Math.random);
  for (let k = 0; k < 200; k++) {
    const line = fireLine(G), ends = {};
    expect(line.length).toBe(G.irons);
    line.forEach((m, i) => {
      expect(m.start >= 0 && m.white - m.start >= G.heat[0] - 1e-9 && m.start >= (ends[m.spot] || 0) - 1e-9).toBe(true);
      expect(m.burn - m.white).toBeGreaterThan(0.65);
      ends[m.spot] = m.burn;
    });
    // 0.45 seconds to answer each one, and as long again between taps in a pair
    let tapped = -1;
    expect(line.every((m) => (tapped = Math.max(m.white, tapped) + 0.45) <= m.burn)).toBe(true);
    expect(line.filter((m, i) => i && m.white - line[i - 1].white < G.gap[1] - 1e-9).length).toBe(G.pairs);
  }
});

test("every piece on the anvil can be hammered to shape in time", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "shape.js"), "utf8"), G = ladder().smithy[1].game;
  const { anvilWork, SHAPES } = new Function("rnd", "shuffle", `${src.slice(src.indexOf("const SHAPES"), src.indexOf("const BUMP"))} return { anvilWork, SHAPES };`)(Math.random, SHUFFLE());
  for (const { spots } of Object.values(SHAPES)) {
    expect(spots.length).toBeGreaterThanOrEqual(Math.max(...G.pieces));
    // far enough apart for a thumb
    spots.forEach((a, i) => spots.slice(i + 1).forEach((b) => expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeGreaterThan(50)));
  }
  for (let k = 0; k < 200; k++) {
    const work = anvilWork(G, G.big);
    expect(work.map((p) => p.bumps.length)).toEqual(G.pieces);
    work.forEach((p, i) => {
      expect(i === 0 || p.shape !== work[i - 1].shape).toBe(true);
      expect(p.bumps.every((b) => b.blows >= 1 && b.blows <= G.big)).toBe(true);
      // half a second to look, then .35 to reach each bump and .2 for each blow more
      expect(p.bumps.reduce((t, b) => t + 0.35 + 0.2 * (b.blows - 1), 0.5)).toBeLessThan(p.time);
    });
  }
});

test("the first-class operator sends a grain price and a stock price, all of it in Morse", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "telegraph.js"), "utf8");
  const { MC, dayPrices } = new Function("rnd", `${src.slice(src.indexOf("const MC"), src.indexOf("function mgMorse"))} return { MC, dayPrices };`)(Math.random);
  expect(ladder().telegraph[1].game.send).toBe("prices");
  expect(new Set(Object.values(MC)).size).toBe(36);
  for (let k = 0; k < 200; k++) {
    const day = dayPrices();
    expect(day.length).toBe(ladder().telegraph[1].game.count);
    day.forEach((p) => expect(p).toMatch(/^[A-Z]+ \d\d$/));
    expect([...day.join("").replace(/ /g, "")].every((c) => MC[c])).toBe(true);
  }
});

test("there is a word for every number a job's game can report", () => {
  const words = new Function(`${fs.readFileSync(path.join(JS, "minigames", "shell.js"), "utf8").match(/const COUNT=.*/)[0]} return COUNT;`)();
  const most = Object.values(ladder()).flat().map((s) => [s.game.ships?.reduce((a, b) => a + b), s.game.irons, s.game.pieces?.reduce((a, b) => a + b), ...(s.game.crew || [])]).flat().filter(Boolean);
  expect(words.length).toBeGreaterThan(Math.max(...most));
});

test("the boss offers a step up for good work, the skill and no missed shift, and leaving starts you over", () => {
  const src = fs.readFileSync(path.join(JS, "systems", "jobs.js"), "utf8"), pick = (re) => src.match(re)[0];
  const S = { good: { dock: 12 }, perfect: { dock: 4 }, miss: {}, word: {} }; let might = 3;
  const G = new Function("S", "sk", "LADDER", `${pick(/const rung=[\s\S]*?function setRung.*/)}\n${pick(/const readyFor=.*/)} return {readyFor,setRung,jobTitle};`)(S, () => might, ladder());
  expect(G.readyFor("dock")).toBe(false);
  might = 4; expect(G.readyFor("dock")).toBe(true);
  S.miss.dock = 1; expect(G.readyFor("dock")).toBe(false);
  S.miss = {}; G.setRung("dock", 1);
  expect([G.jobTitle("dock"), G.readyFor("dock"), S.perfect.dock]).toEqual(["Gang boss", false, undefined]);
  expect(src).toMatch("if(rung(k))setRung(k,0)");
});

test("a job's wage is written once, and only a full score counts toward a mindless shift", () => {
  const src = fs.readFileSync(path.join(JS, "systems", "jobs.js"), "utf8"), jobs = Object.keys(calendar(0).SHIFTS).sort();
  expect(Object.keys(ladder()).sort()).toEqual(jobs);
  const calls = files(path.join(JS, "minigames")).flatMap((f) => [...code(f).matchAll(/payout\('(\w+)',([^)]*)\)/g)].map((m) => [m[1], m[2]]));
  expect([...new Set(calls.map(([j]) => j))].sort()).toEqual(jobs);
  expect(calls.every(([, q]) => q === "q")).toBe(true);
  expect(src).toMatch("if(q>=1)(S.perfect");
});

test("the gambling habit is kept in one place, and three walks past in a row break it", () => {
  const elsewhere = files(JS).filter((f) => !f.endsWith("gambling.js") && /S\.gamN\+\+|S\.hook\.gam\s*=[^=]/.test(code(f)));
  expect(elsewhere).toEqual([]);
  const src = fs.readFileSync(path.join(JS, "minigames", "gambling.js"), "utf8");
  const S = { hook: { gam: true }, gamN: 12, money: 9, day: 0, tradeDays: [] }; let pass, screen;
  const call = new Function("S", "choose", "skillCheck", "follow", "reveal", "gain", "spend", "TUNING", "closeOv", `${src}; return tablesCall;`)(
    S, (h, t, o) => { screen = [h, o]; }, () => ({ pass }), (c, r) => (c.pass ? r.pass() : r.fail()), (el, ok, x, next) => next(),
    () => {}, () => {}, { gambling: { breakAfter: 3 } }, () => {});
  const evening = (ok) => { pass = ok; call(); screen[1][0].f(); return [screen[0], S.hook.gam]; };
  expect([true, true, false, true, true].map((ok) => evening(ok)[1])).toEqual([true, true, true, true, true]);
  expect(evening(true)).toEqual(["You’ve broken the habit", false]);
});

test("a board keeps what lands on the pile, and one that lands exactly keeps it all, however thin", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "lumber.js"), "utf8"), { close } = ladder().dock[0].game;
  const landing = new Function(`${src}; return landing;`)();
  expect(landing(-30, 150, close)).toEqual({ left: 120, cut: 30 });
  expect(landing(close, 150, close)).toEqual({ left: 150, cut: 0 });
  expect(landing(close, 1, close)).toEqual({ left: 1, cut: 0 });
  expect(landing(150, 150, close).left).toBe(0);
});

test("gambling is only ever a habit for someone who's trading heavily at the same time", () => {
  const src = fs.readFileSync(path.join(JS, "minigames", "gambling.js"), "utf8");
  const { gambling } = new Function(`${fs.readFileSync(path.join(JS, "data", "tuning.js"), "utf8")}; return TUNING;`)();
  const life = (trades, nights = 60) => {
    const S = { hook: { gam: false }, gamN: 0, day: 0, tradeDays: [] };
    const night = new Function("S", "TUNING", "rnd", "gain", "choose", `${src}; return () => { madeBet(); nightOver(() => {}); };`)(S, { gambling }, () => 0, () => {}, () => {});
    for (; S.day < nights && !S.hook.gam; S.day++) { if (trades(S.day)) S.tradeDays.push(S.day); night(); }
    return S.hook.gam ? S.day - 1 : "never";
  };
  expect(life(() => false)).toBe("never");
  expect(life((d) => d % 7 < gambling.tradeDays - 1)).toBe("never");
  expect(life((d) => d >= 35 && d % 7 < gambling.tradeDays)).toBe(37);   // nights before he traded don't count
});

test("the laudanum habit is kept in one place, and days in bed in a row break it", () => {
  const elsewhere = files(JS).filter((f) => !f.endsWith("laudanum.js") && /S\.laudN\+\+|S\.hook\.laud\s*=[^=]/.test(code(f)));
  expect(elsewhere).toEqual([]);
  const S = { hook: { laud: true }, laudN: 4, day: 0 };
  const night = new Function("S", "TUNING", "attempt", "ITEMS", `${fs.readFileSync(path.join(JS, "systems", "laudanum.js"), "utf8")}; return laudanumNight;`)(
    S, { injury: { sweatDays: 2 } }, () => {}, {});
  const day = (inBed) => { if (inBed) S.sweatDay = S.day; night(); S.day++; return S.hook.laud; };
  expect([true, false, true, true].map(day)).toEqual([true, true, true, false]);
});

test("she's only ever asked at a dinner with her family, set for a later day", () => {
  const asks = files(JS).filter((f) => /(?<!function )\b(?:decide|settleAnswer)\(/.test(code(f))).map((f) => path.basename(f));
  expect(asks).toEqual(["family-dinner.js"]);
  expect(fs.readFileSync(path.join(JS, "systems", "calendar.js"), "utf8")).toMatch("if(o.later&&day===S.day)continue;");
});

test("every woman has her own words for being asked, for dinner, and for each reason to say no", () => {
  const js = (...f) => fs.readFileSync(path.join(JS, ...f), "utf8");
  const { TRAITS, DINNERS, WAYS, FAMILY_VIEWS, HOME_LABELS } = new Function(`const fmt=()=>'',outSlots=()=>[];${js("data", "family-views.js")}${js("data", "women-traits.js")}${js("data", "women.js").match(/const WAYS=\{[\s\S]*?\n\};/)[0]}${js("courting", "family-dinner.js")}; return {TRAITS,DINNERS,WAYS,FAMILY_VIEWS,HOME_LABELS};`)();
  expect(Object.keys(DINNERS).sort()).toEqual(Object.keys(TRAITS).sort());
  for (const id in TRAITS) {
    const T = TRAITS[id], D = DINNERS[id], P = T.P;
    const givesUp = !T.wantsOut && (T.dream ?? P.wealth + 2 * T.standing) > 0;
    const own = [...String(T.mind || "").matchAll(/\?([\d.]+)/g)].some((m) => +m[1] > T.yes);
    const reasons = ["heart", ...(givesUp ? ["life"] : []), ...(own ? ["own"] : []), "trust"].sort();
    expect([id, Object.keys(D.wait).sort()]).toEqual([id, reasons]);
    expect([id, Object.keys(D.no).sort()]).toEqual([id, reasons]);
    const family = (WAYS[id] || {}).noFamily ? [] : ["work", ...(HOME_LABELS.some((l) => FAMILY_VIEWS[id][l][0] < 0) ? ["home"] : []), "name", "cold"].sort();
    expect([id, Object.keys(D.family || {}).sort()]).toEqual([id, family]);
    for (const k of ["glad", "far", "sit", "again", "quiet"]) expect(D[k]).toBeTruthy();
  }
});

test("a night Starving hurts twice as much as a night Hungry", () => {
  const js = (...f) => fs.readFileSync(path.join(JS, ...f), "utf8");
  const S = { day: 0, health: 100, clean: 100, hook: {}, unfed: 0 };
  const night = new Function("S", "sk", `${js("data", "tuning.js")};${js("systems", "health.js")}; return nightlyHealth;`)(S, () => 5);
  const lost = [1, 2, 3, 4].map((n) => { S.health = 100; S.unfed = n; night(true, false); return 100 - S.health; });
  expect(lost).toEqual([12, 12, 24, 24]); // the bar reads Starving after two nights
});

test("a place never lights up for a job opening you haven't heard of", () => {
  const src = fs.readFileSync(path.join(JS, "systems", "jobs.js"), "utf8");
  const S = { day: 3, open: { dock: 5 } };
  const { learnHiring, knowsHiring } = new Function("S", `${src.match(/const learnHiring=.*\nconst knowsHiring=.*/)[0]} return {learnHiring,knowsHiring};`)(S);
  expect(knowsHiring("dock")).toBe(false);
  learnHiring("dock");
  expect(knowsHiring("dock")).toBe(true);
  S.day = 9; S.open.dock = 12; // a new opening is news again
  expect(knowsHiring("dock")).toBe(false);
  expect(fs.readFileSync(path.join(JS, "ui", "render.js"), "utf8")).toMatch("a.check.pass&&a.known");
});

test("nothing stays in Current events for ever", () => {
  const src = fs.readFileSync(path.join(JS, "ui", "notebook.js"), "utf8");
  expect(src).toMatch("filter(h=>stillNews(h.day))");
  expect(src).toMatch("Number.isInteger(S.paper)&&stillNews(S.paper)");
});

test("an extra shift makes up for a missed one, before or after, but not once you're out", () => {
  const src = read("systems", "jobs.js").match(/const isExtra=[\s\S]*?(?=\/\* A new step)/)[0];
  const at = (day, more) => { const S = { day, worked: {}, miss: {}, word: {}, ...more }, C = calendar(day); return [S, new Function("S", "expected", `${src} return {isExtra,creditExtra,coveredByExtra};`)(S, C.expected)]; };
  expect([1, 4, 6].map((d) => at(d)[1].isExtra("bartend"))).toEqual([true, true, true].map((_, i) => i !== 1 || HOLIDAYS.includes(4)));
  expect([11, 13].map((d) => at(d)[1].isExtra("bartend"))).toEqual([false, true]);
  expect([at(1)[1].isExtra("telegraph"), at(1, { worked: { telegraph: 1 } })[1].isExtra("telegraph")]).toEqual([false, true]);
  let [S, G] = at(8); G.creditExtra("bartend", 1);
  expect([G.coveredByExtra("bartend"), G.coveredByExtra("bartend"), S.kept]).toEqual([true, false, 1]);
  [S, G] = at(13, { miss: { bartend: 1 }, word: { bartend: "warned" } }); G.creditExtra("bartend", 1);
  expect([S.miss.bartend, S.word.bartend, S.extra]).toEqual([0, undefined, undefined]);
  [S, G] = at(13, { miss: { bartend: 2 }, word: { bartend: "fired" } }); G.creditExtra("bartend", 1);
  expect([S.miss.bartend, S.word.bartend]).toEqual([2, "fired"]);
});

test("a new life starts with random money, rarer the more it is, and a trait in any skill but Odds", () => {
  const TUNING = new Function(`${read("data", "tuning.js")}; return TUNING;`)();
  const G = new Function("TUNING", "S", `${read("data", "new-life.js")}\n${read("systems", "skills.js")}; return {NEW_LIFE,startMoney,newSkills,SK};`)(TUNING, {});
  const M = G.NEW_LIFE.money;
  expect(M.reduce((t, [, c]) => t + c, 0)).toBe(100);
  for (let i = 1; i < M.length; i++) expect([M[i][0] > M[i - 1][0], M[i][1] < M[i - 1][1]]).toEqual([true, true]);
  const got = {};
  for (let i = 0; i < 100; i++) { const m = G.startMoney((i + 0.5) / 100); got[m] = (got[m] || 0) + 1; }
  expect(got).toEqual(Object.fromEntries(M));
  expect(M.filter(([, , how]) => !how.length || how.some((t) => !t)).length).toBe(0);
  const raised = new Set(), K = TUNING.skills;
  for (let i = 0; i < 3000; i++) { const s = G.newSkills(); for (const k in s) if (k !== "odd" && s[k] > K.startMax) raised.add(k); expect(s.odd <= K.oddsMax).toBe(true); }
  expect([...raised].sort()).toEqual(Object.keys(G.SK).filter((k) => k !== "odd").sort());
});

test("each promotion forgives one more missed shift a season", () => {
  for (const [k, steps] of Object.entries(ladder())) expect([k, steps.map((s) => s.misses || 1)]).toEqual([k, [1, 2, 3].slice(0, steps.length)]);
  expect(fs.readFileSync(path.join(JS, "systems", "time.js"), "utf8")).toMatch("S.miss[k]>missesAllowed(k)?'fired'");
});

test("a dangerous job gets safer with every promotion", () => {
  const tags = new Function(`${fs.readFileSync(path.join(JS, "systems", "activity-tags.js"), "utf8")}; return isDangerous;`)();
  for (const [k, steps] of Object.entries(ladder()).filter(([k]) => tags(k))) {
    const d = steps.map((s) => s.danger ?? 1);
    expect([k, d.slice(1).every((x, i) => x < d[i])]).toEqual([k, true]);
  }
});

test("a promotion can change the hours and days you work, never to fewer", () => {
  const parts = (k, n, from) => {
    const C = calendar(from, 0, { rung: { [k]: n } });
    return [0, 1, 2, 3, 4, 5, 6].filter((i) => C.expected(k, from + i)).reduce((t, i) => t + C.shiftOf(k, from + i).long, 0);
  };
  const three = (k, from) => [0, 1, 2].map((n) => parts(k, n, from));
  // summer, with Independence Day off on Wednesday; winter, with Christmas off on Wednesday
  for (const k of Object.keys(ladder())) for (const from of [7, 21]) expect([k, three(k, from)]).toEqual([k, three(k, from).sort((a, b) => a - b)]);
  expect(three("dock", 21)).toEqual([0, 10, 10]);
  expect(three("smithy", 7)).toEqual([10, 10, 10]);
  expect(three("telegraph", 7)).toEqual([5, 10, 10]);
  expect(three("clerk", 7)).toEqual([5, 10, 11]);
  expect(three("bartend", 7)).toEqual([2, 3, 10]);
});

test("a saloon manager has Thursday evenings and Sunday afternoons off", () => {
  const C = calendar(7, 0, { rung: { bartend: 2 } }), on = (d, b) => C.onShift("bartend", 7 + d, b);
  for (const d of [0, 1, 4, 5]) expect([d, on(d, 1), on(d, 2)]).toEqual([d, true, true]);
  expect([on(3, 1), on(3, 2)]).toEqual([true, false]);
  expect([on(6, 1), on(6, 2)]).toEqual([false, true]);
  expect([C.shiftOf("bartend", 10).pay, C.shiftOf("bartend", 13).pay, C.shiftOf("bartend", 7).pay]).toEqual([0.5, 0.5, undefined]);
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
      if (!/tags:\[[^\]]*'(lasting|passing)'\],$/.test(src.slice(0, m.index))) missing.push(`${path.basename(f)}: ${src.slice(m.index, m.index + 50)}`);
  }
  // Paying for a choice is lasting too.
  for (const f of files(path.join(JS, "women")).concat(files(path.join(JS, "courting"))))
    for (const m of code(f).matchAll(/needs:\{(?:money|savings):[^}]*\}(?!\)),?(.{0,170})/g)) if (!m[1].includes("'lasting'")) missing.push(`${path.basename(f)}: ${m[0]}`);
  expect(missing).toEqual([]);
});

test("the old scoring is gone: no points, kinds or categories written on a choice, gift or woman", () => {
  const found = [];
  for (const f of files(JS).filter((x) => !x.endsWith("words.js"))) {
    for (const m of code(f).match(/[,{]e:|[,{ ]f:-?\d|\bland\(|tags:\[[^\]]*'(?!lasting'|passing'|asks')\w+'|\bPREF\b|\boldS\w+|[,{]gift:\{/g) || []) found.push(`${path.basename(f)}: ${m}`);
  }
  expect(found).toEqual([]); // what a line is worth goes in FEELINGS, everything else in OUTCOMES
});

test("every line she reacts to has an id", () => {
  // Without one she feels nothing: only for asking, leaving, and answers meant for her family.
  const missing = [];
  for (const f of files(path.join(JS, "women")).concat(files(path.join(JS, "courting"))))
    for (const m of code(f).match(/\{(?:t|line):[^{}]*?\bchk:\[[^{}]*/g) || []) if (!/\bfam:|\bline:/.test(m)) missing.push(`${path.basename(f)}: ${m.slice(0, 60)}`);
  expect(missing).toEqual([]);
});

test("shared code never names one woman", () => {
  const names = "greta|nora|clara|eleanor|vivienne|hannah|maggie|lillian|addie|jo|isabel";
  const named = new RegExp(`['"](?:${names})['"]|\\.women\\.(?:${names})\\b|\\b(?:greta|nora|clara|eleanor|viv|hannah|maggie|lillian|addie|jo|isabel)(?:Meet|Repeat|Out|Call|Date|Gate)\\b`, "g");
  const found = [];
  for (const f of files(JS)) {
    const rel = path.relative(JS, f).split(path.sep).join("/");
    if (rel.startsWith("women/") || rel.startsWith("data/")) continue; // her own scenes, and data rows
    for (const m of code(f).match(named) || []) found.push(`${rel}: ${m}`);
  }
  expect(found).toEqual([]); // use a row in WAYS or SCENES, or a tag: see AGENTS.md
});

test("rules never read a choice's wording or code", () => {
  const found = files(path.join(JS, "courting")).concat(files(path.join(JS, "systems")))
    .filter((f) => /\.toString\(\)|\/laugh/.test(code(f))).map((f) => path.basename(f));
  expect(found).toEqual([]);
});

/* The feelings data, loaded for real. */
const read = (...f) => fs.readFileSync(path.join(JS, ...f), "utf8");
const women = fs.readdirSync(path.join(JS, "data", "feelings"));
const DATA = new Function(`${read("data", "outcomes.js")}${read("data", "gifts.js")}${read("data", "feelings.js")}
  ${women.map((f) => read("data", "feelings", f)).join("\n")}; return {OUTCOMES, GIFTS, FEELINGS, FEELING_SIZES};`)();
const linesIn = (src) => [...src.matchAll(/\bline:'(\w+)'/g)].map((m) => m[1]);
const block = (src, id) => (src.match(new RegExp(`\\n ${id}:[\\s\\S]*?(?=\\n \\w+:|\\n\\};)`)) || [""])[0];
// Outings she has her own scenes for; the rest use the shared one in outings.js.
const natives = (id) => ((read("courting", "outings.js").match(/const NATIVE=\{.*/) + read("women", "registry.js").match(/Object\.assign\(NATIVE,.*/)).match(new RegExp(`\\b${id}:(\\[[^\\]]*\\]|Object\\.keys\\(VENUES\\))`)) || [])[1] || "";
const allVenues = [...read("courting", "outings.js").match(/const VENUES=\{[\s\S]*?\};/)[0].matchAll(/^(?:const VENUES=\{| )(\w+):\{place/gm)].map((m) => m[1]);
const ownVenues = (id) => natives(id).startsWith("Object") ? allVenues : [...natives(id).matchAll(/'(\w+)'/g)].map((m) => m[1]);
const linesFor = (id) => [...(ownVenues(id).length < allVenues.length ? [read("courting", "outings.js")] : []), read("courting", "own-moments.js"), block(read("women", "registry.js").split("Object.assign(PROP")[1], id), read("women", `${id}.js`), read("courting", "shared-stages.js"), read("courting", "circumstances.js"),
  read("courting", "scene-engine.js"), read("courting", "gifts.js"), block(read("women", "jokes.js"), id), block(read("women", "memory.js"), id),
  block(read("courting", "proposals.js"), id)].flatMap(linesIn);

test("every woman has a table of feelings", () => {
  const all = [...read("data", "women.js").match(/ALLW=\[([^\]]*)/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1]);
  expect(Object.keys(DATA.FEELINGS).sort()).toEqual(all.sort());
});

describe.each(Object.keys(DATA.FEELINGS))("how %s feels", (id) => {
  const F = DATA.FEELINGS[id], gifts = Object.keys(DATA.GIFTS).filter((g) => !DATA.GIFTS[g].nogift);

  test("she has a feeling about every line she can hear, and none left over", () => {
    expect([...new Set(linesFor(id))].sort()).toEqual(Object.keys(F.lines).sort());
  });
  test("answers only use the allowed sizes, and each has a reason", () => {
    const wrong = Object.entries(F.lines).filter(([, [c, h, f, why]]) =>
      [c, h, f].some((v) => v && !DATA.FEELING_SIZES.includes(Math.abs(v))) || !why);
    expect(wrong).toEqual([]);
  });
  test("she loves one gift, hates four and likes the rest", () => {
    expect(F.gifts.hated).toHaveLength(4);
    expect(typeof F.gifts.loved).toBe("string");
    expect([F.gifts.loved, ...F.gifts.liked, ...F.gifts.hated].sort()).toEqual([...gifts].sort());
  });
  test("she can say why she loves or hates what she does, and has her own thanks for every gift", () => {
    const asked = [...read("courting", "gifts.js").split("const POINTS=")[1].split("\n];")[0].matchAll(/asks:\{[^}]*\}/g)].flatMap(([m]) => [...m.matchAll(/(\w+):'“/g)].map((x) => x[1]));
    expect(asked.sort()).toEqual([...gifts].sort()); // one question for each, in one subject
    expect([F.gifts.loved, ...F.gifts.hated].filter((g) => !(F.answers[g] || []).length)).toEqual([]);
    expect(gifts.filter((g) => !F.thanks[g] || !DATA.GIFTS[g].likes)).toEqual([]);
    expect(F.thanks.again).toBeTruthy();
  });
  test("she has her own words for every moment: heart, turned away, and outings without her own scenes", () => {
    const src = read("women", `${id}.js`), views = (src.match(new RegExp(`VIEWS\\.${id}=\\{[\\s\\S]*?\\n\\};`)) || [""])[0];
    expect(src).toMatch(`HEARTS.${id}={`);
    expect(src).toMatch(`SENT_AWAY.${id}={`);
    expect([...views.matchAll(/^ (\w+):["{]/gm)].map((m) => m[1]).sort()).toEqual(allVenues.filter((v) => !ownVenues(id).includes(v)).sort());
  });
});

/* One choice in every moment gets to know her; the rest carry the talk along. Moments where she
   brings up something you already learned (women/memory.js) have nothing new to ask. */
describe("getting to know her", () => {
  // A subject's branches (a:{txt:...) belong to the subject: it asks once, at the top.
  // {no:[...],txt:...} is a version of a line, not a moment of its own.
  const moments = (src) => src.split(/(?=(?<!\w:\{(?:about:\[[^\]]*\],)?)(?<!\{no:\[[^\]]*\],)\btxt:)/).slice(1).filter((m) => m.includes("opts:[")).map((m) => [m.slice(0, 60), (m.match(/tags:\['asks'\]/g) || []).length, (m.match(/\bnote:\[/g) || []).length]);
  test.each(Object.keys(DATA.FEELINGS))("every topic %s brings up has exactly one", (id) => {
    const topics = read("women", `${id}.js`).match(/_TOPICS=\[[\s\S]*?\n\];/)[0];
    expect(topics).not.toMatch(/learn:\[/);
    const all = [...moments(topics), ...moments(block(read("women", "jokes.js"), id))];
    expect(all.length).toBeGreaterThan(5);
    expect(all.filter(([, asks, notes]) => asks !== 1 || notes !== 1)).toEqual([]);
  });
  test("Nora's moments out have one each", () => {
    expect(moments(read("women", "nora.js").match(/THERE\.nora=\{[\s\S]*?\n\};/)[0]).filter(([, asks]) => asks !== 1)).toEqual([]);
  });
});

/* A subject is a tree: what you say picks the branch, branches split again, and all of them come back around. */
const LECTURES = new Function(`const S={day:0};${read("data", "lectures.js")}; return {LECTURES,on:(day)=>{S.day=day;return lectureOn()}};`)();
test("the main menu shows the latest live release, by the name and date in the changelog", () => {
  const RELEASE = new Function(`${read("data", "release.js")} return RELEASE;`)();
  const [, name, date] = fs.readFileSync(path.join(JS, "..", "..", "CHANGELOG.md"), "utf8").match(/^## King of the Court: (.+) \((\d{4}-\d\d-\d\d), live\)$/m);
  expect(RELEASE).toEqual({ name, date });
  expect(read("ui", "title.js")).toMatch(/RELEASE\.name[^`]*releaseDate\(\)/);
});

describe("public lectures", () => {
  const week = (n) => LECTURES.on(n * 7 + 3), all = Object.keys(LECTURES.LECTURES);
  test("the subject is the same all week, changes every week, and they all come round", () => {
    for (let n = 0; n < 30; n++) {
      expect([0, 1, 2, 3, 4, 5, 6].map((d) => LECTURES.on(n * 7 + d))).toEqual(Array(7).fill(week(n)));
      expect(week(n)).not.toBe(week(n + 1));
    }
    expect(new Set(all.map((_, n) => week(n))).size).toBe(all.length);
  });
  test("what happens at one is about that subject, or about the one she chose", () => {
    const lists = [], notes = new Set(), run = (first, on) => {
      lists.length = 0;
      const atThePlace = new Function("S", "TUNING", "VENUES", "hasNote", "pickTopic", "THERE0", `${read("courting", "own-moments.js")}; THERE.her=THERE0; return atThePlace;`)(
        { women: { her: {} } }, { talk: { share: 1 } }, { lecture: { on: () => on } }, (w, k) => notes.has(k), (id, list) => { lists.push(list.map((m) => m.n)); return list[0]; },
        { lecture: [{ n: "any" }, { n: "a", on: "a" }, { n: "b", on: "b" }, { n: "aLate", on: "a", late: 1 }, { n: "own", on: "own", late: 1 }] });
      const [begin, later] = atThePlace("her", "lecture", first);
      return [begin().n, later() && lists];
    };
    expect(run(null, "a")).toEqual(["any", [["any", "a"], ["any", "a", "aLate"]]]);
    expect(run(null, "b")).toEqual(["any", [["any", "b"], ["any", "b"]]]);
    expect(run({ n: "first", learn: ["f"] }, "b")).toEqual(["first", [["any", "b"]]]);
    expect(run({ n: "first", on: "own", learn: ["f"] }, "b")).toEqual(["first", [["any", "own"]]]);
  });
});
/* What each place is like, and whether something fits it: the game's own tables and its own check. */
const PLACES = new Function(`const S={blk:0};${read("courting", "outings.js").match(/const SETTING=[\s\S]*?const wordsAt=.*/)[0]} return {SETTING,USUAL,placeIs,fitsAt,wordsAt,blk:(b)=>{S.blk=b}};`)();
const PLACE_WORDS = [...new Set(["here", "away", "home", "out", "morning", "afternoon", "evening", ...Object.entries(PLACES.SETTING).flatMap(([v, is]) => [v, ...is]), ...Object.values(PLACES.USUAL).flat()])];
/* Every place and part of the day a line could come up, and whether it fits there. */
const wherever = (places, f) => places.flatMap((at) => [0, 1, 2].map((b) => { PLACES.blk(b); return [at || "her usual place", ["morning", "afternoon", "evening"][b], f(at)]; }));
/* Everywhere else you can come across her: holidays, and a second place she goes. */
const elsewhere = (id) => [...new Set([...read("systems", "calendar.js").match(new RegExp(`^ ${id}:\\[\\{at:.*`, "m"))[0].matchAll(/\bat:'(\w+)'/g)].map((m) => m[1]).slice(1))];
const MEMORIES = new Function(`${read("women", "memory.js").match(/const MEM=[\s\S]*?\n\};/)[0]} return MEMORY;`)();
test("every place you can talk to a woman says what it's like: indoors or outdoors, seated or standing, and the rest", () => {
  const goingOut = ["call", "dinner", "door", "street"], pairs = [["indoors", "outdoors"], ["seated", "standing"]];
  expect(Object.keys(PLACES.SETTING).sort()).toEqual([...new Set([...allVenues, ...Object.keys(DATA.FEELINGS).flatMap(elsewhere), ...goingOut])].sort());
  expect(Object.keys(PLACES.USUAL).sort()).toEqual(Object.keys(DATA.FEELINGS).sort());
  for (const [v, is] of [...Object.entries(PLACES.SETTING), ...Object.entries(PLACES.USUAL)]) {
    expect([v, pairs.map((two) => is.filter((x) => two.includes(x)).length)]).toEqual([v, [1, 1]]);
    expect([v, is.filter((x) => ![...pairs.flat(), "watching", "alone", "home", "coal", ...Object.keys(PLACES.SETTING)].includes(x))]).toEqual([v, []]);
  }
});
test("there is one rule for what fits where, and everything she says goes through it", () => {
  const files = ["women", "courting"].flatMap((d) => fs.readdirSync(path.join(JS, d)).map((f) => [f, read(d, f)]));
  expect(files.filter(([, src]) => /\bout:(?:1|"|')|\bhere:1/.test(src)).map(([f]) => f)).toEqual([]); // the old way of saying it
  expect(files.flatMap(([f, src]) => [...src.matchAll(/(?<!\bD)\.no\b/g)].map(() => f)).filter((f) => f !== "outings.js" && f !== "own-moments.js")).toEqual([]);
  const engine = read("courting", "scene-engine.js");
  expect(engine).toMatch(/wordsAt\(st\.txt,/); expect(engine).toMatch(/r=wordsAt\(/); expect(engine).toMatch(/fitsAt\(o,/);
  for (const [f, says] of [["dates.js", /at:d\.kind==='out'\?d\.venue:d\.kind/], ["out-and-about.js", /\{at\}\)/], ["family-dinner.js", /at:'dinner'/]]) expect([f, says.test(read("courting", f))]).toEqual([f, true]);
});
describe.each(Object.keys(DATA.FEELINGS).filter((id) => read("women", `${id}.js`).includes(`THERE.${id}={`)))("longer talks: %s", (id) => {
  /* her own file, run by itself: only what it says, none of the game around it */
  const load = (season) => {
    const src = read("women", `${id}.js`), G = src.match(/const (\w_TOPICS)=\[/)[1], tables = Object.fromEntries(["FLOW", "HEARTS", "SENT_AWAY", "VIEWS", "NOT_YET", "AWAY", "THERE", "HOLIDAY_FAMILY", "PROP", "RES", "VOW", "MEMO", "ADAY", "SPOTS"].map((k) => [k, {}]));
    const topics = new Function(...Object.keys(tables), "season", `${src}; return ${G}.concat({${block(read("women", "jokes.js"), id).replace(/,\s*$/, "")}}.${id});`)(...Object.values(tables), () => season);
    return { topics, there: tables.THERE[id], flow: tables.FLOW[id], views: tables.VIEWS[id], hearts: tables.HEARTS[id], notYet: tables.NOT_YET[id] };
  };
  const { topics: every, there, flow, hearts, notYet } = load(0), topics = every.filter((t) => t.tree);
  const paths = (t, m, seen = []) => m.opts.flatMap((o) => o.to ? (seen.includes(o.to) ? ["loop"] : paths(t, t.tree[o.to], [...seen, o.to])) : [seen]);
  const awayFrom = [...allVenues, ...elsewhere(id)], anywhere = [undefined, ...awayFrom, "call", "dinner"];
  const marked = (x) => Array.isArray(x.no) && x.no.every((w) => PLACE_WORDS.includes(w)) && (typeof x.txt === "string" || (Array.isArray(x.txt) && x.txt.length > 1 && x.txt.every(marked)));
  const fitsSomewhereOnly = (rows) => rows.filter(([, , ok]) => !ok).map(([at, when]) => `${at}, ${when}`);
  test("every subject says where it doesn't fit, and there are enough of them everywhere", () => {
    const all = [...every, ...MEMORIES[id]];
    expect(all.filter((t) => !marked(t)).map((t) => t.txt)).toEqual([]);
    expect(fitsSomewhereOnly(wherever([undefined, ...awayFrom], (at) => all.filter((t) => PLACES.fitsAt(t, id, at)).length > 3))).toEqual([]);
    expect(all.filter((t) => !wherever([undefined, ...awayFrom], (at) => PLACES.fitsAt(t, id, at)).some(([, , ok]) => ok)).map((t) => t.txt)).toEqual([]); // none that never comes up
    expect(Object.values(flow.points).filter((p) => !marked(p))).toEqual([]);
  });
  test("whatever else she says or does in more than one place says where it doesn't fit, and something fits everywhere", () => {
    const F = DATA.FEELINGS[id], D = new Function(`${read("courting", "family-dinner.js").match(/const DINNERS=\{[\s\S]*?\n\};/)[0]} return DINNERS;`)()[id], { h, c, f, looking, answers } = hearts;
    const says = new Function("FLOW", `${read("courting", "gifts.js").match(/const POINTS=[\s\S]*?\n\];/)[0]} return POINTS;`)({}).flatMap((p) => p.says.flatMap((x) => [[`${x.line} warm`, x.warm], [`${x.line} cool`, x.cool]]));
    const of = (name, o) => Object.entries(o).map(([k, v]) => [`${name} ${k}`, v]);
    const lists = [
      [anywhere, 1, [...of("thanks for", F.thanks), ...of("answers about", F.answers), ...of("after", flow.links), ...says, ...of("likes you", { h: h.txt, c: c.txt, f: f.txt, looking: looking.txt, ...answers }), ...looking.opts.map((o) => [o.line, o.r]), ...of("not yet", notYet)]],
      [anywhere, 2, [["pauses", flow.pauses]]],
      [["door", "street"], 1, [...of("asking", { glad: D.glad, far: D.far }), ...of("asking, wait", D.wait)]],
    ];
    for (const [places, enough, all] of lists) for (const [name, list] of all) {
      expect([name, Array.isArray(list) && list.every(marked)]).toEqual([name, true]);
      expect([name, fitsSomewhereOnly(wherever(places, (at) => list.filter((x) => PLACES.fitsAt(x, id, at)).length >= enough))]).toEqual([name, []]);
      expect([name, new Set(list.map((x) => x.txt)).size]).toEqual([name, list.length]);
    }
  });
  test("every answer leads to a branch that exists, every branch can be reached, and none goes in circles", () => {
    expect(topics.length).toBeGreaterThan(12);
    for (const t of topics) {
      const all = [t, ...Object.values(t.tree)], to = new Set(all.flatMap((m) => m.opts.map((o) => o.to)).filter(Boolean));
      expect([t.txt, [...to].sort()]).toEqual([t.txt, Object.keys(t.tree).sort()]);
      expect(paths(t, t)).not.toContain("loop");
    }
  });
  test("what you say matters: every subject splits, and most split again before coming back around", () => {
    const splits = (m) => new Set(m.opts.map((o) => o.to)).size > 1;
    expect(every.filter((t) => !t.tree || !splits(t)).map((t) => t.txt)).toEqual([]);
    const deep = topics.filter((t) => t.tree.z);
    expect(deep.length).toBeGreaterThan(7);
    for (const t of deep) expect([t.txt, splits(t.tree.a), splits(t.tree.b), new Set(paths(t, t).map((p) => p.length)).size > 1, paths(t, t).every((p) => p[p.length - 1] === "z")]).toEqual([t.txt, true, true, true, true]);
  });
  test("one subject leads to the next: each says what it's about, and she has words to get to it", () => {
    const words = Object.keys(flow.links), all = every.flatMap((t) => [t, ...Object.values(t.tree || {})]).concat(Object.values(there).flat(), Object.values(flow.points));
    expect(every.filter((t) => !(t.about || []).length).map((t) => t.txt)).toEqual([]);
    expect(all.flatMap((m) => m.about || []).filter((a) => !words.includes(a))).toEqual([]);
    for (const w of words) expect([w, every.concat(Object.values(flow.points)).filter((t) => (t.about || []).includes(w)).length > 1]).toEqual([w, true]);
    expect(Object.keys(flow.points).sort()).toEqual([...read("courting", "gifts.js").matchAll(/\{key:'(\w+)'/g)].map((m) => m[1]).sort());
    for (const s of [0, 3]) for (const [v, ms] of Object.entries(load(s).there)) expect([v, ms.filter((m) => !m.early && (!m.when || m.when())).length > 1]).toEqual([v, true]);
  });
  test("no two branches are the same", () => {
    const said = every.flatMap((t) => [t, ...Object.values(t.tree || {})]).concat(Object.values(there).flat());
    const twice = (xs) => xs.filter((x, i) => xs.indexOf(x) !== i);
    expect(twice(said.map((m) => m.txt))).toEqual([]);
    expect(twice(said.map((m) => m.opts.map((o) => o.line || o.t).join()))).toEqual([]);
  });
  test("however an outing begins, you have your own answers to it, and she has one to each", () => {
    const { views } = load(0), starts = Object.values(views || {}).flatMap((v) => (v.txt ? [v] : Object.values(v))), lines = starts.flatMap((m) => m.opts.map((o) => o.line));
    expect(starts.filter((m) => !m.txt || m.opts.length < 3 || m.opts.some((o) => !o.line || !o.t || !o.r)).map((m) => m.txt)).toEqual([]);
    expect(new Set(lines).size).toBe(lines.length);
    expect(starts.flatMap((m) => m.about || []).filter((a) => !flow.links[a])).toEqual([]);
  });
  test("at her usual place there are always two subjects to come", () => {
    expect(every.filter((t) => !t.when).length).toBeGreaterThan(1);
  });
  test("whatever a lecture is about, she has something to say about that and not about another", () => {
    const { views } = load(0), own = ownVenues(id).includes("lecture"), subjects = Object.keys(LECTURES.LECTURES);
    if (!own) expect(Object.keys(views.lecture)).toEqual(subjects);
    if (!own) expect(new Set(Object.values(views.lecture).map((m) => m.txt)).size).toBe(subjects.length);
    for (const on of subjects) {
      const fits = there.lecture.filter((m) => !m.on || m.on === on);
      expect([on, fits.filter((m) => !m.late).length >= 1, there.lecture.filter((m) => m.on === on).length >= 2, fits.length >= 2]).toEqual([on, true, on === "electricity" ? expect.any(Boolean) : true, true]);
    }
    // anything else must be what she chose herself, the first time
    const chose = [...read("women", `${id}.js`).matchAll(/const first=\{on:'(\w+)'/g)].map((m) => m[1]);
    expect(there.lecture.map((m) => m.on).filter((on) => on && !subjects.includes(on) && !chose.includes(on))).toEqual([]);
    expect(Object.entries(there).filter(([v, ms]) => v !== "lecture" && ms.some((m) => m.on)).map(([v]) => v)).toEqual([]);
  });
  test("she comes to each thing she likes with something you can answer any way: not a question your own would skip", () => {
    expect(Object.values(flow.points).filter((x) => x.txt.includes("?")).map((x) => x.txt)).toEqual([]);
  });
  test("every place has at least three things happen there, each with one question", () => {
    expect(Object.keys(there).sort()).toEqual([...allVenues].sort());
    for (const s of [0, 3]) for (const [v, ms] of Object.entries(load(s).there)) {
      expect([v, s, ms.filter((m) => !m.when || m.when()).length >= 2]).toEqual([v, s, true]);
      expect([v, ms.length >= 3, ms.every((m) => m.opts.filter((o) => (o.tags || []).includes("asks") && o.note).length === 1)]).toEqual([v, true, true]);
    }
  });
});

describe("where each woman is", () => {
  const src = read("systems", "calendar.js");
  const { WHEREABOUTS: W, WHEN, HOL, spotAt } = new Function("S", `const WD=[],SEAS=[],BL=[];${src}; return {WHEREABOUTS, WHEN, HOL, spotAt};`)({ startYear: 1885, day: 0, blk: 0 });
  const { CORNERS, WAYS } = new Function(`${read("data", "women.js")}; return {CORNERS, WAYS};`)();
  const own = (id) => read("women", `${id}.js`), holidays = HOL.map(([, n]) => n);
  test.each(Object.keys(W))("%s has her words for every place she goes, and for not being ready yet", (id) => {
    const A = {}, N = {}, rows = W[id].slice(1);
    const part = (own(id).match(new RegExp(`\\nNOT_YET\\.${id}=[\\s\\S]*$`)) || [""])[0];
    new Function("AWAY", "NOT_YET", "season", part)(A, N, () => 0);
    expect(["h", "c", "f", "none"].filter((k) => !(N[id][k] || []).length)).toEqual([]);
    expect(Object.keys((A[id] || { spots: {} }).spots).sort()).toEqual(rows.map((r) => r.holiday || r.at).sort());
    for (const r of rows) {
      const P = A[id].spots[r.holiday || r.at];
      expect([CORNERS[P.corner], P.first, P.again || P.topics].every(Boolean)).toBe(true);
      if (r.holiday) expect(holidays).toContain(r.holiday);
    }
  });
  test("a corner has a name of its own, is in one place, and says who's there if two women can be", () => {
    const names = Object.values(CORNERS), at = {};
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
    for (const id in W) {
      const A = {}, part = (own(id).match(new RegExp(`\\nAWAY\\.${id}=[\\s\\S]*?\\n\\};?(?=\\n|$)`)) || [""])[0];
      new Function("AWAY", "season", "CLARA_LIBRARY", part)(A, () => 0, []);
      W[id].forEach((r, i) => {
        const spot = i ? A[id].spots[r.holiday || r.at] : { corner: ((WAYS[id] || {}).approach || [])[0] };
        if (spot.corner) (at[spot.corner] = at[spot.corner] || []).push({ id, r, look: spot.look });
      });
    }
    expect(Object.keys(at).sort()).toEqual(Object.keys(CORNERS).sort());
    for (const c in at) {
      expect([c, new Set(at[c].map((x) => x.r.at)).size]).toEqual([c, 1]);
      for (const x of at[c]) for (const y of at[c]) {
        if (x.id === y.id || x.r.holiday !== y.r.holiday || !x.r.blks.some((b) => y.r.blks.includes(b))) continue;
        expect([c, x.id, !!x.look, x.look !== y.look]).toEqual([c, x.id, true, true]);
      }
    }
  });
  test.each(Object.keys(W).filter((id) => W[id].length > 1))("%s: wherever you find her you have your own answers, and she tells you who she is before you talk", (id) => {
    const A = {}, part = own(id).match(new RegExp(`\\nAWAY\\.${id}=[\\s\\S]*?\\n\\};?(?=\\n|$)`))[0], F = DATA.FEELINGS[id].lines;
    new Function("AWAY", "season", "CLARA_LIBRARY", part)(A, () => 0, []);
    const { hello, spots, opts, who, end, bye } = A[id], sets = [hello, ...Object.values(spots).map((P) => P.opts)];
    expect([opts, Boolean(who && end && bye)]).toEqual([undefined, true]); // no answers shared between places
    for (const set of sets) expect([set.length >= 3, set.filter((o) => !F[o.line] || !o.t || !o.r)]).toEqual([true, []]);
    const all = sets.flat();
    for (const k of ["line", "t", "r"]) expect(new Set(all.map((o) => o[k])).size).toBe(all.length);
    const name = (read("data", "women.js") + read("women", "registry.js")).match(new RegExp(`\\b${id}:\\{name:'[^']*',first:'(\\w+)'`))[1]; // a stranger until she's said it
    expect(Object.values(spots).filter((P) => P.first.includes(name)).map((P) => P.first)).toEqual([]);
    const code = read("courting", "out-and-about.js"), unnamed = new Function(`${code.match(/const unnamed=.*/)[0]} return unnamed;`)();
    const before = Object.values(spots).flatMap((P) => P.opts.map((o) => unnamed(o.r, name)));
    expect(before.filter((r) => r.includes(name) || /\b(?:to|at|of|for|and|that|with|from) She\b/.test(r))).toEqual([]);
    expect(code.indexOf("opts:A.hello")).toBeGreaterThan(0);
    expect(code.indexOf("opts:A.hello")).toBeLessThan(code.indexOf("nextSubject(id,topics"));
  });
  test("on every holiday some women are out, where it's open, and never in two places", () => {
    HOL.forEach(([day, name], season) => {
      const d = season * 7 + day, out = Object.keys(W).filter((id) => W[id].some((r) => r.holiday === name));
      expect(out.length).toBeGreaterThan(1);
      for (const id of out) for (let b = 0; b < 3; b++) { const at = spotAt(id, d, b); if (at) expect([id, at.holiday]).toEqual([id, name]); }
      for (const id of out) expect([id, [0, 1, 2].some((b) => spotAt(id, d, b))]).toEqual([id, true]);
    });
  });
  test("Clara can be found on a weekday evening, not only on Saturdays", () => {
    expect([spotAt("clara", 1, 2).at, spotAt("clara", 5, 1).at, spotAt("clara", 6, 1)]).toEqual(["library", "park", undefined]);
  });
  test("you can give her something whenever you meet, once you know her", () => {
    const repeats = ["greta", "nora", "clara", "eleanor", "vivienne"].map((id) => [id, new RegExp(`(?:pickTopic\\('${id}',\\w+\\)|(?:subject|usualTalk)\\('${id}'\\)),giftStage\\('${id}'\\)`).test(own(id))]);
    expect(repeats.filter(([, ok]) => !ok)).toEqual([]);
    expect(read("women", "registry.js").match(/function repeatNew[\s\S]*?\n/)[0] + read("women", "registry.js")).toMatch(/giftStage\(id\)/);
    expect(read("courting", "out-and-about.js")).toMatch(/met\?giftStage\(id\)/);
  });
});

test("no two women feel the same about a line they share", () => {
  const same = [], ids = Object.keys(DATA.FEELINGS);
  ids.forEach((a, i) => ids.slice(i + 1).forEach((b) => {
    for (const l of Object.keys(DATA.FEELINGS[a].lines)) {
      const x = DATA.FEELINGS[a].lines[l], y = DATA.FEELINGS[b].lines[l];
      if (y && [0, 1, 2].every((k) => x[k] === y[k])) same.push(`${a} and ${b}: ${l}`);
    }
  }));
  expect(same).toEqual([]);
});

describe("her family", () => {
  const D = new Function(`${read("data", "families.js")}; return {FAMILIES, FAMILY_SIZES};`)();
  const said = (id) => [read("women", `${id}.js`), block(read("women", "registry.js").split("Object.assign(PROP")[1], id), block(read("courting", "proposals.js"), id)]
    .flatMap((s) => [...s.matchAll(/\bfam:'(\w+)'/g)].map((m) => m[1]));
  test.each(Object.keys(DATA.FEELINGS))("%s's family has an opinion of every line said to them, in the allowed sizes, with a reason", (id) => {
    expect([...new Set(said(id))].sort()).toEqual(Object.keys(D.FAMILIES[id]).sort());
    expect(Object.entries(D.FAMILIES[id]).filter(([, [n, why]]) => !D.FAMILY_SIZES.includes(Math.abs(n)) || !why)).toEqual([]);
  });
});

test("whether you can afford or do something is a circumstance check, never written by hand", () => {
  const found = [];
  for (const f of files(JS).filter((x) => !/words\.js$|systems.(money|circumstances)\.js$/.test(x)))
    for (const m of code(f).match(/(?:S\.(?:money|bank)|worth\(\))\s*(?:[<>]=?(?! ?0\?)|-=)|S\.money\s*=(?!=)|S\.inv(?:\.\w+|\[\w+\])\s*(?:>|--)|You need (?:at least )?(?:\$\{|\$?\d)/g) || []) found.push(`${path.basename(f)}: ${m}`);
  expect(found).toEqual([]); // list what it needs (NEEDS in systems/circumstances.js)
});

test("every need and item is one the game knows", () => {
  const src = read("systems", "circumstances.js"), kinds = [...src.match(/const NEEDS=\{[\s\S]*?\n\};/)[0].matchAll(/^ (\w+):\s*\{fail/gm)].map((m) => m[1]);
  const rows = [...read("data", "items.js").matchAll(/^ (\w+):\s*\{(.*)\}/gm)];
  const all = files(JS).filter((f) => !f.endsWith("words.js")).map(code).join("\n");
  const used = [...rows.map((r) => r[2]), ...[...all.matchAll(/\b(?:needs|shows|receive):\{([^{}]*)\}/g)].map((m) => m[1])]
    .flatMap((r) => [...r.matchAll(/(?:^|,)(\w+):/g)].map((m) => m[1]));
  expect(used.filter((k) => !kinds.includes(k))).toEqual([]);
  const items = [...all.matchAll(/\bITEMS\.(\w+)|priceOf\('(\w+)'\)/g)].map((m) => m[1] || m[2]);
  expect([...new Set(items)].sort()).toEqual(rows.map((r) => r[1]).sort());
});

test("prices and wages rise with the years: nobody reads a starting price directly", () => {
  const found = [];
  for (const f of files(JS).filter((x) => !/words\.js$|economy\.js$/.test(x)))
    for (const m of code(f).match(/GIFTS\[[^\]]+\]\.p\b|(?<!todays\()\bev\.c\b(?!\?)|fmt\(pr\)|money:pr\b/g) || []) found.push(`${path.basename(f)}: ${m}`);
  expect(found).toEqual([]); // use todays(n), giftPrice(gift) or priceOf(item): systems/economy.js
});

function homes(S) {
  const src = ["data/tuning.js", "data/homes.js", "systems/reputation.js", "systems/homes.js"].map((f) => fs.readFileSync(path.join(JS, f), "utf8")).join("\n");
  return new Function("S", "today", "todays", "cents", "toast", "fmt", "HALF_CENT", "closeOv", "logEvent", `${src}; return {HOMES,rentAmt,plan,chargeRent,payRent,myHome,homeAt,newLoan,payDown,nextSet,buyFurniture,waysToTake,coalNights,buyCoal,burnCoal};`)(
    S, () => ({ years: 0 }), (n) => n, (n) => Math.round(n * 100) / 100, () => {}, String, 0.005, () => {}, () => {});
}

test("homes cost what the designer set", () => {
  const { HOMES: H } = homes({});
  expect([H.boarding.week, H.boarding.board, H.cottage.week, H.apartment.week]).toEqual([2, 3.75, 2.3, 8.65]);
  expect(H.house.buy.map((b) => [b.price, b.down, b.week])).toEqual([[1230, 308, 2.12], [1275, 100, 2.3]]);
  expect(H.brick.buy.map((b) => [b.price, b.down, b.week])).toEqual([[6150, 1537.5, 10.64]]);
  expect(H.mansion.buy.map((b) => [b.price, b.down, b.week])).toEqual([[20000, 5000, 34.6]]);
  expect(Object.keys(H)).toEqual(["boarding", "cottage", "apartment", "house", "brick", "mansion"]);
});

test("you move only once Sunday's rent is paid", () => {
  const S = { board: false, rentDue: 0 }, G = homes(S);
  G.plan("house", false, G.newLoan(G.HOMES.house.buy[0]));
  G.chargeRent();
  expect([G.homeAt(), S.rentDue]).toEqual(["home", 2]);
  G.payRent();
  expect([G.homeAt(), G.rentAmt()]).toEqual(["bridgeport", 2.12]);
});

test("a mortgage payment covers the interest first, and the rest comes off what you owe", () => {
  const [club, builder] = homes({}).HOMES.house.buy;
  const S = { rentDue: 0, home: "house", owned: { house: true } }, G = homes(S);
  const week = () => { G.chargeRent(); G.payRent(); };
  S.loans = { house: G.newLoan(club) };
  expect(S.loans.house.owed).toBe(922);
  G.chargeRent();
  expect(S.loans.house.owed).toBe(922); // nothing comes off until you've paid
  G.payRent();
  expect(S.loans.house.owed).toBeCloseTo(920.94, 1);
  G.payDown("house", 900);
  for (let i = 0; i < 12 && S.loans.house; i++) week();
  expect([S.loans.house, G.rentAmt()]).toEqual([undefined, 0]);
  S.loans = { house: G.newLoan(builder) };
  week();
  expect(S.loans.house.owed).toBe(1175); // all interest
  G.payDown("house", 500);
  week();
  expect(S.loans.house.owed).toBeLessThan(675); // after paying extra, the payments bring it down
});

test("you can move in empty, but the home you have must be furnished before you take a better one", () => {
  const S = { home: "boarding", furniture: 0 }, G = homes(S), needs = (h) => G.waysToTake(h).map((w) => w[2].furnished);
  expect(needs("cottage")).toEqual([0]); // the boarding house comes furnished
  S.home = "cottage";
  expect(needs("apartment")).toEqual([1]);
  expect(needs("boarding")).toEqual([undefined, undefined]); // moving down needs nothing
  S.home = "apartment";
  expect(needs("house")).toEqual([2, 2]);
});

test("every step up in homes needs one more set of furniture, and more coal", () => {
  const S = { coal: 0, money: 1e4 }, G = homes(S), names = Object.keys(G.HOMES);
  expect(G.HOMES.boarding.furniture).toBeUndefined();
  for (const h of names.slice(1)) {
    expect(G.nextSet()).toBe(G.HOMES[h]);
    G.buyFurniture((label, sub, needs, run) => run());
  }
  expect([S.furniture, G.nextSet()]).toEqual([5, undefined]);
  const burns = names.map((h) => G.HOMES[h].coal);
  expect(burns).toEqual([...new Set(burns)].sort((a, b) => a - b));
  S.home = "house"; G.buyCoal(7);
  expect(G.coalNights()).toBe(7);
  S.home = "boarding";
  expect(G.coalNights()).toBe(21);
  S.home = "cottage"; S.coal = 0; G.buyCoal(7);
  for (let i = 0; i < 7; i++) { expect(G.coalNights()).toBe(7 - i); G.burnCoal(); }
  expect(G.coalNights()).toBe(0);
});

test("every home has an ad that says what it comes with", () => {
  const { HOMES: H } = homes({});
  for (const h in H) expect([h, H[h].ad.length >= 5, H[h].ad.every((x) => x.length <= 30)]).toEqual([h, true, true]);
});

test("she'd rather live in the apartment; every family would rather you owned the house", () => {
  const G = new Function(`${read("data", "homes.js")}${read("data", "families.js")}${read("data", "family-views.js")}; return {HOMES,FAMILY_VIEWS};`)(), { cottage, apartment, house, brick } = G.HOMES;
  expect([cottage, house, apartment, brick].every((H, i, a) => !i || H.offers > a[i - 1].offers)).toBe(true);
  for (const [id, V] of Object.entries(G.FAMILY_VIEWS)) {
    const sees = (H) => H.is.reduce((n, l) => n + V[l][0], 0);
    expect([id, sees(house) > sees(apartment)]).toEqual([id, true]);
  }
});

test("only the boarding house has a basin and a paid bath; every other home has a tub", () => {
  const src = read("data", "homes.js"), G = new Function(`${src}; return {HOMES,WASHING};`)();
  for (const [h, H] of Object.entries(G.HOMES)) expect([h, H.wash]).toEqual([h, h === "boarding" ? ["basin", "paid_bath"] : ["tub"]]);
  expect([G.WASHING.tub.clean, G.WASHING.tub.blocks]).toEqual([100, 0]);
  expect(read("data", "items.js")).toMatch(/\n own_tub: *\{dirty:true\}/);
});

test("Turner Hall has exactly one amateur night every week", () => {
  const src = fs.readFileSync(path.join(JS, "places", "turner-hall.js"), "utf8"), S = { day: 0 };
  const week = new Function("S", "TUNING", "rnd", "shuffle", "season", "year", "onPlace", `${src}; return turnerWeek;`)(
    S, { turner: {} }, Math.random, SHUFFLE(), () => 0, () => 1887, () => {});
  const days = new Set();
  for (S.day = 0; S.day < 7 * 200; S.day += 7) {
    const on = Object.entries(week()).filter(([, e]) => e.k === "amateur");
    expect(on.length).toBe(1);
    days.add(on[0][0]);
  }
  expect([...days].sort()).toEqual(["3", "5", "6"]);
});

test("every encounter happens somewhere the game knows", () => {
  const C = calendar(0), places = [...Object.keys(C.WHEN), "home", "opera"], jobs = [...Object.keys(C.SHIFTS), "trade", "brawl"];
  const rows = read("data", "encounters.js").split("\n").filter((l) => /^ \{id:/.test(l));
  const wrong = rows.filter((l) => {
    const trig = l.match(/trig:'(\w+)'/)[1], at = [...((l.match(/[,]at:(\[[^\]]*\]|'\w+')/) || [])[1] || "").matchAll(/\w+/g)].map((m) => m[0]);
    return trig === "place" || trig === "work" ? !at.length || at.some((a) => !(trig === "place" ? places : jobs).includes(a)) : at.length > 0;
  });
  expect(wrong.map((l) => l.slice(0, 40))).toEqual([]);
});

test("only a promise costs you your reputation, and seeing several women costs nothing", () => {
  const src = read("courting", "courtship.js"), S = new Function(`${src.slice(src.indexOf("const STAGES"), src.indexOf("const listed"))}; return STAGES;`)(), O = DATA.OUTCOMES;
  expect(Object.keys(S)).toEqual(["seeing", "serious", "promised"]);
  const costs = ({ seen, left, end }) => [seen, left, end && end.outcome].filter(Boolean);
  expect(costs(S.seeing)).toEqual([]);
  for (const s of [S.serious, S.promised]) expect(costs(s).filter((n) => !O[n])).toEqual([]);
  expect(costs(S.serious).filter((n) => O[n].rep)).toEqual([]);
  expect(costs(S.promised).filter((n) => !(O[n].rep < 0))).toEqual([]);
  expect(new Function(`${read("data", "tuning.js")}; return TUNING;`)().courtship.seriousAfter).toBe(3);
});

test("outcomes are named, never given amounts where they happen", () => {
  const all = files(JS).filter((f) => !f.endsWith("words.js")).map((f) => [path.basename(f), code(f)]);
  const named = all.flatMap(([, c]) => [...c.matchAll(/'((?:date|gift|seen|rumor)_\w+)'/g)].map((m) => m[1])).filter((n) => /^date_(circ|showed|missed)|^seen_|^rumor_/.test(n));
  expect([...new Set(named)].filter((n) => !DATA.OUTCOMES[n])).toEqual([]);
  expect(all.filter(([, c]) => /\b(?:court|charm|funny)\s*[-+]=|\.(?:court|charm|funny)=(?!=)/.test(c)).map(([f]) => f)).toEqual(["her-view.js"]);
});

const css = () => fs.readFileSync(path.join(JS, "..", "css", "style.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

test("the page never scrolls; only what's inside a pop-up does", () => {
  expect(css()).toMatch(/html,body\{[^}]*overflow:hidden/);
  expect(css()).toMatch(/#ovc\{[^}]*overflow:auto/);
});

// Where a style can belong: the first word of its name. A new screen or game adds its own.
const STYLE_AREAS = ["ui", "game", "hud", "map", "scene", "title", "achievements", "ending", "notebook", "week", "library", "bug", "reveal",
  "fight", "lumber", "barrow", "hiring", "ship", "irons", "anvil", "telegraph", "till", "cards"];

test("every style is named for where it belongs, is used, and means one thing", () => {
  const rules = [...css().replace(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "").matchAll(/([^{}@;]+)\{[^{}]*\}/g)].map((m) => m[1].trim());
  const parts = rules.flatMap((r) => r.split(",")).map((r) => r.trim());
  const named = (s) => [...s.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]);
  const styled = [...new Set(parts.flatMap(named))], good = new RegExp(`^(?:${STYLE_AREAS.join("|")}|is)(?:-[a-z]{2,}|-\\d+)+$`);
  expect(styled.length).toBeGreaterThan(100);
  expect(styled.filter((n) => !good.test(n))).toEqual([]);
  // how something is right now is only styled together with what it belongs to
  expect(parts.filter((p) => /\.is-/.test(p) && !/#\w/.test(p) && !named(p).some((n) => !n.startsWith("is-")))).toEqual([]);
  // a name's own look is written once
  const own = rules.filter((r) => /^\.[\w-]+$/.test(r));
  expect(own.filter((r, i) => own.indexOf(r) !== i && r !== ".title-page")).toEqual([]);   // the title page has one more for tiny phones
  const game = [...files(JS).filter((f) => !f.endsWith("words.js")).map(code), fs.readFileSync(path.join(JS, "..", "index.html"), "utf8")].join("\n");
  const used = (n) => new RegExp(`(?<![\\w-])${n}(?![\\w-])`).test(game) || (/-\d+$/.test(n) && game.includes(n.replace(/\d+$/, "${")))
    || (n.startsWith("is-") && game.includes("'is-'+how") && game.includes(`'${n.slice(3)}'`));
  expect(styled.filter((n) => !used(n))).toEqual([]);
  // and what the game puts on the page follows the same pattern, styled or not
  const worn = [...game.matchAll(/(?<!\w)class="([^"$]+)"/g)].flatMap((m) => m[1].split(/\s+/));
  expect([...new Set(worn)].filter((n) => !good.test(n))).toEqual([]);
  // and so does what it looks for
  const sought = [...game.matchAll(/(?:\$\$?|querySelector(?:All)?|closest|matches)\((['"`])(.*?)\1/g)].flatMap((m) => named(m[2].replace(/\$\{.*?\}/g, "")));
  expect(sought.length).toBeGreaterThan(5);
  expect([...new Set(sought)].filter((n) => !good.test(n) || !new RegExp(`(?<![\\w.-])${n}(?![\\w-])`).test(game))).toEqual([]);
});

test("no two files share a function or table name", () => {
  const seen = {};
  for (const f of files(JS)) for (const m of fs.readFileSync(f, "utf8").matchAll(/^(?:async )?(?:function|const|let|var) (\w+)/gm)) (seen[m[1]] ||= []).push(path.basename(f));
  expect(Object.entries(seen).filter(([, where]) => where.length > 1)).toEqual([]);
});

// Colors written by hand from before this rule. These numbers may only go down.
const OLD_COLORS = { css: 46, white: 0 };

test("new styles use the theme's colors, and never white", () => {
  const hand = css().replace(/:root[^{]*\{[^}]*\}/g, "").match(/#[0-9a-f]{3,8}\b(?![^{}]*\{)/gi) || [];
  const all = [css(), ...files(JS).filter((f) => !f.endsWith("words.js")).map(code)].join("\n");
  const white = all.match(/#fff(?:fff)?\b|(?:fill|color|background|stroke)[:=]["']?white\b/gi) || [];
  expect(hand.length).toBeLessThanOrEqual(OLD_COLORS.css);
  expect(white.length).toBeLessThanOrEqual(OLD_COLORS.white);
  expect(all).not.toMatch(/light-dark\(|prefers-color-scheme|color-scheme:\s*light/); // dark only
});

test("reputation can be earned, and a one-time thing only counts once", () => {
  const src = fs.readFileSync(path.join(JS, "systems", "reputation.js"), "utf8");
  const TUNING = new Function(`${fs.readFileSync(path.join(JS, "data", "tuning.js"), "utf8")}; return TUNING;`)();
  const S = { rep: 5, miss: {} }, G = new Function("S", "TUNING", "logEvent", `${src}; return {heardOf,weekOfWork};`)(S, TUNING, () => {});
  const R = TUNING.reputation;
  G.heardOf("promoted", "Gang boss"); G.heardOf("promoted", "Gang boss");
  expect(S.rep).toBe(5 + R.promoted);
  S.rep = 5; G.weekOfWork(); expect(S.rep).toBe(5);                       // no shifts, nothing to hear about
  S.kept = 6; S.miss = { dock: 1 }; G.weekOfWork(); expect(S.rep).toBe(5);  // one missed
  S.kept = 6; S.miss = { dock: 0 }; G.weekOfWork(); expect([S.rep, S.kept]).toEqual([5 + R.fullWeek, 0]);
  for (const k of ["promoted", "firstHomeBought", "fullWeek", "goodShow"]) expect(R[k]).toBeGreaterThan(0);
});

test("work and homes carry labels, and every family has a feeling and a reason for every label", () => {
  const js = (...f) => fs.readFileSync(path.join(JS, ...f), "utf8");
  const G = new Function(`${js("data", "families.js")}${js("data", "family-views.js")}${js("data", "homes.js")}${js("data", "women.js").match(/const WAYS=\{[\s\S]*?\n\};/)[0]}${js("systems", "what-people-see.js")}; return {FAMILY_SIZES,FAMILY_VIEWS,WORK_LABELS,HOME_LABELS,HOMES,OTHER_WORK,WAYS};`)();
  const L = ladder(), all = [...G.WORK_LABELS, ...G.HOME_LABELS];
  const worn = [...Object.values(L).flat(), ...Object.values(G.OTHER_WORK)];
  for (const p of worn) expect([p.title, p.is.length > 0, p.is.filter((l) => !G.WORK_LABELS.includes(l))]).toEqual([p.title, true, []]);
  for (const h of Object.values(G.HOMES)) expect([h.n, h.is.length > 0, h.is.filter((l) => !G.HOME_LABELS.includes(l))]).toEqual([h.n, true, []]);
  expect([...new Set([...worn.flatMap((p) => p.is), "no_work"])].sort()).toEqual([...G.WORK_LABELS].sort());
  // a promotion is always seen as a different sort of work
  for (const steps of Object.values(L)) expect(new Set(steps.map((s) => s.is.join())).size).toBe(steps.length);
  expect(Object.keys(G.FAMILY_VIEWS).sort()).toEqual(Object.keys(FAMILY_IDS()).filter((id) => !(G.WAYS[id] || {}).noFamily).sort());
  for (const [id, V] of Object.entries(G.FAMILY_VIEWS)) {
    expect([id, Object.keys(V).sort()]).toEqual([id, ["asks", ...all].sort()]);
    expect([id, all.filter((l) => !(V[l][0] === 0 || G.FAMILY_SIZES.includes(Math.abs(V[l][0]))) || !V[l][1])]).toEqual([id, []]);
    // no family is out of reach, and none is won by just anything
    const sum = (is) => is.reduce((n, l) => n + V[l][0], 0), homes = Object.values(G.HOMES).map((h) => sum(h.is));
    const ways = worn.flatMap((p) => homes.map((h) => sum(p.is) + h >= V.asks));
    expect([id, ways.includes(true), ways.includes(false), homes.some((h) => V.no_work[0] + h >= V.asks)]).toEqual([id, true, true, false]);
  }
});
const FAMILY_IDS = () => new Function(`${fs.readFileSync(path.join(JS, "data", "women-traits.js"), "utf8")}; return TRAITS;`)();

test("the ranked lists of jobs and the prestige score are gone for good", () => {
  const bad = files(JS).filter((f) => !f.endsWith("words.js")).filter((f) => /\bCAREERS\b|prestige\(|P\.rank|parentsMind|OUT_OF_FAVOR/.test(code(f)));
  expect(bad).toEqual([]);
});

test("a kiss always works if she likes you enough; if not it's Nerve, and her liking helps on a good date", () => {
  const T = new Function(`${read("data", "tuning.js")}; return TUNING;`)(), src = read("courting", "shared-stages.js");
  const kiss = (liking, sofar) => new Function("TUNING", "liking", `${src}; return kissAnswer;`)(T, () => liking)("x", sofar);
  const { liking: l, dc } = T.kiss, H = T.howItWent;
  for (const went of [H.delighted, H.pleasant, H.cooled]) expect(kiss(l, went)).toEqual({ yes: true });
  expect(kiss(l - 1, H.warmly)).toEqual({ chk: ["ner", dc, Math.round(l - 1)] });
  expect(kiss(l - 1, H.cooled)).toEqual({ chk: ["ner", dc, 0] });
});

test("every woman waits for you as long as she would, not all the same", () => {
  const { TRAITS } = new Function(`const hasNote=()=>false,S={};${read("data", "women-traits.js")}; return { TRAITS }`)(), waits = Object.values(TRAITS).map((t) => t.waits);
  expect(waits.filter((n) => !(n >= 14))).toEqual([]);
  expect(new Set(waits).size).toBe(waits.length);
  expect(read("systems", "time.js")).toContain("TRAITS[id].waits");
  // the ones who aren't looking for a husband wait longer than everyone who is
  const free = Object.values(TRAITS).filter((t) => t.notLooking).map((t) => t.waits), rest = Object.values(TRAITS).filter((t) => !t.notLooking).map((t) => t.waits);
  expect(free.length).toBeGreaterThan(0);
  expect(Math.min(...free)).toBeGreaterThan(Math.max(...rest));
});

const SHUFFLE = () => new Function("document", `${read("core", "config.js")}; return shuffle;`)({});

test("there is one shuffle, it is fair, and nothing is mixed any other way", () => {
  const coin = files(JS).filter((f) => !f.endsWith("words.js")).filter((f) => /sort\(\s*\(\)\s*=>/.test(code(f)));
  const own = files(JS).filter((f) => !f.endsWith("config.js") && !f.endsWith("words.js")).filter((f) => /map\(\w+=>\[(rnd|Math\.random|roll)\(\),/.test(code(f)));
  expect([coin, own]).toEqual([[], []]);
  let a = 7; // the same made-up chance every time
  const roll = () => ((a = (a * 16807) % 2147483647) / 2147483647), shuffle = SHUFFLE();
  const deck = [...Array(52).keys()], runs = 20000, dealt = Array(52).fill(0);
  for (let i = 0; i < runs; i++) for (const c of shuffle(deck, roll).slice(-5)) dealt[c]++;
  expect(deck).toEqual([...Array(52).keys()]); // the list it was given is left alone
  const fair = (runs * 5) / 52;
  expect(dealt.filter((n) => Math.abs(n - fair) > fair * 0.12)).toEqual([]);
});

test("poker hands rank in the right order, and ace to five is the lowest straight", () => {
  const { pkDeck, pkScore, pkBeat } = new Function("shuffle", `${read("minigames", "draw-poker.js")}; return { pkDeck, pkScore, pkBeat };`)(SHUFFLE());
  expect([pkDeck().length, new Set(pkDeck()).size]).toEqual([52, 52]);
  const ranked = ["2♠ 4♥ 6♦ 8♣ K♠", "2♠ 2♥ 6♦ 8♣ K♠", "2♠ 2♥ 6♦ 6♣ K♠", "2♠ 2♥ 2♦ 6♣ K♠", "A♠ 2♥ 3♦ 4♣ 5♠", "2♠ 3♥ 4♦ 5♣ 6♠", "T♠ J♥ Q♦ K♣ A♠",
    "2♠ 4♠ 6♠ 8♠ K♠", "2♠ 2♥ 2♦ 6♣ 6♠", "2♠ 2♥ 2♦ 2♣ K♠", "A♠ 2♠ 3♠ 4♠ 5♠", "2♠ 3♠ 4♠ 5♠ 6♠"].map((h) => pkScore(h.split(" ")));
  for (let i = 1; i < ranked.length; i++) expect([i, pkBeat(ranked[i], ranked[i - 1])]).toEqual([i, 1]);
});
