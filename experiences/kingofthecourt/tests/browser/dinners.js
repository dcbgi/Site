/* Asking for her hand, on the real screens: every woman, and every answer her family can give.
   What should happen comes from the tables; the check is that it does. Never prints who likes what. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser);
  const result = await page.evaluate(async () => {
    const problems = [], seen = {}, settle = settleAnswer, plain = (t) => { const d = document.createElement("i"); d.innerHTML = t; return d.innerText.replace(/\s+/g, " ").trim(); };
    const lives = Object.keys(LADDER).flatMap((job) => LADDER[job].map((_, rung) => ({ job, rung })))
      .flatMap((w) => Object.keys(HOMES).map((home) => ({ ...w, home })));
    const start = (id, l) => {
      closeOv(); nextStart = 1888; begin("broke"); closeOv();
      S.roster = [...ALLW]; S.money = 500; S.encAt = 1e9; S.home = l.home; S.hired = { [l.job]: 1 }; S.rung = { [l.job]: l.rung }; S.rep = l.rep ?? 5;
      Object.assign(S.women[id], { met: true, named: true, called: true, invited: true, dined: true, court: l.court ?? 10, charm: 10, funny: 10, dates: 9, fam: l.fam ?? 6, last: 0 });
    };
    const ask = async (id, l) => {
      start(id, l);
      // what the tables say, at the moment she answers: the evening itself can change her mind
      let answer = "", check = {}, want = "";
      window.settleAnswer = (who, given) => {
        const D = DINNERS[id];
        answer = decide(id); check = familyCheck(id);
        const why = (D.family || {})[check.why] || "", reason = Array.isArray(why) ? why[myHome() === "boarding" ? 0 : 1] : why;
        want = given !== answer ? "" : answer === "yes" ? RES[id][0] : answer === "no" ? D.no[inTheWay(id)] : reason;
        return settle(who, given);
      };
      dinner({ who: id, day: S.day, blk: 1, kind: "dinner", meal: "tea", label: "x" }, 0);
      let last = null;
      for (let n = 0; n < 300 && ovOpen && !last; n++) {
        const B = choices();
        if (!B.length) { await tick(); continue; }
        last = B.find((b) => /^(Take her hand|Leave with your hat)/.test(b.innerText));
        if (!last) { (B.find((b) => /^Ask (for|her)/.test(b.innerText)) || B[0]).click(); await tick(); }
      }
      const at = `a dinner with ${id} (${l.job} ${l.rung}, ${l.home}, ${check.outcome}, ${answer})`;
      if (!last) { problems.push(`${at}: never got an answer`); return; }
      const said = document.querySelector("#ovc .ui-story").innerText.replace(/\s+/g, " ");
      if (!want || !said.includes(plain(want))) problems.push(`${at}: gave the wrong answer or reason`);
      if (badText()) problems.push(`${at}: broken text`);
      const yes = answer === "yes" || answer === "elope";
      if (yes ? S.flags.vows !== id : S.women[id].gone !== "refused") problems.push(`${at}: the answer didn't take`);
      seen[answer] = (seen[answer] || 0) + 1;
      if (check.why) seen[check.why] = (seen[check.why] || 0) + 1;
    };
    for (const id of ALLW) {
      // one life for each different answer this family gives over work and home
      const found = {};
      for (const l of lives) { start(id, l); found[familyCheck(id).outcome] ??= l; }
      if (!found.family_check_pass) problems.push(`${id}: no work and home her family would accept`);
      for (const l of Object.values(found)) await ask(id, l);
      const good = found.family_check_pass || lives[0];
      await ask(id, { ...good, court: 0 });
      if (!noFamily(id)) { await ask(id, { ...good, rep: 1 }); await ask(id, { ...good, fam: 0 }); }
    }
    for (const k of ["yes", "no", "veto", "elope", "work", "home", "name", "cold"]) if (!seen[k]) problems.push(`nobody ever answered "${k}"`);
    return problems;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "asking for her hand", problems: [...result, ...new Set(errors)] }];
};
