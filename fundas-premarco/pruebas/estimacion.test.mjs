// node fundas-premarco/pruebas/estimacion.test.mjs
import { leerLista, cortar, estimar } from '../js/estimacion.js';
let n = 0; const ok = (c, m) => { if (!c) { console.error('✘ ' + m); process.exit(1); } n++; };
const cat = [{ ref: 'FP-A', nombre: 'A', fijacionesPorBarra: 4 }];
let l = leerLista('Referencia\tCantidad\tAncho\tAlto\nfp-a\t2\t1200\t1500\nFP-A;1;800,5;2100\nXX 1 900 900\nFP-A 0 900 900\nFP-A 1 9 9');
ok(l.filas.length === 3 && l.filas[0].ref === 'FP-A' && l.filas[1].ancho === 800.5 && l.errores.length === 2, 'lectura: títulos, tab, punto y coma, coma decimal, errores');
l = leerLista('FP-A 1 1,2 1,5', 1000); ok(l.filas[0].ancho === 1200, 'unidades en metros');
ok(cortar([1500, 1500, 1200]).barras === 3 && cortar([800, 800, 1200]).barras === 2 && cortar([1000, 1000]).barras === 1, 'reparto en barras de 2 m');
const c = cortar([2400, 600]); ok(c.barras === 2 && c.empalmes === 1, 'tramo de 2,4 m: barra entera + trozo de 400 con el de 600 → 2 barras, 1 empalme');
ok(cortar([4000]).barras === 2 && cortar([4000]).empalmes === 1, 'tramo de 4 m exacto: 2 barras, 1 empalme');
const e = estimar(leerLista('FP-A 2 1200 1500\nFP-B 1 900 900').filas, cat, { lados: 3 });
const r = e.refs[0];
ok(r.ventanas === 2 && r.tramos === 6 && r.barras === 6 && r.escuadras === 4 && e.desconocidas.length === 1, '2 premarcos 1200 × 1500, 3 lados: 6 tramos, 6 barras, 4 escuadras; FP-B desconocida');
ok(r.fijaciones === 2 * (3 + 3 + 3), 'fijaciones: una cada 500 mm, mínimo 2 (1500 → 3, 1200 → 3)');
const e4 = estimar(leerLista('FP-A 1 800 2100').filas, cat, { lados: 4, margen: 10 }).refs[0];
ok(e4.tramos === 4 && e4.escuadras === 4 && e4.empalmes === 2 && e4.barras === 3, '4 lados, jambas de 2,11 m con margen: empalmes y barras');
console.log(`✔ ${n} comprobaciones de la estimación`);
