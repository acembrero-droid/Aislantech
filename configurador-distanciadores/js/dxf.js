// Lector DXF mínimo (ASCII). Convierte la geometría a polilíneas 2D en mm.
// Soporta LINE, ARC, CIRCLE, LWPOLYLINE, POLYLINE/VERTEX (con bulges), SPLINE (aprox.),
// ELLIPSE e INSERT (bloques anidados con escala y giro). Ignora cotas, textos y sombreados.

const ARC_STEP = (5 * Math.PI) / 180; // paso máximo de arcos
const CHORD = 0.004; // error de cuerda máximo (unidades del dibujo)
const stepFor = (r) => (r > CHORD ? Math.min(ARC_STEP, 2 * Math.acos(1 - CHORD / r)) : ARC_STEP);

function pairs(text) {
  const lines = text.split(/\r?\n/);
  const out = [];
  for (let i = 0; i + 1 < lines.length; i += 2) out.push([parseInt(lines[i], 10), lines[i + 1].trim()]);
  return out;
}

// Agrupa los pares en entidades: [{type, codes:[[c,v],...]}]
function entitiesOf(ps, start, endTag) {
  const list = [];
  let cur = null;
  let i = start;
  for (; i < ps.length; i++) {
    const [c, v] = ps[i];
    if (c === 0) {
      if (cur) list.push(cur);
      if (v === endTag || v === 'ENDSEC') break;
      cur = { type: v, codes: [] };
    } else if (cur) cur.codes.push([c, v]);
  }
  return { list, end: i };
}

const num = (codes, c, d = 0) => {
  const f = codes.find((x) => x[0] === c);
  return f ? parseFloat(f[1]) : d;
};
const str = (codes, c, d = '') => {
  const f = codes.find((x) => x[0] === c);
  return f ? f[1] : d;
};

export function arcPoints(cx, cy, r, a0, a1) {
  // a0→a1 en sentido antihorario (radianes)
  while (a1 <= a0) a1 += 2 * Math.PI;
  const n = Math.max(2, Math.ceil((a1 - a0) / stepFor(r)));
  const pts = [];
  for (let k = 0; k <= n; k++) {
    const a = a0 + ((a1 - a0) * k) / n;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}

function bulgeSeg(p, q, b) {
  if (!b || Math.abs(b) < 1e-9) return [p, q];
  const th = 4 * Math.atan(b);
  const dx = q[0] - p[0], dy = q[1] - p[1];
  const ch = Math.hypot(dx, dy);
  if (ch < 1e-12) return [p, q];
  const r = ch / (2 * Math.sin(th / 2));
  const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
  const h = r * Math.cos(th / 2); // distancia del centro a la cuerda (con signo)
  const nx = -dy / ch, ny = dx / ch;
  const cx = mx + nx * h, cy = my + ny * h;
  const a0 = Math.atan2(p[1] - cy, p[0] - cx);
  const rr = Math.hypot(p[0] - cx, p[1] - cy);
  const n = Math.max(2, Math.ceil(Math.abs(th) / stepFor(rr)));
  const pts = [];
  for (let k = 0; k <= n; k++) {
    const a = a0 + (th * k) / n;
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  pts[0] = p; pts[n] = q;
  return pts;
}

function polyFromVerts(verts, closed) {
  // verts: [{x,y,b}]
  const out = [];
  const n = verts.length;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const a = verts[i], b = verts[(i + 1) % n];
    const s = bulgeSeg([a.x, a.y], [b.x, b.y], a.b);
    if (out.length) s.shift();
    out.push(...s);
  }
  return out;
}

function bspline(ctrl, deg, knots) {
  // Evaluación De Boor muestreada
  const n = ctrl.length;
  if (!knots || knots.length !== n + deg + 1) return ctrl;
  const t0 = knots[deg], t1 = knots[n];
  const N = Math.max(16, n * 8);
  const pts = [];
  for (let s = 0; s <= N; s++) {
    let t = t0 + ((t1 - t0) * s) / N;
    if (s === N) t -= 1e-9;
    let k = deg;
    while (k < n - 1 && t >= knots[k + 1]) k++;
    const d = [];
    for (let j = 0; j <= deg; j++) d.push([...ctrl[j + k - deg]]);
    for (let r = 1; r <= deg; r++)
      for (let j = deg; j >= r; j--) {
        const i = j + k - deg;
        const den = knots[i + deg - r + 1] - knots[i];
        const al = den ? (t - knots[i]) / den : 0;
        d[j] = [(1 - al) * d[j - 1][0] + al * d[j][0], (1 - al) * d[j - 1][1] + al * d[j][1]];
      }
    pts.push(d[deg]);
  }
  return pts;
}

// Convierte una entidad en lista de polilíneas en coordenadas locales
function entityToPolys(e, polyCtx) {
  const c = e.codes;
  switch (e.type) {
    case 'LINE':
      return [[[num(c, 10), num(c, 20)], [num(c, 11), num(c, 21)]]];
    case 'ARC': {
      const r = num(c, 40), a0 = (num(c, 50) * Math.PI) / 180, a1 = (num(c, 51) * Math.PI) / 180;
      return [arcPoints(num(c, 10), num(c, 20), r, a0, a1)];
    }
    case 'CIRCLE': {
      const p = arcPoints(num(c, 10), num(c, 20), num(c, 40), 0, 2 * Math.PI);
      p[p.length - 1] = p[0];
      return [p];
    }
    case 'ELLIPSE': {
      const cx = num(c, 10), cy = num(c, 20), mx = num(c, 11), my = num(c, 21), ratio = num(c, 40, 1);
      let a0 = num(c, 41, 0), a1 = num(c, 42, 2 * Math.PI);
      while (a1 <= a0) a1 += 2 * Math.PI;
      const n = Math.max(8, Math.ceil((a1 - a0) / ARC_STEP));
      const pts = [];
      for (let k = 0; k <= n; k++) {
        const a = a0 + ((a1 - a0) * k) / n;
        const u = Math.cos(a), v = Math.sin(a) * ratio;
        pts.push([cx + mx * u - my * v, cy + my * u + mx * v]);
      }
      return [pts];
    }
    case 'LWPOLYLINE': {
      const verts = [];
      for (const [k, v] of c) {
        if (k === 10) verts.push({ x: parseFloat(v), y: 0, b: 0 });
        else if (k === 20 && verts.length) verts[verts.length - 1].y = parseFloat(v);
        else if (k === 42 && verts.length) verts[verts.length - 1].b = parseFloat(v);
      }
      const closed = (num(c, 70) & 1) === 1;
      return verts.length > 1 ? [polyFromVerts(verts, closed)] : [];
    }
    case 'SPLINE': {
      const deg = num(c, 71, 3);
      const knots = [], ctrl = [], fit = [];
      let mode = null;
      for (const [k, v] of c) {
        if (k === 40) knots.push(parseFloat(v));
        else if (k === 10) { ctrl.push([parseFloat(v), 0]); mode = 'c'; }
        else if (k === 20 && mode === 'c') ctrl[ctrl.length - 1][1] = parseFloat(v);
        else if (k === 11) { fit.push([parseFloat(v), 0]); mode = 'f'; }
        else if (k === 21 && mode === 'f') fit[fit.length - 1][1] = parseFloat(v);
      }
      if (ctrl.length >= deg + 1) return [bspline(ctrl, deg, knots)];
      return fit.length > 1 ? [fit] : [];
    }
    default:
      return [];
  }
}

const SKIP = new Set(['TEXT', 'MTEXT', 'DIMENSION', 'HATCH', 'SOLID', 'POINT', 'ATTRIB', 'ATTDEF', 'LEADER', 'MLEADER', 'VIEWPORT', 'IMAGE', 'WIPEOUT', '3DFACE', 'TOLERANCE', 'RAY', 'XLINE']);

// Agrupa POLYLINE + VERTEX... + SEQEND en una sola entidad
function mergeOldPolylines(list) {
  const out = [];
  for (let i = 0; i < list.length; i++) {
    const e = list[i];
    if (e.type === 'POLYLINE') {
      const verts = [];
      let j = i + 1;
      for (; j < list.length && list[j].type === 'VERTEX'; j++) {
        const vc = list[j].codes;
        if (num(vc, 70) & 16) continue; // vértices de control de spline
        verts.push({ x: num(vc, 10), y: num(vc, 20), b: num(vc, 42) });
      }
      if (j < list.length && list[j].type === 'SEQEND') j++;
      out.push({ type: 'POLYLINE*', codes: e.codes, verts });
      i = j - 1;
    } else out.push(e);
  }
  return out;
}

export function parseDXF(text) {
  const ps = pairs(text);
  const header = {};
  const blocks = {};
  let entities = [];
  for (let i = 0; i < ps.length; i++) {
    const [c, v] = ps[i];
    if (c === 0 && v === 'SECTION' && ps[i + 1] && ps[i + 1][0] === 2) {
      const name = ps[i + 1][1];
      if (name === 'HEADER') {
        for (let j = i + 2; j < ps.length; j++) {
          if (ps[j][0] === 0 && ps[j][1] === 'ENDSEC') { i = j; break; }
          if (ps[j][0] === 9 && ps[j][1] === '$INSUNITS') header.insunits = parseInt(ps[j + 1][1], 10);
        }
      } else if (name === 'BLOCKS') {
        let j = i + 2;
        while (j < ps.length && !(ps[j][0] === 0 && ps[j][1] === 'ENDSEC')) {
          if (ps[j][0] === 0 && ps[j][1] === 'BLOCK') {
            let k = j + 1;
            const bc = [];
            for (; k < ps.length && ps[k][0] !== 0; k++) bc.push(ps[k]);
            const { list, end } = entitiesOf(ps, k, 'ENDBLK');
            blocks[str(bc, 2)] = { base: [num(bc, 10), num(bc, 20)], ents: mergeOldPolylines(list) };
            j = end + 1;
          } else j++;
        }
        i = j;
      } else if (name === 'ENTITIES') {
        const { list, end } = entitiesOf(ps, i + 2, 'ENDSEC');
        entities = mergeOldPolylines(list);
        i = end;
      }
    }
  }

  const out = []; // {layer, type, pts}
  const stats = { ignorados: 0 };
  function walk(ents, xf, depth, parentLayer) {
    for (const e of ents) {
      if (SKIP.has(e.type)) { stats.ignorados++; continue; }
      let layer = str(e.codes, 8, '0');
      if (layer === '0' && parentLayer) layer = parentLayer;
      if (e.type === 'INSERT') {
        const b = blocks[str(e.codes, 2)];
        if (!b || depth > 8) continue;
        const ix = num(e.codes, 10), iy = num(e.codes, 20);
        const sx = num(e.codes, 41, 1), sy = num(e.codes, 42, 1);
        const rot = (num(e.codes, 50) * Math.PI) / 180;
        const cs = Math.cos(rot), sn = Math.sin(rot);
        const [bx, by] = b.base;
        const local = (p) => {
          const x = (p[0] - bx) * sx, y = (p[1] - by) * sy;
          return [ix + x * cs - y * sn, iy + x * sn + y * cs];
        };
        walk(b.ents, (p) => xf(local(p)), depth + 1, layer);
        continue;
      }
      let polys;
      if (e.type === 'POLYLINE*') {
        const flags = num(e.codes, 70);
        if (flags & (16 | 64)) continue; // mallas
        polys = e.verts.length > 1 ? [polyFromVerts(e.verts, (flags & 1) === 1)] : [];
      } else polys = entityToPolys(e);
      for (const p of polys) out.push({ layer, type: e.type.replace('*', ''), pts: p.map(xf) });
    }
  }
  walk(entities, (p) => p, 0, null);
  return { header, items: out, stats, layers: [...new Set(out.map((o) => o.layer))] };
}
