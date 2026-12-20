// Modelo paramétrico del distanciador y cálculo de mecanizados sobre la sección.
//
// El distanciador es un sólido de revolución sobre un eje que vive en el plano de la
// sección del perfil. Origen (s = 0) = cara de apoyo de la base. El eje apunta desde la
// base hacia el cuerpo (hacia la obra). Tramos a lo largo del eje:
//   acceso   s ∈ [-∞, 0]        taladro por el lado interior para meter la pieza/llave
//   base     s ∈ [0, -baseT]     valona que apoya contra la cara interior de la pared
//   cuerpo   s ∈ [0, bodyH]      casquillo roscado que atraviesa la pared
//   husillo  s ∈ [bodyH, bodyH + reg]   parte regulable que sale hacia la obra
//   cabeza   s ∈ [bodyH + reg, bodyH + reg + headT]

import { volumenDistCm3, posicionesDist, limitarBarraDist } from './precio.js';

export const PARAMS = [
  { id: 'baseD', label: 'Ø base', min: 12, max: 80, step: 0.5, def: 35, unit: 'mm', group: 'Base' },
  { id: 'baseT', label: 'Grosor de base', min: 1, max: 15, step: 0.5, def: 3, unit: 'mm', group: 'Base' },
  { id: 'bodyD', label: 'Ø cuerpo (rosca)', min: 8, max: 50, step: 0.5, def: 25, unit: 'mm', group: 'Cuerpo' },
  { id: 'bodyH', label: 'Altura de cuerpo', min: 4, max: 120, step: 0.5, def: 25, unit: 'mm', group: 'Cuerpo' },
  { id: 'headD', label: 'Ø cabeza regulable', min: 8, max: 80, step: 0.5, def: 28, unit: 'mm', group: 'Regulación' },
  { id: 'headT', label: 'Grosor de cabeza', min: 1, max: 15, step: 0.5, def: 4, unit: 'mm', group: 'Regulación' },
  { id: 'reg', label: 'Regulación (salida)', min: 0, max: 40, step: 0.5, def: 5, unit: 'mm', group: 'Regulación' },
  { id: 'regMax', label: 'Carrera máxima', min: 0, max: 60, step: 0.5, def: 15, unit: 'mm', group: 'Regulación' },
  { id: 'screwD', label: 'Ø tornillo de fijación', min: 3, max: 12, step: 0.1, def: 5, unit: 'mm', group: 'Fijación' },
  { id: 'csinkD', label: 'Ø avellanado', min: 4, max: 24, step: 0.1, def: 9.5, unit: 'mm', group: 'Fijación' },
  { id: 'clear', label: 'Holgura de taladro', min: 0, max: 3, step: 0.1, def: 0.5, unit: 'mm', group: 'Mecanizado' },
  { id: 'accessD', label: 'Ø taladro de acceso (0 = sin)', min: 0, max: 80, step: 0.5, def: 12, unit: 'mm', group: 'Mecanizado' },
];

export const defaults = () => Object.fromEntries(PARAMS.map((p) => [p.id, p.def]));

export function clampParams(p) {
  const q = { ...p };
  for (const d of PARAMS) q[d.id] = Math.min(d.max, Math.max(d.min, +q[d.id] || 0));
  if (q.reg > q.regMax) q.reg = q.regMax;
  if (q.csinkD < q.screwD) q.csinkD = q.screwD;
  return q;
}

// Perfil de revolución (r, s) para dibujar: [[r, s], ...] cerrado sobre el eje
export function revolveProfile(p) {
  const rb = p.baseD / 2, rc = p.bodyD / 2, rh = p.headD / 2, rs = p.screwD / 2, rk = p.csinkD / 2;
  const sH = p.bodyH + p.reg; // inicio de cabeza
  const ck = Math.min(rk - rs, p.baseT + p.bodyH * 0.5); // profundidad del avellanado a 90°
  // partes: casquillo (base + cuerpo) y husillo con cabeza (representado unido)
  const bush = [
    [rs, -p.baseT + ck], [rk, -p.baseT], [rb, -p.baseT], [rb, 0], [rc, 0], [rc, p.bodyH], [rs, p.bodyH],
  ];
  const head = [[rs, sH], [rh, sH], [rh, sH + p.headT], [rs, sH + p.headT]];
  // husillo (tramo roscado interior que une cabeza y casquillo)
  const ri = Math.max(rs + 0.8, rc - 3);
  const screw = [[rs, Math.max(0, p.bodyH - p.regMax)], [ri, Math.max(0, p.bodyH - p.regMax)], [ri, sH], [rs, sH]];
  return { bush, head, screw };
}

// Tramos que cortan el perfil (radio con holgura, rango axial)
export function cutSegments(p, reach) {
  const c = p.clear / 2;
  const segs = [];
  if (p.accessD > 0) segs.push({ name: 'Acceso', r: p.accessD / 2 + c, s0: -reach, s1: -p.baseT, kind: 'acceso' });
  segs.push({ name: 'Base', r: p.baseD / 2 + c, s0: -p.baseT, s1: 0, kind: 'base' });
  segs.push({ name: 'Cuerpo', r: p.bodyD / 2 + c, s0: 0, s1: p.bodyH, kind: 'cuerpo' });
  // la cabeza recorre toda la carrera: se reserva su barrido
  segs.push({ name: 'Cabeza (carrera)', r: p.headD / 2 + c, s0: p.bodyH, s1: p.bodyH + p.regMax + p.headT, kind: 'cabeza' });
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
  // La base debe apoyar: comprobamos que justo detrás de s=0 (hacia +s) hay pared
  const cen = materialIntervals(o, d, faces);
  const wallAhead = cen.find(([a, b]) => b > 0 && a < Math.max(1, p.bodyH));
  if (!wallAhead) warnings.push('El cuerpo no atraviesa ninguna pared: el distanciador no queda sujeto al perfil.');
  else if (wallAhead[0] > 0.3) warnings.push(`La base no apoya en la pared: queda un hueco de ${wallAhead[0].toFixed(2)} mm. Usa "Apoyar en cara".`);
  if (wallAhead && wallAhead[0] < -0.3 && wallAhead[1] > 0) warnings.push('La base está dentro del material: muévela hasta la cara de la pared.');
  const out = cen.filter(([a, b]) => b > p.bodyH + 0.01);
  if (out.length && out[0][0] < p.bodyH + p.reg + p.headT) warnings.push('La cabeza regulable choca con una pared del perfil dentro de su carrera.');

  // Cotas: posición del eje respecto a la caja del perfil activo
  const pts = faces.filter((f) => f.on).flatMap((f) => f.P);
  let nmin = Infinity, nmax = -Infinity, dmin = Infinity, dmax = -Infinity;
  for (const q of pts) {
    const v = (q[0] - o[0]) * n[0] + (q[1] - o[1]) * n[1];
    const w = (q[0] - o[0]) * d[0] + (q[1] - o[1]) * d[1];
    nmin = Math.min(nmin, v); nmax = Math.max(nmax, v); dmin = Math.min(dmin, w); dmax = Math.max(dmax, w);
  }
  const ref = { desdeLadoA: -nmin, desdeLadoB: nmax, anchoCara: nmax - nmin, entrada: dmin, salida: dmax };
  // salida del cuerpo respecto a la cara exterior del perfil (lo que sobresale hacia la obra)
  ref.sobresale = p.bodyH + p.reg + p.headT - dmax;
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
  // normal que apunta al material
  const nrm = [-best.e[1], best.e[0]];
  const probe = (s) => [best.q[0] + nrm[0] * s, best.q[1] + nrm[1] * s];
  const inMat = (q) => faces.some((f) => f.on && pip(q, f.P) && !f.holes.some((h) => pip(q, h)));
  const dir = inMat(probe(0.2)) ? nrm : [-nrm[0], -nrm[1]];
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

// Volumen y posiciones: una sola fórmula, la de precio.js (la misma que usa el Worker para cobrar)
export const volumeCm3 = (p) => volumenDistCm3(p);
export const positions = (bar) => posicionesDist(limitarBarraDist(bar));

// Posición inicial razonable: eje perpendicular a la cara exterior del marco (la opuesta a
// la hoja/vidrio), en la cámara más amplia junto a esa cara, con la base apoyada en ella.
export function autoPlace(faces, outward, bodyD = 25) {
  const on = faces.filter((f) => f.on);
  if (!on.length) return null;
  const pts = on.flatMap((f) => f.P);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  // dirección dominante (0/90/180/270)
  const [ox, oy] = outward || [0, 1];
  const ang = Math.abs(ox) > Math.abs(oy) ? (ox > 0 ? 0 : 180) : oy > 0 ? 90 : -90;
  const th = (ang * Math.PI) / 180;
  const d = [Math.round(Math.cos(th)), Math.round(Math.sin(th))];
  const n = [-d[1], d[0]];
  const span = Math.abs(n[0]) ? [x0, x1] : [y0, y1];
  const back = d[0] ? (d[0] > 0 ? x0 - 5 : x1 + 5) : d[1] > 0 ? y0 - 5 : y1 + 5;
  let best = null;
  const r = bodyD / 2;
  for (let k = 1; k < 80; k++) {
    const t = span[0] + ((span[1] - span[0]) * k) / 80;
    const score = (off) => {
      const o = d[0] ? [back, t + off] : [t + off, back];
      const iv = materialIntervals(o, d, faces);
      if (iv.length < 2) return null;
      const last = iv[iv.length - 1], prev = iv[iv.length - 2];
      return { gap: last[0] - prev[1], at: last[0], o };
    };
    const c = score(0);
    if (!c) continue;
    // la cámara debe tener sitio para el cuerpo a ambos lados del eje
    const l = score(-r * 0.9), rr = score(r * 0.9);
    const ok = l && rr && Math.abs(l.at - c.at) < 0.5 && Math.abs(rr.at - c.at) < 0.5;
    const s = c.gap * (ok ? 1 : 0.2);
    if (!best || s > best.s) best = { s, x: c.o[0] + d[0] * c.at, y: c.o[1] + d[1] * c.at };
  }
  return best ? { x: best.x, y: best.y, ang } : null;
}
