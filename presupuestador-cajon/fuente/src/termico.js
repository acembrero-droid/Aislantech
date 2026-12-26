// Conexión con Aislantherm v2: modelo térmico de la sección, cálculo en Web Worker con el
// MISMO núcleo verificado (src/termico/aislantherm-core.txt = <script id="at-core"> de Aislantherm v2),
// dibujo del campo de temperaturas y exportación de proyecto para abrirlo en Aislantherm v2.
import CORE from './termico/aislantherm-core.txt';
import { teselar } from './geometria.js';

export const NUCLEO = CORE;
export const PYL_ESPESOR = 12.5;
const LAMBDA_FIJA = { OSB: 0.13, ACERO: 50, PYL: 0.25 };   // EN ISO 10456 / EN ISO 10077-2 (orientativos)
// Perfil T: la chapa de 0,5 mm va plegada dentro de un alojamiento de ~1 mm del boceto. Se modela el alojamiento
// con un λ equivalente que conserva la conductancia de la chapa (λ·e = 50 × 0,5 = 25 × 1). Comprobado: con el
// alojamiento macizo de acero (λ 50) U y fRsi varían < 0,001; el resultado no depende del detalle del plegado.
export const LAMBDA_EQ_PERFIL_T = 25;
export const CAMARA = {
  cav_vent: 'Bien ventilada (= exterior, Rs 0,13)',
  cav_slight: 'Ligeramente ventilada (2·λeq)',
  cav_unvent: 'No ventilada (λeq)',
};

// Polígonos con su «componente». mat = material de EPS elegido { nombre, lambda }.
// Lámina acústica de alta densidad: λ PROVISIONAL (la ficha del fabricante no estaba disponible). Se puede
// sustituir desde config/tarifas.js (laminaAcustica.lambda).
export const LAMBDA_LAMINA_POR_DEFECTO = 0.25;
// placa: resultado de placaDe() (src/placa.js). Si no se da y pyl = true, una placa estándar de 12,5 mm (λ 0,25).
// recrecido: material de los recrecidos { nombre, lambda } (por defecto, el del cajón).
export function modeloTermico(sec, { mat, pyl, placa, camara = 'cav_vent', lamina = {}, recrecido = null }) {
  const pl = placa || (pyl ? { espesorTotal: PYL_ESPESOR, lambda: LAMBDA_FIJA.PYL, texto: '12,5 mm estándar' } : null);
  const pts = segs => teselar(segs, 0.5).map(([x, y]) => ({ x, y }));
  const polys = [];
  for (const p of sec.piezas) {
    const comp = p.material === 'EPS' ? 'eps' : p.alojamiento ? 'acero_t' : p.material.toLowerCase();
    polys.push({ pts: pts(p.contorno), comp, nombre: p.nombre, sinBorde: p.sinBorde });
    // cabeza hueca del perfil T y cámaras del premarco: aire cerrado
    for (const isla of p.islas || []) polys.push({ pts: pts(isla), comp: p.alojamiento || p.islasAire ? 'holgura' : comp, nombre: p.nombre, sinBorde: p.sinBorde });
  }
  polys.push({ pts: pts(sec.aire.camara), comp: 'camara', nombre: 'Cámara del rollo' });
  sec.aire.holguras.forEach(g => polys.push({ pts: pts(g), comp: 'holgura', nombre: 'Holgura de junta' }));
  // Cara interior acabada: la placa va sobre el recrecido interior (si lo hay) y sube hasta la coronación del recrecido superior.
  const env = sec.envolvente || { x0: 0, y1: sec.H }, x0 = env.x0, y1 = env.y1;
  // Su cara de contacto pasa por los vértices de las piezas en x = x0 (aristas compartidas: ver bordes()).
  if (pl) {
    const t = pl.espesorTotal, ys = [...new Set(polys.flatMap(p => p.pts).filter(q => Math.abs(q.x - x0) < 1e-9 && q.y > 1e-9 && q.y < y1 - 1e-9).map(q => q.y))].sort((m, n) => m - n);
    polys.push({ pts: [{ x: x0 - t, y: 0 }, { x: x0, y: 0 }, ...ys.map(y => ({ x: x0, y })), { x: x0, y: y1 }, { x: x0 - t, y: y1 }], comp: 'pyl', nombre: `Placa de yeso laminado ${pl.texto}` });
  }
  const rm = recrecido || mat;
  const materiales = {
    eps: { nombre: mat.nombre, k: mat.lambda, kind: 'solid', color: '#e4e7ea' },
    osb: { nombre: 'Tablero OSB', k: LAMBDA_FIJA.OSB, kind: 'solid', color: '#c9a227' },
    acero: { nombre: 'Acero galvanizado · ángulo 0,5 mm', k: LAMBDA_FIJA.ACERO, kind: 'solid', color: '#7f8c8d' },
    acero_t: { nombre: `Perfil T acero galvanizado 0,5 mm (λ equivalente en alojamiento de 1 mm)`, k: LAMBDA_EQ_PERFIL_T, kind: 'solid', color: '#566573' },
    acustica: { nombre: `${lamina.nombre || 'Lámina acústica de alta densidad'}`, k: lamina.lambda ?? LAMBDA_LAMINA_POR_DEFECTO, kind: 'solid', color: '#5d4037' },
    neopor: { nombre: `${rm.nombre} · recrecidos`, k: rm.lambda, kind: 'solid', color: '#b0b6bd' },
    pyl: { nombre: `Placa de yeso laminado${pl ? ' ' + pl.texto : ''}`, k: pl ? pl.lambda : LAMBDA_FIJA.PYL, kind: 'solid', color: '#eceff1' },
    camara: { nombre: 'Cámara del rollo · ' + CAMARA[camara], k: 0, kind: camara, color: '#b3e5fc' },
    holgura: { nombre: 'Holguras de junta · aire no ventilado (λeq)', k: 0, kind: 'cav_unvent', color: '#ecf0f1' },
  };
  if (!sec.piezas.some(p => p.material === 'ACUSTICA')) delete materiales.acustica;
  if (!sec.piezas.some(p => p.material === 'NEOPOR')) delete materiales.neopor;
  // Con recrecidos la sección crece: se sube la resolución para conservar el tamaño de celda del cajón sin recrecidos
  // (con 600 fijo, P270/L25 + 60/40/30 daba 1,1 % en la comprobación de malla; escalado, 0,3 %).
  const t = pl ? pl.espesorTotal : 0, E = sec.envolvente || { ancho: sec.P, alto: sec.H };
  // Lo mismo con cajones de más de 300 mm (gran formato): la celda no pasa de la de un cajón de 300 mm. Hasta 300 mm, escala 1.
  const escalaMalla = Math.max(E.ancho + t, E.alto) / Math.min(Math.max(sec.P + t, sec.H), 300);
  return { polys, materiales, bordes: bordes(polys), lp: y1, escalaMalla };
}

// Contornos exteriores del modelo: x mínima = cara interior (Rsi), x máxima = cara exterior (Rse), resto adiabático.
function bordes(polys) {
  const m = new Map(), r = v => Math.round(v * 1000);
  for (const p of polys) if (!p.sinBorde) p.pts.forEach((a, i) => {
    const b = p.pts[(i + 1) % p.pts.length];
    const k1 = `${r(a.x)},${r(a.y)}|${r(b.x)},${r(b.y)}`, k2 = `${r(b.x)},${r(b.y)}|${r(a.x)},${r(a.y)}`;
    if (m.has(k2)) m.get(k2).n++; else if (m.has(k1)) m.get(k1).n++; else m.set(k1, { p1: a, p2: b, n: 1 });
  });
  let minX = Infinity, maxX = -Infinity; polys.forEach(p => p.pts.forEach(q => { minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); }));
  return [...m.values()].filter(e => e.n === 1).map(e => {
    let type = 3;
    if (Math.abs(e.p1.x - minX) < 1e-3 && Math.abs(e.p2.x - minX) < 1e-3) type = 2;
    else if (Math.abs(e.p1.x - maxX) < 1e-3 && Math.abs(e.p2.x - maxX) < 1e-3) type = 1;
    return { p1: e.p1, p2: e.p2, type };
  });
}

export function parametrosSolver(modelo, { res = 600, ti = 20, te = 0, mallado = true } = {}) {
  const ids = Object.keys(modelo.materiales);
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  modelo.polys.forEach(p => p.pts.forEach(q => { a = Math.min(a, q.x); b = Math.max(b, q.x); c = Math.min(c, q.y); d = Math.max(d, q.y); }));
  const mx = (b - a) * 0.05, my = (d - c) * 0.05;
  return {
    polygons: modelo.polys.map(p => ({ pts: p.pts, matIdx: ids.indexOf(p.comp) })),
    materials: ids.map(id => ({ k: modelo.materiales[id].k, kind: modelo.materiales[id].kind })),
    boundaryEdges: modelo.bordes, bounds: { minX: a - mx, maxX: b + mx, minY: c - my, maxY: d + my },
    res: Math.round(res * (modelo.escalaMalla || 1)), te, ti, emiss: 0.9, flowDir: 'h', dTcav: 10, lp: modelo.lp / 1000, meshCheck: mallado, RsU: { vent: 0.13 }, RsF: { vent: 0.13 },
  };
}

// ---------------- Web Worker (Blob: funciona también abriendo el HTML con doble clic) ----------------
let urlWorker = null;
function crearWorker() {
  if (!urlWorker) urlWorker = URL.createObjectURL(new Blob([CORE + `
self.onmessage = function (e) { const m = e.data; try {
  if (m.modo === 'analizar') { const r = AT_analyze(m.params, pr => self.postMessage({ tipo: 'progreso', valor: pr }));
    self.postMessage({ tipo: 'ok', id: m.id, r }, [r.T.buffer, r.TF.buffer, r.kGrid.buffer]); }
  else if (m.modo === 'verificar') { self.postMessage({ tipo: 'ok', id: m.id, r: AT_runVerification() }); }
} catch (err) { self.postMessage({ tipo: 'error', id: m.id, mensaje: (err && err.message) || String(err) }); } };`], { type: 'application/javascript' }));
  return new Worker(urlWorker);
}
// Cola: un cálculo cada vez (cada uno usa un núcleo de CPU durante unos segundos).
let cola = Promise.resolve();
export function calcular(params, alProgreso) {
  const tarea = () => new Promise((ok, ko) => {
    const w = crearWorker();
    w.onmessage = e => {
      const m = e.data;
      if (m.tipo === 'progreso') { if (alProgreso) alProgreso(m.valor); return; }
      w.terminate(); m.tipo === 'ok' ? ok(m.r) : ko(new Error(m.mensaje));
    };
    w.onerror = er => { w.terminate(); ko(new Error(er.message || 'Error en el cálculo')); };
    w.postMessage({ modo: 'analizar', params, id: 1 });
  });
  const p = cola.then(tarea, tarea); cola = p.catch(() => {}); return p;
}
export function verificarNucleo() {
  return new Promise((ok, ko) => {
    const w = crearWorker();
    w.onmessage = e => { w.terminate(); e.data.tipo === 'ok' ? ok(e.data.r) : ko(new Error(e.data.mensaje)); };
    w.postMessage({ modo: 'verificar', id: 1 });
  });
}
export const VERSION_NUCLEO = (CORE.match(/AT_VERSION\s*=\s*'([^']+)'/) || [])[1] || '?';

// Resumen numérico que se guarda con la línea (sin los campos de temperatura)
export function resumen(r, { ti, te, fRsiMin = 0.7 }) {
  return {
    U: r.U, L2D: r.L2D, fRsi: r.fRsi, tsiMin: r.tsiMin, tsiMinX: r.tsiMinX, tsiMinY: r.tsiMinY, ti, te, fRsiMin,
    cumpleFRsi: r.fRsi >= fRsiMin - 1e-12, convergido: r.conv.U.ok && r.conv.F.ok,
    malla: r.mesh ? r.mesh.change : null, res: r.grid ? Math.round(Math.max(r.grid.nx, r.grid.ny)) : null,
    version: r.version, fecha: new Date().toISOString(),
  };
}

// ---------------- Dibujo del campo de temperaturas ----------------
export function pintarCampo(canvas, r, modelo, { ti, te }) {
  const ctx = canvas.getContext('2d'), W = canvas.width, Hc = canvas.height;
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  modelo.polys.forEach(p => p.pts.forEach(q => { a = Math.min(a, q.x); b = Math.max(b, q.x); c = Math.min(c, q.y); d = Math.max(d, q.y); }));
  const s = Math.min((W - 60) / (b - a), (Hc - 70) / (d - c));
  const ox = (W - (b - a) * s) / 2 - a * s, oy = (Hc + (d - c) * s) / 2 + c * s - 10;
  const X = x => ox + x * s, Y = y => oy - y * s;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, Hc);
  const g = r.grid, T = r.TF, K = r.kGrid, cs = g.h * s;
  for (let i = 0; i < g.ny; i++) for (let j = 0; j < g.nx; j++) {
    const k = i * g.nx + j; if (!(K[k] > 0)) continue;
    const f = Math.max(0, Math.min(1, (T[k] - te) / (ti - te)));
    ctx.fillStyle = `hsl(${(1 - f) * 240},75%,50%)`; ctx.fillRect(X(g.x0 + j * g.h), Y(g.y0 + (i + 1) * g.h), cs + 0.6, cs + 0.6);
  }
  ctx.fillStyle = 'rgba(160,0,0,0.95)';            // isoterma 13 °C
  for (let i = 0; i < g.ny; i++) for (let j = 0; j < g.nx; j++) {
    const k = i * g.nx + j; if (!(K[k] > 0)) continue;
    if (j < g.nx - 1 && K[k + 1] > 0 && (T[k] - 13) * (T[k + 1] - 13) < 0) ctx.fillRect(X(g.x0 + (j + 1) * g.h) - 1, Y(g.y0 + (i + 0.5) * g.h) - 1, 2, 2);
    if (i < g.ny - 1 && K[k + g.nx] > 0 && (T[k] - 13) * (T[k + g.nx] - 13) < 0) ctx.fillRect(X(g.x0 + (j + 0.5) * g.h) - 1, Y(g.y0 + (i + 1) * g.h) - 1, 2, 2);
  }
  for (const p of modelo.polys) {
    ctx.beginPath(); p.pts.forEach((q, i) => i ? ctx.lineTo(X(q.x), Y(q.y)) : ctx.moveTo(X(q.x), Y(q.y))); ctx.closePath();
    if (p.comp === 'camara' && modelo.materiales.camara.kind === 'cav_vent') { ctx.fillStyle = 'rgba(179,229,252,0.55)'; ctx.fill(); }
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 0.7; ctx.stroke();
  }
  ctx.lineWidth = 4;
  for (const e of modelo.bordes) {
    if (e.type === 3) continue;
    ctx.strokeStyle = e.type === 2 ? '#d32f2f' : '#1976d2';
    ctx.beginPath(); ctx.moveTo(X(e.p1.x), Y(e.p1.y)); ctx.lineTo(X(e.p2.x), Y(e.p2.y)); ctx.stroke();
  }
  ctx.font = 'bold 13px Montserrat, sans-serif'; ctx.fillStyle = '#d32f2f'; ctx.textAlign = 'left'; ctx.fillText('INTERIOR', X(a), Y(c) + 22);
  ctx.fillStyle = '#1976d2'; ctx.textAlign = 'right'; ctx.fillText('EXTERIOR', X(b), Y(c) + 22); ctx.textAlign = 'left';
  if (r.tsiMinX !== null && r.tsiMinX !== undefined) {
    const px = X(r.tsiMinX), py = Y(r.tsiMinY);
    ctx.beginPath(); ctx.arc(px, py, 8, 0, 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 2; ctx.stroke();
    const lab = `θsi,min ${r.tsiMin.toFixed(1).replace('.', ',')} °C`; ctx.font = 'bold 12px Montserrat, sans-serif';
    const lw = ctx.measureText(lab).width; ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.fillRect(px + 10, py - 20, lw + 8, 17);
    ctx.fillStyle = '#d32f2f'; ctx.fillText(lab, px + 14, py - 7);
  }
  // escala
  const y0 = Hc - 16, x0 = 30, wE = W - 60;
  for (let i = 0; i < wE; i++) { ctx.fillStyle = `hsl(${(1 - i / wE) * 240},75%,50%)`; ctx.fillRect(x0 + i, y0, 1, 8); }
  ctx.fillStyle = '#555'; ctx.font = '11px Open Sans, sans-serif';
  ctx.fillText(`${te} °C`, x0, y0 - 3); ctx.textAlign = 'right'; ctx.fillText(`${ti} °C`, x0 + wE, y0 - 3);
  ctx.textAlign = 'center'; ctx.fillText('campo de temperaturas (Rsi 0,25) · línea roja: isoterma 13 °C', W / 2, y0 - 3); ctx.textAlign = 'left';
}

// ---------------- Exportación a Aislantherm v2 ----------------
// Catálogo por defecto de Aislantherm v2 (el proyecto sustituye la lista de materiales al cargarse).
const CATALOGO_V2 = [
  ['— Sin asignar —', 0, '#e0e0e0', 'unassigned'], ['Cavidad aire NO ventilada (λeq ISO 10077-2)', 0, '#ecf0f1', 'cav_unvent'],
  ['Cavidad aire ligeramente ventilada (2·λeq)', 0, '#d5dbdb', 'cav_slight'], ['Cavidad aire BIEN ventilada (= exterior)', 0, '#b3e5fc', 'cav_vent'],
  ['Aluminio', 160, '#95a5a6', 'solid'], ['Acero (Carbono)', 50, '#546e7a', 'solid'], ['Acero Inoxidable', 17, '#b0bec5', 'solid'],
  ['Poliamida 25% FV', 0.30, '#d35400', 'solid'], ['PVC Rígido', 0.17, '#9b59b6', 'solid'], ['EPDM / Juntas', 0.25, '#2c3e50', 'solid'],
  ['Silicona', 0.35, '#00bcd4', 'solid'], ['Madera Blanda', 0.13, '#d3a36a', 'solid'], ['Madera Dura', 0.18, '#8d6e63', 'solid'],
  ['Tablero OSB', 0.13, '#c9a227', 'solid'], ['Vidrio Sódico', 1.0, '#81d4fa', 'solid'], ['Ladrillo Macizo (CTE)', 0.87, '#d84315', 'solid'],
  ['Aislante XPS (CTE)', 0.034, '#f1c40f', 'solid'], ['Aislante EPS (CTE)', 0.039, '#ffee58', 'solid'], ['Poliuretano PUR (CTE)', 0.028, '#f39c12', 'solid'],
  ['Lana Mineral MW (CTE)', 0.035, '#a1887f', 'solid'],
].map(([name, k, color, kind]) => ({ name, k, color, kind }));

export function proyectoAislantherm(lineas) {
  const materials = CATALOGO_V2.map(m => ({ ...m }));
  const idx = (nombre, k, kind, color) => {
    let i = materials.findIndex(m => m.kind === kind && (kind !== 'solid' || (Math.abs(m.k - k) < 1e-9 && m.name === nombre)));
    if (i < 0) { materials.push({ name: nombre, k, color, kind }); i = materials.length - 1; }
    return i;
  };
  const workspaces = lineas.map(({ nombre, modelo, ti = 20, te = 0 }) => {
    const ids = {};
    for (const [id, m] of Object.entries(modelo.materiales)) ids[id] = m.kind === 'solid' ? idx(`${m.nombre} (λ ${m.k})`, m.k, 'solid', m.color) : idx(null, 0, m.kind);
    const polygons = modelo.polys.map(p => {
      let A = 0; p.pts.forEach((q, i) => { const n = p.pts[(i + 1) % p.pts.length]; A += q.x * n.y - n.x * q.y; });
      return { pts: p.pts, signedArea: A / 2, area: Math.abs(A / 2), matIdx: ids[p.comp] };
    });
    const bE = modelo.bordes.map(e => ({ p1: e.p1, p2: e.p2, type: e.type }));
    const adj = bE.map(() => []);
    for (let i = 0; i < bE.length; i++) for (let j = i + 1; j < bE.length; j++) {
      const A = bE[i], B = bE[j], dd = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
      if (Math.min(dd(A.p1, B.p1), dd(A.p1, B.p2), dd(A.p2, B.p1), dd(A.p2, B.p2)) < 0.2) { adj[i].push(j); adj[j].push(i); }
    }
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    polygons.forEach(p => p.pts.forEach(q => { minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minY = Math.min(minY, q.y); maxY = Math.max(maxY, q.y); }));
    return {
      name: nombre, polygons, boundaryEdges: bE, boundaryAdj: adj, minX, maxX, minY, maxY, cropRect: null, calcBounds: null,
      zoomLevel: 1, offsetX: 0, offsetY: 0, baseScale: 1, T: null, kGrid: null, TF: null, showThermalMap: false, showIsotherms: false,
      lastU: 0, lastFlux: 0, lastL2D: 0, lastFRsi: 0, lastTsiMin: 0, lastTsiMinX: null, lastTsiMinY: null, lastAlgo: 'FDM · gradiente conjugado (v2)', results: null,
      settings: { tol: 0.1, Lp: modelo.lp, tExt: te, tInt: ti, res: Math.round(600 * (modelo.escalaMalla || 1)), emiss: 0.9, flowDir: 'h', dTcav: 10, rsVent: 0.13, fRsiMin: 0.70, meshCheck: true, psi: [] },
    };
  });
  return { format: 'aislantherm', version: VERSION_NUCLEO, origen: 'Presupuestador cajón túnel · AISLANTECH', materials, workspaces };
}
