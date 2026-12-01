const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const createApp = require('../server');

test('serves the dashboard and handles incident API requests', async (t) => {
  const queries = [];
  const database = {
    async execute(sql, args) {
      queries.push({ sql, args });
      if (sql.startsWith('SELECT')) return [[]];
      if (sql.startsWith('INSERT INTO INCIDENT_ALERT') && args[1] === 2) {
        throw Object.assign(new Error(), { code: 'ER_DUP_ENTRY' });
      }
      return [{ insertId: 7, affectedRows: 1 }];
    }
  };
  const server = createApp(database).listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  const origin = 'http://127.0.0.1:' + server.address().port;

  const send = (path, method, body) => fetch(origin + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  const page = await fetch(origin);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Sentinel SOC/);
  const overview = await fetch(origin + '/api/overview');
  assert.deepEqual((await overview.json()).links, []);
  assert.equal(queries.length, 5);

  const invalid = await send('/api/incidents', 'POST', { title: ' ', analystId: 1, priority: 'High' });
  assert.equal(invalid.status, 400);
  const oversized = await send('/api/incidents', 'POST', { title: 'x'.repeat(9000) });
  assert.equal(oversized.status, 413);
  assert.equal(queries.length, 5);

  const created = await send('/api/incidents', 'POST', { title: ' New report ', analystId: 1, priority: 'High' });
  assert.equal(created.status, 201);
  assert.deepEqual(await created.json(), { id: 7 });
  assert.deepEqual(queries.at(-1).args, ['New report', null, 1, 'High']);

  const closed = await send('/api/incidents/7', 'PATCH', { status: 'Closed' });
  assert.equal(closed.status, 200);
  assert.match(queries.at(-1).sql, /closed_at = CASE/);
  assert.deepEqual(queries.at(-1).args, ['Closed', 'Closed', 7]);

  const linked = await send('/api/incidents/7/alerts', 'POST', { alertId: 1 });
  assert.equal(linked.status, 201);
  assert.deepEqual(queries.at(-1).args, [7, 1]);
  const duplicate = await send('/api/incidents/7/alerts', 'POST', { alertId: 2 });
  assert.equal(duplicate.status, 409);
});
