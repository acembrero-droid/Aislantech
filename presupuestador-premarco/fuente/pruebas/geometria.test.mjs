// Pruebas de geometría, plan de corte, precio y accesorios (sin navegador). npm test
import { readFileSync } from 'node:fs';
import { perfilCatalogo, perfilDeDXF } from '../src/perfil.js';
import { perfilOrientado, seccion, validarSeccion, piezasHueco, planCorte, fijacionesPieza, escuadrasHueco, ACCESORIOS_POR_DEFECTO, muroEncaje, areaMulti } from '../src/geometria.js';
import { escuadraImpresion, fijacionImpresion, volumen, aristasAbiertas, caja3, stlBinario } from '../src/accesorios.js';
const ok = (c, m) => { if (!c) { console.error('✘ ' + m); process.exitCode = 1; } else console.log('✔ ' + m); };
const casi = (a, b, t) => Math.abs(a - b) <= t;

const po = perfilOrientado(perfilCatalogo('cor1710'), {});
ok(casi(po.D, 35.7, 1e-6) && casi(po.H, 18.4, 1e-6), `COR-1710 orientado ${po.D} × ${po.H}`);
ok(po.huecos.length === 1, 'cámara interior del tubo detectada');
const s0 = seccion(po, { P: 56, e: 20, holgura: 0.3, ranura: false });
ok(casi(s0.area + s0.areaAire, 1630.4, 1) && s0.funda.length === 1, `funda sin ranura: una pieza de ${s0.area.toFixed(1)} mm² + ${s0.areaAire.toFixed(1)} mm² de aire bajo la aleta (≈ 1630 en total)`);
const s = seccion(po, { P: 56, e: 20, holgura: 0.3 });
const rz = s.ranura;
ok(rz && rz.cara === 'exterior' && !rz.errores.length, `ranura automática en la cara exterior (eje ${rz.centro.toFixed(1)}, EPS bajo la llave ${rz.lig.toFixed(1)} mm)`);
ok(casi(s0.area - s.area, (rz.ancho + rz.boca) / 2 * rz.prof, 0.5) && rz.ancho > rz.boca, `ranura en cola de milano: quita ${(s0.area - s.area).toFixed(1)} mm² (boca ${rz.boca.toFixed(1)}, fondo ${rz.ancho.toFixed(1)}, prof. ${rz.prof})`);
ok(rz.tramo && rz.centro >= rz.tramo.a && rz.centro <= rz.tramo.b, `el tornillo cae sobre chapa del perfil (${rz.tramo.a.toFixed(1)}–${rz.tramo.b.toFixed(1)})`);
const so = seccion(po, { P: 56, e: 20, holgura: 0.3, caraRanura: 'obra' });
ok(so.ranura.cara === 'obra' && !so.ranura.errores.length && so.ranura.lig > 14, `ranura en la cara de obra (eje ${so.ranura.centro.toFixed(1)}, EPS ${so.ranura.lig.toFixed(1)} mm)`);
ok(validarSeccion(po, { P: 36, e: 20, holgura: 0.3, caraRanura: 'exterior' }).length > 0, 'ranura exterior sin recubrimiento rechazada');
ok(seccion(po, { P: 35.7, e: 20, holgura: 0.3 }).ranura.cara === 'obra', 'sin recubrimiento exterior la ranura automática va a la cara de obra');
ok(validarSeccion(po, { P: 56, e: 11, holgura: 0.3, caraRanura: 'obra' }).length === 0 && validarSeccion(po, { P: 56, e: 10, holgura: 0.3, caraRanura: 'obra' }).length > 0, 'cara de obra: e 11 admitido (6 mm de EPS bajo la llave), e 10 rechazado');
ok(s.funda.length === 1 && s.aire.length >= 1, 'una sola pieza: el hueco bajo la aleta queda de aire');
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
const pc4 = piezasHueco({ ancho: 1200, alto: 1300, lados: 4, remate: 'cajon' }, 20);
ok(!pc4.some(p => p.id === 'dintel') && pc4.find(p => p.id === 'jamba').L === 1320 && escuadrasHueco(4, 'cajon') === 2, 'remate con cajón: sin dintel, jambas alto + e (inglete abajo, recto arriba), 2 escuadras');
const pc3 = piezasHueco({ ancho: 900, alto: 2100, lados: 3, remate: 'cajon' }, 20);
ok(pc3.length === 1 && pc3[0].L === 2100 && pc3[0].corte === 'recto / recto' && escuadrasHueco(3, 'cajon') === 0, 'remate con cajón y 3 lados: dos jambas rectas, sin escuadras');
const pl = planCorte(pz3, { barra: 2000, kerf: 3 });
ok(pl.empalmes === 2 && pl.barras.length === 3, `jambas de 2120 → 2 empalmes, ${pl.barras.length} barras`);
ok(fijacionesPieza(1300) === 3 && fijacionesPieza(2000) === 5 && fijacionesPieza(300) === 2, 'fijaciones por pieza: a 150 mm de los extremos y cada ≤ 500 mm');

// Accesorios: sólidos cerrados, volumen positivo, apoyados en z = 0
for (const [nom, geos] of [['escuadra', escuadraImpresion(s)], ['fijación', fijacionImpresion(s)], ['escuadra (obra)', escuadraImpresion(so)], ['fijación (obra)', fijacionImpresion(so)]]) {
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

// Venta por barras de 2 m
{
  const { presupuesto, validar } = await import('../src/precio.js');
  globalThis.window = {}; await import('../../config/tarifas.js'); const TARIFAS = window.AISLANTECH_TARIFAS;
  const sb = seccion(po, { P: 56, e: 20, holgura: 0.3 });
  const p1 = presupuesto(sb, { barras: 1, escuadras: 0, fijaciones: 0, material: 'eps_g' }, TARIFAS);
  const p10 = presupuesto(sb, { barras: 10, escuadras: 0, fijaciones: 0, material: 'eps_g' }, TARIFAS);
  ok(p1.precioBarra > 0 && Math.abs((p10.base - p1.base) - 9 * p1.precioBarra) < 0.06, `precio por barra ${p1.precioBarra} €: 10 barras = 1 + 9 × barra`);
  const ps = presupuesto(sb, { barras: 3, escuadras: 2, material: 'eps_g' }, TARIFAS);
  ok(ps.medidas.fijaciones === 12 && ps.medidas.tornillos === 32, 'fijaciones sugeridas 4 por barra; tornillos = 4 × escuadras + 2 × fijaciones');
  ok(validar({ barras: 0 }, {}).length === 1 && validar({ barras: 5, escuadras: 4, fijaciones: 20 }, {}).length === 0, 'validación de barras y accesorios');
}

// Relleno interior: la funda llega hasta la cara acabada cuando el premarco sobresale del muro y la placa queda
// por dentro del premarco (con el muro por dentro del premarco, el encaje del muro cierra la funda: sin relleno)
{
  const { uInteriorFunda } = await import('../src/termico.js');
  ok(uInteriorFunda({ retranqueo: 20, pylCapas: 1, pylEspesor: 12.5, pylSeparacion: 20 }) === 0, 'muro por dentro del premarco: sin relleno (encaje)');
  const u = uInteriorFunda({ retranqueo: -10, pylCapas: 1, pylEspesor: 12.5, pylSeparacion: 20 });
  const s0 = seccion(po, { P: 56, e: 20, holgura: 0.3 }), s1 = seccion(po, { P: 56, e: 20, holgura: 0.3, uInt: u });
  ok(u === -22.5 && casi(s1.area - s0.area, 22.5 * s0.S + s0.areaAire, 2) && s1.areaAire < 0.5, `relleno interior ${-u} mm: +${Math.round(s1.area - s0.area)} mm² de EPS (el hueco bajo la aleta se une a la pieza)`);
  ok(uInteriorFunda({ retranqueo: -30, pylCapas: 1, pylEspesor: 15 }) === 0, 'premarco que sobresale: sin relleno');
}

// Encaje en el muro: si la cara interior del muro queda por dentro del premarco, el muro cierra la funda (sin relleno)
{
  const s1 = seccion(po, { P: 56, e: 20, holgura: 0.3, muro: { retranqueo: 30, pylCapas: 1, pylEspesor: 15 } });
  ok(s1.uInt === 0 && !s1.sube, `muro con encaje: la funda empieza en la cara interior del premarco (uInt ${s1.uInt})`);
  const m = muroEncaje({ xw: -30, xe: 220, uInt: 0, P: 56, S: s1.S, vTop: 200 });
  ok(m.length === 1 && casi(areaMulti(m), 250 * 200 - 56 * s1.S, 1), 'muro hasta la carpintería con el encaje de premarco + funda');
}

// Placa de yeso en el eje v: bajando por delante de la funda la recorta; quedándose corta, la funda sube a rellenar
{
  // premarco 5 mm por dentro de la cara del muro: la placa queda 10 mm por dentro del premarco (relleno de EPS)
  const base = { retranqueo: -5, pylCapas: 1, pylEspesor: 15 };
  const s0 = seccion(po, { P: 56, e: 20, holgura: 0.3, muro: base });
  const sb = seccion(po, { P: 56, e: 20, holgura: 0.3, muro: { ...base, pylBorde: -10 } });
  const sa = seccion(po, { P: 56, e: 20, holgura: 0.3, muro: { ...base, pylBorde: 10 } });
  ok(casi(s0.area - sb.area, 15 * 10, 1), `placa 10 mm por delante: la funda pierde ${Math.round(s0.area - sb.area)} mm² (15 × 10)`);
  ok(casi(sa.area - s0.area, 15 * 10, 1), `placa 10 mm corta: la funda sube bajo la placa y gana ${Math.round(sa.area - s0.area)} mm² (15 × 10)`);
  ok(validarSeccion(po, { P: 56, e: 20, holgura: 0.3, muro: { retranqueo: -30, pylCapas: 1, pylEspesor: 15, pylBorde: -30 } }).some(t => /atraviesa/.test(t)), 'la placa no puede atravesar el acero');
}

// La placa puede entrar en el hueco del premarco; los huecos estrechos quedan de aire y la funda es una sola pieza
{
  const muro = { retranqueo: 0, pylCapas: 1, pylEspesor: 12.5, pylBorde: -16 };
  const err = validarSeccion(po, { P: 56, e: 20, holgura: 0.3, muro });
  const s5 = seccion(po, { P: 56, e: 20, holgura: 0.3, muro, eMin: 5 }), s0b = seccion(po, { P: 56, e: 20, holgura: 0.3, muro, eMin: 0 });
  ok(!err.some(t => /atraviesa/.test(t)), 'placa bajando 16 mm por delante del premarco: admitida');
  ok(s5.funda.length === 1 && s0b.funda.length === 1, `una sola pieza siempre (aire con eMin 5: ${s5.areaAire.toFixed(0)} mm², con eMin 0: ${s0b.areaAire.toFixed(0)} mm²)`);
  const sAp = seccion(po, { P: 56, e: 20, holgura: 0.3, eMin: 5 });
  const xs = sAp.funda[0][0].map(p => p[0]), ys = sAp.funda[0][0].map(p => p[1]);
  ok(Math.min(...xs) === 0 && Math.max(...xs) === 56 && Math.max(...ys) === 38.4, 'la apertura no redondea las esquinas de la funda');
}
