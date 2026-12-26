// Modelo térmico del encuentro premarco + funda + muro para el núcleo Aislantherm v2.
// El cálculo, la cola del Web Worker, el resumen, el campo de temperaturas y la exportación a Aislantherm v2 son los
// MISMOS del presupuestador del cajón túnel (presupuestador-cajon/fuente/src/termico.js): un único núcleo verificado.
//
// Ejes del modelo: x = u (interior → exterior), y = v (plano de la carpintería → obra).
//   · Premarco y funda en u ∈ [0, P], v ∈ [0, S]. La carpintería apoya en v = 0: contorno ADIABÁTICO (ventana no modelada).
//   · Muro homogéneo equivalente de espesor Wt y λ dada, desde v = S hasta el corte adiabático v = Vc = H + e + Lmuro,
//     con su cara interior en u = −retranqueo (premarco retranqueado respecto a la cara interior del muro).
//   · Contornos: cara interior del premarco y de la funda (u = 0), mocheta interior y cara interior del muro → Rsi;
//     cara exterior de la funda (u = P), mocheta exterior y cara exterior del muro → Rse.
// Sin funda (comparación): el muro empieza en v = H y el perfil queda al aire exterior por su cara u = D.
import { parametrosSolver as parametrosCajon, calcular, resumen as resumenCajon, proyectoAislantherm as proyectoCajon, VERSION_NUCLEO } from '../../../presupuestador-cajon/fuente/src/termico.js';
import pc from 'polygon-clipping';
import { seccion, piezaPrincipal, posicionMuro, muroEncaje } from './geometria.js';

export { calcular, VERSION_NUCLEO };
export const LAMBDA_ACERO = 50;
export const L_MURO = 300;            // franja de muro modelada desde la cara de obra del premarco (mm)
export const RSI_U = 0.13, RSE = 0.04;

const pts = r => (r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1] ? r.slice(0, -1) : r).map(([x, y]) => ({ x, y }));
const rect = (x0, y0, x1, y1) => [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
const E = (x1, y1, x2, y2, type) => ({ p1: { x: x1, y: y1 }, p2: { x: x2, y: y2 }, type });

// po: perfil orientado; f: { P, e, holgura, eMin }; mat: { nombre, lambda }
// muro: { espesor, lambda, retranqueo, nombre, pylCapas, pylEspesor }
//   retranqueo: posición de la cara interior del premarco respecto a la cara interior del muro (en bruto, sin placa):
//   > 0 el premarco queda hacia el exterior (mocheta interior), < 0 sobresale hacia el interior.
//   Con retranqueo = −(espesor de placas) el premarco queda enrasado con la cara acabada.
//   pylCapas × pylEspesor: placa de yeso (λ 0,25) delante de la cara interior del muro.
//   pylSeparacion: cámara entre el muro y la placa (trasdosado), aire no ventilado. 0 = placa pegada al muro.
//   Con funda, el hueco entre la cara acabada y el premarco retranqueado se rellena de EPS (uInt de la sección).
export const LAMBDA_PYL = 0.25;
export const espesorPyl = muro => (Number(muro.pylCapas) || 0) * (Number(muro.pylEspesor) || 0);
export const camaraPyl = muro => (espesorPyl(muro) > 0 ? Math.max(0, Number(muro.pylSeparacion) || 0) : 0);
// Cara acabada interior respecto al premarco (u): muro − cámara − placa
export const caraAcabada = muro => -(Number(muro.retranqueo) || 0) - camaraPyl(muro) - espesorPyl(muro);
// Cara interior de la funda: rellena hasta la cara acabada si el premarco queda retranqueado
// Con el muro por dentro del premarco (retranqueo ≥ 0) el encaje del muro cierra la funda: sin relleno.
export const uInteriorFunda = muro => ((Number(muro.retranqueo) || 0) >= 0 ? 0 : Math.min(0, Math.round(caraAcabada(muro) * 10) / 10));
// R de una cámara de aire no ventilada, flujo horizontal (UNE-EN ISO 6946, tabla 8; interpolada)
export function rCamara(d) {
  const t = [[0, 0], [5, 0.11], [7, 0.13], [10, 0.15], [15, 0.17], [25, 0.18]];
  if (d >= 25) return 0.18;
  for (let i = 1; i < t.length; i++) if (d <= t[i][0]) return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (d - t[i - 1][0]) / (t[i][0] - t[i - 1][0]);
  return 0.18;
}
export function modeloTermico(po, f, { mat, muro, conFunda = true, lambdaAcero = LAMBDA_ACERO, nombreMetal = 'Acero' }) {
  const { D, H } = po, e = f.e, P = conFunda ? f.P : D, S = conFunda ? H + e : H;
  const Vc = H + e + L_MURO, off = Number(muro.retranqueo) || 0, Wt = muro.espesor, tp = espesorPyl(muro);
  const pm = posicionMuro(muro, S), cam = pm.cam, xw = pm.xw, xc = pm.xc, xi = pm.xi, xe = Wt - off;
  // borde de la placa: sin funda no puede atravesar el premarco
  const vP = !conFunda && xc > 0 && xi < D ? Math.max(pm.vP, H) : xc > 0 ? Math.max(pm.vP, 0) : pm.vP;
  const polys = [];
  // Muro hasta la cara de la carpintería (v = 0), con el encaje del premarco (y de la funda)
  const sec = conFunda ? seccion(po, { ...f, muro }) : null;
  const encaja = xw <= 0;
  const muroP = muroEncaje({ xw, xe, uInt: sec ? sec.uInt : 0, P, S, sube: sec ? sec.sube : null, vTop: Vc });
  for (const poly of muroP) polys.push({ pts: pts(poly[0]), comp: 'muro', nombre: muro.nombre || 'Muro' });
  const vCam = encaja ? Math.max(0, vP) : Math.max(S, vP);
  if (cam > 0 && Vc > vCam) polys.push({ pts: rect(xc, vCam, xw, Vc), comp: 'camara', nombre: `Cámara del trasdosado ${String(cam).replace('.', ',')} mm` });
  if (tp > 0) polys.push({ pts: rect(xi, vP, xc, Vc), comp: 'pyl', nombre: `Placa de yeso ${muro.pylCapas} × ${String(muro.pylEspesor).replace('.', ',')} mm` });
  if (!conFunda && encaja) {   // sin funda, los huecos del perfil dentro del encaje quedan cerrados: aire
    let hueco = [];
    try { hueco = pc.difference([[[0, 0], [D, 0], [D, H], [0, H], [0, 0]]], [[...po.exterior.map(q => [q[0], q[1]]), [po.exterior[0][0], po.exterior[0][1]]]]); } catch { hueco = []; }
    for (const poly of hueco) if (Math.abs(poly[0].reduce((a, q, i, r) => a + (i ? r[i - 1][0] * q[1] - q[0] * r[i - 1][1] : 0), 0)) / 2 > 0.5) polys.push({ pts: pts(poly[0]), comp: 'aire', nombre: 'Hueco del perfil dentro del encaje · aire' });
  }
  if (conFunda) {
    for (const poly of sec.funda) polys.push({ pts: pts(poly[0]), comp: 'eps', nombre: 'Funda de EPS' });
    for (const poly of sec.aire) polys.push({ pts: pts(poly[0]), comp: 'aire', nombre: `Hueco de aire (< ${String(sec.eMin).replace('.', ',')} mm o fuera de la pieza)` });
    for (const poly of sec.holguraZona) polys.push({ pts: pts(poly[0]), comp: 'holgura', nombre: 'Holgura de montaje' });
  }
  polys.push({ pts: pts(po.exterior), comp: 'acero', nombre: `Premarco (${nombreMetal.toLowerCase()})` });   // comp «acero»: el metal del premarco
  po.huecos.forEach(h => polys.push({ pts: pts(h), comp: 'tubo', nombre: 'Cámara del tubo' }));
  const seg = (u0, u1, v, t) => (Math.abs(u1 - u0) > 1e-9 ? [E(Math.min(u0, u1), v, Math.max(u0, u1), v, t)] : []);
  // Cara interior: contorno de la unión de todos los materiales del lado interior (u ≤ max(0, xi)): funda con su
  // relleno, placa (en cualquier posición), mochetas y cara interior del premarco → Rsi.
  const uCorte = Math.max(0, xi) + 1e-6, interiores = [];
  const anillos = pc.union(...polys.map(p => [[...p.pts.map(q => [q.x, q.y]), [p.pts[0].x, p.pts[0].y]]])).map(poly => poly[0]);
  for (const r of anillos) for (let i = 0; i < r.length - 1; i++) {
    const [u1, v1] = r[i], [u2, v2] = r[i + 1];
    if (Math.max(u1, u2) > uCorte || (Math.abs(v1 - Vc) < 1e-6 && Math.abs(v2 - Vc) < 1e-6)) continue;
    if (Math.abs(v1) < 1e-6 && Math.abs(v2) < 1e-6) { const a = Math.min(u1, u2), b = Math.min(Math.max(u1, u2), 0); if (b - a > 1e-6) interiores.push(E(a, 0, b, 0, 2)); continue; }
    if (Math.hypot(u2 - u1, v2 - v1) > 1e-6) interiores.push(E(u1, v1, u2, v2, 2));
  }
  const uTop = Math.min(xi, xw);
  const bordes = [
    E(0, 0, P, 0, 3),                                   // carpintería (adiabático)
    ...interiores,                                      // cara interior (premarco, funda y relleno, mochetas, placa)
    ...(xe > P + 1e-6
      ? [...seg(P, xe, 0, 1), E(xe, 0, xe, Vc, 1)]      // mocheta exterior del muro (enrasada con el premarco) y cara exterior
      : [E(P, 0, P, S, 1), ...seg(P, xe, S, 1), E(xe, S, xe, Vc, 1)]),   // muro más delgado que la funda
    E(uTop, Vc, xe, Vc, 3),                             // corte del muro (adiabático)
  ];
  const materiales = {
    eps: { nombre: mat.nombre, k: mat.lambda, kind: 'solid', color: '#e4e7ea' },
    acero: { nombre: `${nombreMetal} (premarco)`, k: lambdaAcero, kind: 'solid', color: '#546e7a' },
    tubo: { nombre: 'Cámara del tubo · aire no ventilado (λeq)', k: 0, kind: 'cav_unvent', color: '#ecf0f1' },
    holgura: { nombre: 'Holgura de montaje · aire no ventilado (λeq)', k: 0, kind: 'cav_unvent', color: '#f5f5f5' },
    muro: { nombre: `${muro.nombre || 'Muro'} (λ equivalente)`, k: muro.lambda, kind: 'solid', color: '#c8b49c' },
    pyl: { nombre: 'Placa de yeso laminado', k: LAMBDA_PYL, kind: 'solid', color: '#f3efe6' },
    camara: { nombre: 'Cámara del trasdosado · aire no ventilado (λeq)', k: 0, kind: 'cav_unvent', color: '#fafafa' },
    aire: { nombre: 'Huecos de aire sin EPS · aire no ventilado (λeq)', k: 0, kind: 'cav_unvent', color: '#f3f8fc' },
  };
  if (!polys.some(p => p.comp === 'aire')) delete materiales.aire;
  if (!(cam > 0)) delete materiales.camara;
  if (!conFunda) { delete materiales.eps; delete materiales.holgura; }
  if (conFunda && !polys.some(p => p.comp === 'holgura')) delete materiales.holgura;
  if (!po.huecos.length) delete materiales.tubo;
  if (!(tp > 0)) delete materiales.pyl;
  return { polys, materiales, bordes, lp: Vc, lRef: Vc, conFunda, muro: { ...muro, Vc }, escalaMalla: 1 };
}

// U del muro de referencia, con la placa de yeso si la hay
export const uMuro = muro => 1 / (RSI_U + muro.espesor / 1000 / muro.lambda + espesorPyl(muro) / 1000 / LAMBDA_PYL + rCamara(camaraPyl(muro)) + RSE);

// Malla: el modelo incluye la franja de muro (≈ 250 × 340 mm) y el acero mide ~1 mm. Estudio de convergencia con el
// COR-1710 (P 56, e 20, muro 250 mm λ 0,15): L2D sin/con funda 0,4384/0,2709 (res 400) · 0,4415/0,2729 (600) ·
// 0,4419/0,2715 (900) · 0,4447/— (1200) → ±1 %. La comprobación de malla del núcleo (res/2, celda > 1 mm) rompe la
// continuidad del acero de 1 mm y da diferencias falsas del 27 %: por eso se desactiva y se documenta este estudio.
// Ψ lo calcula el propio núcleo con psiRefs (como Aislantherm v2): Ψ = L2D − U_muro · l.
export function parametrosSolver(modelo, { res = 450, ti = 20, te = 0 } = {}) {
  const p = parametrosCajon(modelo, { res, ti, te, mallado: false });
  p.psiRefs = [{ U: uMuro(modelo.muro), l_mm: modelo.lRef }];
  return p;
}

// Resumen con el Ψ de instalación: Ψ = L2D − U_muro · l, con l = longitud de la cara interior del muro modelada
// desde el plano de la carpintería hasta el corte (Vc). La ventana es adiabática: Ψ comparativo, no el de ISO 10077-2.
export function resumen(r, { ti, te, fRsiMin = 0.7 }, modelo) {
  const s = resumenCajon(r, { ti, te, fRsiMin });
  const U = uMuro(modelo.muro);
  return { ...s, U: undefined, Umuro: U, psi: Number.isFinite(r.psi) ? r.psi : r.L2D - U * modelo.lRef / 1000, lRef: modelo.lRef, conFunda: modelo.conFunda };
}

export function proyectoAislantherm(lineas) {
  const p = proyectoCajon(lineas);
  p.origen = 'Presupuestador funda de premarco · AISLANTECH';
  return p;
}

// ---------------- Campo de temperaturas (ventana sobre el encuentro) ----------------
// Igual que el del cajón (paleta, isoterma de 13 °C, contornos Rsi/Rse, θsi,min), pero encuadrado en el premarco:
// la franja de muro completa haría que el premarco ocupase un rincón del dibujo.
export function pintarCampo(canvas, r, modelo, { ti, te }, margen = 45) {
  const ctx = canvas.getContext('2d'), W = canvas.width, Hc = canvas.height;
  const fun = modelo.polys.filter(p => p.comp !== 'muro' && p.comp !== 'pyl' && p.comp !== 'camara');
  let a = Infinity, b = -Infinity, c = Infinity, d = -Infinity;
  fun.forEach(p => p.pts.forEach(q => { a = Math.min(a, q.x); b = Math.max(b, q.x); c = Math.min(c, q.y); d = Math.max(d, q.y); }));
  a = Math.min(a, -(modelo.muro.retranqueo || 0)) - margen * 0.4; b += margen; c -= 8; d += margen;
  const s = Math.min((W - 40) / (b - a), (Hc - 90) / (d - c));
  const ox = (W - (b - a) * s) / 2 - a * s, oy = 40 + (d - c) * s + c * s;
  const X = x => ox + x * s, Y = y => oy - y * s;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, Hc);
  ctx.save(); ctx.beginPath(); ctx.rect(X(a), Y(d), (b - a) * s, (d - c) * s); ctx.clip();
  const g = r.grid, T = r.TF, K = r.kGrid, cs = g.h * s;
  const j0 = Math.max(0, Math.floor((a - g.x0) / g.h)), j1 = Math.min(g.nx - 1, Math.ceil((b - g.x0) / g.h));
  const i0 = Math.max(0, Math.floor((c - g.y0) / g.h)), i1 = Math.min(g.ny - 1, Math.ceil((d - g.y0) / g.h));
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const k = i * g.nx + j; if (!(K[k] > 0)) continue;
    const f = Math.max(0, Math.min(1, (T[k] - te) / (ti - te)));
    ctx.fillStyle = `hsl(${(1 - f) * 240},75%,50%)`; ctx.fillRect(X(g.x0 + j * g.h), Y(g.y0 + (i + 1) * g.h), cs + 0.6, cs + 0.6);
  }
  ctx.fillStyle = 'rgba(160,0,0,0.95)';
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
    const k = i * g.nx + j; if (!(K[k] > 0)) continue;
    if (j < g.nx - 1 && K[k + 1] > 0 && (T[k] - 13) * (T[k + 1] - 13) < 0) ctx.fillRect(X(g.x0 + (j + 1) * g.h) - 1, Y(g.y0 + (i + 0.5) * g.h) - 1, 2, 2);
    if (i < g.ny - 1 && K[k + g.nx] > 0 && (T[k] - 13) * (T[k + g.nx] - 13) < 0) ctx.fillRect(X(g.x0 + (j + 0.5) * g.h) - 1, Y(g.y0 + (i + 1) * g.h) - 1, 2, 2);
  }
  for (const p of modelo.polys) {
    ctx.beginPath(); p.pts.forEach((q, i) => i ? ctx.lineTo(X(q.x), Y(q.y)) : ctx.moveTo(X(q.x), Y(q.y))); ctx.closePath();
    ctx.strokeStyle = p.comp === 'acero' ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.45)'; ctx.lineWidth = p.comp === 'acero' ? 1.2 : 0.8; ctx.stroke();
  }
  ctx.lineWidth = 4;
  for (const e of modelo.bordes) {
    ctx.strokeStyle = e.type === 2 ? '#d32f2f' : e.type === 1 ? '#1976d2' : '#9e9e9e';
    ctx.setLineDash(e.type === 3 ? [6, 4] : []);
    ctx.beginPath(); ctx.moveTo(X(e.p1.x), Y(e.p1.y)); ctx.lineTo(X(e.p2.x), Y(e.p2.y)); ctx.stroke();
  }
  ctx.setLineDash([]); ctx.restore();
  ctx.font = 'bold 13px Montserrat, sans-serif'; ctx.fillStyle = '#d32f2f'; ctx.textAlign = 'left'; ctx.fillText('INTERIOR', X(a) + 2, 26);
  ctx.fillStyle = '#1976d2'; ctx.textAlign = 'right'; ctx.fillText('EXTERIOR', X(b) - 2, 26);
  ctx.fillStyle = '#666'; ctx.textAlign = 'center'; ctx.font = '11px Open Sans, sans-serif';
  ctx.fillText(modelo.conFunda ? 'CON FUNDA' : 'SIN FUNDA', W / 2, 26);
  ctx.fillText('carpintería (adiabático)', X(Math.min(20, (b + a) / 2)), Math.min(Hc - 34, Y(c) + 14)); ctx.textAlign = 'left';
  if (r.tsiMinX !== null && r.tsiMinX !== undefined) {
    const px = X(r.tsiMinX), py = Y(r.tsiMinY);
    ctx.beginPath(); ctx.arc(px, py, 8, 0, 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); ctx.strokeStyle = '#d32f2f'; ctx.lineWidth = 2; ctx.stroke();
    const lab = `θsi,min ${r.tsiMin.toFixed(1).replace('.', ',')} °C`; ctx.font = 'bold 12px Montserrat, sans-serif';
    const lw = ctx.measureText(lab).width, lx = Math.min(px + 12, W - lw - 12);
    ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(lx - 4, py + 10, lw + 8, 17); ctx.fillStyle = '#d32f2f'; ctx.fillText(lab, lx, py + 23);
  }
  const y0 = Hc - 16, x0 = 30, wE = W - 60;
  for (let i = 0; i < wE; i++) { ctx.fillStyle = `hsl(${(1 - i / wE) * 240},75%,50%)`; ctx.fillRect(x0 + i, y0, 1, 8); }
  ctx.fillStyle = '#555'; ctx.font = '11px Open Sans, sans-serif';
  ctx.fillText(`${te} °C`, x0, y0 - 4); ctx.textAlign = 'right'; ctx.fillText(`${ti} °C`, x0 + wE, y0 - 4);
  ctx.textAlign = 'center'; ctx.fillText('campo de temperaturas (Rsi 0,25) · rojo: isoterma 13 °C · vista parcial del muro', W / 2, y0 - 4); ctx.textAlign = 'left';
}
