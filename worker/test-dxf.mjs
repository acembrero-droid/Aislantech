// Pruebas de la importación DXF.  Ejecutar:  node worker/test-dxf.mjs
// 1) Comprueba que el bloque de importación es idéntico en la web y en el Worker.
// 2) Prueba casos válidos e inválidos.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const INI = '// ===================== INICIO BLOQUE IMPORTACIÓN DXF', FIN = '// ====================== FIN BLOQUE IMPORTACIÓN DXF';
const extraer = (archivo) => {
  const s = readFileSync(join(raiz, archivo), 'utf8');
  const a = s.indexOf(INI), b = s.indexOf(FIN);
  if (a < 0 || b < 0) throw new Error(`No encuentro el bloque DXF en ${archivo}`);
  return s.slice(a, b);
};
const web = extraer('presupuesto-eps-grafitado.html'), worker = extraer('worker/worker.js');
let fallos = 0;
if (web !== worker) { console.error('✗ El bloque DXF NO es idéntico en la web y en el Worker'); fallos++; }
else console.log('✓ Bloque DXF idéntico en web y Worker');

const { importarDXF } = new Function(
  'const TOLERANCIA_DISCRET = 0.2, TOLERANCIA_SIMPLIFICA = 0.3, MIN_DIST = 0.01;\n' + worker + '\nreturn { importarDXF };')();

// ---- Generadores de DXF ----
const dxf = (...ents) => ['0', 'SECTION', '2', 'ENTITIES', ...ents.flat(), '0', 'ENDSEC', '0', 'EOF'].join('\n');
const line = (x1, y1, x2, y2) => ['0', 'LINE', '8', '0', '10', x1, '20', y1, '11', x2, '21', y2];
const lw = (pts, cerrada = true, extra = []) => ['0', 'LWPOLYLINE', '8', '0', '90', pts.length, '70', cerrada ? 1 : 0, ...extra,
  ...pts.flatMap(p => ['10', p[0], '20', p[1], ...(p[2] ? ['42', p[2]] : [])])];
const circle = (x, y, r) => ['0', 'CIRCLE', '10', x, '20', y, '40', r];
const arc = (x, y, r, a0, a1, extra = []) => ['0', 'ARC', '10', x, '20', y, '40', r, ...extra, '50', a0, '51', a1];
const rect = (x, y, w, h) => [line(x, y, x + w, y), line(x + w, y, x + w, y + h), line(x + w, y + h, x, y + h), line(x, y + h, x, y)];

const casos = [
  ['Rectángulo con 4 líneas', dxf(...rect(0, 0, 100, 50)), { vertices: 4, area: 5000 }],
  ['Rectángulo con líneas desordenadas y al revés', dxf(line(100, 50, 100, 0), line(0, 0, 0, 50), line(100, 0, 0, 0), line(0, 50, 100, 50)), { vertices: 4, area: 5000 }],
  ['Rectángulo LWPOLYLINE cerrada', dxf(lw([[0, 0], [100, 0], [100, 50], [0, 50]])), { vertices: 4, area: 5000 }],
  ['LWPOLYLINE con punto final repetido', dxf(lw([[0, 0], [100, 0], [100, 50], [0, 50], [0, 0]], false)), { vertices: 4, area: 5000 }],
  ['Lado partido en muchos tramos rectos', dxf(...Array.from({ length: 10 }, (_, k) => line(k * 10, 0, k * 10 + 10, 0)), line(100, 0, 100, 50), line(100, 50, 0, 50), line(0, 50, 0, 0)), { vertices: 4, area: 5000 }],
  ['Línea duplicada encima de otra', dxf(...rect(0, 0, 100, 50), line(0, 0, 100, 0)), { vertices: 4, area: 5000 }],
  ['Huecos de 0,005 mm entre líneas', dxf(line(0, 0, 100, 0), line(100.005, 0, 100, 50), line(100, 50.004, 0, 50), line(0, 50, 0, 0.003)), { vertices: 4, area: 5000 }],
  ['Círculo', dxf(circle(0, 0, 50)), { area: Math.PI * 2500, tolArea: 0.01 }],
  ['Rectángulo con esquina redondeada (arco)', dxf(line(0, 0, 90, 0), arc(90, 10, 10, 270, 360), line(100, 10, 100, 50), line(100, 50, 0, 50), line(0, 50, 0, 0)), { area: 5000 - 100 + Math.PI * 25, tolArea: 0.01 }],
  ['Arco en espejo (extrusión -Z)', dxf(line(0, 0, -90, 0), arc(90, 10, 10, 270, 360, ['210', 0, '220', 0, '230', -1]), line(-100, 10, -100, 50), line(-100, 50, 0, 50), line(0, 50, 0, 0)), { area: 5000 - 100 + Math.PI * 25, tolArea: 0.01 }],
  ['Polilínea con bulge (semicírculo)', dxf(lw([[0, 0, 0], [100, 0, 1], [100, 100, 0], [0, 100, 0]])), { area: 10000 + Math.PI * 1250, tolArea: 0.01 }],
  ['Con texto y cota (se ignoran)', dxf(...rect(0, 0, 100, 50), ['0', 'TEXT', '10', 5, '20', 5, '1', 'hola'], ['0', 'DIMENSION', '10', 0, '20', 0]), { vertices: 4, area: 5000 }],
  ['Rectángulo con agujero dentro', dxf(...rect(0, 0, 100, 50), circle(50, 25, 10)), { error: /objetos dentro/ }],
  ['Rectángulo con otro rectángulo dentro', dxf(...rect(0, 0, 100, 50), ...rect(10, 10, 20, 20)), { error: /objetos dentro/ }],
  ['Dos figuras separadas', dxf(...rect(0, 0, 100, 50), ...rect(200, 0, 50, 50)), { error: /2 figuras separadas/ }],
  ['Contorno abierto', dxf(line(0, 0, 100, 0), line(100, 0, 100, 50), line(100, 50, 0, 50)), { error: /no está cerrado/ }],
  ['Polilínea abierta', dxf(lw([[0, 0], [100, 0], [100, 50], [0, 50]], false)), { error: /no está cerrado/ }],
  ['Línea interior que divide la figura', dxf(...rect(0, 0, 100, 50), line(50, 0, 50, 50)), { error: /tocan o cruzan/ }],
  ['Línea suelta dentro', dxf(...rect(0, 0, 100, 50), line(10, 10, 20, 20)), { error: /líneas sueltas/ }],
  ['Figura en forma de 8 (se cruza)', dxf(line(0, 0, 100, 100), line(100, 100, 100, 0), line(100, 0, 0, 100), line(0, 100, 0, 0)), { error: /se cruza/ }],
  ['Con bloque (INSERT)', dxf(...rect(0, 0, 100, 50), ['0', 'INSERT', '2', 'BLOQUE', '10', 0, '20', 0]), { error: /bloques/ }],
  ['Elemento 3D no admitido', dxf(...rect(0, 0, 100, 50), ['0', '3DFACE', '10', 0, '20', 0]), { error: /no admitidos/ }],
  ['Archivo vacío', dxf(), { error: /ninguna figura/ }],
  ['No es DXF', 'hola mundo', { error: /DXF válido/ }],
];

// Spline cerrada: B-spline cúbica uniforme periódica aproximando un círculo
{
  const n = 8, grado = 3, R = 50;
  const ctrl = Array.from({ length: n }, (_, k) => [R * Math.cos(2 * Math.PI * k / n), R * Math.sin(2 * Math.PI * k / n)]);
  const ctrlP = [...ctrl, ...ctrl.slice(0, grado)];
  const nudos = Array.from({ length: ctrlP.length + grado + 1 }, (_, k) => k);
  const sp = ['0', 'SPLINE', '70', 11, '71', grado, '72', nudos.length, '73', ctrlP.length,
    ...nudos.flatMap(k => ['40', k]), ...ctrlP.flatMap(p => ['10', p[0], '20', p[1], '30', 0])];
  casos.push(['Spline cerrada', dxf(sp), { minArea: 5000 }]);
}

for (const [nombre, texto, esperado] of casos) {
  let r;
  try { r = importarDXF(texto, 0.01); } catch (e) { r = { error: 'EXCEPCIÓN: ' + e.message }; }
  let ok = true, det = '';
  const area = r.puntos ? Math.abs(r.puntos.reduce((a, p, k, v) => a + p.x * v[(k + 1) % v.length].y - v[(k + 1) % v.length].x * p.y, 0)) / 2 : 0;
  if (esperado.error) { ok = !!r.error && esperado.error.test(r.error); det = r.error || `válido con ${r.puntos.length} vértices`; }
  else if (r.error) { ok = false; det = r.error; }
  else {
    det = `${r.puntos.length} vértices, área ${area.toFixed(1)}`;
    if (esperado.vertices && r.puntos.length !== esperado.vertices) ok = false;
    if (esperado.area && Math.abs(area - esperado.area) / esperado.area > (esperado.tolArea || 0.001)) ok = false;
    if (esperado.minArea && area < esperado.minArea) ok = false;
  }
  if (!ok) fallos++;
  console.log(`${ok ? '✓' : '✗'} ${nombre}: ${det}`);
}
console.log(fallos ? `\n${fallos} FALLO(S)` : '\nTodo correcto');
process.exit(fallos ? 1 : 0);
