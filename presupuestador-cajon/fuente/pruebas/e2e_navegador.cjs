const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [,, page_path, outdir] = process.argv;
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 }, acceptDownloads: true, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await p.goto('file://' + page_path);
  await p.waitForTimeout(1200);
  await p.screenshot({ path: outdir + '/inicial.png', fullPage: true });
  const est = () => p.evaluate(() => { const e = PRESUPUESTADOR.estado(); return { P: e.sec.P, L: e.sec.L, D: e.sec.rollo.D, total: e.pre.total, unidad: e.pre.unidad, vol: +e.pre.medidas.volEPS.toFixed(5), lt: e.pre.medidas.longitud }; });
  console.log('inicial', JSON.stringify(await est()), 'hash', (await p.evaluate(() => location.hash)));
  // cambiar medidas
  await p.fill('#ancho', '1800'); await p.fill('#apoyoIzq', '100'); await p.fill('#apoyoDer', '60');
  await p.click('#optP label:has-text("270")'); await p.click('#optL label:has-text("25")'); await p.click('#optT label:has-text("9")');
  await p.waitForTimeout(500);
  console.log('cambiado', JSON.stringify(await est()));
  await p.screenshot({ path: outdir + '/cambiado.png', fullPage: true });
  // corte 3D
  await p.click('#optP label:has-text("250")'); await p.click('#optL label:has-text("45")'); await p.click('#optT label:has-text("15")');
  await p.check('#corte'); await p.fill('#posCorte', '30'); await p.dispatchEvent('#posCorte', 'input'); await p.waitForTimeout(600);
  await p.locator('#visor').screenshot({ path: outdir + '/corte.png' });
  await p.uncheck('#corte'); await p.waitForTimeout(300);
  await p.locator('#visor').screenshot({ path: outdir + '/visor.png' });
  // 210 deshabilita 35/45 y cambia a 25 automáticamente (estaba en 45)
  await p.click('#optP label:has-text("210")'); await p.waitForTimeout(300);
  console.log('auto L ->', (await est()).L, 'toast:', await p.textContent('#toast'));
  const dis = await p.$$eval('input[name=L]', rs => rs.map(r => r.value + ':' + (r.disabled ? 'off' : 'on')));
  console.log('P=210 opciones L', dis);
  await p.click('#optL label:has-text("25")');
  // error de validación
  await p.fill('#ancho', '50'); await p.waitForTimeout(200);
  console.log('error', await p.textContent('#errores'), 'dxf disabled', await p.isDisabled('#btnDxf'));
  await p.screenshot({ path: outdir + '/error.png' });
  await p.fill('#ancho', '1200'); await p.waitForTimeout(300);
  // DXF
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btnDxf')]);
  const f = outdir + '/' + dl.suggestedFilename(); await dl.saveAs(f);
  console.log('dxf', dl.suggestedFilename(), fs.statSync(f).size);
  // enlace: recargar con hash conserva
  const url = p.url(); const p2 = await ctx.newPage(); await p2.goto(url); await p2.waitForTimeout(800);
  console.log('recarga hash', JSON.stringify(await p2.evaluate(() => { const e = PRESUPUESTADOR.estado(); return [e.cfg.ancho, e.cfg.P, e.cfg.L, e.cfg.testero]; })));
  // modo interno
  await p2.goto(url.replace('index.html', 'index.html?modo=interno')); await p2.waitForTimeout(800);
  await p2.locator('#presupuesto').screenshot({ path: outdir + '/interno.png' });
  // impresión ficha
  await p.evaluate(() => { window.print = () => {}; }); await p.click('#btnFicha'); await p.emulateMedia({ media: 'print' });
  await p.screenshot({ path: outdir + '/ficha.png', fullPage: true }); await p.emulateMedia({ media: 'screen' });
  // móvil
  const m = await b.newPage({ viewport: { width: 390, height: 844 } }); await m.goto(url); await m.waitForTimeout(800);
  await m.screenshot({ path: outdir + '/movil.png', fullPage: true });
  console.log('ERRORES:', errs.length ? errs : 'ninguno');
  await b.close();
})();
