// Piezas para imprimir (STL binario, mm): casquillo con placa y husillo, con la rosca real.
//
// Rosca medida en el STEP de Onshape (Part Studio 2): a derechas, 2 entradas, paso 2 mm entre crestas
// y 4 mm de avance por vuelta, flancos de 60°.
//   husillo (macho):    Ø husD (cresta, plana de P/6) a Ø husD − 2,36 (fondo)
//   casquillo (hembra): Ø husD − 1,10 (cresta, plana) a Ø husD + 1,14 (fondo, estrecho)
// Juego que resulta: ~0,55 mm radial y ~0,2 mm por flanco, como el modelo de Onshape.
//
// Casquillo: placa apoyada en la cama (cara de la obra abajo, con los avellanados de los autorroscantes)
// y tubo hacia arriba; rosca de arriba abajo. Husillo: extremo de la obra en la cama y hexágono de la llave arriba.
import * as THREE from 'three';
import { spacerParts, PASO, AVANCE, FONDO_HEMBRA, TORN_PLACA, cabenAgujerosPlaca } from './spacer.js?v=20261226c';

let N = 72; // divisiones por vuelta (múltiplo de 6: las esquinas del hexágono caen en la malla)
let DZ = 0.1; // paso axial de la malla en las zonas roscadas
// Malla más ligera para la vista 3D (misma forma, menos puntos); el STL del pedido usa la fina
export function enVista(fn) {
  const antes = [N, DZ];
  [N, DZ] = [48, 0.2];
  try { return fn(); } finally { [N, DZ] = antes; }
}
const H_MACHO = 1.18, F_HEMBRA_CRESTA = 0.55, F_HEMBRA_FONDO = FONDO_HEMBRA;
const PEND = H_MACHO / (PASO / 3); // pendiente radial de los flancos (mm por mm axial)

// Distancia axial (con signo) a la cresta más cercana de la hélice, para el ángulo th
const fase = (z, th) => {
  const v = z - (AVANCE * th) / (2 * Math.PI) + PASO / 2;
  return ((v % PASO) + PASO) % PASO - PASO / 2;
};
const rMacho = (R, z, th) => Math.min(R, Math.max(R - H_MACHO, R - (Math.abs(fase(z, th)) - PASO / 12) * PEND));
const rHembra = (R, z, th) => {
  const rc = R - F_HEMBRA_CRESTA, rr = R + F_HEMBRA_FONDO;
  return Math.max(rc, Math.min(rr, rr - (Math.abs(fase(z, th)) - 0.04) * PEND));
};
const rango = (a, b, paso) => {
  const n = Math.max(1, Math.ceil((b - a) / paso));
  return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
};

// Sólido entre dos superficies r(θ, z): exterior e interior, con tapas planas abajo y arriba.
// Las filas son [z, r(θ)]; el interior puede repetir z para hacer escalones.
function tubo(ext, int) {
  const th = Array.from({ length: N }, (_, j) => (j * 2 * Math.PI) / N);
  const anillo = ([z, r]) => th.map((t) => [r(t) * Math.cos(t), r(t) * Math.sin(t), z]);
  const E = ext.map(anillo), I = int.map(anillo);
  const out = [];
  const tri = (a, b, c) => out.push(...a, ...b, ...c);
  const quad = (a, b, c, d) => { tri(a, b, c); tri(a, c, d); };
  for (let i = 0; i + 1 < E.length; i++) for (let j = 0; j < N; j++) { const k = (j + 1) % N; quad(E[i][j], E[i][k], E[i + 1][k], E[i + 1][j]); }
  for (let i = 0; i + 1 < I.length; i++) for (let j = 0; j < N; j++) { const k = (j + 1) % N; quad(I[i][j], I[i + 1][j], I[i + 1][k], I[i][k]); }
  const e0 = E[0], i0 = I[0], e1 = E[E.length - 1], i1 = I[I.length - 1];
  for (let j = 0; j < N; j++) {
    const k = (j + 1) % N;
    quad(i0[j], i0[k], e0[k], e0[j]); // abajo
    quad(i1[j], e1[j], e1[k], i1[k]); // arriba
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
  g.computeVertexNormals();
  return g;
}

export function husilloGeo(p) {
  const k = spacerParts(p);
  const H = p.husL, R = k.screw.r, rb = k.bore;
  const af = k.hex.af, hexF = Math.min(k.hex.fondo, H - 3);
  const rc = Math.min(k.csink, af / 2 - 0.05);
  const cham = (z) => R - H_MACHO + 0.2 + Math.min(z, H - z); // chaflán de 45° en las dos puntas
  const ext = rango(0, H, DZ).map((z) => [z, (t) => Math.min(rMacho(R, z, t), cham(z))]);
  const hex = (t) => af / 2 / Math.cos((((t % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3)) - Math.PI / 6);
  const zh = H - hexF, zc = Math.max(0.6, zh - (rc - rb));
  const int = [[0, () => rb], [zc, () => rb], [zh, () => rc], [zh, hex], [H, hex]];
  return tubo(ext, int);
}

// Casquillo en una sola malla cerrada (sin booleanas, que dejan aristas abiertas): rosca interior de
// arriba abajo, placa con los dos agujeros avellanados y tubo exterior desde la cara de arriba de la placa.
export function casquilloGeo(p, info = {}) {
  const k = spacerParts(p);
  const L = p.tubeL, RT = k.tube.r, R = k.screw.r, T = p.plateT;
  const rr = R + F_HEMBRA_FONDO;
  const th = Array.from({ length: N }, (_, j) => (j * 2 * Math.PI) / N);
  const anillo = (z, r) => th.map((t) => [r(t) * Math.cos(t), r(t) * Math.sin(t), z]);
  const abre = (z) => rr + 0.2 - Math.min(z, L - z); // chaflanes de entrada de la rosca
  const I = rango(0, L, DZ).map((z) => anillo(z, (t) => Math.max(rHembra(R, z, t), abre(z))));
  const hx = p.plateL / 2;
  // tubo casi tangente a los lados de la placa: se estrecha la placa ≤ 0,1 mm para no dejar caras que se tocan
  const hy = Math.abs(RT - p.plateW / 2) < 0.05 ? RT - 0.05 : p.plateW / 2;
  // Si el tubo es más ancho que la placa, asoma por los lados: el contorno de abajo es rectángulo ∪ círculo
  const asoma = RT > hy + 0.01;
  const a1 = asoma ? Math.asin(hy / RT) : 0, x0 = RT * Math.cos(a1);
  const angE = [...new Set([...th, ...(asoma ? [a1, Math.PI - a1, Math.PI + a1, 2 * Math.PI - a1] : [])])].sort((u, v) => u - v);
  const PE = (a, z, r = RT) => [r * Math.cos(a), r * Math.sin(a), z];
  const E = [[T, RT], [L - 1, RT], [L, RT - 1]].map(([z, r]) => angE.map((a) => PE(a, z, r)));
  // Agujeros de los autorroscantes, solo si caben en la placa sin tocar el tubo ni la rosca
  const ra = TORN_PLACA.avell / 2, rt = TORN_PLACA.d / 2, M = 32, xs = hx - TORN_PLACA.aBorde;
  const conAgujeros = cabenAgujerosPlaca(p);
  const circ = (cx, z, r) => Array.from({ length: M }, (_, j) => [cx + r * Math.cos((j * 2 * Math.PI) / M), r * Math.sin((j * 2 * Math.PI) / M), z]);
  const ag = conAgujeros ? [-xs, xs].map((cx) => [circ(cx, 0, ra), circ(cx, ra - rt, rt), circ(cx, T, rt)]) : [];
  const arco = (desde, hasta, z) => angE.filter((a) => a >= desde - 1e-9 && a <= hasta + 1e-9).map((a) => PE(a, z));
  const out = [];
  // n: normal deseada (vector) o función del centro del triángulo; se da la vuelta si hace falta
  const tri = (a, b, c, n) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const d = typeof n === 'function' ? n([(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3]) : n;
    if (nn[0] * d[0] + nn[1] * d[1] + nn[2] * d[2] < 0) out.push(...a, ...c, ...b); else out.push(...a, ...b, ...c);
  };
  const quad = (a, b, c, d, n) => { tri(a, b, c, n); tri(a, c, d, n); };
  const banda = (A, B, n) => { for (let j = 0; j < A.length; j++) { const q = (j + 1) % A.length; quad(A[j], A[q], B[q], B[j], n); } };
  const haciaEje = (cx) => (m) => [cx - m[0], -m[1], 0];
  const fuera = (m) => [m[0], m[1], 0];
  for (let i = 0; i + 1 < I.length; i++) banda(I[i], I[i + 1], haciaEje(0)); // rosca
  for (let i = 0; i + 1 < E.length; i++) banda(E[i], E[i + 1], fuera); // tubo exterior
  // corona de arriba del tubo: une dos anillos con distinto número de puntos, por orden de ángulo
  const coser = (A, B, n) => {
    const ang = (P) => { const v = Math.atan2(P[1], P[0]); return v < -1e-9 ? v + 2 * Math.PI : Math.max(0, v); };
    let i = 0, j = 0;
    while (i < A.length || j < B.length) {
      const sa = i < A.length ? ang(A[(i + 1) % A.length]) + (i + 1 >= A.length ? 2 * Math.PI : 0) : Infinity;
      const sb = j < B.length ? ang(B[(j + 1) % B.length]) + (j + 1 >= B.length ? 2 * Math.PI : 0) : Infinity;
      if (sa <= sb) { tri(A[i % A.length], A[(i + 1) % A.length], B[j % B.length], n); i++; }
      else { tri(A[i % A.length], B[(j + 1) % B.length], B[j % B.length], n); j++; }
    }
  };
  coser(E[E.length - 1], I[I.length - 1], [0, 0, 1]);
  for (const [c0, c1, c2] of ag) { const cx = c0[0][0] - ra; banda(c0, c1, haciaEje(cx)); banda(c1, c2, haciaEje(cx)); }
  // contornos de la placa (abajo, z = 0) y caras de arriba de la placa (z = T)
  let abajo, arriba, lados;
  if (asoma) {
    const pt = (x, y, z) => [x, y, z];
    abajo = [pt(hx, -hy, 0), pt(hx, hy, 0), ...arco(a1, Math.PI - a1, 0), pt(-hx, hy, 0), pt(-hx, -hy, 0), ...arco(Math.PI + a1, 2 * Math.PI - a1, 0)];
    const der = [pt(hx, -hy, T), pt(hx, hy, T), ...arco(0, a1, T).reverse(), ...arco(2 * Math.PI - a1, 2 * Math.PI, T).reverse()];
    const izq = [pt(-hx, hy, T), pt(-hx, -hy, T), ...arco(Math.PI - a1, Math.PI + a1, T).reverse()];
    arriba = [[der, ag[1] ? [ag[1][2]] : []], [izq, ag[0] ? [ag[0][2]] : []]];
    // tubo que asoma por los lados de la placa, de z = 0 a T
    for (const [d, h] of [[a1, Math.PI - a1], [Math.PI + a1, 2 * Math.PI - a1]]) {
      const A = arco(d, h, 0), B = arco(d, h, T);
      for (let j = 0; j + 1 < A.length; j++) quad(A[j], A[j + 1], B[j + 1], B[j], fuera);
    }
    lados = [[[hx, -hy], [hx, hy]], [[hx, hy], [x0, hy]], [[-x0, hy], [-hx, hy]], [[-hx, hy], [-hx, -hy]], [[-hx, -hy], [-x0, -hy]], [[x0, -hy], [hx, -hy]]];
  } else {
    const r = (z) => [[-hx, -hy, z], [hx, -hy, z], [hx, hy, z], [-hx, hy, z]];
    abajo = r(0);
    arriba = [[r(T), [E[0], ...ag.map((a) => a[2])]]];
    lados = [0, 1, 2, 3].map((j) => [r(0)[j], r(0)[(j + 1) % 4]]);
  }
  for (const [[ax, ay], [bx, by]] of lados) quad([ax, ay, 0], [bx, by, 0], [bx, by, T], [ax, ay, T], fuera);
  // caras planas de la placa: rectángulo con agujeros, triangulado
  const cara = (contorno, agujeros, n) => {
    const v2 = (P) => P.map(([x, y]) => new THREE.Vector2(x, y));
    const todos = [contorno, ...agujeros].flat();
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(v2(contorno), agujeros.map(v2))) tri(todos[a], todos[b], todos[c], n);
  };
  info.agujeros = conAgujeros;
  cara(abajo, [I[0], ...ag.map((a) => a[0])], [0, 0, -1]);
  for (const [c, h] of arriba) cara(c, h, [0, 0, 1]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(out, 3));
  g.computeVertexNormals();
  return g;
}

const volumen = (g) => {
  const a = g.index ? g.toNonIndexed().attributes.position.array : g.attributes.position.array;
  let v = 0;
  for (let i = 0; i < a.length; i += 9) {
    v += (a[i] * (a[i + 4] * a[i + 8] - a[i + 5] * a[i + 7]) - a[i + 1] * (a[i + 3] * a[i + 8] - a[i + 5] * a[i + 6]) + a[i + 2] * (a[i + 3] * a[i + 7] - a[i + 4] * a[i + 6])) / 6;
  }
  return v;
};

// Las dos piezas, colocadas una al lado de la otra en la cama, en un STL binario
export function piezasSTL(p, titulo = 'Aislantech distanciador') {
  const cas = casquilloGeo(p), hus = husilloGeo(p);
  hus.translate(p.plateL / 2 + p.husD / 2 + 8, 0, 0);
  const tris = [cas, hus].map((g) => (g.index ? g.toNonIndexed() : g).attributes.position.array);
  const n = tris.reduce((s, a) => s + a.length / 9, 0);
  const buf = new ArrayBuffer(84 + 50 * n), dv = new DataView(buf);
  const cab = new TextEncoder().encode(titulo.slice(0, 79));
  new Uint8Array(buf, 0, 80).set(cab);
  dv.setUint32(80, n, true);
  let o = 84;
  for (const a of tris) {
    for (let i = 0; i < a.length; i += 9) {
      const ux = a[i + 3] - a[i], uy = a[i + 4] - a[i + 1], uz = a[i + 5] - a[i + 2];
      const vx = a[i + 6] - a[i], vy = a[i + 7] - a[i + 1], vz = a[i + 8] - a[i + 2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      nx /= l; ny /= l; nz /= l;
      dv.setFloat32(o, nx, true); dv.setFloat32(o + 4, ny, true); dv.setFloat32(o + 8, nz, true);
      for (let q = 0; q < 9; q++) dv.setFloat32(o + 12 + q * 4, a[i + q], true);
      dv.setUint16(o + 48, 0, true);
      o += 50;
    }
  }
  return { stl: buf, triangulos: n, volCasquillo: volumen(cas), volHusillo: volumen(hus) };
}
