const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

function serveHtmlFile(response, filePath) {
  fs.readFile(filePath, 'utf8', (err, html) => {
    if (err) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end(`Failed to read HTML file: ${path.basename(filePath)}\n${err.message}`);
      return;
    }

    response.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    response.end(html);
  });
}

function createSinglePageServer({ port, htmlFileName }) {
  const htmlPath = path.join(__dirname, 'public', htmlFileName);
  const allowedPaths = new Set(['/', `/${htmlFileName}`, '/index.html']);

  const server = http.createServer((req, res) => {
    // Only serve a single page. Allow '/' or '/<file>'.
    const requestPath = String(req.url || '').split('?')[0];
    if (!allowedPaths.has(requestPath)) {
      res.writeHead(302, { Location: `/${htmlFileName}` });
      res.end();
      return;
    }

    serveHtmlFile(res, htmlPath);
  });

  server.listen(port, '0.0.0.0', () => {
    console.log(`Serving ${htmlFileName} at http://localhost:${port}/${htmlFileName}`);

    const nets = os.networkInterfaces();
    for (const name of Object.keys(nets)) {
      for (const net of nets[name] || []) {
        if (net.family === 'IPv4' && !net.internal) {
          console.log(`  LAN: http://${net.address}:${port}/${htmlFileName}`);
        }
      }
    }
  });

  server.on('error', (err) => {
    console.error(`Server on port ${port} failed:`, err.message);
  });

  return server;
}

createSinglePageServer({ port: 3006, htmlFileName: 'braintree-hosted-field-nonce.html' });
createSinglePageServer({ port: 3008, htmlFileName: 'braintree-hosted-field-transaction.html' });
createSinglePageServer({ port: 3009, htmlFileName: 'braintree-hosted-field-embedded.html' });
