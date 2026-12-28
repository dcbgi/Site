/* Every ending, page by page: each woman's wedding (and eloping), and the two ways it goes wrong.
   Nothing may spill out of its box. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser);
  const result = await page.evaluate(async () => {
    const bad = [], spills = () => [...document.querySelectorAll("#ovc *")].find((e) => !e.closest("svg") && getComputedStyle(e).display !== "inline" && getComputedStyle(e).overflowY === "visible" && e.clientHeight && e.scrollHeight > e.clientHeight + 6);
    const walk = async (name) => {
      let pages = 0;
      for (; pages < 20 && document.querySelector("#ovc .ending-page:not(.ending-fade)"); pages++) {
        const s = spills();
        if (s) { bad.push(`${name}, page ${pages + 1}: "${s.innerText.slice(0, 40)}" doesn't fit its box`); return; }
        if (badText()) bad.push(`${name}, page ${pages + 1}: broken text`);
        const b = document.querySelector("#ovc .ui-options [data-i], #nx");
        if (!b) { bad.push(`${name}, page ${pages + 1}: no way on`); return; }
        b.click(); await tick();
      }
      if (pages >= 20) bad.push(`${name}: never ends`);
    };
    const life = () => { closeOv(); nextStart = 1888; begin("clerk"); closeOv(); S.roster = [...ALLW]; };
    for (const id of ALLW) for (const eloped of [false, true]) {
      life(); Object.assign(S.women[id], { met: true, named: true }); if (eloped) S.flags.eloped = id;
      vows(id); await walk(`${id}${eloped ? ", eloping" : ""}`);
    }
    for (const kind of ["evicted", "alone"]) { life(); ending(kind); await walk(kind); }
    return bad;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "every wedding and ending, page by page", problems: [...result, ...new Set(errors)] }];
};
