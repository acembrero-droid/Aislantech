// Geometría 3D (three.js) de la funda, el premarco y los accesorios impresos, y exportación STL.
// Coordenadas de la sección (u, v) y w a lo largo de la pieza. Cada pieza se coloca con map(u, v, w) → [x, y, z].
import { Shape, Path, Vector2, ExtrudeGeometry, BufferGeometry, BufferAttribute } from 'three';
import { seccionBanda, ACCESORIOS_POR_DEFECTO } from './geometria.js';

const formas = polys => polys.map(poly => {
  const sh = new Shape(poly[0].map(p => new Vector2(p[0], p[1])));
  poly.slice(1).forEach(h => sh.holes.push(new Path(h.map(p => new Vector2(p[0], p[1])))));
  return sh;
});
// Signo del determinante de la transformación (para conservar las normales hacia fuera)
function signo(map) {
  const o = map(0, 0, 0), a = map(1, 0, 0), b = map(0, 1, 0), c = map(0, 0, 1);
  const A = [a[0] - o[0], a[1] - o[1], a[2] - o[2]], B = [b[0] - o[0], b[1] - o[1], b[2] - o[2]], C = [c[0] - o[0], c[1] - o[1], c[2] - o[2]];
  return Math.sign(A[0] * (B[1] * C[2] - B[2] * C[1]) - A[1] * (B[0] * C[2] - B[2] * C[0]) + A[2] * (B[0] * C[1] - B[1] * C[0]));
}
function remapear(g, map, wDe) {
  const pos = g.attributes.position, out = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) { const p = map(...wDe(pos.getX(i), pos.getY(i), pos.getZ(i))); out[3 * i] = p[0]; out[3 * i + 1] = p[1]; out[3 * i + 2] = p[2]; }
  if (signo(map) < 0) for (let i = 0; i < out.length; i += 9) for (let k = 0; k < 3; k++) { const t = out[i + 3 + k]; out[i + 3 + k] = out[i + 6 + k]; out[i + 6 + k] = t; }
  const ng = new BufferGeometry(); ng.setAttribute('position', new BufferAttribute(out, 3)); ng.computeVertexNormals(); g.dispose();
  return ng;
}
// Barrido de la sección a lo largo de w con extremos a inglete o rectos:
// extremo inicial en w = −v (inglete) o 0; extremo final en w = L + v (inglete) o L. polys en formato [[anillo, huecos…]] sin cerrar.
export function barrer(polys, L, { ingleteIni = true, ingleteFin = true }, map) {
  const g = new ExtrudeGeometry(formas(polys), { depth: 1, bevelEnabled: false, steps: 1, curveSegments: 6 });
  return remapear(g, map, (u, v, z) => [u, v, z < 0.5 ? (ingleteIni ? -v : 0) : L + (ingleteFin ? v : 0)]);
}
// Placa plana en (a, b) con un taladro, de espesor c ∈ [0, t]
export function placa(anilloAB, taladro, t, map) {
  const sh = new Shape(anilloAB.map(p => new Vector2(p[0], p[1])));
  if (taladro && taladro.r > 0) { const h = new Path(); h.absarc(taladro.c[0], taladro.c[1], taladro.r, 0, Math.PI * 2, true); sh.holes.push(h); }
  return remapear(new ExtrudeGeometry(sh, { depth: t, bevelEnabled: false, curveSegments: 24 }), map, (a, b, c) => [a, b, c]);
}

// ---------------- Accesorios ----------------
// Escuadra: banda en L (cara de obra + cara exterior) barrida a inglete por los dos brazos de la esquina.
// mapas: { a: map del brazo 1 (sale de la esquina), b: map del brazo 2 }; los brazos arrancan en el inglete (w = −v).
export function escuadra(sec, ac, mapas) {
  const banda = [[seccionBanda(sec, ac)]];
  const L = ac.brazo;
  return [barrer(banda, L, { ingleteIni: true, ingleteFin: false }, mapas.a), barrer(banda, L, { ingleteIni: true, ingleteFin: false }, mapas.b)];
}
// Fijación lateral: tramo de banda de ancho «ancho» + pestaña plana en el plano de la cara interior (u ∈ [−s, 0]) que sale
// por encima de la cara de obra y se atornilla a la cara interior del muro (queda bajo el acabado). PROPUESTA a validar.
export function fijacion(sec, ac, map) {
  const { espesor: s, holgura: c, ancho: L, pestana: tl, taladro } = ac, V = sec.S;
  const geos = [barrer([[seccionBanda(sec, ac)]], L, { ingleteIni: false, ingleteFin: false }, map)];
  // pestaña: en (a = v, b = w), de v = V + c a V + c + s + tl; espesor en u de −s a 0
  const v0 = V + c, v1 = V + c + s + tl;
  const r = Math.min(taladro / 2, tl / 2 - 1, L / 2 - 1);
  geos.push(placa([[v0, 0], [v1, 0], [v1, L], [v0, L]], r > 0.4 ? { r, c: [v1 - tl / 2, L / 2] } : null, s, (a, b, cz) => map(-s + cz, a, b)));
  return geos;
}

// Orientaciones de impresión (cama en z = 0)
// Escuadra: cara exterior de la banda sobre la cama (o la de obra si no hay recubrimiento exterior).
export function escuadraImpresion(sec, ac = ACCESORIOS_POR_DEFECTO) {
  const Umax = sec.ext > 0 ? sec.P + ac.holgura + ac.espesor : sec.P;
  // brazo a lo largo de +x (dintel) y brazo a lo largo de −y (jamba); z = Umax − u
  return escuadra(sec, ac, { a: (u, v, w) => [w, v, Umax - u], b: (u, v, w) => [-v, -w, Umax - u] });
}
// Fijación: pestaña sobre la cama; la banda queda vertical (paredes de 2 mm, sin voladizos).
export function fijacionImpresion(sec, ac = ACCESORIOS_POR_DEFECTO) {
  return fijacion(sec, ac, (u, v, w) => [w, v, u + ac.espesor]);
}

// ---------------- Medición y STL ----------------
export function volumen(geos) { // mm³ (teorema de la divergencia)
  let V = 0;
  for (const g of geos) {
    const a = g.attributes.position.array;
    for (let i = 0; i < a.length; i += 9) V += (a[i] * (a[i + 4] * a[i + 8] - a[i + 5] * a[i + 7]) - a[i + 1] * (a[i + 3] * a[i + 8] - a[i + 5] * a[i + 6]) + a[i + 2] * (a[i + 3] * a[i + 7] - a[i + 4] * a[i + 6])) / 6;
  }
  return V;
}
export function caja3(geos) {
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity];
  for (const g of geos) { const a = g.attributes.position.array; for (let i = 0; i < a.length; i++) { mn[i % 3] = Math.min(mn[i % 3], a[i]); mx[i % 3] = Math.max(mx[i % 3], a[i]); } }
  return { min: mn, max: mx };
}
// STL binario (más pequeño y universal). Se desplaza para que la pieza apoye en z = 0 y quede en x, y ≥ 0.
export function stlBinario(geos, nombre = 'AISLANTECH') {
  const b = caja3(geos), d = [-b.min[0], -b.min[1], -b.min[2]];
  const nTri = geos.reduce((t, g) => t + g.attributes.position.count / 3, 0);
  const buf = new ArrayBuffer(84 + 50 * nTri), dv = new DataView(buf);
  for (let i = 0; i < Math.min(80, nombre.length); i++) dv.setUint8(i, nombre.charCodeAt(i) & 0x7f);
  dv.setUint32(80, nTri, true);
  let o = 84;
  for (const g of geos) {
    const a = g.attributes.position.array;
    for (let i = 0; i < a.length; i += 9) {
      const p = [0, 3, 6].map(k => [a[i + k] + d[0], a[i + k + 1] + d[1], a[i + k + 2] + d[2]]);
      const u = [p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]], v = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]];
      const nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0], l = Math.hypot(nx, ny, nz) || 1;
      dv.setFloat32(o, nx / l, true); dv.setFloat32(o + 4, ny / l, true); dv.setFloat32(o + 8, nz / l, true); o += 12;
      for (const q of p) { dv.setFloat32(o, q[0], true); dv.setFloat32(o + 4, q[1], true); dv.setFloat32(o + 8, q[2], true); o += 12; }
      dv.setUint16(o, 0, true); o += 2;
    }
  }
  return new Uint8Array(buf);
}
// Aristas abiertas (0 = sólido cerrado). Para las pruebas.
export function aristasAbiertas(geos) {
  const m = new Map(), k = (p, q) => { const a = p.map(v => v.toFixed(3)).join(','), b = q.map(v => v.toFixed(3)).join(','); return a < b ? a + '|' + b : b + '|' + a; };
  for (const g of geos) {
    const a = g.attributes.position.array;
    for (let i = 0; i < a.length; i += 9) {
      const p = [0, 3, 6].map(j => [a[i + j], a[i + j + 1], a[i + j + 2]]);
      for (let j = 0; j < 3; j++) { const kk = k(p[j], p[(j + 1) % 3]); m.set(kk, (m.get(kk) || 0) + 1); }
    }
  }
  let n = 0; for (const v of m.values()) if (v % 2) n++;
  return n;
}
