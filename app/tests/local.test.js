const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { createContext, runInContext } = require('node:vm');

test('loads assignment records offline and persists demo changes', () => {
  const storage = new Map();
  function openDemo() {
    const context = createContext({
      structuredClone,
      localStorage: { getItem: (key) => storage.get(key), setItem: (key, value) => storage.set(key, value) }
    });
    for (const file of ['seed.js', 'local.js']) {
      runInContext(readFileSync(join(__dirname, '../public', file), 'utf8'), context);
    }
    return context.sentinelLocal;
  }

  const demo = openDemo();
  const overview = demo('overview', 'GET');
  assert.equal(overview.incidents.length, 6);
  assert.equal(overview.alerts.length, 8);
  assert.equal(overview.analysts.length, 5);
  assert.equal(overview.devices.length, 6);
  assert.equal(overview.links.length, 10);
  demo('incidents', 'POST', { title: 'Offline case', description: '', analystId: 1, priority: 'High' });
  demo('incidents/7', 'PATCH', { status: 'Closed' });
  demo('incidents/7/alerts', 'POST', { alertId: 1 });

  const reopened = openDemo()('overview', 'GET');
  const incident = reopened.incidents.find((row) => row.incident_id === 7);
  assert.equal(incident.title, 'Offline case');
  assert.equal(incident.analyst, 'Luis Rivera');
  assert.ok(incident.closed_at >= incident.opened_at);
  assert.ok(reopened.links.some((link) => link.incident_id === 7 && link.alert_id === 1));
});
