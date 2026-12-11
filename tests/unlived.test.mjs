// Run with: node --test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import vm from 'node:vm';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const window = {};
for (const f of ['story.js', 'timelines.js']) vm.runInNewContext(fs.readFileSync(root + f, 'utf8'), { window });
const LIFE = window.UNLIVED_LIFE, NARR = window.UNLIVED_NARRATIVE;

// same rule as ruleText() in index.html: a rule applies when all of its `when` answers are on the path
const matches = (rules, path) => rules.some(r => Object.entries(r.when).every(([k, v]) => path[k] === v));
function* lives(path = []) {
  if (path.length === LIFE.length) yield path;
  else for (let i = 0; i < LIFE[path.length].options.length; i++) yield* lives([...path, i]);
}

test('timelines.js has extra text for every answer in story.js', () => {
  assert.equal(NARR.options.length, LIFE.length);
  LIFE.forEach((q, k) => assert.equal(NARR.options[k].length, q.options.length, `decision ${k}`));
});

test('every possible life gets a headline and a complete ending', () => {
  for (const path of lives()) {
    assert.ok(matches(NARR.headline, path), `no headline for life ${path.join('')}`);
    for (const slot of NARR.summary) {
      if (slot.from != null) assert.ok(NARR.options[slot.from][path[slot.from]].outcome, `no outcome for decision ${slot.from} in life ${path.join('')}`);
      else assert.ok(matches(slot.rules, path), `no ending rule matches life ${path.join('')}`);
    }
  }
});

test('dev server never serves private files, and the voice refuses other sites', async t => {
  const port = 30000 + Math.floor(Math.random() * 10000);
  const server = spawn(process.execPath, ['server.mjs'], { cwd: root, env: { ...process.env, PORT: String(port) } });
  t.after(() => server.kill());
  await new Promise((res, rej) => { server.stdout.once('data', res); server.once('exit', rej); });
  // raw paths: fetch() would normalise %2e%2e before sending
  const status = (p, headers = {}) => new Promise((res, rej) =>
    http.get({ host: '127.0.0.1', port, path: p, headers }, r => { r.resume(); res(r.statusCode); }).on('error', rej));

  assert.equal(await status('/'), 200);
  for (const p of ['/env', '/ENV', '/env::$DATA', '/env.', '/.env', '/.git/config', '/.claude/launch.json', '/%2e%2e/x', '/server.mjs'])
    assert.equal(await status(p), 404, p);
  assert.equal(await status('/api/tts?text=hi', { 'sec-fetch-site': 'cross-site' }), 403);
});
