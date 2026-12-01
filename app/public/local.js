(() => {
  const storageKey = 'sentinel-soc-demo-v1';
  let data = structuredClone(globalThis.sentinelSeed);
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) data = JSON.parse(saved);
  } catch {
    // Some browsers block storage for local files.
  }

  function dateTime() {
    return new Date().toISOString().slice(0, 19).replace('T', ' ');
  }

  globalThis.sentinelLocal = function localRequest(path, method, body) {
    if (path === 'overview' && method === 'GET') {
      const byDate = (field) => (a, b) => b[field].localeCompare(a[field]);
      return {
        ...data,
        incidents: data.incidents.map((incident) => {
          const analyst = data.analysts.find((row) => row.analyst_id === incident.analyst_id);
          return { ...incident, analyst: analyst.first_name + ' ' + analyst.last_name };
        }).sort(byDate('opened_at')),
        alerts: data.alerts.map((alert) => {
          const device = data.devices.find((row) => row.device_id === alert.device_id);
          return { ...alert, hostname: device.hostname };
        }).sort(byDate('detected_at'))
      };
    }

    const now = dateTime();
    if (path === 'incidents' && method === 'POST') {
      const title = body.title.trim();
      if (!title) throw new Error('Enter a title.');
      const id = Math.max(0, ...data.incidents.map((row) => row.incident_id)) + 1;
      data.incidents.push({
        incident_id: id,
        analyst_id: body.analystId,
        title,
        description: body.description.trim() || null,
        priority: body.priority,
        incident_status: 'Open',
        opened_at: now,
        closed_at: null
      });
    } else {
      const match = /^incidents\/(\d+)(\/alerts)?$/.exec(path);
      const incident = match && data.incidents.find((row) => row.incident_id === Number(match[1]));
      if (!incident) throw new Error('Incident not found.');
      if (match[2] && method === 'POST') {
        const duplicate = data.links.some((link) =>
          link.incident_id === incident.incident_id && link.alert_id === body.alertId);
        if (duplicate) throw new Error('That alert is already linked to this incident.');
        data.links.push({ incident_id: incident.incident_id, alert_id: body.alertId, linked_at: now });
      } else if (method === 'PATCH') {
        incident.incident_status = body.status;
        incident.closed_at = body.status === 'Closed'
          ? incident.closed_at || (now < incident.opened_at ? incident.opened_at : now)
          : null;
      } else {
        throw new Error('Unknown action.');
      }
    }

    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
    } catch {
      return { persistent: false };
    }
    return { persistent: true };
  };
})();
