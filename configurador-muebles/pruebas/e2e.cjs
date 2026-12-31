// Prueba en navegador: node pruebas/e2e.cjs [carpeta de capturas]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..', '..'), out = process.argv[2];
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml' };
const s = http.createServer((q, r) => { let f = path.join(raiz, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(raiz) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
const ok = (c, t) => { if (!c) throw new Error('FALLO: ' + t); console.log('ok', t); };
s.listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); let fallo = 0;
  try {
    const p = await b.newPage({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true }), err = [];
    p.setDefaultTimeout(8000); await p.route(/fonts\.g/, r => r.abort()); p.on('pageerror', e => err.push(e.message)); p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && err.push(m.text())); p.on('dialog', d => d.accept());
    const u = `http://localhost:${s.address().port}/configurador-muebles/`, foto = n => out && p.screenshot({ path: `${out}/${n}.png` });
    await p.goto(u); await p.waitForSelector('#visor canvas'); await p.waitForTimeout(600); await foto('1-inicio');
    const total = () => p.textContent('#pTitular'), t0 = await total(); ok(/€/.test(t0), 'precio inicial ' + t0);
    const cota = async (k, v) => { await p.click(`button[data-k="${k}"]`); await p.fill('input.cota3', v); await p.press('input.cota3', 'Enter'); await p.waitForTimeout(120); if (await p.locator('input.cota3').count()) throw new Error('FALLO: el campo sigue abierto tras Intro'); return p.textContent(`button[data-k="${k}"]`); };
    ok(await p.locator('button.cota3:visible').count() === await p.locator('button.cota3').count(), 'cotas visibles: ' + await p.locator('button.cota3:visible').count() + ' de ' + await p.locator('button.cota3').count());
    ok(await cota('col-0', '700') === '700', 'cota de columna'); ok(await p.inputValue('#c_ancho') === '700', 'el panel se actualiza'); ok(await cota('sec-0-0', '450,5') === '450,5', 'cota de sección'); ok(await cota('int-1-0-0', '150') === '150', 'cota de cajón'); ok(await cota('zocalo', '100') === '100', 'cota de zócalo'); ok(await cota('fondo', '580') === '580', 'cota general');
    ok(await cota('col-0', '5000') === '700' && /No se ha cambiado/.test(await p.textContent('#msg')), 'medida imposible rechazada'); await p.click('button[data-k="alto"]'); await p.fill('input.cota3', '999'); await p.press('input.cota3', 'Escape'); ok(await p.inputValue('#m_alto') === '2080', 'Escape cancela'); await foto('10-cotas');
    await p.click('#nuevo'); await p.waitForTimeout(200); await p.selectOption('#v_cotas', '1');
    await p.click('#visor canvas', { position: { x: 480, y: 330 } }); ok(await p.locator('#ficha h3').count(), 'pulsar en 3D elige: ' + await p.textContent('#ficha h3')); await foto('2-pieza');
    const c0 = await p.locator('.canto.si').count(); await p.locator('[data-canto="u0"]').press('Enter'); ok(await p.locator('.canto.si').count() !== c0, 'canto individual');
    await p.click('#giraVeta'); await p.waitForTimeout(300); await foto('3-veta-girada'); await p.click('#restaura');
    await p.fill('#v_abrir', '100'); await p.check('#v_mec'); await p.waitForTimeout(400); out && await p.locator('.view').screenshot({ path: `${out}/4-abierto.png` });
    await p.fill('#v_abrir', '0'); await p.uncheck('#v_frentes'); await p.fill('#v_explotar', '60'); await p.waitForTimeout(400); out && await p.locator('.view').screenshot({ path: `${out}/5-separado.png` }); await p.fill('#v_explotar', '0'); await p.check('#v_frentes');
    await p.click('#colMas'); await p.fill('#m_ancho', '2400'); await p.locator('#m_ancho').press('Tab'); ok(await p.locator('#cols [data-col]').count() === 3, 'añade columna');
    await p.selectOption('#z_tipo', 'patas'); await p.fill('#z_alto', '120'); await p.locator('#z_alto').press('Tab'); await p.selectOption('#d_frente', 'nogal-slow'); ok(await total() !== t0, 'el precio cambia: ' + await total());
    await p.click('[data-t=despiece]'); for (const id of ['dCsv', 'dDxf']) { const [d] = await Promise.all([p.waitForEvent('download'), p.click('#' + id)]); if (out) await d.saveAs(`${out}/${d.suggestedFilename()}`); ok(fs.statSync(await d.path()).size > 500, 'descarga ' + d.suggestedFilename()); }
    await p.click('[data-t=corte]'); await p.locator('#corte').scrollIntoViewIfNeeded(); out && await p.screenshot({ path: `${out}/6-corte.png`, fullPage: true });
    await p.click('[data-t=precio]'); out && await p.screenshot({ path: `${out}/7-precio.png`, fullPage: true });
    const antes = await total(); await p.click('#abreAj'); await p.fill('[data-aj=recargo]', '50'); await p.locator('[data-aj=recargo]').press('Tab'); await p.fill('[data-he="9"]', '3.5'); await p.locator('[data-he="9"]').press('Tab'); ok(await total() !== antes, 'los ajustes cambian el precio: ' + await total()); await foto('9-ajustes');
    const csv = 'nombre;grueso;largo;ancho;precio_plancha;veta\n' + [10, 16, 19].map(g => `Mi roble;${g};2850;2100;100;si`).join('\n');
    await p.setInputFiles('#catSube', { name: 'mal.csv', mimeType: 'text/csv', buffer: Buffer.from('nombre;grueso\nx;1') }); await p.waitForSelector('#catError:visible'); ok(/Faltan columnas/.test(await p.textContent('#catError')), 'CSV malo rechazado');
    await p.setInputFiles('#catSube', { name: 'c.csv', mimeType: 'text/csv', buffer: Buffer.from(csv) }); await p.waitForFunction(() => /tu catálogo/.test(document.querySelector('#catInfo').textContent)); ok(await p.locator('#d_cuerpo option').count() === 1, 'catálogo propio cargado');
    await p.click('#catBase'); await p.click('#ajCierra'); await p.selectOption('#d_frente', 'nogal-slow');
    const enl = await p.evaluate(() => localStorage.getItem('aislantech-muebles')); const h = Buffer.from(enl).toString('base64url');
    const q = await b.newPage({ viewport: { width: 390, height: 844 } }); await q.route(/fonts\.g/, r => r.abort()); await q.goto(u + '#c=' + h); await q.waitForSelector('#visor canvas'); await q.waitForTimeout(500);
    ok(await q.inputValue('#m_ancho') === '2400', 'el enlace reproduce el diseño'); out && await q.screenshot({ path: `${out}/11-movil-cotas.png` }); ok(await q.locator('button.cota3:visible').count() === await q.locator('button.cota3').count(), 'en el móvil también se ven todas las cotas'); ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'móvil sin desbordar'); out && await q.screenshot({ path: `${out}/8-movil.png`, fullPage: true });
    { const w = await b.newPage({ viewport: { width: 1440, height: 1000 } }); w.setDefaultTimeout(8000); w.on('pageerror', e => err.push(e.message)); await w.route(/fonts\.g/, r => r.abort()); await w.goto(u); await w.waitForSelector('#visor canvas'); await w.click('#nuevo').catch(() => {});
      const pon = async (k, v) => { await w.fill(k, v); await w.locator(k).press('Tab'); }; await w.selectOption('#corredera', '2'); await w.selectOption('#led', 'laterales'); await pon('#r_izq', '60'); await pon('#r_sup', '100');
      ok(await w.locator('#c_puerta').isDisabled(), 'con correderas no se elige puerta por columna'); await w.click('[data-t=despiece]'); const d = await w.textContent('#despiece'); ok(/Corredera 1/.test(d) && /Remate izquierdo/.test(d) && /Remate superior/.test(d), 'correderas y remates en el despiece');
      await w.click('button[data-k="remate-izq"]'); await w.fill('input.cota3', '75'); await w.press('input.cota3', 'Enter'); await w.waitForTimeout(150); ok(await w.inputValue('#r_izq') === '75', 'el remate se cambia desde el 3D');
      await w.click('#despiece tbody tr:has-text("Lateral")'); ok(/ranura LED/.test(await w.textContent('#ficha')) && /canal de cable/.test(await w.textContent('#ficha')), 'mecanizado del LED en la ficha'); await w.fill('#v_abrir', '100');
      await w.reload(); await w.waitForSelector('#visor canvas'); ok(await w.inputValue('#corredera') === '2' && await w.inputValue('#led') === 'laterales' && await w.inputValue('#r_izq') === '75', 'se guarda'); { const n = async t => { await w.click('[data-t=despiece]'); await w.click(`#despiece tbody tr:has-text("${t}")`); return /ranura LED/.test(await w.textContent('#ficha')); }; await w.selectOption('#ledLado', 'der'); ok(!await n('Lateral izquierdo') && await n('Lateral derecho'), 'luz solo en el lado derecho'); await w.selectOption('#led', 'no'); ok(await w.locator('#ledLado').isDisabled(), 'sin luz no se elige lado'); } await w.close(); await p.bringToFront(); }
    await p.fill('#m_ancho', '5000'); await p.locator('#m_ancho').press('Tab'); ok(/no sale de ninguna plancha/.test(await p.textContent('#avisos')), 'avisa si no cabe en plancha');
    ok(!err.length, 'sin errores de consola ' + err.join(' | '));
  } catch (e) { fallo = 1; console.error(e.message); } finally { await b.close(); s.close(); process.exitCode = fallo; }
});
