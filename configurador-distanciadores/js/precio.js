// Precio de los distanciadores. La tarifa (€) se edita en el panel del Worker
// (/admin/distanciadores) y la web la lee de /api/precios-distanciadores.
// El bloque marcado se copia TAL CUAL en worker/worker.js, que recalcula el pedido antes de cobrar:
// si se cambia aquí hay que cambiarlo allí (lo comprueba worker/test-distanciadores.mjs).

// ===================== INICIO BLOQUE DISTANCIADORES =====================
// Este bloque es IDÉNTICO en configurador-distanciadores/js/precio.js y en worker/worker.js.
const RANGOS_DIST = {
  tubeD: [12, 60], tubeL: [10, 80], plateL: [15, 120], plateW: [6, 60], plateT: [2, 30],
  husD: [8, 50], husL: [8, 100], reg: [0, 100], regMax: [0, 100], hexAF: [2, 19], screwD: [3, 12], csinkD: [4, 24],
  clear: [0, 3], accessD: [0, 80],
};
const MAX_PIEZAS_LINEA_DIST = 20000;
const red2Dist = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const entreDist = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(+v) ? +v : 0));

// Llave Allen del husillo: la mayor de la serie normal que cabe dejando 1 mm de pared hasta el
// fondo de la rosca (rosca de 1,2 mm de profundidad, como el STEP) y 0,2 mm de holgura en el hexágono.
const LLAVES_DIST = [2, 2.5, 3, 4, 5, 6, 8, 10, 12, 14, 17, 19];
function llaveDist(husD) {
  const esquinasMax = husD - 2 * 1.2 - 2 * 1.0;
  const ok = LLAVES_DIST.filter((k) => (k + 0.2) * 1.1547 <= esquinasMax + 1e-9);
  return ok.length ? ok[ok.length - 1] : LLAVES_DIST[0];
}
// Taladro del tornillo a obra en el husillo: Ø nominal + 0,5 mm
const taladroTornilloDist = (screwD) => screwD + 0.5;

// Rangos y coherencia entre medidas (husillo dentro del casquillo, placa que cubre el casquillo…)
function limitarParamsDist(p) {
  const q = {};
  for (const [k, [a, b]] of Object.entries(RANGOS_DIST)) q[k] = entreDist(p && p[k], a, b);
  if (q.plateT > q.tubeL - 2) q.plateT = q.tubeL - 2;
  if (q.husD > q.tubeD - 2) q.husD = q.tubeD - 2;
  if (q.plateL < q.tubeD) q.plateL = q.tubeD;
  q.hexAF = llaveDist(q.husD); // siempre la mayor posible: no se elige
  if (taladroTornilloDist(q.screwD) > q.hexAF - 1) q.screwD = q.hexAF - 1.5;
  // la cabeza del tornillo entra por el hexágono: el avellanado no puede ser mayor que la llave
  if (q.csinkD > q.hexAF) q.csinkD = q.hexAF;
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
  const PI = Math.PI, rT = p.tubeD / 2, rH = p.husD / 2, rS = taladroTornilloDist(p.screwD) / 2, af = p.hexAF + 0.2;
  // parte de la placa que queda dentro del círculo del casquillo (franja de ancho plateW)
  const a = Math.min(p.plateW / 2, rT);
  const solape = 2 * (a * Math.sqrt(rT * rT - a * a) + rT * rT * Math.asin(a / rT));
  const casquillo = PI * rT * rT * p.tubeL + Math.max(0, p.plateL * p.plateW - solape) * p.plateT - PI * rH * rH * p.tubeL;
  const rE = Math.max(rH - 0.6, rS + 0.5); // radio medio del husillo roscado
  const husillo = Math.max(0, PI * rE * rE * p.husL - PI * rS * rS * p.husL - 0.866 * af * af * 5); // hexágono de 5 mm de fondo
  return (casquillo + husillo) / 1000;
}

// Peso de una pieza (g) = volumen × densidad del material (tarifa)
const gramosDist = (volCm3, t) => volCm3 * t.densidad;

// Una línea del pedido = una configuración (parámetros + pack): piezas y peso.
function lineaDist(params, pedido, t) {
  const p = limitarParamsDist(params), k = limitarPackDist(pedido);
  const cantidad = PACKS_DIST[k.pack].uds * k.packs;
  if (cantidad < 1 || cantidad > MAX_PIEZAS_LINEA_DIST) return { error: 'cantidad de piezas no válida' };
  const volumen = volumenDistCm3(p);
  return { params: p, pack: k, cantidad, volumen, gramos: gramosDist(volumen, t) };
}

// Pedido completo. La manipulación y el envío (t.gestionPedido: € por LÍNEA, es decir, por cada
// configuración del carrito; la clave conserva su nombre antiguo) no se muestran aparte: se reparten
// entre las piezas de esa línea y van dentro de su precio unitario. Así el precio de una línea no cambia
// al añadir o quitar otras.
// precio unitario = gramos × €/g + gestión / piezas de la línea (a céntimos); línea = unitario × piezas.
// Importes sin IVA.
function pedidoDist(items, t) {
  const ls = items.map((it) => lineaDist(it && it.params, it && it.pack, t));
  const bad = ls.find((l) => l.error);
  if (bad) return { error: bad.error };
  const piezas = ls.reduce((a, l) => a + l.cantidad, 0);
  const lineas = ls.map((l) => {
    const precioUnitario = red2Dist(l.gramos * t.porGramo + t.gestionPedido / l.cantidad);
    return { ...l, precioUnitario, subtotal: red2Dist(precioUnitario * l.cantidad) };
  });
  return { lineas, piezas };
}
// ===================== FIN BLOQUE DISTANCIADORES =====================

// Totales del pedido (misma fórmula que handleOrderDistanciadores del Worker)
export const IVA = 0.21;
export function totalesDist(subtotales) {
  const subtotal = red2Dist(subtotales.reduce((s, x) => s + x, 0));
  const portes = 0; // manipulación y envío van dentro del precio de las piezas
  const baseImponible = subtotal;
  const iva = red2Dist(baseImponible * IVA);
  return { subtotal, portes, baseImponible, iva, total: red2Dist(baseImponible + iva) };
}

export { RANGOS_DIST, PACKS_DIST, limitarParamsDist, limitarPackDist, llaveDist, taladroTornilloDist, volumenDistCm3, gramosDist, lineaDist, pedidoDist, red2Dist };
