/* A life saved in an older version still loads, keeps what it had, and can go on.
   The saves in saves/ were made by playing those older versions; nobody's real life is in here.
     before-paychecks  wages were owed, not kept as checks (2026-12-26)
     before-homes      the last version without other homes, positions or dinners (2026-12-27)
     before-courtship  who you'd been out with last didn't matter: seeing several women, and only one (2026-12-30)
     before-trading-days  gambling alone could become a habit, and only the last day of trading was kept (2026-12-30)
     before-undo       nothing said something had slipped your mind, and there was no undo (2026-12-30)
   Changed what a save holds? Add one from the version before. */
const fs = require("fs"), path = require("path"), { open } = require("./lib");
const SAVES = path.join(__dirname, "saves");

module.exports = async (browser) => Promise.all(fs.readdirSync(SAVES).map(async (file) => {
  const raw = fs.readFileSync(path.join(SAVES, file), "utf8");
  const { page, errors, close } = await open(browser, 1, raw);
  await page.click("#cont");
  const problems = await page.evaluate(async (was) => {
    const bad = [], same = (what, now, then) => { if (now !== then) bad.push(`${what} was ${then}, now ${now}`); };
    same("the day", S.day, was.day);
    same("cash", S.money, was.money);
    same("the bank", S.bank, was.bank);
    // wages owed used to be one amount; now they're numbered checks
    const wages = (s) => Math.round(100 * (Object.values(s.owed || {}).reduce((n, x) => n + x, 0) + Object.values(s.checks || {}).flat().reduce((n, c) => n + c.pay, 0)));
    same("wages waiting, in cents,", wages(S), wages(was));
    same("your work", Object.keys(S.hired).join(), Object.keys(was.hired).join());
    same("who is in this life", S.roster.join(), was.roster.join());
    for (const id in was.women) {
      for (const k of ["met", "gone", "dates", "fam", "court", "charm", "funny"]) if (was.women[id][k] != null) same(`${id}: ${k}`, S.women[id][k], was.women[id][k]);
      if (was.women[id].notes.some((n) => !hasNote(S.women[id], n.k))) bad.push(`${id}: notes are gone`);
      if (!(S.women[id].row >= 0 && S.women[id].row <= S.women[id].dates)) bad.push(`${id}: ${S.women[id].row} outings running, of ${S.women[id].dates}`);
      if (!isFinite(liking(id))) bad.push(`${id}: liking is ${liking(id)}`);
    }
    if (!was.tradeDays && S.hook.gam) bad.push("the gambling habit from before is still there");
    for (const id in was.women) for (const n of was.women[id].notes) if (!!n.hide !== !!S.women[id].notes.find((x) => x.k === n.k)?.hide) bad.push(`${id}: a note was forgotten, or remembered, by loading`);
    if (was.lastTrade != null && was.day - was.lastTrade < 14 && !workLabels().includes("speculates")) bad.push("nobody remembers you trading");
    // only one woman you've ever been out with, three times or more: you're courting her
    const been = was.counted ? [] : Object.keys(was.women).filter((k) => was.women[k].dates), one = been.length === 1 && S.women[been[0]];
    if (one && one.dates >= 3 && !one.gone && !one.apart && stageWith(been[0]) === "seeing") bad.push(`${been[0]}: you aren't courting her any more`);
    const places = () => { for (const id in LOC) { closeOv(); openLoc(id); if (badText()) bad.push(`day ${S.day}, ${id}: ${words().slice(0, 200)}`); closeOv(); } };
    places();
    // two and a half weeks more: over two Sundays, two rents and a payday
    for (let d = 0; d < 18; d++) {
      S.encAt = 1e9; S.food = 5; S.health = 100; S.money = Math.max(S.money, 20);
      if (S.rentDue) payRent();
      S.blk = 3; sleep(); await tick(); closeOv();
      if (S.over) { bad.push(`the life ended on day ${S.day}`); break; }
      places();
    }
    if (S.day !== was.day + 18) bad.push(`18 nights later it was day ${S.day}`);
    return bad;
  }, JSON.parse(raw)).catch((e) => ["crashed: " + e.message.slice(0, 500)]);
  await close();
  return { name: `old save: ${file.replace(".json", "")}`, problems: [...problems, ...new Set(errors)] };
}));
