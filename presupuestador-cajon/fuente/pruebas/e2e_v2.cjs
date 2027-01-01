// Prueba de extremo a extremo de la versión multilínea.
// Uso: node pruebas/e2e_v2.cjs <url de presupuestador-cajon/index.html> <carpeta de salida>
// La URL debe servirse por HTTP con «Aislantherm v2.html» en la carpeta padre (como en aislantech.es).
const { chromium } = require('playwright');
const fs = require('fs');
const ok = (c, t) => { console.log((c ? 'OK  ' : 'FALLO ') + t); if (!c) process.exitCode = 1; };
(async () => {
  const [, , url, out] = process.argv;
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 1500, height: 1300 }, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await ctx.route(/fonts\.(googleapis|gstatic)|cdnjs|cloudflareinsights|workers\.dev/, r => r.abort());   // el Worker solo admite el origen aislantech.es
  await p.goto(url); await p.waitForTimeout(1200);
  const lineas = () => p.evaluate(() => PRESUPUESTADOR.lineas());
  ok(await p.isVisible('#lineas >> text=Todavía no hay líneas'), 'presupuesto vacío al empezar');

  // La placa de yeso nunca se cobra (solo cálculo); la lámina acústica sí
  const sinYeso = await p.evaluate(() => PRESUPUESTADOR.estado().pre.lineas.every(l => !/yeso/i.test(l.concepto)) && PRESUPUESTADOR.estado().cfg.pyl);
  ok(sinYeso, 'placa de yeso marcada pero sin línea de precio');
  const u0 = await p.evaluate(() => PRESUPUESTADOR.estado().pre.unidad);
  await p.selectOption('#lamina', '4'); await p.waitForTimeout(300);
  const lam = await p.evaluate(() => { const e = PRESUPUESTADOR.estado(); return { u: e.pre.unidad, l: e.pre.lineas.find(l => /Lámina acústica/.test(l.concepto)), pieza: e.sec.piezas.some(p => p.id === 'laminaAcustica') }; });
  ok(lam.pieza && lam.l && lam.l.cant > 0.2 && lam.u > u0, `lámina acústica 4 mm: pieza + ${lam.l && lam.l.cant.toFixed(3)} m² · ${u0} → ${lam.u} €/ud`);
  await p.selectOption('#lamina', '0'); await p.waitForTimeout(200);
  // Atenuación acústica de referencia (con aviso)
  const ac = (await p.textContent('#acustica')).replace(/\s+/g, ' ');
  ok(/≈ 37 dB/.test(ac) && /Solo como referencia/.test(ac) && /no sustituye/.test(ac), 'acústica: ' + ac.slice(0, 60));
  await p.uncheck('#pyl'); await p.waitForTimeout(200);
  ok(/no estimable/.test(await p.textContent('#acustica')), 'acústica sin placa ni lámina: no estimable');
  await p.check('#pyl'); await p.waitForTimeout(200);
  // Placas de yeso: 2 × 15 mm acústicas de alta densidad (no se cobran; cambian la térmica y la acústica)
  const pre0 = await p.evaluate(() => PRESUPUESTADOR.estado().pre.unidad);
  await p.selectOption('#pylCapas', '2'); await p.selectOption('#pylEspesor', '15'); await p.selectOption('#pylTipo', 'acustica'); await p.waitForTimeout(300);
  const pl = await p.evaluate(() => ({ u: PRESUPUESTADOR.estado().pre.unidad, c: PRESUPUESTADOR.estado().cfg, ac: document.getElementById('acustica').textContent, svg: document.querySelectorAll('#seccion rect[fill="url(#tramaPyl)"]').length }));
  ok(pl.u === pre0 && pl.c.pylCapas === 2 && pl.c.pylEspesor === 15 && pl.c.pylTipo === 'acustica' && /≈ 46 dB/.test(pl.ac) && pl.svg === 2, `2 placas acústicas de 15 mm: precio igual (${pl.u}), Dn,e,A ≈ 46, 2 placas en la sección`);
  await p.uncheck('#pyl'); await p.waitForTimeout(150);
  ok(await p.isDisabled('#pylCapas'), 'opciones de placa desactivadas sin placa');
  await p.check('#pyl'); await p.selectOption('#pylCapas', '1'); await p.selectOption('#pylEspesor', '12.5'); await p.selectOption('#pylTipo', 'estandar'); await p.waitForTimeout(200);
  // Línea 1: catálogo 250/45
  await p.fill('#referencia', 'V-01 salón'); await p.fill('#cantidad', '3');
  await p.click('#btnAnadir'); await p.waitForTimeout(300);
  // Línea 2: catálogo 270/25 ancho 1800
  await p.click('#optP label:has-text("270")'); await p.click('#optL label:has-text("25")');
  await p.fill('#ancho', '1800'); await p.fill('#referencia', 'V-02 dormitorio'); await p.fill('#cantidad', '2');
  await p.click('#btnAnadir'); await p.waitForTimeout(300);
  // Línea 3: personalizada 280/60/280
  await p.click('.seg label:has-text("personalizadas")'); await p.waitForTimeout(200);
  ok(await p.isVisible('#secPersonal') && !(await p.isVisible('#secCatalogo')), 'cambio a medidas personalizadas');
  ok(await p.inputValue('#Pp') === '270', 'personalizada parte de la sección actual (P=270)');
  await p.fill('#Pp', '280'); await p.fill('#Lp', '60'); ok(await p.inputValue('#Hp') === '280', 'a medida: la altura sube con la profundidad (280)');
  await p.fill('#Hp', '240'); await p.waitForTimeout(400); const h1 = await p.evaluate(() => { const s = PRESUPUESTADOR.estado().sec; return [s.P, s.H]; }); await p.fill('#Pp', '270');
  ok(h1.join() === '280,240' && await p.inputValue('#Hp') === '240' && /se recomiendan 270 mm/.test(await p.textContent('#alturaAuto')), 'a medida: la altura escrita se respeta aunque cambie la profundidad');
  await p.fill('#Hp', '400'); await p.waitForTimeout(300); ok(await p.isDisabled('#btnAnadir') && /altura/i.test(await p.textContent('#errores')), 'altura 400 rechazada en la serie estándar');
  await p.click('#btnAlturaAuto'); await p.fill('#Pp', '280'); ok(await p.inputValue('#Hp') === '280', 'la altura recomendada vuelve con un botón'); await p.fill('#referencia', 'V-03 a medida'); await p.fill('#cantidad', '1');
  await p.waitForTimeout(400);
  const e3 = await p.evaluate(() => { const e = PRESUPUESTADOR.estado(); return { P: e.sec.P, L: e.sec.L, H: e.sec.H, D: e.sec.rollo.D, cat: e.sec.catalogo }; });
  ok(e3.P === 280 && e3.L === 60 && e3.H === 280 && e3.D === 205 && e3.cat === false, 'geometría personalizada ' + JSON.stringify(e3));
  await p.screenshot({ path: out + '/personalizada.png', fullPage: true });
  // validación: profundidad fuera de límites; por debajo de 200 mm la altura se queda en el mínimo
  await p.fill('#Pp', '190'); ok(await p.inputValue('#Hp') === '200', 'profundidad 190: altura mínima 200');
  await p.fill('#Pp', '500'); await p.waitForTimeout(200);
  ok(await p.isDisabled('#btnAnadir') && (await p.textContent('#errores')).length > 0, 'P=500 rechazada: ' + (await p.textContent('#errores')).replace(/\s+/g, ' ').slice(0, 90));
  await p.fill('#Pp', '280'); await p.waitForTimeout(200);
  await p.click('#btnAnadir'); await p.waitForTimeout(300);
  let L = await lineas();
  ok(L.length === 3, '3 líneas añadidas');
  const filas = await p.$$eval('#lineas table tr', trs => trs.map(t => t.innerText.replace(/\s+/g, ' ').trim()));
  console.log(filas.join('\n'));
  const totalTxt = await p.textContent('#lineas tr.total');
  ok(/TOTAL/.test(totalTxt), 'total presupuesto: ' + totalTxt.replace(/\s+/g, ' '));

  // Térmica del editor (línea 3 sigue en el editor)
  const t0 = Date.now();
  await p.click('#btnTermico');
  await p.waitForFunction(() => !document.getElementById('btnTermico').disabled && document.querySelector('#termKpis .kpi'), null, { timeout: 120000 });
  console.log('cálculo térmico', ((Date.now() - t0) / 1000).toFixed(1), 's ·', (await p.textContent('#termKpis')).replace(/\s+/g, ' '));
  ok(await p.isVisible('#campo'), 'campo de temperaturas pintado');
  await p.locator('#campo').screenshot({ path: out + '/campo.png' });
  await p.screenshot({ path: out + '/termico.png', fullPage: true });
  L = await lineas();
  ok(L[2].termico && L[2].termico.U > 0, 'la línea 3 recibe U=' + (L[2].termico && L[2].termico.U.toFixed(3)));

  // Calcular todas
  await p.click('#btnTermTodas');
  await p.waitForFunction(() => PRESUPUESTADOR.lineas().every(l => l.termico), null, { timeout: 240000 });
  L = await lineas();
  console.log('U/fRsi:', L.map(l => `${l.cfg.referencia}: U ${l.termico.U.toFixed(3)} fRsi ${l.termico.fRsi.toFixed(3)}`).join(' | '));
  ok(L.every(l => l.termico.convergido), 'todas convergen');

  // Editar línea 2: cambiar material y testero
  await p.click('#lineas button[data-acc=editar][data-i="1"]'); await p.waitForTimeout(400);
  ok(await p.isVisible('#modoEdicion') && (await p.textContent('#btnAnadir')).includes('línea 2'), 'modo edición línea 2');
  ok(await p.inputValue('#ancho') === '1800', 'editor carga la línea 2');
  await p.selectOption('#material', 'eps'); await p.click('#btnAnadir'); await p.waitForTimeout(300);
  L = await lineas();
  ok(L[1].cfg.material === 'eps' && L.length === 3, 'línea 2 actualizada sin añadir otra');
  ok(!L[1].termico || L[1].termico.clave !== undefined, 'térmica de la línea 2 invalidada o recalculada al cambiar λ');
  const termL2 = await p.textContent('#lineas tr:nth-child(3) td.term');
  console.log('celda térmica línea 2 tras cambiar material:', termL2.trim());

  // Duplicar y borrar
  await p.click('#lineas button[data-acc=dup][data-i="0"]'); await p.waitForTimeout(200);
  ok((await lineas()).length === 4, 'duplicar');
  p.once('dialog', d => d.accept());
  await p.click('#lineas button[data-acc=borrar][data-i="1"]'); await p.waitForTimeout(200);
  ok((await lineas()).length === 3, 'borrar');

  // DXF de todas
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#btnDxfTodas')]);
  const fdxf = out + '/' + dl.suggestedFilename(); await dl.saveAs(fdxf);
  const dxf = fs.readFileSync(fdxf, 'latin1');
  ok(dxf.startsWith('  0\r\nSECTION') || dxf.includes('AC1009'), 'DXF de todas: ' + dl.suggestedFilename() + ' ' + dxf.length + ' bytes, PERSONALIZADA=' + dxf.includes('PERSONALIZADA'));
  // DXF de una línea
  const [dl1] = await Promise.all([p.waitForEvent('download'), p.click('#lineas button[data-acc=dxf][data-i="2"]')]);
  await dl1.saveAs(out + '/' + dl1.suggestedFilename()); console.log('DXF línea:', dl1.suggestedFilename());

  // Persiana y viento (comunes al presupuesto; no cambian el precio) + ventana 3D
  ok(await p.isChecked('#ventana') && /cabe/.test(await p.textContent('#rolloInfo')), 'ventana activa: ' + (await p.textContent('#rolloInfo')).slice(0, 90));
  ok(/Cumple/.test(await p.textContent('#persianaRes')), 'persiana por defecto (alto 1200): ' + (await p.textContent('#persianaRes')).replace(/\s+/g, ' ').slice(0, 110));
  const precioAntes = await p.evaluate(() => PRESUPUESTADOR.estado().pre.unidad), anchoAntes = await p.inputValue('#ancho');
  await p.fill('#alto', '1800'); await p.selectOption('#perSistema', 'EXTR-73-E'); await p.waitForTimeout(300);
  const res1 = (await p.textContent('#persianaRes')).replace(/\s+/g, ' ');
  ok(/NO CABE/.test(await p.textContent('#rolloInfo')) && /no cabe/.test(res1) && /Alternativa: \S+ con eje/.test(res1) && precioAntes === await p.evaluate(() => PRESUPUESTADOR.estado().pre.unidad), 'EXTR-73-E de 1,8 m: rollo no cabe, alternativa y precio sin cambios · ' + res1.slice(0, 140));
  await p.locator('.visor-card').screenshot({ path: out + '/ventana.png' });
  const chips = await p.locator('#lineas .per-chip').allTextContents();
  ok(chips.length === 3 && chips.every(t => /EXTR-73-E/.test(t)) && await p.locator('#lineas .per-chip.ko').count() >= 1, 'el sistema es común a las 3 líneas: ' + chips.map(t => t.replace(/^Persiana: /, '').slice(0, 48)).join(' | '));
  await p.selectOption('#perSistema', 'CONF-39-A'); await p.selectOption('#perEje', '60');
  await p.check('#vientoOn'); await p.selectOption('#vientoZona', 'C'); await p.selectOption('#vientoEntorno', 'IV'); await p.fill('#vientoAltura', '10');
  await p.fill('#ancho', '1500'); await p.fill('#alto', '1850'); await p.waitForTimeout(300);
  const res2 = (await p.textContent('#persianaRes')).replace(/\s+/g, ' ');
  ok(/Cumple/.test(res2) && /p ≈ 169 Pa/.test(res2) && /clase V3/.test(res2) && /1 paño/.test(res2), 'viento zona C · IV · 10 m, 1500 × 1850: ' + res2.slice(0, 200));
  await p.fill('#ancho', '3000'); await p.waitForTimeout(300);
  const res3 = (await p.textContent('#persianaRes')).replace(/\s+/g, ' ');
  ok(/Necesita 2 paños/.test(res3) && /Alternativa/.test(res3), '3000 × 1850: ' + res3.slice(0, 160));
  await p.fill('#alto', '2400'); await p.waitForTimeout(300);
ok(await p.evaluate(() => PRESUPUESTADOR.estado().sec.H) === 270 && /máximo Ø 230,0 mm/.test(await p.textContent('#persianaRes')) && /cabe/.test(await p.textContent('#persianaRes')), 'catálogo de 270: 270 mm de alto y rollo de hasta 230');
  await p.check('input[name=P][value="250"]', { force: true }); await p.fill('#alto', '3000'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => PRESUPUESTADOR.estado().sec.H) === 250 && /máximo Ø 210,0 mm/.test(await p.textContent('#persianaRes')) && !/saliente limita/.test(await p.textContent('#salidaNota')), 'P250/L25: 250 mm de alto y rollo de hasta 210, sin límite del apoyo');
  await p.check('input[name=P][value="270"]', { force: true }); await p.fill('#alto', '2400');
  await p.check('input[name=L][value="45"]', { force: true }); await p.waitForTimeout(300);
  ok(/Consultar/.test(await p.textContent('#persianaRes')) && /fuera de la tabla/.test(await p.textContent('#persianaRes')), 'alto 2400 > 2250 ensayado: consultar al fabricante');
  ok(await p.evaluate(() => { const v = PRESUPUESTADOR.persiana(); return v.on && v.zona === 'C' && v.sistema === 'CONF-39-A' && JSON.parse(localStorage.getItem('aislantech.presupuestador.cajon.persiana')).altura === 10; }), 'ajustes de persiana y viento guardados');
  await p.fill('#ancho', anchoAntes); await p.fill('#alto', '1200'); await p.waitForTimeout(200);
  ok(await p.locator('#lineas .per-chip.ok').count() === 3 && /viento V3/.test(await p.textContent('#lineas')), 'líneas con su comprobación de viento: ' + (await p.locator('#lineas .per-chip').first().textContent()).slice(0, 90));
  // Enlace a la página de viento con los huecos del presupuesto
  const [pv] = await Promise.all([p.context().waitForEvent('page'), p.click('#lnkViento')]);
  await pv.waitForLoadState('domcontentloaded'); await pv.waitForTimeout(800);
  const v2 = await pv.evaluate(() => ({ z: document.getElementById('zonaDisplay').value, n: huecos.length, alt: document.getElementById('altura').value, sis: sistemasSeleccionados.join(), txt: document.getElementById('resultadosHuecos').innerText }));
  ok(v2.z.startsWith('Zona C') && v2.n === 3 && v2.alt === '10' && v2.sis === 'CONF-39-A' && /V3/.test(v2.txt), `página de viento abierta con ${v2.n} huecos, ${v2.z}, z ${v2.alt} m, ${v2.sis}`);
  await pv.close();

  // BIM (IFC4) de todas y de una línea
  const [di] = await Promise.all([p.waitForEvent('download'), p.click('#btnIfcTodas')]);
  const fifc = out + '/' + di.suggestedFilename(); await di.saveAs(fifc);
  const ifc = fs.readFileSync(fifc, 'utf8');
  ok(ifc.startsWith('ISO-10303-21;') && (ifc.match(/IFCELEMENTASSEMBLY\(/g) || []).length === 3 && ifc.includes("FILE_SCHEMA(('IFC4'))") && (ifc.match(/'Pset_AislantechPersiana'/g) || []).length === 3, `IFC de todas: ${di.suggestedFilename()} · ${ifc.length} bytes, con Pset de persiana`);
  const [di1] = await Promise.all([p.waitForEvent('download'), p.click('#lineas button[data-acc=ifc][data-i="0"]')]);
  await di1.saveAs(out + '/' + di1.suggestedFilename()); console.log('IFC línea:', di1.suggestedFilename());

  // Proyecto Aislantherm (.json)
  const [dj] = await Promise.all([p.waitForEvent('download'), p.click('#btnProyecto')]);
  const fj = out + '/aislantherm.json'; await dj.saveAs(fj);
  const pj = JSON.parse(fs.readFileSync(fj, 'utf8'));
  ok(pj.format === 'aislantherm' && pj.workspaces.length === 1 && pj.workspaces[0].polygons.length > 5, `proyecto Aislantherm: ${pj.workspaces[0].polygons.length} polígonos, ${pj.materials.length} materiales`);

  // Abrir todas en Aislantherm v2
  const [pa] = await Promise.all([ctx.waitForEvent('page'), p.click('#btnAislanthermTodas')]);
  const errA = []; pa.on('pageerror', e => errA.push(e.message));
  await pa.waitForLoadState('load'); await pa.waitForTimeout(1500);
  const estA = await pa.evaluate(() => ({ tabs: document.querySelectorAll('.tab, .ws-tab, [data-ws]').length, status: (document.getElementById('status') || document.querySelector('.status') || {}).textContent }));
  console.log('Aislantherm:', JSON.stringify(estA));
  ok(/presupuestador/.test(estA.status || ''), 'Aislantherm v2 carga las secciones del presupuestador');
  await pa.screenshot({ path: out + '/aislantherm.png' });
  ok(!errA.length, 'Aislantherm sin errores JS ' + errA.join(' | '));
  await pa.close();

  // Informe térmico (impresión): sustituir window.print
  await p.evaluate(() => { window.print = () => { window.__impreso = (window.__impreso || 0) + 1; }; });
  await p.click('#lineas button[data-acc=informe][data-i="2"]');
  await p.waitForFunction(() => window.__impreso >= 1, null, { timeout: 120000 });
  await p.emulateMedia({ media: 'print' });
  await p.pdf({ path: out + '/informe.pdf', format: 'A4', printBackground: true });
  await p.screenshot({ path: out + '/informe.png', fullPage: true });
  await p.emulateMedia({ media: 'screen' });
  ok((await p.textContent('#impresion')).includes('Informe térmico'), 'informe térmico generado');
  await p.click('#btnImprimir'); await p.waitForFunction(() => window.__impreso >= 2);
  await p.emulateMedia({ media: 'print' }); await p.pdf({ path: out + '/presupuesto.pdf', format: 'A4', printBackground: true }); await p.emulateMedia({ media: 'screen' });
  ok(/Viento/.test(await p.textContent('#impresion')) && await p.locator('#impresion .per-chip').count() === 3, 'presupuesto impreso a PDF, con la persiana de cada línea y la nota de viento');

  // Exportar / persistencia / importar
  const [de] = await Promise.all([p.waitForEvent('download'), p.click('#btnExportar')]);
  const fe = out + '/presupuesto.json'; await de.saveAs(fe);
  await p.reload(); await p.waitForTimeout(1200);
  ok((await lineas()).length === 3, 'las líneas persisten tras recargar');
  p.once('dialog', d => d.accept()); await p.click('#btnVaciar'); await p.waitForTimeout(200);
  ok((await lineas()).length === 0, 'vaciar');
  await p.setInputFiles('#fichImportar', fe); await p.waitForTimeout(400);
  ok((await lineas()).length === 3, 'importar presupuesto .json');
  const pj2 = JSON.parse(fs.readFileSync(fe, 'utf8'));
  await p.evaluate(() => localStorage.removeItem('aislantech.presupuestador.cajon.persiana'));
  await p.reload(); await p.waitForTimeout(1200);
  ok(!(await p.isChecked('#vientoOn')), 'sin ajustes guardados el viento arranca desactivado');
  p.once('dialog', d => d.accept()); await p.setInputFiles('#fichImportar', fe); await p.waitForTimeout(400);
  ok(pj2.persiana && pj2.persiana.on && await p.isChecked('#vientoOn') && await p.inputValue('#vientoZona') === 'C', 'el .json guarda y recupera la persiana y el viento del presupuesto');
  await p.screenshot({ path: out + '/final.png', fullPage: true });

  // Recrecidos (superior; después interior y exterior) y límite de 280 mm
  ok(/Profundidad 180–280 mm/.test(await p.textContent('#limitesPer')) && /altura 200–280 mm/.test(await p.textContent('#limitesPer')), 'límites personalizados: profundidad y altura hasta 280 mm');
  await p.fill('#recSup', '60'); await p.fill('#recInt', '40'); await p.fill('#recExt', '30'); await p.waitForTimeout(400);
  const er = await p.evaluate(() => { const e = PRESUPUESTADOR.estado(); return { env: e.sec.envolvente, P: e.sec.P, H: e.sec.H, rec: e.pre.lineas.filter(l => /ecrecido/.test(l.concepto)).map(l => [l.concepto, +l.cant.toFixed(5)]), n: e.sec.piezas.filter(x => x.recrecido).length }; });
  ok(er.n === 3 && er.env.ancho === er.P + 70 && er.env.alto === er.H + 60 && er.rec.length === 2, 'recrecidos 60/40/30: 3 piezas, sección total ' + er.env.ancho + ' × ' + er.env.alto + ' · ' + JSON.stringify(er.rec));
  ok(/Sección total/.test(await p.textContent('#recNota')) && /total/.test(await p.innerHTML('#seccion')) && /Recrecidos/.test(await p.textContent('#datos')), 'nota, cotas totales en la sección y datos técnicos');
  await p.fill('#recInt', '5'); await p.waitForTimeout(250);
  ok(await p.isDisabled('#btnAnadir') && /Recrecido interior/.test(await p.textContent('#errores')), 'recrecido de 5 mm rechazado (mín. 10)');
  await p.fill('#recInt', '40'); await p.waitForTimeout(250);
  const [dr] = await Promise.all([p.waitForEvent('download'), p.click('#btnDxf')]);
  const fdr = out + '/' + dr.suggestedFilename(); await dr.saveAs(fdr);
  ok(/_R60-40-30_/.test(dr.suggestedFilename()) && /EPS_RECRECIDO/.test(fs.readFileSync(fdr, 'latin1')), 'DXF con la capa EPS_RECRECIDO: ' + dr.suggestedFilename());
  await p.click('#btnTermico');
  await p.waitForFunction(() => !document.getElementById('btnTermico').disabled && document.querySelector('#termKpis .kpi'), null, { timeout: 180000 });
  const kr = await p.evaluate(() => [...PRESUPUESTADOR.cache.keys()].find(k => /r60\/40\/30/.test(k)));
  ok(!!kr && !/Malla/.test(await p.textContent('#termKpis')), 'térmica con recrecidos (malla < 1 %): ' + (await p.textContent('#termKpis')).replace(/\s+/g, ' ').slice(0, 60));
  await p.locator('#seccion').screenshot({ path: out + '/recrecidos_seccion.png' });
  await p.locator('#campo').screenshot({ path: out + '/recrecidos_campo.png' });
  await p.locator('#visor').screenshot({ path: out + '/recrecidos_3d.png' });
  for (const id of ['#recSup', '#recInt', '#recExt']) await p.fill(id, '');
  await p.waitForTimeout(250);
  ok(await p.evaluate(() => !PRESUPUESTADOR.estado().sec.piezas.some(x => x.recrecido)), 'campos vacíos = sin recrecidos');

  // Gran formato: pared exterior × 1,8 y tapa × 1,5, profundidad y altura de 280 a 380 mm
  await p.click('input[name=tipoSec][value=gran] + span'); await p.waitForTimeout(300);
  const pg = [await p.inputValue('#Pp'), await p.inputValue('#Hp')].map(Number);
  ok(pg.every(v => v >= 280 && v <= 380) && /Gran formato: tapa de 60 mm/.test(await p.textContent('#limitesPer')) && /280–380/.test(await p.textContent('#limitesPer')), 'gran formato: parte de medidas dentro de 280–380 (' + pg.join(' × ') + ') y explica tapa 60 / pared exterior 27');
  await p.fill('#Pp', '340'); await p.fill('#Lp', '45'); await p.waitForTimeout(400); ok(await p.inputValue('#Hp') === '340', 'gran formato: altura = profundidad (340)');
  const eg = await p.evaluate(() => { const e = PRESUPUESTADOR.estado(); return { grande: e.sec.grande, D: e.sec.rollo.D, b: e.sec.b, cat: e.sec.catalogo, per: e.cfg.personalizada }; });
  ok(eg.grande && eg.D === 268 && eg.b === 304 && !eg.cat && eg.per && /Gran formato/.test(await p.textContent('#precioLinea')) && /60 mm · 33 mm/.test(await p.textContent('#datos')) && /27,0 mm/.test(await p.textContent('#datos')), 'gran formato 340/45/340: Ø 268, pared exterior 27, tapa 60 ' + JSON.stringify(eg));
  await p.fill('#Pp', '279'); await p.waitForTimeout(250);
  ok(await p.isDisabled('#btnAnadir') && /Profundidad: entre 280 y 380/.test(await p.textContent('#errores')), 'gran formato: 279 mm rechazado');
  await p.fill('#Pp', '340'); await p.waitForTimeout(250);
  const [dg] = await Promise.all([p.waitForEvent('download'), p.click('#btnDxf')]);
  const fdg = out + '/' + dg.suggestedFilename(); await dg.saveAs(fdg);
  ok(/GRAN FORMATO/.test(fs.readFileSync(fdg, 'latin1')) && /CORTE_TESTERO[\s\S]*TESTERO · OSB/.test(fs.readFileSync(fdg, 'latin1')) && /APOYO 2 uds/.test(fs.readFileSync(fdg, 'latin1')) && /^cajon_tunel_GF_P340/.test(dg.suggestedFilename()), 'DXF de gran formato marcado: ' + dg.suggestedFilename());
  await p.click('#btnTermico');
  await p.waitForFunction(() => !document.getElementById('btnTermico').disabled && document.querySelector('#termKpis .kpi'), null, { timeout: 180000 });
  ok(await p.evaluate(() => [...PRESUPUESTADOR.cache.keys()].some(k => /\|G\|/.test(k))) && !/Malla/.test(await p.textContent('#termKpis')), 'térmica de gran formato (malla < 1 %): ' + (await p.textContent('#termKpis')).replace(/\s+/g, ' ').slice(0, 50));
  await p.locator('#seccion').screenshot({ path: out + '/gran_formato_seccion.png' });
  await p.locator('#visor').screenshot({ path: out + '/gran_formato_3d.png' });
  const nL = (await lineas()).length; await p.click('#btnAnadir'); await p.waitForTimeout(300);
  ok((await lineas()).length === nL + 1 && /Gran formato/.test(await p.textContent('#lineas')), 'línea de gran formato añadida con su distintivo');
  await p.click('input[name=tipoSec][value=cat] + span'); await p.waitForTimeout(300);

  // Entrega: envío gratuito a la provincia de Barcelona desde 2.000 € (sin IVA); si no, taller o consultar transporte
  await p.selectOption('#entrega', 'barcelona'); await p.waitForTimeout(200);
  const optB = await p.textContent('#entrega option[value=barcelona]');
  const notaB = await p.textContent('#entregaNota'), filasB = (await p.textContent('#totalesPedido')).replace(/\s+/g, ' ');
  ok(/^Envío gratis/.test(optB) && /desde 2\.?000\s€ sin IVA/.test(notaB) && /Portes \(provincia de Barcelona\)\s*0,00/.test(filasB) && (/Te faltan/.test(notaB) || /08xxx/.test(notaB)), 'entrega Barcelona: «' + optB + '» · ' + notaB.slice(0, 60));
  await p.selectOption('#entrega', 'consultar'); await p.waitForTimeout(200);
  const filasC = (await p.textContent('#totalesPedido')).replace(/\s+/g, ' ');
  ok(/Transporte\s*a consultar/.test(filasC) && /Total sin transporte/.test(filasC) && (await p.textContent('#btnPedido')) === 'Consultar transporte por email' && !(await p.isDisabled('#btnPedido')), 'consultar transporte: sin precio de transporte y botón de consulta por email activo');
  await p.fill('#c_nombre', 'Prueba'); await p.fill('#c_email', 'prueba@example.com'); await p.fill('#c_telefono', '600000000'); await p.fill('#c_direccion', 'Calle 1'); await p.fill('#c_cp', '28001');
  await p.click('#btnPedido'); await p.waitForTimeout(300);
  const mailto = (await p.getAttribute('#enlaceConsulta', 'href')) || '';
  ok(/^mailto:info@aislantech\.es\?subject=/.test(mailto) && /CP%2028001/.test(mailto) && /sin%20IVA/.test(mailto), 'consulta de transporte por email con el resumen: ' + decodeURIComponent(mailto).slice(0, 70));
  await p.selectOption('#entrega', 'taller'); await p.waitForTimeout(200);
  ok(/Portes \(recogida en taller\)\s*0,00/.test((await p.textContent('#totalesPedido')).replace(/\s+/g, ' ')) && (await p.textContent('#btnPedido')) === 'Pagar con tarjeta', 'recogida en taller sin portes');

  // Móvil
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  await m.route(/fonts\.(googleapis|gstatic)|cloudflareinsights/, r => r.abort());
  await m.goto(url); await m.waitForTimeout(1500);
  const sw = await m.evaluate(() => document.documentElement.scrollWidth);
  ok(sw <= 390, 'móvil sin desbordamiento horizontal (scrollWidth ' + sw + ')');
  await m.screenshot({ path: out + '/movil.png', fullPage: true });

  ok(!errs.filter(e => !/ERR_FAILED|net::/.test(e)).length, 'sin errores JS propios ' + errs.join(' | '));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
