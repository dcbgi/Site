/* What she says and does fits where you are, on the real screens: every woman, everywhere you can be with her,
   with something to give her. Where you are is what this check set up, not what the game thinks. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser, 11);
  const result = await page.evaluate(async () => {
    const problems = [], bug = (t) => { if (problems.length < 60 && !problems.includes(t)) problems.push(t); }, seen = new Set();
    const plain = (t) => { const d = document.createElement("i"); d.innerHTML = t; return d.textContent.replace(/\s+/g, " ").trim(); };
    const any = (a) => a[Math.floor(Math.random() * a.length)];
    /* every line of hers that says where it doesn't fit */
    const lines = (id) => {
      const all = [], walk = (x, no) => {
        if (!x || typeof x !== "object") return;
        const own = [...no, ...(x.no || [])];
        if (x.no && typeof x.txt === "string") all.push({ no: own, txt: plain(x.txt) });
        for (const k in x) walk(x[k], k === "txt" ? own : []);
      };
      for (const x of [TOPICS[id](), FLOW[id], HEARTS[id], NOT_YET[id], [DINNERS[id].glad, DINNERS[id].wait, DINNERS[id].far], FEELINGS[id].thanks, FEELINGS[id].answers, POINTS]) walk(x, []);
      return all.filter((x) => x.txt.length > 12);
    };
    const start = (id, blk) => {
      closeOv(); nextStart = 1888; begin(); closeOv();
      S.roster = [...ALLW]; S.money = 500; S.encAt = 1e9; S.blk = blk;
      const well = 4 + Math.floor(Math.random() * 7);
      Object.assign(S.women[id], { met: true, named: true, called: true, invited: true, court: well, charm: any([4, 8, 10]), funny: any([4, 8, 10]), dates: 4, fam: 6, last: 0 });
      for (const g of [any(giveable()), any(giveable())]) S.inv[g] = 1;
    };
    const play = async (id, name, at, all) => {
      const over = at && SETTING[at].includes("home") ? "door" : "street";
      let where = at, last = "";
      for (let n = 0; n < 400 && ovOpen; n++) {
        const now = words().replace(/\s+/g, " ");
        if (now !== last) {
          last = now;
          if (at && / is ending\. /.test(now)) where = over;
          if (badText()) bug(`${name}: broken text: ${now.slice(0, 200)}`);
          const said = plain([...document.querySelectorAll("#ovc .ui-story, #ovc .scene-reaction")].map((e) => e.innerHTML).join(" ")), here = placeIs(id, where);
          const heard = all.filter((x) => said.includes(x.txt));
          for (const x of heard) if (!heard.some((y) => y.txt !== x.txt && y.txt.includes(x.txt))) { // not just the start of a longer one
            seen.add(id + x.txt);
            if (x.no.some((k) => here.includes(k)) && !all.some((y) => y.txt === x.txt && !y.no.some((k) => here.includes(k)))) bug(`${name}: doesn't fit there: ${x.txt.slice(0, 120)}`);
          }
        }
        const B = choices(), talk = B.filter((b) => b.closest(".ui-options")), gifts = talk.filter((b) => /^Give her/.test(b.innerText));
        if (!B.length) { await tick(); continue; }
        const b = gifts.length && Math.random() < 0.8 ? any(gifts) : any(talk.length ? talk : B);
        if (/^Suggest you leave early/.test(b.innerText)) where = "street";
        b.click(); await tick();
      }
      if (ovOpen) bug(`${name}: never ends`);
    };
    for (const id of ALLW) {
      start(id, 0);
      const all = lines(id), [usual, ...others] = WHEREABOUTS[id];
      if (all.length < 100) bug(`${id}: only ${all.length} lines say where they don't fit`);
      for (let round = 0; round < 2; round++) {
        start(id, usual.blks[0]); SCENES[id].again(); await play(id, `${id}, her usual place`, undefined, all);
        for (const r of others) { start(id, r.blks ? r.blks[0] : 1); awayTalk(id, r.holiday || r.at); await play(id, `${id}, ${r.holiday || r.at}`, r.at, all); }
        for (const v in VENUES) { const blk = VENUES[v].blks[0]; start(id, blk); goOnDate({ who: id, day: S.day, blk, kind: "out", venue: v, label: "x" }, 0); await play(id, `${id}, ${v}`, v, all); }
        start(id, 1); S.women[id].called = false; // you only call on her once, and not every woman asks you to
        const call = WOMEN[id].slots(S.women[id]).find((x) => x.kind === "call");
        if (call) { S.blk = call.blks[0]; goOnDate({ who: id, day: S.day, blk: S.blk, kind: "call", label: "x" }, 0); await play(id, `${id}, calling`, "call", all); }
        start(id, 1); goOnDate({ who: id, day: S.day, blk: 1, kind: "dinner", meal: "tea", label: "x" }, 0); await play(id, `${id}, dinner`, "dinner", all);
      }
    }
    if (seen.size < 500) bug(`only ${seen.size} different lines came up`);
    return { problems, seen: seen.size };
  });
  await close();
  if (process.env.SEEN) console.log(`${result.seen} different lines came up`);
  return [{ name: "what she says and does fits where you are", problems: [...result.problems, ...new Set(errors)] }];
};
