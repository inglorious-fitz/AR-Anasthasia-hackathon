import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pipeline } from 'node:stream';
import ttsHandler from './api/tts.js';

// Load .env (or a file named just env) without needing external packages
for (const file of ['.env', 'env']) {
  if (!fs.existsSync(file)) continue;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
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
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.svg': 'image/svg+xml'
};

http.createServer(async (req, res) => {
  if (req.url === '/api/tts' || req.url.startsWith('/api/tts?')) {
    let raw = '';
    try { if (req.method === 'POST') for await (const chunk of req) raw += chunk; } catch { return; }   // the caller left mid-upload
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
  const root = process.cwd();
  let filePath = '';
  try { filePath = path.join(root, decodeURIComponent(urlPath)); } catch {}
  const rel = filePath ? path.relative(root, filePath) : '..';
  // never serve anything outside the project, dotfiles/folders (.git, .env, .claude) or the env file with the API key.
  // Only the page's own file types are served, and no ':' (on Windows "env::$DATA" is another name for env).
  const hidden = rel.startsWith('..') || path.isAbsolute(rel) || rel.includes(':') || !MIME[path.extname(rel)] ||
    rel.split(/[\\/]/).some(seg => seg.startsWith('.') || seg.toLowerCase() === 'env');
  let stat = null;
  if (!hidden) try { stat = fs.statSync(filePath); } catch {}
  if (stat && stat.isFile()) {
    res.setHeader('Content-Type', MIME[path.extname(filePath)]);
    res.setHeader('Accept-Ranges', 'bytes');
    // byte ranges, so looping and seeking video works the way it does on a real host
    const size = stat.size;
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (range && (range[1] || range[2])) {
      let start = range[1] ? Number(range[1]) : size - Number(range[2]);
      let end = range[1] && range[2] ? Number(range[2]) : size - 1;
      start = Math.max(0, start); end = Math.min(end, size - 1);
      if (start > end) { res.statusCode = 416; res.setHeader('Content-Range', `bytes */${size}`); return res.end(); }
      res.statusCode = 206;
      res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
      res.setHeader('Content-Length', end - start + 1);
      return pipeline(fs.createReadStream(filePath, { start, end }), res, () => {});
    }
    res.setHeader('Content-Length', size);
    // pipeline, not pipe: it closes the file when the browser cancels, and a read error can't crash the server
    pipeline(fs.createReadStream(filePath), res, () => {});
  } else {
    res.statusCode = 404;
    res.end('Not found');
  }
}).listen(Number(process.env.PORT) || 3000, () => console.log(`Running at http://localhost:${Number(process.env.PORT) || 3000}`));