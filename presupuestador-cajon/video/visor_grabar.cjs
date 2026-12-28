const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const D = __dirname, OUT = process.argv[2], DSF = +(process.argv[3] || 1.5), SOLO = process.argv[4];
const T3 = path.join(__dirname, '../fuente/node_modules/three/build/');   // three.js del propio presupuestador (npm install en fuente/)
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: DSF });
  p.on('console', m => console.log('consola', m.text())); p.on('pageerror', e => console.log('ERROR', e.message));
  await p.route('https://visor.local/**', r => { const n = new URL(r.request().url()).pathname.slice(1);
    const f = [path.join(D, n), path.join(D, 'bim', n), path.join(T3, n)].find(fs.existsSync);
    r.fulfill({ body: fs.readFileSync(f), contentType: n.endsWith('.js') ? 'text/javascript' : n.endsWith('.json') ? 'application/json' : 'text/html; charset=utf-8' }); });
  await p.goto('https://visor.local/visor.html'); await p.waitForFunction(() => window.listo, null, { timeout: 60000 });
  fs.mkdirSync(OUT, { recursive: true }); const lista = [];
  for (const [modo, dur] of [['dxf', 6.6], ['bim', 7.5]]) {
    if (SOLO && SOLO !== modo) continue;
    const ts = SOLO ? [1, 2.2, 3.5, 4.8, 6.2] : Array.from({ length: Math.round(dur * 30 / 1.15) }, (_, i) => i * 1.15 / 30);
    for (const [i, t] of ts.entries()) { await p.evaluate(([m, t]) => window.pinta(m, t), [modo, t]);
      const f = path.join(OUT, `${modo}_${String(i).padStart(4, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 92 }); lista.push(f); }
  }
  fs.writeFileSync(path.join(OUT, 'lista.json'), JSON.stringify(lista)); console.log(lista.length, 'fotogramas'); await b.close(); })();
