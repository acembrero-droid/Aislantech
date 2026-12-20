// Simulación de ventana con persiana (SOLO VISUAL: no entra en el cálculo térmico, el precio ni el DXF).
// Lamas y eje ORIENTATIVOS. El Ø de enrollado es una estimación geométrica (espiral de Arquímedes):
//   D = √(d_eje² + 4 · L_enrollada · e_lama / π)
// Las tablas de los fabricantes dan valores algo mayores por la holgura entre lamas: tómalo como orientación.
export const LAMAS = {
  pvc45: { nombre: 'PVC 45 × 14 mm', alto: 45, espesor: 14, eje: 60 },
  alu37: { nombre: 'Aluminio 37 × 9 mm', alto: 37, espesor: 9, eje: 40 },
};
export const VENTANA_POR_DEFECTO = { on: true, alto: 1200, cierre: 0.5, lama: 'alu37' };
export const LIMITES_VENTANA = { alto: [500, 3000] };

export function enrollado({ alto, cierre, lama }) {
  const l = LAMAS[lama] || LAMAS.alu37;
  const Lr = alto * (1 - cierre) + 100;          // longitud enrollada + ~100 mm de paño libre hasta la guía
  return { D: Math.sqrt(l.eje ** 2 + 4 * Lr * l.espesor / Math.PI), Dmax: Math.sqrt(l.eje ** 2 + 4 * (alto + 100) * l.espesor / Math.PI), lama: l };
}
