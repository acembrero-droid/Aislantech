// Cálculo térmico de la sección paramétrica con el núcleo de Aislantherm v2 (Node).
// 1) Batería de verificación del núcleo (casos con solución exacta).
// 2) P250/L45 + EPS 0,036 + PYL 12,5: debe coincidir con el configurador térmico, que usaba la
//    sección real de Onshape (U 0,584 · fRsi 0,855, resolución 600).
import vm from 'node:vm';
import { NUCLEO, modeloTermico, parametrosSolver } from '../src/termico.js';
import { seccion } from '../src/geometria.js';
const ctx = { module: { exports: {} }, console }; vm.createContext(ctx); vm.runInContext(NUCLEO, ctx);
const core = ctx.module.exports;
let fallos = 0;
if (!process.argv.includes('--rapido')) {
  const v = core.AT_runVerification();
  v.forEach(r => { if (!r.pass) fallos++; console.log(`${r.pass ? 'OK ' : 'FALLO'} ${r.id} ${r.name}`); });
}
const casos = [
  { P: 250, L: 45, lambda: 0.036, pyl: true, ref: { U: 0.584, fRsi: 0.855 } },
  { P: 250, L: 45, lambda: 0.036, pyl: false, ref: { U: 0.600, fRsi: 0.817 } },
];
for (const c of casos) {
  const m = modeloTermico(seccion(c), { mat: { nombre: 'EPS', lambda: c.lambda }, pyl: c.pyl });
  const t0 = Date.now(), r = core.AT_analyze(parametrosSolver(m, { res: 600, mallado: true }));
  const dU = Math.abs(r.U - c.ref.U) / c.ref.U, dF = Math.abs(r.fRsi - c.ref.fRsi);
  const ok = dU < 0.01 && dF < 0.01 && r.conv.U.ok && r.conv.F.ok && r.mesh.change < 0.01; if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLO'} P${c.P}/L${c.L} λ ${c.lambda} PYL ${c.pyl ? 'sí' : 'no'}: U ${r.U.toFixed(3)} (ref ${c.ref.U}, Δ ${(dU * 100).toFixed(2)} %) · fRsi ${r.fRsi.toFixed(3)} (ref ${c.ref.fRsi}) · malla ${(r.mesh.change * 100).toFixed(2)} % · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
}
console.log(fallos ? `${fallos} FALLOS` : 'TODO OK'); process.exit(fallos ? 1 : 0);
