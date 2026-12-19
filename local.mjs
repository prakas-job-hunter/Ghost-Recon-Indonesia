// Run with node local.mjs after npm install. No public bind, upload or proxy.
import { createServer } from 'node:http';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
import assert from 'node:assert/strict';

process.chdir(fileURLToPath(new URL('.', import.meta.url)));
await import('./build.mjs');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};
const routes = new Map();
for (const path of [
  '/index.html', '/play/index.html', '/title.woff2', '/mono.woff2',
  '/three/three.module.min.js', '/three/three.core.min.js',
  '/three/addons/objects/Reflector.js',
  '/three/addons/geometries/RoundedBoxGeometry.js',
  '/three/addons/utils/BufferGeometryUtils.js',
  '/three/LICENSE.txt', '/title-LICENSE.txt', '/mono-LICENSE.txt',
  '/licenses.json', '/ASSET_LICENSES.md',
]) {
  routes.set(path, { data: readFileSync('public' + path), type: types[extname(path)] });
}
routes.set('/', routes.get('/index.html'));
for (const alias of ['/play', '/play/']) routes.set(alias, routes.get('/play/index.html'));

const check = process.argv.includes('--check');
const host = '127.0.0.1';
const server = createServer((req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  if (req.headers.host !== host + ':' + server.address().port) return res.writeHead(403).end();
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, {Allow: 'GET, HEAD'}).end();
  const file = routes.get(req.url.split('?')[0]);
  if (!file) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': file.type, 'Content-Length': file.data.length });
  res.end(req.method === 'GET' ? file.data : undefined);
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE'
    ? 'Port 4173 sedang dipakai. Hentikan server sebelumnya dengan Ctrl+C.'
    : error.message);
  process.exitCode = 1;
});
server.listen(check ? 0 : 4173, host, async () => {
  const url = 'http://' + host + ':' + server.address().port;
  if (!check) {
    console.log('Garis Senyap  /  ' + url + '/  /  Ctrl+C untuk berhenti');
    console.log('Auto  ·  F3 statistik  ·  F8 rekam 30 detik  ·  F9 simpan JSON');
    return;
  }
  try {
    for (const [path, file] of routes) {
      const result = await fetch(url + path);
      assert.equal(result.status, 200);
      assert.equal(result.headers.get('content-type'), file.type);
      assert.deepEqual(Buffer.from(await result.arrayBuffer()), file.data);
    }
    for (const path of ['/package.json', '/.git/config', '/%2e%2e/local.mjs'])
      assert.equal((await fetch(url + path)).status, 404);
    assert.equal((await fetch(url, { method: 'POST' })).status, 405);
    console.log('Loopback HTTP checks passed.');
  } finally {
    server.close();
  }
});
