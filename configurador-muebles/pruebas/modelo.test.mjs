import test from 'node:test'; import assert from 'node:assert/strict';
import { construir, editarCota, borrarPieza, orden, reasignar, sanear, porDefecto, UNIONES, EJES, rectRanura } from '../js/modelo.js';
import { despiece, optimizar, cantos, coste } from '../js/despiece.js';
import { dxfTodo, dxfCorte } from '../js/dxf.js';
import { sanearAjustes, tarifaDe, catalogoACsv, csvACatalogo } from '../js/ajustes.js';
import { calcularPresupuesto, sanearPresupuesto, nuevaLinea, repartirEuros } from '../js/presupuesto.js';
import { FORMATOS, sanearEtq, listaEtiquetas, paginar, ladosDibujo, htmlEtiqueta } from '../js/etiquetas.js';
import { csvDespiece, totales } from '../js/vistas.js';
import { CATALOGO as K, TARIFA as T0 } from '../config/tarifas.js';

const T = tarifaDe(T0, sanearAjustes(null));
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
      assert.ok(a.x + a.l <= pl.formato[0] - 20 + .01 && a.y + a.a <= pl.formato[1] - 20 + .01); if (m.dec.veta) assert.ok(!a.girada);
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

test('catálogo CSV: ida y vuelta exacta, y rechazo de filas malas', () => {
  const { catalogo, errores } = csvACatalogo(catalogoACsv(K), K); assert.deepEqual(errores, []); assert.equal(catalogo.length, K.length);
  for (const [i, d] of K.entries()) { assert.deepEqual(catalogo[i].gruesos, d.gruesos, d.nombre); assert.equal(!!catalogo[i].veta, !!d.veta); assert.equal(catalogo[i].E, d.E); }
  const cab = 'nombre;grueso;largo;ancho;precio_plancha\n';
  assert.equal(csvACatalogo(cab + 'Roble;19;2850;2100;1.141,22', K).catalogo[0].gruesos[19][0][2], 1141.22);
  assert.equal(csvACatalogo(cab + 'Roble;19;2850;2100;gratis', K).errores.length, 1); assert.equal(csvACatalogo('a;b\n1;2', K).errores.length, 1);
  assert.doesNotMatch(csvACatalogo(cab + '<img src=x onerror=1>;19;2850;2100;5', K).catalogo[0].nombre, /[<>]/);
});
test('ajustes del taller: llegan a taladros y a precio', () => {
  const a = sanearAjustes({ CAZOLETA_EJE: 21.5, LINEA_HERRAJE: 40, TIRADOR: 160, dto: 20, recargo: 50, pegado: 1, taladro: '0,10', montaje: 100, transporte: 0, herrajes: { Tirador: 3 } }), e = sanear(porDefecto(), K), r = construir(e, K, a);
  assert.deepEqual(errores(r), []); sinChoques(r);
  const p = r.piezas.find(q => q.bisagra === 'izquierda'); assert.ok(p.taladros.filter(h => h.tipo === 'cazoleta').every(h => Math.abs(h.u - 21.5) < 1e-9));
  const t = p.taladros.filter(h => h.tipo === 'tirador'); assert.ok(Math.abs(Math.abs(t[0].v - t[1].v) - 160) < 1e-9);
  const TT = tarifaDe(T0, a), f = despiece(r.piezas, K, TT), m = optimizar(f, TT), c = coste(m, cantos(f, TT), r.herrajes, TT, 100);
  assert.ok(Math.abs(c.tableros - m.reduce((s, x) => s + x.coste, 0) * 0.8) < 1e-6); assert.ok(Math.abs(c.servicios.mecanizado - 10) < 1e-9); assert.ok(Math.abs(c.total - c.base * 1.5) < 1e-6);
  assert.equal(c.herr, 3 * r.herrajes.Tirador); assert.deepEqual(c.sinPrecio, ['herrajes']);
});
test('cualquier ajuste admitido deja los taladros dentro de la pieza', () => {
  for (const x of [0, 1e9]) for (const fondo of [350, 600]) { const a = sanearAjustes(Object.fromEntries(['CAZOLETA_EJE', 'CAZOLETA_PROF', 'BISAGRA_EXTREMO', 'LINEA_HERRAJE', 'GUIA_LADO', 'GUIA_1', 'GUIA_2', 'TIRADOR'].map(k => [k, x]))), r = construir(sanear({ ...porDefecto(), fondo }, K), K, a);
    for (const p of r.piezas) for (const h of p.taladros) assert.ok(h.u >= h.d / 2 && h.v >= h.d / 2 && h.u <= p.U - h.d / 2 && h.v <= p.V - h.d / 2, `${p.nombre} ${h.tipo} ${h.u};${h.v} de ${p.U}×${p.V}`); }
});
test('las dos páginas llevan la versión de los archivos actuales (node version.mjs)', async () => {
  const { conVersion, PAGINAS } = await import('../version.mjs'), { readFileSync } = await import('node:fs');
  for (const p of PAGINAS) assert.equal(readFileSync(new URL('../' + p, import.meta.url), 'utf8'), conVersion(p));
});

test('cada cota se puede editar y el mueble queda en esa medida', () => {
  const cols = [porDefecto().columnas[0], porDefecto().columnas[1], { ancho: null, puerta: 'ninguna', secciones: [{ t: 'baldas', n: 3, fijas: true, alto: null }, { t: 'cajones', n: 1, ext: true, alto: 250 }] }];
  for (const base of [{ ancho: 2200, columnas: cols }, { ancho: 700, columnas: [{ ancho: null, puerta: 'izquierda', secciones: [{ t: 'baldas', n: 2, alto: null }] }] }, { ancho: 900, columnas: [{ ancho: null, puerta: 'ninguna', secciones: [{ t: 'cajones', n: 4, ext: true, alto: null }] }] }]) {
    const { e, r } = hacer(base); assert.ok(r.cotas.some(c => c.n === 3));
    for (const c of r.cotas) for (const d of [-20, 24]) {
      const n = sanear(editarCota(e, r, c.k, c.v + d), K), q = construir(n, K), z = q.cotas.find(x => x.k === c.k); assert.deepEqual(errores(q), [], c.k); sinChoques(q);
      const reg = c.k.startsWith('int') && c.nombre.startsWith('Hueco') && !n.columnas[+c.k.split('-')[1]].secciones[+c.k.split('-')[2]].fijas;
      assert.ok(Math.abs(z.v - (c.v + d)) < (reg ? 33 : 0.05), `${c.k}: pedí ${c.v + d}, queda ${z.v}`);
      const otras = ['ancho', 'alto', 'fondo'].filter(k => k !== c.k); if (e.columnas.length > 1) for (const k of otras) assert.equal(n[k], e[k], `${c.k} no debe cambiar ${k}`);
    }
  }
});
test('cota vacía vuelve a automático; ediciones encadenadas conservan las anteriores', () => {
  let { e, r } = hacer({}); const pon = (k, v) => { e = sanear(editarCota(e, r, k, v), K); r = construir(e, K); }, ver = k => r.cotas.find(c => c.k === k);
  pon('int-1-0-0', 150); pon('int-1-0-2', 250); assert.ok(Math.abs(ver('int-1-0-0').v - 150) < .05 && Math.abs(ver('int-1-0-2').v - 250) < .05); assert.equal(ver('int-1-0-0').fija, true);
  pon('int-1-0-0', null); pon('int-1-0-2', null); assert.equal(e.columnas[1].secciones[0].h, undefined);
  pon('col-0', 600); assert.equal(e.columnas[0].ancho, 600); pon('col-1', 700); assert.equal(e.columnas[0].ancho, null); assert.equal(e.ancho, 1580);
});

const linea = (m, uds = 1) => ({ ...nuevaLinea(sanear({ ...porDefecto(), ...m }, K), K), uds });
const AJ0 = sanearAjustes(null);
test('presupuesto: el corte conjunto lleva todas las piezas, sin solapes, y nunca sale peor que por separado', () => {
  const col = porDefecto().columnas, casos = [[linea({}, 3)], [linea({}), linea({ ancho: 900, columnas: [col[1]] }, 2), linea({ alto: 2400, ancho: 1200 })], [linea({}), linea({ mat: { ...porDefecto().mat, frente: { d: 'nogal-slow', g: 19 } } })]];
  for (const lineas of casos) for (const aj of [AJ0, sanearAjustes({ dto: 30, recargo: 40, montaje: 50, taladro: .1, cortePlancha: 25 })]) {
    const TT = tarifaDe(T0, aj), q = calcularPresupuesto(sanearPresupuesto({ lineas }, K), K, aj, TT), uds = lineas.reduce((s, l) => s + l.uds, 0);
    assert.equal(q.muebles, uds); assert.ok(q.lineas.every(l => !l.malo));
    const ids = q.mats.flatMap(m => m.planchas.flatMap(p => p.piezas.map(z => z.p.id))), esp = q.lineas.reduce((s, l) => s + l.uds * l.res.piezas.length, 0); assert.equal(ids.length, esp); assert.equal(new Set(ids).size, esp);
    for (const m of q.mats) for (const pl of m.planchas) { assert.ok(m.dec.gruesos[m.grueso].some(f => f[0] === pl.formato[0] && f[1] === pl.formato[1] && f[2] === pl.eur)); pl.piezas.forEach((a, i) => {
      assert.equal(a.fila.dec.id, m.dec.id); assert.ok(a.fila.piezas.includes(a.p)); const w = a.girada ? [a.a, a.l] : [a.l, a.a]; assert.deepEqual(w, [a.fila.corteL, a.fila.corteA]); if (m.dec.veta) assert.ok(!a.girada);
      assert.ok(a.x + a.l <= pl.formato[0] - 20 + .01 && a.y + a.a <= pl.formato[1] - 20 + .01); pl.piezas.slice(i + 1).forEach(b => assert.ok(a.x + a.l + 3.9 <= b.x || b.x + b.l + 3.9 <= a.x || a.y + a.a + 3.9 <= b.y || b.y + b.a + 3.9 <= a.y)); }); }
    assert.ok(q.ahorro.eur >= -1e-6, `ahorro ${q.ahorro.eur}`); assert.ok(Math.abs(q.lineas.reduce((s, l) => s + l.importe, 0) - q.C.total) < .006);
    assert.equal(q.herrajes.Tirador, q.lineas.reduce((s, l) => s + l.uds * (l.res.herrajes.Tirador || 0), 0)); assert.match(dxfCorte(q.mats, 10), /EOF\n$/);
    if (aj.montaje) assert.equal(q.C.servicios.montaje, 50 * uds);
  }
});
test('presupuesto: una línea imposible se aparta y no se suma', () => {
  const q = calcularPresupuesto(sanearPresupuesto({ lineas: [linea({}), linea({ ancho: 4000 })] }, K), K, AJ0, T), s = calcularPresupuesto(sanearPresupuesto({ lineas: [linea({})] }, K), K, AJ0, T);
  assert.ok(q.lineas[1].malo); assert.equal(q.muebles, 1); assert.ok(Math.abs(q.C.total - s.C.total) < 1e-6);
});
test('presupuesto: datos absurdos, céntimos exactos y CSV sin fórmulas', () => {
  for (const x of [null, 3, { lineas: 5 }, { lineas: [null, {}, { e: { columnas: 'x' } }] }]) assert.deepEqual(sanearPresupuesto(x, K).lineas, []);
  const r = sanearPresupuesto({ lineas: [{ ...linea({}), id: 'aaaa', uds: 1e9 }, { ...linea({}), id: 'aaaa', uds: -3, nombre: '' }] }, K); assert.equal(r.lineas[0].uds, 50); assert.equal(r.lineas[1].uds, 1); assert.notEqual(r.lineas[0].id, r.lineas[1].id); assert.ok(r.lineas[1].nombre);
  const v = repartirEuros(100, [1, 1, 1]); assert.equal(Math.round(v.reduce((a, b) => a + b, 0) * 100), 10000);
  const l = { ...linea({}), nombre: '=SUMA(A1)' }, q = calcularPresupuesto(sanearPresupuesto({ lineas: [l] }, K), K, AJ0, T); q.filas.forEach(f => { f.mueble = l.nombre; }); assert.match(csvDespiece(q.filas, q.herrajes, T, true), /"'=SUMA/);
});
test('base e IVA suman el total al céntimo', () => { for (let i = 0; i < 3000; i++) { const t = totales(i * 1.2345, .21); assert.equal(Math.round(t.base * 100) + Math.round(t.iva * 100), Math.round(t.total * 100)); } });

test('etiquetas: una por pieza, dentro de la hoja, sin pisarse y sin espejo', () => {
  const q = calcularPresupuesto(sanearPresupuesto({ lineas: [linea({}, 2), linea({ ancho: 1200 })] }, K), K, AJ0, T), n = q.filas.reduce((s, f) => s + f.piezas.length, 0);
  const nums = q.mats.flatMap(m => m.planchas.map(p => p.num)); assert.deepEqual(nums, nums.map((_, i) => i + 1));
  for (const orden of ['plancha', 'armario']) { const l = listaEtiquetas(q.mats, orden); assert.equal(l.length, n); assert.equal(new Set(l.map(e => e.p.id)).size, n); for (const e of l) assert.ok(q.mats.some(m => m.planchas.some(p => p.num === e.plancha && p.piezas.some(z => z.p === e.p)))); }
  assert.equal(listaEtiquetas(q.mats, 'armario', 'A2').length, q.lineas[1].res.piezas.length);
  for (const formato of Object.keys(FORMATOS)) for (const inicio of [1, 5, 999]) { const g = paginar(listaEtiquetas(q.mats), sanearEtq({ formato }), inicio); assert.equal(g.hojas.flat().length, n);
    for (const h of g.hojas) h.forEach((a, i) => { assert.ok(a.x >= 0 && a.y >= 0 && a.x + a.w <= g.w + .01 && a.y + a.h <= g.h + .01, formato); h.slice(i + 1).forEach(b => assert.ok(a.x + a.w <= b.x + .01 || b.x + b.w <= a.x + .01 || a.y + a.h <= b.y + .01 || b.y + b.h <= a.y + .01)); }); }
  // recorrido antihorario por la cara A (u0 → v0 → u1 → v1) igual en la pieza y en el dibujo: no hay espejo
  for (const f of q.filas) { const d = ladosDibujo(f), c = ['izq', 'abajo', 'der', 'arriba'].map(k => f.codigos[d[k]]), o = ['u0', 'v0', 'u1', 'v1'], i = o.indexOf(c[0]); assert.deepEqual(c, [0, 1, 2, 3].map(k => o[(i + k) % 4])); }
  const e = listaEtiquetas(q.mats)[0]; assert.doesNotMatch(htmlEtiqueta({ e: { ...e, linea: { ref: 'A1', nombre: '<img>', uds: 1 } }, x: 0, y: 0, w: 70, h: 37 }, '<b>'), /<img>|<b>·|undefined|NaN/);
});

test('DXF: contorno cerrado, a medida acabada y visible sobre fondo blanco o negro', () => {
  const { r } = hacer({}), f = despiece(r.piezas, K, T), t = dxfTodo(f), c = dxfCorte(optimizar(f, T), 10), v = [...t.matchAll(/POLYLINE\n8\nCONTORNO\n[\s\S]*?SEQEND/g)].map(m => [...m[0].matchAll(/VERTEX\n8\nCONTORNO\n10\n(.*)\n20\n(.*)\n/g)].map(q => [+q[1], +q[2]]));
  assert.equal(v.length, f.length); v.forEach((q, i) => { const p = f[i].piezas[0]; assert.equal(q.length, 4); assert.ok(Math.abs(q[2][0] - q[0][0] - p.U) < .002 && Math.abs(q[2][1] - q[0][1] - p.V) < .002); });
  for (const x of [t, c]) { const col = [...x.matchAll(/0\nLAYER\n2\n(\w+)\n70\n0\n62\n(\d+)/g)]; assert.ok(col.length > 1); for (const [, n, k] of col) assert.ok(!['0', '2', '7', '9', '255'].includes(k), `${n} en color ${k}`); }
});

test('código corto de cantos: cuenta por medida, ida y vuelta, y no cambia precio ni corte', async () => {
  const { codigoCorto, ladosDeCodigo, CODIGOS, medidas } = await import('../js/despiece.js'), A = { largo: 800, ancho: 500 }, B = { largo: 150, ancho: 800 };   // B: veta en el lado corto
  for (const [cod, a, b] of [[[], 'Ts', 'Ts'], [['L1'], '1L', '1c'], [['L1', 'L2'], '2L', '2c'], [['A2'], '1c', '1L'], [['A1', 'A2'], '2c', '2L'], [['L1', 'L2', 'A1', 'A2'], '4c', '4c'], [['L1', 'A1'], '1L+1c', '1L+1c'], [['L1', 'L2', 'A1'], '2L+1c', '1L+2c']]) { assert.equal(codigoCorto(cod, A), a); assert.equal(codigoCorto(cod, B), b); }
  const T2 = { ...T, codCantos: 'corto' }, { r } = hacer({}), f1 = despiece(r.piezas, K, T), f2 = despiece(r.piezas, K, T2);
  assert.deepEqual(f1.map(f => [f.corteL, f.corteA]), f2.map(f => [f.corteL, f.corteA])); assert.equal(cantos(f1, T).reduce((s, c) => s + c.ml, 0), cantos(f2, T2).reduce((s, c) => s + c.ml, 0));
  for (const p of r.piezas) for (const c of Object.keys(CODIGOS)) { const m = medidas(p, K.find(d => d.id === p.dec), 1), l = ladosDeCodigo(c, p, m); assert.equal(new Set(l).size, l.length); assert.equal(codigoCorto(Object.keys(m.codigos).filter(k => l.includes(m.codigos[k])), m), c); }
  const p = r.piezas.find(q => q.grupo === 'lateral'), m = medidas(p, K.find(d => d.id === p.dec), 1); assert.deepEqual(ladosDeCodigo('1L', { ...p, cantos: ['u0'] }, m), ['u0']); assert.deepEqual(ladosDeCodigo('1L', { ...p, cantos: [] }, m), ['u1']);
  assert.match(csvDespiece(f2, {}, T2), /"Cantos";"Lados con canto"[\s\S]*"1L";"delantero"/); assert.match(dxfTodo(f2), /cantos: 4c/); assert.doesNotMatch(dxfTodo(f1), /cantos: 4c/);
});

test('retales: nunca encarece, no se pisan, respetan veta y existencias, y el ciclo cortar/deshacer cuadra', async () => {
  const { sanearAlmacen, cortar, deshacer, anadir, almacenACsv, csvAAlmacen } = await import('../js/almacen.js'), { firmaCorte } = await import('../js/presupuesto.js');
  const T5 = { ...T, refiloRetal: 5, valorRetal: 0 }, P = sanearPresupuesto({ lineas: [linea({}, 2), linea({ ancho: 1200 })] }, K), q0 = calcularPresupuesto(P, K, AJ0, T5), e = P.lineas[0].e; let h = 7, visto = 0; const az = () => ((h = Math.imul(h ^ h >>> 15, 2246822507) + 0x9e3779b9 | 0) >>> 0) / 2 ** 32;
  for (let v = 0; v < 6; v++) {
    const T6 = v === 5 ? { ...T5, valorRetal: 60 } : T5, A = sanearAlmacen({ retales: Array.from({ length: [1, 6, 20, 60, 40, 40][v] }, (_, i) => { const r = ['cuerpo', 'frente', 'cajon', 'trasera'][i % 4]; return { dec: e.mat[r].d, grueso: e.mat[r].g, largo: 250 + az() * 2000, ancho: 200 + az() * 900, uds: 1 + i % 3 }; }) });
    const q = calcularPresupuesto(P, K, AJ0, T6, A.retales), usos = new Map(); visto += q.usados.length;
    assert.ok(q.C.total <= q0.C.total + .001); assert.ok(Math.abs(q0.C.total - q.C.total - q.porRetal.eur) < .01); assert.ok(Math.abs(q.lineas.reduce((s, l) => s + l.importe, 0) - q.C.total) < .006);
    assert.equal(new Set(q.mats.flatMap(m => m.planchas.flatMap(p => p.piezas.map(z => z.p.id)))).size, q.filas.reduce((s, f) => s + f.piezas.length, 0));
    for (const m of q.mats) for (const p of m.planchas) {
      const rf = p.refilo ?? T.refilo, k = T.kerf; if (p.retal) { usos.set(p.retal.id, (usos.get(p.retal.id) || 0) + 1); assert.equal(p.retal.dec, m.dec.id); assert.equal(p.retal.grueso, m.grueso); }
      p.piezas.forEach((a, i) => { assert.ok(a.x >= 0 && a.y >= 0 && a.x + a.l <= p.formato[0] - 2 * rf + .01 && a.y + a.a <= p.formato[1] - 2 * rf + .01); if (m.dec.veta) assert.equal(a.girada, false); assert.deepEqual([a.l, a.a], a.girada ? [a.fila.corteA, a.fila.corteL] : [a.fila.corteL, a.fila.corteA]);
        for (const b of p.piezas.slice(i + 1)) assert.ok(a.x + a.l + k <= b.x + .01 || b.x + b.l + k <= a.x + .01 || a.y + a.a + k <= b.y + .01 || b.y + b.a + k <= a.y + .01); });
      for (const r of p.libres) for (const a of p.piezas) assert.ok(a.x + a.l <= r.x + .01 || r.x + r.l <= a.x + .01 || a.y + a.a <= r.y + .01 || r.y + r.a <= a.y + .01);
    }
    for (const [id, n] of usos) assert.ok(n <= A.retales.find(r => r.id === id).uds);
    const c = cortar(A, q.usados, q.sobrantes.map(s => ({ dec: s.dec.id, nombre: s.dec.nombre, grueso: s.grueso, largo: s.l, ancho: s.a, uds: 1, sitio: '' }))), n = X => X.retales.reduce((s, r) => s + r.uds, 0), orden = X => X.retales.map(r => [r.id, r.uds, r.largo]).sort((a, b) => a[0] - b[0]);
    assert.equal(n(c.almacen), n(A) - q.usados.length + q.sobrantes.length); const d = deshacer(c.almacen, c); assert.equal(d.faltan, 0); assert.deepEqual(orden(d.almacen), orden(A));
    const P2 = sanearPresupuesto(JSON.parse(JSON.stringify({ ...P, corte: { fecha: 'x', firma: 'y', stock: A.retales, uso: c.uso, dejo: c.dejo } })), K); assert.equal(firmaCorte(calcularPresupuesto(P2, K, AJ0, T6, P2.corte.stock).mats), firmaCorte(q.mats));
  }
  assert.ok(visto > 0);
  const A = sanearAlmacen({}); assert.deepEqual(anadir(A, [{ dec: K[0].id, nombre: K[0].nombre, grueso: +Object.keys(K[0].gruesos)[0], largo: 900, ancho: 400, uds: 2, sitio: '=2+3; "a"' }, { dec: K[0].id, nombre: K[0].nombre, grueso: +Object.keys(K[0].gruesos)[0], largo: 900, ancho: 400, uds: 1, sitio: '=2+3; "a"' }]), [1, 1]);
  const v = csvAAlmacen(almacenACsv(A), K); assert.deepEqual(v.errores, []); assert.deepEqual(v.almacen.retales, A.retales); assert.equal(cortar(A, [{ id: 9 }], []), null);
  assert.ok(csvAAlmacen('acabado;grueso;largo;ancho\nNo existe;19;900;400', K).errores.length); assert.equal(anadir(A, [{ dec: K[0].id, grueso: 19, largo: 'x', ancho: 4 }]), null);
});

// --- Correderas, LED y remates ---
const dentro = r => { for (const p of r.piezas) p.pos.forEach((v, i) => assert.ok(v >= -0.01 && v + p.dim[i] <= [r.W, r.H, r.D][i] + 0.01, `${p.nombre} se sale: ${v}+${p.dim[i]}`)); };
const taladrosBien = r => { for (const p of r.piezas) { for (const h of p.taladros) assert.ok(h.u - h.d / 2 >= -.01 && h.v - h.d / 2 >= -.01 && h.u + h.d / 2 <= p.U + .01 && h.v + h.d / 2 <= p.V + .01, `${p.nombre} ${h.tipo}`); for (const q of p.ranuras) { const [u, v, a, b] = rectRanura(p, q); assert.ok(a > 0 && b > 0 && u >= -.01 && v >= -.01 && u + a <= p.U + .01 && v + b <= p.V + .01, `${p.nombre} ranura ${q.tipo}`); } } };
test('correderas: cubren todo el frente, no se tocan entre sí y el cajón se puede sacar', () => {
  for (const [n, ancho] of [[2, 1580], [3, 2400], [4, 2700]]) {
    const { r } = hacer({ corredera: n, ancho }), ho = r.piezas.filter(p => p.corre).sort((a, b) => a.pos[0] - b.pos[0]); assert.equal(ho.length, n); sinChoques(r); dentro(r); taladrosBien(r);
    assert.ok(Math.abs(ho[0].pos[0]) < .01 && Math.abs(ho.at(-1).pos[0] + ho.at(-1).U - ancho) < .01);
    for (let i = 1; i < n; i++) { const s = ho[i - 1].pos[0] + ho[i - 1].U - ho[i].pos[0]; assert.ok(Math.abs(s - (ho[i].pos[2] === ho[i - 1].pos[2] ? -3 : 30)) < .01, `${n} hojas, unión ${i}: ${s}`); }
    for (const p of ho) { const x = p.pos[0] + p.corre.dx; assert.ok(x >= -.01 && x + p.U <= ancho + .01, `${p.nombre} se sale al abrir`); }
    assert.ok(!r.piezas.some(p => p.bisagra)); assert.ok(!r.accesorios.some(a => a.t === 'tirador')); assert.equal(r.piezas.find(p => p.id === 'techo').pos[1], r.H - 19 - 60);
  }
  assert.deepEqual(errores(hacer({ corredera: 2 }).r), []);
  const col = s => ({ ancho: null, puerta: 'ninguna', secciones: [s] }), tres = hacer({ corredera: 2, ancho: 2100, columnas: [col({ t: 'baldas', n: 3 }), col({ t: 'cajones', n: 4 }), col({ t: 'baldas', n: 3 })] }).r;
  assert.ok(errores(tres).some(t => /no hay forma de dejarlo libre/.test(t)), 'cajón central tras dos hojas');
});
test('LED: ranura, canal, taladro de cable y baldas por detrás de la luz', () => {
  const { r } = hacer({ led: { donde: 'laterales', pos: 8 } }); assert.deepEqual(errores(r), []); sinChoques(r); taladrosBien(r);
  for (const id of ['lat-i', 'lat-d']) { const p = r.piezas.find(q => q.id === id), l = p.ranuras.filter(q => q.tipo === 'led'); assert.equal(l.length, 1); assert.ok(Math.abs(p.U - l[0].pos - l[0].ancho - 8) < .01, 'a 8 mm del frente'); assert.equal(l[0].cara, p.cara); }
  assert.equal(r.piezas.filter(p => p.grupo === 'trasera').flatMap(p => p.taladros).filter(h => h.tipo === 'cable').length, 2);
  for (const a of r.accesorios.filter(q => q.t === 'led')) for (const p of r.piezas.filter(q => q.grupo === 'balda' && q.pos[1] > a.y[0] && q.pos[1] < a.y[1] && Math.min(Math.abs(q.pos[0] - a.x), Math.abs(q.pos[0] + q.U - a.x)) < 2)) assert.ok(p.pos[2] + p.V < a.z - 17.1 / 2 - 3, `${p.nombre} corta la luz`);
  const ml = r.accesorios.filter(a => a.t === 'led').reduce((s, a) => s + a.y[1] - a.y[0], 0) / 1000; assert.ok(Math.abs(r.herrajes['Tira LED (m)'] - ml) < 1e-9);
  assert.match(dxfTodo(despiece(r.piezas, K, T)), /LED_A17_1_P7_CARA_A/);
  assert.ok(errores(hacer({ led: { donde: 'laterales', pos: 25 } }).r).some(t => /la luz pisa/.test(t)), 'encima de las bisagras');
  assert.ok(errores(hacer({ led: { donde: 'todos', pos: 8 }, mat: { ...porDefecto().mat, cuerpo: { d: 'blanco-soft-3', g: 16 } } }).r).some(t => /solo quedan 2 mm/.test(t)));
});
test('remates: dentro de la medida total y con el cuerpo más pequeño', () => {
  const { e, r } = hacer({ ancho: 2000, alto: 2500, remates: { izq: 50, der: 80, sup: 120 } }); assert.deepEqual(errores(r), []); sinChoques(r); dentro(r); assert.deepEqual([r.W, r.H], [2000, 2500]);
  assert.equal(r.piezas.find(p => p.id === 'lat-i').pos[0], 50); assert.equal(r.piezas.find(p => p.id === 'lat-d').pos[0] + 19, 1920); assert.equal(r.piezas.find(p => p.id === 'lat-i').V, 2380);
  for (const k of ['remate-izq', 'remate-der', 'remate-sup', 'ancho', 'alto', 'col-0', 'sec-0-0']) { const c = r.cotas.find(q => q.k === k), q = construir(sanear(editarCota(e, r, k, c.v + 20), K), K); assert.ok(Math.abs(q.cotas.find(x => x.k === k).v - c.v - 20) < .05, k); }
  assert.deepEqual(sanear({ ...porDefecto(), remates: { izq: 5, der: -3, sup: 'x' } }, K).remates, { izq: 30, der: 0, sup: 0 });
});
test('mezclas al azar de correderas, LED y remates: sin interferencias ni taladros fuera', () => {
  let s = 11, bien = 0; const az = n => (s = (s * 16807) % 2147483647) % n;
  for (let i = 0; i < 600; i++) {
    const e = sanear({ ancho: 900 + az(3000), alto: 1200 + az(1500), fondo: 450 + az(300), techo: ['entre', 'sobre'][az(2)], trasera: ['ranura', 'superpuesta', 'sin'][az(3)], union: Object.keys(UNIONES)[az(3)], zocalo: { alto: az(150), tipo: ['lateral', 'patas'][az(2)], retranqueo: az(60) },
      corredera: [0, 2, 3, 4][az(4)], led: { donde: ['no', 'laterales', 'todos'][az(3)], lado: ['ambos', 'izq', 'der'][az(3)], pos: 6 + az(120) }, remates: { izq: az(2) * az(150), der: az(2) * az(150), sup: az(2) * az(200) },
      columnas: Array.from({ length: 1 + az(4) }, () => ({ ancho: null, puerta: ['ninguna', 'izquierda', 'derecha', 'doble'][az(4)], secciones: Array.from({ length: 1 + az(3) }, () => ({ t: ['vacio', 'baldas', 'cajones', 'barra'][az(4)], n: 1 + az(4), ext: !!az(2), fijas: !!az(2) })) })) }, K);
    const r = construir(e, K); assert.deepEqual(sanear(e, K), e); if (errores(r).length) continue; bien++;
    try { sinChoques(r); dentro(r); taladrosBien(r); optimizar(despiece(r.piezas, K, T), T); } catch (x) { x.message += ' ' + JSON.stringify(e); throw x; }
  }
  assert.ok(bien > 150, `solo ${bien} válidos`);
});
test('LED en un solo lado', () => {
  const luces = led => { const { r } = hacer({ led: { pos: 8, ...led } }); sinChoques(r); taladrosBien(r); return { r, con: r.piezas.filter(p => p.ranuras.some(q => q.tipo === 'led')).map(p => p.id), l: r.accesorios.filter(a => a.t === 'led') }; };
  assert.deepEqual(luces({ donde: 'laterales', lado: 'izq' }).con, ['lat-i']); assert.deepEqual(luces({ donde: 'laterales', lado: 'der' }).con, ['lat-d']); assert.deepEqual(luces({ donde: 'laterales' }).con, ['lat-i', 'lat-d'], 'los diseños de antes siguen igual');
  const dos = luces({ donde: 'todos' }), i = luces({ donde: 'todos', lado: 'izq' }), d = luces({ donde: 'todos', lado: 'der' }); assert.ok(i.l.every(a => a.cara === 1) && d.l.every(a => a.cara === -1)); assert.equal(i.l.length + d.l.length, dos.l.length); assert.ok(!i.con.includes('lat-d') && !d.con.includes('lat-i'));
  const ml = x => x.r.herrajes['Tira LED (m)']; assert.ok(Math.abs(ml(i) + ml(d) - ml(dos)) < 1e-9, 'se cobran solo los metros que lleva');
});

test('borrar piezas: se van sus taladros y herrajes, y se avisa de lo que se queda suelto', () => {
  const sin = (...ids) => { let e = sanear(porDefecto(), K); for (const id of ids) e = borrarPieza(e, id); e = sanear(e, K); assert.deepEqual(sanear(e, K), e); return construir(e, K); }, r0 = sin(), nT = (r, id, t) => r.piezas.find(p => p.id === id).taladros.filter(h => h.tipo === t).length, av = r => r.avisos.filter(a => a.nivel === 'aviso').map(a => a.t).join(' ');
  let r = sin('c2-s1-k2'); assert.deepEqual(r.borradas, [{ id: 'c2-s1-k2', nombre: 'Cajón C2.1.2' }]); assert.ok(!r.piezas.some(p => p.movil === 'c2-s1-k2')); assert.equal(nT(r0, 'lat-d', 'guía') - nT(r, 'lat-d', 'guía'), 2); assert.equal(r0.herrajes['Tirador'] - r.herrajes['Tirador'], 1);
  r = sin('c1-f1'); assert.ok(nT(r, 'lat-i', 'confirmat') < nT(r0, 'lat-i', 'confirmat'));
  r = sin('c1-p1-i'); assert.equal(nT(r, 'lat-i', 'base bisagra'), 0); assert.equal(r.accesorios.filter(a => a.puerta === 'c1-p1-i').length, 0);
  r = sin('trasera'); assert.ok(r.piezas.filter(p => p.grupo === 'lateral').every(p => !p.ranuras.length)); assert.match(av(r), /quien lo escuadre/);
  r = sin('lat-i'); assert.match(av(r), /Sin «Lateral izquierdo» se quedan sin sujeción.*Base.*Puerta C1/); assert.match(av(r), /cuerpo queda abierto/); assert.deepEqual(errores(r), []);
  assert.match(av(sin('div-1')), /Sin «División 1»/); assert.ok(errores(sin(...r0.piezas.map(p => p.id))).some(t => /todas las piezas/.test(t)));
  assert.deepEqual(borrarPieza(borrarPieza(porDefecto(), 'base'), 'base', false), porDefecto()); assert.deepEqual(sanear({ ...porDefecto(), piezas: { base: { quita: 'x' } } }, K).piezas, {});
});
test('borrar cualquier pieza en mezclas al azar: nada se mueve, nada queda taladrado para ella', () => {
  let s = 5, bien = 0; const az = n => (s = (s * 16807) % 2147483647) % n;
  for (let i = 0; i < 700; i++) {
    const e = sanear({ ancho: 900 + az(3000), alto: 1200 + az(1500), fondo: 450 + az(300), techo: ['entre', 'sobre'][az(2)], trasera: ['ranura', 'superpuesta', 'sin'][az(3)], union: Object.keys(UNIONES)[az(3)], zocalo: { alto: az(150), tipo: ['lateral', 'patas'][az(2)], retranqueo: az(60) },
      corredera: [0, 0, 2, 3, 4][az(5)], led: { donde: ['no', 'laterales', 'todos'][az(3)], lado: ['ambos', 'izq', 'der'][az(3)], pos: 6 + az(120) }, remates: { izq: az(2) * az(150), der: az(2) * az(150), sup: az(2) * az(200) },
      columnas: Array.from({ length: 1 + az(4) }, () => ({ ancho: null, puerta: ['ninguna', 'izquierda', 'derecha', 'doble'][az(4)], secciones: Array.from({ length: 1 + az(3) }, () => ({ t: ['vacio', 'baldas', 'cajones', 'barra'][az(4)], n: 1 + az(4), ext: !!az(2), fijas: !!az(2) })) })) }, K);
    const r0 = construir(e, K); if (errores(r0).length || !r0.piezas.length) continue; bien++;
    let e1 = e; for (let k = 1 + az(4); k--;) { const p = r0.piezas[az(r0.piezas.length)]; e1 = borrarPieza(e1, p.movil || p.id); } e1 = sanear(e1, K); const r = construir(e1, K);
    try {
      assert.ok(r.borradas.length); assert.deepEqual(errores(r), []); sinChoques(r); taladrosBien(r); optimizar(despiece(r.piezas, K, T), T); const m0 = new Map(r0.piezas.map(p => [p.id, p])), fuera = id => e1.piezas[id]?.quita;
      for (const p of r.piezas) { const q = m0.get(p.id); assert.ok(q && !fuera(p.id) && !fuera(p.movil), p.id); assert.deepEqual([p.pos, p.dim, p.cantos], [q.pos, q.dim, q.cantos]); }
      for (const k in r.herrajes) if (!/Excéntrica|Espiga|confirmat|Tirafondo/.test(k)) assert.ok(r.herrajes[k] <= (r0.herrajes[k] || 0) + 1e-9 && r.herrajes[k] > 0, k);
      const bis = r.piezas.flatMap(p => p.taladros).filter(h => h.tipo === 'cazoleta').length, hb = Object.entries(r.herrajes).filter(([k]) => /^Bisagra/.test(k)).reduce((a, [, n]) => a + n, 0); assert.equal(bis, hb);
      for (const a of r.accesorios) if (a.puerta) assert.ok(r.piezas.some(p => p.id === a.puerta));
      const cant = new Map(); for (const p of r.piezas) for (const h of p.cantosTal) cant.set(h.tipo, (cant.get(h.tipo) || 0) + 1); if (e.union === 'confirmat' && !r.mixta) assert.equal(cant.get('confirmat') || 0, r.herrajes['Tornillo confirmat 7×50'] || 0);
    } catch (x) { x.message += ' ' + JSON.stringify(e1); throw x; }
  }
  assert.ok(bien > 150, `solo ${bien} válidos`);
});
test('las piezas borradas siguen a su columna y su sección', () => {
  const col = (...s) => ({ ancho: null, puerta: 'ninguna', secciones: s }), hacerE = () => sanear({ ...porDefecto(), columnas: [col({ t: 'baldas', n: 3 }, { t: 'cajones', n: 2 }), col({ t: 'vacio' }), col({ t: 'baldas', n: 4 }, { t: 'vacio' }, { t: 'baldas', n: 2 })], piezas: Object.fromEntries(['base', 'c1-s2-k1', 'c1-f1', 'c3-s1-b4', 'c3-s3-b2', 'c3-f2', 'div-1', 'div-2'].map(k => [k, { quita: true }])) }, K);
  const tras = f => { const e = hacerE(), a = orden(e), m = new Map(); f(e, m); reasignar(e, a, m); return Object.keys(e.piezas).sort().join(' '); };
  assert.equal(tras(() => {}), 'base c1-f1 c1-s2-k1 c3-f2 c3-s1-b4 c3-s3-b2 div-1 div-2');
  assert.equal(tras(e => e.columnas.splice(1, 1)), 'base c1-f1 c1-s2-k1 c2-f2 c2-s1-b4 c2-s3-b2 div-1');
  assert.equal(tras(e => e.columnas.splice(0, 1)), 'base c2-f2 c2-s1-b4 c2-s3-b2 div-1'); assert.equal(tras(e => e.columnas[2].secciones.splice(1, 1)), 'base c1-f1 c1-s2-k1 c3-s1-b4 c3-s2-b2 div-1 div-2');
  assert.equal(tras(e => { const s = e.columnas[2].secciones; [s[0], s[1]] = [s[1], s[0]]; }), 'base c1-f1 c1-s2-k1 c3-f1 c3-s2-b4 c3-s3-b2 div-1 div-2'); assert.equal(tras(e => { e.columnas[2].secciones[0].n = 3; }), 'base c1-f1 c1-s2-k1 c3-f2 c3-s3-b2 div-1 div-2');
  assert.match(tras((e, m) => { const n = structuredClone(e.columnas[0]); m.set(n, e.columnas[0]); e.columnas.splice(1, 0, n); }), /c1-s2-k1 c2-f1 c2-s2-k1 c4-f2/);
});
