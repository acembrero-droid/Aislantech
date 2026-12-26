// Modelo paramétrico del distanciador y cálculo de mecanizados sobre la sección.
//
// Geometría tomada del modelo de Onshape (Part Studio 2): dos piezas roscadas.
//  - CASQUILLO: tubo Ø tubeD con rosca interior y, en el extremo de la obra, una PLACA
//    rectangular plateL × plateW × plateT que va a lo largo de la barra y apoya en la cara
//    exterior del marco (se atornilla con 2 autorroscantes Ø4,8 que no se mecanizan).
//  - HUSILLO: Ø husD × husL, roscado dentro del casquillo; llave Allen 10 por el lado
//    interior y tornillo de fijación a obra Ø screwD avellanado Ø csinkD que lo atraviesa.
//    Al regular sale hacia la obra.
//
// Eje en el plano de la sección. s = 0 en la cara de apoyo de la placa (cara exterior del
// marco); +s hacia la obra, así que el perfil queda en s < 0.
//   placa      s ∈ [0, plateT]                   fuera del perfil (no se mecaniza: se comprueba)
//   casquillo  s ∈ [plateT − tubeL, plateT]      entra tubeL − plateT en el perfil
//   husillo    s ∈ [plateT + reg − husL, plateT + reg]
//   acceso     desde el lado interior hasta el husillo (llave y tornillo)

import { volumenDistCm3, limitarParamsDist, taladroTornilloDist } from './precio.js?v=20261226c';

// Rosca casquillo–husillo (medida en el STEP): a derechas, 2 entradas, 2 mm entre crestas y 4 mm de
// avance por vuelta de llave.
export const PASO = 2;
export const AVANCE = 4;
// Profundidad de la rosca hembra del casquillo por fuera del Ø del husillo (radio) y tornillos de la placa (STEP)
export const FONDO_HEMBRA = 0.57;
export const TORN_PLACA = { d: 4.8, avell: 8.4, aBorde: 5.5 };
// ¿Caben los dos agujeros avellanados de la placa sin tocar el tubo, la rosca ni el borde?
export function cabenAgujerosPlaca(p) {
  const RT = p.tubeD / 2, rr = p.husD / 2 + FONDO_HEMBRA, hx = p.plateL / 2, hy = p.plateW / 2;
  const ra = TORN_PLACA.avell / 2, rt = TORN_PLACA.d / 2, xs = hx - TORN_PLACA.aBorde;
  return xs - rt >= RT + 0.4 && xs - ra >= rr + 0.6 && hy >= ra + 0.4 && xs + ra <= hx - 0.4;
}
// Fondo del hexágono de la llave en el husillo (STEP: 5 mm)
export const FONDO_LLAVE = 5;
// Rosca que tiene que quedar siempre enganchada en el casquillo (2 hilos de paso 2), confirmado por el fabricante.
export const ENGANCHE_MIN = 4;
// Lo que el husillo queda por debajo de la cara interior del perfil con regulación 0
export const MARGEN_INTERIOR = 0.5;

export const PARAMS = [
  { id: 'tubeD', label: 'Ø casquillo', min: 12, max: 60, step: 0.1, def: 21.8, unit: 'mm', group: 'Casquillo' },
  { id: 'tubeL', label: 'Altura del casquillo (con placa)', min: 10, max: 80, step: 0.5, def: 19.5, unit: 'mm', group: 'Casquillo' },
  { id: 'plateL', label: 'Largo de placa (a lo largo de la barra)', min: 15, max: 120, step: 0.5, def: 40, unit: 'mm', group: 'Placa' },
  { id: 'plateW', label: 'Ancho de placa', min: 6, max: 60, step: 0.1, def: 15.4, unit: 'mm', group: 'Placa' },
  { id: 'plateT', label: 'Grosor de placa', min: 2, max: 30, step: 0.5, def: 7.5, unit: 'mm', group: 'Placa' },
  { id: 'husD', label: 'Ø husillo (rosca)', min: 8, max: 50, step: 0.1, def: 16.3, unit: 'mm', group: 'Husillo' },
  { id: 'husL', label: 'Largo del husillo (automático: altura del perfil)', min: 8, max: 100, step: 0.5, def: 22, unit: 'mm', group: 'Husillo', auto: true },
  { id: 'regMax', label: 'Carrera máxima (automática)', min: 0, max: 100, step: 0.5, def: 18, unit: 'mm', group: 'Husillo', auto: true },
  { id: 'reg', label: 'Regulación para ver (salida hacia obra)', min: 0, max: 100, step: 0.5, def: 0, unit: 'mm', group: 'Husillo' },
  { id: 'hexAF', label: 'Llave Allen (automática: la mayor que cabe)', min: 2, max: 19, step: 0.5, def: 10, unit: 'mm', group: 'Husillo', auto: true },
  { id: 'screwD', label: 'Ø tornillo a obra (nominal)', min: 3, max: 12, step: 0.1, def: 5.5, unit: 'mm', group: 'Fijación' },
  { id: 'csinkD', label: 'Ø avellanado (cabeza, ≤ llave)', min: 4, max: 24, step: 0.1, def: 10, unit: 'mm', group: 'Fijación' },
  { id: 'clear', label: 'Holgura de taladro', min: 0, max: 3, step: 0.1, def: 0.5, unit: 'mm', group: 'Mecanizado' },
  { id: 'accessD', label: 'Ø taladro de acceso (0 = sin)', min: 0, max: 80, step: 0.5, def: 14, unit: 'mm', group: 'Mecanizado' },
];

export const defaults = () => Object.fromEntries(PARAMS.map((p) => [p.id, p.def]));

// Mismas reglas que el servidor (precio.js): rangos y coherencia entre medidas
export const clampParams = (p) => limitarParamsDist(p);

// Profundidad del perfil sobre el eje, desde la cara de apoyo de la placa hasta la cara interior.
// Se mira en el eje y a ±radio del husillo y se toma la menor, para que no asome por ningún lado.
export function profundidadPerfil(place, p, faces) {
  const th = (place.ang * Math.PI) / 180;
  const d = [Math.cos(th), Math.sin(th)], n = [-d[1], d[0]];
  let prof = Infinity;
  for (const off of [-0.45 * p.husD, 0, 0.45 * p.husD]) {
    const o = [place.x + n[0] * off, place.y + n[1] * off];
    const iv = materialIntervals(o, d, faces).filter(([a]) => a < -0.01);
    if (iv.length) prof = Math.min(prof, -Math.min(...iv.map(([a]) => a)));
  }
  return Number.isFinite(prof) ? prof : null;
}

// Husillo lo más largo posible sin salir por la cara interior, y la carrera máxima que eso permite
// dejando siempre ENGANCHE_MIN mm de rosca dentro del casquillo.
export function ajustePerfil(place, p, faces) {
  const prof = profundidadPerfil(place, p, faces);
  if (prof == null) return null;
  const husL = Math.min(100, Math.max(8, Math.floor((p.plateT + prof - MARGEN_INTERIOR) * 2) / 2));
  return { prof, husL, regMax: Math.max(0, husL - ENGANCHE_MIN) };
}

// Tramos a lo largo del eje (sin holgura)
export function spacerParts(p) {
  const s0c = p.plateT - p.tubeL; // fondo del casquillo (dentro del perfil)
  const hb = p.plateT + p.reg; // extremo del husillo hacia la obra
  return {
    tube: { r: p.tubeD / 2, s0: s0c, s1: p.plateT },
    plate: { w: p.plateW / 2, l: p.plateL, s0: 0, s1: p.plateT },
    screw: { r: p.husD / 2, s0: hb - p.husL, s1: hb },
    bore: taladroTornilloDist(p.screwD) / 2,
    hex: { af: p.hexAF + 0.2, fondo: FONDO_LLAVE }, // hueco de la llave, en el extremo interior del husillo
    csink: p.csinkD / 2,
  };
}

// Contornos (s, t) para dibujar la sección: t perpendicular al eje en el plano de la sección.
// La placa va a lo largo de la barra, así que en la sección se ve con su ancho.
export function sectionOutlines(p) {
  const { tube, plate, screw } = spacerParts(p);
  const rect = (s0, s1, h) => [[s0, -h], [s1, -h], [s1, h], [s0, h]];
  return [
    { part: 'casquillo', pts: rect(tube.s0, tube.s1, tube.r) },
    { part: 'placa', pts: rect(plate.s0, plate.s1, plate.w) },
    { part: 'husillo', pts: rect(screw.s0, screw.s1, screw.r) },
  ];
}

// Tramos que cortan el perfil (radio con holgura, rango axial). Todo queda en s ≤ 0.
export function cutSegments(p, reach) {
  const c = p.clear / 2;
  const { tube, screw } = spacerParts(p);
  const segs = [];
  // el husillo sólo entra más que el casquillo con regulación 0 (al regular sale hacia la obra)
  const hus0 = p.plateT - p.husL;
  const fondo = Math.min(tube.s0, hus0);
  if (p.accessD > 0) segs.push({ name: 'Acceso (llave y tornillo)', r: p.accessD / 2 + c, s0: -reach, s1: fondo, kind: 'acceso' });
  if (hus0 < tube.s0) segs.push({ name: 'Husillo', r: screw.r + c, s0: hus0, s1: tube.s0, kind: 'husillo' });
  segs.push({ name: 'Casquillo', r: tube.r + c, s0: tube.s0, s1: 0, kind: 'cuerpo' });
  return segs;
}

// ---------- intersección recta–sección ----------

function lineRingHits(o, d, R, out) {
  for (let i = 0; i < R.length; i++) {
    const a = R[i], b = R[(i + 1) % R.length];
    const ex = b[0] - a[0], ey = b[1] - a[1];
    const den = d[0] * ey - d[1] * ex;
    if (Math.abs(den) < 1e-12) continue;
    const wx = a[0] - o[0], wy = a[1] - o[1];
    const t = (wx * ey - wy * ex) / den;
    const u = (wx * d[1] - wy * d[0]) / den;
    if (u >= 0 && u < 1) out.push(t);
  }
}

// Intervalos [t0,t1] de material a lo largo de la recta o + t·d (unión de caras activas)
export function materialIntervals(o, d, faces) {
  const iv = [];
  for (const f of faces) {
    if (!f.on) continue;
    const ts = [];
    lineRingHits(o, d, f.P, ts);
    for (const h of f.holes) lineRingHits(o, d, h, ts);
    ts.sort((a, b) => a - b);
    for (let i = 0; i + 1 < ts.length; i += 2) if (ts[i + 1] - ts[i] > 1e-6) iv.push([ts[i], ts[i + 1]]);
  }
  return mergeIv(iv, 1e-4);
}

function mergeIv(iv, eps = 1e-4) {
  iv.sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const x of iv) {
    const l = out[out.length - 1];
    if (l && x[0] <= l[1] + eps) l[1] = Math.max(l[1], x[1]);
    else out.push([...x]);
  }
  return out;
}

const clip = (iv, a, b) => iv.map(([p, q]) => [Math.max(p, a), Math.min(q, b)]).filter(([p, q]) => q - p > 1e-4);

// Cálculo principal: paredes a taladrar por tramo, choques y cotas de referencia
export function machining(place, p, faces, bounds) {
  const th = (place.ang * Math.PI) / 180;
  const d = [Math.cos(th), Math.sin(th)];
  const n = [-d[1], d[0]];
  const o = [place.x, place.y];
  const reach = Math.hypot(bounds[2] - bounds[0], bounds[3] - bounds[1]) + 10;
  const segs = cutSegments(p, reach);
  const drills = [];
  const warnings = [];
  const N = 13;
  for (const sg of segs) {
    const center = clip(materialIntervals(o, d, faces), sg.s0, sg.s1);
    const all = [];
    let sideOnly = [];
    for (let k = 0; k < N; k++) {
      const off = -sg.r + (2 * sg.r * k) / (N - 1);
      const oo = [o[0] + n[0] * off, o[1] + n[1] * off];
      const iv = clip(materialIntervals(oo, d, faces), sg.s0, sg.s1);
      all.push(...iv);
    }
    const walls = mergeIv(all, 0.05);
    for (const w of walls) {
      const hitCenter = center.some(([a, b]) => b > w[0] && a < w[1]);
      const item = {
        tramo: sg.name, kind: sg.kind, d: 2 * sg.r, s0: w[0], s1: w[1], grosor: w[1] - w[0], centro: hitCenter,
      };
      if (!hitCenter) {
        sideOnly.push(item);
        warnings.push(`${sg.name}: el Ø ${(2 * sg.r).toFixed(1)} roza material fuera del eje entre s = ${w[0].toFixed(1)} y ${w[1].toFixed(1)} mm (pared lateral o nervio). Revisa posición o diámetro.`);
      }
      drills.push(item);
    }
  }
  // Apoyo de la placa: el perfil debe acabar justo en s = 0 y no haber nada en la zona de la placa
  const cen = materialIntervals(o, d, faces);
  const pen = p.tubeL - p.plateT;
  const inside = cen.filter(([a, b]) => b > -pen - 0.01 && a < 0.01);
  if (!inside.length) warnings.push('El casquillo no entra en el perfil: la placa no está apoyada en el marco.');
  else {
    const last = Math.max(...inside.map(([, b]) => Math.min(b, 0)));
    if (last < -0.3) warnings.push(`La placa no apoya en la cara del marco: queda un hueco de ${(-last).toFixed(2)} mm. Usa "Apoyar en cara".`);
  }
  const prof = profundidadPerfil(place, p, faces);
  if (prof != null && pen > prof + 0.01) warnings.push(`El casquillo (entra ${pen.toFixed(1)} mm) es más largo que el perfil en ese punto (${prof.toFixed(1)} mm): asomaría por el lado interior. Reduce la altura del casquillo.`);
  // la placa (ancho plateW en la sección) no puede tener material del perfil delante
  const pw = p.plateW / 2;
  let choca = 0;
  for (let k = 0; k < N; k++) {
    const off = -pw + (2 * pw * k) / (N - 1);
    const oo = [o[0] + n[0] * off, o[1] + n[1] * off];
    choca = Math.max(choca, ...clip(materialIntervals(oo, d, faces), 0.05, p.plateT).map(([a, b]) => b - a), 0);
  }
  if (choca > 0.05) warnings.push(`La placa (ancho ${p.plateW.toFixed(1)} mm) choca con el perfil: hay material delante de la cara de apoyo. Busca una cara plana al menos tan ancha como la placa.`);
  const pared = (p.tubeD - p.husD) / 2 - FONDO_HEMBRA;
  if (pared < 1.2) warnings.push(`La pared del casquillo queda en ${pared.toFixed(1)} mm en el fondo de la rosca: demasiado fina para imprimir. Aumenta el Ø del casquillo o reduce el del husillo.`);
  if (!cabenAgujerosPlaca(p)) warnings.push(`En la placa no caben los dos tornillos de fijación (Ø${TORN_PLACA.d} avellanados, a ${TORN_PLACA.aBorde} mm del borde): alarga la placa o ensánchala; si no, se fabrica sin agujeros.`);

  // Cotas: posición del eje respecto a la caja del perfil activo
  const pts = faces.filter((f) => f.on).flatMap((f) => f.P);
  let nmin = Infinity, nmax = -Infinity, dmin = Infinity, dmax = -Infinity;
  for (const q of pts) {
    const v = (q[0] - o[0]) * n[0] + (q[1] - o[1]) * n[1];
    const w = (q[0] - o[0]) * d[0] + (q[1] - o[1]) * d[1];
    nmin = Math.min(nmin, v); nmax = Math.max(nmax, v); dmin = Math.min(dmin, w); dmax = Math.max(dmax, w);
  }
  const ref = { desdeLadoA: -nmin, desdeLadoB: nmax, anchoCara: nmax - nmin, entrada: dmin, salida: dmax };
  // lo que el distanciador ocupa entre la cara del marco y la obra (placa + regulación)
  ref.sobresale = p.plateT + p.reg;
  return { drills: drills.sort((a, b) => a.s0 - b.s0), warnings, ref, d, n, o, segs };
}

// Snap: punto del contorno más cercano y normal hacia el material
export function snapToFace(pt, faces) {
  let best = null;
  for (const f of faces) {
    if (!f.on) continue;
    for (const R of [f.P, ...f.holes])
      for (let i = 0; i < R.length; i++) {
        const a = R[i], b = R[(i + 1) % R.length];
        const ex = b[0] - a[0], ey = b[1] - a[1];
        const L = ex * ex + ey * ey;
        if (L < 1e-12) continue;
        let t = ((pt[0] - a[0]) * ex + (pt[1] - a[1]) * ey) / L;
        t = Math.max(0, Math.min(1, t));
        const q = [a[0] + t * ex, a[1] + t * ey];
        const dd = Math.hypot(q[0] - pt[0], q[1] - pt[1]);
        if (!best || dd < best.dist) best = { q, dist: dd, e: [ex / Math.sqrt(L), ey / Math.sqrt(L)] };
      }
  }
  if (!best) return null;
  // eje hacia FUERA del material: la placa apoya en esta cara y el casquillo entra en el perfil
  const nrm = [-best.e[1], best.e[0]];
  const probe = (s) => [best.q[0] + nrm[0] * s, best.q[1] + nrm[1] * s];
  const inMat = (q) => faces.some((f) => f.on && pip(q, f.P) && !f.holes.some((h) => pip(q, h)));
  const dir = inMat(probe(0.2)) ? [-nrm[0], -nrm[1]] : nrm;
  return { x: best.q[0], y: best.q[1], ang: Math.round(((Math.atan2(dir[1], dir[0]) * 180) / Math.PI) * 100) / 100, dist: best.dist };
}

function pip(pt, P) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j];
    if (a[1] > pt[1] !== b[1] > pt[1] && pt[0] < ((b[0] - a[0]) * (pt[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}

// Volumen: una sola fórmula, la de precio.js (la misma que usa el Worker para cobrar)
export const volumeCm3 = (p) => volumenDistCm3(p);

// Posición inicial: placa apoyada en la cara exterior del marco (la opuesta a la hoja/vidrio),
// eje perpendicular a esa cara, donde la cara es plana en todo el ancho de la placa y el
// casquillo atraviesa menos material.
export function autoPlace(faces, outward, p) {
  const on = faces.filter((f) => f.on);
  if (!on.length) return null;
  const pts = on.flatMap((f) => f.P);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const [ox, oy] = outward || [0, 1];
  const ang = Math.abs(ox) > Math.abs(oy) ? (ox > 0 ? 0 : 180) : oy > 0 ? 90 : -90;
  const th = (ang * Math.PI) / 180;
  const d = [Math.round(Math.cos(th)), Math.round(Math.sin(th))];
  const span = d[0] ? [y0, y1] : [x0, x1];
  const back = d[0] ? (d[0] > 0 ? x0 - 5 : x1 + 5) : d[1] > 0 ? y0 - 5 : y1 + 5;
  const half = p.plateW / 2; // la placa es lo que tiene que apoyar plano
  const pen = p.tubeL - p.plateT;
  const face = (t) => {
    const o = d[0] ? [back, t] : [t, back];
    const iv = materialIntervals(o, d, faces);
    return iv.length ? { at: iv[iv.length - 1][1], iv, o } : null;
  };
  let best = null;
  const mid = (span[0] + span[1]) / 2;
  for (let k = 1; k < 120; k++) {
    const t = span[0] + ((span[1] - span[0]) * k) / 120;
    const c = face(t);
    if (!c) continue;
    let flat = true, mat = 0;
    for (const off of [-half, -half / 2, half / 2, half]) {
      const f = face(t + off);
      if (!f || Math.abs(f.at - c.at) > 0.3) { flat = false; break; }
    }
    if (!flat) continue;
    for (const [a, b] of c.iv) mat += Math.max(0, Math.min(b, c.at) - Math.max(a, c.at - pen));
    const score = -mat - Math.abs(t - mid) * 0.01;
    if (!best || score > best.score) best = { score, t, at: c.at };
  }
  if (!best) return null;
  // best.at es distancia sobre el rayo (que sale de 'back'); se pasa a coordenadas
  const o = d[0] ? [back, best.t] : [best.t, back];
  return { x: o[0] + d[0] * best.at, y: o[1] + d[1] * best.at, ang };
}
