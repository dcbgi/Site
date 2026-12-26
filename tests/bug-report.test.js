const handler = require('../api/bug-report.js');
const { buildIssue, LIMITS, HOURLY_MAX } = handler;

const report = (o = {}) => ({ what: 'Nora made no sense', where: 'Monday', log: 'Tapped: Store', save: 'H4sI-_a', ...o });
const call = async (body, { origin = 'https://site.test', method = 'POST' } = {}) => {
  const res = { status(c) { this.code = c; return this; }, json(j) { this.body = j; return this; } };
  await handler({ method, headers: { origin, host: 'site.test' }, body }, res);
  return res;
};
const github = (issues = [], createOk = true) => jest.fn(async (url, o = {}) => o.method === 'POST'
  ? { ok: createOk, status: createOk ? 201 : 403, json: async () => ({ number: 7 }) }
  : { ok: true, status: 200, json: async () => issues });

beforeEach(() => { process.env.GITHUB_ISSUES_TOKEN = 't'; global.fetch = github(); jest.spyOn(console, 'error').mockImplementation(() => {}); });
afterEach(() => { delete process.env.GITHUB_ISSUES_TOKEN; jest.restoreAllMocks(); });

test('creates an issue and returns its number', async () => {
  const r = await call(report());
  expect(r.code).toBe(201);
  expect(r.body.number).toBe(7);
  const sent = JSON.parse(global.fetch.mock.calls[1][1].body);
  expect(sent.title).toBe('King of the Court: Nora made no sense');
  expect(sent.body).toContain('Tapped: Store');
});
test('a full-size report fits in one GitHub issue', () => {
  const big = Object.fromEntries(Object.entries(LIMITS).map(([k, n]) => [k, 'x'.repeat(n)]));
  expect(buildIssue(big).body.length).toBeLessThan(65536);
});
test('the log can not break out of its block, and notes can not ping people', () => {
  const { body } = buildIssue(report({ what: 'hi @someone <img src=x>', log: '```\n@all' }));
  expect(body).not.toContain('@someone');
  expect(body).not.toContain('<img');
  expect(body.match(/```/g)).toHaveLength(6);
});
test.each([
  ['another site', report(), { origin: 'https://evil.test' }, 403],
  ['GET', report(), { method: 'GET' }, 405],
  ['empty note', report({ what: '  ' }), {}, 400],
  ['log too long', report({ log: 'x'.repeat(LIMITS.log + 1) }), {}, 400],
  ['bad save', report({ save: 'a b' }), {}, 400],
  ['no body', null, {}, 400]
])('checks requests: %s', async (_, body, o, code) => {
  expect((await call(body, o)).code).toBe(code);
});
test('missing origin header is refused', async () => {
  const res = { status(c) { this.code = c; return this; }, json() { return this; } };
  await handler({ method: 'POST', headers: { host: 'site.test' }, body: report() }, res);
  expect(res.code).toBe(403);
});
test('stops after too many in an hour, ignoring older ones', async () => {
  const mk = ago => Array.from({ length: HOURLY_MAX }, () => ({ title: 'King of the Court: x', created_at: new Date(Date.now() - ago).toISOString() }));
  global.fetch = github(mk(60e3));
  expect((await call(report())).code).toBe(429);
  global.fetch = github(mk(2 * 3600e3));
  expect((await call(report())).code).toBe(201);
});
test('says so when there is no token or GitHub refuses', async () => {
  global.fetch = github([], false);
  expect((await call(report())).code).toBe(502);
  delete process.env.GITHUB_ISSUES_TOKEN;
  expect((await call(report())).code).toBe(503);
});
