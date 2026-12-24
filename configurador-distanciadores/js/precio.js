// Precio de los distanciadores. La tarifa (€) se edita en el panel del Worker
// (/admin/distanciadores) y la web la lee de /api/precios-distanciadores.
// El bloque marcado se copia TAL CUAL en worker/worker.js, que recalcula el pedido antes de cobrar:
// si se cambia aquí hay que cambiarlo allí (lo comprueba worker/test-distanciadores.mjs).

// ===================== INICIO BLOQUE DISTANCIADORES =====================
// Este bloque es IDÉNTICO en configurador-distanciadores/js/precio.js y en worker/worker.js.
const RANGOS_DIST = {
  tubeD: [12, 60], tubeL: [10, 80], plateL: [15, 120], plateW: [6, 60], plateT: [2, 30],
  husD: [8, 50], husL: [8, 100], reg: [0, 100], regMax: [0, 100], screwD: [3, 12], csinkD: [4, 24],
  clear: [0, 3], accessD: [0, 80],
};
const MAX_PIEZAS_LINEA_DIST = 20000;
const red2Dist = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const entreDist = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(+v) ? +v : 0));

// Rangos y coherencia entre medidas (husillo dentro del casquillo, placa que cubre el casquillo…)
function limitarParamsDist(p) {
  const q = {};
  for (const [k, [a, b]] of Object.entries(RANGOS_DIST)) q[k] = entreDist(p && p[k], a, b);
  if (q.plateT > q.tubeL - 2) q.plateT = q.tubeL - 2;
  if (q.husD > q.tubeD - 2) q.husD = q.tubeD - 2;
  if (q.plateL < q.tubeD) q.plateL = q.tubeD;
  if (q.screwD > q.husD - 3) q.screwD = q.husD - 3;
  if (q.csinkD > q.husD - 1) q.csinkD = q.husD - 1;
  if (q.csinkD < q.screwD) q.csinkD = q.screwD;
  // carrera: siempre quedan 4 mm de rosca (2 hilos de paso 2) dentro del casquillo
  if (q.regMax > Math.max(0, q.husL - 4)) q.regMax = Math.max(0, q.husL - 4);
  if (q.reg > q.regMax) q.reg = q.regMax;
  return q;
}

// Se vende por packs. El cliente elige el pack y cuántos.
const PACKS_DIST = {
  ventana: { uds: 8, texto: 'Pack ventana' },
  balconera: { uds: 12, texto: 'Pack balconera' },
  p25: { uds: 25, texto: 'Pack 25' },
  p50: { uds: 50, texto: 'Pack 50' },
  p100: { uds: 100, texto: 'Pack 100' },
  p200: { uds: 200, texto: 'Pack 200' },
};
function limitarPackDist(k) {
  k = k || {};
  return { pack: Object.prototype.hasOwnProperty.call(PACKS_DIST, k.pack) ? k.pack : 'ventana', packs: Math.round(entreDist(k.packs, 1, 999)) };
}

// Volumen aproximado de un distanciador (cm³): casquillo con placa + husillo.
// Contra el STEP de Onshape (Part Studio 2) da un 4 % más: no descuenta roscas, chaflanes ni taladros de la placa.
function volumenDistCm3(p) {
  const PI = Math.PI, rT = p.tubeD / 2, rH = p.husD / 2, rS = p.screwD / 2;
  // parte de la placa que queda dentro del círculo del casquillo (franja de ancho plateW)
  const a = Math.min(p.plateW / 2, rT);
  const solape = 2 * (a * Math.sqrt(rT * rT - a * a) + rT * rT * Math.asin(a / rT));
  const casquillo = PI * rT * rT * p.tubeL + Math.max(0, p.plateL * p.plateW - solape) * p.plateT - PI * rH * rH * p.tubeL;
  const rE = Math.max(rH - 0.6, rS + 0.5); // radio medio del husillo roscado
  const husillo = Math.max(0, PI * rE * rE * p.husL - PI * rS * rS * p.husL - 0.866 * 100 * 5);
  return (casquillo + husillo) / 1000;
}

// Peso de una pieza (g) = volumen × densidad del material (tarifa)
const gramosDist = (volCm3, t) => volCm3 * t.densidad;
function precioUnitarioDist(gramos, t) {
  return red2Dist(gramos * t.porGramo);
}

// Una línea del pedido = una configuración (parámetros + pack). Importes sin IVA.
// Los portes (t.portesPedido) se cobran una vez por pedido, en totalesDist.
function lineaDist(params, pedido, t) {
  const p = limitarParamsDist(params), k = limitarPackDist(pedido);
  const cantidad = PACKS_DIST[k.pack].uds * k.packs;
  if (cantidad < 1 || cantidad > MAX_PIEZAS_LINEA_DIST) return { error: 'cantidad de piezas no válida' };
  const volumen = volumenDistCm3(p);
  const gramos = gramosDist(volumen, t);
  const precioUnitario = precioUnitarioDist(gramos, t);
  return { params: p, pack: k, cantidad, volumen, gramos, precioUnitario, subtotal: red2Dist(precioUnitario * cantidad) };
}
// ===================== FIN BLOQUE DISTANCIADORES =====================

// Totales del pedido (misma fórmula que handleOrderDistanciadores del Worker)
export const IVA = 0.21;
export function totalesDist(subtotales, portes) {
  const subtotal = red2Dist(subtotales.reduce((s, x) => s + x, 0));
  const baseImponible = red2Dist(subtotal + portes);
  const iva = red2Dist(baseImponible * IVA);
  return { subtotal, portes, baseImponible, iva, total: red2Dist(baseImponible + iva) };
}

export { RANGOS_DIST, PACKS_DIST, limitarParamsDist, limitarPackDist, volumenDistCm3, gramosDist, precioUnitarioDist, lineaDist, red2Dist };
