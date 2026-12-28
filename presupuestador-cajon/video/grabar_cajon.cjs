// Graba el presupuestador de cajón túnel real (aislantech.es) dentro de escenario_cajon.html con CDP screencast.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const WDEV = fs.readFileSync(process.argv[2], 'utf8').trim(), DIR = process.argv[3];
fs.rmSync(DIR, { recursive: true, force: true }); fs.mkdirSync(DIR, { recursive: true });
const NX = 40, NY = 262 + 44, VW = 1000, VH = 924;
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1.5 });
  await ctx.route(/cloudflareinsights/, r => r.abort());
  await ctx.route(/pagos\.aislantech\.es/, async r => { const u = r.request().url().replace(/https:\/\/pagos\.aislantech\.es/, WDEV);
    const res = await r.fetch({ url: u, headers: { ...r.request().headers(), origin: 'https://aislantech.es' } }); await r.fulfill({ response: res }); });
  // El escenario se sirve (solo en este navegador) desde el mismo origen que la app: así el iframe es del mismo origen y recibe el ratón
  await ctx.route('https://aislantech.es/__escenario_video__.html', r => r.fulfill({ body: fs.readFileSync(path.join(__dirname, 'escenario_cajon.html'), 'utf8'), contentType: 'text/html; charset=utf-8' }));
  const p = await ctx.newPage(); await p.goto('https://aislantech.es/__escenario_video__.html');
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => { localStorage.clear(); document.getElementById('marco').src = 'https://aislantech.es/presupuestador-cajon/'; });
  await p.waitForFunction(() => document.getElementById('marco').contentWindow && true);
  let fr; for (let i = 0; i < 100 && !fr; i++) { fr = p.frames().find(x => x.url().includes('presupuestador-cajon')); await sleep(100); }
  await fr.waitForFunction(() => document.querySelector('#visor canvas') && /Tarifa vigente/.test(document.getElementById('origenPrecios')?.textContent || ''), null, { timeout: 30000 });
  await fr.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.body.style.scrollBehavior = 'auto'; localStorage.clear(); const s = document.createElement('style'); s.textContent = '.col-form{position:static!important}.resalta{outline:4px solid #EDD00E!important;outline-offset:3px;border-radius:6px}'; document.head.appendChild(s); });
  await sleep(1500);

  // cámara: muestra la región del iframe (coordenadas de su ventana) que empieza en (x, y) con ancho w
  let cam = { x: 0, y: 0, s: VW / 1280 };
  const camara = async (x, y, w, dur = 1100) => { const s = VW / w; cam = { x, y, s };
    await p.evaluate(([x, y, s, dur]) => { const m = document.getElementById('marco'); m.style.transitionDuration = dur + 'ms'; m.style.transform = `translate(${-x * s}px,${-y * s}px) scale(${s})`; }, [x, y, s, dur]); };
  const rect = sel => fr.evaluate(s => { const e = document.querySelector(s); const b = (e.closest('.opt') || e).getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height }; }, sel);
  const aPagina = (x, y) => [NX + (x - cam.x) * cam.s, NY + (y - cam.y) * cam.s];
  const desplazar = (y, dur) => fr.evaluate(([d, dur]) => new Promise(res => { const y0 = scrollY, t0 = performance.now();
      const paso = t => { const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; scrollTo(0, y0 + (d - y0) * e); k < 1 ? requestAnimationFrame(paso) : res(); }; requestAnimationFrame(paso); }), [y, dur]);
  // Enfoca un elemento: lo sube a 'arriba' px de la ventana del iframe y encuadra con ancho w
  const foco = async (sel, w, { padX = 16, arriba = 70, padY = 16, dur = 1200, dx = 0 } = {}) => {
    const r = await rect(sel), sy = await fr.evaluate(() => scrollY), max = await fr.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    const dest = Math.max(0, Math.min(max, r.y + sy - arriba)), yEnVista = r.y + sy - dest;
    await Promise.all([desplazar(dest, dur), camara(r.x - padX + dx, yEnVista - padY, w, dur)]); await sleep(dur > 0 ? 150 : 0);
    const r2 = await rect(sel), sy2 = await fr.evaluate(() => scrollY);
    console.log('foco', sel, 'r', Math.round(r.y), 'sy', Math.round(sy), 'dest', Math.round(dest), 'max', max, '→ sy', Math.round(sy2), 'r', Math.round(r2.y), 'esperado', Math.round(yEnVista)); };
  const cursor = async (x, y, ms = 750) => { await p.evaluate(([x, y, ms]) => { const c = document.getElementById('cursor'); c.style.transition = `transform ${ms}ms cubic-bezier(.45,.05,.25,1)`; c.style.transform = `translate(${x - 4}px,${y - 2}px)`; }, [x, y, ms]); await sleep(ms + 60); };
  const sobre = async (sel, fx = .5, fy = .5) => { const r = await rect(sel); const [x, y] = aPagina(r.x + r.w * fx, r.y + r.h * fy); await cursor(x, y); await p.mouse.move(x, y); return [x, y]; };
  const onda = (x, y) => p.evaluate(([x, y]) => { const o = document.getElementById('onda'); o.style.left = x + 'px'; o.style.top = y + 'px'; o.classList.remove('on'); void o.offsetWidth; o.classList.add('on'); }, [x, y]);
  const clic = async (sel, fx, fy) => { console.log('clic', sel, JSON.stringify(await rect(sel)), await fr.evaluate(s => { const e = document.querySelector(s); return e.disabled + ' ' + e.tagName; }, sel)); const [x, y] = await sobre(sel, fx, fy); await onda(x, y); await p.mouse.click(x, y); await sleep(300); };
  const elegir = async (sel, v) => { const [x, y] = await sobre(sel, .35); await onda(x, y); await sleep(250); await fr.selectOption(sel, String(v)); await sleep(400); };
  const escribir = async (sel, v) => { await clic(sel, .3); await p.keyboard.press('Control+A'); await p.keyboard.type(String(v), { delay: 150 }); await sleep(300); };
  const resaltar = (sels, on) => fr.evaluate(([sels, on]) => sels.forEach(s => document.querySelectorAll(s).forEach(e => e.classList.toggle('resalta', on))), [sels, on]);
  const rotulo = async (paso, t, sub) => { await p.evaluate(([paso, t, sub]) => { const ids = ['paso', 'titulo', 'sub']; ids.forEach(i => document.getElementById(i).style.opacity = 0);
    setTimeout(() => { document.getElementById('paso').textContent = paso; document.getElementById('titulo').textContent = t; document.getElementById('sub').textContent = sub; ids.forEach(i => document.getElementById(i).style.opacity = 1); }, 350); }, [paso, t, sub]); await sleep(700); };
  const tarjeta = (html, ver) => p.evaluate(([html, ver]) => { const t = document.getElementById('tarjeta'); if (html) t.innerHTML = html; t.style.opacity = ver ? 1 : 0; }, [html, ver]);

  await camara(0, 0, 1280, 0);
  // --- screencast ---
  const cdp = await ctx.newCDPSession(p); const frames = [], cortes = []; let n = 0;
  cdp.on('Page.screencastFrame', async ({ data, metadata, sessionId }) => { const f = path.join(DIR, `f${String(n++).padStart(5, '0')}.jpg`);
    fs.writeFileSync(f, Buffer.from(data, 'base64')); frames.push([f, metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {}); });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1080, maxHeight: 1350, everyNthFrame: 1 });
  const marca = async tipo => { await sleep(50); cortes.push([tipo, Date.now() / 1000]); };

  // 0) Portada
  await tarjeta(`<span class="logo">AISLAN<b>TECH</b></span><h1>Cajón túnel a medida</h1><div class="raya"></div><p>Configúralo en 3D, comprueba su comportamiento térmico y pídelo online</p>`, true);
  await sleep(3400); await tarjeta(null, false); await sleep(600); await marca('medio_ini');

  // 1) Medidas
  await rotulo('1/9', 'Medidas del hueco', 'El cajón se dibuja en 3D mientras escribes');
  await foco('#ancho', 560, { arriba: 120, padY: 60 }); await sleep(300);
  await escribir('#ancho', 1400); await escribir('#alto', 1500);
  await resaltar(['#longitudTotal'], true); await sleep(900); await resaltar(['#longitudTotal'], false);
  await foco('#visor', 830, { arriba: 120, padY: 60, padX: 14 }); await sleep(2200);

  // 2) Sección
  await rotulo('2/9', 'Sección del cajón', 'Catálogo, medidas personalizadas o gran formato');
  await foco('#optP', 600, { arriba: 110, padY: 70 }); await sleep(200);
  await clic('input[name="P"][value="270"]'); await sleep(600); await clic('input[name="L"][value="35"]'); await sleep(700);
  await foco('#seccion', 500, { arriba: 140, padY: 50, padX: 20 }); await sleep(2400);

  // 3) Acústica
  await rotulo('3/9', 'Panel acústico', 'Lámina y placa acústica, con la atenuación estimada al momento');
  await foco('#acustica', 560, { arriba: 140, padY: 60, padX: 20 }); await sleep(900);
  await foco('#lamina', 600, { arriba: 150, padY: 70, padX: 20 }); await sleep(200);
  await elegir('#lamina', 5); await sleep(300); await elegir('#pylTipo', 'acustica'); await sleep(500);
  await foco('#acustica', 560, { arriba: 140, padY: 60, padX: 20 }); await resaltar(['#acustica .kpi'], true); await sleep(2400); await resaltar(['#acustica .kpi'], false);

  // 3) Térmica
  await rotulo('4/9', 'Comportamiento térmico', 'U y fRsi calculados con Aislantherm v2 en el navegador');
  await foco('#btnTermico', 520, { arriba: 140, padY: 50, padX: 20 }); await sleep(300);
  await clic('#btnTermico'); await sleep(1400); await marca('ini');
  await fr.waitForFunction(() => !document.getElementById('btnTermico').disabled && document.querySelector('#termKpis .kpi'), null, { timeout: 180000 });
  await marca('fin'); await sleep(400);
  await resaltar(['#termKpis'], true); await sleep(2600); await resaltar(['#termKpis'], false);
  await foco('#campo', 520, { arriba: 140, padY: 40, padX: 20 }).catch(() => {}); await sleep(1800);

  // 4) Persiana y viento
  await rotulo('5/9', 'Persiana y viento', 'Comprueba que el rollo cabe y la resistencia al viento');
  await foco('#perSistema', 600, { arriba: 140, padY: 70 }); await sleep(200);
  await clic('#vientoOn', .5, .5); await sleep(900);
  await resaltar(['#persianaRes'], true); await sleep(2600); await resaltar(['#persianaRes'], false);

  // 5) 3D
  await rotulo('6/9', 'Modelo 3D', 'Gíralo, córtalo y mira el cajón sobre la ventana');
  await foco('#visor', 830, { arriba: 120, padY: 60, padX: 14 }); await sleep(300);
  { const r = await rect('#visor'); const [x0, y0] = aPagina(r.x + r.w * .55, r.y + r.h * .55);
    await cursor(x0, y0); await p.mouse.move(x0, y0); await p.mouse.down();
    for (let i = 1; i <= 12; i++) { const x = x0 - i * 20, y = y0 + Math.sin(i / 12 * Math.PI) * 22; await p.mouse.move(x, y); await p.evaluate(([x, y]) => { const c = document.getElementById('cursor'); c.style.transition = 'none'; c.style.transform = `translate(${x - 4}px,${y - 2}px)`; }, [x, y]); await sleep(18); }
    await p.mouse.up(); await sleep(250); }
  await clic('#corte'); await sleep(400);
  { const r = await rect('#posCorte'); const [x0, y0] = aPagina(r.x + r.w * .5, r.y + r.h * .5), [x1] = aPagina(r.x + r.w * .15, 0);
    await cursor(x0, y0); await p.mouse.move(x0, y0); await p.mouse.down();
    for (let i = 1; i <= 10; i++) { const x = x0 + (x1 - x0) * i / 10; await p.mouse.move(x, y0); await p.evaluate(([x, y]) => { const c = document.getElementById('cursor'); c.style.transition = 'none'; c.style.transform = `translate(${x - 4}px,${y - 2}px)`; }, [x, y0]); await sleep(40); }
    await p.mouse.up(); }
  await sleep(1000); await clic('#corte'); await sleep(300);

  // 6) Presupuesto
  await rotulo('7/9', 'Presupuesto por líneas', 'Una línea por ventana · DXF, BIM (IFC) e informe térmico');
  await foco('#precioLinea', 620, { arriba: 160, padY: 60 }); await sleep(400);
  await escribir('#cantidad', 18); await escribir('#referencia', 'Vivienda 2A'); await resaltar(['#precioLinea'], true); await sleep(1200); await resaltar(['#precioLinea'], false);
  await clic('#btnAnadir'); await sleep(900);
  await foco('#lineas', 860, { arriba: 120, padY: 70, padX: 20 }); await sleep(800);
  await sobre('#btnIfcTodas'); await resaltar(['#btnDxfTodas', '#btnIfcTodas', '#btnAislanthermTodas'], true); await sleep(2200);
  await resaltar(['#btnDxfTodas', '#btnIfcTodas', '#btnAislanthermTodas'], false);
  await marca('archivos');

  // 7) Pedido
  await rotulo('9/9', 'Pide online', 'Envío gratis a la provincia de Barcelona desde 2.000 € · pago con tarjeta');
  await foco('#pedido', 860, { arriba: 80, padY: 20, padX: 20 }); await sleep(900);
  await resaltar(['#entregaNota'], true); await sleep(1600); await resaltar(['#entregaNota'], false);
  await escribir('#c_nombre', 'Construcciones Ejemplo'); await escribir('#c_email', 'obra@ejemplo.com');
  await escribir('#c_telefono', '600 000 000');
  await clic('#acepto'); await sleep(400); await sobre('#btnPedido', .5, .55); await sleep(2200);

  // Cierre
  await marca('medio_fin');
  await tarjeta(`<span class="logo">AISLAN<b>TECH</b></span><h1>Cajón túnel a medida para obra de alta eficiencia</h1><div class="raya"></div><p>3D · cálculo térmico · viento · DXF y BIM · pedido online</p><span class="url">aislantech.es/presupuestador-cajon</span>`, true);
  await sleep(4200);
  await cdp.send('Page.stopScreencast'); await sleep(300);
  fs.writeFileSync(path.join(DIR, 'tiempos.json'), JSON.stringify({ frames, cortes }));
  const d = frames[frames.length - 1][1] - frames[0][1];
  console.log(frames.length, 'fotogramas ·', d.toFixed(1), 's ·', (frames.length / d).toFixed(1), 'fps medios');
  await b.close();
})();
