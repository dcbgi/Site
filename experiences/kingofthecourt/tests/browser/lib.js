/* What every browser check shares: open the real game in a phone-sized page, with made-up
   chance (so a failure happens again next time) and no waiting on timers. */
const path = require("path");
const GAME = process.env.GAME || path.join(__dirname, "..", "..", "v2", "index.html");

/* Runs in the page before the game loads. */
const setUp = (seed) => {
  let a = seed | 0;
  Math.random = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const waiting = new Map(), line = new MessageChannel();
  let n = 1;
  line.port1.onmessage = (e) => { const f = waiting.get(e.data); waiting.delete(e.data); if (f) f(); };
  window.setTimeout = (f, ms, ...args) => {
    if (typeof f !== "function") return 0;
    waiting.set(++n, () => f(...args));
    line.port2.postMessage(n);
    return n;
  };
  window.clearTimeout = (i) => waiting.delete(i);

  /* Shared by the checks. */
  window.tick = () => new Promise((r) => setTimeout(r, 0));
  window.words = () => document.querySelector("#ovc").innerText;
  const broken = /undefined|NaN|\[object|\bnull\b|Infinity|\$-|-\$/;
  window.badText = () => broken.test(words());
  // the small messages at the bottom are gone too fast to look for, so each is read as it's sent
  document.addEventListener("DOMContentLoaded", () => {
    const send = window.toast;
    window.toast = (t) => { if (broken.test(t)) setTimeout(() => { throw new Error("broken message: " + t); }); return send(t); };
  });
  window.choices = () => [...document.querySelectorAll("#ovc button")].filter((b) => !b.disabled && !b.classList.contains("bugb") && b.id !== "ovBug");
};

/* save: a saved life to find there; more: anything else the game keeps, by its key. They're put in place before the game loads: with every check running at
   once, the browser can lose what a page stored just before a reload. */
async function open(browser, seed = 1, save, more = {}) {
  const context = await browser.newContext({ viewport: { width: 402, height: 670 } });
  const page = await context.newPage(), errors = [];
  page.on("pageerror", (e) => errors.push("error on the page: " + e.message.slice(0, 300)));
  await page.addInitScript(setUp, seed);
  const kept = { ...(save ? { chi1885v2: save } : {}), ...more };
  if (Object.keys(kept).length) await page.addInitScript((k) => { for (const key in k) localStorage.setItem(key, k[key]); }, kept);
  await page.goto("file://" + GAME);
  return { page, errors, close: () => context.close() };
}
module.exports = { open };
