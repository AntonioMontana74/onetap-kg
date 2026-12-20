// Минимальный локальный сервер для разработки (без зависимостей).
// Запуск: node serve.js  → http://localhost:8000
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = Number(process.env.PORT) || 8000;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath);

  if (!filePath.startsWith(root)) {
    res.writeHead(403).end('Forbidden');
    return;
  }

  fs.stat(filePath, (statError, stat) => {
    if (!statError && stat.isDirectory()) {
      const index = path.join(filePath, 'index.html');
      if (fs.existsSync(index)) {
        fs.readFile(index, (error, html) => {
          if (error) { res.writeHead(500).end('Error'); return; }
          res.writeHead(200, { 'Content-Type': types['.html'] }).end(html);
        });
        return;
      }

      const links = fs.readdirSync(filePath)
        .map((name) => '<a href="' + encodeURIComponent(name) + '">' + name + '</a>')
        .join('<br>');
      res.writeHead(200, { 'Content-Type': types['.html'] }).end('<!doctype html><html><body>' + links + '</body></html>');
      return;
    }

    fs.readFile(filePath, (error, data) => {
      if (error) {
        res.writeHead(404).end('Not found');
        return;
      }
      res.writeHead(200, {
        'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream'
      }).end(data);
    });
  });
}).listen(port, () => console.log('ONETAP dev server: http://localhost:' + port));
