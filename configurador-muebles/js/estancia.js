// Estancia: medidas, obra, mobiliario y armarios colocados. Sin DOM ni 3D.
// Planta en mm: x de izquierda a derecha y z desde la pared del fondo hacia delante. `x`,`z` es el centro del objeto; a 0° mira hacia delante.
import { sanear, construir, porDefecto, mm } from './modelo.js';
import { REMATE } from './remates.js';

export const LUCES = { dia: 'Día', tarde: 'Atardecer', noche: 'Noche, luz interior' };
export const SUELOS = { madera: 'Madera', cemento: 'Microcemento', claro: 'Porcelánico claro' };
export const PAREDES = { '#efece6': 'Blanco roto', '#d9d2c5': 'Arena', '#b9c0b4': 'Salvia', '#a9b4bd': 'Azul gris', '#6f6a66': 'Gris topo' };
export const TONOS = { '#f2efe8': 'Blanco', '#cfc6b6': 'Lino', '#a79a88': 'Topo claro', '#77695c': 'Marrón', '#8f9a8a': 'Salvia', '#54606b': 'Azul gris', '#a4553f': 'Teja', '#2f343a': 'Antracita' };
export const PLANTILLAS = { dormitorio: 'Dormitorio', vestidor: 'Vestidor', recibidor: 'Recibidor', vacio: 'Sala vacía' };
export const MUROS = { fondo: 'Fondo', der: 'Derecha', frente: 'Delante', izq: 'Izquierda' };
export const GIRO = { fondo: 0, izq: 90, frente: 180, der: 270 };          // giro de lo que se apoya en cada pared
export const LIM = { ancho: [1000, 15000], fondo: [1000, 15000], techo: [2000, 4500], objs: 80, armarios: 12 };
// [nombre, ancho, fondo, alto, altura desde el suelo, opciones]. muro: va en la pared · pega: se apoya en ella · suelto: no estorba · tono: admite color
export const TIPOS = {
  columna: ['Columna', 300, 300, 0, 0, { obra: 1 }], tabique: ['Tabique', 1500, 100, 0, 0, { obra: 1 }], viga: ['Viga', 3000, 250, 250, 0, { obra: 1, alta: 1 }],
  ventana: ['Ventana', 1500, 0, 1200, 950, { obra: 1, muro: 1, hueco: 1 }], puerta: ['Puerta', 825, 0, 2030, 0, { obra: 1, muro: 1, hueco: 1 }], paso: ['Hueco de paso', 900, 0, 2100, 0, { obra: 1, muro: 1, hueco: 1 }], radiador: ['Radiador', 900, 110, 600, 120, { obra: 1, muro: 1 }],
  cama: ['Cama', 1600, 2080, 1020, 0, { pega: 1, tono: '#f2efe8' }], mesita: ['Mesita', 420, 380, 460, 0, { pega: 1 }], comoda: ['Cómoda', 1100, 480, 820, 0, { pega: 1 }], estanteria: ['Estantería', 900, 320, 1900, 0, { pega: 1 }], escritorio: ['Escritorio', 1300, 600, 750, 0, { pega: 1 }],
  sofa: ['Sofá', 2000, 900, 800, 0, { pega: 1, tono: '#a79a88' }], butaca: ['Butaca', 780, 800, 800, 0, { tono: '#8f9a8a' }], mesa: ['Mesa', 1400, 800, 750, 0, {}], silla: ['Silla', 450, 500, 840, 0, { tono: '#77695c' }], banco: ['Banco', 1100, 360, 500, 0, { pega: 1, tono: '#a79a88' }], puf: ['Puf', 620, 620, 415, 0, { tono: '#77695c' }],
  alfombra: ['Alfombra', 2000, 1500, 14, 0, { suelto: 1, tono: '#cfc6b6' }], planta: ['Planta', 420, 420, 1100, 0, {}], lampara: ['Lámpara de pie', 400, 400, 1350, 0, {}], sobremesa: ['Lámpara de mesa', 200, 200, 420, 0, { encima: 1 }], espejo: ['Espejo de pie', 600, 420, 1800, 0, { pega: 1 }],
  cuadro: ['Cuadro', 480, 30, 640, 1300, { muro: 1, suelto: 1 }], tele: ['Televisor', 1230, 60, 710, 950, { muro: 1 }],
};
const OBJ = { armario: ['Armario', 0, 0, 0, 0, { pega: 1 }], ...TIPOS };
export const op = o => OBJ[o.t][5], tipo = t => OBJ[t][0];
const lim = (v, a, b, d) => { const n = Number(v); return v !== null && v !== '' && Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : d; }, r1 = v => Math.round(v * 10) / 10, giro = v => ((Math.round(lim(v, -3600, 3600, 0)) % 360) + 360) % 360;

// --- Armarios: sus medidas y piezas salen del diseño ---
const hechos = new Map(); let CAT = null, AJ = null;
export function preparar(catalogo, aj) { CAT = catalogo; AJ = aj; hechos.clear(); }
export function resDe(o) { const k = JSON.stringify(o.e); if (!hechos.has(k)) { if (hechos.size > 60) hechos.clear(); hechos.set(k, construir(o.e, CAT, AJ)); } return hechos.get(k); }

export const DEFECTO = { luz: 'dia', suelo: 'madera', pared: '#efece6', ropa: true, abrir: 0, expo: 0, calidad: 400, ancho: 4300, fondo: 4800, techo: 2500, objs: [] };
export function sanearObjeto(o, sala) {
  if (!o || typeof o !== 'object' || !Object.hasOwn(OBJ, o.t)) return null; const [, w0, d0, h0, y0, p] = OBJ[o.t], n = { id: /^[a-z]\d{1,5}$/.test(o.id) ? o.id : '', t: o.t }, T = sala.techo;
  if (o.t === 'armario') {
    if (!o.e || !Array.isArray(o.e.columnas)) return null; n.e = sanear(o.e, CAT); const R = resDe(n); Object.assign(n, { w: R.W, d: R.D, h: R.H, y: 0 });
    if (o.rem && typeof o.rem === 'object') { const m = Object.fromEntries(['izq', 'der', 'sup'].filter(k => o.rem[k]).map(k => [k, true])); if (Object.keys(m).length) { if (CAT.some(d => d.id === o.rem.d)) m.d = o.rem.d; if (/^[a-z0-9]{4,30}$/.test(o.rem.lin)) m.lin = o.rem.lin; n.rem = m; } }
    if (/^[a-z0-9]{4,30}$/.test(o.lin)) n.lin = o.lin; if (o.act) n.act = true; const ab = Object.entries(o.ab && typeof o.ab === 'object' ? o.ab : {}).filter(([k]) => R.piezas.some(q => q.id === k && (q.bisagra || q.corre) || q.movil === k)); if (ab.length) n.ab = Object.fromEntries(ab.map(([k, v]) => [k, lim(v, 0, 100, 0)]));
  } else {
    n.w = r1(lim(o.w, 40, 15000, w0)); n.d = p.hueco ? 0 : r1(lim(o.d, 10, 15000, d0)); n.y = p.alta ? 0 : r1(lim(o.y, 0, T - 50, y0)); n.h = r1(h0 || o.h ? lim(o.h, 10, 4500, h0) : 0);      // 0: hasta el techo
    if (p.tono) n.c = Object.hasOwn(TONOS, o.c) ? o.c : p.tono; if (o.t === 'ventana') n.cortina = !!o.cortina; if (o.t === 'puerta') { n.mano = o.mano === 'der' ? 'der' : 'izq'; n.fuera = !!o.fuera; }
  }
  if (p.muro) { n.p = Object.hasOwn(MUROS, o.p) ? o.p : 'fondo'; const L = largo(sala, n.p); n.w = Math.min(n.w, L); n.s = r1(lim(o.s, n.w / 2, L - n.w / 2, L / 2)); if (n.y + n.h > T) n.h = Math.max(50, r1(T - n.y)); }
  else { n.x = r1(lim(o.x, -2000, 17000, sala.ancho / 2)); n.z = r1(lim(o.z, -2000, 17000, sala.fondo / 2)); n.giro = giro(o.giro);
    // al cambiar de medida, lo que tocaba una pared la sigue tocando
    const v = o.t === 'armario' ? [o.w, o.d] : o.antes; if (v && v.every(Number.isFinite) && (v[0] !== n.w || v[1] !== n.d)) { const a = marco(huella({ ...n, w: v[0], d: v[1] })), b = marco(huella(n)), toca = (i, j, L) => (Math.abs(i) < 2 ? -1 : Math.abs(j - L) < 2 ? 1 : 0), x = toca(a.x0, a.x1, sala.ancho), z = toca(a.z0, a.z1, sala.fondo); if (x) n.x = r1(n.x + (x < 0 ? a.x0 - b.x0 : a.x1 - b.x1)); if (z) n.z = r1(n.z + (z < 0 ? a.z0 - b.z0 : a.z1 - b.z1)); } }
  return n;
}
export function sanearEstancia(o) {
  const d = DEFECTO, x = o && typeof o === 'object' ? o : {}, de = (k, t) => (Object.hasOwn(t, x[k]) ? x[k] : d[k]), A = { luz: de('luz', LUCES), suelo: de('suelo', SUELOS), pared: de('pared', PAREDES), ropa: x.ropa !== false, abrir: lim(x.abrir, 0, 100, 0), expo: lim(x.expo, -2, 2, 0), calidad: [150, 400, 1200].includes(x.calidad) ? x.calidad : d.calidad };
  for (const k of ['ancho', 'fondo', 'techo']) A[k] = Math.round(lim(x[k], ...LIM[k], d[k]));
  A.objs = []; const ids = new Set(); let arm = 0, act = false;
  for (const q of (Array.isArray(x.objs) ? x.objs : []).slice(0, LIM.objs)) { const n = sanearObjeto(q, A); if (!n || n.t === 'armario' && ++arm > LIM.armarios) continue; if (n.act) { if (act) delete n.act; act = true; } if (!n.id || ids.has(n.id)) n.id = nuevoId([...ids]); ids.add(n.id); A.objs.push(n); }
  return A;
}
export const nuevoId = ids => { let i = 1; while (ids.includes('o' + i)) i++; return 'o' + i; };

// --- Geometría en planta ---
export const largo = (A, p) => (p === 'fondo' || p === 'frente' ? A.ancho : A.fondo);
export const altura = (o, A) => o.h || A.techo;
/** Alturas que ocupa: [desde, hasta]. */
export const alturas = (o, A) => (op(o).alta ? [A.techo - o.h, A.techo] : [o.y, o.y + altura(o, A)]);
/** Centro, medios lados y ejes de la huella; lo de pared se convierte a planta con `prof` de fondo. */
export function huella(o, A, prof = o.d) {
  if (o.p) { const q = prof / 2; return { ...{ fondo: { x: o.s, z: q }, frente: { x: o.s, z: A.fondo - q }, izq: { x: q, z: o.s }, der: { x: A.ancho - q, z: o.s } }[o.p], w: o.w / 2, d: q, a: GIRO[o.p] * Math.PI / 180 }; }
  return { x: o.x, z: o.z, w: o.w / 2, d: o.d / 2, a: o.giro * Math.PI / 180 };
}
/** De medidas del objeto (u a lo ancho, v hacia delante, desde su centro) a la planta. */
export const aPlanta = (H, u, v) => [H.x + u * Math.cos(H.a) + v * Math.sin(H.a), H.z - u * Math.sin(H.a) + v * Math.cos(H.a)];
export const esquinas = H => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => aPlanta(H, u * H.w, v * H.d));
export function marco(H) { const e = esquinas(H), xs = e.map(p => p[0]), zs = e.map(p => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }; }
/** Cuánto se meten uno en otro (mm); 0 o menos si no se tocan. */
export function solape(P, Q) {
  let m = Infinity; const a = esquinas(P), b = esquinas(Q);
  for (const t of [P.a, P.a + Math.PI / 2, Q.a, Q.a + Math.PI / 2]) { const ex = [Math.cos(t), -Math.sin(t)], pr = l => l.map(p => p[0] * ex[0] + p[1] * ex[1]), x = pr(a), y = pr(b); m = Math.min(m, Math.min(Math.max(...x), Math.max(...y)) - Math.max(Math.min(...x), Math.min(...y))); if (m <= 0) return m; } return m;
}
const TOCA = 1, cruza = (a, b) => Math.min(a[1], b[1]) - Math.max(a[0], b[0]) > TOCA;
const solido = o => !op(o).suelto && !op(o).hueco;

/** Distancias a los cuatro lados hasta lo primero que estorba, o a los lados sobre la pared. */
export function cotasDe(o, A) {
  if (o.p) {
    const a = o.s - o.w / 2, b = o.s + o.w / 2, L = largo(A, o.p), h = alturas(o, A); let i = 0, j = L; for (const q of A.objs) if (q.p === o.p && q.id !== o.id && cruza(h, alturas(q, A))) { if (q.s + q.w / 2 <= a + TOCA) i = Math.max(i, q.s + q.w / 2); if (q.s - q.w / 2 >= b - TOCA) j = Math.min(j, q.s - q.w / 2); }
    const pt = s => { const { x, z } = huella({ ...o, s }, A, 240); return [x, z]; }; return [{ k: 'a', v: r1(a - i), p: [pt(i), pt(a)] }, { k: 'b', v: r1(j - b), p: [pt(b), pt(j)] }];
  }
  const m = marco(huella(o, A)), h = alturas(o, A), otros = A.objs.filter(q => q.id !== o.id && solido(q) && (cruza(h, alturas(q, A)) || op(o).suelto)).map(q => marco(huella(q, A))), cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2, l = { x0: 0, x1: A.ancho, z0: 0, z1: A.fondo }, enZ = q => cruza([m.z0, m.z1], [q.z0, q.z1]), enX = q => cruza([m.x0, m.x1], [q.x0, q.x1]);
  let i = l.x0, d = l.x1, f = l.z0, g = l.z1; for (const q of otros) { if (enZ(q)) { if (q.x1 <= m.x0 + TOCA) i = Math.max(i, q.x1); if (q.x0 >= m.x1 - TOCA) d = Math.min(d, q.x0); } if (enX(q)) { if (q.z1 <= m.z0 + TOCA) f = Math.max(f, q.z1); if (q.z0 >= m.z1 - TOCA) g = Math.min(g, q.z0); } }
  return [{ k: 'x0', v: r1(m.x0 - i), p: [[i, cz], [m.x0, cz]] }, { k: 'x1', v: r1(d - m.x1), p: [[m.x1, cz], [d, cz]] }, { k: 'z0', v: r1(m.z0 - f), p: [[cx, f], [cx, m.z0]] }, { k: 'z1', v: r1(g - m.z1), p: [[cx, m.z1], [cx, g]] }];
}
const acotable = o => o.t === 'armario' || op(o).obra;
/** Cotas en cadena de una pared: cada carril la recorre entera, [{ a, b, id }] con `id` null en los huecos. Lo que se solapa va a otro carril. */
export function cadenas(A, p) {
  const L = largo(A, p), enX = p === 'fondo' || p === 'frente', it = []; for (const o of A.objs) { if (!acotable(o)) continue; if (o.p) { if (o.p === p) it.push([o.s - o.w / 2, o.s + o.w / 2, o]); continue; } const m = marco(huella(o, A)); if (Math.abs({ fondo: m.z0, izq: m.x0, frente: A.fondo - m.z1, der: A.ancho - m.x1 }[p]) < 1.5) it.push([...(enX ? [m.x0, m.x1] : [m.z0, m.z1]), o]); }
  const peso = o => (op(o).hueco ? 0 : o.t === 'armario' ? 2 : 1), car = []; for (const q of it.sort((a, b) => peso(a[2]) - peso(b[2]) || a[0] - b[0])) { q[0] = Math.max(0, q[0]); q[1] = Math.min(L, q[1]); if (q[1] - q[0] < 1) continue; let c = car.find(l => l.every(k => k[1] <= q[0] + 1 || k[0] >= q[1] - 1)); if (!c) car.push(c = []); c.push(q); }
  return car.map(l => { const out = []; let s = 0; for (const [a, b, o] of l.sort((x, y) => x[0] - y[0])) { if (a - s >= 1) out.push({ a: s, b: a, id: null }); out.push({ a, b, id: o.id }); s = b; } if (L - s >= 1) out.push({ a: s, b: L, id: null }); return out.map(q => ({ ...q, a: r1(q.a), b: r1(q.b) })); });
}
/** Armarios y obra que no tocan ninguna pared: distancia a la más cercana en cada sentido. */
export function sueltos(A) {
  return A.objs.filter(o => !o.p && acotable(o)).flatMap(o => { const m = marco(huella(o, A)), i = [m.x0, A.ancho - m.x1], f = [m.z0, A.fondo - m.z1]; if ([...i, ...f].some(v => v < 1.5)) return []; const cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2; return [{ id: o.id, v: r1(Math.min(...i)), p: i[0] <= i[1] ? [[0, cz], [m.x0, cz]] : [[m.x1, cz], [A.ancho, cz]] }, { id: o.id, v: r1(Math.min(...f)), p: f[0] <= f[1] ? [[cx, 0], [cx, m.z0]] : [[cx, m.z1], [cx, A.fondo]] }]; });
}
/** Mueve el objeto para que esa distancia valga `v`. */
export function ponerCota(o, A, k, v) { const c = cotasDe(o, A).find(q => q.k === k), e = v - c.v; return k === 'a' ? { ...o, s: r1(o.s + e) } : k === 'b' ? { ...o, s: r1(o.s - e) } : k[0] === 'x' ? { ...o, x: r1(o.x + (k === 'x0' ? e : -e)) } : { ...o, z: r1(o.z + (k === 'z0' ? e : -e)) }; }

/** Colocar arrastrando: se pega a paredes, columnas y muebles; los que van contra la pared giran solos. */
export function arrastrar(o, A, x, z, iman = 80) {
  if (o.p) {
    const ds = { fondo: Math.abs(z), frente: Math.abs(A.fondo - z), izq: Math.abs(x), der: Math.abs(A.ancho - x) }; let p = o.p; for (const k in ds) if (ds[k] < ds[p] - 150) p = k;
    const L = largo(A, p), w = Math.min(o.w, L); let s = p === 'fondo' || p === 'frente' ? x : z; for (const t of [w / 2, L / 2, L - w / 2]) if (Math.abs(s - t) < iman) { s = t; break; } return { ...o, p, s: r1(Math.min(L - w / 2, Math.max(w / 2, s))) };
  }
  let n = { ...o, x, z }; const G = iman && op(o).pega;
  if (G) { const ds = { fondo: z, frente: A.fondo - z, izq: x, der: A.ancho - x }, actual = Object.keys(GIRO).find(k => GIRO[k] === o.giro); let p = null; for (const k in ds) if (ds[k] < o.d / 2 + 250 && (!p || ds[k] < ds[p])) p = k; if (actual && p && ds[actual] < o.d / 2 + 250 && ds[actual] < ds[p] + 200) p = actual; if (p) n = pegar(n, A, p); }
  let m = marco(huella(n, A)); const W = m.x1 - m.x0, D = m.z1 - m.z0; const h = alturas(n, A), q = iman ? A.objs.filter(k => k.id !== o.id && solido(k) && cruza(h, alturas(k, A))).map(k => marco(huella(k, A))) : [];
  const lejos = (a0, a1, b0, b1) => Math.max(b0 - a1, a0 - b1) > 400, mejor = (a0, a1, cs) => { let e = Infinity; for (const c of cs) for (const a of c.l) for (const [u, t] of [[a0, a], [a1, a]]) if (Math.abs(t - u) < Math.abs(e)) e = t - u; return Math.abs(e) <= iman ? e : 0; };
  n.x += mejor(m.x0, m.x1, [{ l: [0, A.ancho] }, ...q.filter(k => !lejos(m.z0, m.z1, k.z0, k.z1)).map(k => ({ l: [k.x0, k.x1] }))]); n.z += mejor(m.z0, m.z1, [{ l: [0, A.fondo] }, ...q.filter(k => !lejos(m.x0, m.x1, k.x0, k.x1)).map(k => ({ l: [k.z0, k.z1] }))]);
  m = marco(huella(n, A)); if (W <= A.ancho) n.x += Math.max(0, -m.x0) - Math.max(0, m.x1 - A.ancho); if (D <= A.fondo) n.z += Math.max(0, -m.z0) - Math.max(0, m.z1 - A.fondo); return { ...n, x: r1(n.x), z: r1(n.z) };
}
/** Espalda contra la pared `p`, sin moverse a lo largo de ella. */
export function pegar(o, A, p) { const q = o.d / 2; return { ...o, giro: GIRO[p], ...{ fondo: { z: q }, frente: { z: A.fondo - q }, izq: { x: q }, der: { x: A.ancho - q } }[p] }; }

const estorba = (a, b, A) => cruza(alturas(a, A), alturas(b, A)) && solape(huella(a, A), huella(b, A)) > TOCA, parAmigo = (a, b) => /^(silla|puf|butaca)$/.test(a.t) && /^(mesa|escritorio)$/.test(b.t);
const barrido = (o, A) => { const w = o.w; return huella({ ...o, d: w }, A, w); };          // cuadrado que ocupa una puerta de paso al abrir hacia dentro
/** Sitio libre para un objeto nuevo: a lo largo de las paredes o cerca del centro. null si no hay. */
export function sitio(o, A) {
  const vale = n => { const m = marco(huella(n, A)); if (m.x0 < -TOCA || m.z0 < -TOCA || m.x1 > A.ancho + TOCA || m.z1 > A.fondo + TOCA) return false; return !A.objs.some(q => (op(n).suelto ? q.t === n.t && solape(huella(n, A), huella(q, A)) > TOCA : solido(q) ? estorba(n, q, A) : op(q).hueco && (cruza(alturas(n, A), alturas(q, A)) && solape(huella(n, A), huella(q, A, 100)) > TOCA || q.t !== 'ventana' && solape(huella(n, A), barrido(q, A)) > TOCA))); };
  if (o.p) { for (const p of [o.p, ...Object.keys(MUROS).filter(k => k !== o.p)]) { const L = largo(A, p), c = []; for (let s = o.w / 2; s <= L - o.w / 2 + .1; s += 50) c.push(s); c.sort((a, b) => Math.abs(a - L / 2) - Math.abs(b - L / 2)); for (const s of c) { const n = { ...o, p, s: r1(s) }, a = huella(n, A, 60); if (!A.objs.some(q => cruza(alturas(n, A), alturas(q, A)) && (solido(q) || q.p) && !op(q).alta && solape(a, huella(q, A, q.p ? 60 : q.d)) > TOCA)) return n; } } return null; }
  // de 25 en 25 mm y, además, justo pegado a cada cosa que haya: dos armarios seguidos quedan sin rendija
  const posiciones = p => { const L = largo(A, p), c = []; for (let s = o.w / 2; s <= L - o.w / 2 + .1; s += 25) c.push(s); for (const q of A.objs) if (solido(q)) { const m = marco(huella(q, A)), [a, b] = p === 'fondo' || p === 'frente' ? [m.x0, m.x1] : [m.z0, m.z1]; for (const s of [b + o.w / 2, a - o.w / 2]) if (s >= o.w / 2 && s <= L - o.w / 2 + .1) c.push(s); } return c.sort((a, b) => a - b); };
  if (op(o).encima) { const b = A.objs.find(q => /^(mesita|comoda|escritorio|mesa)$/.test(q.t) && !A.objs.some(k => k.t === o.t && solape(huella(k, A), huella(q, A)) > 0)); if (b) return { ...o, x: b.x, z: b.z, y: b.h, giro: b.giro }; }
  if (op(o).pega) { for (const p of Object.keys(MUROS)) for (const s of posiciones(p)) { const n = pegar(p === 'fondo' || p === 'frente' ? { ...o, x: r1(s) } : { ...o, z: r1(s) }, A, p); if (vale(n)) return n; } return null; }
  const c = []; for (let x = o.w / 2; x <= A.ancho - o.w / 2; x += 100) for (let z = o.d / 2; z <= A.fondo - o.d / 2; z += 100) c.push([x, z]); c.sort((a, b) => Math.hypot(a[0] - A.ancho / 2, a[1] - A.fondo / 2) - Math.hypot(b[0] - A.ancho / 2, b[1] - A.fondo / 2)); for (const [x, z] of c) { const n = { ...o, x: r1(x), z: r1(z) }; if (vale(n)) return n; } return null;
}

/** Otra medida de la estancia: lo que estaba contra la pared que se mueve, va con ella. */
export function medirSala(A, k, v) {
  v = Math.round(lim(v, ...LIM[k], A[k])); const e = v - A[k], n = { ...A, [k]: v }; if (k === 'techo' || !e) return n; const [i, a0, a1] = k === 'ancho' ? ['x', 'x0', 'x1'] : ['z', 'z0', 'z1'], muros = k === 'ancho' ? ['fondo', 'frente'] : ['izq', 'der'];
  n.objs = A.objs.map(o => { if (o.p) return muros.includes(o.p) && A[k] - o.s - o.w / 2 < 5 && o.s - o.w / 2 > 5 ? { ...o, s: o.s + e } : o; const m = marco(huella(o, A)); return Math.abs(A[k] - m[a1]) < 5 && m[a0] > 5 ? { ...o, [i]: o[i] + e } : o; }); return n;
}

// --- Remates de un conjunto: armarios pegados, con los frentes a ras ---
const local = (H, x, z) => [(x - H.x) * Math.cos(H.a) - (z - H.z) * Math.sin(H.a), (x - H.x) * Math.sin(H.a) + (z - H.z) * Math.cos(H.a)];
/** Armarios pegados a `o` a uno y otro lado, de izquierda a derecha según se miran, con su sitio [a, b] visto desde `o`. */
export function grupoDe(o, A) {
  const H = huella(o, A), l = A.objs.filter(q => q.t === 'armario' && q.giro === o.giro).map(q => { const [u, v] = local(H, q.x, q.z); return { o: q, a: r1(u - q.w / 2), b: r1(u + q.w / 2), v: v + q.d / 2 }; }).filter(q => Math.abs(q.v - o.d / 2) < 2).sort((p, q) => p.a - q.a);
  const i = l.findIndex(q => q.o.id === o.id), junto = (p, q) => q && p && q.a - p.b > -2 && q.a - p.b <= 5; let a = i, b = i; while (junto(l[a - 1], l[a])) a--; while (junto(l[b], l[b + 1])) b++; return l.slice(a, b + 1);
}
/** Hueco alrededor del grupo de `o` y, con lo que pida `rem`, el diseño de sus remates. Todo sale de las medidas de la estancia. */
export function conjuntoDe(o, A, rem = o.rem || {}) {
  const g = grupoDe(o, A), H = huella(o, A), vF = o.d / 2, a = g[0].a, b = g.at(-1).b, ids = g.map(q => q.o.id), avisos = [], sal = { ids, avisos, hueco: null, e: null }; if (o.giro % 90) { avisos.push('Los remates solo se calculan con los armarios paralelos a las paredes.'); return sal; }
  const N = nombres(A), pu = u => local(H, ...u), esq = [pu([0, 0]), pu([A.ancho, A.fondo])], muro = [Math.min(esq[0][0], esq[1][0]), Math.max(esq[0][0], esq[1][0])], R0 = resDe(g[0].o), d0 = rem.d || g[0].o.e.mat.frente.d, tf = g[0].o.e.mat.frente.g;
  const otros = A.objs.filter(q => !q.p && !ids.includes(q.id) && solido(q)).map(q => { const e = esquinas(huella(q, A)).map(pu), us = e.map(p => p[0]), vs = e.map(p => p[1]); return { q, a: Math.min(...us), b: Math.max(...us), v0: Math.min(...vs), v1: Math.max(...vs) }; }).filter(q => cruza([q.v0, q.v1], [vF - tf, vF]));
  const topa = otros.filter(q => /^(columna|tabique|armario)$/.test(q.q.t)), vigas = otros.filter(q => q.q.t === 'viga'), arriba = (x, y) => Math.min(A.techo, ...vigas.filter(q => cruza([q.a, q.b], [x, y])).map(q => A.techo - q.q.h));
  let L = { x: muro[0], n: 'la pared' }, D = { x: muro[1], n: 'la pared' }; for (const q of topa) { if (q.b <= a + TOCA && q.b > L.x) L = { x: q.b, n: N[q.q.id] }; if (q.a >= b - TOCA && q.a < D.x) D = { x: q.a, n: N[q.q.id] }; }
  // Los tramos se cortan en cada armario y donde empieza o acaba una viga
  const tr = []; g.forEach((q, i) => { const x0 = i ? g[i - 1].fin : q.a, x1 = q.fin = i < g.length - 1 ? g[i + 1].a : q.b, c = [x0, ...vigas.flatMap(k => [r1(k.a), r1(k.b)]).filter(x => x > x0 + 1 && x < x1 - 1).sort((m, n) => m - n), x1], f = r1(resDe(q.o).D - (resDe(q.o).zFrente ?? resDe(q.o).D)); for (let k = 0; k + 1 < c.length; k++) if (c[k + 1] - c[k] >= 1) tr.push({ w: r1(c[k + 1] - c[k]), h: q.o.h, t: r1(arriba(c[k], c[k + 1])), f, n: N[q.o.id] }); });
  const hi = r1(a - L.x), hd = r1(D.x - b), hs = tr.map(t => r1(t.t - t.h)); sal.hueco = { izq: hi, der: hd, sup: [Math.min(...hs), Math.max(...hs)], hasta: { izq: L.n, der: D.n } };
  const vale = (v, donde) => { if (v >= REMATE.min && v <= REMATE.max) return true; if (v > 1) avisos.push(`${donde}: el hueco es de ${med(v)} mm y un remate va de ${REMATE.min} a ${REMATE.max}.`); else avisos.push(`${donde}: no hay hueco que tapar.`); return false; };
  const sup = hs.map((v, i) => !!rem.sup && vale(v, `Arriba de ${tr[i].n}`)), lado = (k, v, t, i, x, y) => { if (!rem[k] || !vale(v, k === 'izq' ? 'Izquierda' : 'Derecha')) return null; const top = r1(arriba(x, y)); return { w: v, t: sup[i] ? top : Math.min(t.h, top) }; };
  const izq = lado('izq', hi, tr[0], 0, L.x, a), der = lado('der', hd, tr.at(-1), tr.length - 1, b, D.x), piso = k => (k === 'izq' ? [L.x, a] : [b, D.x]);
  for (const [k, q] of [['izq', izq], ['der', der]]) if (q) { const m = otros.find(x => !topa.includes(x) && !vigas.includes(x) && cruza([x.a, x.b], piso(k)) && cruza(alturas(x.q, A), [0, q.t])); if (m) avisos.push(`${N[m.q.id]} está donde va el remate ${k === 'izq' ? 'izquierdo' : 'derecho'}.`); }
  if (g.some(q => q.o.e.remates && Object.values(q.o.e.remates).some(v => v > 0))) avisos.push('Algún armario del conjunto ya lleva remates propios en su diseño. Quítaselos en el configurador si van a ser comunes.');
  if (!izq && !der && !sup.some(Boolean)) return sal; const m0 = g[0].o.e.mat;
  sal.e = sanear({ tipo: 'remates', mat: { frente: { d: d0, g: m0.frente.g }, cuerpo: m0.cuerpo }, tramos: tr.map((t, i) => ({ w: t.w, h: t.h, t: sup[i] ? t.t : 0, f: t.f })), izq, der }, CAT);
  const [x, z] = aPlanta(H, a - (izq?.w || 0) + sal.e.ancho / 2, vF - sal.e.fondo / 2); return Object.assign(sal, { res: resDe({ e: sal.e }), x, z, giro: o.giro });
}
/** Los conjuntos con remates de la estancia. Si dos se han juntado, manda el primero. */
export function conjuntos(A) { const ya = new Set(), l = []; for (const o of A.objs) if (o.t === 'armario' && o.rem && !ya.has(o.id)) { const c = conjuntoDe(o, A); c.ids.forEach(i => ya.add(i)); l.push({ o, ...c }); } return l; }

// --- Comprobaciones ---
export function nombres(A, lineas = []) { const n = {}, tot = {}, i = {}; for (const o of A.objs) tot[o.t] = (tot[o.t] || 0) + 1; for (const o of A.objs) { i[o.t] = (i[o.t] || 0) + 1; n[o.id] = tipo(o.t) + (tot[o.t] > 1 ? ` ${i[o.t]}` : ''); } return n; }
const med = v => String(mm(v)).replace('.', ',');
/** Hueco libre delante de un armario frente a lo que piden sus puertas y cajones. */
function delante(o, A) {
  const R = resDe(o), H = huella(o, A), malos = []; const partes = R.piezas.filter(p => p.bisagra).map(p => ({ n: p.nombre, x0: p.pos[0], x1: p.pos[0] + p.dim[0], y: [p.pos[1], p.pos[1] + p.dim[1]], pide: p.dim[0] })), caj = new Map();
  for (const p of R.piezas) if (p.movil) { const c = caj.get(p.movil) || { n: '', x0: Infinity, x1: -Infinity, y: [Infinity, -Infinity], pide: 0 }; if (p.grupo === 'frente') c.n = p.nombre; c.x0 = Math.min(c.x0, p.pos[0]); c.x1 = Math.max(c.x1, p.pos[0] + p.dim[0]); c.y = [Math.min(c.y[0], p.pos[1]), Math.max(c.y[1], p.pos[1] + p.dim[1])]; c.pide = Math.max(c.pide, p.dim[2]); c.n ||= p.nombre; caj.set(p.movil, c); }
  for (const c of [...partes, ...caj.values()]) {
    const zona = pide => { const [x, z] = aPlanta(H, (c.x0 + c.x1) / 2 - o.w / 2, o.d / 2 + pide / 2); return { x, z, w: (c.x1 - c.x0) / 2 - 2, d: pide / 2, a: H.a }; };
    const choca = pide => { const Z = zona(pide), m = marco(Z); if (m.x0 < -TOCA || m.z0 < -TOCA || m.x1 > A.ancho + TOCA || m.z1 > A.fondo + TOCA) return { q: null }; const q = A.objs.find(k => k.id !== o.id && solido(k) && cruza(c.y, alturas(k, A)) && solape(Z, huella(k, A)) > TOCA); return q ? { q } : null; };
    const x = choca(c.pide); if (!x) continue; let a = 0, b = c.pide; while (b - a > 1) { const t = (a + b) / 2; if (choca(t)) b = t; else a = t; } malos.push({ ...c, hay: a, q: x.q });
  } return malos;
}
/** Avisos: [{ t, ids, malo }]. `malo` es que así no se puede montar. */
export function revisar(A) {
  const N = nombres(A), out = [], di = (t, ids, malo = true) => out.push({ t, ids, malo }), arm = A.objs.filter(o => o.t === 'armario');
  for (const o of A.objs) if (!o.p) { const m = marco(huella(o, A)), f = Math.max(-m.x0, -m.z0, m.x1 - A.ancho, m.z1 - A.fondo); if (f > TOCA) di(`${N[o.id]}: se sale ${med(f)} mm de la estancia.`, [o.id]); }
  for (const o of arm) { if (o.h > A.techo) di(`${N[o.id]}: mide ${med(o.h)} mm de alto y el techo está a ${med(A.techo)}.`, [o.id]); else if (A.techo - o.h < 60) di(`${N[o.id]}: quedan ${med(A.techo - o.h)} mm hasta el techo. Si lo montas tumbado, comprueba la diagonal al levantarlo.`, [o.id], false); }
  for (let i = 0; i < A.objs.length; i++) for (let j = i + 1; j < A.objs.length; j++) {
    const a = A.objs[i], b = A.objs[j]; if (op(a).suelto || op(b).suelto || op(a).obra && op(b).obra && !(a.p && b.p) || parAmigo(a, b) || parAmigo(b, a)) continue; if (a.p && b.p) { if (a.p === b.p && cruza(alturas(a, A), alturas(b, A)) && Math.abs(a.s - b.s) < (a.w + b.w) / 2 - TOCA) di(`${N[a.id]} y ${N[b.id]} se pisan en la pared.`, [a.id, b.id]); continue; }
    if (!cruza(alturas(a, A), alturas(b, A))) continue; const hu = [a, b].find(k => op(k).hueco), ot = hu === a ? b : a;
    if (hu) { if (solape(huella(ot, A), huella(hu, A, 100)) > TOCA) di(`${N[ot.id]} tapa ${N[hu.id]}.`, [ot.id, hu.id], ot.t === 'armario' || hu.t !== 'ventana'); continue; }
    const s = solape(huella(a, A), huella(b, A)); if (s > TOCA) di(`${N[a.id]} y ${N[b.id]} se pisan ${med(s)} mm.`, [a.id, b.id]);
  }
  for (const o of arm) { const m = delante(o, A); if (!m.length) continue; const p = m.reduce((a, b) => (b.pide - b.hay > a.pide - a.hay ? b : a)); di(`${N[o.id]}: ${p.n} no abre del todo. Necesita ${med(Math.ceil(p.pide))} mm y hay ${med(Math.floor(p.hay))}${p.q ? ` hasta ${N[p.q.id]}` : ' hasta la pared'}${m.length > 1 ? `. Hay ${m.length - 1} más así` : ''}.`, [o.id, ...(p.q ? [p.q.id] : [])], false); }
  for (const c of conjuntos(A)) for (const t of new Set(c.avisos)) di(`Remates del conjunto. ${t}`, [c.o.id], false);
  for (const o of A.objs) if (o.t === 'puerta' && !o.fuera) { const q = A.objs.find(k => k.id !== o.id && solido(k) && !op(k).alta && cruza([20, o.h], alturas(k, A)) && solape(barrido(o, A), huella(k, A)) > TOCA); if (q) di(`${N[o.id]}: puede chocar con ${N[q.id]} al abrir.`, [o.id, q.id], false); }
  return out;
}

// --- Plantillas ---
/** Amuebla la estancia alrededor de los armarios que haya, puestos en fila en la pared del fondo. */
export function plantilla(k, arm, { ancho = 0, techo = 2500, pos = 'izquierda', ...resto } = {}) {
  const hueco = 1, W = arm.reduce((s, o) => s + o.w, 0), D = Math.max(600, ...arm.map(o => o.d)), S = Math.min(LIM.ancho[1], Math.round(Math.max(ancho || Math.max(3400, W + (k === 'dormitorio' ? 2500 : 1700)), W + 2 * hueco))), F = Math.round(Math.min(LIM.fondo[1], Math.max(4200, D + 3400))), x0 = pos === 'centro' ? (S - W) / 2 : pos === 'derecha' ? S - W : 0;
  const A = { ...DEFECTO, ...resto, ancho: S, fondo: F, techo, objs: [] }, pon = (t, o = {}) => { const [, w, d, h, y] = OBJ[t], n = { t, w, d, h, y, giro: 0, ...o, id: nuevoId([...arm, ...A.objs].map(q => q.id)) }; A.objs.push(n); return n; }; let x = x0; for (const o of arm) { A.objs.push(pegar({ ...o, x: x + o.w / 2 }, A, 'fondo')); x += o.w; }
  const lado = S - x >= x0 ? 1 : -1, libre = Math.max(S - x, x0), a = lado > 0 ? x : 0, cx = a + libre / 2, v0 = Math.max(D + 750, 1350), vw = Math.min(1700, F - v0 - 350), vh = Math.min(techo - 220, 2250) - 250;
  if (vw > 500) pon('ventana', { p: 'izq', s: v0 + vw / 2, w: vw, h: vh, y: 250, cortina: k !== 'vacio' }); pon('puerta', { p: 'der', s: Math.max(F - 700, 500), mano: 'der' });
  if (k === 'dormitorio' && libre >= 1250) {
    const w = libre >= 2450 ? 1600 : libre >= 2050 ? 1450 : 1150, mes = libre - w > 560, bx = lado > 0 ? a + libre - w / 2 - (mes ? 480 : 60) : a + w / 2 + (mes ? 480 : 60); pon('cama', { x: bx, z: 1040, w }); if (mes) { const mx = lado > 0 ? bx + w / 2 + 250 : bx - w / 2 - 250; pon('mesita', { x: mx, z: 190 }); pon('sobremesa', { x: mx, z: 190, y: 460 }); }
    if (techo > 1950) pon('cuadro', { p: 'fondo', s: bx, y: Math.min(techo - 870, 1300) }); pon('alfombra', { x: Math.min(S - (w + 900) / 2, Math.max((w + 900) / 2, bx)), z: 2050, w: Math.min(S, w + 900), d: 1600 });
  } else if (k === 'vestidor') {
    const mx = x0 + W / 2; pon('alfombra', { x: Math.min(S - 1000, Math.max(1000, mx)), z: D + 1250 }); pon('puf', { x: Math.min(S - 500, Math.max(500, mx + 550 * lado)), z: D + 1450 }); if (libre > 750) pon('espejo', { x: libre > 1250 ? cx - lado * 130 : cx, z: 210, h: Math.min(1800, techo - 200) }); if (libre > 1250) pon('planta', { x: lado > 0 ? S - 320 : 320, z: 360 });
  } else if (k === 'recibidor' && libre > 800) { const w = Math.min(1200, libre - 250); pon('banco', { x: cx, z: 180, w }); if (techo > 1900) pon('cuadro', { p: 'fondo', s: cx, w: Math.min(560, w * .7), h: Math.min(750, w * .93), y: 1130 }); pon('alfombra', { x: S / 2, z: D + 1300, c: '#cfc6b6' }); if (libre > 2280) pon('planta', { x: lado > 0 ? S - 320 : 320, z: 360 }); }
  return sanearEstancia(A);
}
export const armarioNuevo = (e, extra = {}) => sanearObjeto({ t: 'armario', e, ...extra }, DEFECTO);
export const disenoNuevo = () => sanear(porDefecto(), CAT);
/** Lo guardado antes de poder diseñar la estancia: se convierte sin perder medidas ni acabados. */
export function migrar(o, arm) { const x = o && typeof o === 'object' ? o : {}; return plantilla(Object.hasOwn(PLANTILLAS, x.sala) ? x.sala : 'dormitorio', arm, { ancho: x.ancho ? lim(x.ancho, ...LIM.ancho, 0) : 0, techo: lim(x.techo, ...LIM.techo, 2500), pos: x.pos, ...Object.fromEntries(['luz', 'suelo', 'pared', 'ropa', 'expo', 'calidad'].filter(k => k in x).map(k => [k, x[k]])) }); }
