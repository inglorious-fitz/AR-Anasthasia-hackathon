import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import ttsHandler from './api/tts.js';

// Load .env without needing external packages
if (fs.existsSync('.env')) {
  for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
}

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml'
};

http.createServer(async (req, res) => {
  if (req.url === '/api/tts') {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (obj) => {
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(obj));
    };
    res.send = (data) => res.end(data);
    return ttsHandler(req, res);
  }

  const urlPath = req.url === '/' ? '/index.html' : req.url.split('?')[0];
  let filePath = '';
  try { filePath = path.join(process.cwd(), decodeURIComponent(urlPath)); } catch {}
  if (filePath.startsWith(process.cwd()) && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    res.setHeader('Content-Type', MIME[path.extname(filePath)] || 'application/octet-stream');
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
}).listen(3000, () => console.log('Running at http://localhost:3000'));