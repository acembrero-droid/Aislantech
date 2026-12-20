// Compara la sección paramétrica con la sección real exportada de Onshape (P = 250, L = 45).
// Criterio: distancia máxima entre contornos < 0,05 mm y diferencia de área < 0,05 %.
import { readFileSync } from 'node:fs';
import { seccion, teselar, area, OPCIONES, combinacionValida } from '../src/geometria.js';
const ref = JSON.parse(readFileSync(new URL('./referencia_onshape_P250_L45.json', import.meta.url)));
const dSeg = ([px, py], [ax, ay], [bx, by]) => { const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy;
  const t = L2 ? Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L2)) : 0; return Math.hypot(px - ax - t * vx, py - ay - t * vy); };
const dPol = (p, pol) => Math.min(...pol.map((a, i) => dSeg(p, a, pol[(i + 1) % pol.length])));
const hausdorff = (A, B) => Math.max(Math.max(...A.map(p => dPol(p, B))), Math.max(...B.map(p => dPol(p, A))));
let fallos = 0;
const s = seccion({ P: 250, L: 45 });
// El perfil T conserva el alojamiento del boceto (antes «clip»). El ángulo de refuerzo no está en el boceto
// de Onshape (solo su rebaje), así que no tiene referencia.
const REF_ID = { perfilTInt: 'clipInt', perfilTExt: 'clipExt' };
for (const p of s.piezas) {
  const R = ref.piezas[REF_ID[p.id] || p.id];
  if (!R) { console.log(`--  ${p.id.padEnd(9)} sin referencia en Onshape`); continue; }
  const G = teselar(p.contorno, 0.05);
  const h = hausdorff(G, R), dA = Math.abs(Math.abs(area(G)) - Math.abs(area(R))) / Math.abs(area(R)) * 100;
  // tolerancia 0,05 mm: la referencia aproxima los arcos con cuerdas de ~2 mm (flecha ≈ 0,005 mm en R95)
  const ok = h < 0.05 && dA < 0.05; if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLO'} ${p.id.padEnd(9)} desviación máx ${h.toFixed(4)} mm · Δárea ${dA.toFixed(4)} %`);
}
// Todas las combinaciones válidas: contornos cerrados y sin autointersecciones evidentes (área > 0)
for (const P of OPCIONES.P) for (const L of OPCIONES.L) {
  if (!combinacionValida(P, L)) continue;
  const q = seccion({ P, L });
  const ok = q.piezas.every(p => Math.abs(area(teselar(p.contorno))) > 20) && q.rollo.D === P - L - 15;
  if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLO'} P${P} L${L} Ø ${q.rollo.D}`);
}
console.log(fallos ? `${fallos} FALLOS` : 'TODO OK'); process.exit(fallos ? 1 : 0);
