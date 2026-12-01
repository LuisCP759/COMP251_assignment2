const statuses = ['Open', 'Investigating', 'Resolved', 'Closed'];
const priorities = ['Low', 'Medium', 'High', 'Critical'];

function problem(status, message) {
  return Object.assign(new Error(message), { status });
}

async function readBody(request) {
  let length = 0;
  const chunks = [];
  for await (const chunk of request) {
    length += chunk.length;
    if (length <= 8192) chunks.push(chunk);
  }
  if (length > 8192) throw problem(413, 'Request is too large.');
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error();
    return value;
  } catch {
    throw problem(400, 'Send a JSON object.');
  }
}

function validId(value) {
  return Number.isInteger(value) && value > 0 && value <= 2147483647;
}

async function route(database, request, path) {
  if (request.method === 'GET' && path === '/api/overview') {
    const [[incidents], [alerts], [analysts], [devices], [links]] = await Promise.all([
      database.execute(`SELECT i.*, CONCAT(a.first_name, ' ', a.last_name) AS analyst
        FROM INCIDENT i JOIN ANALYST a ON a.analyst_id = i.analyst_id
        ORDER BY i.opened_at DESC, i.incident_id DESC`),
      database.execute(`SELECT a.*, d.hostname FROM ALERT a JOIN DEVICE d ON d.device_id = a.device_id
        ORDER BY a.detected_at DESC, a.alert_id DESC`),
      database.execute('SELECT * FROM ANALYST ORDER BY last_name, first_name, analyst_id'),
      database.execute('SELECT * FROM DEVICE ORDER BY hostname'),
      database.execute('SELECT * FROM INCIDENT_ALERT ORDER BY linked_at, incident_id, alert_id')
    ]);
    return [200, { incidents, alerts, analysts, devices, links, statuses, priorities }];
  }

  if (request.method === 'POST' && path === '/api/incidents') {
    const { title, description = '', analystId, priority } = await readBody(request);
    if (typeof title !== 'string' || !title.trim() || title.trim().length > 150 ||
        typeof description !== 'string' || description.trim().length > 255 ||
        !validId(analystId) || !priorities.includes(priority)) {
      throw problem(400, 'Enter a title, a valid analyst and priority, and a description of up to 255 characters.');
    }
    const [result] = await database.execute(
      `INSERT INTO INCIDENT (title, description, analyst_id, priority, incident_status, opened_at)
       VALUES (?, ?, ?, ?, 'Open', CURRENT_TIMESTAMP)`,
      [title.trim(), description.trim() || null, analystId, priority]
    );
    return [201, { id: result.insertId }];
  }

  const incident = /^\/api\/incidents\/(\d+)(\/alerts)?$/.exec(path);
  if (incident && request.method === (incident[2] ? 'POST' : 'PATCH')) {
    const id = Number(incident[1]);
    if (!validId(id)) throw problem(400, 'Invalid incident ID.');
    const { status, alertId } = await readBody(request);

    if (incident[2]) {
      if (!validId(alertId)) throw problem(400, 'Select a valid alert.');
      await database.execute(
        'INSERT INTO INCIDENT_ALERT (incident_id, alert_id, linked_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
        [id, alertId]
      );
      return [201, { id, alertId }];
    }

    if (!statuses.includes(status)) throw problem(400, 'Select a valid incident status.');
    const [result] = await database.execute(
      `UPDATE INCIDENT SET incident_status = ?,
       closed_at = CASE WHEN ? = 'Closed'
         THEN COALESCE(closed_at, GREATEST(opened_at, CURRENT_TIMESTAMP)) ELSE NULL END
       WHERE incident_id = ?`,
      [status, status, id]
    );
    if (!result.affectedRows) throw problem(404, 'Incident not found.');
    return [200, { id }];
  }

  throw problem(404, 'API endpoint not found.');
}

module.exports = route;

