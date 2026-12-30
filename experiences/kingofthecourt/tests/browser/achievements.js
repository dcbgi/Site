/* Achievements: every one can be done, only by doing it, and it stays done in the next life. */
const { open } = require("./lib");

/* The bug log of somebody who played before there were achievements: one wedding, one elopement, and talk
   that only sounds like them. */
const OLD_LOG = [
  { k: "Screen", x: "1888 | You married Nora | You were married at St. Bridget's. | Next" },
  { k: "Screen", x: "1889 | You married Lillian | You were married at City Hall, with two strangers for witnesses. Her family did not come. | Next" },
  { k: "Tapped", x: "1889 | You married Clara | You were married at City Hall" },
  { k: "Screen", x: "“I heard you married Greta,” says Fritz." },
];

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser);
  const result = await page.evaluate(async () => {
    const problems = [], bug = (t) => problems.push(t), have = () => [...(achieved() || [])].sort().join();
    const life = () => { closeOv(); nextStart = 1888; begin(); closeOv(); S.roster = [...ALLW]; };
    const does = (name, want, f) => {
      localStorage.removeItem(DONEKEY); life(); f();
      if (have() !== [...want].sort().join()) bug(`${name}: did ${have() || "nothing"}, not ${want.join() || "nothing"}`);
      life();
      if (have() !== [...want].sort().join()) bug(`${name}: gone in the next life`);
    };
    does("a new life", [], () => {});
    for (const id of ALLW) {
      does(`marrying ${id}`, [`married_${id}`], () => ending("married", id));
      does(`eloping with ${id}`, [`married_${id}`, "eloped"], () => { S.flags.eloped = id; ending("married", id); });
      does(`${id} saying she'd elope, and no wedding`, [], () => { S.flags.eloped = id; save(); });
    }
    // the log finds a wedding the way the game really writes it down
    for (const id of ALLW) for (const eloped of [false, true]) {
      life(); LOG = []; if (eloped) S.flags.eloped = id;
      ending("married", id); localStorage.removeItem(DONEKEY); achievementsFromLog();
      const want = [...(eloped ? ["eloped"] : []), `married_${id}`].join();
      if (have() !== want) bug(`the log of ${eloped ? "eloping with" : "marrying"} ${id} gives ${have() || "nothing"}`);
    }
    for (const kind of ["evicted", "alone"]) does(kind, [], () => ending(kind));
    for (const k in LADDER) LADDER[k].forEach((_, r) => {
      const top = r === LADDER[k].length - 1;
      does(jobTitle(k) && LADDER[k][r].title, top ? [`mastered_${k}`] : [], () => { S.hired[k] = 1; setRung(k, r); save(); });
    });
    does("once having been at the top", [], () => { S.rung = { dock: LADDER.dock.length - 1 }; save(); });

    // the page: from the main menu and back, every one on it, done or not, and never a count
    const all = ACHIEVEMENTS.map((a) => a.id);
    if (new Set(all).size !== all.length) bug("two achievements share an id");
    for (const ids of [[], ["married_nora", "mastered_smithy"], all]) {
      localStorage.setItem(DONEKEY, JSON.stringify(ids));
      title(); document.querySelector("#achievements").click();
      const shown = document.querySelectorAll("#ovc .achievements-frame, #ovc .achievements-row").length;
      const done = document.querySelectorAll('#ovc .achievements-row.is-done, #ovc .achievements-frame:not([aria-label="Not yet"])').length;
      if (shown !== all.length || done !== ids.length) bug(`with ${ids.length} done, the page shows ${done} done out of ${shown}`);
      if (/\d/.test(words()) || badText()) bug("the page has a number or broken text on it");
      for (const id of ALLW) if (!ids.includes(`married_${id}`) && words().includes(WOMEN[id].first)) bug(`the page names ${id} before you've married her`);
      if (document.querySelector("#ovc").scrollWidth > document.querySelector("#ovc").clientWidth) bug("the page is too wide");
      document.querySelector("#back").click();
      if (!document.querySelector("#new")) bug("Back doesn't go to the main menu");
    }
    return problems;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();

  const old = await open(browser, 1, undefined, { chi1885v2log: JSON.stringify(OLD_LOG) });
  const before = await old.page.evaluate(() => {
    const first = [...achieved()].sort().join();
    LOG = []; achievementsFromLog();
    return [first, [...achieved()].sort().join()];
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await old.close();
  const want = "eloped,married_lillian,married_nora";
  const wrong = before.filter((x) => x !== want).map((x) => `weddings from before: found ${x}, not ${want}`);
  return [
    { name: "every achievement, and the page they're on", problems: [...result, ...new Set(errors)] },
    { name: "weddings from before there were achievements", problems: [...wrong, ...new Set(old.errors)] },
  ];
};
