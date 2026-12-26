/* Creates a GitHub issue from a King of the Court bug report.
   Runs on Vercel; the game posts here (experiences/kingofthecourt/v2/js/ui/bug-report.js).

   Settings (Vercel → Project → Settings → Environment Variables):
     GITHUB_ISSUES_TOKEN   fine-grained token with only Issues: read and write
     BUG_REPORT_REPO       optional, "owner/name"; defaults to this repo

   Anyone can reach this address, so it only accepts reports from the site's own
   pages, checks sizes, and stops after HOURLY_MAX reports in an hour. */
const HOURLY_MAX = 15;
const LIMITS = { what: 5000, where: 2000, log: 50000, save: 7000 };
const TITLE = 'King of the Court: ';

/* The note is free text: keep it from pinging people or adding links, images or HTML. */
const plain = s => s.replace(/</g, '&lt;').replace(/@/g, '@\u200b').replace(/\[/g, '\\[');
const fence = s => '```text\n' + s.replace(/`/g, "'") + '\n```';

function buildIssue({ what, where, log, save }) {
  const note = what.trim();
  const first = note.split('\n')[0];
  return {
    title: TITLE + (first.length > 70 ? first.slice(0, 70) + '…' : first).replace(/@/g, '@\u200b'),
    body: [
      '### What I didn’t like', plain(note), '',
      '### Where the game was', fence(where), '',
      '### What happened before that (newest at the bottom)', fence(log), '',
      '### Save (compressed; contains spoilers)', save ? fence(save) : 'Too big to include.'
    ].join('\n')
  };
}

function problemWith(b) {
  if (!b || typeof b !== 'object') return 'No report.';
  for (const k in LIMITS) {
    if (typeof b[k] !== 'string') return `Missing ${k}.`;
    if (b[k].length > LIMITS[k]) return `Too long: ${k}.`;
  }
  if (!b.what.trim()) return 'Empty note.';
  if (!/^[\w-]*$/.test(b.save)) return 'Bad save.';
  return '';
}

const sameSite = req => {
  try { return new URL(req.headers.origin).host === req.headers.host; } catch (e) { return false; }
};

async function handler(req, res) {
  const say = (code, error) => res.status(code).json({ error });
  if (req.method !== 'POST') return say(405, 'POST only.');
  if (!sameSite(req)) return say(403, 'Not allowed.');
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = null; } }
  const bad = problemWith(b);
  if (bad) return say(400, bad);

  const token = process.env.GITHUB_ISSUES_TOKEN;
  if (!token) return say(503, 'Not set up yet.');
  const url = `https://api.github.com/repos/${process.env.BUG_REPORT_REPO || 'dcbgi/Site'}/issues`;
  const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'game-bug-report', 'Content-Type': 'application/json' };
  try {
    const recent = await fetch(`${url}?state=all&sort=created&direction=desc&per_page=50`, { headers });
    if (!recent.ok) throw new Error(`list ${recent.status}`);
    const hourAgo = Date.now() - 3600e3;
    const count = (await recent.json()).filter(i => i.title.startsWith(TITLE) && Date.parse(i.created_at) > hourAgo).length;
    if (count >= HOURLY_MAX) return say(429, 'Too many reports this hour.');
    const made = await fetch(url, { method: 'POST', headers, body: JSON.stringify(buildIssue(b)) });
    if (!made.ok) throw new Error(`create ${made.status}`);
    return res.status(201).json({ number: (await made.json()).number });
  } catch (e) {
    console.error('bug-report:', e.message);
    return say(502, 'GitHub did not accept it.');
  }
}

module.exports = handler;
Object.assign(module.exports, { buildIssue, problemWith, LIMITS, HOURLY_MAX });
