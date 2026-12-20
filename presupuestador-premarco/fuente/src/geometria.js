// Geometría de la funda. Unidades: mm.
// Ejes de la sección (u, v): u = de la cara INTERIOR hacia el EXTERIOR; v = del plano de la CARPINTERÍA hacia la OBRA.
// El perfil orientado ocupa u ∈ [0, D], v ∈ [0, H]. La funda es el rectángulo [0, P] × [0, H + e] menos el perfil
// engordado con la holgura de montaje: queda descubierta la cara interior (u = 0) y la de la carpintería (v = 0),
// y cubre la cara de obra (grosor e) y la cara exterior (recubrimiento P − D).
import pc from 'polygon-clipping';
import { anillo, UNIDADES } from './perfil.js';

export const LIMITES_GEO = { e: [10, 80], recExt: 10, holgura: [0, 2], ladoMin: 200, ladoMax: 4000, Pmax: 250 };
export const LADOS = { L: 'izquierda', R: 'derecha', T: 'arriba', B: 'abajo' };
const NORMAL = { L: [-1, 0], R: [1, 0], T: [0, 1], B: [0, -1] };

export const areaFirmada = r => { let s = 0; for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; };
export const area = r => Math.abs(areaFirmada(r));
const abrir = r => (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1] ? r.slice(0, -1) : r);
const cerrar = r => [...r, r[0]];
function dentro(p, r) { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[i], b = r[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
export function caja(rings) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const r of rings) for (const p of r) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  return { x0, y0, x1, y1 };
}
// Área de un multipolígono de polygon-clipping ([[exterior, huecos…]], anillos cerrados)
export const areaMulti = mp => mp.reduce((s, poly) => s + poly.reduce((t, r, i) => t + (i ? -1 : 1) * area(abrir(r)), 0), 0);

const r4 = x => Math.round(x * 1e4) / 1e4;
// Quita puntos casi duplicados y casi colineales (polygon-clipping falla con astillas)
export function simplificar(ring, tol = 0.01) {
  let r = ring.map(p => [r4(p[0]), r4(p[1])]).filter((p, i, a) => i === 0 || Math.hypot(p[0] - a[i - 1][0], p[1] - a[i - 1][1]) > tol);
  if (r.length > 2 && Math.hypot(r[0][0] - r[r.length - 1][0], r[0][1] - r[r.length - 1][1]) <= tol) r.pop();
  let cambio = true;
  while (cambio && r.length > 3) {
    cambio = false;
    for (let i = 0; i < r.length; i++) {
      const a = r[(i - 1 + r.length) % r.length], b = r[i], c = r[(i + 1) % r.length];
      const cr = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      if (Math.abs(cr) / (Math.hypot(c[0] - a[0], c[1] - a[1]) || 1) < tol * 0.2) { r.splice(i, 1); cambio = true; break; }
    }
  }
  return r;
}
// Engorde (offset exterior) de un anillo: unión del anillo, un rectángulo por arista y un octógono circunscrito por vértice.
export function engordar(ring, d) {
  ring = simplificar(ring);
  if (!(d > 0)) return [[cerrar(ring)]];
  const partes = [[cerrar(ring)]], N = 8, rd = d / Math.cos(Math.PI / N);
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
    const nx = -dy / L * d, ny = dx / L * d;
    partes.push([cerrar([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]].map(p => [r4(p[0]), r4(p[1])]))]);
    const c = []; for (let k = 0; k < N; k++) { const t = 2 * Math.PI * (k + 0.5) / N; c.push([r4(a[0] + rd * Math.cos(t)), r4(a[1] + rd * Math.sin(t))]); }
    partes.push([cerrar(c)]);
  }
  try { return pc.union(...partes); }
  catch { let acc = partes[0]; for (const q of partes.slice(1)) { try { acc = pc.union(acc, q); } catch { /* se omite la astilla */ } } return acc; }
}

// ------------------------------------------------------------------------------------------------
// Perfil orientado: { exterior: [[u,v]], huecos: [[[u,v]]], D, H, avisos }
// ladoInt: lado del boceto que da al interior (L, R, T, B); ladoCarp: lado sobre el que apoya la carpintería (perpendicular).
// unidades: 'auto' ($INSUNITS) o factor a mm.
const cacheOrientado = new Map();
export function perfilOrientado(perfil, { ladoInt = 'L', ladoCarp = 'B', unidades = 'auto' } = {}) {
  const k = `${perfil.id}|${ladoInt}|${ladoCarp}|${unidades}`;
  if (cacheOrientado.has(k)) return cacheOrientado.get(k);
  const avisos = [];
  const esc = unidades === 'auto' ? (UNIDADES[perfil.insunits] || 1) : Number(unidades) || 1;
  if (unidades === 'auto' && perfil.origen === 'dxf' && !UNIDADES[perfil.insunits]) avisos.push('El DXF no declara unidades: se toma milímetros.');
  const rings = perfil.loops.map(l => anillo(l).map(p => [p[0] * esc, p[1] * esc])).filter(r => r.length > 2 && area(r) > 1e-6)
    .sort((a, b) => area(b) - area(a));
  if (!rings.length) throw new Error('el perfil no tiene contornos cerrados con área');
  const ext0 = rings[0];
  const huecos0 = rings.slice(1).filter(r => dentro(centro(r), ext0) && dentro(r[0], ext0));
  const fuera = rings.length - 1 - huecos0.length;
  if (fuera > 0) avisos.push(`Se ignoran ${fuera} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);
  let ni = NORMAL[ladoInt] || NORMAL.L, nc = NORMAL[ladoCarp] || NORMAL.B;
  if (ni[0] * nc[0] + ni[1] * nc[1] !== 0) { avisos.push('La cara interior y la de la carpintería deben ser perpendiculares: se toma la carpintería abajo (o a la izquierda).'); nc = ni[0] !== 0 ? NORMAL.B : NORMAL.L; }
  const ud = [-ni[0], -ni[1]], vd = [-nc[0], -nc[1]];
  const tr = r => r.map(p => [p[0] * ud[0] + p[1] * ud[1], p[0] * vd[0] + p[1] * vd[1]]);
  let ext = tr(ext0), huecos = huecos0.map(tr);
  const b = caja([ext]), mv = r => r.map(p => [r4(p[0] - b.x0), r4(p[1] - b.y0)]);
  ext = mv(ext); huecos = huecos.map(mv);
  if (areaFirmada(ext) < 0) ext.reverse();
  huecos.forEach(h => { if (areaFirmada(h) > 0) h.reverse(); });
  const D = r4(b.x1 - b.x0), H = r4(b.y1 - b.y0);
  if (D > 200 || H > 200) avisos.push(`El perfil mide ${D.toFixed(1)} × ${H.toFixed(1)} mm: revisa las unidades del DXF.`);
  if (D < 5 || H < 5) avisos.push(`El perfil mide ${D.toFixed(1)} × ${H.toFixed(1)} mm: revisa las unidades del DXF (¿está en metros o pulgadas?).`);
  const res = { exterior: ext, huecos, D, H, avisos, areaAcero: area(ext) - huecos.reduce((s, h) => s + area(h), 0) };
  cacheOrientado.set(k, res);
  while (cacheOrientado.size > 20) cacheOrientado.delete(cacheOrientado.keys().next().value);
  return res;
}
function centro(r) { let x = 0, y = 0; for (const p of r) { x += p[0]; y += p[1]; } return [x / r.length, y / r.length]; }

// ------------------------------------------------------------------------------------------------
// Sección de la funda. po: perfil orientado; P: profundidad total; e: grosor en la cara de obra; holgura: de montaje.
const cacheSeccion = new Map();
export function seccion(po, { P, e, holgura = 0.3 }) {
  const k = `${po.D}|${po.H}|${po.exterior.length}|${JSON.stringify(po.exterior[1] || '')}|${P}|${e}|${holgura}`;
  if (cacheSeccion.has(k)) return cacheSeccion.get(k);
  const { D, H } = po, S = H + e;
  const rect = [[[0, 0], [P, 0], [P, S], [0, S], [0, 0]]];
  const gordo = engordar(po.exterior, holgura);
  let funda = [], holguraZona = [];
  try { funda = pc.difference(rect, gordo); } catch (err) { throw new Error('no se pudo construir la funda: ' + err.message); }
  try { holguraZona = holgura > 0 ? pc.intersection(rect, gordo) : []; } catch { holguraZona = []; }
  // Se descartan astillas (< 0,5 mm²) que deja el recorte en esquinas tangentes
  funda = funda.filter(poly => area(abrir(poly[0])) > 0.5);
  const A = areaMulti(funda);
  const res = { D, H, P, e, S, ext: P - D, holgura, funda, holguraZona, area: A, perfil: po, piezas: funda.length };
  cacheSeccion.set(k, res);
  while (cacheSeccion.size > 20) cacheSeccion.delete(cacheSeccion.keys().next().value);
  return res;
}

// Comprobaciones de la sección (mensajes en castellano, vacíos si todo es correcto)
export function validarSeccion(po, { P, e, holgura }) {
  const er = [], L = LIMITES_GEO;
  if (!(e >= L.e[0] && e <= L.e[1])) er.push(`Grosor en la cara de obra entre ${L.e[0]} y ${L.e[1]} mm.`);
  if (!(P >= po.D)) er.push(`La profundidad no puede ser menor que la del perfil (${po.D.toFixed(1).replace('.', ',')} mm).`);
  else if (P - po.D > 1e-6 && P - po.D < L.recExt) er.push(`Recubrimiento exterior de ${(P - po.D).toFixed(1).replace('.', ',')} mm: pieza frágil. Usa 0 (sin recubrimiento) o ≥ ${L.recExt} mm.`);
  if (!(P <= L.Pmax)) er.push(`Profundidad máxima ${L.Pmax} mm.`);
  if (!(holgura >= L.holgura[0] && holgura <= L.holgura[1])) er.push(`Holgura de montaje entre ${L.holgura[0]} y ${L.holgura[1]} mm.`);
  return er;
}

// ------------------------------------------------------------------------------------------------
// Piezas de un hueco. Medidas del premarco (exteriores del marco, lado obra): ancho × alto.
// lados: 4 = cerco completo (dintel, 2 jambas, alféizar); 3 = sin alféizar (puertas, o la pieza inferior la resuelve la obra).
// Las longitudes son en la arista exterior del inglete (lado obra): lado + 2·e (inglete en los dos extremos).
export function piezasHueco({ ancho, alto, lados = 4 }, e) {
  const cuatro = Number(lados) !== 3;
  const p = [{ id: 'dintel', nombre: 'Dintel', lado: ancho, L: ancho + 2 * e, n: 1, corte: 'inglete / inglete' }];
  if (cuatro) p.push({ id: 'alfeizar', nombre: 'Alféizar', lado: ancho, L: ancho + 2 * e, n: 1, corte: 'inglete / inglete' });
  p.push({ id: 'jamba', nombre: 'Jamba', lado: alto, L: alto + (cuatro ? 2 : 1) * e, n: 2, corte: cuatro ? 'inglete / inglete' : 'inglete / recto' });
  return p;
}
export const escuadrasHueco = lados => (Number(lados) !== 3 ? 4 : 2);
export const fijacionesPieza = (lado, { separacion = 500, aExtremo = 150 } = {}) => Math.max(2, Math.ceil(Math.max(0, lado - 2 * aExtremo) / separacion) + 1);

// Plan de corte: piezas → barras (First Fit Decreasing). Las piezas más largas que la barra se dividen (empalmes).
export function planCorte(piezas, { barra = 2000, kerf = 3 } = {}) {
  const tramos = []; let empalmes = 0;
  for (const p of piezas) for (let k = 0; k < p.n; k++) {
    const m = Math.ceil(p.L / barra); empalmes += m - 1;
    for (let q = 0; q < m; q++) tramos.push({ L: q < m - 1 ? barra : p.L - barra * (m - 1), etiqueta: p.etiqueta || p.nombre, empalme: m > 1 });
  }
  tramos.sort((a, b) => b.L - a.L);
  const barras = [];
  for (const s of tramos) {
    let mejor = null;
    for (const b of barras) { const libre = barra - b.usado - kerf; if (libre >= s.L - 1e-9 && (!mejor || libre < mejor.libre)) mejor = { b, libre }; }
    if (mejor) { mejor.b.usado += s.L + kerf; mejor.b.tramos.push(s); } else barras.push({ usado: s.L, tramos: [s] });
  }
  const lineal = piezas.reduce((t, p) => t + p.n * p.L, 0);
  return { barras, empalmes, tramos: tramos.length, lineal, aprovechamiento: barras.length ? lineal / (barras.length * barra) : 0 };
}

// ------------------------------------------------------------------------------------------------
// Accesorios impresos en 3D. Sección de la escuadra y de la fijación: banda en L que abraza la funda por la cara
// de obra (v = S) y la exterior (u = P), con holgura c y espesor s. No toca la cara interior ni la carpintería.
export const ACCESORIOS_POR_DEFECTO = { espesor: 2, holgura: 0.3, brazo: 60, ancho: 25, pestana: 22, taladro: 4.5, separacion: 500, aExtremo: 150, pestanaLado: 'int' };
export function seccionBanda(sec, a = ACCESORIOS_POR_DEFECTO) {
  const U = sec.P, V = sec.S, c = a.holgura, s = a.espesor;
  if (sec.ext > 0) return [[0, V + c], [U + c, V + c], [U + c, 0], [U + c + s, 0], [U + c + s, V + c + s], [0, V + c + s]];
  return [[0, V + c], [U, V + c], [U, V + c + s], [0, V + c + s]];   // sin recubrimiento exterior: solo la banda de obra
}

// Pieza principal de la funda (la que llega a la cara de obra). Las demás son rellenos sueltos (p. ej. bajo una aleta).
export const piezaPrincipal = funda => (funda.length > 1 ? [funda.reduce((a, b) => {
  const ya = Math.max(...a[0].map(p => p[1])), yb = Math.max(...b[0].map(p => p[1]));
  return yb > ya + 1e-9 || (Math.abs(yb - ya) <= 1e-9 && area(abrir(b[0])) > area(abrir(a[0]))) ? b : a;
})] : funda);
