// Flecha y cartelas: valores de referencia del repositorio flecha-maxima-de-cajones-multimaterial, límites y precio.
import NUCLEO from '../src/flecha/nucleo.txt';
import { datosFlecha, resolver, motivoNoCalculada } from '../src/flecha.js';
import { presupuesto } from '../src/precio.js';
import { seccion } from '../src/geometria.js';
(0, eval)(NUCLEO);
const ok = (c, t) => { console.log((c ? 'OK  ' : 'FALLO ') + t); if (!c) process.exitCode = 1; };
const cfg = { ancho: 1500, alto: 1200, apoyoIzq: 80, apoyoDer: 80, P: 250, L: 45, H: 230, testero: 15, material: 'eps_g', pyl: true, pylCapas: 1, pylEspesor: 12.5, pylTipo: 'estandar', marco: 'pvc', revoco: 15, cartelas: 'auto', cantidad: 2 };
const obra = { zona: 'C', entorno: 'IV', altura: 10 }, tar = { materiales: [{ id: 'eps_g', nombre: 'EPS', precio_m3: 110 }], osbInserto_ml: 1, perfilT_ml: 1, angulo_ml: 1, testero_m2: { 15: 18 }, manoObra_ml: 14, fijoUnidad: 25, coeficienteVenta: 1.6, iva: 0.21 };
const r = c => resolver(datosFlecha({ ...cfg, ...c }, obra, tar), globalThis.FlechaCajon, globalThis.CartelaForjado).resumen;
const cerca = (a, b) => Math.abs(a - b) < 0.06;
for (const [c, N, dentro, abajo] of [[{ ancho: 1000 }, 0, 1.3, 0.3], [{}, 1, 1.3, 0.9], [{ ancho: 2000 }, 2, 2.8, 2.0], [{ marco: 'aluminio' }, 0, 2.9, 0.9]]) {
  const x = r(c); ok(x.N === N && x.cumple && cerca(x.dentro, dentro) && cerca(x.abajo, abajo), `${JSON.stringify(c)} → ${x.N} cartelas, ${x.dentro.toFixed(2)} / ${x.abajo.toFixed(2)} mm`);
}
const fino = r({ P: 210, L: 25, ancho: 2000 }); ok(!fino.cumple && fino.N === 0 && fino.motivos.includes('pared'), 'pared de 25 mm: no cabe la cartela, revisión técnica');
const grande = r({ ancho: 3000 }); ok(!grande.cumple, `3000 mm: ${grande.motivos.join(', ')}, ${grande.dentro.toFixed(1)} / ${grande.lim} mm`);
ok(motivoNoCalculada({ ...cfg, recSup: 20 }) && motivoNoCalculada({ ...cfg, premarco: 'x' }) && motivoNoCalculada({ ...cfg, material: 'eps' }) && !motivoNoCalculada(cfg), 'fuera de alcance: no calculada');
const sec = seccion(cfg), p0 = presupuesto(sec, cfg, tar), p1 = presupuesto(sec, { ...cfg, nCartelas: 2 }, tar), p2 = presupuesto(sec, { ...cfg, nCartelas: 2 }, { ...tar, flecha: { cartela_ud: 10 } });
ok(p1.base === p0.base && p1.cartelas.pendiente && Math.abs(p2.base - p0.base - 40) < 1e-6 && !p2.cartelas.pendiente, 'cartelas: sin precio no se suman; a 10 € suman 40 € en 2 cajones');
