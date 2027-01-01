// Geometría de la funda. Unidades: mm.
// Ejes de la sección (u, v): u = de la cara INTERIOR hacia el EXTERIOR; v = del plano de la CARPINTERÍA hacia la OBRA.
// El perfil orientado ocupa u ∈ [0, D], v ∈ [0, H]. La funda es el rectángulo [0, P] × [0, H + e] menos el perfil
// engordado con la holgura de montaje: queda descubierta la cara interior (u = 0) y la de la carpintería (v = 0),
// y cubre la cara de obra (grosor e) y la cara exterior (recubrimiento P − D).
import pc from 'polygon-clipping';
import { anillo, UNIDADES } from './perfil.js';

// Cola de milano: boca (anchura de la llave en la cara), profundidad y ángulo máximo de cada flanco
export const LIMITES_COLA = { boca: [10, 20], prof: [4, 10], anguloMax: 30 };   // boca ≥ 10: cabe el avellanado (Ø8,8) con pared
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

// Franjas de radio r alrededor de todas las aristas de unos anillos (para erosionar o dilatar polígonos)
function franjas(anillos, r) {
  const partes = [], N = 8, rd = r / Math.cos(Math.PI / N);
  for (const ring0 of anillos) {
    const ring = abrir(ring0);
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy);
      if (L < 1e-9) continue;
      const nx = -dy / L * r, ny = dx / L * r;
      partes.push([cerrar([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]].map(p => [r4(p[0]), r4(p[1])]))]);
      const c = []; for (let k = 0; k < N; k++) { const t = 2 * Math.PI * (k + 0.5) / N; c.push([r4(a[0] + rd * Math.cos(t)), r4(a[1] + rd * Math.sin(t))]); }
      partes.push([cerrar(c)]);
    }
  }
  return partes;
}
// Apertura morfológica de radio r: quita las partes más estrechas que 2r. Las esquinas convexas que la apertura
// redondea (recortes pequeños, < 0,6 r²) se devuelven, para no redondear la funda.
export function apertura(mp, r) {
  if (!(r > 0) || !mp.length) return mp;
  // Redondeo a 0,01 mm y uniones de una en una: polygon-clipping falla con muchas franjas casi coincidentes
  const q = x => Math.round(x * 100) / 100;
  const red = m => m.map(poly => poly.map(ring => ring.map(([x, y]) => [q(x), q(y)])));
  const unir = partes => { let acc = []; for (const p of partes) { try { acc = acc.length ? pc.union(acc, red([p])) : red([p]); } catch { /* se omite */ } } return acc; };
  const base = red(mp), sim = rings => rings.map(rg => cerrar(simplificar(abrir(rg), 0.05)));
  const er = pc.difference(base, unir(franjas(sim(base.flat()), r)));
  if (!er.length) return [];
  const ab = pc.intersection(pc.union(er, unir(franjas(sim(er.flat()), r))), base);
  const quitado = pc.difference(base, ab).filter(poly => areaMulti([poly]) < 0.6 * r * r);
  return quitado.length ? pc.union(ab, ...quitado.map(x => [x])) : ab;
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
// Ranura de fijación. Ranura recta, a lo largo de toda la barra (se corta con el hilo en la misma pasada que la sección),
// en la cara EXTERIOR (u = P) o en la de OBRA (v = S). En ella van, enrasadas, las escuadras y las fijaciones: una llave
// en cola de milano de espesor «llave». La llave NO llega al acero: el tornillo autotaladrante la atraviesa, cruza el
// ligamento de EPS y entra en la pared del tubo. Al apretarlo, la llave comprime el EPS contra el premarco con toda su
// superficie de apoyo (fondo de la cola × largo). A tracción, la cola de milano retiene el EPS y el tornillo, la llave.
// Sin tope, el apriete lo limita el par: ver apriete() para la fuerza admisible por llave según la compresión del EPS.
// Devuelve { cara, centro, ancho (de la ranura), prof, lig, rect: [[u,v]…], tornillo, errores, avisos }.
export function ranuraDe(po, { P, e, caraRanura = 'auto', posRanura, uInt = 0 }, ac) {
  const { D, H } = po, S = H + e, prof = ac.llave, errores = [], avisos = [];
  // Cola de milano: boca (en la cara) = llaveAncho + 2·holgura; fondo = colaFondo + 2·holgura (más ancho: retiene la llave)
  const wm = ac.llaveAncho + 2 * ac.ranuraHolgura, wr = Math.max(ac.colaFondo || ac.llaveAncho, ac.llaveAncho) + 2 * ac.ranuraHolgura;
  const huecos = po.huecos, ext = po.exterior;
  const enAcero = p => dentro(p, ext) && !huecos.some(h => dentro(p, h));
  const conCamara = p => huecos.some(h => dentro(p, h));
  // Tramos de la cara del perfil donde el tornillo encuentra chapa (y, mejor, la cámara del tubo detrás)
  const tramo = (n, punto) => {
    const paso = n / 400, ok = [], mejor = [];
    for (let i = 0; i <= 400; i++) { const t = i * paso; ok.push(enAcero(punto(t, 0.3))); mejor.push(ok[i] && conCamara(punto(t, 1.8))); }
    const largo = arr => { let m = null, i0 = -1; arr.concat([false]).forEach((x, i) => { if (x && i0 < 0) i0 = i; if (!x && i0 >= 0) { const L = (i - 1 - i0) * paso; if (!m || L > m.L) m = { a: i0 * paso, b: (i - 1) * paso, L }; i0 = -1; } }); return m; };
    return largo(mejor) || largo(ok);
  };
  const ligExt = P - D - prof, ligObra = e - prof;
  let cara = caraRanura;
  if (cara === 'auto') cara = ligExt >= ac.ligamentoMin ? 'exterior' : 'obra';
  const t = cara === 'exterior' ? tramo(H, (v, d) => [D - d, v]) : tramo(D, (u, d) => [u, H - d]);
  const lig = cara === 'exterior' ? ligExt : ligObra;
  if (lig < ac.ligamentoMin) errores.push(cara === 'exterior'
    ? `Ranura en la cara exterior: el recubrimiento exterior (${fmt1(P - D)} mm) deja ${fmt1(lig)} mm de EPS bajo la llave; hacen falta ≥ ${ac.ligamentoMin} mm (recubrimiento ≥ ${fmt1(prof + ac.ligamentoMin)} mm). Usa la cara de obra o sube la profundidad.`
    : `Ranura en la cara de obra: el grosor (${fmt1(e)} mm) deja ${fmt1(lig)} mm de EPS bajo la llave; hacen falta ≥ ${ac.ligamentoMin} mm (grosor ≥ ${fmt1(prof + ac.ligamentoMin)} mm).`);
  let centro = Number.isFinite(posRanura) ? posRanura : t ? (t.a + t.b) / 2 : (cara === 'exterior' ? H : D) / 2;
  if (!t) errores.push('No se encuentra chapa del perfil donde atornillar en esa cara.');
  else {
    if (t.L < ac.llaveAncho) avisos.push(`La cara del perfil donde se atornilla mide ${fmt1(t.L)} mm, menos que la llave (${ac.llaveAncho} mm).`);
    if (centro < t.a || centro > t.b) avisos.push(`El tornillo (a ${fmt1(centro)} mm) no cae sobre la chapa útil del perfil (${fmt1(t.a)}–${fmt1(t.b)} mm).`);
  }
  const lim = cara === 'exterior' ? S : P, ini = cara === 'exterior' ? 0 : Math.min(0, Number(uInt) || 0);
  if (centro - wr / 2 < ini + 1 || centro + wr / 2 > lim - 1) errores.push(`La ranura (${fmt1(wr)} mm) no cabe en la cara ${cara === 'exterior' ? 'exterior' : 'de obra'} en la posición ${fmt1(centro)} mm.`);
  const m0 = centro - wm / 2, m1 = centro + wm / 2, f0 = centro - wr / 2, f1 = centro + wr / 2;
  const rect = cara === 'exterior'
    ? [[P - prof, f0], [P, m0], [P + 1, m0], [P + 1, m1], [P, m1], [P - prof, f1]]
    : [[f0, S - prof], [f1, S - prof], [m1, S], [m1, S + 1], [m0, S + 1], [m0, S]];
  // tornillo: llave + ligamento + chapa (1 mm) + 6 mm de punta y rosca dentro del tubo
  const tornillo = Math.ceil(prof + Math.max(0, lig) + 1 + 6);
  return { cara, centro, ancho: wr, boca: wm, prof, lig, rect, tornillo, errores, avisos, tramo: t };
}
const fmt1 = v => (Math.round(v * 10) / 10).toString().replace('.', ',');

// ------------------------------------------------------------------------------------------------
// Posición del muro y de la placa de yeso respecto al premarco (u: interior → exterior; v: carpintería → obra).
// muro: { retranqueo, pylCapas, pylEspesor, pylSeparacion, pylBorde }; S: cara de obra de la funda (H + e).
//   xw: cara interior del muro · xc: cara trasera de la placa (cámara entre xc y xw) · xi: cara acabada
//   vP: borde de la placa = S + pylBorde (− baja por delante de la funda hacia la carpintería, + se queda corta)
export function posicionMuro(muro, S) {
  const tp = (Number(muro.pylCapas) || 0) * (Number(muro.pylEspesor) || 0);
  const cam = tp > 0 ? Math.max(0, Number(muro.pylSeparacion) || 0) : 0;
  const xw = -(Number(muro.retranqueo) || 0), xc = xw - cam, xi = xc - tp;
  // borde de la placa: referido al hueco (v = 0) si el muro tiene el encaje (xw ≤ 0); si el premarco sobresale del muro,
  // a la cara de obra de la funda (v = S). Puede pasar de la cara de la carpintería.
  const vP = tp > 0 ? Math.max(-100, (xw <= 0 ? 0 : S) + (Number(muro.pylBorde) || 0)) : S;
  return { tp, cam, xw, xc, xi, vP };
}
// Contorno de la funda con el muro: rellena el espacio entre la cara acabada (la placa) y el premarco.
//   uInt: cara interior de la funda (≤ 0) · sube: rectángulo que sube entre la placa y el muro si la placa se queda corta
//   recortes: la placa, si baja por delante de la funda
export function contornoFunda(muro, S, P) {
  if (!muro) return { uInt: 0, sube: null, recortes: [] };
  const m = posicionMuro(muro, S), r1 = x => Math.round(x * 10) / 10;
  // El muro baja hasta la cara de la carpintería (v = 0) y tiene el encaje del premarco con la funda: si su cara
  // interior queda por dentro del premarco (xw ≤ 0), el propio muro cierra la funda por el interior (sin relleno).
  const encaja = m.xw <= 0;
  const uInt = encaja ? 0 : Math.min(0, r1(m.xi));
  const sube = !encaja && m.vP > S + 1e-6 && Math.min(m.xw, P) > m.xi + 1e-6 ? [r1(m.xi), S, r1(Math.min(m.xw, P)), r1(m.vP)] : null;
  const recortes = m.tp > 0 && m.vP < S - 1e-6 ? [[r1(m.xi), r1(m.vP), r1(m.xc), S + 1]] : [];
  return { uInt, sube, recortes, ...m };
}
const rectPoly = ([a, b, c, d]) => [[[a, b], [c, b], [c, d], [a, d], [a, b]]];
// Muro con el encaje: banda [xw, xe] desde la cara de la carpintería (v = 0) hasta vTop, menos el encaje
// [uInt, P] × [0, S] (premarco + funda; sin funda, solo el premarco) y lo que sube la funda bajo la placa.
export function muroEncaje({ xw, xe, uInt, P, S, sube = null, vTop }) {
  if (!(xe > xw)) return [];
  const quitar = [rectPoly([uInt, 0, P, S])];
  if (sube) quitar.push(rectPoly(sube));
  return pc.difference(rectPoly([xw, 0, xe, vTop]), ...quitar).filter(poly => area(abrir(poly[0])) > 0.01);
}

// ------------------------------------------------------------------------------------------------
// Sección de la funda. po: perfil orientado; P: profundidad total; e: grosor en la cara de obra; holgura: de montaje.
// uInt (≤ 0): cara interior de la funda. Si el premarco queda retranqueado respecto a la cara acabada (placa de yeso),
// la funda rellena el hueco entre esa cara y el premarco: va de u = uInt a u = P. Con uInt = 0 queda abierta por dentro.
// Con ranura (por defecto) se resta la ranura de fijación de ranuraDe().
const cacheSeccion = new Map();
export function seccion(po, f) {
  const { P, e, holgura = 0.3 } = f, ac = { ...ACCESORIOS_POR_DEFECTO, ...(f.ac || {}) };
  const cf = f.muro ? contornoFunda(f.muro, po.H + e, P) : { uInt: Math.min(0, Number(f.uInt) || 0), sube: null, recortes: [] };
  const uInt = cf.uInt;
  const rz = f.ranura === false ? null : ranuraDe(po, { ...f, uInt }, ac);
  const k = `${po.D}|${po.H}|${po.exterior.length}|${JSON.stringify(po.exterior[1] || '')}|${P}|${e}|${holgura}|${uInt}|${Number(f.eMin) || 0}|${JSON.stringify(cf.sube)}|${JSON.stringify(cf.recortes)}|${rz ? rz.rect.flat().join(',') : '-'}`;
  if (cacheSeccion.has(k)) return cacheSeccion.get(k);
  const { D, H } = po, S = H + e, eMin = Math.max(0, Number(f.eMin) || 0);
  let rect = [[[uInt, 0], [P, 0], [P, S], [uInt, S], [uInt, 0]]];
  if (cf.sube) rect = pc.union(rect, rectPoly(cf.sube))[0];
  const gordo = engordar(po.exterior, holgura);
  const ranuraP = rz ? [[[cerrar(rz.rect)]]] : [], placa = cf.recortes.map(rectPoly);
  let bruto = [], holguraZona = [];
  try { bruto = pc.difference(rect, gordo, ...ranuraP, ...placa); } catch (err) { throw new Error('no se pudo construir la funda: ' + err.message); }
  try { holguraZona = holgura > 0 ? pc.difference(pc.intersection(rect, gordo), ...placa) : []; } catch { holguraZona = []; }
  // Los huecos más estrechos que eMin quedan de aire (no se rellenan de EPS) y la funda es SIEMPRE una sola pieza:
  // la mayor; lo demás también queda de aire.
  let funda = bruto.filter(poly => area(abrir(poly[0])) > 0.5);
  if (eMin > 0 && funda.length) { try { funda = apertura(funda, eMin / 2); } catch { /* sin apertura si falla el recorte */ } }
  funda = funda.filter(poly => area(abrir(poly[0])) > 0.5);
  if (funda.length > 1) funda = [funda.reduce((a, b) => (areaMulti([b]) > areaMulti([a]) ? b : a))];
  let aire = [];
  try { aire = pc.difference(rect, gordo, ...ranuraP, ...placa, ...(funda.length ? [funda] : [])).filter(poly => area(abrir(poly[0])) > 0.5); } catch { aire = []; }
  const A = areaMulti(funda);
  const res = { D, H, P, e, S, ext: P - D, uInt, relleno: -uInt, sube: cf.sube, recortes: cf.recortes, eMin, holgura, funda, aire, holguraZona, area: A, areaAire: areaMulti(aire), perfil: po, piezas: funda.length, ranura: rz, ac };
  cacheSeccion.set(k, res);
  while (cacheSeccion.size > 20) cacheSeccion.delete(cacheSeccion.keys().next().value);
  return res;
}

// Comprobaciones de la sección (mensajes en castellano, vacíos si todo es correcto)
export function validarSeccion(po, f) {
  const { P, e, holgura } = f, er = [], L = LIMITES_GEO;
  if (!(e >= L.e[0] && e <= L.e[1])) er.push(`Grosor en la cara de obra entre ${L.e[0]} y ${L.e[1]} mm.`);
  if (!(P >= po.D)) er.push(`La profundidad no puede ser menor que la del perfil (${po.D.toFixed(1).replace('.', ',')} mm).`);
  else if (P - po.D > 1e-6 && P - po.D < L.recExt) er.push(`Recubrimiento exterior de ${(P - po.D).toFixed(1).replace('.', ',')} mm: pieza frágil. Usa 0 (sin recubrimiento) o ≥ ${L.recExt} mm.`);
  if (!(P <= L.Pmax)) er.push(`Profundidad máxima ${L.Pmax} mm.`);
  if (!(holgura >= L.holgura[0] && holgura <= L.holgura[1])) er.push(`Holgura de montaje entre ${L.holgura[0]} y ${L.holgura[1]} mm.`);
  if (f.eMin !== undefined && !(Number(f.eMin) >= 0 && Number(f.eMin) <= 20)) er.push('Espacio mínimo para rellenar de EPS entre 0 y 20 mm.');
  if (f.muro && e > 0) {   // la placa puede entrar en el hueco del premarco, pero no atravesar el acero
    const m = posicionMuro(f.muro, po.H + e);
    if (m.tp > 0 && m.vP < po.H + e) {
      let choque = 0;
      try { choque = areaMulti(pc.intersection([[cerrar(po.exterior)]], rectPoly([m.xi, m.vP, m.xc, po.H + e + 1]))); } catch { choque = 0; }
      if (choque > 0.01) er.push('La placa de yeso atraviesa el acero del premarco: súbela o llévala hacia el interior.');
      else if (m.vP < -1e-6 && m.xc > 1e-6) er.push('La placa de yeso solo puede pasar de la cara de la carpintería por delante del premarco (hacia el interior).');
    }
  }
  if (!er.length && f.ranura !== false) {
    const ac = { ...ACCESORIOS_POR_DEFECTO, ...(f.ac || {}) }, C = LIMITES_COLA;
    if (!(ac.llaveAncho >= C.boca[0] && ac.llaveAncho <= C.boca[1])) er.push(`Cola de milano: boca entre ${C.boca[0]} y ${C.boca[1]} mm.`);
    else if (!(ac.llave >= C.prof[0] && ac.llave <= C.prof[1])) er.push(`Cola de milano: profundidad entre ${C.prof[0]} y ${C.prof[1]} mm.`);
    else if (!(ac.colaFondo >= ac.llaveAncho)) er.push('Cola de milano: el fondo no puede ser más estrecho que la boca.');
    else if ((ac.colaFondo - ac.llaveAncho) / 2 > ac.llave * Math.tan(C.anguloMax * Math.PI / 180) + 1e-9)
      er.push(`Cola de milano: ángulo de ${fmt1(Math.atan((ac.colaFondo - ac.llaveAncho) / 2 / ac.llave) * 180 / Math.PI)}°, máximo ${C.anguloMax}° (el labio de EPS sería demasiado fino). Fondo máximo ${fmt1(ac.llaveAncho + 2 * ac.llave * Math.tan(C.anguloMax * Math.PI / 180))} mm.`);
    else er.push(...ranuraDe(po, f, ac).errores);
  }
  return er;
}

// ------------------------------------------------------------------------------------------------
// Piezas de un hueco. Medidas del premarco (exteriores del marco, lado obra): ancho × alto.
// lados: 4 = cerco completo (dintel, 2 jambas, alféizar); 3 = sin alféizar (puertas, o la pieza inferior la resuelve la obra).
// Las longitudes son en la arista exterior del inglete (lado obra): lado + 2·e (inglete en los dos extremos).
export function piezasHueco({ ancho, alto, lados = 4, remate = 'funda' }, e) {
  const cuatro = Number(lados) !== 3, cajon = remate === 'cajon';
  const p = [];
  // remate «cajon»: el cajón túnel apoya en el dintel del premarco y hace de funda superior (presupuestador de cajón,
  // «Apoyo sobre premarco»). No hay dintel de funda y las jambas suben con corte recto hasta la cara superior del premarco.
  if (!cajon) p.push({ id: 'dintel', nombre: 'Dintel', lado: ancho, L: ancho + 2 * e, n: 1, corte: 'inglete / inglete' });
  if (cuatro) p.push({ id: 'alfeizar', nombre: 'Alféizar', lado: ancho, L: ancho + 2 * e, n: 1, corte: 'inglete / inglete' });
  const ing = (cajon ? 0 : 1) + (cuatro ? 1 : 0);
  p.push({ id: 'jamba', nombre: 'Jamba', lado: alto, L: alto + ing * e, n: 2, corte: ing === 2 ? 'inglete / inglete' : ing === 1 ? 'inglete / recto' : 'recto / recto' });
  return p;
}
export const escuadrasHueco = (lados, remate = 'funda') => (Number(lados) !== 3 ? 4 : 2) - (remate === 'cajon' ? 2 : 0);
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
// Accesorios impresos en 3D (llave en cola de milano en la ranura + tornillo autotaladrante que comprime el EPS).
// llave: espesor (= profundidad de la ranura, queda enrasada); llaveAncho: anchura en la cara (boca); colaFondo: anchura en
// el fondo (cola de milano; igual a llaveAncho = ranura recta); ranuraHolgura por lado; ligamentoMin: EPS mínimo
// bajo la llave; taladro: Ø del paso del tornillo; brazo: de cada brazo de la escuadra; ancho: largo de la fijación;
// sigma10: tensión de compresión del EPS al 10 % de deformación (kPa, EN 826) para la fuerza de apriete admisible.
export const ACCESORIOS_POR_DEFECTO = { llave: 5, llaveAncho: 10, colaFondo: 13, cabezaDiam: 8.2, avellanadoDiam: 8.8, ranuraHolgura: 0.3, ligamentoMin: 6, taladro: 4.5, sigma10: 100,
  brazo: 60, ancho: 60, separacion: 500, aExtremo: 150, tornilloDiam: 4.2 };
// Apriete: superficie con la que cada llave comprime el EPS y fuerza que admite antes de llegar al 10 % de deformación.
// La superficie es la del fondo de la cola (la cara que apoya en el EPS) menos el taladro.
export function apriete(ac) {
  const fondo = Math.max(ac.colaFondo || ac.llaveAncho, ac.llaveAncho), agujero = Math.PI * (ac.taladro / 2) ** 2;
  const fij = fondo * ac.ancho - agujero, esc = fondo * ac.brazo - agujero;              // mm² (escuadra: por brazo)
  const N = a => a * (ac.sigma10 || 100) / 1000;                                         // kPa × mm² → N
  return { sigma10: ac.sigma10 || 100, areaFij: fij, areaEsc: esc, fuerzaFij: N(fij), fuerzaEsc: N(esc) };
}
// Sección (u, v) de la llave, para el SVG y el DXF
export function seccionLlave(sec) {
  const rz = sec.ranura; if (!rz) return null;
  const ac = sec.ac, t = ac.llave, a0 = rz.centro - ac.llaveAncho / 2, a1 = rz.centro + ac.llaveAncho / 2, rt = ac.taladro / 2;
  const cf = Math.max(ac.colaFondo || ac.llaveAncho, ac.llaveAncho), b0 = rz.centro - cf / 2, b1 = rz.centro + cf / 2;
  if (rz.cara === 'exterior') {
    const u0 = sec.P - t;
    return { llave: [[u0, b0], [sec.P, a0], [sec.P, a1], [u0, b1]],
      eje: [[sec.P + 2, rz.centro], [sec.D - 6, rz.centro]], taladro: rt };
  }
  const v0 = sec.S - t;
  return { llave: [[b0, v0], [b1, v0], [a1, sec.S], [a0, sec.S]],
    eje: [[rz.centro, sec.S + 2], [rz.centro, sec.H - 6]], taladro: rt };
}

// Pieza principal de la funda (la que llega a la cara de obra). Las demás son rellenos sueltos (p. ej. bajo una aleta).
export const piezaPrincipal = funda => (funda.length > 1 ? [funda.reduce((a, b) => {
  const ya = Math.max(...a[0].map(p => p[1])), yb = Math.max(...b[0].map(p => p[1]));
  return yb > ya + 1e-9 || (Math.abs(yb - ya) <= 1e-9 && area(abrir(b[0])) > area(abrir(a[0]))) ? b : a;
})] : funda);
