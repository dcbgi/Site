/* Plays the game in a real browser: npm run test:browser. GitHub runs it on every change to `release`.
   One check: npm run test:browser -- homes */
const { chromium } = require("playwright");
const ALL = ["old-saves", "dinners", "courtship", "places", "homes", "endings", "achievements", "menus", "notebook", "undo", "lives"], asked = process.argv.slice(2);

(async () => {
  const wrong = asked.filter((k) => !ALL.includes(k));
  if (wrong.length) throw new Error(`No check called ${wrong.join(", ")}. There's ${ALL.join(", ")}.`);
  const browser = await chromium.launch();
  const results = (await Promise.all((asked.length ? asked : ALL).map((k) => require(`./${k}`)(browser)))).flat();
  await browser.close();
  for (const r of results) {
    console.log(`${r.problems.length ? "FAILED" : "ok    "}  ${r.name}`);
    for (const p of r.problems.slice(0, 12)) console.log(`          ${p}`);
    if (r.problems.length > 12) console.log(`          and ${r.problems.length - 12} more`);
  }
  const failed = results.filter((r) => r.problems.length).length;
  console.log(`\n${results.length - failed} of ${results.length} passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
