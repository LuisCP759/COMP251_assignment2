const byId = (id) => document.getElementById(id);
const editor = byId('editor');
const fields = byId('fields');
const save = byId('save');
const views = {
  incidents: [['Title', 'title'], ['Priority', 'priority'], ['Status', 'incident_status'], ['Analyst', 'analyst'], ['Opened', 'opened_at']],
  alerts: [['Alert', 'alert_type'], ['Severity', 'severity'], ['Status', 'alert_status'], ['Device', 'hostname'], ['Detected', 'detected_at'], ['Description', 'description']],
  devices: [['Device', 'hostname'], ['IP address', 'ip_address'], ['Operating system', 'operating_system'], ['Status', 'device_status']],
  analysts: [['First name', 'first_name'], ['Last name', 'last_name'], ['Email', 'email'], ['Shift', 'shift']]
};
let data;
let view = 'incidents';
let selected;
let sessionOnly = false;
const localMode = document.body.dataset.mode === 'local';
byId('mode').textContent = localMode ? 'Sample data' : 'MySQL';

function element(tag, value) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  return node;
}

async function api(path, method = 'GET', body) {
  if (localMode) {
    const result = globalThis.sentinelLocal(path, method, body);
    if (result.persistent === false) sessionOnly = true;
    return result;
  }
  const options = { method };
  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }
  const response = await fetch('/api/' + path, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function renderRecords() {
  const columns = views[view];
  const term = byId('search').value.trim().toLowerCase();
  const rows = data[view].filter((row) => columns.some(([, key]) =>
    String(row[key] ?? '').toLowerCase().includes(term)));
  const headers = element('tr');
  for (const [heading] of columns) headers.append(element('th', heading));
  if (view === 'incidents') headers.append(element('th', 'Action'));
  document.querySelector('thead').replaceChildren(headers);

  const body = document.querySelector('tbody');
  body.replaceChildren();
  for (const row of rows) {
    const tr = element('tr');
    for (const [heading, key] of columns) {
      const cell = element('td');
      if (['Priority', 'Severity', 'Status'].includes(heading)) {
        const badge = element('span', row[key]);
        badge.className = 'pill';
        badge.dataset.value = row[key];
        cell.append(badge);
      } else {
        cell.textContent = row[key] ?? '--';
      }
      tr.append(cell);
    }
    if (view === 'incidents') {
      const action = element('td');
      const button = element('button', 'Manage');
      button.className = 'secondary';
      button.setAttribute('aria-label', 'Manage ' + row.title);
      button.addEventListener('click', () => openEditor(row));
      action.append(button);
      tr.append(action);
    }
    body.append(tr);
  }
  if (!rows.length) {
    const row = element('tr');
    const cell = element('td', 'No matching records.');
    cell.colSpan = headers.children.length;
    row.append(cell);
    body.append(row);
  }
}

async function refresh() {
  data = await api('overview');
  const metricValues = [
    ['Open or investigating', data.incidents.filter((i) => ['Open', 'Investigating'].includes(i.incident_status)).length],
    ['Critical active incidents', data.incidents.filter((i) => ['Open', 'Investigating'].includes(i.incident_status) && i.priority === 'Critical').length],
    ['New alerts', data.alerts.filter((a) => a.alert_status === 'New').length],
    ['Active devices', data.devices.filter((d) => d.device_status === 'Active').length]
  ];
  const metrics = byId('metrics');
  metrics.replaceChildren();
  for (const [label, count] of metricValues) {
    const metric = element('div');
    metric.className = 'metric';
    metric.append(element('strong', count), label);
    metrics.append(metric);
  }
  for (const id of ['metrics', 'views', 'records']) byId(id).hidden = false;
  byId('new-incident').disabled = data.analysts.length === 0;
  renderRecords();
}

function field(label, control, name) {
  const wrapper = element('label', label);
  control.name = name;
  wrapper.append(control);
  fields.append(wrapper);
  return control;
}

function select(label, name, choices, value) {
  const control = field(label, element('select'), name);
  for (const [key, text] of choices) control.add(new Option(text, key));
  if (value !== undefined) control.value = value;
  return control;
}

function openEditor(incident) {
  selected = incident;
  fields.replaceChildren();
  byId('form-message').textContent = '';
  byId('editor-title').textContent = incident ? incident.title : 'New incident';

  if (incident) {
    if (incident.description) fields.append(element('p', incident.description));
    if (incident.closed_at) fields.append(element('p', 'Closed ' + incident.closed_at));
    select('Status', 'status', data.statuses.map((status) => [status, status]), incident.incident_status);
    const linkedIds = new Set(data.links.filter((link) => link.incident_id === incident.incident_id).map((link) => link.alert_id));
    const linked = data.alerts.filter((alert) => linkedIds.has(alert.alert_id));
    fields.append(element('h3', 'Linked alerts'));
    if (linked.length) {
      const list = element('ul');
      for (const alert of linked) list.append(element('li', alert.alert_type + ' / ' + alert.hostname));
      fields.append(list);
    } else {
      fields.append(element('p', 'No linked alerts.'));
    }
    const choices = data.alerts.filter((alert) => !linkedIds.has(alert.alert_id))
      .map((alert) => [alert.alert_id, alert.alert_type + ' / ' + alert.hostname]);
    if (choices.length) select('Link alert', 'alertId', [['', 'Select an alert'], ...choices]);
  } else {
    const title = field('Title', element('input'), 'title');
    title.required = true;
    title.maxLength = 150;
    field('Description', element('textarea'), 'description').maxLength = 255;
    select('Analyst', 'analystId', data.analysts.map((a) => [a.analyst_id, a.first_name + ' ' + a.last_name]));
    select('Priority', 'priority', data.priorities.map((priority) => [priority, priority]), 'Medium');
  }
  editor.showModal();
}

byId('views').addEventListener('click', (event) => {
  if (!event.target.dataset.view) return;
  view = event.target.dataset.view;
  for (const button of byId('views').querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === event.target));
  }
  byId('heading').textContent = event.target.textContent;
  byId('search').value = '';
  renderRecords();
});
byId('search').addEventListener('input', renderRecords);
byId('new-incident').addEventListener('click', () => openEditor());
byId('cancel').addEventListener('click', () => editor.close());
editor.addEventListener('cancel', (event) => { if (save.disabled) event.preventDefault(); });

byId('incident-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const values = Object.fromEntries(new FormData(event.target));
  const cancel = byId('cancel');
  const message = byId('form-message');
  save.disabled = cancel.disabled = true;
  message.textContent = '';
  try {
    if (selected) {
      const path = 'incidents/' + selected.incident_id;
      if (values.status !== selected.incident_status) {
        await api(path, 'PATCH', { status: values.status });
        selected = { ...selected, incident_status: values.status };
      }
      if (values.alertId) await api(path + '/alerts', 'POST', { alertId: Number(values.alertId) });
    } else {
      await api('incidents', 'POST', { ...values, analystId: Number(values.analystId) });
    }
    editor.close();
    byId('message').textContent = sessionOnly ? 'Incident saved for this session only.' : 'Incident saved.';
    try {
      await refresh();
    } catch (error) {
      byId('message').textContent = 'Incident saved. Reload the page to update the records.';
    }
  } catch (error) {
    message.textContent = error.message;
    if (selected) {
      try { await refresh(); } catch { /* Keep the current view available. */ }
    }
  } finally {
    save.disabled = cancel.disabled = false;
  }
});

refresh().then(() => { byId('message').textContent = ''; })
  .catch((error) => { byId('message').textContent = error.message; });


