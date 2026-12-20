// Comprobación de src/viento.js (persiana: viento UNE-EN 13659 + CTE y enrollamiento).
// 1) Paridad con las funciones de «Análisis viento persianas.html» si la página está a mano (en el repositorio,
//    o con VIENTO_HTML=<ruta>): mismas tablas, misma presión, clase, ancho máximo y Ø de enrollamiento.
// 2) Casos de referencia calculados a mano.
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const aqui = p => fileURLToPath(new URL(p, import.meta.url));
const datos = ['../datos/persianas-viento.js', '../../../datos/persianas-viento.js'].map(aqui).find(existsSync);
if (!datos) throw new Error('No encuentro datos/persianas-viento.js');
vm.runInThisContext(readFileSync(datos, 'utf8'));
const V = await import('../src/viento.js');
const D = V.datosViento();
let fallos = 0;
const ok = (c, t) => { console.log((c ? 'OK  ' : 'FALLO ') + t); if (!c) fallos++; };
const cerca = (a, b, tol = 1e-9) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));

// --- 1) paridad con la página de viento ---
const html = [process.env.VIENTO_HTML, '../../../Análisis viento persianas.html', '../../aislantech/Análisis viento persianas.html'].filter(Boolean).map(p => p.startsWith('/') ? p : aqui(p)).find(existsSync);
if (!html) console.log('--  paridad con la página de viento: página no encontrada (VIENTO_HTML=<ruta> para comprobarla)');
else {
  const s = readFileSync(html, 'utf8');
  const fn = nombre => {                      // extrae «function nombre(...) { ... }» con llaves equilibradas
    const i = s.indexOf(`function ${nombre}(`); if (i < 0) throw new Error('falta ' + nombre);
    let j = s.indexOf('{', i), n = 0;
    for (let k = j; k < s.length; k++) { if (s[k] === '{') n++; else if (s[k] === '}' && --n === 0) return s.slice(i, k + 1); }
  };
  const ctx = { window: { AISLANTECH_VIENTO: D }, CTE_PARAMS: D.CTE_PARAMS, SISTEMAS_DATA: D.SISTEMAS, Math };
  vm.createContext(ctx);
  vm.runInContext(['calcCe', 'velocidadAPresion', 'getClaseFromPressure', 'getMaxWidth', 'calcDiametroEnrollamiento'].map(fn).join('\n') + '\nthis.P = { calcCe, velocidadAPresion, getClaseFromPressure, getMaxWidth, calcDiametroEnrollamiento };', ctx);
  const P = ctx.P;
  ok(s.includes('datos/persianas-viento.js'), 'la página de viento carga datos/persianas-viento.js');
  let n = 0, mal = 0;
  for (const vb of Object.values(D.VB_ZONA)) for (const g of Object.keys(D.CTE_PARAMS)) for (const z of [0.5, 1, 3, 5, 7.5, 10, 20, 50, 120]) {
    n++; const pa = V.presionPersiana(vb, z, g, D), ref = P.velocidadAPresion(vb) * P.calcCe(z, g) * D.CP_PERSIANA * 1000;
    if (!cerca(pa, ref) || V.claseViento(pa, D) !== P.getClaseFromPressure(ref)) mal++;
  }
  ok(mal === 0, `presión y clase: ${n} casos (3 zonas × 5 entornos × 9 alturas), ${mal} distintos`);
  n = 0; mal = 0;
  for (const [k, sis] of Object.entries(D.SISTEMAS)) for (const c of ['V2', 'V3', 'V4', 'V5', 'V6']) for (const alto of [600, 1000, 1450, 1800, 2000, 2250]) {
    n++; if (!cerca(V.anchoMaximo(sis, alto, c).ancho, P.getMaxWidth(k, alto, c))) mal++;
  }
  ok(mal === 0, `ancho máximo por paño dentro de la tabla: ${n} casos, ${mal} distintos`);
  n = 0; mal = 0;
  for (const sis of Object.values(D.SISTEMAS)) for (const e of D.EJES) for (const alto of [500, 1500, 2600]) { n++; if (!cerca(V.diametroRollo(alto, sis.k, e), P.calcDiametroEnrollamiento(alto, sis.k, e))) mal++; }
  ok(mal === 0, `Ø de enrollamiento: ${n} casos, ${mal} distintos`);
  const s2250 = D.SISTEMAS['CONF-45-D'];
  ok(V.anchoMaximo(s2250, 2400, 'V4').fuera && V.anchoMaximo(s2250, 2400, 'V4').ancho === null && P.getMaxWidth('CONF-45-D', 2400, 'V4') > 0,
    `alto 2400 > 2250 ensayado: aquí «fuera de tabla» (la página extrapola a ${Math.round(P.getMaxWidth('CONF-45-D', 2400, 'V4'))} mm)`);
}

// --- 2) casos de referencia ---
// Zona C (29 m/s), entorno IV (k 0,22 · L 0,3 · Z 5), z = 10 m:
// F = 0,22·ln(10/0,3) = 0,77143 · ce = F·(F + 1,54) = 1,78316 · p = 0,625·29²·1,78316·0,18 = 168,71 Pa → V3
const pC = V.presionPersiana(29, 10, 'IV', D);
ok(Math.abs(pC - 168.71) < 0.05 && V.claseViento(pC, D) === 'V3', `zona C, IV, 10 m: p = ${pC.toFixed(2)} Pa (ref 168,71) → ${V.claseViento(pC, D)}`);
// Zona A (26), entorno V (k 0,24 · L 1 · Z 10), z = 3 m → z = Z = 10: F = 0,24·ln 10 = 0,55262 · ce = 0,55262·(0,55262+1,68) = 1,23379
// p = 0,625·676·1,23379·0,18 = 93,83 Pa → por debajo de V2
const pA = V.presionPersiana(26, 3, 'V', D);
ok(Math.abs(pA - 93.83) < 0.05 && V.claseViento(pA, D) === null, `zona A, V, 3 m: p = ${pA.toFixed(2)} Pa (ref 93,83) → < V2`);
const op = { on: true, zona: 'C', entorno: 'IV', altura: 10, sistema: 'CONF-39-A', eje: 60 };
// CONF-39-A, V3: 1450 → 2900, 2250 → 2200 · alto 1850: 2900 − 700·400/800 = 2550 mm
let r = V.comprobarPersiana({ ancho: 1500, alto: 1850 }, 190, op, D);
ok(r.estado === 'ok' && Math.abs(r.viento.anchoMax - 2550) < 1e-9 && r.viento.panos === 1 && Math.abs(r.D - Math.sqrt(3600 + 18500)) < 1e-9 && r.cabe,
  `1500 × 1850, CONF-39-A Ø60, cámara 190: ${r.estado} · ancho máx. ${r.viento.anchoMax} mm · rollo Ø ${r.D.toFixed(1)} mm`);
r = V.comprobarPersiana({ ancho: 3000, alto: 1850 }, 190, op, D);
ok(r.estado === 'panos' && r.viento.panos === 2 && r.alternativa && r.alternativa.D <= 190, `3000 × 1850: ${r.viento.panos} paños → alternativa ${r.alternativa.sistema} Ø${r.alternativa.eje} (rollo Ø ${r.alternativa.D.toFixed(1)})`);
r = V.comprobarPersiana({ ancho: 1500, alto: 2400 }, 190, op, D);
ok(r.estado === 'consultar' && r.viento.fuera && r.viento.panos === null, `alto 2400: ${r.estado}`);
r = V.comprobarPersiana({ ancho: 1500, alto: 3000 }, 190, { ...op, on: false, sistema: 'EXTR-73-E' }, D);
ok(r.estado === 'no-cabe' && !r.viento && r.alternativa && r.alternativa.D <= 190, `EXTR-73-E alto 3000 en cámara 190: rollo Ø ${r.D.toFixed(0)} no cabe → ${r.alternativa.sistema} Ø${r.alternativa.eje}`);
ok(V.comprobarPersiana({ ancho: 1500, alto: NaN }, 190, op, D) === null && V.comprobarPersiana({ ancho: 1500, alto: 1200 }, 190, { ...op, sistema: 'X' }, D) === null, 'sin alto o sin sistema: sin comprobación');
const lama = V.lamaDe('CONF-39-A', D);
ok(lama.alto === 39 && Math.abs(lama.espesor - 10 * Math.PI / 4) < 1e-12, `lama 3D de CONF-39-A: ${lama.alto} mm · espesor equivalente ${lama.espesor.toFixed(2)} mm`);
console.log(fallos ? `FALLOS: ${fallos}` : 'TODO OK'); process.exit(fallos ? 1 : 0);
