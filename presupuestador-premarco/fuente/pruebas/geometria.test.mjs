// Pruebas de geometría, plan de corte, precio y accesorios (sin navegador). npm test
import { readFileSync } from 'node:fs';
import { perfilCatalogo, perfilDeDXF } from '../src/perfil.js';
import { perfilOrientado, seccion, validarSeccion, piezasHueco, planCorte, fijacionesPieza, ACCESORIOS_POR_DEFECTO } from '../src/geometria.js';
import { escuadraImpresion, fijacionImpresion, volumen, aristasAbiertas, caja3, stlBinario } from '../src/accesorios.js';
const ok = (c, m) => { if (!c) { console.error('✘ ' + m); process.exitCode = 1; } else console.log('✔ ' + m); };
const casi = (a, b, t) => Math.abs(a - b) <= t;

const po = perfilOrientado(perfilCatalogo('cor1710'), {});
ok(casi(po.D, 35.7, 1e-6) && casi(po.H, 18.4, 1e-6), `COR-1710 orientado ${po.D} × ${po.H}`);
ok(po.huecos.length === 1, 'cámara interior del tubo detectada');
const s = seccion(po, { P: 56, e: 20, holgura: 0.3 });
ok(casi(s.area, 1630.4, 1), `área de la funda ${s.area.toFixed(1)} mm² (≈ 1630)`);
ok(s.funda.length === 2, 'funda principal + relleno bajo la aleta');
ok(validarSeccion(po, { P: 56, e: 20, holgura: 0.3 }).length === 0, 'sección por defecto válida');
ok(validarSeccion(po, { P: 40, e: 20, holgura: 0.3 }).length === 1, 'recubrimiento exterior < 10 mm rechazado');
ok(validarSeccion(po, { P: 30, e: 20, holgura: 0.3 }).length === 1, 'profundidad menor que el perfil rechazada');
// Orientación girada: interior arriba, carpintería a la izquierda → D y H intercambiados
const po2 = perfilOrientado(perfilCatalogo('cor1710'), { ladoInt: 'T', ladoCarp: 'L' });
ok(casi(po2.D, 18.4, 1e-6) && casi(po2.H, 35.7, 1e-6), 'orientación T/L intercambia D y H');

// Piezas y plan de corte
const pz = piezasHueco({ ancho: 1200, alto: 1300, lados: 4 }, 20);
ok(pz.length === 3 && pz[0].L === 1240 && pz[2].L === 1340 && pz[2].n === 2, 'piezas de un hueco de 4 lados (lado + 2e)');
const pz3 = piezasHueco({ ancho: 900, alto: 2100, lados: 3 }, 20);
ok(pz3.length === 2 && pz3[1].L === 2120, 'hueco de 3 lados: jamba alto + e');
const pl = planCorte(pz3, { barra: 2000, kerf: 3 });
ok(pl.empalmes === 2 && pl.barras.length === 3, `jambas de 2120 → 2 empalmes, ${pl.barras.length} barras`);
ok(fijacionesPieza(1300) === 3 && fijacionesPieza(2000) === 5 && fijacionesPieza(300) === 2, 'fijaciones por pieza: a 150 mm de los extremos y cada ≤ 500 mm');

// Accesorios: sólidos cerrados, volumen positivo, apoyados en z = 0
for (const [nom, geos] of [['escuadra', escuadraImpresion(s)], ['fijación', fijacionImpresion(s)]]) {
  const V = volumen(geos), b = caja3(geos), ab = aristasAbiertas(geos);
  console.log(`  ${nom}: V ${V.toFixed(0)} mm³ · ${(V / 1000 * 1.24).toFixed(1)} g PETG · caja ${b.min.map(v => v.toFixed(1))} → ${b.max.map(v => v.toFixed(1))} · aristas abiertas ${ab}`);
  ok(V > 0, `${nom}: volumen positivo (normales hacia fuera)`);
  ok(casi(b.min[2], 0, 1e-3), `${nom}: apoya en z = 0`);
  ok(stlBinario(geos).length === 84 + 50 * geos.reduce((t, g) => t + g.attributes.position.count / 3, 0), `${nom}: STL binario`);
}
// DXF real exportado de Onshape, si está disponible
const ruta = process.env.DXF;
if (ruta) {
  const p = perfilDeDXF(readFileSync(ruta, 'utf8'), 'onshape.dxf'), o = perfilOrientado(p, {});
  ok(casi(o.D, 35.7, 0.01) && casi(o.H, 18.4, 0.01), `DXF de Onshape: ${o.D} × ${o.H}, ${p.loops.length} contornos`);
}
