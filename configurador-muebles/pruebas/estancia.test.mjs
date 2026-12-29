import test from 'node:test'; import assert from 'node:assert/strict';
import * as S from '../js/estancia.js'; import { CATALOGO } from '../config/tarifas.js'; import { sanearAjustes } from '../js/ajustes.js';
S.preparar(CATALOGO, sanearAjustes({}));
const arm = (x = {}, o = {}) => ({ ...S.armarioNuevo({ ...S.disenoNuevo(), ...x }), id: 'o1', ...o }), sala = (objs, x = {}) => S.sanearEstancia({ ancho: 4000, fondo: 4000, techo: 2500, objs, ...x }), hay = (A, r) => S.revisar(A).find(a => r.test(a.t));
test('las plantillas salen sin nada que impida montar', () => {
  for (const k of Object.keys(S.PLANTILLAS)) for (const ancho of [250, 900, 1580, 3000, 5000]) for (const pos of ['izquierda', 'centro', 'derecha']) for (const techo of [2200, 2500, 3500]) { const A = S.plantilla(k, [arm({ ancho })], { pos, techo }), m = S.revisar(A).filter(a => a.malo); assert.deepEqual(m.map(a => a.t), [], `${k} ${ancho} ${pos} ${techo}`); assert.deepEqual(S.sanearEstancia(JSON.parse(JSON.stringify(A))), A); }
});
test('varios armarios en fila y sin pisarse', () => { const A = S.plantilla('vestidor', [arm(), arm({ ancho: 900 }, { id: 'o2' }), arm({ ancho: 600 }, { id: 'o3' })]); assert.equal(A.objs.filter(o => o.t === 'armario').length, 3); assert.ok(!S.revisar(A).some(a => a.malo)); });
test('las cotas miden hasta lo primero que estorba y se pueden fijar', () => {
  const A = sala([arm({}, { x: 2000, z: 300, giro: 0 }), { id: 'o2', t: 'columna', x: 150, z: 150 }]), o = A.objs[0], c = Object.fromEntries(S.cotasDe(o, A).map(q => [q.k, q.v])); assert.deepEqual(c, { x0: 910, x1: 1210, z0: 0, z1: 3400 });
  A.objs[0] = S.ponerCota(o, A, 'x0', 25); assert.equal(S.cotasDe(A.objs[0], A)[0].v, 25); A.objs[0] = S.ponerCota(A.objs[0], A, 'x1', 100); assert.equal(S.cotasDe(A.objs[0], A)[1].v, 100);
  const B = sala([{ id: 'o1', t: 'ventana', p: 'der', s: 2000, w: 1000 }]); B.objs[0] = S.ponerCota(B.objs[0], B, 'a', 300); assert.equal(B.objs[0].s, 800);
});
test('al arrastrar se pega y gira hacia la pared', () => {
  const A = sala([arm({}, { x: 2000, z: 2000 }), { id: 'o2', t: 'columna', x: 150, z: 150 }]), o = A.objs[0]; let n = S.arrastrar(o, A, 350, 2100); assert.equal(n.giro, 90); assert.equal(n.x, 300);
  n = S.arrastrar(o, A, 1130, 320); assert.deepEqual([n.giro, n.z, n.x], [0, 300, 1090]); n = S.arrastrar(o, A, 3990, 3000); assert.equal(n.giro, 270); assert.equal(n.x, 3700); n = S.arrastrar(o, A, 2000, 3990); assert.equal(n.giro, 180); assert.equal(n.z, 3700);
  const v = S.arrastrar({ id: 'v1', t: 'ventana', p: 'fondo', s: 2000, w: 1000, h: 1000, y: 900, d: 0 }, A, 50, 2300); assert.deepEqual([v.p, v.s], ['izq', 2300]);
});
test('avisa de lo que no se puede montar', () => {
  const a = arm({}, { x: 790, z: 300 }); assert.match(hay(sala([a, { id: 'o2', t: 'columna', x: 200, z: 150 }]), /pisan/).t, /300 mm/); assert.ok(hay(sala([a, { id: 'o2', t: 'ventana', p: 'fondo', s: 900 }]), /tapa Ventana/)); assert.ok(!hay(sala([a, { id: 'o2', t: 'ventana', p: 'fondo', s: 900, y: 2090, h: 300 }]), /tapa/)); assert.ok(hay(sala([a], { techo: 2050 }), /techo/).malo); assert.ok(hay(sala([{ ...a, x: 500 }]), /se sale 290 mm/));
  assert.ok(hay(sala([a, { id: 'o2', t: 'viga', x: 2000, z: 200, w: 4000, h: 500 }]), /pisan/)); assert.ok(!hay(sala([a, { id: 'o2', t: 'viga', x: 2000, z: 200, w: 4000, h: 400 }]), /pisan/));
  const d = hay(sala([a, { id: 'o2', t: 'tabique', x: 790, z: 850, w: 1500 }]), /no abre/); assert.match(d.t, /hay 200 hasta Tabique/); assert.ok(!hay(sala([a, { id: 'o2', t: 'tabique', x: 790, z: 1500, w: 1500 }]), /no abre/)); assert.match(hay(sala([a], { fondo: 1000 }), /no abre/).t, /hay 400 hasta la pared/);
  assert.ok(!hay(sala([{ t: 'mesa', x: 2000, z: 2000 }, { t: 'silla', x: 2000, z: 2400 }]), /pisan/)); assert.ok(hay(sala([{ ...a, giro: 270, x: 3700, z: 3000 }, { id: 'o2', t: 'puerta', p: 'der', s: 1800 }]), /chocar|tapa/));
});
test('busca sitio libre', () => { const A = sala([arm({}, { x: 790, z: 300 }), { id: 'o2', t: 'puerta', p: 'der', s: 600 }]), n = S.sitio(arm({}, { id: 'o3' }), A); assert.equal(n.x, 1580 + 790, 'pegado al primero'); A.objs.push({ ...n, id: 'o3' }); assert.ok(!S.revisar(A).some(a => a.malo), JSON.stringify(S.revisar(A))); assert.equal(S.sitio(arm({ ancho: 5000 }, { id: 'o4' }), A), null); });
test('lo que llega de fuera se limpia', () => {
  const A = S.sanearEstancia({ ancho: 'x', techo: 9e9, objs: [null, { t: 'constructor' }, { t: 'armario' }, { t: 'armario', e: {} }, { t: 'cama', x: NaN, giro: -90, c: '"><img>', id: '<b>' }, ...Array(200).fill({ t: 'puf' })] }); assert.equal(A.techo, 4500); assert.equal(A.ancho, 4300); assert.ok(A.objs.length <= 80); assert.equal(A.objs[0].t, 'cama'); assert.equal(A.objs[0].giro, 270); assert.equal(A.objs[0].c, '#f2efe8'); assert.ok(!JSON.stringify(A).includes('<'));
  const m = S.migrar({ sala: 'vestidor', ancho: 5000, techo: 2700, pos: 'derecha', luz: 'noche' }, [arm()]); assert.deepEqual([m.ancho, m.techo, m.luz], [5000, 2700, 'noche']);
});
test('al cambiar de medida sigue contra la pared', () => {
  const A = sala([{ id: 'o1', t: 'columna', x: 3850, z: 150 }, arm({}, { id: 'o2', x: 300, z: 3210, giro: 90 })]); Object.assign(A.objs[0], { w: 450, antes: [300, 300] }); A.objs[1].e = { ...A.objs[1].e, ancho: 2000, fondo: 500 }; const B = S.sanearEstancia(A); assert.deepEqual([B.objs[0].x, B.objs[0].z], [3775, 150]); assert.deepEqual([B.objs[1].x, B.objs[1].z], [250, 3000]); assert.ok(!('antes' in B.objs[0]));
});
test('al cambiar la estancia, lo de la pared que se mueve va con ella', () => { const A = sala([{ id: 'o1', t: 'columna', x: 3850, z: 150 }, { id: 'o2', t: 'columna', x: 150, z: 150 }]), B = S.medirSala(A, 'ancho', 5000); assert.deepEqual(B.objs.map(o => o.x), [4850, 150]); });
test('las cadenas del plano recorren la pared entera sin solaparse', () => {
  const A = sala([arm({}, { x: 790 + 100, z: 300 }), { id: 'o2', t: 'columna', x: 3850, z: 150 }, { id: 'o3', t: 'ventana', p: 'fondo', s: 2000, w: 1000, y: 2100, h: 300 }, { id: 'o4', t: 'columna', x: 1500, z: 2500 }, { id: 'o5', t: 'cama', x: 2500, z: 1040 }]), c = S.cadenas(A, 'fondo');
  assert.equal(c.length, 1 + 1); for (const l of c) { assert.equal(l[0].a, 0); assert.equal(l.at(-1).b, 4000); l.reduce((x, y) => (assert.equal(x.b, y.a), y)); } assert.deepEqual(c[0].map(k => k.b - k.a), [1500, 1000, 1200, 300]); assert.deepEqual(c[1].map(k => k.b - k.a), [100, 1580, 2320]); assert.deepEqual(S.cadenas(A, 'der')[0].map(k => k.b - k.a), [300, 3700]); assert.deepEqual(S.sueltos(A).map(k => [k.id, k.v]), [['o4', 1350], ['o4', 1350]]);
});

// --- Remates de un conjunto ---
import { calcularPresupuesto, sanearPresupuesto, nuevaLinea } from '../js/presupuesto.js'; import { TARIFA } from '../config/tarifas.js'; import { tarifaDe } from '../js/ajustes.js'; import { partir, construirRemates } from '../js/remates.js'; import { sanear, construir } from '../js/modelo.js';
const T3 = { izq: true, der: true, sup: true };
/** Cajas en la estancia: las piezas no se salen, no pisan armarios ni obra, ni se pisan entre ellas. */
function encajan(A, c) {
  const H = { x: c.x, z: c.z, a: c.giro * Math.PI / 180 }, caja = p => ({ n: p.nombre, h: { x: S.aPlanta(H, p.pos[0] + p.dim[0] / 2 - c.res.W / 2, p.pos[2] + p.dim[2] / 2 - c.res.D / 2)[0], z: S.aPlanta(H, p.pos[0] + p.dim[0] / 2 - c.res.W / 2, p.pos[2] + p.dim[2] / 2 - c.res.D / 2)[1], w: p.dim[0] / 2, d: p.dim[2] / 2, a: H.a }, y: [p.pos[1], p.pos[1] + p.dim[1]] }), P = c.res.piezas.map(caja), alto = (p, q) => Math.min(p[1], q[1]) - Math.max(p[0], q[0]) > .2;
  for (const p of P) { const m = S.marco(p.h); assert.ok(m.x0 > -.2 && m.z0 > -.2 && m.x1 < A.ancho + .2 && m.z1 < A.fondo + .2 && p.y[1] <= A.techo + .1, `${p.n} se sale`); for (const o of A.objs) if (!o.p) assert.ok(!alto(p.y, S.alturas(o, A)) || S.solape(p.h, S.huella(o, A)) < .2, `${p.n} pisa ${o.t} ${o.id}`); }
  P.forEach((p, i) => P.slice(i + 1).forEach(q => assert.ok(!alto(p.y, q.y) || S.solape(p.h, q.h) < .2, `${p.n} pisa ${q.n}`)));
}
test('remates de tres armarios juntos, en las cuatro paredes', () => {
  for (const [p, g] of Object.entries(S.GIRO)) {
    const w = [1200, 900, 1000], L = 3200; let s = 40; const inv = p === 'frente' || p === 'izq', objs = w.map((ancho, i) => { const c = s + ancho / 2; s += ancho; const t = inv ? L - c : c, o = arm({ ancho, alto: 2300 }, { id: 'o' + (i + 1), giro: g, ...(p === 'fondo' ? { x: t, z: 300 } : p === 'frente' ? { x: t, z: L - 300 } : p === 'izq' ? { x: 300, z: t } : { x: L - 300, z: L - t }) }); return o; });
    if (p === 'der') objs.forEach(o => { o.z = L - o.z; });
    objs[1].rem = T3; const A = sala(objs, { ancho: L, fondo: L }), l = S.conjuntos(A); assert.equal(l.length, 1); const c = l[0]; assert.equal(c.ids.length, 3, p); assert.deepEqual([c.hueco.izq, c.hueco.der].sort((a, b) => a - b), [40, 60], p); assert.deepEqual(c.hueco.sup, [200, 200]);
    assert.equal(c.e.ancho, L); assert.equal(c.e.alto, 2500); const sup = c.res.piezas.filter(q => /^conj-sup/.test(q.id)); assert.equal(Math.round(sup.reduce((t, q) => t + q.U, 0)), 3100); assert.ok(sup.length > 1, 'no sale de una plancha: se parte'); assert.ok([1200, 900, 1000].some(v => Math.abs(sup[0].U - v) < 1) || Math.abs(sup[0].U - 2100) < 1 || Math.abs(sup[0].U - 1900) < 1, 'la junta cae entre armarios'); encajan(A, c);
  }
});
test('remates: alturas distintas, columna, viga y huecos que no valen', () => {
  const col = { id: 'c1', t: 'columna', x: 150, z: 150, w: 300, d: 700 }, A = sala([{ ...col, z: 350 }, arm({ ancho: 1000, alto: 2300 }, { x: 860, z: 300, rem: T3 }), arm({ ancho: 1000, alto: 2100 }, { id: 'o2', x: 1860, z: 300 }), { id: 'v1', t: 'viga', x: 2160, z: 2000, w: 250, d: 4000, h: 150 }]), c = S.conjuntos(A)[0];
  assert.equal(c.hueco.izq, 60); assert.equal(c.hueco.hasta.izq, 'Columna'); assert.equal(c.hueco.der, 1640); assert.ok(c.avisos.some(t => /Derecha: el hueco es de 1640 mm/.test(t))); assert.equal(c.e.der, null);
  const sup = c.res.piezas.filter(q => /^conj-sup/.test(q.id)).map(q => [Math.round(q.U), Math.round(q.V)]); assert.deepEqual(sup, [[1000, 209], [675, 409], [250, 259], [75, 409]]); encajan(A, c); assert.ok(hay(A, /Remates del conjunto/));
  const B = sala([arm({ ancho: 1000, alto: 2490 }, { x: 500, z: 300, rem: T3 })]); assert.equal(S.conjuntos(B)[0].e, null); assert.ok(hay(B, /el hueco es de 10 mm/));
  const D = sala([arm({}, { x: 890, z: 300, rem: { izq: true } }), arm({}, { id: 'o2', x: 890 + 1580, z: 500 })]); assert.equal(S.conjuntos(D)[0].ids.length, 1, 'frentes que no están a ras no hacen conjunto');
});
test('remates al presupuesto: se cortan con los armarios y no cuentan como mueble', () => {
  const A = sala([arm({ ancho: 1200, alto: 2300 }, { x: 650, z: 300, rem: T3 })], { ancho: 1300 }), c = S.conjuntos(A)[0], aj = sanearAjustes({ montaje: 100, transporte: 0 }), tar = tarifaDe(TARIFA, aj), P = sanearPresupuesto({ lineas: [nuevaLinea(A.objs[0].e, CATALOGO), nuevaLinea(c.e, CATALOGO)] }, CATALOGO); assert.equal(P.lineas.length, 2); assert.deepEqual(P.lineas[1].e, c.e, 'guardar y leer no lo cambia'); assert.match(P.lineas[1].nombre, /^Remates de conjunto/);
  const Q = calcularPresupuesto(P, CATALOGO, aj, tar); assert.deepEqual([Q.muebles, Q.unidades, Q.lineas.filter(l => l.malo).length, Q.C.servicios.montaje], [1, 2, 0, 100]); assert.ok(Q.lineas[1].importe > 0); assert.equal(Math.round(Q.lineas.reduce((s, l) => s + l.importe, 0) * 100), Math.round(Q.C.total * 100));
  for (const x of [{ tipo: 'remates' }, { tipo: 'remates', tramos: [null, { w: 'x', h: -5, t: 1e9 }], izq: { w: 1e9 }, mat: { frente: { d: '<b>' } } }]) { const e = sanear(x, CATALOGO); assert.deepEqual(sanear(e, CATALOGO), e); for (const p of construir(e, CATALOGO).piezas) assert.ok([...p.pos, ...p.dim].every(Number.isFinite) && p.dim.every(v => v > 0), JSON.stringify(p.dim)); }
  assert.deepEqual(partir(0, 5000, 2800, [1500, 2700, 4000]), [0, 2700, 5000]); assert.deepEqual(partir(0, 3000, 2800), [0, 1500, 3000]);
});
test('sobremedida: solo en pared y techo, y solo en lo que se corta', () => {
  const A = sala([arm({ ancho: 1200, alto: 2300 }, { x: 650, z: 300, rem: T3 })], { ancho: 1300 }), e = S.conjuntos(A)[0].e, de = s => Object.fromEntries(construirRemates(e, CATALOGO, { SOBRA: s }).piezas.map(p => [p.id, p])), a = de(0), b = de(10);
  for (const k in a) { assert.deepEqual([a[k].pos, a[k].dim], [b[k].pos, b[k].dim], 'el 3D no cambia'); const d = [b[k].U - a[k].U, b[k].V - a[k].V]; assert.deepEqual(d.map(Math.round), { 'conj-izq': [10, 10], 'conj-der': [10, 10], 'conj-sup': [0, 10] }[k] || [0, 0], k); for (const l of Object.keys(b[k].sobra || {})) assert.ok(!b[k].cantos.includes(l), 'ese canto va crudo'); }
  const sin = S.conjuntos(sala([arm({ ancho: 1200, alto: 2300 }, { x: 650, z: 300, rem: { izq: true } })], { ancho: 1300 }))[0].res.piezas[0]; assert.deepEqual(sin.sobra, { u0: 10 }, 'sin remate de arriba no llega al techo');
  const solo = s => construir(sanear({ ...S.disenoNuevo(), remates: { izq: 60, der: 0, sup: 100 } }, CATALOGO), CATALOGO, { SOBRA: s }).piezas, x = solo(10), y = solo(0); x.forEach((p, i) => { const m = { 'remate-izq': [10, 10], 'remate-sup': [0, 10] }[p.id] || [0, 0]; assert.deepEqual([p.U - y[i].U, p.V - y[i].V].map(Math.round), m, p.id); });
  assert.equal(sanearAjustes({}).SOBRA, 10); assert.equal(sanearAjustes({ SOBRA: 0 }).SOBRA, 0);
});
import { readFileSync } from 'node:fs'; import { afinar, CAMBIOS } from '../js/muestreo.js';
test('el ajuste de luces encaja con el trazador que hay en vendor', () => {
  const v = readFileSync(new URL('../vendor/pathtracer.module.js', import.meta.url), 'utf8'), m = { fragmentShader: v }; assert.equal(afinar(m), true); for (const [, b] of CAMBIOS) assert.ok(m.fragmentShader.includes(b)); assert.equal(m.needsUpdate, true);
  const otro = { fragmentShader: 'void main(){}' }; assert.equal(afinar(otro), false); assert.equal(otro.fragmentShader, 'void main(){}', 'si no encaja, no toca nada'); assert.equal(afinar(undefined), false);
});
