// Serie de vídeos cortos (< 30 s) del presupuestador de cajón túnel: un vídeo por apartado, grabado sobre la web real.
// Uso: node grabar_serie.cjs ruta/a/wdev carpeta_salida N   (N = 1…10; ver VIDEOS)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const WDEV = fs.readFileSync(process.argv[2], 'utf8').trim(), DIR = process.argv[3], N = Number(process.argv[4]);
fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
const NX = 40, NY = 262 + 44, VW = 1000;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const URL_APP = 'https://aislantech.es/presupuestador-cajon/';
const hash = o => '#' + new URLSearchParams(Object.entries(o).map(([k, v]) => [k, typeof v === 'boolean' ? (v ? '1' : '0') : String(v)])).toString();
const BASE = { ancho: 1400, alto: 1500, apoyoIzq: 80, apoyoDer: 80, P: 270, L: 35, testero: 15, material: 'eps_g', cantidad: 1, pyl: true, pylCapas: 1, pylEspesor: 12.5, pylTipo: 'estandar', lamina: 0 };

const VIDEOS = {
  1: { titulo: 'Medidas del hueco', sig: 2, cfg: { ...BASE, ancho: 1000, alto: 1200 } },
  2: { titulo: 'Sección del cajón', sig: 3, cfg: { ...BASE, P: 250, L: 45 } },
  3: { titulo: 'Material y comportamiento térmico', sig: 4, cfg: BASE },
  4: { titulo: 'Persiana y viento', sig: 5, cfg: { ...BASE, ancho: 1800, alto: 2200 } },
  5: { titulo: 'Fijación a la obra y flecha', sig: 6, cfg: { ...BASE, ancho: 2400, alto: 2200 } },
  6: { titulo: 'Atenuación acústica', sig: 7, cfg: BASE },
  7: { titulo: 'Modelo 3D', sig: 8, cfg: { ...BASE, ancho: 2400, alto: 2200 } },
  8: { titulo: 'Presupuesto por líneas', sig: 9, cfg: BASE },
  9: { titulo: 'Montaje, DXF, BIM y CO₂', sig: 10, cfg: { ...BASE, lamina: 5 } },
  10: { titulo: 'Pedido online', sig: null, cfg: { ...BASE, cantidad: 18, lamina: 5 } },
  11: { titulo: 'Flecha, inercia y viento', solo: true, cfg: { ...BASE, ancho: 1200, alto: 2200, marco: 'alu60', revoco: 15, cartelas: 0 } },
};
const TOTAL = 10, V = VIDEOS[N], PASO = V && V.solo ? 'Nota técnica' : `${N}/${TOTAL}`;
if (!V) throw new Error('N = 1…' + Object.keys(VIDEOS).length);

(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1.5, acceptDownloads: true });
  await ctx.route(/cloudflareinsights/, r => r.abort());
  await ctx.route(/pagos\.aislantech\.es/, async r => { const u = r.request().url().replace(/https:\/\/pagos\.aislantech\.es/, WDEV);
    const res = await r.fetch({ url: u, headers: { ...r.request().headers(), origin: 'https://aislantech.es' } }); await r.fulfill({ response: res }); });
  await ctx.route('https://aislantech.es/__escenario_serie__.html', r => r.fulfill({ body: fs.readFileSync(path.join(__dirname, 'escenario.html'), 'utf8'), contentType: 'text/html; charset=utf-8' }));
  const p = await ctx.newPage(); await p.goto('https://aislantech.es/__escenario_serie__.html');
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(u => { localStorage.clear(); document.getElementById('marco').src = u; }, URL_APP + hash(V.cfg));
  let fr; for (let i = 0; i < 100 && !fr; i++) { fr = p.frames().find(x => x.url().includes('presupuestador-cajon')); await sleep(100); }
  await fr.waitForFunction(() => document.querySelector('#visor canvas') && /Tarifa vigente/.test(document.getElementById('origenPrecios')?.textContent || ''), null, { timeout: 30000 });
  const estilo = () => fr.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto'; const s = document.createElement('style');
    s.textContent = '.col-form{position:static!important}.resalta{outline:4px solid #EDD00E!important;outline-offset:3px;border-radius:6px;transition:outline-color .3s}'; document.head.appendChild(s);
    window.print = () => {}; });
  await estilo(); await sleep(1500);

  // ---- utilidades (las del vídeo de LinkedIn) ----
  let cam = { x: 0, y: 0, s: VW / 1280 };
  const camara = async (x, y, w, dur = 1100) => { const s = VW / w; cam = { x, y, s };
    await p.evaluate(([x, y, s, dur]) => { const m = document.getElementById('marco'); m.style.transitionDuration = dur + 'ms'; m.style.transform = `translate(${-x * s}px,${-y * s}px) scale(${s})`; }, [x, y, s, dur]); };
  const rect = sel => fr.evaluate(s => { const e = document.querySelector(s); if (!e) throw new Error('no existe ' + s);
    const t = e.tagName === 'INPUT' && ['radio', 'checkbox'].includes(e.type) ? (e.closest('.opt') || e.closest('label') || e) : e; const b = t.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; }, sel);
  const aPagina = (x, y) => [NX + (x - cam.x) * cam.s, NY + (y - cam.y) * cam.s];
  const desplazar = (y, dur) => fr.evaluate(([d, dur]) => new Promise(res => { if (dur <= 0) { scrollTo(0, d); return res(); } const y0 = scrollY, t0 = performance.now();
      const paso = t => { const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; scrollTo(0, y0 + (d - y0) * e); k < 1 ? requestAnimationFrame(paso) : res(); }; requestAnimationFrame(paso); }), [y, dur]);
  const foco = async (sel, w, { padX = 16, arriba = 70, padY = 16, dur = 1100, dx = 0 } = {}) => {
    const r = await rect(sel), sy = await fr.evaluate(() => scrollY), max = await fr.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const dest = Math.max(0, Math.min(max, r.y + sy - arriba)), yEnVista = r.y + sy - dest;
    await Promise.all([desplazar(dest, dur), camara(r.x - padX + dx, yEnVista - padY, w, dur)]); await sleep(dur > 0 ? 150 : 0);
    if (process.env.DEPURA) console.log('foco', sel, 'dest', Math.round(dest), 'real', await fr.evaluate(() => scrollY), 'max', max); };
  const cursor = async (x, y, ms = 650) => { await p.evaluate(([x, y, ms]) => { const c = document.getElementById('cursor'); c.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.25,1)`; c.style.transform = `translate(${x - 4}px,${y - 2}px)`; }, [x, y, ms]); await sleep(ms + 50); };
  const cursorYa = (x, y) => p.evaluate(([x, y]) => { const c = document.getElementById('cursor'); c.style.transition = 'none'; c.style.transform = `translate(${x - 4}px,${y - 2}px)`; }, [x, y]);
  const sobre = async (sel, fx = .5, fy = .5) => { const r = await rect(sel); const [x, y] = aPagina(r.x + r.w * fx, r.y + r.h * fy); await cursor(x, y); await p.mouse.move(x, y); return [x, y]; };
  const onda = (x, y) => p.evaluate(([x, y]) => { const o = document.getElementById('onda'); o.style.left = x + 'px'; o.style.top = y + 'px'; o.classList.remove('on'); void o.offsetWidth; o.classList.add('on'); }, [x, y]);
  const clic = async (sel, fx, fy) => { const [x, y] = await sobre(sel, fx, fy); await onda(x, y); await p.mouse.click(x, y); await sleep(350); };
  const elegir = async (sel, v) => { const [x, y] = await sobre(sel, .35); await onda(x, y); await sleep(200); await fr.selectOption(sel, String(v)); await sleep(450); };
  const escribir = async (sel, v) => { await clic(sel, .3); const f = await fr.evaluate(s => document.activeElement === document.querySelector(s), sel); if (!f) throw new Error('el clic no dio en ' + sel); await p.keyboard.press('Control+A'); await p.keyboard.type(String(v), { delay: 120 }); await sleep(300); };
  const resaltar = (sels, on) => fr.evaluate(([sels, on]) => sels.forEach(s => document.querySelectorAll(s).forEach(e => e.classList.toggle('resalta', on))), [sels, on]);
  const destaca = async (sels, ms) => { await resaltar(sels, true); await sleep(ms); await resaltar(sels, false); };
  const rotulo = async (t, sub) => { await p.evaluate(([paso, t, sub]) => { const ids = ['paso', 'titulo', 'sub']; ids.forEach(i => document.getElementById(i).style.opacity = 0);
    setTimeout(() => { document.getElementById('paso').textContent = paso; document.getElementById('titulo').textContent = t; document.getElementById('sub').textContent = sub; ids.forEach(i => document.getElementById(i).style.opacity = 1); }, 350); }, [PASO, t, sub]); await sleep(700); };
  const subtitulo = async sub => { await p.evaluate(sub => { const e = document.getElementById('sub'); e.style.opacity = 0; setTimeout(() => { e.textContent = sub; e.style.opacity = 1; }, 350); }, sub); await sleep(600); };
  const esperaFlecha = async () => { await sleep(300); const t0 = Date.now(); await marca('corte_ini');
    await fr.waitForFunction(() => !/Calculando la flecha/.test(document.getElementById('flecha').closest('section').innerText), null, { timeout: 120000 });
    if (process.env.DEPURA) console.log('flecha', Date.now() - t0, 'ms'); await sleep(200); await marca('corte_fin'); };
  const tarjeta = (html, ver) => p.evaluate(([html, ver]) => { const t = document.getElementById('tarjeta'); if (html) t.innerHTML = html; t.style.opacity = ver ? 1 : 0; }, [html, ver]);
  const arrastrar = async (sel, fx0, fy0, fx1, fy1, pasos = 12, ms = 45) => { const r = await rect(sel); const [x0, y0] = aPagina(r.x + r.w * fx0, r.y + r.h * fy0), [x1, y1] = aPagina(r.x + r.w * fx1, r.y + r.h * fy1);
    await cursor(x0, y0); await p.mouse.move(x0, y0); await p.mouse.down();
    for (let i = 1; i <= pasos; i++) { const k = i / pasos, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * (fy0 === fy1 ? 0 : 0); await p.mouse.move(x, y); await cursorYa(x, y); await sleep(ms); }
    await p.mouse.up(); await sleep(200); };

  // ---- preparación sin grabar (estado de partida de cada vídeo) ----
  if (N === 8 || N === 9 || N === 10) { /* la línea en edición ya tiene la configuración del enlace */ }
  if (N === 10) { await fr.evaluate(() => { const r = document.getElementById('referencia'); r.value = 'Vivienda 2A'; r.dispatchEvent(new Event('input', { bubbles: true })); document.getElementById('btnAnadir').click(); }); await sleep(800); }
  if (N === 11) await fr.waitForFunction(() => document.querySelector('#flecha .kpis') && !/Calculando la flecha/.test(document.getElementById('flecha').closest('section').innerText), null, { timeout: 120000 });
  // nada de lo anterior debe dejar desplazado el escenario (el iframe va dentro de un contenedor con overflow hidden)
  await p.evaluate(() => { scrollTo(0, 0); document.querySelectorAll('*').forEach(e => { if (e.scrollTop || e.scrollLeft) { e.scrollTop = 0; e.scrollLeft = 0; } }); });
  await fr.evaluate(() => scrollTo(0, 0)); await camara(0, 0, 1280, 0);

  // ---- grabación ----
  const cdp = await ctx.newCDPSession(p); const frames = [], cortes = []; let n = 0;
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => { const f = path.join(DIR, `f${String(n++).padStart(5, '0')}.jpg`);
    fs.writeFileSync(f, Buffer.from(data, 'base64')); frames.push([f, metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1350, everyNthFrame: 1 });
  const marca = async tipo => { await sleep(50); cortes.push([tipo, Date.now() / 1000]); };

  await p.evaluate(([paso, t]) => { document.getElementById('paso').textContent = paso; document.getElementById('titulo').textContent = t; document.getElementById('sub').textContent = ''; }, [PASO, V.titulo]);
  await tarjeta(`<span class="logo">AISLAN<b>TECH</b></span><div class="serie">Presupuestador de cajón túnel</div><span class="num">${PASO}</span><h1>${V.titulo}</h1><div class="raya"></div>`, true);
  await sleep(2300); await tarjeta(null, false); await sleep(500); await marca('medio_ini');

  if (N === 1) {
    await rotulo('Medidas del hueco', 'Ancho y alto del hueco, vistos desde el interior');
    await foco('#ancho', 560, { arriba: 120, padY: 60 }); await sleep(200);
    await escribir('#ancho', 1400); await escribir('#alto', 1500);
    await subtitulo('Apoyos a cada lado: la longitud total se calcula sola');
    await escribir('#apoyoIzq', 100); await escribir('#apoyoDer', 100); await destaca(['#longitudTotal'], 1400);
    await subtitulo('El cajón se dibuja en 3D mientras escribes');
    await foco('#visor', 830, { arriba: 120, padY: 60, padX: 14 }); await sleep(2600);
  }
  if (N === 2) {
    await rotulo('Sección del cajón', 'Catálogo de 210, 250 o 270 mm: el alto es igual a la profundidad');
    await foco('#optP', 600, { arriba: 140, padY: 90 }); await sleep(200);
    await clic('input[name="P"][value="270"]'); await sleep(300); await clic('input[name="L"][value="35"]'); await sleep(300); await destaca(['#diamCamara'], 1200);
    await foco('#seccion', 520, { arriba: 140, padY: 50, padX: 20 }); await sleep(1300);
    await subtitulo('Medidas personalizadas o gran formato, de 280 a 380 mm');
    await foco('#optP', 600, { arriba: 200, padY: 150 }); await clic('input[name="tipoSec"][value="gran"]'); await sleep(500); await destaca(['#limitesPer'], 1400);
    await foco('#seccion', 520, { arriba: 140, padY: 50, padX: 20 }); await sleep(1300);
    await subtitulo('Salida de la persiana por fuera o por dentro, con apoyos de OSB');
    await foco('#optSalida', 600, { arriba: 200, padY: 70 }); await clic('input[name="salida"][value="int"]'); await sleep(400); await destaca(['#salidaNota'], 1500);
    await foco('#visor', 830, { arriba: 120, padY: 70, padX: 14 }); await sleep(2000);
  }

  if (N === 3) {
    await rotulo('Material y térmica', 'EPS grafitado o blanco y la placa de yeso de obra');
    await foco('#material', 600, { arriba: 160, padY: 60 }); await sleep(200); await destaca(['#material', '#pylOpciones'], 1500);
    await subtitulo('U y fRsi calculados con Aislantherm v2, en tu navegador');
    await foco('#btnTermico', 560, { arriba: 140, padY: 50, padX: 20 }); await clic('#btnTermico'); await sleep(1200); await marca('corte_ini');
    await fr.waitForFunction(() => !document.getElementById('btnTermico').disabled && document.querySelector('#termKpis .kpi'), null, { timeout: 240000 });
    await marca('corte_fin'); await sleep(300); await destaca(['#termKpis'], 2200);
    await subtitulo('Campo de temperaturas e informe térmico para el proyecto');
    await foco('#campo', 560, { arriba: 140, padY: 40, padX: 20 }); await sleep(1800); await sobre('#btnInforme'); await destaca(['#btnInforme', '#btnAislantherm'], 1500);
  }
  if (N === 4) {
    await rotulo('Persiana y viento', 'Elige la lama y el eje: comprueba que el rollo cabe en la cámara');
    await foco('#perSistema', 600, { arriba: 140, padY: 70 }); await sleep(200);
    await elegir('#perSistema', 'CONF-45-D'); await destaca(['#persianaRes'], 1600);
    await subtitulo('Resistencia al viento: UNE-EN 13659 con la acción del CTE');
    await clic('#vientoOn', .04, .5); await sleep(500); await elegir('#vientoZona', 'C'); await escribir('#vientoAltura', 15); await sleep(400);
    await destaca(['#persianaRes'], 2200);
    await subtitulo('Y la persiana, simulada en el 3D');
    await foco('#visor', 830, { arriba: 120, padY: 60, padX: 14 }); await sleep(300);
    await arrastrar('#ventanaCierre', .5, .5, .95, .5, 14, 60); await sleep(1600);
  }
  if (N === 5) {
    await rotulo('Fijación a la obra', 'Marco de la ventana, revoco y cartelas al forjado');
    await foco('#marco', 600, { arriba: 160, padY: 70 }); await sleep(200);
    await elegir('#marco', 'alu70'); await elegir('#cartelas', '0'); await esperaFlecha();
    await subtitulo('Sin cartelas, un hueco de 2,4 m no cumple la flecha por viento');
    await foco('#flecha', 830, { arriba: 120, padY: 50, padX: 14 }); await sleep(2000);
    await subtitulo('Con las cartelas necesarias, sí');
    await foco('#cartelas', 600, { arriba: 160, padY: 70 }); await elegir('#cartelas', 'auto'); await esperaFlecha();
    await foco('#flecha', 830, { arriba: 120, padY: 50, padX: 14 }); await sleep(1800);
    await subtitulo('Y cómo se fija cada cartela, en 3D: montada o despiezada');
    await foco('#detalleCartela', 440, { arriba: 120, padY: 30, padX: 20 }); await sleep(1200);
    await clic('input[name="vistaCartela"][value="despiece"]'); await sleep(2200);
  }

  if (N === 6) {
    await rotulo('Atenuación acústica', 'Estimación al momento del aislamiento a ruido aéreo');
    await foco('#acustica', 560, { arriba: 140, padY: 60, padX: 20 }); await destaca(['#acustica .kpi'], 1400);
    await subtitulo('Añade la lámina acústica de alta densidad…');
    await foco('#lamina', 600, { arriba: 150, padY: 70, padX: 20 }); await elegir('#lamina', 5); await esperaFlecha();
    await foco('#acustica', 560, { arriba: 140, padY: 60, padX: 20 }); await destaca(['#acustica .kpi'], 1500);
    await subtitulo('…y la placa de yeso acústica');
    await foco('#lamina', 600, { arriba: 150, padY: 70, padX: 20 }); await elegir('#pylTipo', 'acustica'); await esperaFlecha();
    await foco('#acustica', 560, { arriba: 140, padY: 60, padX: 20 }); await destaca(['#acustica .kpi'], 2200);
  }
  if (N === 7) {
    await rotulo('Modelo 3D', 'Gíralo, acércalo y mira el cajón sobre la ventana');
    await foco('#visor', 830, { arriba: 160, padY: 110, padX: 14 }); await sleep(300);
    await arrastrar('#visor', .6, .55, .35, .6, 14, 50); await sleep(300);
    await subtitulo('Corta la sección por cualquier punto');
    await clic('#corte'); await arrastrar('#posCorte', .5, .5, .2, .5, 4, 80); await sleep(700); await clic('#corte');
    await subtitulo('Simula el viento y el peso: la deformación, exagerada');
    await clic('input[name="sim"][value="viento"]'); await sleep(2200); await clic('input[name="sim"][value="peso"]'); await sleep(2000); await clic('input[name="sim"][value=""]'); await sleep(500);
  }
  if (N === 8) {
    await rotulo('Presupuesto por líneas', 'Una línea por ventana, con su referencia y cantidad');
    await foco('#cantidad', 620, { arriba: 160, padY: 60 }); await escribir('#cantidad', 18); await escribir('#referencia', 'Vivienda 2A');
    await destaca(['#precioLinea'], 1000); await clic('#btnAnadir'); await sleep(500);
    await subtitulo('Cambia las medidas y añade la siguiente ventana');
    await foco('#ancho', 560, { arriba: 120, padY: 60 }); await escribir('#ancho', 900);
    await foco('#cantidad', 620, { arriba: 160, padY: 60 }); await escribir('#cantidad', 6); await escribir('#referencia', 'Baño'); await clic('#btnAnadir'); await sleep(500);
    await subtitulo('Acústica y CO₂ en cada línea · imprimir o guardar el presupuesto');
    await foco('#lineas', 900, { arriba: 120, padY: 70, padX: 20 }); await destaca(['#lineas th:nth-child(5)', '#lineas td:nth-child(5)'], 1800);
    await destaca(['#btnImprimir', '#btnExportar', 'label[for="fichImportar"]'], 1600);
  }
  if (N === 9) {
    await rotulo('Montaje, DXF, BIM y CO₂', 'Guía de montaje paso a paso, lista para imprimir');
    await foco('#montaje', 830, { arriba: 90, padY: 20, padX: 14 }); await sleep(600); await destaca(['#btnMontaje'], 900);
    await desplazar((await fr.evaluate(() => scrollY)) + 1250, 3800); await sleep(500);
    await subtitulo('Sección y piezas de corte en DXF, y modelo BIM (IFC4)');
    await foco('#montaje [data-pulsa="btnDxf"]', 760, { arriba: 260, padY: 120, padX: 20 }); await sobre('#montaje [data-pulsa="btnDxf"]'); await destaca(['#montaje [data-pulsa]'], 1500);
    await subtitulo('Huella de CO₂: los kg de cada material, en la Calculadora de CO₂');
    await fr.evaluate(() => { window.open = u => { location.href = new URL(u, location.href).href; }; });
    await clic('#montaje [data-pulsa="btnCO2"]'); await sleep(500); await marca('corte_ini');
    await fr.waitForFunction(() => /Calculadora/i.test(document.title) && document.querySelector('#resultadosCalculo') && /Huella total/.test(document.querySelector('#resultadosCalculo').textContent), null, { timeout: 30000 });
    await estilo(); await fr.evaluate(() => scrollTo(0, 0)); await camara(0, 0, 1280, 0); await sleep(500);
    await foco('#resultadosCalculo', 900, { arriba: 120, padY: 40, padX: 20 }); await sleep(400); await marca('corte_fin'); await sleep(3400);
  }

  if (N === 11) {
    const kpis = async (ms) => { await foco('#flecha', 830, { arriba: 120, padY: 50, padX: 14 }); await destaca(['#flecha .kpi:first-child'], ms); };
    await rotulo('1 · La luz manda', 'Hueco de 1,2 m, sin cartelas: flecha por viento hacia la vivienda');
    await kpis(1700);
    await foco('#ancho', 560, { arriba: 120, padY: 60 }); await escribir('#ancho', 2400); await esperaFlecha();
    await subtitulo('2,4 m: el doble de hueco, 16 veces más flecha; el admisible (L/200) solo se dobla');
    await kpis(2600);
    await rotulo('2 · La ventana trabaja con el cajón', 'Sin contar la rigidez del marco, la flecha se dispara');
    await foco('#marco', 600, { arriba: 160, padY: 70 }); await elegir('#marco', 'nd'); await esperaFlecha(); await kpis(1800);
    await subtitulo('Con un marco más rígido (aluminio de serie 85), de 24,1 a 15,1 mm');
    await foco('#marco', 600, { arriba: 160, padY: 70 }); await elegir('#marco', 'alu85'); await esperaFlecha(); await kpis(1800);
    await foco('#marco', 600, { arriba: 160, padY: 70 }); await elegir('#marco', 'alu60'); await esperaFlecha();
    await rotulo('3 · Zona, entorno y altura', 'La presión del CTE: la flecha crece en proporción');
    await foco('#vientoZona', 600, { arriba: 200, padY: 90 }); await elegir('#vientoEntorno', 'I'); await escribir('#vientoAltura', 30); await esperaFlecha();
    await foco('#flecha', 830, { arriba: 120, padY: 50, padX: 14 }); await destaca(['#flecha .kpi:first-child'], 1300);
    await subtitulo('Frente al mar y a 30 m, la presión sobre el cajón se dobla');
    await foco('#flechaDatos', 700, { arriba: 160, padY: 40, padX: 20 }); await destaca(['#flechaDatos tr:nth-child(2)'], 2000);
    await foco('#vientoZona', 600, { arriba: 200, padY: 90 }); await elegir('#vientoEntorno', 'IV'); await escribir('#vientoAltura', 10); await esperaFlecha();
    await rotulo('4 · Cartelas al forjado', 'De vuelta a zona urbana: las cartelas son apoyos intermedios');
    await foco('#cartelas', 600, { arriba: 160, padY: 70 }); await elegir('#cartelas', 'auto'); await esperaFlecha();
    await kpis(1800);
    await subtitulo('Y se comprueba cada cartela: empuje y anclaje M10 al forjado');
    await foco('#flechaDatos', 700, { arriba: 160, padY: 40, padX: 20 }); await destaca(['#flechaDatos tr:nth-last-child(-n+3)'], 2200);
    await rotulo('5 · La deformada, a escala', 'Viento sobre el cajón, con y sin cartelas');
    await foco('#visor', 830, { arriba: 160, padY: 110, padX: 14 }); await clic('input[name="sim"][value="viento"]'); await sleep(2000);
    await clic('#simSin', .04, .5); await sleep(2200); await clic('#simSin', .04, .5); await sleep(1500);
  }
  if (N === 10) {
    await rotulo('Pedido online', 'Envío gratis a la provincia de Barcelona desde 2.000 € sin IVA');
    await foco('#pedido', 880, { arriba: 80, padY: 20, padX: 20 }); await sleep(300);
    await destaca(['#entregaNota', '#totalesPedido'], 1800);
    await subtitulo('O recogida en el taller, o te presupuestamos el transporte');
    await elegir('#entrega', 'taller'); await sleep(700); await elegir('#entrega', 'barcelona');
    await subtitulo('Tus datos, las condiciones y pago con tarjeta · entrega en 2 semanas');
    await escribir('#c_nombre', 'Construcciones Ejemplo'); await escribir('#c_email', 'obra@ejemplo.com');
    await clic('#acepto', .03, .5); await sleep(300); await sobre('#btnPedido', .5, .55); await sleep(1800);
  }

  await marca('medio_fin');
  const sig = V.sig ? VIDEOS[V.sig] : null;
  await tarjeta(`<span class="logo">AISLAN<b>TECH</b></span><h1>${V.titulo}</h1><div class="raya"></div>${sig ? `<p class="sig">Siguiente: <b>${V.sig}/${TOTAL} · ${sig.titulo}</b></p>` : V.solo ? '<p class="sig">Estimación por cálculo, sin ensayo.<br>Confírmala con la dirección técnica.</p>' : '<p class="sig">Cajón túnel a medida para obra de alta eficiencia</p>'}<span class="url">aislantech.es/presupuestador-cajon</span>`, true);
  await sleep(2800);
  await cdp.send('Page.stopScreencast'); await sleep(300);
  fs.writeFileSync(path.join(DIR, 'tiempos.json'), JSON.stringify({ frames, cortes }));
  const d = frames[frames.length - 1][1] - frames[0][1];
  console.log(`vídeo ${N}: ${frames.length} fotogramas · ${d.toFixed(1)} s grabados`);
  await b.close();
})();
