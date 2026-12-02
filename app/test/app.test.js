const test = require('node:test');
const assert = require('node:assert');
const { createServer } = require('../app');

let server, base;
test.before(async () => {
  server = createServer();
  await new Promise(r => server.listen(0, r));
  base = 'http://localhost:' + server.address().port;
});
test.after(() => server.close());

test('GET /health returns UP', async () => {
  const r = await fetch(base + '/health');
  assert.strictEqual(r.status, 200);
  assert.deepStrictEqual(await r.json(), { status: 'UP' });
});
test('GET / serves the home page', async () => {
  const r = await fetch(base + '/');
  assert.strictEqual(r.status, 200);
  assert.match(await r.text(), /CI\/CD Pipeline Demo WRONG/);
});
test('unknown route returns 404', async () => {
  assert.strictEqual((await fetch(base + '/nope')).status, 404);
});
