// Perfiles de premarco: catálogo y lectura de DXF (ASCII).
// Un perfil es { id, nombre, origen: 'catalogo' | 'dxf', loops: [{ pts: [[x, y, bulge]], closed }], insunits }.
// El bulge (código 42 del DXF) es tan(θ/4) del arco entre un vértice y el siguiente.

// COR-1710: boceto del documento Onshape «easyframe» (exportado a DXF, en mm). Tubo de acero de 35,7 × 18,4 mm
// con pared de 1 mm (cámara interior cerrada) y aleta superior de 9,4 mm con pestaña de 2,5 mm.
export const CATALOGO = [
  {
    id: 'cor1710', nombre: 'COR-1710 · 35,7 × 18,4 mm', origen: 'catalogo', insunits: 4, materialPremarco: 'acero',
    // Orientación de montaje (como en las fundas publicadas): cara interior a la izquierda del boceto (pestaña de la aleta)
    // y carpintería arriba, en la cara de la aleta; la funda envuelve el tubo por la cara de obra.
    orientacion: { ladoInt: 'L', ladoCarp: 'T' },
    loops: [
      { pts: [[34.7, 1, 0], [34.7, 17.4, 0], [10.4, 17.4, 0], [10.4, 1, 0]], closed: true },
      { pts: [[9.4, 9.6536, 0], [9.4, 0.5, 0.414214], [9.9, 0, 0], [35.2, 0, 0.414214], [35.7, 0.5, 0], [35.7, 17.9, 0.414214], [35.2, 18.4, 0],
        [0.5, 18.4, 0.414214], [0, 17.9, 0], [0, 15.9, 0.414214], [0.5, 15.4, 0.414214], [1, 15.9, 0], [1, 17.4, 0], [9.4, 17.4, 0], [9.4, 10.3464, 0.57735]], closed: true },
    ],
  },
];
export const perfilCatalogo = id => CATALOGO.find(p => p.id === id) || null;

// Unidades del DXF ($INSUNITS) → mm
export const UNIDADES = { 1: 25.4, 2: 304.8, 4: 1, 5: 10, 6: 1000 };

// Puntos de un arco de bulge b entre p1 y p2 (sin p1; incluye p2). Paso ≤ 7,5°.
export function puntosArco(p1, p2, b) {
  const th = 4 * Math.atan(b), dx = p2[0] - p1[0], dy = p2[1] - p1[1], c = Math.hypot(dx, dy);
  if (c < 1e-12 || Math.abs(b) < 1e-9) return [[p2[0], p2[1]]];
  const r = c / (2 * Math.sin(th / 2)), d = r * Math.cos(th / 2);
  const cx = (p1[0] + p2[0]) / 2 - dy / c * d, cy = (p1[1] + p2[1]) / 2 + dx / c * d;
  const a1 = Math.atan2(p1[1] - cy, p1[0] - cx), n = Math.max(2, Math.ceil(Math.abs(th) / (Math.PI / 24))), R = Math.abs(r), out = [];
  for (let i = 1; i <= n; i++) { const a = a1 + th * i / n; out.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  out[out.length - 1] = [p2[0], p2[1]];
  return out;
}
// Contorno con bulges → anillo de puntos [[x, y]] (sin repetir el primero)
export function anillo(loop) {
  const P = loop.pts, out = [[P[0][0], P[0][1]]];
  for (let i = 0; i < P.length; i++) {
    if (i + 1 >= P.length && !loop.closed) break;
    out.push(...puntosArco(P[i], P[(i + 1) % P.length], P[i][2] || 0));
  }
  const f = out[0], l = out[out.length - 1];
  if (Math.hypot(f[0] - l[0], f[1] - l[1]) < 1e-9) out.pop();
  return out;
}

function invertir(s) { // invierte una polilínea conservando los bulges
  const n = s.length, out = [];
  for (let i = n - 1; i >= 0; i--) out.push([s[i][0], s[i][1], i > 0 ? -(s[i - 1][2] || 0) : 0]);
  return out;
}
function deBoor(p, U, P, t) {
  let k = p; while (k < P.length - 1 && t >= U[k + 1]) k++;
  const d = []; for (let j = 0; j <= p; j++) d.push(P[j + k - p].slice());
  for (let r = 1; r <= p; r++) for (let j = p; j >= r; j--) {
    const den = U[j + 1 + k - r] - U[j + k - p], a = den ? (t - U[j + k - p]) / den : 0;
    d[j] = [(1 - a) * d[j - 1][0] + a * d[j][0], (1 - a) * d[j - 1][1] + a * d[j][1]];
  }
  return d[p];
}

// Lee un DXF ASCII: LWPOLYLINE (con bulges), POLYLINE/VERTEX, LINE, ARC, CIRCLE, ELLIPSE y SPLINE.
// Los tramos abiertos se encadenan por sus extremos. Devuelve { loops, insunits, ignorado: { tipo: n } }.
export function leerDXF(texto) {
  const L = texto.split(/\r?\n/), pares = [];
  for (let i = 0; i + 1 < L.length; i += 2) pares.push([parseInt(L[i].trim(), 10), L[i + 1].trim()]);
  let insunits = null;
  for (let i = 0; i < pares.length - 1; i++) if (pares[i][0] === 9 && pares[i][1] === '$INSUNITS') { insunits = parseInt(pares[i + 1][1], 10); break; }
  let i = pares.findIndex((p, k) => p[0] === 2 && p[1] === 'ENTITIES' && pares[k - 1] && pares[k - 1][1] === 'SECTION');
  if (i < 0) throw new Error('no se encuentra la sección ENTITIES (¿DXF binario?)');
  const ents = []; let cur = null;
  for (i++; i < pares.length; i++) {
    const [c, v] = pares[i];
    if (c === 0) { if (cur) ents.push(cur); if (v === 'ENDSEC') { cur = null; break; } cur = { tipo: v, g: [] }; }
    else if (cur) cur.g.push([c, v]);
  }
  const loops = [], tramos = [], ignorado = {}, num = parseFloat;
  for (let k = 0; k < ents.length; k++) {
    const e = ents[k], g = e.g, get = (c, d = 0) => { const f = g.find(x => x[0] === c); return f ? num(f[1]) : d; };
    if (e.tipo === 'LWPOLYLINE') {
      const pts = [], closed = (get(70) & 1) === 1;
      for (const [c, v] of g) { if (c === 10) pts.push([num(v), 0, 0]); else if (c === 20) pts[pts.length - 1][1] = num(v); else if (c === 42 && pts.length) pts[pts.length - 1][2] = num(v); }
      if (pts.length > 1) (closed ? loops : tramos).push({ pts, closed });
    } else if (e.tipo === 'POLYLINE') {
      const closed = (get(70) & 1) === 1, pts = [];
      while (ents[k + 1] && ents[k + 1].tipo === 'VERTEX') { k++; const vg = ents[k].g, gv = c => { const f = vg.find(x => x[0] === c); return f ? num(f[1]) : 0; }; pts.push([gv(10), gv(20), gv(42)]); }
      if (ents[k + 1] && ents[k + 1].tipo === 'SEQEND') k++;
      if (pts.length > 1) (closed ? loops : tramos).push({ pts, closed });
    } else if (e.tipo === 'LINE') {
      tramos.push({ pts: [[get(10), get(20), 0], [get(11), get(21), 0]], closed: false });
    } else if (e.tipo === 'ARC' || e.tipo === 'CIRCLE') {
      const cx = get(10), cy = get(20), r = get(40);
      let a0 = e.tipo === 'ARC' ? get(50) * Math.PI / 180 : 0, a1 = e.tipo === 'ARC' ? get(51) * Math.PI / 180 : 2 * Math.PI;
      if (a1 <= a0) a1 += 2 * Math.PI;
      const n = Math.max(4, Math.ceil((a1 - a0) / (Math.PI / 24))), pts = [];
      for (let j = 0; j <= n; j++) { const a = a0 + (a1 - a0) * j / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a), 0]); }
      if (e.tipo === 'CIRCLE') { pts.pop(); loops.push({ pts, closed: true }); } else tramos.push({ pts, closed: false });
    } else if (e.tipo === 'ELLIPSE') {
      const cx = get(10), cy = get(20), mx = get(11), my = get(21), ratio = get(40, 1); let t0 = get(41, 0), t1 = get(42, 2 * Math.PI);
      if (t1 <= t0) t1 += 2 * Math.PI;
      const n = Math.max(8, Math.ceil((t1 - t0) / (Math.PI / 24))), pts = [], nx = -my * ratio, ny = mx * ratio;
      for (let j = 0; j <= n; j++) { const t = t0 + (t1 - t0) * j / n; pts.push([cx + mx * Math.cos(t) + nx * Math.sin(t), cy + my * Math.cos(t) + ny * Math.sin(t), 0]); }
      if (Math.abs(t1 - t0 - 2 * Math.PI) < 1e-6) { pts.pop(); loops.push({ pts, closed: true }); } else tramos.push({ pts, closed: false });
    } else if (e.tipo === 'SPLINE') {
      const deg = get(71, 3), nudos = [], ctrl = [], fit = [];
      for (const [c, v] of g) { if (c === 40) nudos.push(num(v)); else if (c === 10) ctrl.push([num(v), 0]); else if (c === 20) ctrl[ctrl.length - 1][1] = num(v); else if (c === 11) fit.push([num(v), 0]); else if (c === 21) fit[fit.length - 1][1] = num(v); }
      let pts;
      if (ctrl.length > deg && nudos.length === ctrl.length + deg + 1) {
        pts = []; const t0 = nudos[deg], t1 = nudos[ctrl.length], n = ctrl.length * 8;
        for (let j = 0; j <= n; j++) pts.push(deBoor(deg, nudos, ctrl, t0 + (t1 - t0) * j / n));
      } else pts = fit.length ? fit : ctrl;
      const closed = (get(70) & 1) === 1;
      if (pts.length > 1) (closed ? loops : tramos).push({ pts: pts.map(p => [p[0], p[1], 0]), closed });
    } else if (!['POINT', 'TEXT', 'MTEXT', 'DIMENSION', 'HATCH', 'VIEWPORT', 'ATTRIB', 'ATTDEF'].includes(e.tipo)) ignorado[e.tipo] = (ignorado[e.tipo] || 0) + 1;
  }
  if (tramos.length) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    tramos.forEach(s => s.pts.forEach(p => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }));
    const tol = Math.max(x1 - x0, y1 - y0) * 1e-5 + 1e-6, cerca = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) <= tol;
    const pool = tramos.map(s => s.pts.map(p => [p[0], p[1], p[2] || 0]));
    while (pool.length) {
      let cadena = pool.shift(), crece = true;
      while (crece && !cerca(cadena[0], cadena[cadena.length - 1])) {
        crece = false;
        for (let j = 0; j < pool.length; j++) {
          const s = pool[j], fin = cadena[cadena.length - 1];
          if (cerca(fin, s[0])) cadena = cadena.concat(s.slice(1));
          else if (cerca(fin, s[s.length - 1])) cadena = cadena.concat(invertir(s).slice(1));
          else if (cerca(cadena[0], s[s.length - 1])) cadena = s.concat(cadena.slice(1));
          else if (cerca(cadena[0], s[0])) cadena = invertir(s).concat(cadena.slice(1));
          else continue;
          pool.splice(j, 1); crece = true; break;
        }
      }
      if (cerca(cadena[0], cadena[cadena.length - 1]) && cadena.length > 3) { cadena.pop(); loops.push({ pts: cadena, closed: true }); }
      else ignorado['contorno abierto'] = (ignorado['contorno abierto'] || 0) + 1;
    }
  }
  return { loops, insunits, ignorado };
}

// Perfil a partir de un DXF: id estable por contenido (las líneas del presupuesto lo referencian).
export function perfilDeDXF(texto, nombre) {
  const r = leerDXF(texto);
  if (!r.loops.length) throw new Error('el DXF no tiene contornos cerrados');
  const loops = r.loops.map(l => ({ closed: true, pts: l.pts.map(p => p.map(v => Math.round(v * 1e5) / 1e5)) }));
  const s = JSON.stringify(loops);
  let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return { id: 'dxf_' + (h >>> 0).toString(36), nombre: (nombre || 'Perfil DXF').replace(/\.dxf$/i, ''), origen: 'dxf', insunits: r.insunits, loops, ignorado: r.ignorado };
}
