// Geometría 3D (three.js) de la funda, el premarco y los accesorios impresos, y exportación STL.
// Coordenadas de la sección (u, v) y w a lo largo de la pieza. Cada pieza se coloca con map(u, v, w) → [x, y, z].
import { Shape, Path, Vector2, ExtrudeGeometry, BufferGeometry, BufferAttribute } from 'three';
import { ACCESORIOS_POR_DEFECTO } from './geometria.js';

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
function remapear(g, map, wDe, extra = 1) {
  const pos = g.attributes.position, out = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) { const p = map(...wDe(pos.getX(i), pos.getY(i), pos.getZ(i))); out[3 * i] = p[0]; out[3 * i + 1] = p[1]; out[3 * i + 2] = p[2]; }
  if (signo(map) * extra < 0) for (let i = 0; i < out.length; i += 9) for (let k = 0; k < 3; k++) { const t = out[i + 3 + k]; out[i + 3 + k] = out[i + 6 + k]; out[i + 6 + k] = t; }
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
// Avellanado de la llave: radio en la cara (rA) y profundidad del cono a 90° hasta el taladro (hA)
export function avellanado(ac) {
  const rt = ac.taladro / 2, rA = Math.max(rt + 0.2, Math.min((ac.avellanadoDiam || 8.8) / 2, ac.llaveAncho / 2 - 0.6));
  return { rA, hA: Math.min(rA - rt, ac.llave - 1) };
}
// Coordenadas locales de una llave: a = a través de la ranura (centrada), b = a lo largo de la pieza, c = profundidad
// desde la cara de la funda hacia el acero. local → sección (u, v): según la cara de la ranura.
function aSeccion(sec, a, c) {
  const rz = sec.ranura;
  return rz.cara === 'exterior' ? [sec.P - c, rz.centro + a] : [rz.centro + a, sec.S - c];
}
// Llave de largo L con taladros en las posiciones bs. No llega al acero: el tornillo la aprieta contra el EPS.
// cola: sección en cola de milano (boca llaveAncho en la cara, colaFondo en el fondo); si no, rectangular de anchura
// llaveAncho (brazo liso de la escuadra, que entra de frente en la ranura). mitre: inglete en b = 0 (w = −v).
function llave(sec, ac, L, bs, mitre, map, cola = true) {
  // signo de la transformación local (a, b, c) → (u, v, w): −1 en la cara exterior, +1 en la de obra
  const sl = sec.ranura.cara === 'exterior' ? -1 : 1;
  const w2 = ac.llaveAncho / 2, t = ac.llave, rt = ac.taladro / 2;
  const f2 = cola ? Math.max(ac.colaFondo || ac.llaveAncho, ac.llaveAncho) / 2 : w2;
  // avellanado a 90° para la cabeza del tornillo (queda enrasada): Ø en la cara = avellanadoDiam, baja hasta el taladro
  const { rA, hA } = avellanado(ac);
  const sh = new Shape([new Vector2(-w2, 0), new Vector2(w2, 0), new Vector2(w2, L), new Vector2(-w2, L)]);
  for (const b of bs) { const h = new Path(); h.absarc(0, b, rA, 0, Math.PI * 2, true); sh.holes.push(h); }
  // la cola de milano se obtiene ensanchando los vértices del borde (|a| = w2) con la profundidad c: de w2 a f2
  const ancho = (a, c) => (Math.abs(Math.abs(a) - w2) < 1e-6 ? Math.sign(a) * (w2 + (f2 - w2) * c / t) : a);
  // extrusión en dos tramos: z 0 → 0,5 es el cono del avellanado (c de 0 a hA) y z 0,5 → 1 el taladro (c de hA a t)
  const enTaladro = (a, b) => bs.find(bb => Math.abs(Math.hypot(a, b - bb) - rA) < 1e-3);
  const geos = [remapear(new ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false, steps: 2, curveSegments: 20 }), map, (a, b, z) => {
    const c = z < 0.25 ? 0 : z < 0.75 ? hA : t;
    const bb = z > 0.25 ? enTaladro(a, b) : undefined;
    if (bb !== undefined) { const s = rt / rA; a *= s; b = bb + (b - bb) * s; }
    const [u, v] = aSeccion(sec, ancho(a, c), c);
    return [u, v, mitre && b < 1e-6 ? -v : b];
  }, sl)];
  return geos;
}
// Escuadra: dos brazos a inglete que se encuentran en la esquina; dos tornillos por brazo (4 por escuadra):
// uno a 15 mm del inicio del brazo (cerca de la esquina) y otro a 10 mm del extremo.
// mapas: { a: brazo que sale de la esquina, b: el otro (invertido) }.
// En un cerco cerrado la cuarta esquina no se puede cerrar deslizando dos colas de milano. Por eso el brazo «a» es de cola de
// milano (entra deslizando por el extremo a inglete de su pieza antes de colocarla) y el brazo «b» es liso, de la anchura
// de la boca: la pieza siguiente se coloca de frente sobre él. La retención a tracción la dan las fijaciones en cola de
// milano de cada pieza; la escuadra alinea la esquina y la ata al acero.
export function escuadra(sec, ac, mapas) {
  const L = ac.brazo, bs = [Math.min(15, L / 3), L - 10];
  return [...llave(sec, ac, L, bs, true, mapas.a, true), ...llave(sec, ac, L, bs, true, mapas.b, false)];
}
// Fijación: llave recta de largo «ancho» con dos tornillos, a un cuarto del largo de cada extremo.
export function fijacion(sec, ac, map) { return llave(sec, ac, ac.ancho, [ac.ancho / 4, ac.ancho * 3 / 4], false, map); }

// Orientaciones de impresión (cama en z = 0).
// · Ranura exterior: la escuadra es una L plana; se imprime con la cara vista sobre la cama.
// · Ranura en obra: la escuadra es un ángulo que dobla la arista de obra; se imprime de canto (la L en el plano de la cama,
//   10 mm de alto), así las capas siguen los dos brazos y la esquina no trabaja entre capas.
const ESQ = { a: (u, v, w) => [w, v, u], b: (u, v, w) => [-v, -w, u] };   // dintel a lo largo de +x, jamba a lo largo de −y
export function escuadraImpresion(sec, ac = sec.ac || ACCESORIOS_POR_DEFECTO) {
  const z0 = sec.ranura.centro - Math.max(ac.colaFondo || ac.llaveAncho, ac.llaveAncho) / 2;
  const T = sec.ranura.cara === 'exterior' ? ([x, y, z]) => [x, y, sec.P - z] : ([x, y, z]) => [x, y, z - z0];
  return escuadra(sec, ac, { a: (u, v, w) => T(ESQ.a(u, v, w)), b: (u, v, w) => T(ESQ.b(u, v, w)) });
}
const cama = sec => (sec.ranura.cara === 'exterior' ? ([x, y, z]) => [x, y, sec.P - z] : ([x, y, z]) => [x, z, sec.S - y]);
export function fijacionImpresion(sec, ac = sec.ac || ACCESORIOS_POR_DEFECTO) {
  const T = cama(sec);
  return fijacion(sec, ac, (u, v, w) => T([w, v, u]));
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
