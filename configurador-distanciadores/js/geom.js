// Reconstrucción de la sección de perfil a partir de las polilíneas del DXF.
// 1) Filtra capas superfluas (vidrio, juntas, cotas, auxiliares, accesorios…)
// 2) Construye un grafo plano, elimina tramos abiertos y traza las caras.
// 3) Decide qué caras son material (par/impar) y les asigna sus huecos.
// 4) Agrupa las caras de material en cuerpos que se tocan (perfil + poliamidas)
//    y propone el marco.

export const LAYER_DROP = /(junt|goma|gasket|seal|burlete|vidrio|vidre|glass|glaz|cota|dim|aux|acces|herraj|silicon|sellad|text|texto|hatch|rayad|eje|axis|center|centro|defpoints|tornill|screw|interc|espaciad|cristal)/i;

export const area = (P) => {
  let s = 0;
  for (let i = 0, n = P.length; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n];
    s += a[0] * b[1] - b[0] * a[1];
  }
  return s / 2;
};

export function inPoly(pt, P) {
  let c = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const a = P[i], b = P[j];
    if (a[1] > pt[1] !== b[1] > pt[1] && pt[0] < ((b[0] - a[0]) * (pt[1] - a[1])) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}

export const bbox = (P) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of P) { if (x < x0) x0 = x; if (y < y0) y0 = y; if (x > x1) x1 = x; if (y > y1) y1 = y; }
  return [x0, y0, x1, y1];
};

// Punto interior robusto de un polígono (barrido horizontal en el centro de una franja)
function interiorPoint(P, holes = []) {
  const [, y0, , y1] = bbox(P);
  for (const f of [0.5, 0.37, 0.63, 0.25, 0.75, 0.13, 0.87, 0.06, 0.94, 0.45, 0.55]) {
    const y = y0 + (y1 - y0) * f;
    const xs = [];
    for (const R of [P, ...holes])
      for (let i = 0; i < R.length; i++) {
        const a = R[i], b = R[(i + 1) % R.length];
        if (a[1] > y !== b[1] > y) xs.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
      }
    xs.sort((p, q) => p - q);
    let best = null, w = 0;
    for (let i = 0; i + 1 < xs.length; i += 2) if (xs[i + 1] - xs[i] > w) { w = xs[i + 1] - xs[i]; best = [(xs[i] + xs[i + 1]) / 2, y]; }
    if (best && w > 1e-6) return best;
  }
  return P[0];
}

function layerFaces(items, scale, tol, diag) {
  const grid = new Map();
  const nodes = [];
  const key = (x, y) => `${Math.round(x / tol)},${Math.round(y / tol)}`;
  function node(p) {
    const x = p[0], y = p[1];
    const gx = Math.round(x / tol), gy = Math.round(y / tol);
    for (let dx = -1; dx <= 1; dx++)
      for (let dy = -1; dy <= 1; dy++) {
        const id = grid.get(`${gx + dx},${gy + dy}`);
        if (id !== undefined && Math.hypot(nodes[id].x - x, nodes[id].y - y) <= tol * 1.5) return id;
      }
    const id = nodes.length;
    nodes.push({ x, y, out: [] });
    grid.set(key(x, y), id);
    return id;
  }

  // ---- aristas brutas (cada tramo recto, o cada curva entera)
  const raw = [];
  for (const u of items) {
    const pts = u.pts.map((p) => [p[0] * scale, p[1] * scale]);
    const isCurve = u.type === 'ARC' || u.type === 'CIRCLE' || u.type === 'ELLIPSE' || u.type === 'SPLINE';
    if (isCurve) {
      const closed = pts.length > 2 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) <= tol * 1.5;
      if (closed) {
        const m = Math.floor(pts.length / 2);
        raw.push({ P: pts.slice(0, m + 1), layer: u.layer }, { P: pts.slice(m), layer: u.layer });
      } else raw.push({ P: pts, layer: u.layer });
    } else for (let i = 0; i + 1 < pts.length; i++) raw.push({ P: [pts[i], pts[i + 1]], layer: u.layer });
  }
  for (const r of raw) { r.a = node(r.P[0]); r.b = node(r.P.at(-1)); }

  // ---- uniones en T: partir aristas por los nodos que caen sobre ellas
  const stol = Math.max(tol * 3, 0.02);
  const ncell = Math.max(stol * 20, diag / 200);
  const ngrid = new Map();
  nodes.forEach((n, i) => {
    const k = `${Math.floor(n.x / ncell)},${Math.floor(n.y / ncell)}`;
    if (!ngrid.has(k)) ngrid.set(k, []);
    ngrid.get(k).push(i);
  });
  const pieces = [];
  for (const r of raw) {
    const hits = []; // {s (índice segmento), t, id}
    for (let s = 0; s + 1 < r.P.length; s++) {
      const p = r.P[s], q = r.P[s + 1];
      const gx0 = Math.floor((Math.min(p[0], q[0]) - stol) / ncell), gx1 = Math.floor((Math.max(p[0], q[0]) + stol) / ncell);
      const gy0 = Math.floor((Math.min(p[1], q[1]) - stol) / ncell), gy1 = Math.floor((Math.max(p[1], q[1]) + stol) / ncell);
      const dx = q[0] - p[0], dy = q[1] - p[1], L2 = dx * dx + dy * dy;
      if (L2 < 1e-12) continue;
      for (let gx = gx0; gx <= gx1; gx++)
        for (let gy = gy0; gy <= gy1; gy++)
          for (const id of ngrid.get(`${gx},${gy}`) || []) {
            if (id === r.a || id === r.b) continue;
            const n = nodes[id];
            const t = ((n.x - p[0]) * dx + (n.y - p[1]) * dy) / L2;
            if (t <= 1e-6 || t >= 1 - 1e-6) continue;
            const d = Math.hypot(p[0] + t * dx - n.x, p[1] + t * dy - n.y);
            if (d <= stol) hits.push({ s, t, id });
          }
    }
    if (!hits.length) { pieces.push(r); continue; }
    hits.sort((u, v) => u.s - v.s || u.t - v.t);
    let cur = [r.P[0]], from = r.a, si = 0;
    for (const h of hits) {
      while (si < h.s) cur.push(r.P[++si]);
      const n = nodes[h.id];
      cur.push([n.x, n.y]);
      if (h.id !== from) pieces.push({ P: cur, a: from, b: h.id, layer: r.layer });
      cur = [[n.x, n.y]]; from = h.id;
    }
    while (si < r.P.length - 1) cur.push(r.P[++si]);
    if (from !== r.b) pieces.push({ P: cur, a: from, b: r.b, layer: r.layer });
  }

  // ---- aristas únicas (se fusionan duplicados y solapes; se guardan sus capas)
  const edges = [];
  const seen = new Map();
  for (const pc of pieces) {
    const { a, b } = pc;
    if (a === b) continue;
    const mid = pc.P[Math.floor(pc.P.length / 2)];
    const mm = pc.P.length === 2 ? [(pc.P[0][0] + pc.P[1][0]) / 2, (pc.P[0][1] + pc.P[1][1]) / 2] : mid;
    const sig = [Math.min(a, b), Math.max(a, b), Math.round(mm[0] / (stol * 5)), Math.round(mm[1] / (stol * 5))].join(':');
    if (seen.has(sig)) { seen.get(sig).layers.add(pc.layer); continue; }
    const P = pc.P.map((p) => [p[0], p[1]]);
    P[0] = [nodes[a].x, nodes[a].y];
    P[P.length - 1] = [nodes[b].x, nodes[b].y];
    const e = { a, b, P, alive: true, layers: new Set([pc.layer]) };
    seen.set(sig, e);
    edges.push(e);
  }

  // ---- quitar ramas abiertas (nodos de grado 1, iterativo)
  const deg = new Array(nodes.length).fill(0);
  edges.forEach((e) => { deg[e.a]++; deg[e.b]++; });
  let changed = true;
  while (changed) {
    changed = false;
    for (const e of edges)
      if (e.alive && (deg[e.a] < 2 || deg[e.b] < 2)) { e.alive = false; deg[e.a]--; deg[e.b]--; changed = true; }
  }
  const live = edges.filter((e) => e.alive);

  // ---- semiaristas
  const half = [];
  live.forEach((e, i) => {
    const f = { from: e.a, to: e.b, P: e.P, edge: i };
    const r = { from: e.b, to: e.a, P: [...e.P].reverse(), edge: i };
    f.twin = r; r.twin = f;
    for (const h of [f, r]) {
      // Dirección medida a cierta distancia del nodo: evita errores cuando una línea
      // toca un arco de forma tangente (muy habitual en las uñas de poliamida).
      h.ang = dirAt(h.P, Math.max(stol * 10, 0.15));
      nodes[h.from].out.push(h);
      half.push(h);
    }
  });
  nodes.forEach((n) => n.out.sort((p, q) => p.ang - q.ang));

  // siguiente semiarista: en el nodo destino, la primera en sentido horario desde la gemela
  function next(h) {
    const out = nodes[h.to].out;
    const i = out.indexOf(h.twin);
    return out[(i - 1 + out.length) % out.length];
  }
  const cycles = [];
  const used = new Set();
  for (const h of half) {
    if (used.has(h)) continue;
    const poly = [];
    let c = h, guard = 0;
    const cyc = [];
    while (!used.has(c) && guard++ < 200000) {
      used.add(c);
      cyc.push(c);
      for (let k = 0; k < c.P.length - 1; k++) poly.push(c.P[k]);
      c = next(c);
    }
    if (c !== h || poly.length < 3) continue;
    cycles.push({ P: poly, A: area(poly), edges: cyc.map((x) => x.edge) });
  }

  // Ciclos CCW (área > 0) = caras acotadas; CW = contorno exterior de cada componente
  const faces = cycles.filter((c) => c.A > 1e-6);
  const outers = cycles.filter((c) => c.A < -1e-6);
  faces.sort((p, q) => p.A - q.A);

  // Material por paridad: un punto es material si un rayo corta un nº impar de aristas
  // Paridad con los tramos ORIGINALES (sin fusionar duplicados): si dos piezas que se
  // tocan dibujan cada una su contorno completo, ambas quedan como material.
  const segs = [];
  for (const r of raw) for (let k = 0; k + 1 < r.P.length; k++) segs.push([r.P[k], r.P[k + 1], null]);
  // La paridad se calcula solo con las líneas de la capa de la cara: así dos piezas
  // adyacentes en capas distintas (aluminio + poliamida) son ambas material.
  function parity(pt, layer) {
    let c = 0;
    for (const [a, b, L] of segs)
      if (layer && !L.has(layer)) continue;
      else if (a[1] > pt[1] !== b[1] > pt[1] && pt[0] < ((b[0] - a[0]) * (pt[1] - a[1])) / (b[1] - a[1]) + a[0]) c++;
    return c % 2 === 1;
  }

  // Huecos: contornos CW de otros componentes contenidos directamente en la cara
  for (const f of faces) f.holes = [];
  for (const o of outers) {
    const p = o.P[0];
    const ownEdges = new Set(o.edges);
    // la cara más pequeña que lo contiene y que no es de su propio componente
    let host = null;
    for (const f of faces) {
      if (-o.A >= f.A) continue;
      if (f.edges.some((e) => ownEdges.has(e))) continue;
      if (inPoly(p, f.P)) { host = f; break; }
    }
    if (host) host.holes.push(o.P);
  }
  for (const f of faces) {
    f.ip = interiorPoint(f.P, f.holes);
    f.material = parity(f.ip, null);
    f.netA = f.A + f.holes.reduce((s, h) => s + area(h), 0);
  }
  if (globalThis.__dbg) globalThis.__dbg.push({ nodes, live, edges, raw, cycles, half });
  return { faces, edges: live.length, openRemoved: edges.length - live.length };
}

export function buildSection(parsed, opts = {}) {
  const scale = opts.scale || 1;
  const dropRe = opts.dropRe === undefined ? LAYER_DROP : opts.dropRe;
  const usable = parsed.items.filter((it) => !(dropRe && dropRe.test(it.layer)));
  const removedLayers = [...new Set(parsed.items.filter((it) => dropRe && dropRe.test(it.layer)).map((i) => i.layer))];

  // ---- nodos con tolerancia
  const all = usable.flatMap((u) => u.pts);
  if (!all.length) return { bodies: [], faces: [], removedLayers, warn: 'El DXF no contiene geometría utilizable.' };
  const [bx0, by0, bx1, by1] = bbox(all);
  const diag = Math.hypot(bx1 - bx0, by1 - by0) * scale;
  const tol = Math.max(1e-4, diag * 2e-5); // ~0,002 mm en un perfil de 100 mm
  const faces = [];
  const st = { edges: 0, openRemoved: 0 };
  {
    const r = layerFaces(usable, scale, tol, diag);
    faces.push(...r.faces);
    st.edges += r.edges; st.openRemoved += r.openRemoved;
  }
  faces.sort((p, q) => p.A - q.A);
  const key = (x, y) => `${Math.round(x / tol)},${Math.round(y / tol)}`;
  const mat = faces.filter((f) => f.material);

  // ---- cuerpos: caras de material que comparten nodos o están a menos de 'gap'
  const gap = opts.gap ?? 0.05;
  const parent = mat.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const nodeSets = mat.map((f) => new Set(f.P.map((p) => key(p[0], p[1]))));
  const bbs = mat.map((f) => bbox(f.P));
  for (let i = 0; i < mat.length; i++)
    for (let j = i + 1; j < mat.length; j++) {
      const A = bbs[i], B = bbs[j];
      if (A[0] > B[2] + gap || B[0] > A[2] + gap || A[1] > B[3] + gap || B[1] > A[3] + gap) continue;
      let touch = false;
      for (const k of nodeSets[i]) if (nodeSets[j].has(k)) { touch = true; break; }
      if (!touch && gap > 0) touch = polyDist(mat[i].P, mat[j].P, gap) <= gap;
      if (touch) parent[find(i)] = find(j);
    }
  const groups = new Map();
  mat.forEach((f, i) => {
    const r = find(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(f);
  });
  const bodies = [...groups.values()].map((fs, i) => {
    const bb = bbox(fs.flatMap((f) => f.P));
    return { id: i, faces: fs, area: fs.reduce((s, f) => s + f.netA, 0), bb };
  });
  bodies.sort((p, q) => q.area - p.area);
  bodies.forEach((b, i) => (b.id = i));

  // ---- propuesta de marco: entre los cuerpos grandes, la hoja es la que sujeta el
  // vidrio (la más cercana a él); el marco es el resto. Sin capa de vidrio: el mayor.
  let glassPts = null;
  if (dropRe) {
    const g = parsed.items.filter((it) => /vidrio|glass|glaz|cristal|vidre/i.test(it.layer)).flatMap((i) => i.pts);
    if (g.length) glassPts = g.map((p) => [p[0] * scale, p[1] * scale]);
  }
  const big = bodies.filter((b) => b.area > (bodies[0]?.area || 0) * 0.25);
  let frameSet = new Set(bodies.slice(0, 1));
  if (glassPts && big.length > 1) {
    const gd = (b) => {
      let m = Infinity;
      for (const f of b.faces) for (const p of f.P) for (const q of glassPts) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < m) m = d; }
      return m;
    };
    const sash = big.reduce((p, q) => (gd(q) < gd(p) ? q : p));
    frameSet = new Set(big.filter((b) => b !== sash));
  }
  bodies.forEach((b) => { b.selected = frameSet.has(b); b.faces.forEach((f) => (f.on = b.selected)); });
  // caras vacías (poliamidas abiertas, etc.) también se pueden activar a mano
  faces.forEach((f) => { if (f.on === undefined) f.on = false; });

  return {
    bodies,
    faces,
    removedLayers,
    stats: { ...st, faces: faces.length, material: mat.length },
    bounds: [bx0 * scale, by0 * scale, bx1 * scale, by1 * scale],
  };
}

function dirAt(P, d) {
  const p0 = P[0];
  let acc = 0;
  for (let i = 1; i < P.length; i++) {
    acc += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    if (acc >= d || i === P.length - 1) {
      const q = P[i];
      return Math.atan2(q[1] - p0[1], q[0] - p0[0]);
    }
  }
  return Math.atan2(P[1][1] - p0[1], P[1][0] - p0[0]);
}

function polyDist(P, Q, lim) {
  let best = Infinity;
  for (const p of P) {
    for (let i = 0; i < Q.length; i++) {
      const d = segDist(p, Q[i], Q[(i + 1) % Q.length]);
      if (d < best) { best = d; if (best <= lim) return best; }
    }
  }
  return best;
}
function segDist(p, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const L = dx * dx + dy * dy;
  let t = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy);
}

// Caras activas (marco): lista de anillos (exteriores + huecos) para pruebas de paridad
export function materialRings(faces) {
  const rings = [];
  for (const f of bodies) if (f.on) rings.push(f.P, ...f.holes);
  return rings;
}
