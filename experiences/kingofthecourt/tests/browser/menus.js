/* Every menu, at every place and at home, every part of every day for a year: no two buttons have the same name.
   Two women you don't know at the same corner are one button, and you choose between them once you're there. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser, 3);
  const result = await page.evaluate(async () => {
    const problems = [], bug = (t) => { if (problems.length < 40 && !problems.includes(t)) problems.push(t); };
    const press = (re) => { const b = choices().find((x) => re.test(x.innerText)); if (b) b.click(); return !!b; };
    const fresh = (known, rich) => {
      closeOv(); nextStart = 1888; begin(); closeOv();
      S.roster = [...ALLW]; S.money = rich ? 5000 : 20; S.bank = rich ? 5000 : 0; S.encAt = 1e9;
      for (const id of ALLW) Object.assign(S.women[id], { met: known(id), named: known(id), last: 0 });
    };
    const twice = (names, at) => names.forEach((n, i) => { if (names.indexOf(n) !== i) bug(`${at}: two buttons say "${n}"`); });
    const knows = [() => false, () => true, (id) => ALLW.indexOf(id) % 2 === 0, (id) => ALLW.indexOf(id) % 2 === 1];
    for (const known of knows) for (const rich of [false, true]) {
      fresh(known, rich);
      if (rich) for (const k in SHIFTS) S.hired[k] = 1;
      for (let d = 0; d < 28; d++) for (let blk = 0; blk < 4; blk++) {
        S.day = d; S.blk = blk;
        for (const l in LOC) twice(actions(l).map((a) => a.label), `${LOC[l].n}, day ${d}, ${BL[blk]}`);
        twice(homeActions().map((a) => a.label), `home, day ${d}, ${BL[blk]}`);
      }
    }
    // everybody you don't know who's out can be found, and talking to her is what you get
    let shared = 0;
    for (let d = 0; d < 28; d++) for (let blk = 0; blk < 3; blk++) for (const l in LOC) {
      fresh(() => false); S.day = d; S.blk = blk;
      for (const id of womanAt(l)) {
        const again = () => { fresh(() => false); S.day = d; S.blk = blk; };
        again();
        const key = awayKey(id), corner = key ? AWAY[id].spots[key].corner : ((WAYS[id] || {}).approach || [])[0];
        if (!corner) continue;
        const at = `${id}, ${LOC[l].n}, day ${d}, ${BL[blk]}`, look = key && AWAY[id].spots[key].look, pressing = CORNERS[corner];
        const both = womanAt(l).filter((o) => { const k = awayKey(o); return k && AWAY[o].spots[k].corner === corner; });
        const run = actions(l).filter((a) => a.label === pressing);
        if (run.length !== 1) { bug(`${at}: ${run.length} buttons for "${pressing}"`); continue; }
        run[0].run(); await tick();
        if (both.length > 1) {
          shared++;
          if (S.blk !== blk) bug(`${at}: the time's gone before you've chosen`);
          if (badText() || document.documentElement.scrollHeight > innerHeight + 1) bug(`${at}: the choice doesn't look right: ${words()}`);
          twice(choices().map((b) => b.innerText), `${at}, choosing`);
          if (!press(/^Back to the map$/) || ovOpen || S.blk !== blk || ALLW.some((o) => S.women[o].met)) bug(`${at}: you can't go back`);
          actions(l).find((a) => a.label === pressing).run(); await tick();
          const b = choices().find((x) => x.innerText.startsWith(look + "\n")); if (!b) { bug(`${at}: she isn't one of the choices`); continue; }
          b.click(); await tick();
        }
        if (!S.women[id].met || ALLW.some((o) => o !== id && S.women[o].met)) bug(`${at}: it's somebody else you meet`);
        if (S.day === d && S.blk !== blk + 1) bug(`${at}: it didn't take this part of the day`);
      }
    }
    if (!shared) bug("no two women were ever at the same corner");
    return problems;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "every button in a menu has a name of its own", problems: [...result, ...new Set(errors)] }];
};
