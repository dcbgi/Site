/* Undo, on the real screens: everything you can press, at every place and at home, played to the end by whatever
   choices come up. If it moved the time, one undo puts everything back exactly as it was before that press, except
   that it's used up one of the undos you get in a life. */
const { open } = require("./lib");

const inPage = async () => {
  const problems = [], bug = (t) => { if (problems.length < 40 && !problems.includes(t)) problems.push(t); };
  const any = (a) => a[Math.floor(Math.random() * a.length)], $id = (i) => document.getElementById(i);
  for (const [k, j] of Object.entries({ mgLumber: "dock", mgBarrow: "dock", mgHiring: "dock", mgBerths: "dock", mgIrons: "smithy", mgShape: "smithy", mgMorse: "telegraph", mgClerk: "clerk", mgBar: "bartend" })) window[k] = () => payout(j, Math.random());
  window.mgFight = (done) => done({ won: 2, shift: 0, quit: false });
  for (const a of ACTS) a.mg = (done) => done(Math.random());
  /* what differs, by name, so a failure says something */
  const differs = (a, b) => { const x = JSON.parse(a), y = JSON.parse(b); return [...new Set([...Object.keys(x), ...Object.keys(y)])].filter((k) => JSON.stringify(x[k]) !== JSON.stringify(y[k])).join(", "); };
  const title = () => document.querySelector("#ovc h2")?.textContent;
  const PER_LIFE = 2, used = (s, n = 1) => { const x = JSON.parse(s); x.undone = (x.undone || 0) + n; return JSON.stringify(x); };
  const finish = async (menu) => {
    for (let n = 0; n < 400 && ovOpen && !S.over; n++) {
      if ([...document.querySelectorAll("#ovc .ui-actions .ui-action")].some((b) => b.innerText === "Back to the map") && (n || title() === menu)) return closeOv(); // back at the menu it began in
      const B = choices(), talk = B.filter((b) => b.closest(".ui-options"));
      if (B.length) any(talk.length ? talk : B).click();
      await tick();
    }
    if (ovOpen && !S.over) { bug(`never ends: ${words().slice(0, 80)}`); closeOv(); }
  };
  nextStart = 1888; begin(); closeOv();
  if (canUndo() || !$id("bUndo").disabled) bug("there's something to undo in a new life");
  S.roster = [...ALLW]; S.money = 300; S.bank = 500; S.clean = 60; S.coal = 5; S.clothes = 2; S.loan = { i: 0, due: 99, need: 9, done: 0 };
  for (const k in SHIFTS) S.hired[k] = 1;
  ALLW.forEach((id, i) => Object.assign(S.women[id], { met: i % 3 > 0, named: i % 3 > 0, called: true, court: 3, charm: 3, funny: 3, dates: 2, fam: 5, last: 0 }));
  const life = JSON.stringify(S), moved = {}, same = {};
  /* put the life at this time, open a menu, press one thing, and play it out */
  const one = async (day, blk, place, n, dates = []) => {
    S = JSON.parse(life); S.day = day; S.blk = blk; S.dates = dates; S.encAt = 0; forgetUndo(); render(); if (ovOpen) closeOv();
    place ? openLoc(place) : openHome();
    if (!document.querySelector("#ovc .ui-actions")) { closeOv(); return false; } // the boss wants a word first
    const all = [...document.querySelectorAll("#ovc .ui-action[data-i]")];
    if (n >= all.length) { closeOv(); return false; }
    if (all[n].disabled) { closeOv(); return true; }
    const name = `${place ? LOC[place].n : "home"}: ${all[n].innerText.split("\n")[0]} (day ${day}, ${BL[blk]})`, before = JSON.stringify(S), menu = title();
    all[n].click(); await finish(menu); await tick();
    if (S.over) { if (undoTo || canUndo()) bug(`${name}: the life is over, and there's still an undo`); return true; }
    if (S.day === day && S.blk === blk) { same[place || "home"] = 1; if (canUndo()) bug(`${name}: no time went by, and there's something to undo`); return true; }
    moved[place || "home"] = 1;
    if ($id("bUndo").disabled) { bug(`${name}: can't be undone`); return true; }
    if (localStorage.getItem(UNDOKEY) !== before) bug(`${name}: the wrong moment is kept (${differs(before, localStorage.getItem(UNDOKEY) || "{}")})`);
    $id("bUndo").click(); await tick();
    const now = JSON.stringify(S), late = ovOpen; if (late) closeOv(); // the tables can call again
    if (!late && now !== used(before)) bug(`${name}: not put back: ${differs(used(before), now)}`);
    if (!late && localStorage.getItem(SAVEKEY) !== used(before)) bug(`${name}: the save isn't put back`);
    if (canUndo() || !$id("bUndo").disabled) bug(`${name}: it can be undone twice`);
    if (!late && ($id("hTod").textContent !== BL[blk])) bug(`${name}: the top bar still says ${$id("hTod").textContent}`);
    return true;
  };
  for (const day of [1, 2, 3, 4, 12, 13, 23]) for (let blk = 0; blk < 4; blk++) for (const place of [null, ...Object.keys(LOC)]) for (let n = 0; await one(day, blk, place, n); n++);
  // dates, of every kind
  for (const id of ALLW) for (const d of [{ kind: "out", venue: "races" }, { kind: "out", venue: "show" }, { kind: "dinner", meal: "tea", venue: "" }]) {
    const V = VENUES[d.venue] || { days: [6], blks: [1] }, day = 14 + V.days[0], blk = V.blks[0];
    for (let n = 0; n < 12; n++) if (!(await one(day, blk, HOME[id], n, [{ who: id, day, blk, label: "x", ...d }]))) break;
  }
  for (const p of ["home", "docks", "store", "saloon", "park", "bakery", "library", "trade", "turner", "ice", "theater", "opera", "races", "lecture"]) if (!moved[p]) bug(`nothing at ${p} ever moved the time`);
  // waiting; and only the last one
  S = JSON.parse(life); S.day = 1; S.blk = 0; forgetUndo(); render();
  $id("bWait").click(); const noon = JSON.stringify(S); $id("bWait").click();
  if (S.blk !== 2) bug("waiting twice isn't evening");
  $id("bUndo").click(); if (JSON.stringify(S) !== used(noon)) bug(`waiting: not put back: ${differs(used(noon), JSON.stringify(S))}`);
  // what you do without moving the time stays in: it's the last tap that goes
  S.money -= 1; closeOv(); $id("bWait").click(); $id("bUndo").click();
  if (S.money !== JSON.parse(noon).money - 1) bug("undoing the wait undid more than the wait");
  // that was two, so there are no more in this life, whatever you do
  if (S.undone !== PER_LIFE) bug(`${S.undone} undos used, not ${PER_LIFE}`);
  for (let n = 0; n < 3; n++) { S.blk < 3 ? $id("bWait").click() : sleep(); render(); if (ovOpen) closeOv(); const at = JSON.stringify(S); if (canUndo() || !$id("bUndo").disabled) bug("there's a third undo"); undo(); if (JSON.stringify(S) !== at) bug("a third undo did something"); }
  // a life from before there was a count has all of them
  S = JSON.parse(life); delete S.undone; S.day = 1; S.blk = 0; forgetUndo(); render();
  for (let n = 1; n <= PER_LIFE; n++) { $id("bWait").click(); if (!canUndo()) bug(`an old life can't undo ${n} times`); $id("bUndo").click(); if (S.undone !== n || S.blk) bug("an old life doesn't count its undos"); }
  // not from inside a pop-up, and not into another life
  S.undone = 0; $id("bWait").click(); $id("bWait").click(); notebook(); if (!canUndo()) bug("nothing to undo behind the pop-up"); undo(); if (S.blk !== 2) bug("it undid behind a pop-up"); closeOv();
  const kept = { save: localStorage.getItem(SAVEKEY), undo: localStorage.getItem(UNDOKEY), key: UNDOKEY, was: used(undoTo) };
  S.undone = PER_LIFE; begin(); closeOv(); if (canUndo()) bug("a new life can be undone into the last one");
  $id("bWait").click(); if (!canUndo()) bug("a new life doesn't have its own undos");
  return { problems, kept };
};

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser, 9);
  const { problems, kept } = await page.evaluate(inPage).catch((e) => ({ problems: ["crashed: " + e.message.slice(0, 500)] }));
  await close();
  if (kept) { // it's still there after a refresh
    const again = await open(browser, 9, kept.save, { [kept.key]: kept.undo });
    problems.push(...await again.page.evaluate((was) => {
      S = fix(load()); closeOv();
      const b = document.getElementById("bUndo"); if (b.disabled) return ["after a refresh there's nothing to undo"];
      b.click(); return JSON.stringify(S) === was ? [] : ["after a refresh it doesn't put things back"];
    }, kept.was), ...again.errors);
    await again.close();
  }
  return [{ name: "undo puts back whatever moved the time", problems: [...problems, ...new Set(errors)] }];
};
