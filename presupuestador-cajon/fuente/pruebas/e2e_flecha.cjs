// Flecha en la página. Uso: node pruebas/e2e_flecha.cjs <url> <carpeta de salida>
const { chromium } = require('playwright');
const ok = (c, t) => { console.log((c ? 'OK  ' : 'FALLO ') + t); if (!c) process.exitCode = 1; };
(async () => {
  const [, , url, out] = process.argv; require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route(/fonts\.(googleapis|gstatic)|cloudflareinsights|workers\.dev/, r => r.abort());
  p.on('dialog', d => d.accept());
  const fin = () => p.waitForFunction(() => { const t = document.getElementById('flecha').innerText; return t && !/Calculando/.test(t); }, null, { timeout: 40000 });
  const pon = async f => { await f(); await p.waitForTimeout(100); await fin(); return (await p.innerText('#flecha')).replace(/\s+/g, ' '); };
  await p.goto(url); await p.waitForTimeout(800); await fin();
  ok(/Cumple sin cartelas/.test(await p.innerText('#flecha')), '1000 mm: cumple sin cartelas');
  ok(await p.isEnabled('#vientoZona') && !(await p.isChecked('#vientoOn')), 'zona eólica editable sin comprobar la persiana');
  const u0 = await p.evaluate(() => PRESUPUESTADOR.estado().pre.unidad);
  let t = await pon(() => p.fill('#ancho', '2500')); ok(/Cumple con 2 cartelas/.test(t), t);
  ok(/taco rígido/.test(t) && /taco en T/.test(t) && /espuma de poliuretano/.test(t) && /4 mm, dos M10/.test(t), 'montaje obligatorio a la vista');
  { const e = await p.evaluate(() => PRESUPUESTADOR.estado().pre); ok(/× 1 \+ 2 cartelas × 34,50/.test(await p.innerText('#precioLinea')) && Math.abs(e.base - e.unidad - 69) < 0.01, `2 cartelas a 34,50 €: ${e.unidad} + 69,00 = ${e.base}`); }
  ok((await p.$$eval('#marco option', o => o.map(x => x.value).join())) === 'alu60,alu70,alu85,pvc,nd,propio', 'el cliente elige el marco');
  await p.screenshot({ path: out + '/flecha.png', fullPage: true });
  ok(/Fija las 6 cintas al forjado/.test(t) && await p.isVisible('#gPeso svg') && await p.isVisible('#gViento svg') && (await p.$$('#gUso .uso')).length === 6, 'cintas y gráficos a la vista');
  { await p.locator('#detalleCartela').scrollIntoViewIfNeeded(); const d = () => p.evaluate(() => { const g = PRESUPUESTADOR.visorCartela.grupo.children.filter(m => m.isMesh), de = re => g.filter(m => re.test(m.userData.info)).length; return [de(/^Anclaje M10/), de(/regulable/), de(/M8/), de(/^Escuadra/), de(/^Forjado/), de(/^Carpinter/)].join(); });
    const a = await d(); await p.check('input[name=vistaCartela][value=despiece]'); await p.waitForTimeout(300); const b = await d(); await p.screenshot({ path: out + '/detalle.png' }); await p.check('input[name=vistaCartela][value=montada]');
    ok(a === '6,7,8,2,1,1' && b === a && await p.isVisible('#visorCartela canvas'), 'detalle 3D de la cartela, montada y despiezada: ' + a);
    const m = await p.evaluate(() => PRESUPUESTADOR.visor.grupo.children.filter(m => m.isMesh && /regulable/.test(m.userData.info)).length); ok(m === 14 && !/pliegue inferior/.test(t), 'el modelo general lleva la pieza regulable en las 2 cartelas');
    await p.locator('#montaje').scrollIntoViewIfNeeded(); await p.evaluate(() => document.querySelectorAll('#guiaMontaje img').forEach(i => { i.loading = 'eager'; })); await p.waitForFunction(() => [...document.querySelectorAll('#guiaMontaje img')].every(i => i.complete)); const im = await p.$$eval('#guiaMontaje img', x => x.filter(i => i.naturalWidth === 900).length);
    await p.locator('#montaje').screenshot({ path: out + '/montaje.png' }); ok(im === 8, 'guía de montaje: 8 pasos con ilustración'); }
  for (const c of ['viento', 'peso']) {
    await p.click(`.sim label:has(input[value=${c}])`); const con = await p.innerText('#simMax'); await p.check('#simSin'); const sin = await p.innerText('#simMax'); await p.uncheck('#simSin');
    ok(parseFloat(sin.replace(',', '.')) > 3 * parseFloat(con.replace(',', '.')), `simulación ${c}: ${con}, sin fijaciones ${sin}`);
  }
  await p.click('.sim label:has(input[value=""])'); ok(!(await p.isVisible('#simFila')), 'vuelta al modelo');
  await p.click('#btnTermico'); await p.waitForFunction(() => /en la cartela/i.test(document.getElementById('termKpis').innerText), null, { timeout: 60000 });
  { const x = (await p.innerText('#termKpis')).replace(/\s+/g, ' '); ok(/U CON 2 CARTELAS 0,6[012]\d/i.test(x) && /0,72 ✔ cumple/i.test(x), 'puente térmico de las cartelas: ' + x); }
  await (await p.$('section:has(#termKpis)')).screenshot({ path: out + '/termico.png' });
  await p.click('#btnAnadir'); await p.waitForTimeout(200);
  ok(/2 cartelas · 6 cintas · cumple/.test(await p.innerText('#lineas')) && /\+ 2 cartelas × 34,50/.test(await p.innerText('#lineas')), 'la línea muestra las cartelas y su precio');
  await p.selectOption('#vientoZona', 'A'); await p.waitForFunction(() => !/calculando/i.test(document.getElementById('lineas').innerText), null, { timeout: 40000 }); await fin();
  ok((await p.evaluate(() => JSON.parse(PRESUPUESTADOR.lineas()[0].flecha.clave).viento.zona)) === 'A', 'al cambiar el viento se recalcula la línea guardada');
  await p.selectOption('#vientoZona', 'C'); await p.selectOption('#cartelas', '1'); t = await pon(() => p.fill('#ancho', '3500')); ok(/Pendiente de revisión técnica/.test(t), t);
  await p.click('#btnAnadir'); await p.waitForTimeout(300);
  ok(/revisión técnica por flecha: línea 2/.test(await p.innerText('#msgPedido')), 'el pedido indica la línea a revisar');
  await p.selectOption('#cartelas', 'auto'); t = await pon(() => p.fill('#ancho', '2500'));
  const n3d = () => p.evaluate(() => { const c = {}; PRESUPUESTADOR.visor.grupo.traverse(m => { const i = m.userData && m.userData.info; if (i && m.userData.fija) { const k = /^Cinta/.test(i) ? 'cinta' : /^Cartela/.test(i) ? 'cartela' : /^Escuadra/.test(i) ? 'escuadra' : 'otro'; c[k] = (c[k] || 0) + 1; } }); return c; });
  const c0 = await n3d();
  for (const [id, v] of [['lamina', '5'], ['recSup', '60'], ['recInt', '40'], ['recExt', '40']]) {
    t = await pon(() => id === 'lamina' ? p.selectOption('#lamina', v) : p.fill('#' + id, v)); const c = await n3d();
    ok(/Cumple con \d cartelas/.test(t) && c.escuadra >= 4 && c.cinta >= c0.cinta && c.cartela >= c0.cartela, `${id} ${v}: ${t.match(/Cumple con[^.]*?forjado/)} · 3D ${JSON.stringify(c)}`);
    await (await p.$('canvas')).screenshot({ path: `${out}/3d_${id}.png` });
  }
  await p.click('.sim label:has(input[value=viento])'); await p.waitForTimeout(1500); await (await p.$('canvas')).screenshot({ path: out + '/3d_sim_rec.png' }); await p.click('.sim label:has(input[value=""])');
  await p.screenshot({ path: out + '/rec_todo.png', fullPage: true });
  ok(/paso de 140 mm/.test(t) && /masilla acústica/.test(t) && /colócalo al final/.test(t), 'montaje con lámina y recrecidos');
  ok(/2 cartelas altas × 39,70/.test(await p.innerText('#precioLinea')), 'cartela alta a 39,70 €: ' + (await p.innerText('#precioLinea')).replace(/\s+/g, ' ').slice(0, 160));
  await p.selectOption('#lamina', '0'); await p.fill('#recInt', ''); await p.fill('#recExt', '');
  await p.fill('#recSup', ''); await p.fill('#ancho', '1500'); await p.waitForTimeout(100); await fin();
  const h = await p.evaluate(() => location.hash); ok(/marco=alu60/.test(h) && /revoco=15/.test(h) && /cartelas=auto/.test(h), 'enlace con los datos nuevos');
  t = await pon(() => p.selectOption('#cartelas', '3')); ok(/3 cartelas/.test(t), 'número fijado a mano: ' + t.slice(-40));
  await p.evaluate(() => { window.AISLANTECH_TARIFAS.flecha.cartela_ud = null; PRESUPUESTADOR.actualizar(); });
  ok(/precio aparte, a consultar/.test(await p.innerText('#precioLinea')), 'sin precio en la tarifa: a consultar');
  await p.selectOption('#cartelas', 'auto'); ok(!(await p.isVisible('#inercia')), 'inercia oculta con una serie de la lista');
  await p.fill('#ancho', '2000'); await p.selectOption('#marco', 'propio'); await p.waitForTimeout(100); await fin();
  ok(/sin contar el marco/.test(await p.innerText('#inerciaNota')), 'sin inercia: avisa y no cuenta el marco');
  t = await pon(() => p.fill('#inercia', '23.7')); ok(/16,6 kN·m²/.test(await p.innerText('#inerciaNota')) && /13, 17, 26 cm⁴/.test(await p.innerText('#inerciaNota')), await p.innerText('#inerciaNota') + ' · ' + t.slice(0, 200));
  await (await p.$('section:has(#inercia)')).screenshot({ path: out + '/inercia.png' });
  ok(/marco=propio&inercia=23\.7&inerciaMat=aluminio/.test(await p.evaluate(() => location.hash)), 'enlace con la inercia');
  await p.click('#btnAnadir'); await p.waitForTimeout(200); ok(/inercia de 23,7 cm⁴ \(aluminio\)/.test(await p.innerText('#lineas')), 'la línea muestra la inercia');
  // Apoyos de madera y salida de la persiana
  const x3 = () => p.evaluate(() => { const M = PRESUPUESTADOR.visor.grupo.children.filter(m => m.isMesh), caja = m => { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; return [b.min.x, b.max.x, b.min.y, b.max.y, b.min.z, b.max.z]; }, de = t => M.filter(m => m.userData.mat === t); return { ap: de('MADERA').map(caja), guia: de('GUIA').filter(m => /Guía/.test(m.userData.info)).map(caja), tapa: de('TAPA').map(caja), sec: { a: PRESUPUESTADOR.estado().sec.a, b: PRESUPUESTADOR.estado().sec.b } }; });
  const pvp = await p.evaluate(() => PRESUPUESTADOR.estado().pre.base); let g = await x3(); const xh = 2000 / 2;
  ok(g.ap.length === 2 && g.ap.some(b => Math.abs(b[5] - (-xh + 30)) < 0.01) && g.ap.some(b => Math.abs(b[4] - (xh - 30)) < 0.01) && g.ap.every(b => Math.abs(b[2]) < 0.01 && Math.abs(b[3] - 15) < 0.01) && g.ap.some(b => Math.abs(b[4] - (-xh - 80)) < 0.01) && g.guia.every(b => b[1] <= g.sec.b && b[0] >= g.sec.b - 35), 'dos apoyos, 30 mm más allá de cada jamba; persiana por fuera');
  await p.check('#tapaReg'); await p.check('input[name=salida][value=int]', { force: true }); await p.waitForTimeout(300); g = await x3();
  ok(g.guia.length === 2 && g.guia.every(b => b[0] >= g.sec.a && b[1] <= g.sec.a + 35) && g.tapa.length === 1 && g.tapa[0][0] >= g.sec.a + 35 - 0.01, 'persiana por dentro: guía en el rebaje interior y tapa sin pisarla');
  ok(/salida=int/.test(await p.evaluate(() => location.hash)) && pvp === await p.evaluate(() => PRESUPUESTADOR.estado().pre.base) && /lado de la calle/.test(await p.innerText('#salidaNota')), 'enlace, aviso y precio sin cambios');
  await p.click('#btnAnadir'); await p.waitForTimeout(200); ok(/persiana por dentro/.test(await p.innerText('#lineas')), 'la línea muestra la salida');
  await p.setViewportSize({ width: 390, height: 800 }); await p.waitForTimeout(300);
  ok(await p.evaluate(() => { const r = document.getElementById('flecha').closest('.card').getBoundingClientRect(); return r.right <= 391; }), 'cabe en 390 px');
  await (await p.$('section:has(#flecha)')).screenshot({ path: out + '/flecha_movil.png' });
  // Presupuestos y enlaces anteriores con el catálogo a 230 mm de alto
  const vieja = await p.evaluate(() => { const c = PRESUPUESTADOR.lineas()[0].cfg, base = { ...c, personalizada: false, grande: false, L: 45, recSup: 0 }; const l = [{ id: 'a', cfg: { ...base, P: 270, H: 230 }, termico: null }, { id: 'b', cfg: { ...base, P: 250, H: 230 }, termico: null }, { id: 'd', cfg: { ...base, P: 210, L: 25, H: 230 }, termico: null }, { id: 'c', cfg: { ...base, personalizada: true, P: 260, H: 230 }, termico: null }]; const k = Object.keys(localStorage).find(x => /"lineas"/.test(localStorage.getItem(x))); localStorage.setItem(k, JSON.stringify({ lineas: l })); return k; });
  await p.goto(p.url().split('#')[0] + '#P=270&L=25&H=230&ancho=1000'); await p.reload(); await p.waitForFunction(() => window.PRESUPUESTADOR && PRESUPUESTADOR.estado()); await p.evaluate(() => PRESUPUESTADOR.listo);
  const hs = await p.evaluate(() => [PRESUPUESTADOR.estado().sec.H, ...PRESUPUESTADOR.lineas().map(l => l.cfg.H)]);
  ok(vieja && hs.join() === '270,270,250,210,230' && /3 líneas de catálogo cambian de altura/.test(await p.textContent('#toast')), 'líneas y enlaces anteriores: el catálogo toma su altura nueva y se avisa; lo demás no cambia ' + hs);
  ok(!errs.length, 'sin errores de página ' + errs.join(' | ')); await b.close();
})().catch(e => { console.log('FALLO ' + e.message); process.exit(1); });
