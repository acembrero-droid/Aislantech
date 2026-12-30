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
const r = c => resolver(datosFlecha({ ...cfg, ...c }, obra, tar), globalThis.FlechaCajon, globalThis.CartelaForjado).resumen;
const cerca = (a, b) => Math.abs(a - b) < 0.06;
// dentro, abajo con cintas y abajo sin ellas (igual que antes de incluirlas)
for (const [c, N, dentro, abajo, sin] of [[{ ancho: 1000 }, 0, 1.3, 0.12, 0.3], [{}, 0, 6.3, 0.16, 0.9], [{ ancho: 1700 }, 1, 1.8, 0.16, 1.3], [{ ancho: 2000, marco: 'alu60' }, 2, 1.6, 0.16, 2.0], [{ ancho: 2500, marco: 'alu60' }, 2, 2.2, 0.15, 3.5], [{ ancho: 3000, marco: 'alu60' }, 3, 1.9, 0.15, 5.5], [{ marco: 'alu70' }, 0, 2.9, 0.16, 0.9]]) {
  const x = r(c); ok(x.N === N && x.cumple && cerca(x.dentro, dentro) && Math.abs(x.abajo - abajo) < 0.01 && x.carasCinta === 2 && cerca(x.abajoSin, sin), `${JSON.stringify(c)} → ${x.N} cartelas, ${x.cintas.length} cintas, ${x.dentro.toFixed(2)} / ${x.abajo.toFixed(2)} mm (sin cintas ${x.abajoSin.toFixed(2)}), tiro ${x.tiroCinta.toFixed(0)} N`);
  ok(x.tiroCinta > 0 && x.cintas.every((z, i) => i === 0 || Math.abs(z - x.cintas[i - 1] - 800) < 1e-6) && x.cintas[0] <= 800, 'cintas cada 800 mm, a tracción');
}
const fino = r({ P: 210, L: 25, ancho: 2000 }); ok(!fino.cumple && fino.N === 0 && fino.motivos.includes('pared'), 'pared de 25 mm: no cabe la cartela, revisión técnica');
const una = r({ ancho: 2000, marco: 'alu60', cartelas: '1' }); ok(!una.cumple && una.motivos.join() === 'cartela', `2000 mm con 1 cartela fijada a mano: ${textoMotivos(una, 45)}`);
const grande = r({ ancho: 2500, cartelas: '1' }); ok(!grande.cumple && grande.motivos.includes('cartela') && grande.traccion > grande.Nrd, `2500 mm con 1 cartela: ${grande.motivos.join(', ')}, ${grande.traccion.toFixed(1)} / ${grande.Nrd.toFixed(1)} kN`);
{ const { CARTELA: K } = await import('../src/flecha.js'), q = globalThis.CartelaForjado.calcular({ b: K.ancho, d: K.ref.d, t: K.espesor, h: K.ref.h });
  ok(['k', 'tension', 'anclaje'].every(i => Math.abs(q[i] / K.ref[i] - 1) < 1e-3), 'la referencia de la cartela coincide con cartela.js'); }
ok(motivoNoCalculada({ ...cfg, recSup: 20 }) && motivoNoCalculada({ ...cfg, premarco: 'x' }) && motivoNoCalculada({ ...cfg, material: 'eps' }) && !motivoNoCalculada(cfg), 'fuera de alcance: no calculada');
{ const s = { U: 0.531, fRsi: 0.829, fRsiMin: 0.7 }, pl = { espesorTotal: 12.5, lambda: 0.25 }, t = conCartelasTermico(s, { L: 45, H: 230, ancho: 2000, N: 2, pl }), h = conCartelasTermico(s, { L: 45, H: 280, ancho: 2000, N: 2, pl });
  ok(Math.abs(t.chi - 0.0227) < 1e-4 && Math.abs(t.U - 0.630) < 1e-3 && t.fRsi === 0.724 && t.cumple && Math.abs(h.chi - 0.0274) < 3e-4 && conCartelasTermico(s, { N: 0 }) === null, `puente térmico puntual: χ ${t.chi.toFixed(4)}, U ${t.U.toFixed(3)}, fRsi ${t.fRsi}`); }
const sec = seccion(cfg), p0 = presupuesto(sec, cfg, tar), p1 = presupuesto(sec, { ...cfg, nCartelas: 2 }, tar), p2 = presupuesto(sec, { ...cfg, nCartelas: 2 }, { ...tar, flecha: { cartela_ud: 10 } });
ok(p1.base === p0.base && p1.cartelas.pendiente && Math.abs(p2.base - p0.base - 40) < 1e-6 && !p2.cartelas.pendiente, 'cartelas: sin precio no se suman; a 10 € suman 40 € en 2 cajones');
