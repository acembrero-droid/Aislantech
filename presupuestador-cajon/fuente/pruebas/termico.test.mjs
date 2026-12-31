// Cálculo térmico de la sección paramétrica con el núcleo de Aislantherm v2 (Node).
// 1) Batería de verificación del núcleo (casos con solución exacta).
// 2) P250/L45 + EPS 0,036 + PYL 12,5: debe coincidir con el configurador térmico, que usaba la
//    sección real de Onshape (U 0,584 · fRsi 0,855, resolución 600).
import vm from 'node:vm';
import { NUCLEO, modeloTermico, parametrosSolver } from '../src/termico.js';
import { placaDe } from '../src/placa.js';
import { seccion } from '../src/geometria.js';
const ctx = { module: { exports: {} }, console }; vm.createContext(ctx); vm.runInContext(NUCLEO, ctx);
const core = ctx.module.exports;
let fallos = 0;
if (!process.argv.includes('--rapido')) {
  const v = core.AT_runVerification();
  v.forEach(r => { if (!r.pass) fallos++; console.log(`${r.pass ? 'OK ' : 'FALLO'} ${r.id} ${r.name}`); });
}
// Los dos primeros casos contrastan la geometría con el configurador (que tenía los perfiles T en PVC):
// se fuerza λ 0,17 en el perfil T. Los dos últimos son el modelo real (T de acero galvanizado, λ equivalente 25)
// y sirven de regresión (valores calculados el 20/12/2026; λ 50 maciza da lo mismo ± 0,001).
const casos = [
  { P: 250, L: 45, lambda: 0.036, pyl: true, kT: 0.17, ref: { U: 0.584, fRsi: 0.855 } },
  { P: 250, L: 45, lambda: 0.036, pyl: false, kT: 0.17, ref: { U: 0.600, fRsi: 0.817 } },
  { P: 250, L: 45, lambda: 0.031, pyl: true, ref: { U: 0.531, fRsi: 0.829 } },
  { P: 270, L: 25, lambda: 0.031, pyl: true, ref: { U: 0.804, fRsi: 0.736 } },
  // lámina acústica de alta densidad (λ provisional 0,25) que sustituye a 5 mm de EPS en la cara del rollo
  { P: 250, L: 45, lambda: 0.031, pyl: true, lamina: 5, ref: { U: 0.574, fRsi: 0.816 } },
  // 2 placas acústicas de alta densidad de 15 mm (λ 0,27) + lámina de 5 mm: vuelve a cumplir fRsi ≥ 0,70
  { P: 270, L: 25, lambda: 0.031, pyl: true, pylCapas: 2, pylEspesor: 15, pylTipo: 'acustica', lamina: 5, ref: { U: 0.865, fRsi: 0.758 } },
  // recrecidos de EPS grafitado (λ 0,031), resolución escalada con la sección. Interior 40 mm: estimación 1D 1/(1/0,531 + 0,04/0,031) = 0,315.
  // El exterior queda al otro lado de la cámara ventilada (= exterior) y casi no cambia U.
  { P: 250, L: 45, lambda: 0.031, pyl: true, recInt: 40, ref: { U: 0.312, fRsi: 0.922 } },
  { P: 250, L: 45, lambda: 0.031, pyl: true, recExt: 40, ref: { U: 0.529, fRsi: 0.833 } },
  { P: 250, L: 45, lambda: 0.031, pyl: true, recSup: 60, recInt: 40, recExt: 30, ref: { U: 0.287, fRsi: 0.919 } },
  // gran formato (pared exterior × 1,8 y tapa × 1,5): a igual tamaño, U baja poco (P280/H280 estándar: 0,529); manda la pared interior
  { P: 280, L: 45, H: 280, grande: true, lambda: 0.031, pyl: true, ref: { U: 0.512, fRsi: 0.832 } },
  { P: 340, L: 45, H: 340, grande: true, lambda: 0.031, pyl: true, ref: { U: 0.510, fRsi: 0.833 } },
];
for (const c of casos) {
  const m = modeloTermico(seccion({ H: 230, ...c }), { mat: { nombre: 'EPS', lambda: c.lambda }, pyl: c.pyl, placa: c.pylCapas ? placaDe(c) : undefined, lamina: { lambda: 0.25 } });
  if (c.kT) m.materiales.acero_t.k = c.kT;
  const t0 = Date.now(), r = core.AT_analyze(parametrosSolver(m, { res: 600, mallado: true }));
  const dU = Math.abs(r.U - c.ref.U) / c.ref.U, dF = Math.abs(r.fRsi - c.ref.fRsi);
  const ok = dU < 0.01 && dF < 0.01 && r.conv.U.ok && r.conv.F.ok && r.mesh.change < 0.01; if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLO'} ${c.grande ? 'GRAN ' : ''}P${c.P}/L${c.L}${c.H ? '/H' + c.H : ''}${c.recSup || c.recInt || c.recExt ? ` rec ${c.recSup || 0}/${c.recInt || 0}/${c.recExt || 0}` : ''} λ ${c.lambda} T ${c.kT ? 'λ ' + c.kT : 'acero'} PYL ${c.pyl ? (c.pylCapas ? placaDe(c).texto : 'sí') : 'no'}${c.lamina ? ' lámina ' + c.lamina : ''}: U ${r.U.toFixed(3)} (ref ${c.ref.U}, Δ ${(dU * 100).toFixed(2)} %) · fRsi ${r.fRsi.toFixed(3)} (ref ${c.ref.fRsi}) · malla ${(r.mesh.change * 100).toFixed(2)} % · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
console.log(fallos ? `${fallos} FALLOS` : 'TODO OK'); process.exit(fallos ? 1 : 0);
