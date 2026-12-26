// Conexión con el Worker de pagos de Aislantech (Redsys). La tarifa NO está aquí: se edita en
// https://aislantech-payment.a-cembrero.workers.dev/admin/distanciadores y la web la lee al cargar.
export const CONFIG = {
  worker: 'https://aislantech-payment.a-cembrero.workers.dev',
  moneda: 'EUR',
  // Variante de las condiciones para los distanciadores: actualizar al cambiar condiciones-distanciadores.html
  condicionesVersion: 'D-2026-12a',
  condicionesUrl: 'https://www.aislantech.es/condiciones-distanciadores.html',
  // Solo para mostrar algo si no se puede leer la tarifa (p. ej. fuera de aislantech.es). Con estos
  // valores NO se puede pagar: el botón se desactiva hasta leer la tarifa real.
  tarifaOrientativa: { porGramo: 0.12, densidad: 1.25, gestionPedido: 8.5 },
};

export async function cargarTarifa() {
  const r = await fetch(CONFIG.worker + '/api/precios-distanciadores', { cache: 'no-store' });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const t = await r.json();
  for (const k of Object.keys(CONFIG.tarifaOrientativa)) if (!Number.isFinite(t[k])) throw new Error('tarifa incompleta');
  return t;
}
