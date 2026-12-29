// Escena realista: el mueble dentro de una habitación. Unidades en metros; todo es geometría y texturas propias.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { EJES } from './modelo.js';

export const AMBIENTES = { dormitorio: 'Dormitorio', vestidor: 'Vestidor', recibidor: 'Recibidor', vacio: 'Sala vacía' };
export const LUCES = { dia: 'Día', tarde: 'Atardecer', noche: 'Noche, luz interior' };
export const SUELOS = { madera: 'Madera', cemento: 'Microcemento', claro: 'Porcelánico claro' };
export const PAREDES = { '#efece6': 'Blanco roto', '#d9d2c5': 'Arena', '#b9c0b4': 'Salvia', '#a9b4bd': 'Azul gris', '#6f6a66': 'Gris topo' };
export const POSICIONES = { centro: 'Centrado', izquierda: 'En la esquina izquierda', derecha: 'En la esquina derecha' };
export const AMB_DEFECTO = { sala: 'dormitorio', luz: 'dia', suelo: 'madera', pared: '#efece6', pos: 'izquierda', ancho: 0, techo: 2500, ropa: true, abrir: 0, abiertas: {}, expo: 0, calidad: 400 };
const dentro = (v, a, b, d) => { const n = Number(v); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : d; };
export function sanearAmbiente(o) {
  const d = AMB_DEFECTO, x = o && typeof o === 'object' ? o : {}, de = (k, t) => Object.hasOwn(t, x[k]) ? x[k] : d[k];
  return { sala: de('sala', AMBIENTES), luz: de('luz', LUCES), suelo: de('suelo', SUELOS), pared: de('pared', PAREDES), pos: de('pos', POSICIONES), ancho: x.ancho ? dentro(x.ancho, 1000, 12000, 0) : 0, techo: dentro(x.techo, 2000, 4500, d.techo), ropa: x.ropa !== false, abrir: dentro(x.abrir, 0, 100, 0), abiertas: Object.fromEntries(Object.entries(x.abiertas && typeof x.abiertas === 'object' ? x.abiertas : {}).filter(([k]) => /^[\w.-]{1,40}$/.test(k)).slice(0, 200).map(([k, v]) => [k, dentro(v, 0, 100, 0)])), expo: dentro(x.expo, -2, 2, 0), calidad: [150, 400, 1200].includes(x.calidad) ? x.calidad : d.calidad };
}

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
async function mueble(res, cat, amb3) {
  const g = new THREE.Group(), mats = new Map();
  for (const id of new Set(res.piezas.map(p => p.dec))) {
    const dec = cat.find(d => d.id === id), n = dec.nombre, rug = /brillo|gloss|glow/i.test(n) ? .1 : dec.veta ? .52 : /matt|mate/i.test(n) ? .62 : .42, cara = new THREE.MeshStandardMaterial({ roughness: rug });
    if (dec.textura) cara.map = await cargar(new URL('../' + dec.textura, import.meta.url).href).catch(() => null);
    if (!cara.map && dec.veta) cara.map = await vetaDe(dec); if (!cara.map) cara.color.set(dec.color);
    mats.set(id, { cara, crudo: new THREE.MeshStandardMaterial({ roughness: 1, color: /MDF/.test(n) ? 0xa9855c : /ontrachapado|listonado/.test(n) ? 0xd2b48c : 0xb18a5c }) });
  }
  const metal = new THREE.MeshStandardMaterial({ color: 0xc8cacc, metalness: 1, roughness: .25 }), negro = new THREE.MeshStandardMaterial({ color: 0x1b1b1b, metalness: .5, roughness: .42 }), grupos = new Map(), marca = (o, id) => { o.traverse(x => { if (x.isMesh) x.userData.sel = 'pieza:' + id; }); return o; };
  for (const p of res.piezas) {
    const a = EJES[p.eje], m = mats.get(p.dec), r = azar(p.id), dim = p.dim.map(v => v * M), base = new RoundedBoxGeometry(...dim, 1, Math.min(.0008, ...dim.map(v => v / 2.1))), gs = base.groups.map(x => ({ ...x })), geo = uvMetrico(base, [.6, 1.2], a[p.veta], [r(), r()]);
    const caras = { cara: [], crudo: [] }; for (const q of gs) { const ax = q.materialIndex >> 1, l = (ax === a.u ? 'u' : 'v') + (q.materialIndex % 2 ? '0' : '1'); caras[ax === a.g || p.cantos.includes(l) ? 'cara' : 'crudo'].push(q); }   // el trazador admite un solo material por malla
    let padre = g; const c = p.pos.map((v, i) => (v + p.dim[i] / 2) * M);
    if (p.bisagra) { padre = new THREE.Group(); padre.position.set((p.bisagra === 'izquierda' ? p.pos[0] : p.pos[0] + p.U) * M, 0, p.pos[2] * M); padre.userData.giro = (p.bisagra === 'izquierda' ? -1 : 1) * 1.75; g.add(padre); grupos.set(p.id, padre); }
    else if (p.movil) { padre = grupos.get(p.movil); if (!padre) { padre = new THREE.Group(); padre.position.z = 0; g.add(padre); grupos.set(p.movil, padre); } }
    for (const k of ['cara', 'crudo']) if (caras[k].length) padre.add(marca(pon(caras[k].length === 6 ? geo : recorte(geo, caras[k]), m[k], c[0] - padre.position.x, c[1], c[2] - padre.position.z), p.id));
  }
  for (const a of res.accesorios) {
    if (a.t === 'barra') { const m = cil(.0125, .0125, (a.x[1] - a.x[0]) * M, metal, (a.x[0] + a.x[1]) / 2 * M, a.y * M, a.z * M); m.rotation.z = Math.PI / 2; g.add(m); }
    if (a.t === 'pata') g.add(cil(.016, .022, a.alto * M, negro, a.x * M, a.alto * M / 2, a.z * M));
    if (a.t === 'tirador') { const [A, B = A] = a.pts, l = (Math.hypot(B[0] - A[0], B[1] - A[1]) + 24) * M, v = A[0] === B[0] && A !== B, pa = grupos.get(a.movil || a.puerta) || g, x = (A[0] + B[0]) / 2 * M - pa.position.x, y = (A[1] + B[1]) / 2 * M, z = a.z * M - pa.position.z; const de = a.puerta || res.piezas.find(p => p.movil === a.movil)?.id, une = o => pa.add(de ? marca(o, de) : o); une(caja(v ? .01 : l, v ? l : .01, .01, negro, x, y, z + .03, .0025)); for (const q of A === B ? [A] : [A, B]) { const t = cil(.004, .004, .026, negro, q[0] * M - pa.position.x, q[1] * M, z + .013, 16); t.rotation.x = Math.PI / 2; une(t); } }
  }
  let i = 0; for (const gr of grupos.values()) if (!gr.userData.giro) gr.userData.sale = Math.max(.12, .34 - (i++ % 5) * .06);
  // Abrir solo mueve grupos: no hay que rehacer la escena. Con el mando general los cajones salen después de las puertas; sueltos, desde el principio.
  g.userData.abrir = a => { for (const [id, gr] of grupos) { const solo = a.abiertas[id], v = (solo ?? a.abrir) / 100; if (gr.userData.giro) gr.rotation.y = gr.userData.giro * v; else gr.position.z = (solo == null ? Math.max(0, v - .35) / .65 : v) * gr.userData.sale; } };
  g.userData.abrir(amb3); return g;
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

/** Medidas de la sala en metros: el mueble siempre cabe. */
export function salaDe(res, a) {
  const W = res.W * M, S = Math.max(a.ancho ? a.ancho * M : Math.max(3.4, W + (a.sala === 'dormitorio' ? 2.5 : 1.7)), W + .002), T = Math.max(a.techo * M, res.H * M + .005), x = a.pos === 'centro' ? -W / 2 : a.pos === 'izquierda' ? -S / 2 + .001 : S / 2 - W - .001;
  return { W, H: res.H * M, D: res.D * M, S, T, x, izq: x + S / 2, der: S / 2 - x - W, prof: Math.max(4.8, res.D * M + 3.8, S * 1.1), corto: a.techo < res.H || (a.ancho > 0 && a.ancho < res.W) };
}
export async function escena(res, cat, a) {
  const e = new THREE.Scene(), s = salaDe(res, a), r = azar('sala'), { S, T, prof } = s;
  const [tMad, tMadN, tCem, tTej, tTejN, tLam] = await Promise.all([amb('suelo-madera'), amb('suelo-madera-normal', false), amb('suelo-cemento'), amb('tejido'), amb('tejido-normal', false), amb('lamina')]);
  const lisas = new Map(), liso = (c, rough = .9, metalness = 0) => { const k = c + rough + metalness; if (!lisas.has(k)) lisas.set(k, new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness })); return lisas.get(k); };
  const telas = new Map(), tela = c => { if (!telas.has(c)) telas.set(c, new THREE.MeshStandardMaterial({ color: new THREE.Color(c).multiplyScalar(2.45), map: tTej, normalMap: tTejN, normalScale: new THREE.Vector2(.5, .5), roughness: 1, side: THREE.DoubleSide })); return telas.get(c); };
  const pared = liso(a.pared, .93), techo = liso('#f4f3f0', .95), blanco = liso('#f1f0ec', .45), metal = liso('#c8cacc', .25, 1), negro = liso('#1c1c1c', .45, .3);
  // sala: suelo, techo, fondo, derecha y la izquierda con hueco de ventana; delante queda abierta para la cámara
  const suelo = a.suelo === 'madera' ? new THREE.MeshStandardMaterial({ map: tMad, normalMap: tMadN, roughness: .42 }) : a.suelo === 'cemento' ? new THREE.MeshStandardMaterial({ map: tCem, roughness: .5 }) : null, G = .16, larg = prof + 3;
  if (suelo) e.add(pon(uvMetrico(new THREE.BoxGeometry(S + 2 * G, .1, larg), [2.4, 2.4]), suelo, 0, -.05, larg / 2 - G));
  else { e.add(caja(S + 2 * G, .1, larg, liso('#b9b5ac', .9), 0, -.0525, larg / 2 - G)); const L = .8, b = liso('#dedad1', .22); for (let x = -S / 2; x < S / 2; x += L) for (let z = 0; z < larg - .2; z += L) { const w = Math.min(L, S / 2 - x) - .002; if (w > .02) e.add(caja(w, .01, L - .002, b, x + w / 2, -.005, z + L / 2, .0008)); } }
  const deSuelo = new Set(e.children);
  const bloque = (w, h, d, m, x, y, z) => { if (w > 1e-3 && h > 1e-3 && d > 1e-3) e.add(pon(uvMetrico(new THREE.BoxGeometry(w, h, d)), m, x, y, z)); };
  bloque(S + 2 * G, .12, prof + G, techo, 0, T + .06, prof / 2 - G / 2); bloque(S + 2 * G, T, G, pared, 0, T / 2, -G / 2); bloque(G, T, prof, pared, S / 2 + G / 2, T / 2, prof / 2);
  const v0 = Math.max(s.D + .75, 1.35), v1 = Math.min(prof - .35, v0 + 1.7), b0 = .25, b1 = Math.min(T - .22, 2.25), X = -S / 2 - G / 2;
  bloque(G, T, v0, pared, X, T / 2, v0 / 2); bloque(G, T, prof - v1, pared, X, T / 2, (v1 + prof) / 2); bloque(G, b0, v1 - v0, pared, X, b0 / 2, (v0 + v1) / 2); bloque(G, T - b1, v1 - v0, pared, X, (T + b1) / 2, (v0 + v1) / 2);
  const mk = .05, zc = (v0 + v1) / 2, yc = (b0 + b1) / 2, xm = -S / 2 - G * .6; for (const z of [v0 + mk / 2, zc, v1 - mk / 2]) e.add(caja(mk, b1 - b0, mk, blanco, xm, yc, z, .004)); for (const y of [b0 + mk / 2, b1 - mk / 2]) e.add(caja(mk, mk, v1 - v0, blanco, xm, y, zc, .004)); e.add(caja(G + .03, .025, v1 - v0 + .06, blanco, -S / 2 - G / 2 + .02, b0 + .004, zc, .004));
  // rodapié, sin pasar por detrás del mueble
  const rod = (x0, x1) => { if (x1 - x0 > .01) e.add(caja(x1 - x0, .08, .014, blanco, (x0 + x1) / 2, .04, .007, .003)); }; rod(-S / 2, s.x); rod(s.x + s.W, S / 2);
  const zi = s.izq < .05 ? s.D : 0, zd = s.der < .05 ? s.D : 0; e.add(caja(.014, .08, prof - zi, blanco, -S / 2 + .007, .04, (prof + zi) / 2, .003), caja(.014, .08, prof - zd, blanco, S / 2 - .007, .04, (prof + zd) / 2, .003));
  if (a.sala !== 'vacio') { const lin = tela('#e4dfd5').clone(), hc = Math.min(T - .06, 2.42), c1 = pon(cortina(.5, hc - .02), lin, -S / 2 + .09, .01, v1 - .08), c0 = pon(cortina(.42, hc - .02), lin, -S / 2 + .09, .01, v0 - .36); lin.emissive.set({ dia: '#fff6e6', tarde: '#ffb27a', noche: '#000000' }[a.luz]); lin.emissiveMap = tTej; lin.emissiveIntensity = a.luz === 'dia' ? 1.1 : .6; e.add(c1, c0); const b = cil(.011, .011, v1 - v0 + 1, negro, -S / 2 + .09, hc, zc); b.rotation.x = Math.PI / 2; e.add(b); }

  const mu = await mueble(res, cat, a); mu.position.set(s.x, 0, 0); e.add(mu); if (a.ropa) { const ro = ropa(res, tela, metal); ro.traverse(x => { x.userData.sel = 'ropa'; }); mu.add(ro); }

  // decoración, en el lado con más sitio
  const lado = s.der >= s.izq ? 1 : -1, hueco = Math.max(s.der, s.izq), dx0 = lado > 0 ? s.x + s.W : -S / 2, cx = dx0 + hueco / 2, noche = a.luz === 'noche';
  const pantalla = new THREE.MeshStandardMaterial({ color: '#efe3cc', roughness: 1, side: THREE.DoubleSide, emissive: '#ffcf9c', emissiveIntensity: noche ? 4 : a.luz === 'tarde' ? .9 : 0 });
  const lampara = (x, y, z, k = 1) => { const p = pon(uvMetrico(new THREE.CylinderGeometry(.085 * k, .12 * k, .17 * k, 48, 1, true)), pantalla, x, y + .33 * k, z); e.add(p, cil(.05 * k, .055 * k, .012, negro, x, y + .006, z), cil(.006, .006, .26 * k, negro, x, y + .13 * k, z)); if (noche) { const l = new THREE.PointLight('#ffd0a0', 2.4 * Math.sqrt(k), 0, 2); l.position.set(x, y + .33 * k, z); e.add(l); } };
  const cuadro = (x, y, w) => { const h = w * 4 / 3; e.add(caja(w + .03, h + .03, .025, liso('#3a2c20', .5), x, y, .0135, .002)); const q = pon(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tLam, roughness: .35 }), x, y, .0275); e.add(q); };
  const alfombra = (w, d, x, z, c) => { w = Math.min(w, S - .5); x = THREE.MathUtils.clamp(x, -S / 2 + w / 2 + .15, S / 2 - w / 2 - .15); e.add(caja(w, .014, d, tela(c), x, .008, z, .006, [.5, .5])); };
  const maceta = (x, z, k = 1) => { const m = pon(uvMetrico(new THREE.LatheGeometry([[.0, 0], [.12, 0], [.15, .05], [.165, .28], [.15, .28], [.14, .24], [0, .24]].map(p => new THREE.Vector2(p[0] * k, p[1] * k)), 56)), liso('#d8d2c6', .8), x, 0, z), p = planta(r, new THREE.MeshStandardMaterial({ color: '#3f5f38', roughness: .5, side: THREE.DoubleSide }), new THREE.MeshStandardMaterial({ color: '#5f7d45', roughness: .55, side: THREE.DoubleSide })); m.material.side = THREE.DoubleSide; p.position.set(x, .22 * k, z); p.scale.setScalar(k); e.add(m, p); };
  if (a.sala === 'dormitorio' && hueco >= 1.55) {
    const w = hueco >= 2.35 ? 1.5 : hueco >= 1.95 ? 1.35 : 1.05, mes = hueco - w > .62 ? .4 : 0, bx = lado > 0 ? dx0 + hueco - w / 2 - (mes ? .52 : .12) : dx0 + w / 2 + (mes ? .52 : .12), roble = new THREE.MeshStandardMaterial({ map: await vetaDe({ id: '_roble', color: '#a9845c' }), roughness: .55 });
    e.add(caja(w + .1, 1.02, .08, tela('#a79a88'), bx, .51, .045, .03, [.5, .5]), caja(w + .02, .2, 2, roble, bx, .2, 1.08, .008, [.6, 1.2]), caja(w, .22, 1.96, tela('#f2efe8'), bx, .4, 1.08, .06, [.5, .5]));
    for (const [x, z] of [[-1, .16], [1, .16], [-1, 2], [1, 2]]) e.add(cil(.022, .018, .1, negro, bx + x * (w / 2 - .06), .05, z));
    e.add(pon(blando(w + .12, .1, 1.42, { r: .05, ond: .008, n: 70 }), tela('#ece7dd'), bx, .53, 1.4)); const col = pon(blando(w + .16, .045, .62, { r: .022, ond: .007, n: 60, s: 4 }), tela('#8f9a8a'), bx, .605, 1.68); e.add(col);
    for (const q of w > 1.2 ? [-1, 1] : [0]) { const c = pon(blando(w > 1.2 ? w / 2 - .1 : .7, .2, .42, { r: .09, ond: .004, inf: true, n: 40, s: 3 + q }), tela('#f4f1ea'), bx + q * w / 4, .62, .32); c.rotation.x = -.62; e.add(c); }
    const cj = pon(blando(.44, .17, .44, { r: .08, ond: .003, inf: true, n: 36, s: 7 }), tela('#a4553f'), bx + .08, .66, .53); cj.rotation.x = -.95; e.add(cj);
    if (mes) { const mx = lado > 0 ? bx + w / 2 + .27 : bx - w / 2 - .27; e.add(caja(.4, .36, .36, roble, mx, .28, .2, .004, [.6, 1.2]), caja(.36, .003, .003, negro, mx, .28, .3805, .001)); for (const q of [-.15, .15]) e.add(cil(.01, .008, .1, negro, mx + q, .05, .1), cil(.01, .008, .1, negro, mx + q, .05, .3)); lampara(mx, .46, .18); }
    if (T > 1.95) cuadro(bx, Math.min(T - .55, 1.62), .48); alfombra(w + 1.1, 1.6, bx, 2.05, '#cfc6b6');
  } else if (a.sala !== 'vacio') {
    if (a.sala === 'vestidor') {
      alfombra(Math.max(1.8, s.W * .9), 1.5, s.x + s.W / 2, s.D + 1.25, '#cfc6b6');
      const px = s.x + s.W / 2 + (lado > 0 ? .55 : -.55); e.add(pon(blando(.62, .4, .62, { r: .11, ond: .003, n: 40 }), tela('#77695c'), THREE.MathUtils.clamp(px, -S / 2 + .5, S / 2 - .5), .215, s.D + 1.45));
      if (hueco > .75) { const g = new THREE.Group(), h = Math.min(1.8, T - .3); g.add(caja(.6, h, .025, liso('#3a2c20', .5), 0, h / 2, 0, .004), pon(new THREE.PlaneGeometry(.54, h - .06), liso('#f4f6f6', .015, 1), 0, h / 2, .0135)); g.position.set(cx, 0, .3); g.rotation.x = -.13; e.add(g); }
    } else if (hueco > .8) {
      const w = Math.min(1.2, hueco - .25), roble = new THREE.MeshStandardMaterial({ map: await vetaDe({ id: '_roble', color: '#a9845c' }), roughness: .55 });
      e.add(caja(w, .045, .36, roble, cx, .43, .25, .005, [1.2, .6])); for (const x of [-1, 1]) for (const z of [.11, .39]) e.add(caja(.028, .41, .028, negro, cx + x * (w / 2 - .06), .205, z, .003)); e.add(pon(blando(w - .1, .05, .32, { r: .024, ond: .002, n: 40 }), tela('#a79a88'), cx, .478, .25));
      if (T > 1.9) cuadro(cx, Math.min(T - .5, 1.5), Math.min(.56, w * .7)); alfombra(Math.max(1.9, S * .6), 1.3, 0, s.D + 1.3, '#b8ad9b');
    }
    if (hueco > 1.25 && a.sala === 'vestidor' || hueco > 1.7) maceta(lado > 0 ? S / 2 - .32 : -S / 2 + .32, .36, 1); else if (S / 2 > .9) maceta(S / 2 - .34, s.D + 1.0, 1);
    if (noche && hueco > .5) lampara(lado > 0 ? S / 2 - .3 : -S / 2 + .3, 0, hueco > 1.25 ? .85 : s.D + .3, 3.2);
  }

  // luz: sol por la ventana, claridad del cielo en el hueco y relleno por el lado abierto; de noche, plafón y lámparas
  const L = { dia: { sol: ['#fff0dc', 5.5, [-1, .86, .42]], v: ['#f3f6ff', 9.5], cielo: ['#f3f4f6', '#dfdad2', 1], env: .45, frente: 1.3, fondo: 5 }, tarde: { sol: ['#ffbe85', 6.5, [-1, .42, .3]], v: ['#ffdcc0', 5], cielo: ['#dcd6d8', '#ead2bd', .8], env: .4, frente: .8, fondo: 2.2 }, noche: { v: ['#22314f', .12], cielo: ['#141d33', '#2a2119', .5], env: .12, frente: .3, fondo: .3 } }[a.luz];
  if (L.sol) { const l = new THREE.DirectionalLight(L.sol[0], L.sol[1]), t = new V(-S / 2, yc, zc); l.position.copy(t).addScaledVector(new V(...L.sol[2]).normalize(), 6); l.target.position.copy(t); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.bias = -.0004; l.shadow.normalBias = .01; Object.assign(l.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: .1, far: 20 }); e.add(l, l.target); }
  const ven = new THREE.RectAreaLight(L.v[0], L.v[1], v1 - v0, b1 - b0); ven.position.set(-S / 2 - G - .005, yc, zc); ven.lookAt(10, yc, zc); e.add(ven);
  if (noche) { const pz = Math.max(s.D + 1.1, 1.7), w = .9; e.add(caja(w + .03, .05, w + .03, blanco, 0, T - .025, pz, .006)); const p = new THREE.RectAreaLight('#ffe6cb', 24, w, w); p.position.set(0, T - .053, pz); p.lookAt(0, 0, pz + 1e-4); e.add(p); }
  const cie = cielo(...L.cielo), frontal = new THREE.RectAreaLight(L.cielo[0], L.frente, S, T); frontal.position.set(0, T / 2, prof); e.add(frontal);
  e.background = cie; e.environmentIntensity = L.env; e.backgroundIntensity = L.fondo;
  e.traverse(x => { if (x.isMesh && x.material === pared) x.userData.sel = 'pared'; else if (x.isMesh && deSuelo.has(x)) x.userData.sel = 'suelo'; });
  e.userData = { sala: s, cielo: cie, frontal, pared, abrir: mu.userData.abrir, libera() { e.traverse(o => { o.geometry?.dispose(); }); cie.dispose(); } };
  return e;
}
