// Posición del premarco respecto a la cara interior del muro y placa de yeso delante (res 450).
import { perfilCatalogo } from '../src/perfil.js';
import { perfilOrientado } from '../src/geometria.js';
import { modeloTermico, parametrosSolver, resumen, uMuro, uInteriorFunda } from '../src/termico.js';
import vm from 'node:vm';
import { NUCLEO } from '../../../presupuestador-cajon/fuente/src/termico.js';
const ctx = { module: { exports: {} }, console }; vm.createContext(ctx); vm.runInContext(NUCLEO, ctx);
const core = ctx.module.exports;
const po = perfilOrientado(perfilCatalogo('cor1710'), {});
const f = { P: 56, e: 20, holgura: 0.3 };
const solo = process.argv[2] === 'borde';
const casos = [[0, 0, 12.5], [0, 1, 12.5], [-25, 2, 12.5], [-15, 1, 15], [30, 1, 15], [30, 1, 15, 40], [0, 2, 12.5, 46], [30, 1, 15, 0, -20], [30, 1, 15, 0, 20], [-30, 1, 15, 0, 15]];
for (const [ret, capas, esp, sep = 0, borde = 0] of solo ? casos.slice(4, 5).concat(casos.slice(7)) : casos) {
  const muro = { nombre: 'Muro', espesor: 250, lambda: 0.15, retranqueo: ret, pylCapas: capas, pylEspesor: esp, pylSeparacion: sep, pylBorde: borde };
  const out = [];
  for (const conFunda of [false, true]) {
    const m = modeloTermico(po, { ...f, uInt: uInteriorFunda(muro) }, { mat: { nombre: 'EPS', lambda: 0.031 }, muro, conFunda });
    const r = core.AT_analyze(parametrosSolver(m, { res: 450 }));
    const s = resumen(r, { ti: 20, te: 0, fRsiMin: 0.7 }, m);
    out.push(`Ψ ${s.psi.toFixed(3)} fRsi ${s.fRsi.toFixed(3)}`);
  }
  console.log(`posición ${ret} · PYL ${capas ? capas + '×' + esp : 'no'}${sep ? ' a ' + sep + ' mm' : ''}${borde ? ' borde ' + borde : ''} · relleno ${-uInteriorFunda(muro)} · U muro ${uMuro(muro).toFixed(3)} · sin funda ${out[0]} · con funda ${out[1]}`);
}
