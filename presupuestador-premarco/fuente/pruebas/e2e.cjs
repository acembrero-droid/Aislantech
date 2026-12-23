// Prueba de extremo a extremo con Playwright (Chromium).
// Sirve la raíz del repositorio:  python3 -m http.server 8765   (desde la carpeta del repositorio)
// y ejecuta:  node pruebas/e2e.cjs [ruta a un DXF]
const { chromium } = require('playwright');
const path = require('path');
const URL = process.env.URL || 'http://localhost:8765/presupuestador-premarco/index.html';
const SAL = path.join(__dirname, 'salida');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
  const errores = [];
  p.on('pageerror', e => errores.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|Failed to load resource/.test(m.text())) errores.push('console: ' + m.text()); });
  await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.goto(URL);
  await p.evaluate(() => window.PRESUPUESTADOR.listo);
  const ok = (c, m) => { console.log((c ? '✔ ' : '✘ ') + m); if (!c) process.exitCode = 1; };
  ok(await p.locator('#seccion svg').count() === 1, 'sección SVG dibujada');
  ok(await p.locator('#perfilVista svg').count() === 1, 'vista previa del perfil');
  ok(/Precio de esta línea/.test(await p.textContent('#precioLinea')), 'precio de la línea: ' + (await p.textContent('#precioLinea')).trim());
  ok(await p.locator('#planBarras .barra-fila').count() >= 1, 'plan de barras');
  await p.screenshot({ path: path.join(SAL, 'inicio.png'), fullPage: false });
  // cálculo térmico
  const t0 = Date.now();
  await p.click('#btnTermico');
  await p.waitForFunction(() => document.querySelector('#termKpis .kpi'), null, { timeout: 180000 });
  console.log('  térmica en ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s: ' + (await p.textContent('#termKpis')).replace(/\s+/g, ' ').trim());
  ok(!(await p.locator('#campo').isHidden()), 'campo de temperaturas dibujado');
  await p.locator('#campo').screenshot({ path: path.join(SAL, 'campo_con.png') });
  await p.check('input[name="campoVer"][value="sin"]', { force: true });
  await p.locator('#campo').screenshot({ path: path.join(SAL, 'campo_sin.png') });
  // añadir línea y segunda línea de 3 lados
  await p.click('#btnAnadir');
  await p.fill('#ancho', '900'); await p.fill('#alto', '2100'); await p.check('input[name="lados"][value="3"]', { force: true }); await p.fill('#cantidad', '3'); await p.fill('#referencia', 'Puerta balconera');
  await p.dispatchEvent('#form', 'change');
  await p.click('#btnAnadir');
  ok(await p.locator('table.lineas tr').count() >= 5, 'dos líneas en el presupuesto');
  console.log('  total: ' + (await p.textContent('table.lineas tr.total')).replace(/\s+/g, ' ').trim());
  // vistas 3D
  for (const v of ['hueco', 'escuadra', 'fijacion', 'esquina']) { await p.selectOption('#vista3d', v); await p.waitForTimeout(300); await p.locator('#visor').screenshot({ path: path.join(SAL, `3d_${v}.png`) }); }
  // descargas
  for (const [btn, ext] of [['#btnDxf', '.dxf'], ['#btnStlEsc', '.stl'], ['#btnStlFij', '.stl'], ['#btnExportar', '.json']]) {
    const [d] = await Promise.all([p.waitForEvent('download'), p.click(btn)]);
    const f = path.join(SAL, d.suggestedFilename()); await d.saveAs(f);
    ok(d.suggestedFilename().endsWith(ext), 'descarga ' + d.suggestedFilename());
  }
  // DXF del cliente
  const dxf = process.argv[2];
  if (dxf) {
    await p.setInputFiles('#fichDxf', dxf);
    await p.waitForFunction(() => /DXF del cliente/.test(document.querySelector('#perfilInfo').textContent), null, { timeout: 10000 });
    ok(true, 'DXF subido: ' + (await p.textContent('#perfilInfo')).replace(/\s+/g, ' ').trim());
  }
  await p.screenshot({ path: path.join(SAL, 'final.png'), fullPage: true });
  ok(errores.length === 0, 'sin errores en la consola' + (errores.length ? ': ' + errores.join(' | ') : ''));
  await b.close();
})();
