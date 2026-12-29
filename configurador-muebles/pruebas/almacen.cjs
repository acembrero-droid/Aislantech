// Recorrido de los retales: node pruebas/almacen.cjs [carpeta para capturas]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..', '..'), out = process.argv[2], T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => { let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); });
let mal = 0; const ok = (c, t) => { console.log(c ? 'ok' : 'FALLO:', t); if (!c) mal++; };
srv.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1300, height: 900 }, acceptDownloads: true }), er = []; p.setDefaultTimeout(9000);
  p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && !/favicon|404/.test(m.text()) && er.push(m.text())); p.on('dialog', d => d.accept());
  const base = `http://localhost:${srv.address().port}/configurador-muebles/`, uds = () => p.evaluate(() => JSON.parse(localStorage.getItem('aislantech-muebles-retales')).retales.reduce((s, r) => s + r.uds, 0)), euros = async s => parseFloat((await p.textContent(s)).replace(/[^\d,]/g, '').replace(',', '.'));
  try {
    await p.goto(base); await p.waitForSelector('#visor canvas'); await p.click('#aPres'); const mats = await p.evaluate(() => { const e = JSON.parse(localStorage.getItem('aislantech-muebles-presupuesto')).lineas[0].e; return Object.values(e.mat); });
    await p.goto(base + 'presupuesto.html'); await p.waitForSelector('#lineas li'); const t0 = await euros('#pBase'); ok((await p.textContent('#retInfo')).includes('No hay retales'), 'sin retales lo dice');
    await p.click('text=Almacén de retales'); await p.waitForSelector('#alta');
    for (const m of mats) for (const [l, a, u] of [[1200, 1000, 2], [2050, 620, 2]]) { await p.selectOption('#r_dec', m.d); await p.selectOption('#r_g', String(m.g)); await p.fill('#r_l', String(l)); await p.fill('#r_a', String(a)); await p.fill('#r_uds', String(u)); await p.fill('#r_s', 'Estante 3'); await p.click('#alta .primary'); }
    const n0 = await uds(); ok(n0 === mats.length * 4, `${n0} retales añadidos`); await p.reload(); ok(await p.locator('#lista tr').count() > 0, 'siguen al recargar');
    await p.fill('#busca', 'estante 2050'); ok(await p.locator('#lista tr').count() > 0 && (await p.locator('#lista td.num').allTextContents()).every(t => t.startsWith('2050')), 'buscar'); await p.fill('#busca', ''); if (out) await p.screenshot({ path: `${out}/alm.png` });
    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#baja')]), csv = await d.path(); await p.setInputFiles('#sube', { name: 'r.csv', mimeType: 'text/csv', buffer: Buffer.from('acabado;grueso;largo;ancho\nNada;19;1;1') }); await p.waitForSelector('#mal:not([hidden])'); ok(await uds() === n0, 'un CSV malo no cambia nada');
    await p.setInputFiles('#sube', { name: 'r.csv', mimeType: 'text/csv', buffer: fs.readFileSync(csv) }); await p.waitForFunction(() => document.querySelector('#msg').textContent === 'Retales cargados.'); ok(await uds() === n0, 'CSV de ida y vuelta');
    await p.goto(base + 'presupuesto.html'); await p.waitForSelector('#ahorroRet:not([hidden])'); const t1 = await euros('#pBase'), a = await euros('#ahorroRet').catch(() => 0); ok(t1 < t0, `con retales ${t1} €, sin ellos ${t0} €`);
    await p.uncheck('#usaRet'); ok(await euros('#pBase') === t0, 'sin usar retales vuelve al precio inicial'); await p.check('#usaRet'); const rot = await p.locator('#corte figcaption').allTextContents(), n = rot.filter(t => /^Retal R\d+ · .* · Estante 3$/.test(t)).length; ok(n > 0, `${n} retales en el plano, con su sitio`);
    if (out) await p.screenshot({ path: `${out}/ret-pres.png`, fullPage: true });
    const [x] = await Promise.all([p.waitForEvent('download'), p.click('#dCorte')]); ok(/ - Retal R\d+/.test(fs.readFileSync(await x.path(), 'latin1')), 'DXF nombra el retal');
    await p.goto(base + 'etiquetas.html'); await p.waitForSelector('.etq'); ok((await p.locator('.e1 span').allTextContents()).some(t => /^Retal R\d+$/.test(t)), 'etiqueta nombra el retal'); await p.goto(base + 'presupuesto.html'); await p.waitForSelector('#corte svg');
    const plano = await p.innerHTML('#corte'), s = await p.locator('#sobra tr').count(); await p.click('#cortado'); await p.waitForSelector('#corteInfo.info'); ok(await uds() === n0 - n + s, `cortado: −${n} usados, +${s} sobrantes`); ok(await p.innerHTML('#corte') === plano, 'el plano no cambia al cortar'); await p.reload(); await p.waitForSelector('#corteInfo.info'); ok(await p.innerHTML('#corte') === plano, 'ni al recargar');
    await p.locator('[data-k=uds]').fill('2'); await p.locator('[data-k=uds]').press('Tab'); ok(await p.locator('#corteInfo.aviso').count() === 1, 'avisa si cambia después de cortar'); await p.locator('[data-k=uds]').fill('1'); await p.locator('[data-k=uds]').press('Tab'); ok(await p.locator('#corteInfo.info').count() === 1, 'y deja de avisar si se restaura');
    await p.click('#descorta'); await p.waitForSelector('#cortado:not([hidden])'); ok(await uds() === n0 && await p.innerHTML('#corte') === plano, 'deshacer lo deja como estaba');
    await p.goto(base + 'almacen.html'); const f = await p.locator('#lista tr').count(); await p.locator('[data-a=quita]').first().click(); ok(await p.locator('#lista tr').count() === f - 1, 'quitar un retal');
    await p.setViewportSize({ width: 390, height: 844 }); ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'el móvil no desborda'); if (out) await p.screenshot({ path: `${out}/alm-movil.png` });
  } catch (e) { console.log('FALLO:', e.message.slice(0, 400)); mal++; }
  ok(!er.length, 'sin errores de consola ' + er.join(' | ')); await b.close(); srv.close(); process.exit(mal ? 1 : 0);
});
