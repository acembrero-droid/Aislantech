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

function limitarBarraDist(b) {
  b = b || {};
  return {
    L: entreDist(b.L, 100, 8000),
    mode: b.mode === 'lista' ? 'lista' : 'auto',
    n: Math.round(entreDist(b.n, 1, 60)),
    e: entreDist(b.e, 0, 2000),
    lista: String(b.lista || '').slice(0, 2000),
    barras: Math.round(entreDist(b.barras, 1, 999)),
  };
}

// Posiciones de los distanciadores a lo largo de una barra (mm desde un extremo)
function posicionesDist(bar) {
  if (bar.mode === 'lista') {
    return String(bar.lista || '')
      .split(/[;,\s]+/)
      .filter((t) => t !== '')
      .map(Number)
      .filter((v) => Number.isFinite(v) && v >= 0 && v <= bar.L)
      .sort((a, b) => a - b);
  }
  const n = Math.max(1, Math.round(bar.n));
  if (n === 1) return [bar.L / 2];
  const a = bar.e, b = bar.L - bar.e;
  return Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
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

function precioUnitarioDist(volCm3, t) {
  return red2Dist(Math.max(t.minimoPorPieza, t.fijoPorPieza + volCm3 * t.porCm3));
}

// Una línea del pedido = una configuración (parámetros + reparto en barra). Importes sin IVA.
function lineaDist(params, barra, t) {
  const p = limitarParamsDist(params), bar = limitarBarraDist(barra);
  const cantidad = posicionesDist(bar).length * bar.barras;
  if (cantidad < 1 || cantidad > MAX_PIEZAS_LINEA_DIST) return { error: 'cantidad de piezas no válida' };
  const volumen = volumenDistCm3(p);
  const precioUnitario = precioUnitarioDist(volumen, t);
  return { params: p, bar, cantidad, volumen, precioUnitario, subtotal: red2Dist(precioUnitario * cantidad + t.preparacionPorConfig) };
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

export { RANGOS_DIST, limitarParamsDist, limitarBarraDist, posicionesDist, volumenDistCm3, precioUnitarioDist, lineaDist, red2Dist };
