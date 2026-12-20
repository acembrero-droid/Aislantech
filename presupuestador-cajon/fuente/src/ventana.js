// Simulación de ventana con persiana (SOLO VISUAL: no entra en el cálculo térmico, el precio ni el DXF).
// La lama y el Ø de enrollamiento salen del sistema de persiana elegido (datos/persianas-viento.js), con la
// misma fórmula que la comprobación de la persiana: Ø = √(eje² + k · longitud enrollada).
import { lamaDe, diametroRollo } from './viento.js';

export const VENTANA_POR_DEFECTO = { on: true, alto: 1200, cierre: 0.5 };

// v: { alto, cierre, sistema, eje }
export function enrollado(v) {
  const lama = lamaDe(v.sistema) || { nombre: 'lama', alto: 39, espesor: 10 * Math.PI / 4, k: 10 };
  const eje = v.eje || 60;
  return { D: diametroRollo(v.alto * (1 - v.cierre), lama.k, eje), Dmax: diametroRollo(v.alto, lama.k, eje), lama };
}
