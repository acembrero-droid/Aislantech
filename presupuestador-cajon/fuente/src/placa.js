// Placa de yeso laminado de la cara interior (obra). NUNCA se suministra ni se cobra: solo entra en el cálculo
// térmico, en la flecha (peso y rigidez, src/flecha.js), en la estimación acústica y en el dibujo. Valores de catálogo ORIENTATIVOS (se pueden sustituir en
// config/tarifas.js → placasYeso):
//  · Estándar tipo A (EN 520): λ 0,25 (Pladur N «≤ 0,25»; EN ISO 10456). Masa 12,5 mm ≈ 8,6 kg/m² (fichas: 8,1–8,9);
//    15 mm ≈ 10,5 kg/m² (fichas: 9,8–11,5).
//  · Acústica de alta densidad (≈ 1000 kg/m³), valores de la ficha de Knauf Diamant: 12,5 mm 12,8 kg/m², 15 mm 15,5 kg/m²,
//    λ 0,27 (UNE-EN 12664). Referencias parecidas: Pladur FONIC 12,5 ≈ 12,4 kg/m²; Placo Phonique BA13 11,8 kg/m².
export const PLACA_ESPESORES = [12.5, 15];
export const PLACA_CAPAS = [1, 2];
export const PLACAS_POR_DEFECTO = {
  estandar: { nombre: 'Placa de yeso laminado estándar (tipo A)', corto: 'estándar', lambda: 0.25, masa: { 12.5: 8.6, 15: 10.5 } },
  acustica: { nombre: 'Placa de yeso acústica de alta densidad', corto: 'acústica alta densidad', lambda: 0.27, masa: { 12.5: 12.8, 15: 15.5 } },
};
const fmt = v => String(v).replace('.', ',');

// Placa efectiva de una configuración, o null si no hay placa. catalogo: TAR.placasYeso (opcional).
export function placaDe(cfg, catalogo = {}) {
  if (!cfg || !cfg.pyl) return null;
  const tipos = { ...PLACAS_POR_DEFECTO };
  for (const [k, v] of Object.entries(catalogo || {})) tipos[k] = { ...(tipos[k] || {}), ...v, masa: { ...((tipos[k] || {}).masa || {}), ...((v || {}).masa || {}) } };
  const tipo = tipos[cfg.pylTipo] ? cfg.pylTipo : 'estandar', t = tipos[tipo];
  const espesor = PLACA_ESPESORES.includes(Number(cfg.pylEspesor)) ? Number(cfg.pylEspesor) : 12.5;
  const capas = PLACA_CAPAS.includes(Number(cfg.pylCapas)) ? Number(cfg.pylCapas) : 1;
  const masa1 = (t.masa || {})[espesor] ?? 0;
  return {
    tipo, capas, espesor, lambda: t.lambda, nombre: t.nombre, masa: capas * masa1, masaPlaca: masa1, espesorTotal: capas * espesor,
    texto: `${capas === 2 ? '2 × ' : ''}${fmt(espesor)} mm ${t.corto || t.nombre}`,
    clave: `${tipo}:${capas}x${espesor}:${t.lambda}`,
  };
}
