import vm from 'node:vm';
import { NUCLEO, modeloTermico, parametrosSolver } from '../src/termico.js';
import { seccion } from '../src/geometria.js';
const ctx = { module: { exports: {} }, console }; vm.createContext(ctx); vm.runInContext(NUCLEO, ctx);
const core = ctx.module.exports;
for (const c of [{ P: 250, L: 45 }, { P: 250, L: 45, premarco: 'cor1710' }, { P: 250, L: 35 }, { P: 250, L: 35, premarco: 'cor1710' }]) {
  const m = modeloTermico(seccion(c), { mat: { nombre: 'EPS', lambda: 0.031 }, pyl: true, lamina: { lambda: 0.25 } });
  const t0 = Date.now(), r = core.AT_analyze(parametrosSolver(m, { res: 600, mallado: true }));
  console.log(`P${c.P}/L${c.L} ${c.premarco || 'T interior'} · U ${r.U.toFixed(3)} · fRsi ${r.fRsi.toFixed(3)} · θmin en (${r.minPt ? r.minPt.x.toFixed(1) + ',' + r.minPt.y.toFixed(1) : '?'}) · malla ${(r.mesh.change * 100).toFixed(2)} % · ${Date.now() - t0} ms`);
}
