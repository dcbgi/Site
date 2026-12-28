/* Moving up through every home, on the real screens: read the ad, take it, furnish it, wait for Sunday. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser);
  const result = await page.evaluate(async () => {
    const bad = [], names = Object.keys(HOMES), acts = () => [...document.querySelectorAll("#ovc .ui-action")];
    const press = (place, ...labels) => {
      closeOv(); if (place === "@home") openHome(); else openLoc(place);
      for (const l of labels) { const b = acts().find((x) => x.innerText.toLowerCase().includes(l.toLowerCase())); if (!b || b.disabled) return false; b.click(); if (badText()) bad.push(`${place}, ${l}: broken text`); }
      return true;
    };
    const rich = () => { S.money = S.bank = 1e5; S.food = 5; S.health = 100; S.encAt = 1e9; };
    const toMonday = async () => { closeOv(); do { rich(); if (S.rentDue) payRent(); S.blk = 3; sleep(); await tick(); closeOv(); } while (wd() !== 0 && !S.over); S.blk = 0; rich(); };
    const take = (h) => press(HOMES[h].at, HOMES[h].name, HOMES[h].buy ? "Buy it" : "Rent it");
    nextStart = 1885; begin("clerk"); closeOv(); rich();
    // what you do at home leaves you on the home menu, except sleep, which closes it
    const stays = async () => {
      closeOv(); rich(); S.blk = 0; S.clean = 10; S.rentDue = 1; S.loan = { i: 0, due: S.day + 7, need: 9, done: 0 }; S.hook.gam = false; S.roster = [...ALLW];
      const inRoom = myHome() === "boarding", box = document.querySelector("#ov");
      // the place your home stands in keeps to itself: one way in, and nothing you'd do at home
      if (!inRoom) {
        openLoc(homeAt()); const there = acts().map((x) => x.innerText.split("\n")[0]);
        if (there.filter((x) => x === "Go home").length !== 1 || there.some((x) => /^(Go to bed|Sleep|Bath|Wash|Rest|Read|My home|Make your|Pay the)/.test(x))) bad.push(`${homeAt()}: crowded with home (${there.join(", ")})`);
        acts().find((x) => x.innerText.startsWith("Go home")).click();
        if (document.querySelector("#ovc h2").innerText !== HOMES[myHome()].name) bad.push(`${homeAt()}: "Go home" didn't take you home`);
        closeOv();
      }
      openHome(); if (inRoom && acts().some((x) => /^(Basin|Bath|Ask for)/.test(x.innerText))) bad.push("boarding: washing and meals belong in their own menus");
      for (const path of [[owns(myHome()) ? "Make your payment" : "Pay the rent"], ...(inRoom ? [["Wash", "Basin"], ["Wash", "Bath and laundry"], ["My home", "Ask for room and board"]] : [["Your own tub"]]), ["Read "], ["Rest a while"]]) {
        const l = path.join(", "); S.blk = 0; S.clean = 10; openHome(); let b;
        for (const step of path) { b = acts().find((x) => x.innerText.startsWith(step) || x.innerText.includes(step)); if (!b || b.disabled) break; b.click(); }
        if (!b || b.disabled) { bad.push(`${myHome()}: no "${l}"`); continue; }
        await tick();
        if (!ovOpen || document.querySelector("#ovc h2").innerText !== HOMES[myHome()].name) bad.push(`${myHome()}: "${l}" left the home menu`);
      }
      if (inRoom) { if (!S.moving || !S.moving.board) bad.push("boarding: asking for board did nothing"); plan("boarding", false); S.rentDue = 0; S.blk = 0; openHome(); if (box.scrollHeight > box.clientHeight + 1) bad.push(`boarding: the home menu scrolls with a book out (${box.scrollHeight - box.clientHeight}px)`); }
      openHome(); const bed = acts().find((x) => x.innerText.includes("Ends the day")), night = S.day;
      if (!bed || bed.disabled) bad.push(`${myHome()}: no way to go to bed`);
      else { bed.click(); await tick(); if (S.day !== night + 1) bad.push(`${myHome()}: sleep didn't end the day`); if (ovOpen && document.querySelector("#ovc h2").innerText === HOMES[myHome()].name) bad.push(`${myHome()}: the home menu was still up after sleep`); }
      S.loan = null; closeOv();
    };
    await stays();
    if (myHome() !== names[0]) bad.push(`a life starts in ${myHome()}`);
    for (const h of names.slice(1)) {
      const before = myHome();
      if (before !== names[0] && take(h)) bad.push(`${h}: could be taken with ${before} unfurnished`);
      while (setsOwned() < names.indexOf(before)) { const n = setsOwned(); if (!press("store", "Furniture") || setsOwned() !== n + 1) { bad.push(`${before}: furniture couldn't be bought`); break; } }
      closeOv();
      if (!take(h)) { bad.push(`${h}: couldn't be taken from ${before}`); continue; }
      if (myHome() !== before) bad.push(`${h}: moved in before Sunday`);
      await toMonday();
      if (myHome() !== h) bad.push(`${h}: still in ${myHome()} on Monday`);
      if (!!HOMES[h].buy !== owns(h)) bad.push(`${h}: ${owns(h) ? "yours without buying it" : "not yours after buying it"}`);
      openHome(); if (badText()) bad.push(`${h}: broken text at home`); closeOv();
      S.clean = 10; const cash = S.money, blk = S.blk;
      if (!press("@home", "Your own tub") || S.clean !== 100 || S.money !== cash || S.blk !== blk) bad.push(`${h}: your own tub should be free, quick and leave you clean`);
    }
    await stays();
    await toMonday();
    if (S.over || myHome() !== names[names.length - 1]) bad.push("a week after the last move, you no longer lived there");
    return bad;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "moving through every home", problems: [...result, ...new Set(errors)] }];
};
