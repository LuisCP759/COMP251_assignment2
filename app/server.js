const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const { join } = require('node:path');
const route = require('./routes/soc');

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/seed.js', ['seed.js', 'text/javascript']],
  ['/local.js', ['local.js', 'text/javascript']],
  ['/styles.css', ['styles.css', 'text/css']],
  ['/dashboard.js', ['dashboard.js', 'text/javascript']]
]);

function createApp(database) {
  return createServer(async (request, response) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'");
    response.setHeader('Cache-Control', 'no-store');

    function send(status, data) {
      response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify(data));
    }

    try {
      const { pathname } = new URL(request.url, 'http://localhost');
      if (pathname.startsWith('/api/')) {
        if (request.method !== 'GET' &&
            request.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
          return send(415, { error: 'Use application/json.' });
        }
        const [status, data] = await route(database, request, pathname);
        return send(status, data);
      }

      const asset = assets.get(pathname);
      if (request.method !== 'GET' || !asset) return send(404, { error: 'Page not found.' });
      const [file, type] = asset;
      const contents = await readFile(join(__dirname, 'public', file), 'utf8');
      response.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
      response.end(pathname === '/' ? contents.replace('data-mode="local"', 'data-mode="mysql"') : contents);
    } catch (error) {
      if (error.status) return send(error.status, { error: error.message });
      if (error.code === 'ER_NO_REFERENCED_ROW_2') return send(400, { error: 'The selected record no longer exists.' });
      if (error.code === 'ER_DUP_ENTRY') return send(409, { error: 'That alert is already linked to this incident.' });
      console.error('[Sentinel SOC]', error.code || error.name);
      send(500, { error: 'Database or server error. Check the server output and database settings.' });
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  createApp(require('./config/db')).listen(port, '127.0.0.1', () => {
    console.log('Sentinel SOC running at http://127.0.0.1:' + port);
  });
}

module.exports = createApp;

