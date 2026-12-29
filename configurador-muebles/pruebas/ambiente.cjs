// Prueba en navegador de la vista en ambiente: node pruebas/ambiente.cjs [carpeta de capturas]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..', '..'), out = process.argv[2], T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
const s = http.createServer((q, r) => { let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(raiz) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const ok = (c, t) => { if (!c) throw new Error('FALLO: ' + t); console.log('ok', t); };
s.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); let fallo = 0; const err = [], base = `http://localhost:${s.address().port}/configurador-muebles/`;
  const abre = async (op, sinTrazador) => { const c = await b.newContext({ acceptDownloads: true, ...op }), p = await c.newPage(); p.setDefaultTimeout(25000); p.on('pageerror', e => err.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && err.push(m.text())); await p.route(/fonts\.g/, r => r.abort()); if (sinTrazador) await p.route(/pathtracer/, r => r.abort()); return p; };
  try {
    // sin trazador: comprueba el panel y que hay alternativa
    const p = await abre({ viewport: { width: 1440, height: 900 } }, true), espera = q => q.waitForFunction(() => /vista rápida/.test(document.querySelector('#estado').textContent));
    await p.goto(base); await p.waitForSelector('#visor canvas'); await p.fill('#m_ancho', '1800'); await p.locator('#m_ancho').press('Tab'); await p.click('#ambiente'); await p.waitForURL(/ambiente\.html#c=/); await espera(p);
    ok(/1800 × 2080 × 600/.test(await p.textContent('#medidas')), 'llega el mismo mueble'); const pix = () => p.evaluate(() => { const c = document.createElement('canvas'); c.width = 80; c.height = 50; const g = c.getContext('2d'); g.drawImage(document.querySelector('#visor canvas'), 0, 0, 80, 50); return [...g.getImageData(0, 0, 80, 50).data]; }), dif = (x, y) => x.reduce((t, v, i) => t + Math.abs(v - y[i]), 0) / x.length;
    let antes = await pix(); ok(new Set(antes).size > 60, 'la escena se dibuja'); out && await p.screenshot({ path: `${out}/amb-escritorio.png` });
    for (const [id, v] of [['#a_luz', 'noche'], ['#a_suelo', 'cemento'], ['#a_sala', 'vestidor'], ['#a_pos', 'derecha']]) { await p.selectOption(id, v); await p.waitForTimeout(900); const d = await pix(); ok(dif(antes, d) > 1, `${id} = ${v} cambia la imagen`); antes = d; }
    await p.fill('#a_abrir', '100'); await p.waitForTimeout(900); ok(dif(antes, await pix()) > .5, 'abre puertas'); await p.click('#a_pared [data-c="#6f6a66"]'); await p.waitForTimeout(700); ok(await p.getAttribute('#a_pared [data-c="#6f6a66"]', 'aria-pressed') === 'true', 'color de pared');
    await p.fill('#a_techo', '2000'); await p.locator('#a_techo').press('Tab'); await p.waitForTimeout(700); ok(/no cabe/.test(await p.textContent('#nota')), 'avisa si el mueble no cabe');
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#descarga')]); ok(/\.jpg$/.test(d.suggestedFilename()) && fs.statSync(await d.path()).size > 10000, 'descarga ' + d.suggestedFilename());
    await p.reload(); await espera(p); ok(await p.inputValue('#a_sala') === 'vestidor', 'recuerda el ambiente'); await p.click('#volver'); await p.waitForFunction(() => document.querySelector('#m_ancho')?.value); ok(await p.inputValue('#m_ancho') === '1800', 'vuelve al configurador con el mismo mueble');
    const m = await abre({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, true); await m.goto(base + 'ambiente.html'); await espera(m); ok(await m.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'el móvil no desborda'); out && await m.screenshot({ path: `${out}/amb-movil.png` });
    // con trazador, en pequeño: sin tarjeta gráfica es muy lento
    const t = await abre({ viewport: { width: 1300, height: 800 } }); await t.goto(base + 'ambiente.html'); await t.addStyleTag({ content: '.amb #visor{width:260px;height:170px;min-height:0}' }); await t.waitForFunction(() => +document.querySelector('#visor').dataset.pasadas >= 4, null, { timeout: 60000, polling: 400 }); ok(true, 'trazado de rayos en marcha');
    ok(!err.length, 'sin errores de consola ' + err.join(' | '));
  } catch (e) { console.error(e.message, err); fallo = 1; }
  await b.close(); s.close(); process.exit(fallo);
});
