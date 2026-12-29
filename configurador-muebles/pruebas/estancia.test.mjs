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
