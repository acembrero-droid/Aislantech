// Prueba del modelo térmico con el núcleo Aislantherm v2 (el mismo que ejecuta la página en el Web Worker).
// npm run test:termico
import CORE from '../../../presupuestador-cajon/fuente/src/termico/aislantherm-core.txt';
import { perfilCatalogo } from '../src/perfil.js';
import { perfilOrientado } from '../src/geometria.js';
import { modeloTermico, parametrosSolver, resumen, uMuro } from '../src/termico.js';

const AT = new Function(CORE + '; return { AT_analyze, AT_runVerification };')();
const ok = (c, m) => { if (!c) { console.error('✘ ' + m); process.exitCode = 1; } else console.log('✔ ' + m); };
const res = Number(process.env.RES || 600);
const po = perfilOrientado(perfilCatalogo('cor1710'), {});
const muro = { nombre: 'Muro', espesor: 250, lambda: 0.15, retranqueo: 0 };
const mat = { nombre: 'EPS grafitado', lambda: 0.031 };
const f = { P: 56, e: 20, holgura: 0.3, relleno: true };
const out = {};
for (const conFunda of [false, true]) {
  const m = modeloTermico(po, f, { mat, muro, conFunda });
  const t0 = Date.now();
  const r = AT.AT_analyze(parametrosSolver(m, { res, ti: 20, te: 0, mallado: true }));
  const s = resumen(r, { ti: 20, te: 0, fRsiMin: 0.7 }, m);
  out[conFunda ? 'con' : 'sin'] = s;
  console.log(`${conFunda ? 'CON' : 'SIN'} funda · ${Date.now() - t0} ms · malla ${r.grid.nx}×${r.grid.ny} h ${r.grid.h.toFixed(3)} mm · L2D ${s.L2D.toFixed(4)} · Ψ ${s.psi.toFixed(4)} · fRsi ${s.fRsi.toFixed(3)} · θsi ${s.tsiMin.toFixed(2)} °C en (${s.tsiMinX?.toFixed(1)}, ${s.tsiMinY?.toFixed(1)}) · ΔL2D malla ${(s.malla * 100).toFixed(2)} % · conv ${s.convergido}`);
  ok(s.convergido, 'convergido');
}
const U = uMuro(muro);
console.log(`U muro ${U.toFixed(4)} W/(m²K)`);
ok(out.con.psi < out.sin.psi, 'la funda reduce Ψ');
ok(out.con.fRsi > out.sin.fRsi, 'la funda sube fRsi');
// Muro solo (sin premarco): Ψ debe ser ~0 si el corte y la referencia son coherentes → comprobación de la convención
