/* Moving up through every home, on the real screens: read the ad, take it, furnish it, wait for Sunday. */
const { open } = require("./lib");

module.exports = async (browser) => {
  const { page, errors, close } = await open(browser);
  const result = await page.evaluate(async () => {
    const bad = [], names = Object.keys(HOMES), acts = () => [...document.querySelectorAll("#ovc .act")];
    const press = (place, ...labels) => {
      closeOv(); openLoc(place);
      for (const l of labels) { const b = acts().find((x) => x.innerText.toLowerCase().includes(l.toLowerCase())); if (!b || b.disabled) return false; b.click(); if (badText()) bad.push(`${place}, ${l}: broken text`); }
      return true;
    };
    const rich = () => { S.money = S.bank = 1e5; S.food = 5; S.health = 100; S.encAt = 1e9; };
    const toMonday = async () => { closeOv(); do { rich(); if (S.rentDue) payRent(); S.blk = 3; sleep(); await tick(); closeOv(); } while (wd() !== 0 && !S.over); S.blk = 0; rich(); };
    const take = (h) => press(HOMES[h].at, HOMES[h].name, HOMES[h].buy ? "Buy it" : "Rent it");
    nextStart = 1885; begin("clerk"); closeOv(); rich();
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
      openLoc(homeAt()); if (badText()) bad.push(`${h}: broken text at home`); closeOv();
      S.clean = 10; const cash = S.money, blk = S.blk;
      if (!press(homeAt(), "Your own tub") || S.clean !== 100 || S.money !== cash || S.blk !== blk) bad.push(`${h}: your own tub should be free, quick and leave you clean`);
    }
    await toMonday();
    if (S.over || myHome() !== names[names.length - 1]) bad.push("a week after the last move, you no longer lived there");
    return bad;
  }).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return [{ name: "moving through every home", problems: [...result, ...new Set(errors)] }];
};
