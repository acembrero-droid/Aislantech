import { seccion, teselar } from '../src/geometria.js';
const [P, L] = process.argv.slice(2).map(Number);
const s = seccion({ P, L });
const out = {};
for (const p of s.piezas) out[p.id] = teselar(p.contorno, 0.05);
out.testero = teselar(s.testero, 0.05);
out.rollo = s.rollo;
console.log(JSON.stringify(out));
