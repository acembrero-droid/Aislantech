import test from 'node:test'; import assert from 'node:assert/strict';
import { construir, sanear, porDefecto, UNIONES, EJES } from '../js/modelo.js';
import { despiece, optimizar, cantos, coste } from '../js/despiece.js';
import { dxfTodo, dxfCorte } from '../js/dxf.js';
import { CATALOGO as K, TARIFA as T } from '../config/tarifas.js';

const hacer = m => { const e = sanear({ ...porDefecto(), ...m }, K); return { e, r: construir(e, K) }; };
const errores = r => r.avisos.filter(a => a.nivel === 'error').map(a => a.t);
const solape = (a, b) => [0, 1, 2].map(i => Math.min(a.pos[i] + a.dim[i], b.pos[i] + b.dim[i]) - Math.max(a.pos[i], b.pos[i]));
// Ninguna pieza ocupa el sitio de otra, salvo trasera y fondos dentro de su ranura
function sinChoques(r) {
  const P = r.piezas;
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    const s = solape(P[i], P[j]); if (Math.min(...s) <= 0.05) continue;
    const ran = [P[i], P[j]].some(p => p.grupo === 'trasera' || p.grupo === 'fondo') && Math.min(...s) <= 8;
    assert.ok(ran, `${P[i].nombre} choca con ${P[j].nombre}: ${s.map(v => v.toFixed(1))}`);
  }
}
const casos = [];
for (const techo of ['entre', 'sobre']) for (const tipo of ['lateral', 'patas']) for (const trasera of ['ranura', 'superpuesta', 'sin']) for (const union of Object.keys(UNIONES)) for (const alto of [0, 100])
  casos.push({ techo, trasera, union, zocalo: { alto, tipo, retranqueo: 40 } });

test('el catálogo es coherente: precio por plancha positivo y medidas reales', () => {
  assert.equal(new Set(K.map(k => k.id)).size, K.length);
  for (const k of K) for (const [g, fs] of Object.entries(k.gruesos)) for (const [L, A, eur] of fs) {
    assert.ok(L >= 2400 && A >= 1200 && L >= A, `${k.nombre} ${g}: ${L}×${A}`);
    const m2 = eur / (L * A / 1e6); assert.ok(m2 > 2 && m2 < 90, `${k.nombre} ${g}: ${m2} €/m²`);
  }
});
test('todas las combinaciones constructivas: sin errores, sin interferencias, dentro del volumen', () => {
  for (const c of casos) {
    const { r } = hacer(c); assert.deepEqual(errores(r), [], JSON.stringify(c)); sinChoques(r);
    for (const p of r.piezas) { p.pos.forEach((v, i) => { assert.ok(v >= -0.01 && v + p.dim[i] <= [r.W, r.H, r.D][i] + 0.01, `${p.nombre} se sale en ${JSON.stringify(c)}`); }); }
  }
});
test('taladros dentro de la pieza y en su mitad de grueso', () => {
  for (const c of casos) for (const p of hacer(c).r.piezas) {
    for (const h of p.taladros) assert.ok(h.u - h.d / 2 >= 0 && h.v - h.d / 2 >= 0 && h.u + h.d / 2 <= p.U && h.v + h.d / 2 <= p.V, `${p.nombre} ${h.tipo} ${h.u},${h.v} en ${p.U}×${p.V}`);
    for (const h of p.cantosTal) { const L = h.lado[0] === 'u' ? p.V : p.U; assert.ok(h.s > 5 && h.s < L - 5, `${p.nombre} canto ${h.s}/${L}`); }
  }
});
test('cada taladro de unión en una cara tiene enfrente su taladro de canto', () => {
  const mundo = (p, u, v) => { const a = EJES[p.eje], w = [...p.pos]; w[a.u] += u; w[a.v] += v; return w; };
  for (const union of Object.keys(UNIONES)) {
    const { r } = hacer({ union }), can = [];
    for (const p of r.piezas) for (const h of p.cantosTal) {
      const [u, v] = h.lado === 'u0' ? [0, h.s] : h.lado === 'u1' ? [p.U, h.s] : h.lado === 'v0' ? [h.s, 0] : [h.s, p.V];
      const w = mundo(p, u, v); w[EJES[p.eje].g] += p.grueso / 2; can.push({ w, t: h.tipo });
    }
    for (const p of r.piezas) for (const h of p.taladros.filter(h => ['confirmat', 'tirafondo', 'perno', 'espiga'].includes(h.tipo))) {
      const w = mundo(p, h.u, h.v), g = EJES[p.eje].g;
      assert.ok(can.some(c => c.t === h.tipo && [0, 1, 2].every(i => i === g ? c.w[i] >= p.pos[g] - .1 && c.w[i] <= p.pos[g] + p.dim[g] + .1 : Math.abs(c.w[i] - w[i]) < 0.1)), `${union}: ${p.nombre} ${h.tipo}`);
    }
  }
});
test('baldas fijas enfrentadas en una división pasan a excéntrica', () => {
  const col = () => ({ ancho: null, puerta: 'ninguna', secciones: [{ t: 'vacio', alto: 900 }, { t: 'vacio', alto: null }] });
  const { r } = hacer({ columnas: [col(), col()], union: 'confirmat' });
  assert.ok(r.herrajes['Excéntrica Ø15 + perno'] > 0); assert.deepEqual(r.avisos.filter(a => /choque/.test(a.t)), []);
});
test('la medida de corte descuenta el canto y respeta la veta', () => {
  const { r } = hacer({}); const f = despiece(r.piezas, K, T);
  const pu = f.find(x => x.grupo === 'puerta'), p = pu.piezas[0];
  assert.equal(pu.largo, Math.round(p.V * 10) / 10); assert.equal(pu.corteL, Math.round((p.V - 2) * 10) / 10);
  const h = hacer({ veta: { puerta: 'u' } }).r, q = despiece(h.piezas, K, T).find(x => x.grupo === 'puerta');
  assert.equal(q.largo, Math.round(q.piezas[0].U * 10) / 10);
});
test('el corte no solapa piezas, no se sale y no gira las que tienen veta', () => {
  for (const c of [{}, { ancho: 2700, columnas: Array.from({ length: 5 }, () => porDefecto().columnas[1]) }]) {
    const { r } = hacer(c), f = despiece(r.piezas, K, T), ms = optimizar(f, T); let n = 0;
    for (const m of ms) { assert.ok(!m.error, m.dec.nombre); for (const pl of m.planchas) { n += pl.piezas.length; pl.piezas.forEach((a, i) => {
      assert.ok(a.x + a.l <= m.formato[0] - 20 + .01 && a.y + a.a <= m.formato[1] - 20 + .01); if (m.dec.veta) assert.ok(!a.girada);
      pl.piezas.slice(i + 1).forEach(b => assert.ok(a.x + a.l + 3.9 <= b.x || b.x + b.l + 3.9 <= a.x || a.y + a.a + 3.9 <= b.y || b.y + b.a + 3.9 <= a.y)); }); } }
    assert.equal(n, r.piezas.length);
    const co = coste(ms, cantos(f, T), r.herrajes, T); assert.ok(co.total > 0 && Number.isFinite(co.total)); assert.ok(co.sinPrecio.includes('herrajes'));
    assert.match(dxfTodo(f), /EOF\n$/); assert.match(dxfCorte(ms), /EOF\n$/); assert.doesNotMatch(dxfTodo(f), /NaN|undefined/);
  }
});
test('ningún tirador queda detrás de una puerta', () => {
  const { r } = hacer({}), pu = r.piezas.filter(p => p.grupo === 'puerta');
  for (const a of r.accesorios.filter(a => a.t === 'tirador')) for (const [x, y] of a.pts) assert.ok(!pu.some(p => p.id !== a.puerta && a.z <= p.pos[2] && x > p.pos[0] && x < p.pos[0] + p.U && y > p.pos[1] && y < p.pos[1] + p.V));
});
test('lo que no cabe en plancha se señala', () => {
  const { r } = hacer({ ancho: 4000 }), ms = optimizar(despiece(r.piezas, K, T), T);
  assert.ok(ms.some(m => m.error && m.no.some(p => p.id === 'base')));
});
test('entradas absurdas no rompen nada', () => {
  for (const x of [null, 1, 'x', [], { ancho: 'abc', columnas: [null, { secciones: [{ t: 'zzz', n: 1e9 }] }], mat: { cuerpo: { d: '<b>', g: -1 } }, piezas: { '<img>': { veta: 'u' } } }, { ancho: 250, fondo: 200, alto: 300 }, { ancho: 1e9 }]) {
    const r = construir(sanear(x, K), K); optimizar(despiece(r.piezas, K, T), T); for (const p of r.piezas) assert.ok([...p.pos, ...p.dim].every(Number.isFinite));
  }
  let s = 7; const az = n => (s = (s * 16807) % 2147483647) % n;
  for (let i = 0; i < 400; i++) {
    const e = sanear({ ancho: 300 + az(3500), alto: 400 + az(2300), fondo: 250 + az(450), techo: ['entre', 'sobre'][az(2)], trasera: ['ranura', 'superpuesta', 'sin'][az(3)], union: Object.keys(UNIONES)[az(3)], zocalo: { alto: az(150), tipo: ['lateral', 'patas'][az(2)], retranqueo: az(60) },
      columnas: Array.from({ length: 1 + az(4) }, () => ({ ancho: null, puerta: ['ninguna', 'izquierda', 'derecha', 'doble'][az(4)], secciones: Array.from({ length: 1 + az(3) }, () => ({ t: ['vacio', 'baldas', 'cajones', 'barra'][az(4)], n: 1 + az(5), ext: !!az(2), fijas: !!az(2), alto: null })) })) }, K);
    const r = construir(e, K); if (!errores(r).length) try { sinChoques(r); } catch (x) { x.message += ' ' + JSON.stringify(e); throw x; }
  }
});
