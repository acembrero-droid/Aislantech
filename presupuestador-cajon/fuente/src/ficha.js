// Datos técnicos de un cajón que comparten la web (app.js) y la API pública del Worker (worker/cajon/entrada.mjs):
// opciones de la estimación acústica y resumen de acústica + huella de CO₂. Un solo código para que la API dé
// exactamente lo mismo que la pantalla.
import { material, materialRecrecido } from './precio.js';
import { placaDe } from './placa.js';
import { atenuacion } from './acustica.js';
import { huellaCajon } from './co2.js';

// Densidades y masas para atenuacion(): material del cajón, lámina, placa de yeso de la configuración y recrecido.
export function opcionesAcustica(c, tar) {
  const d = material(tar, c.material).densidad, pl = placaDe(c, tar.placasYeso || {}), lam = tar.laminaAcustica || {}, rec = materialRecrecido(tar);
  return { ...(tar.acustica || {}), ...(lam.densidad ? { densidadLamina: lam.densidad } : {}), ...(d > 0 ? { densidadEPS: d } : {}),
    ...(pl ? { masaPlaca: pl.masa } : {}), ...(rec.densidad > 0 ? { densidadRecrecido: rec.densidad } : {}) };
}
// { acustica: { Dne, RA, fiable, mInf } | null, co2: huellaCajon() | null }: cada parte es null si no se puede calcular.
export function fichaCajon(sec, c, tar) {
  let acustica = null, co2 = null;
  try { const a = atenuacion(sec, c, opcionesAcustica(c, tar)); acustica = { Dne: a.Dne, RA: a.RA, fiable: a.fiable, mInf: a.mInf, lamina: a.lamina, pyl: a.pyl }; } catch { acustica = null; }
  try { const h = huellaCajon(sec, c, tar); co2 = Number.isFinite(h.co2) ? h : null; } catch { co2 = null; }
  return { acustica, co2 };
}
