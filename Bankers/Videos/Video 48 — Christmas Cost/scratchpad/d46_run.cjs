// usage: node run.js <webroot> <page.html?query> <out.png|-> [w] [h] [timeoutSec]
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const [root, pageQ, out, W = '1080', H = '1920', TO = '900'] = process.argv.slice(2);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.fbx': 'application/octet-stream', '.glb': 'model/gltf-binary', '.json': 'application/json' };

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url.startsWith('/save?')) {
    const name = decodeURIComponent(req.url.slice(6));
    const chunks = [];
    req.on('data', c => chunks.push(c));
    req.on('end', () => {
      const buf = Buffer.concat(chunks);
      fs.mkdirSync(path.dirname(name), { recursive: true });
      fs.writeFileSync(name, buf);
      console.log('saved', name, buf.length);
      res.end('ok');
    });
    return;
  }
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (err, data) => {
    if (err) { res.statusCode = 404; res.end(); return; }
    res.setHeader('Content-Type', types[path.extname(p)] || 'application/octet-stream');
    res.end(data);
  });
});

server.listen(0, async () => {
  const port = server.address().port;
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: +W, height: +H } });
  page.on('console', m => console.log('[page]', m.text()));
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${port}/${pageQ}`);
  try {
    await page.waitForFunction('window.__done === true', null, { timeout: +TO * 1000, polling: 500 });
  } catch (e) { console.log('TIMEOUT', e.message); }
  console.log('elapsed', ((Date.now() - t0) / 1000).toFixed(1), 's');
  if (out && out !== '-') {
    const el = await page.$('canvas');
    await (el || page).screenshot({ path: out });
    console.log('wrote', out);
  }
  await browser.close();
  server.close();
});
