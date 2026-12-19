import { writeFileSync, mkdirSync } from 'node:fs';
import { seccion, OPCIONES, combinacionValida } from '../src/geometria.js';
import { dxfSeccion, aBytes } from '../src/dxf.js';
const out = process.argv[2]; mkdirSync(out, { recursive: true });
for (const P of OPCIONES.P) for (const L of OPCIONES.L) {
  if (!combinacionValida(P, L)) continue;
  const s = seccion({ P, L });
  const txt = dxfSeccion(s, { ancho: 1000, apoyoIzq: 80, apoyoDer: 80, testero: 15, pyl: true, referencia: 'Prueba', fecha: '19/12/2026' });
  writeFileSync(`${out}/seccion_P${P}_L${L}.dxf`, aBytes(txt));
  console.log(P, L, 'Ø', s.rollo.D, 'bytes', txt.length);
}
