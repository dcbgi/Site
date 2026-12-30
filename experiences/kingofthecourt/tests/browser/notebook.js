/* What reaches your notebook after an outing, on the real screens: every woman, everywhere you can take her.
   With enough Acumen everything does, and how she found the place is there. Without it, it says something slipped. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser, 5);
  const result = await page.evaluate(async () => {
    const problems = [], bug = (t) => { if (problems.length < 60 && !problems.includes(t)) problems.push(t); };
    const any = (a) => a[Math.floor(Math.random() * a.length)], slipped = /She told you something( else)?, but you can’t remember what\./;
    /* one outing, by whatever choices come up; gives back what "How it went" said */
    const outing = async (id, v) => {
      const blk = VENUES[v].blks[0]; S.blk = blk; S.encAt = 1e9;
      goOnDate({ who: id, day: S.day, blk, kind: "out", venue: v, label: "x" }, 0);
      let went = "";
      for (let n = 0; n < 300 && ovOpen; n++) {
        const now = words(); if (/How it went/.test(now)) went = now;
        if (badText()) bug(`${id}, ${v}: broken text: ${now.slice(0, 200)}`);
        const B = choices(), talk = B.filter((b) => b.closest(".ui-options"));
        if (B.length) any(talk.length ? talk : B).click();
        await tick();
      }
      if (!went) bug(`${id}, ${v}: never said how it went`);
      return went;
    };
    const fresh = (id, acumen) => {
      closeOv(); nextStart = 1888; begin(); closeOv();
      S.roster = [...ALLW]; S.money = 500; S.sk.acu = acumen; S.food = 9;
      Object.assign(S.women[id], { met: true, named: true, called: true, court: 6, charm: 4, funny: 4, dates: 2, fam: 6, last: 0, notes: [] });
    };
    const real = remembers, never = (f) => { window.remembers = () => false; return f().finally(() => { window.remembers = real; }); };
    for (const id of ALLW) for (const v in VENUES) {
      const at = `${id}, ${v}`, says = placeNote(id, v)[1], word = { loved: "Loved", neutral: "Didn’t mind", hated: "Didn’t care for" }[howSheFinds(id, "outings", v)];
      if (!says.startsWith(word)) bug(`${at}: the note doesn't say how she found it: ${says}`);
      // you remember everything
      fresh(id, 6);
      let w = S.women[id], went = await outing(id, v);
      if (!went.includes(says)) bug(`${at}: how she found it isn't said`);
      if (slipped.test(went) || w.notes.some((n) => n.hide)) bug(`${at}: something slipped with Acumen 6`);
      for (const n of w.notes) if (/^(v_|gift_)/.test(n.k) && !went.includes(n.t)) bug(`${at}: "${n.t}" went in the notebook without a word`);
      notebook("cards", id); if (!words().includes(says)) bug(`${at}: it isn't on her card`); closeOv();
      // nothing sticks: it says so, and doesn't say what
      fresh(id, 1); w = S.women[id];
      went = await never(() => outing(id, v));
      if (!slipped.test(went)) bug(`${at}: it doesn't say something slipped`);
      if (/something else/.test(went) && !/Added to your notebook/.test(went)) bug(`${at}: something else, besides nothing`);
      if (w.notes.some((n) => n.hide && went.includes(n.t))) bug(`${at}: it gives away what slipped`);
      // again: it still says so, and then it sticks, and is on the list
      went = await never(() => outing(id, v));
      if (!slipped.test(went)) bug(`${at}: the second time it doesn't say something slipped`);
      S.sk.acu = 6; went = await outing(id, v);
      if (!went.includes(says) || w.notes.find((n) => n.k === "v_" + v).hide) bug(`${at}: remembering it later isn't said`);
      // known already: nothing to add, nothing to lose
      went = await never(() => outing(id, v));
      if (went.includes(says) || w.notes.find((n) => n.k === "v_" + v).hide) bug(`${at}: something you know was lost, or added again`);
    }
    return problems;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "what reaches your notebook after an outing", problems: [...result, ...new Set(errors)] }];
};
