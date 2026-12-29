// Escena realista de la estancia. Unidades en metros, mismos ejes que la planta; todo es geometría y texturas propias.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { EJES } from './modelo.js';
import { resDe, huella, marco, largo, altura, op, GIRO, MUROS, conjuntos } from './estancia.js';
import { CONSTRUYE } from './mobiliario.js';

const M = 0.001, V = THREE.Vector3;
const azar = t => { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0) >>> 0) / 4294967296; };

// --- Texturas ---
const RUTA = new URL('../images/ambiente/', import.meta.url).href, cache = new Map();
const cargar = (url, color = true) => { const k = url + color; if (!cache.has(k)) cache.set(k, new THREE.TextureLoader().loadAsync(url).then(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (color) t.colorSpace = THREE.SRGBColorSpace; return t; })); return cache.get(k); };
const amb = (n, color) => cargar(RUTA + n + '.jpg', color);
async function vetaDe(dec) {                               // la veta en gris se tiñe con el color del acabado, conservando su tono medio
  const k = 'dec:' + dec.id + dec.color; if (cache.has(k)) return cache.get(k);
  const p = (async () => {
    const im = (await amb('veta')).image, c = document.createElement('canvas'); c.width = 1024; c.height = 2048; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, 1024, 2048);
    const d = g.getImageData(0, 0, 1024, 2048), a = d.data, h = [1, 3, 5].map(i => parseInt(dec.color.slice(i, i + 2), 16)), lum = (h[0] * .3 + h[1] * .59 + h[2] * .11) / 255, f = lum > .85 ? .16 : lum < .2 ? .9 : .62;
    const lut = h.map((v, j) => Uint8ClampedArray.from({ length: 256 }, (_, i) => v * (1 + (i / 255 - .5) * f * [.9, 1, 1.12][j])));
    for (let i = 0; i < a.length; i += 4) { const q = a[i]; a[i] = lut[0][q]; a[i + 1] = lut[1][q]; a[i + 2] = lut[2][q]; }
    g.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  })(); cache.set(k, p); return p;
}

// --- Geometría ---
/** UV en metros reales por la cara dominante de cada triángulo. `gv`: eje (0-2) que sigue la veta. */
function uvMetrico(geo, tam = [1, 1], gv = null, d = [0, 0]) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, uv = new Float32Array(p.count * 2), A = new V(), B = new V(), C = new V();
  for (let i = 0; i < p.count; i += 3) {
    A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1).sub(A); C.fromBufferAttribute(p, i + 2).sub(A); B.cross(C); const m = [Math.abs(B.x), Math.abs(B.y), Math.abs(B.z)], n = m.indexOf(Math.max(...m)), e = [0, 1, 2].filter(k => k !== n), t = gv !== null && e.includes(gv) ? gv : e.includes(1) ? 1 : 2, s = e.find(k => k !== t);
    for (let k = 0; k < 3; k++) { uv[(i + k) * 2] = p.getComponent(i + k, s) / tam[0] + d[0]; uv[(i + k) * 2 + 1] = p.getComponent(i + k, t) / tam[1] + d[1]; }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g;
}
const recorte = (geo, grupos) => { const g = new THREE.BufferGeometry(); for (const n of ['position', 'normal', 'uv']) { const q = geo.attributes[n], k = q.itemSize; g.setAttribute(n, new THREE.Float32BufferAttribute(grupos.flatMap(x => [...q.array.slice(x.start * k, (x.start + x.count) * k)]), k)); } return g; };
const pon = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
const caja = (w, h, d, mat, x, y, z, r = 0.002, tam) => pon(uvMetrico(new RoundedBoxGeometry(w, h, d, r > .01 ? 4 : 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), tam), mat, x, y, z);
const cil = (r1, r2, h, mat, x, y, z, s = 40) => pon(uvMetrico(new THREE.CylinderGeometry(r1, r2, h, s)), mat, x, y, z);
/** Volumen blando (ropa de cama, cojines, prendas dobladas): caja redondeada con ondulación y, si `inf`, abombada como un cojín. */
function blando(w, h, d, { r = .04, ond = .006, inf = false, n = 34, s = 1 } = {}) {
  let g = new THREE.BoxGeometry(w, h, d, n, Math.max(4, Math.round(n * h / Math.max(w, d))), Math.max(6, Math.round(n * d / w))); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g.clearGroups(); g = mergeVertices(g, 1e-5);
  const p = g.attributes.position, v = new V(), q = new V(), R = Math.min(r, w / 2, h / 2, d / 2);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); q.set(THREE.MathUtils.clamp(v.x, R - w / 2, w / 2 - R), THREE.MathUtils.clamp(v.y, R - h / 2, h / 2 - R), THREE.MathUtils.clamp(v.z, R - d / 2, d / 2 - R)); v.sub(q); if (v.lengthSq() > 0) v.setLength(R); v.add(q);
    const a = v.x * 9 + s, b = v.z * 9 + s * 2; const o = (Math.sin(a * 1.3 + Math.sin(b * 1.7) * 1.4) + Math.sin(b * 2.1 + Math.sin(a * .9) * 1.8) * .7 + Math.sin(a * 3.7 + b * 2.9) * .35) * ond;
    if (inf) v.y *= .22 + .78 * Math.pow(Math.max(0, (1 - Math.pow(Math.abs(2 * v.x / w), 3)) * (1 - Math.pow(Math.abs(2 * v.z / d), 3))), .45);
    v.y += v.y > 0 ? o : 0; p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return uvMetrico(g, [.5, .5]);
}
/** Prenda colgada: sección ovalada con pliegues que crecen hacia el bajo. */
function prenda(largo, ancho, r) {
  const F = 26, S = 56, pos = [], ix = [], f = r() * 6, k = 5 + Math.floor(r() * 4), gr = .034 + r() * .02;
  for (let i = 0; i <= F; i++) { const t = i / F, hom = Math.min(1, t / .13), w = ancho * (.16 + .84 * Math.sin(hom * Math.PI / 2)) * (1 + .06 * t), y = -t * largo;
    for (let j = 0; j < S; j++) { const a = j / S * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pos.push(Math.sign(s) * Math.pow(Math.abs(s), .7) * gr * (.45 + .55 * hom) / 2 * (1 + .3 * t) + Math.sin(c * k + f) * .014 * t, y + Math.cos(a * 2) * .006 * t, c * w / 2); } }
  for (let i = 0; i < F; i++) for (let j = 0; j < S; j++) { const a = i * S + j, b = i * S + (j + 1) % S; ix.push(a, b, a + S, b, b + S, a + S); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return uvMetrico(g, [.5, .5]);
}
function cortina(ancho, alto) {
  const N = 150, pos = [], ix = []; for (let j = 0; j <= 1; j++) for (let i = 0; i <= N; i++) { const t = i / N; pos.push(Math.sin(t * 58 + Math.sin(t * 9)) * .032 * (j ? 1 : 1.15), j * alto, t * ancho); }
  for (let i = 0; i < N; i++) ix.push(i, i + N + 1, i + 1, i + 1, i + N + 1, i + N + 2);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return uvMetrico(g, [.5, .5]);
}
function planta(r, hoja, tallo) {
  const g = new THREE.Group();
  for (let i = 0; i < 17; i++) {
    const L = .5 + r() * .5, an = i * 2.4 + r() * .5, inc = .25 + r() * .75, pos = [], ix = [], N = 14;
    for (let k = 0; k <= N; k++) { const t = k / N, w = Math.sin(Math.min(1, t * 1.02) * Math.PI) ** .7 * .055 * (t < .35 ? t / .35 * .8 + .1 : 1), R = Math.sin(t * inc * 1.6) * L * .75, y = L * t * (1 - .28 * inc * t * t); for (const s of [-1, 0, 1]) pos.push(R, y + (s ? .012 : 0) * Math.sin(t * 3), s * w); }
    for (let k = 0; k < N; k++) for (const s of [0, 1]) { const a = k * 3 + s; ix.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setIndex(ix); q.computeVertexNormals(); const m = pon(uvMetrico(q), i % 4 ? hoja : tallo, 0, 0, 0); m.rotation.y = an; g.add(m);
  } return g;
}

// --- Mueble ---
const mats = new Map(), claveDec = d => [d.id, d.color, d.textura].join('|');
async function material(dec) {
  const n = dec.nombre, rug = /brillo|gloss|glow/i.test(n) ? .1 : dec.veta ? .52 : /matt|mate/i.test(n) ? .62 : .42, cara = new THREE.MeshStandardMaterial({ roughness: rug });
  if (dec.textura) cara.map = await cargar(new URL('../' + dec.textura, import.meta.url).href).catch(() => null);
  if (!cara.map && dec.veta) cara.map = await vetaDe(dec); if (!cara.map) cara.color.set(dec.color);
  mats.set(claveDec(dec), { cara, crudo: new THREE.MeshStandardMaterial({ roughness: 1, color: /MDF/.test(n) ? 0xa9855c : /ontrachapado|listonado/.test(n) ? 0xd2b48c : 0xb18a5c }) });
}
const decsDe = (res, cat) => [...new Set(res.piezas.map(p => p.dec))].map(id => cat.find(d => d.id === id));
const LED = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffdca8, emissiveIntensity: 9, roughness: .6 });
function mueble(res, cat, metal, negro) {
  const g = new THREE.Group();
  const de0 = new Map(decsDe(res, cat).map(d => [d.id, mats.get(claveDec(d))])), grupos = new Map(), marca = (o, id) => { o.traverse(x => { if (x.isMesh) x.userData.pz = id; }); return o; };
  for (const p of res.piezas) {
    const a = EJES[p.eje], m = de0.get(p.dec), r = azar(p.id), dim = p.dim.map(v => v * M), base = new RoundedBoxGeometry(...dim, 1, Math.min(.0008, ...dim.map(v => v / 2.1))), gs = base.groups.map(x => ({ ...x })), geo = uvMetrico(base, [.6, 1.2], a[p.veta], [r(), r()]);
    const caras = { cara: [], crudo: [] }; for (const q of gs) { const ax = q.materialIndex >> 1, l = (ax === a.u ? 'u' : 'v') + (q.materialIndex % 2 ? '0' : '1'); caras[ax === a.g || p.cantos.includes(l) ? 'cara' : 'crudo'].push(q); }   // el trazador admite un solo material por malla
    let padre = g; const c = p.pos.map((v, i) => (v + p.dim[i] / 2) * M);
    if (p.bisagra) { padre = new THREE.Group(); padre.position.set((p.bisagra === 'izquierda' ? p.pos[0] : p.pos[0] + p.U) * M, 0, p.pos[2] * M); padre.userData.giro = (p.bisagra === 'izquierda' ? -1 : 1) * 1.75; g.add(padre); grupos.set(p.id, padre); }
    else if (p.corre) { padre = new THREE.Group(); padre.userData.corre = p.corre; g.add(padre); grupos.set(p.id, padre); }
    else if (p.movil) { padre = grupos.get(p.movil); if (!padre) { padre = new THREE.Group(); padre.position.z = 0; g.add(padre); padre.userData.tapado = res.tapados?.includes(p.movil); grupos.set(p.movil, padre); } }
    for (const k of ['cara', 'crudo']) if (caras[k].length) padre.add(marca(pon(caras[k].length === 6 ? geo : recorte(geo, caras[k]), m[k], c[0] - padre.position.x, c[1], c[2] - padre.position.z), p.id));
  }
  for (const a of res.accesorios) {
    if (a.t === 'barra') { const m = cil(.0125, .0125, (a.x[1] - a.x[0]) * M, metal, (a.x[0] + a.x[1]) / 2 * M, a.y * M, a.z * M); m.rotation.z = Math.PI / 2; g.add(m); }
    if (a.t === 'led') g.add(caja(.0012, (a.y[1] - a.y[0]) * M, .014, LED, (a.x + a.cara * .6) * M, (a.y[0] + a.y[1]) / 2 * M, a.z * M, .0003));
    if (a.t === 'carril') g.add(caja((a.x[1] - a.x[0]) * M, a.alto * M, (a.z[1] - a.z[0]) * M, metal, (a.x[0] + a.x[1]) / 2 * M, (a.y + a.alto / 2) * M, (a.z[0] + a.z[1]) / 2 * M, .001));
    if (a.t === 'unero') { const m = cil(a.d / 2 * M, a.d / 2 * M, .0012, negro, a.x * M, a.y * M, a.z * M + .0004, 32); m.rotation.x = Math.PI / 2; grupos.get(a.puerta).add(marca(m, a.puerta)); }
    if (a.t === 'pata') g.add(cil(.016, .022, a.alto * M, negro, a.x * M, a.alto * M / 2, a.z * M));
    if (a.t === 'tirador') { const [A, B = A] = a.pts, l = (Math.hypot(B[0] - A[0], B[1] - A[1]) + 24) * M, v = A[0] === B[0] && A !== B, pa = grupos.get(a.movil || a.puerta) || g, x = (A[0] + B[0]) / 2 * M - pa.position.x, y = (A[1] + B[1]) / 2 * M, z = a.z * M - pa.position.z; const de = a.puerta || res.piezas.find(p => p.movil === a.movil)?.id, une = o => pa.add(de ? marca(o, de) : o); une(caja(v ? .01 : l, v ? l : .01, .01, negro, x, y, z + .03, .0025)); for (const q of A === B ? [A] : [A, B]) { const t = cil(.004, .004, .026, negro, q[0] * M - pa.position.x, q[1] * M, z + .013, 16); t.rotation.x = Math.PI / 2; une(t); } }
  }
  let i = 0; for (const gr of grupos.values()) if (!gr.userData.giro) gr.userData.sale = Math.max(.12, .34 - (i++ % 5) * .06);
  // Abrir solo mueve grupos: no hay que rehacer la escena. Con el mando general los cajones salen después de las puertas; sueltos, desde el principio.
  g.userData.abrir = (todo, ab = {}) => { for (const [id, gr] of grupos) { const solo = ab[id], v = (solo ?? todo) / 100; if (gr.userData.giro) gr.rotation.y = gr.userData.giro * v; else if (gr.userData.corre) gr.position.x = solo == null && !gr.userData.corre.todas ? 0 : gr.userData.corre.dx * M * v; else if (solo == null && gr.userData.tapado) gr.position.z = 0; else gr.position.z = (solo == null ? Math.max(0, v - .35) / .65 : v) * gr.userData.sale; } };
  return g;
}
/** Huecos abiertos del mueble (sin cajones), para colgar y apilar ropa. */
export function huecosLibres(res) {
  const pies = res.piezas.filter(p => p.eje === 'x' && /^(lateral|division)$/.test(p.grupo)).sort((a, b) => a.pos[0] - b.pos[0]), out = [];
  for (let i = 0; i + 1 < pies.length; i++) {
    const a = pies[i].pos[0] + pies[i].dim[0], b = pies[i + 1].pos[0]; if (b - a < 120) continue; const c = (a + b) / 2, en = p => p.pos[0] < c && p.pos[0] + p.dim[0] > c;
    const hs = res.piezas.filter(p => p.eje === 'y' && /^(horizontal|balda)$/.test(p.grupo) && en(p)).sort((x, y) => x.pos[1] - y.pos[1]);
    for (let k = 0; k + 1 < hs.length; k++) { const y0 = hs[k].pos[1] + hs[k].dim[1], y1 = hs[k + 1].pos[1]; if (res.piezas.some(p => p.movil && en(p) && p.pos[1] < y1 && p.pos[1] + p.dim[1] > y0)) continue; out.push({ x0: a, x1: b, y0, y1, fondo: hs[k].pos[2] + hs[k].dim[2], barra: res.accesorios.find(q => q.t === 'barra' && q.x[0] < c && q.x[1] > c && q.y > y0 && q.y < y1) }); }
  } return out;
}
const TELAS = ['#e9e4da', '#c9b79c', '#8f9a8a', '#54606b', '#2f343a', '#a4553f', '#d8d9d6', '#77695c', '#b7c3cb'];
function ropa(res, tela, metal) {
  const g = new THREE.Group(), r = azar('ropa' + res.W), color = () => tela(TELAS[Math.floor(r() * TELAS.length)]);
  for (const h of huecosLibres(res)) {
    const w = (h.x1 - h.x0) * M, alto = (h.y1 - h.y0) * M;
    if (h.barra) {
      const libre = (h.barra.y - h.y0) * M - .16; if (libre < .35 || h.fondo < 420) continue; const an = Math.min(.44, h.fondo * M - .12);
      for (let x = .07; x < w - .07; x += .055 + r() * .04) { if (r() < .14) { x += .07; continue; } const L = Math.min(libre, .68 + r() * .45), X = h.x0 * M + x, y = h.barra.y * M, m = pon(prenda(L, an, r), color(), X, y - .065, h.barra.z * M); m.rotation.y = (r() - .5) * .16; g.add(m, cil(.0016, .0016, .06, metal, X, y - .035, h.barra.z * M, 8)); const q = pon(new THREE.TorusGeometry(.0155, .0016, 8, 20, Math.PI), metal, X, y, h.barra.z * M); q.rotation.y = Math.PI / 2; g.add(q); }
    } else if (alto > .14) {
      for (let x = .05; x + .3 < w;) {
        const an = .26 + r() * .05; if (x + an > w - .03) break; const n = Math.max(1, Math.min(6, Math.floor((alto - .06) / .055 * (.45 + r() * .5)))); let y = h.y0 * M;
        if (r() < .22 && alto > .22) { const ha = Math.min(.24, alto - .06); g.add(caja(an, ha, .32, tela('#b89b74'), h.x0 * M + x + an / 2, y + ha / 2, h.fondo * M - .22, .018, [.5, .5])); }
        else for (let k = 0; k < n; k++) { const e = .038 + r() * .02, m = pon(blando(an - r() * .02, e, .32, { r: .017, ond: .0016, n: 18, s: r() * 9 }), color(), h.x0 * M + x + an / 2 + (r() - .5) * .008, y + e / 2, h.fondo * M - .22 + (r() - .5) * .012); y += e + .001; g.add(m); }
        x += an + .05 + r() * .06;
      }
    }
  } return g;
}

// --- Cielo ---
function cielo(arriba, abajo, k) {
  const W = 64, H = 32, d = new Uint16Array(W * H * 4), a = new THREE.Color(arriba), b = new THREE.Color(abajo), c = new THREE.Color();
  for (let y = 0; y < H; y++) { c.lerpColors(b, a, THREE.MathUtils.smoothstep(y / (H - 1), .3, .85)); for (let x = 0; x < W; x++) d.set([c.r * k, c.g * k, c.b * k, 1].map(THREE.DataUtils.toHalfFloat), (y * W + x) * 4); }
  const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.HalfFloatType, THREE.EquirectangularReflectionMapping, THREE.RepeatWrapping, THREE.ClampToEdgeWrapping, THREE.LinearFilter, THREE.LinearFilter); t.needsUpdate = true; return t;
}

// --- Estancia ---
const G = .16, INTERIOR = { fondo: [0, 1], frente: [0, -1], izq: [1, 0], der: [-1, 0] }, SG = { fondo: 1, der: 1, frente: -1, izq: -1 };
const LUZ = { dia: { sol: ['#fff0dc', 5.5, .86, .42], v: ['#f3f6ff', 9.5], cielo: ['#f3f4f6', '#dfdad2', 1], env: .45, frente: 1.3, fondo: 5 }, tarde: { sol: ['#ffbe85', 6.5, .42, .3], v: ['#ffdcc0', 5], cielo: ['#dcd6d8', '#ead2bd', .8], env: .4, frente: .8, fondo: 2.2 }, noche: { v: ['#22314f', .12], cielo: ['#141d33', '#2a2119', .5], env: .12, frente: .3, fondo: .3 } };
let kit = null;
async function herramientas() {
  const [tMad, tMadN, tCem, tTej, tTejN, tLam, tRob] = await Promise.all([amb('suelo-madera'), amb('suelo-madera-normal', false), amb('suelo-cemento'), amb('tejido'), amb('tejido-normal', false), amb('lamina'), vetaDe({ id: '_roble', color: '#a9845c' })]), lisas = new Map(), telas = new Map(), S = THREE.MeshStandardMaterial;
  const liso = (c, roughness = .9, metalness = 0) => { const k = [c, roughness, metalness].join(); if (!lisas.has(k)) lisas.set(k, new S({ color: c, roughness, metalness })); return lisas.get(k); };
  const tela = c => { if (!telas.has(c)) telas.set(c, new S({ color: new THREE.Color(c).multiplyScalar(2.45), map: tTej, normalMap: tTejN, normalScale: new THREE.Vector2(.5, .5), roughness: 1, side: THREE.DoubleSide })); return telas.get(c); };
  return { THREE, pon, caja, cil, blando, planta, uvMetrico, azar, liso, tela, blanco: liso('#f1f0ec', .45), metal: liso('#c8cacc', .25, 1), negro: liso('#1c1c1c', .45, .3), roble: new S({ map: tRob, roughness: .55 }), lamina: new S({ map: tLam, roughness: .35 }), maceta: new S({ color: '#d8d2c6', roughness: .8, side: THREE.DoubleSide }), hoja: new S({ color: '#3f5f38', roughness: .5, side: THREE.DoubleSide }), tallo: new S({ color: '#5f7d45', roughness: .55, side: THREE.DoubleSide }),
    pantalla: new S({ color: '#efe3cc', roughness: 1, side: THREE.DoubleSide, emissive: '#ffcf9c', emissiveIntensity: 0 }), visillo: Object.assign(tela('#e4dfd5').clone(), { emissiveMap: tTej }), pared: new S({ roughness: .93 }), techo: liso('#f4f3f0', .95), suelos: { madera: new S({ map: tMad, normalMap: tMadN, roughness: .42 }), cemento: new S({ map: tCem, roughness: .5 }) }, junta: liso('#b9b5ac', .9), losa: liso('#dedad1', .22) };
}
const vacia = g => { g.traverse(o => o.geometry?.dispose()); g.clear(); };

/** La estancia en 3D. Solo rehace lo que cambia: mover un armario no reconstruye el resto. */
export class Estancia3D {
  constructor(cat) { this.cat = cat; this.e = new THREE.Scene(); this.objs = new Map(); this.muros = {}; this.claves = {}; this.ocultos = ''; for (const p in MUROS) { this.muros[p] = new THREE.Group(); this.e.add(this.muros[p]); } this.base = new THREE.Group(); this.techo = new THREE.Group(); this.luces = new THREE.Group(); this.fuera = Object.fromEntries(Object.keys(MUROS).map(p => [p, new THREE.Group()])); this.e.add(this.base, this.techo, this.luces, ...Object.values(this.fuera)); }
  /** Carga lo que falte (texturas de acabados) y pone la escena como dice `A`. Si no falta nada, lo hace en el acto. */
  async aplica(A) {
    const t = this.turno = (this.turno || 0) + 1; if (!kit) kit = await herramientas(); const faltan = new Map(); for (const o of A.objs) if (o.t === 'armario') for (const d of decsDe(resDe(o), this.cat)) if (!mats.has(claveDec(d))) faltan.set(claveDec(d), d); for (const c of conjuntos(A)) if (c.e) for (const d of decsDe(c.res, this.cat)) if (!mats.has(claveDec(d))) faltan.set(claveDec(d), d); if (faltan.size) await Promise.all([...faltan.values()].map(material)); if (t !== this.turno) return false;
    this.pon(A); return true;
  }
  pon(A) {
    const k = kit, noche = A.luz === 'noche'; this.A = A; k.pared.color.set(A.pared); k.visillo.emissive.set({ dia: '#fff6e6', tarde: '#ffb27a', noche: '#000000' }[A.luz]); k.visillo.emissiveIntensity = A.luz === 'dia' ? 1.1 : .6; k.pantalla.emissiveIntensity = noche ? 4 : A.luz === 'tarde' ? .9 : 0;
    const vivos = new Set(); for (const o of A.objs) {
      if (o.p) continue; vivos.add(o.id); const { x, z, giro, ab, y, act, lin, rem, ...forma } = o, clave = JSON.stringify([forma, o.t === 'armario' ? A.ropa : noche, altura(o, A), op(o).alta ? A.techo : 0]); let g = this.objs.get(o.id);
      if (!g || g.userData.clave !== clave) { if (g) { vacia(g); this.e.remove(g); } g = o.t === 'armario' ? this.armario(o, A) : this.objeto(o, A, noche); g.userData.clave = clave; g.traverse(m => { m.userData.obj = o.id; }); this.objs.set(o.id, g); this.e.add(g); }
      g.position.set(x * M, y * M, z * M); g.rotation.y = giro * Math.PI / 180; g.userData.abrir?.(A.abrir, ab);
    }
    for (const c of conjuntos(A)) if (c.e) {                  // remates comunes: piezas del conjunto, se eligen con su armario
      const id = 'rem-' + c.o.id, clave = JSON.stringify(c.e); vivos.add(id); let g = this.objs.get(id); if (!g || g.userData.clave !== clave) { if (g) { vacia(g); this.e.remove(g); } g = new THREE.Group(); const mu = mueble(c.res, this.cat, kit.metal, kit.negro); mu.position.set(-c.res.W * M / 2, 0, -c.res.D * M / 2); g.add(mu); g.userData.clave = clave; g.traverse(m => { m.userData.obj = c.o.id; }); this.objs.set(id, g); this.e.add(g); } g.position.set(c.x * M, 0, c.z * M); g.rotation.y = c.giro * Math.PI / 180;
    }
    for (const [id, g] of this.objs) if (!vivos.has(id)) { vacia(g); this.e.remove(g); this.objs.delete(id); }
    for (const p in MUROS) this.muro(p, A); this.suelo(A); this.luz(A); this.ocultos = null;
  }
  armario(o, A) { const R = resDe(o), g = new THREE.Group(), mu = mueble(R, this.cat, kit.metal, kit.negro); if (A.ropa) { const ro = ropa(R, kit.tela, kit.metal); ro.traverse(x => { x.userData.ropa = true; }); mu.add(ro); } mu.position.set(-R.W * M / 2, 0, -R.D * M / 2); g.add(mu); g.userData.abrir = mu.userData.abrir; return g; }
  objeto(o, A, noche) {
    const g = new THREE.Group(), w = o.w * M, d = o.d * M, h = altura(o, A) * M;
    if (o.t === 'columna' || o.t === 'tabique') g.add(pon(uvMetrico(new THREE.BoxGeometry(w, h, d)), kit.pared, 0, h / 2, 0)); else if (o.t === 'viga') g.add(pon(uvMetrico(new THREE.BoxGeometry(w, h, d)), kit.techo, 0, A.techo * M - h / 2, 0)); else CONSTRUYE[o.t](g, w, d, h, o, kit, noche); return g;
  }
  /** Pared con sus huecos, rodapié y lo que lleva colgado. */
  muro(p, A) {
    const L = largo(A, p) * M, T = A.techo * M, mios = A.objs.filter(o => o.p === p), noche = A.luz === 'noche', g = this.muros[p];
    // el rodapié se corta en puertas y donde hay un armario, una columna o un tabique contra la pared
    const corta = mios.filter(o => op(o).hueco && o.y < 80).map(o => [o.s - o.w / 2 - (o.t === 'puerta' ? 70 : 0), o.s + o.w / 2 + (o.t === 'puerta' ? 70 : 0)]); for (const o of A.objs) if (/^(armario|columna|tabique)$/.test(o.t)) { const m = marco(huella(o, A)); if ({ fondo: m.z0, izq: m.x0, frente: A.fondo - m.z1, der: A.ancho - m.x1 }[p] < 20) corta.push(p === 'fondo' || p === 'frente' ? [m.x0, m.x1] : [m.z0, m.z1]); }
    const clave = JSON.stringify([mios, corta, L, T, A.ancho, A.fondo, noche]); if (this.claves[p] === clave) return; this.claves[p] = clave; vacia(g);
    g.position.set(...{ fondo: [L / 2, 0, 0], frente: [L / 2, 0, A.fondo * M], izq: [0, 0, L / 2], der: [A.ancho * M, 0, L / 2] }[p]); g.rotation.y = GIRO[p] * Math.PI / 180; const lx = s => SG[p] * (s * M - L / 2), ex = p === 'fondo' || p === 'frente' ? G : 0;
    const hs = mios.filter(o => op(o).hueco).map(o => ({ a: lx(o.s) - o.w * M / 2, b: lx(o.s) + o.w * M / 2, y0: o.y < 5 ? -.001 : o.y * M, y1: (o.y + o.h) * M })), xs = [...new Set([-L / 2 - ex, L / 2 + ex, ...hs.flatMap(h => [h.a, h.b])])].sort((a, b) => a - b), ys = [...new Set([0, T, ...hs.flatMap(h => [Math.max(0, h.y0), Math.min(T, h.y1)])])].sort((a, b) => a - b);
    for (let i = 0; i + 1 < xs.length; i++) { let y0 = null; const x = (xs[i] + xs[i + 1]) / 2, w = xs[i + 1] - xs[i]; if (w < 1e-4) continue; for (let j = 0; j + 1 <= ys.length; j++) { const y = (ys[j] + ys[j + 1]) / 2, lleno = j + 1 < ys.length && !hs.some(h => x > h.a && x < h.b && y > h.y0 && y < h.y1); if (lleno) y0 ??= ys[j]; else if (y0 !== null) { if (ys[j] - y0 > 1e-4) g.add(pon(uvMetrico(new THREE.BoxGeometry(w, ys[j] - y0, G)), kit.pared, x, (ys[j] + y0) / 2, -G / 2)); y0 = null; } } }
    g.traverse(m => { m.userData.obj = 'pared'; });
    let s = 0; for (const [a, b] of [...corta, [L / M, L / M]].sort((x, y) => x[0] - y[0])) { if (a - s > 10) { const m = caja((a - s) * M, .08, .014, kit.blanco, lx((a + s) / 2), .04, .007, .003); m.userData.obj = 'pared'; g.add(m); } s = Math.max(s, b); }
    for (const o of mios) { const q = new THREE.Group(); q.position.x = lx(o.s); CONSTRUYE[o.t](q, o.w * M, o.d * M, o.h * M, o, kit, noche, { G, T, cortina, cx: lx(o.s), L }); q.traverse(m => { m.userData.obj = o.id; }); g.add(q); }
  }
  suelo(A) {
    const clave = [A.suelo, A.ancho, A.fondo, A.techo].join(); if (this.claves.suelo === clave) return; this.claves.suelo = clave; const S = A.ancho * M, F = A.fondo * M, T = A.techo * M, X = 3; for (const g of [this.base, this.techo, ...Object.values(this.fuera)]) vacia(g);
    const losas = (g, x0, x1, z0, z1) => {
      const m = kit.suelos[A.suelo], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (m) { const q = new THREE.BoxGeometry(x1 - x0, .1, z1 - z0); q.translate(cx, 0, cz); g.add(pon(uvMetrico(q, [2.4, 2.4]), m, 0, -.05, 0)); }
      else { g.add(caja(x1 - x0, .1, z1 - z0, kit.junta, cx, -.0525, cz)); const L = .8; for (let x = Math.floor(x0 / L) * L; x < x1; x += L) for (let z = Math.floor(z0 / L) * L; z < z1; z += L) { const a = Math.max(x, x0), b = Math.min(x + L, x1) - .002, c = Math.max(z, z0), d = Math.min(z + L, z1) - .002; if (b - a > .02 && d - c > .02) g.add(caja(b - a, .01, d - c, kit.losa, (a + b) / 2, -.005, (c + d) / 2, .0008)); } }
      g.traverse(q => { q.userData.obj = 'suelo'; });
    };
    losas(this.base, -G, S + G, -G, F + G); losas(this.fuera.fondo, -G, S + G, -G - X, -G); losas(this.fuera.frente, -G, S + G, F + G, F + G + X); losas(this.fuera.izq, -G - X, -G, -G, F + G); losas(this.fuera.der, S + G, S + G + X, -G, F + G); const t = pon(new THREE.BoxGeometry(S + 2 * G, .12, F + 2 * G), kit.techo, S / 2, T + .06, F / 2); t.userData.obj = 'techo'; this.techo.add(t);
  }
  luz(A) {
    const ven = A.objs.filter(o => o.t === 'ventana'), clave = JSON.stringify([A.luz, A.ancho, A.fondo, A.techo, ven.map(({ p, s, w, h, y }) => [p, s, w, h, y]), A.objs.find(o => o.t === 'armario')?.x, A.objs.find(o => o.t === 'armario')?.z]); if (this.claves.luz === clave) return; this.claves.luz = clave;
    this.luces.traverse(o => o.shadow?.map && o.dispose()); vacia(this.luces); this.cielo?.dispose(); const L = LUZ[A.luz], S = A.ancho * M, F = A.fondo * M, T = A.techo * M; this.L = L; this.porMuro = {}; for (const p in MUROS) { this.porMuro[p] = new THREE.Group(); this.luces.add(this.porMuro[p]); }
    for (const o of ven) { const H = huella(o, A, 0), [nx, nz] = INTERIOR[o.p], y = (o.y + o.h / 2) * M, x = H.x * M - nx * (G + .005), z = H.z * M - nz * (G + .005), l = new THREE.RectAreaLight(L.v[0], L.v[1], o.w * M, o.h * M); l.position.set(x, y, z); l.lookAt(x + nx, y, z + nz); this.porMuro[o.p].add(l); }
    this.sol = null; if (L.sol && ven.length) { const l = new THREE.DirectionalLight(L.sol[0], L.sol[1]), R = Math.hypot(S, F, T) / 2 + .5; l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0004; l.shadow.normalBias = .01; Object.assign(l.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .1, far: 4 * R + 2 }); this.sol = l; this.R = R; this.luces.add(l, l.target); }
    if (A.luz === 'noche' || !ven.length) { const w = Math.min(.9, S * .4, F * .4), y = T - .053; this.luces.add(caja(w + .03, .05, w + .03, kit.blanco, S / 2, T - .025, F / 2, .006)); const p = new THREE.RectAreaLight('#ffe6cb', 24 * Math.max(1, S * F / 20) * (.81 / (w * w)), w, w); p.position.set(S / 2, y, F / 2); p.lookAt(S / 2, 0, F / 2 + 1e-4); this.luces.add(p); }
    this.cielo = cielo(...L.cielo); this.frontal = new THREE.RectAreaLight(L.cielo[0], 0, 1, 1); this.luces.add(this.frontal); this.e.background = this.cielo; this.e.environmentIntensity = L.env; this.e.backgroundIntensity = L.fondo; this.ocultos = null;
  }
  /** Quita lo que queda entre la cámara y la estancia. Devuelve si ha cambiado algo. */
  mira(cam) {
    const A = this.A, S = A.ancho * M, F = A.fondo * M, T = A.techo * M, c = cam.position, m = -.03, no = []; if (c.x < m) no.push('izq'); if (c.x > S - m) no.push('der'); if (c.z < m) no.push('fondo'); if (c.z > F - m) no.push('frente'); if (c.y > T - .02) no.push('techo'); const dentro = A.objs.filter(o => { if (o.p || op(o).alta || c.y > (o.y + altura(o, A)) * M + .05) return false; const H = huella(o, A), dx = c.x / M - H.x, dz = c.z / M - H.z; return Math.abs(dx * Math.cos(H.a) - dz * Math.sin(H.a)) < H.w + 60 && Math.abs(dx * Math.sin(H.a) + dz * Math.cos(H.a)) < H.d + 60; }).map(o => o.id), k = [...no, ...dentro].join(); if (k === this.ocultos) return false; this.ocultos = k;
    const alto = no.includes('techo'); for (const p in MUROS) { const f = no.includes(p); this.muros[p].visible = this.porMuro[p].visible = !f; this.fuera[p].visible = f && !alto; } this.techo.visible = !alto; for (const o of A.objs) if (!o.p) this.objs.get(o.id).visible = !dentro.includes(o.id) && !(alto && o.t === 'viga');      // tampoco se ve un mueble desde dentro
    if (this.sol) {                                            // el sol entra por la ventana más grande de las que se ven
      const v = A.objs.filter(o => o.t === 'ventana' && !no.includes(o.p)).sort((a, b) => b.w * b.h - a.w * a.h)[0]; this.sol.visible = !!v && !alto; if (v) { const H = huella(v, A, 0), [nx, nz] = INTERIOR[v.p], ar = A.objs.find(o => o.t === 'armario'), enX = v.p === 'fondo' || v.p === 'frente', t = ar && (enX ? H.x < ar.x : H.z < ar.z) ? -1 : 1, d = new V(-nx + (enX ? t * this.L.sol[3] : 0), this.L.sol[2], -nz + (enX ? 0 : t * this.L.sol[3])).normalize(); this.sol.target.position.set(S / 2, T / 2, F / 2); this.sol.position.copy(this.sol.target.position).addScaledVector(d, 2 * this.R + 1); }
    }
    return true;
  }
  /** Relleno para el trazador: por el lado abierto o, si la cámara está dentro, justo detrás de ella. */
  relleno(cam) {
    const A = this.A, S = A.ancho * M, F = A.fondo * M, T = A.techo * M, f = this.frontal, no = this.ocultos.split(','), c = cam.position, d = { izq: -c.x, der: c.x - S, fondo: -c.z, frente: c.z - F }, p = Object.keys(d).filter(k => no.includes(k)).sort((a, b) => d[b] - d[a])[0];
    if (p && !no.includes('techo')) { const [nx, nz] = INTERIOR[p], x = p === 'izq' ? 0 : p === 'der' ? S : S / 2, z = p === 'fondo' ? 0 : p === 'frente' ? F : F / 2; f.width = p === 'izq' || p === 'der' ? F : S; f.height = T; f.intensity = this.L.frente; f.position.set(x, T / 2, z); f.lookAt(x + nx, T / 2, z + nz); }
    else if (no.includes('techo')) { f.width = S; f.height = F; f.intensity = this.L.frente; const h = new V(c.x - S / 2, 0, c.z - F / 2); if (h.length() > 1) h.normalize(); f.position.set(S / 2 + h.x * S * .6, T + .6 + Math.max(S, F) * .35, F / 2 + h.z * F * .6); f.lookAt(S / 2, 0, F / 2 + 1e-4); }
    else { const v = cam.getWorldDirection(new V()).setY(0).normalize(); f.width = f.height = 1.4; f.intensity = this.L.frente * Math.max(1, S * T / 1.96) * .5; f.position.set(c.x - v.x * .12, Math.min(T - .75, Math.max(.75, c.y)), c.z - v.z * .12); f.lookAt(f.position.clone().add(v)); }
  }
}
