import { seccion, teselar } from '../src/geometria.js';
const [P, L, H] = process.argv.slice(2).map(Number);
const s = seccion({ P, L, H: H || 230 });
const out = { piezas: {}, aire: {} };
for (const p of s.piezas) out.piezas[p.id] = teselar(p.contorno, 0.05);
out.aire.camara = teselar(s.aire.camara, 0.05);
s.aire.holguras.forEach((g, i) => out.aire['holgura' + i] = teselar(g, 0.05));
out.P = s.P; out.H = s.H;
console.log(JSON.stringify(out));
