'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { route } = require('./routes/router');
const { readJsonBody } = require('./middleware/bodyParser');
const { applyCors } = require('./middleware/cors');
const { handleError } = require('./middleware/errorHandler');

const FRONTEND_DIR = path.join(__dirname, '..', '..', 'frontend');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

function serveStatic(req, res, url) {
  const rel = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  const file = path.normalize(path.join(FRONTEND_DIR, rel));
  if (!file.startsWith(FRONTEND_DIR) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    const index = path.join(FRONTEND_DIR, 'index.html');
    if (fs.existsSync(index)) {
      res.writeHead(200, { 'Content-Type': MIME['.html'] });
      return res.end(fs.readFileSync(index));
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('Not found');
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  return res.end(fs.readFileSync(file));
}

function createApp() {
  return http.createServer(async (req, res) => {
    try {
      if (applyCors(req, res)) return;
      const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      if (url.pathname.startsWith('/api/')) {
        req.body = await readJsonBody(req);
        await route(req, res, url);
      } else {
        serveStatic(req, res, url);
      }
    } catch (err) {
      handleError(res, err);
    }
  });
}

module.exports = { createApp };
