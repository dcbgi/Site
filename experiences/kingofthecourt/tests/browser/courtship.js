/* How far things have gone, and calling it off, on the real screens: every woman, at every stage.
   What it should cost comes from the tables; the check is that it does, and that nothing else does. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser);
  const result = await page.evaluate(async () => {
    const problems = [], bug = (t) => { if (!problems.includes(t)) problems.push(t); }, near = (a, b) => Math.abs(a - b) < 1e-9;
    const press = (re) => { const b = choices().find((x) => re.test(x.innerText)); if (b) b.click(); return !!b; };
    const fresh = () => {
      closeOv(); nextStart = 1888; begin(); closeOv();
      S.roster = [...ALLW]; S.money = 500; S.encAt = 1e9; S.rep = 5;
      for (const id of ALLW) Object.assign(S.women[id], { met: true, named: true, called: true, court: 8, charm: 8, funny: 8, fam: 5, last: 0 });
    };
    const out = (id) => { wordTravels(id); countOuting(id); };
    const look = () => JSON.stringify([S.rep, ALLW.map((k) => [S.women[k].court, S.women[k].fam])]);
    const always = (f) => { const r = rnd; window.rnd = () => 0; try { f(); } finally { window.rnd = r; } }; // everybody hears about it

    for (const id of ALLW) {
      const other = ALLW.find((k) => k !== id), first = WOMEN[id].first;
      // seeing as many as you like costs nothing, and there's nothing to call off
      fresh();
      const before = look();
      always(() => { for (let n = 0; n < 3; n++) { out(id); out(other); out(id); out(ALLW.find((k) => k !== id && k !== other)); } });
      if (look() !== before) bug(`${id}: seeing several women cost something`);
      if (stageWith(id) !== "seeing") bug(`${id}: is at "${stageWith(id)}" without three outings running`);
      notebook("cards", id);
      if (document.querySelector("#callOff")) bug(`${id}: there's something to call off too early`);

      for (const stage of ["serious", "promised"]) {
        const at = `${id}, ${stage}`, row = STAGES[stage];
        const start = () => { fresh(); if (stage === "promised") S.women[id].invited = true; always(() => { for (let n = 0; n < TUNING.courtship.seriousAfter; n++) out(id); }); };
        start();
        if (stageWith(id) !== stage) bug(`${at}: is at "${stageWith(id)}"`);
        // seen with somebody else
        let w = S.women[id], court = w.court, rep = S.rep;
        always(() => out(other));
        if (!near(w.court, clamp10(court + OUTCOMES[row.seen].court)) || !near(S.rep, clamp10(rep + (OUTCOMES[row.seen].rep || 0)))) bug(`${at}: being seen with somebody else cost the wrong amount`);
        if (stageWith(id) !== stage) bug(`${at}: another woman ended it`);
        // calling it off, from her card
        start();
        w = S.women[id]; court = w.court; rep = S.rep;
        const all = giveable(), keeps = all.filter((g) => !GIFTS[g].usedUp);
        w.given = Object.fromEntries(all.map((g) => [g, 0]));
        S.dates.push({ who: id, day: S.day + 2, blk: 1, kind: "call", venue: "", label: "x" });
        notebook("cards", id); await tick();
        if (!press(new RegExp(`^${row.end.t}$`))) { bug(`${at}: no way to call it off`); continue; }
        if (badText()) bug(`${at}: broken text: ${words()}`);
        if (!press(/^Not now$/) || stageWith(id) !== stage || !near(w.court, court)) bug(`${at}: "Not now" didn't leave things alone`);
        press(new RegExp(`^${row.end.t}$`)); press(new RegExp(`^${row.end.t}$`));
        const said = words();
        if (badText() || !said.includes(first)) bug(`${at}: broken text: ${said}`);
        if (document.documentElement.scrollHeight > innerHeight + 1) bug(`${at}: the page scrolls`);
        const O = OUTCOMES[row.end.outcome];
        if (!near(w.court, clamp10(court + O.court)) || !near(S.rep, clamp10(rep + (O.rep || 0)))) bug(`${at}: calling it off cost the wrong amount`);
        if (hasDate(id) || w.gone || stageWith(id)) bug(`${at}: it isn't over`);
        const back = row.end.returns ? keeps : [];
        if (all.some((g) => (S.inv[g] || 0) !== (back.includes(g) ? 1 : 0) || gave(id, g) === back.includes(g))) bug(`${at}: the wrong gifts came back`);
        press(/^Continue$/);
        if (!words().includes("Not seeing each other") || document.querySelector("#callOff")) bug(`${at}: her card doesn't say it's over`);
        closeOv();
        // nothing more is held against you, and she isn't lost: one outing and you're seeing her again
        const over = look();
        always(() => out(other));
        if (look() !== over) bug(`${at}: she still minds, after it's over`);
        S.day += 200; countOuting(id);
        if (stageWith(id) !== "seeing") bug(`${at}: going out again didn't make it up`);
      }
      // leaving her waiting after a promise costs what the table says
      fresh(); S.women[id].invited = true; countOuting(id);
      const rep = S.rep; doneWaiting(id);
      if (!near(S.rep, clamp10(rep + OUTCOMES.promise_left.rep))) bug(`${id}: leaving a promise cost the wrong reputation`);
      fresh(); countOuting(id); const was = S.rep; doneWaiting(id);
      if (!near(S.rep, was)) bug(`${id}: leaving her cost reputation without a promise`);
    }
    return problems;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "how far things have gone, and calling it off", problems: [...result, ...new Set(errors)] }];
};
