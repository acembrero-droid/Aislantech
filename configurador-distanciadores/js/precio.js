// Precio de los distanciadores. La tarifa (€) se edita en el panel del Worker
// (/admin/distanciadores) y la web la lee de /api/precios-distanciadores.
// El bloque marcado se copia TAL CUAL en worker/worker.js, que recalcula el pedido antes de cobrar:
// si se cambia aquí hay que cambiarlo allí (lo comprueba worker/test-distanciadores.mjs).

// ===================== INICIO BLOQUE DISTANCIADORES =====================
// Este bloque es IDÉNTICO en configurador-distanciadores/js/precio.js y en worker/worker.js.
const RANGOS_DIST = {
  baseD: [12, 80], baseT: [1, 15], bodyD: [8, 50], bodyH: [4, 120], headD: [8, 80], headT: [1, 15],
  reg: [0, 40], regMax: [0, 60], screwD: [3, 12], csinkD: [4, 24], clear: [0, 3], accessD: [0, 80],
};
const MAX_PIEZAS_LINEA_DIST = 20000;
const red2Dist = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const entreDist = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(+v) ? +v : 0));

function limitarParamsDist(p) {
  const q = {};
  for (const [k, [a, b]] of Object.entries(RANGOS_DIST)) q[k] = entreDist(p && p[k], a, b);
  if (q.reg > q.regMax) q.reg = q.regMax;
  if (q.csinkD < q.screwD) q.csinkD = q.screwD;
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

// Volumen aproximado de una pieza (cm³): base + cuerpo + cabeza + husillo − paso del tornillo
function volumenDistCm3(p) {
  const A = (r) => Math.PI * r * r;
  const v = A(p.baseD / 2) * p.baseT + A(p.bodyD / 2) * p.bodyH + A(p.headD / 2) * p.headT +
    A(Math.max(p.screwD / 2 + 0.8, p.bodyD / 2 - 3)) * (p.regMax + p.reg) - A(p.screwD / 2) * (p.baseT + p.bodyH);
  return v / 1000;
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
