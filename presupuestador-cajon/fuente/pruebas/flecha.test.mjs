// Flecha y cartelas: valores de referencia del repositorio flecha-maxima-de-cajones-multimaterial, límites y precio.
import NUCLEO from '../src/flecha/nucleo.txt';
import { datosFlecha, resolver, motivoNoCalculada, textoMotivos } from '../src/flecha.js';
import { presupuesto } from '../src/precio.js';
import { conCartelasTermico } from '../src/cartelaTermica.js';
import { seccion } from '../src/geometria.js';
(0, eval)(NUCLEO);
const ok = (c, t) => { console.log((c ? 'OK  ' : 'FALLO ') + t); if (!c) process.exitCode = 1; };
const cfg = { ancho: 1500, alto: 1200, apoyoIzq: 80, apoyoDer: 80, P: 250, L: 45, H: 230, testero: 15, material: 'eps_g', pyl: true, pylCapas: 1, pylEspesor: 12.5, pylTipo: 'estandar', marco: 'pvc', revoco: 15, cartelas: 'auto', cantidad: 2 };
const obra = { zona: 'C', entorno: 'IV', altura: 10 }, tar = { materiales: [{ id: 'eps_g', nombre: 'EPS', precio_m3: 110 }], osbInserto_ml: 1, perfilT_ml: 1, angulo_ml: 1, testero_m2: { 15: 18 }, manoObra_ml: 14, fijoUnidad: 25, coeficienteVenta: 1.6, iva: 0.21 };
const rp = c => resolver(datosFlecha({ ...cfg, ...c }, obra, tar), globalThis.FlechaCajon, globalThis.CartelaForjado).resumen;
// Las referencias del repositorio solo cuentan el peso de la placa, no su rigidez
const r = c => { const d = datosFlecha({ ...cfg, ...c }, obra, tar); delete d.modelo.placa; return resolver(d, globalThis.FlechaCajon, globalThis.CartelaForjado).resumen; };
const cerca = (a, b) => Math.abs(a - b) < 0.06;
{ // Placa de yeso como capa resistente: peso, grosor y tipo
  const b = { ancho: 2000, marco: 'alu60', H: 250, cartelas: '0' }, d = datosFlecha({ ...cfg, ...b, pylCapas: 2, pylEspesor: 15, pylTipo: 'acustica' }, obra, tar);
  ok(d.modelo.placa.e === 30 && d.modelo.placa.E === 1500 && d.resistenciaPlaca === 0.75 && d.modelo.revInt === 31 && !datosFlecha({ ...cfg, pyl: false }, obra, tar).modelo.placa, 'la placa entra con su grosor total, su tipo y su peso; sin placa, no entra');
  const s = rp({ ...b, pyl: false }), p = rp(b), g = rp({ ...b, pylCapas: 2 }), solo = r(b);
  ok(cerca(s.dentro, 11.45) && cerca(p.dentro, 8.94) && g.dentro < p.dentro && p.abajoSin < solo.abajoSin && p.placa > 0.3 && p.placa < 0.5 && s.placa === 0, `hueco de 2 m sin cartelas: ${s.dentro.toFixed(1)} mm sin placa, ${p.dentro.toFixed(1)} con 12,5 y ${g.dentro.toFixed(1)} con 2 × 12,5; tracción ${p.placa.toFixed(2)} MPa`);
  const f = rp({ ...b, ancho: 2500 }), c = rp({ ...b, ancho: 2500, cartelas: 'auto' });
  ok(f.motivos.includes('placa') && /se fisuraría/.test(textoMotivos(f, 45)) && c.cumple && c.N === 2, 'si la placa se fisuraría, no cumple y en automático se añaden cartelas'); }
// dentro, abajo con cintas y abajo sin ellas (igual que antes de incluirlas)
for (const [c, N, dentro, abajo, sin] of [[{ ancho: 1000 }, 0, 1.3, 0.12, 0.3], [{}, 0, 6.3, 0.16, 0.9], [{ ancho: 1700 }, 1, 1.2, 0.16, 1.3], [{ ancho: 2000, marco: 'alu60' }, 1, 1.42, 0.16, 2.0], [{ ancho: 2500, marco: 'alu60' }, 2, 1.39, 0.15, 3.5], [{ ancho: 3000, marco: 'alu60' }, 2, 1.73, 0.15, 5.5], [{ marco: 'alu70' }, 0, 2.9, 0.16, 0.9]]) {
  const x = r(c); ok(x.N === N && x.cumple && cerca(x.dentro, dentro) && Math.abs(x.abajo - abajo) < 0.01 && x.carasCinta === 2 && cerca(x.abajoSin, sin), `${JSON.stringify(c)} → ${x.N} cartelas, ${x.cintas.length} cintas, ${x.dentro.toFixed(2)} / ${x.abajo.toFixed(2)} mm (sin cintas ${x.abajoSin.toFixed(2)}), tiro ${x.tiroCinta.toFixed(0)} N`);
  ok(x.tiroCinta > 0 && x.cintas.every((z, i) => i === 0 || Math.abs(z - x.cintas[i - 1] - 800) < 1e-6) && x.cintas[0] <= 800, 'cintas cada 800 mm, a tracción');
}
{ const m = c => { const x = r({ ancho: 2000, marco: 'propio', inerciaMat: 'aluminio', ...c }); return x; }, al = m({ inercia: 9 / 0.7 }), lista = r({ ancho: 2000, marco: 'alu60' });
  ok(al.N === lista.N && Math.abs(al.dentro - lista.dentro) < 1e-6, 'inercia de 12,9 cm⁴ de aluminio = serie de 60 mm');
  const nd = r({ ancho: 2000, marco: 'nd' }), vacia = m({ inercia: 0 }), mal = m({ inercia: 237000 });
  ok([vacia, mal].every(x => x.N === nd.N && x.dentro === nd.dentro), `inercia vacía o fuera de rango: no se cuenta el marco (${nd.N} cartelas)`);
  const EI = (i, t) => datosFlecha({ ...cfg, marco: 'propio', inercia: i, inerciaMat: t }, obra, tar).modelo.EImarco;
  ok(Math.abs(EI(23.7, 'aluminio') - 16.59) < 1e-9 && Math.abs(EI(2, 'acero') - 4.2) < 1e-9 && Math.abs(EI(100, 'madera') - 11) < 1e-9 && EI(10, 'x') === EI(10, 'madera'), 'rigidez = E × inercia; material desconocido, el menos rígido'); }
{ const b = { ancho: 2500, marco: 'alu60' }, x0 = r(b), la = r({ ...b, lamina: 5 }), s = r({ ...b, recSup: 150 }), t = r({ ...b, recSup: 60, recInt: 40, recExt: 40, lamina: 5 });
  ok(la.cumple && la.N === x0.N && la.abajoSin > x0.abajoSin * 1.3 && la.fondo === x0.fondo, `lámina de 5 mm: ${la.N} cartelas, más peso (sin cintas ${la.abajoSin.toFixed(1)} mm)`);
  ok(s.alto === 400 && s.empujeMax === 712.5 && s.traccion > x0.traccion && s.dentro > x0.dentro && s.cumple, `recrecido superior de 150: cartela de ${s.alto} mm, ${s.empuje.toFixed(0)} de ${s.empujeMax} N, ${s.dentro.toFixed(2)} mm`);
  ok(t.N >= x0.N && t.zCartelas.length === t.N && t.cintas.length === x0.cintas.length, `los recrecidos no quitan cartelas ni cintas (${t.N})`); }
const fino = r({ P: 210, L: 25, ancho: 2000 }); ok(!fino.cumple && fino.N === 0 && fino.motivos.includes('pared'), 'pared de 25 mm: no cabe la cartela, revisión técnica');
const una = r({ ancho: 2500, marco: 'alu60', cartelas: '1' }); ok(!una.cumple && una.motivos.join() === 'cartela', `2500 mm con 1 cartela fijada a mano: ${textoMotivos(una, 45)}`);
const grande = r({ ancho: 3000, cartelas: '1' }); ok(!grande.cumple && grande.motivos.includes('cartela') && grande.empuje > grande.empujeMax && grande.traccion < grande.Nrd && Math.abs(grande.Nrd - 10.4) < 0.01, `3000 mm con 1 cartela: ${grande.motivos.join(', ')}, ${grande.traccion.toFixed(1)} / ${grande.Nrd.toFixed(1)} kN`);
{ const { CARTELA: K } = await import('../src/flecha.js'), q = globalThis.CartelaForjado.calcular({ b: K.ancho, d: K.ref.d, t: K.espesor, h: K.ref.h, sep: K.sep });
  ok(['k', 'tension', 'anclaje'].every(i => Math.abs(q[i] / K.ref[i] - 1) < 1e-3), 'la referencia de la cartela coincide con cartela.js'); }
ok(!motivoNoCalculada({ ...cfg, recSup: 20, recInt: 30, lamina: 5 }) && motivoNoCalculada({ ...cfg, premarco: 'x' }) && motivoNoCalculada({ ...cfg, material: 'eps' }) && !motivoNoCalculada(cfg), 'fuera de alcance: no calculada');
{ const s = { U: 0.531, fRsi: 0.829, fRsiMin: 0.7 }, pl = { espesorTotal: 12.5, lambda: 0.25 }, t = conCartelasTermico(s, { L: 45, H: 230, ancho: 2000, N: 2, pl }), h = conCartelasTermico(s, { L: 45, H: 280, ancho: 2000, N: 2, pl });
  ok(Math.abs(t.chi - 0.0234) < 1e-4 && Math.abs(t.U - 0.633) < 1e-3 && t.fRsi === 0.721 && t.cumple && Math.abs(h.chi - 0.0279) < 5e-4 && conCartelasTermico(s, { N: 0 }) === null, `puente térmico puntual: χ ${t.chi.toFixed(4)}, U ${t.U.toFixed(3)}, fRsi ${t.fRsi}`); }
const sec = seccion(cfg), p0 = presupuesto(sec, cfg, tar), p1 = presupuesto(sec, { ...cfg, nCartelas: 2 }, tar), p2 = presupuesto(sec, { ...cfg, nCartelas: 2 }, { ...tar, flecha: { cartela_ud: 10 } });
{ const T = { ...tar, flecha: { cartela_ud: 34.5, cartelaAlta_ud: 39.7, cartelaAltaDesde: 300 } }, u = x => { const c = { ...cfg, nCartelas: 2, ...x }, p = presupuesto(seccion(c), c, T).cartelas; return [p.unidad, p.importe].join('/'); };
  ok(u({}) === '34.5/138' && u({ recSup: 50 }) === '34.5/138' && u({ H: 280 }) === '34.5/138' && u({ recSup: 51 }) === '39.7/158.8' && u({ P: 340, H: 340, grande: true }) === '39.7/158.8', 'cartela de más de 300 mm de alto a 39,70 €; hasta 300 mm, 34,50 €'); }
ok(p1.base === p0.base && p1.cartelas.pendiente && Math.abs(p2.base - p0.base - 40) < 1e-6 && !p2.cartelas.pendiente, 'cartelas: sin precio no se suman; a 10 € suman 40 € en 2 cajones');
