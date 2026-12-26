// Precio de las fundas de EPS para premarco. El bloque es idéntico al del Worker (worker/worker.js),
// que recalcula el pedido con los precios vigentes antes de mandar el importe a Redsys.
// ===================== INICIO BLOQUE FUNDAS (idéntico en fundas-premarco/js/precio.js)
const redondearFunda = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const ENTERO_FUNDA = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
// p: precios unitarios de la referencia (barra, escuadra, fijacion, manipulacion), ya con el margen
function subtotalFunda(p, barras, escuadras, fijaciones) {
  if (!ENTERO_FUNDA(barras, 1, 2000) || !ENTERO_FUNDA(escuadras, 0, 4000) || !ENTERO_FUNDA(fijaciones, 0, 20000)) return null;
  return redondearFunda(barras * p.barra + escuadras * p.escuadra + fijaciones * p.fijacion + p.manipulacion);
}
// ent: { preparacionPedido, portes2m, portes1m } del panel · entrega: envio2m | envio1m | taller
function totalesFundas(subtotales, ent, entrega) {
  const subtotal = redondearFunda(subtotales.reduce((a, b) => a + b, 0));
  const preparacion = subtotales.length ? ent.preparacionPedido : 0;
  const portes = !subtotales.length || entrega === 'taller' ? 0 : entrega === 'envio1m' ? ent.portes1m : ent.portes2m;
  const baseImponible = redondearFunda(subtotal + preparacion + portes);
  const iva = redondearFunda(baseImponible * 0.21);
  return { subtotal, preparacion, portes, baseImponible, iva, total: redondearFunda(baseImponible + iva) };
}
// ===================== FIN BLOQUE FUNDAS
export { subtotalFunda, totalesFundas, redondearFunda };
