// =====================================================================
//  CATÁLOGO Y TARIFA DEL CONFIGURADOR DE MUEBLES
//  Se edita aquí; después ejecuta «node version.mjs». OJO: este archivo es PÚBLICO.
//
//  Precios de REFERENCIA, sin IVA, copiados el 29-12-2026 de la tienda en línea de
//  Fustes Pram (Argentona): primer tramo de cantidad, sin descuento. Cambian; revísalos.
// =====================================================================
export const TARIFA = {
  fecha: '29-12-2026',
  iva: 0.21,
  grosorCanto: 1,        // mm del canto PVC; se descuenta en la medida de corte
  mermaCanto: 0.10,      // 10 % de más por testas y sobrantes (hipótesis propia)
  kerf: 4,               // mm que se come la sierra (hipótesis propia)
  refilo: 10,            // mm que se sanean en cada borde de la plancha (hipótesis propia)
  cortePlancha: 10,      // € por plancha: «mínimo 10 € por tablero hasta 7 cortes». Con más cortes, a consultar.
  cortesIncluidos: 7,
  // € por unidad, con el nombre exacto de la lista de herrajes. Lo que no esté aquí se lista
  // pero NO se suma, y se avisa. Ej.: 'Tornillo confirmat 7×50': 0.06
  herrajes: {},
  // Pegado, mecanizado, montaje, recargo y medidas de herraje: cada taller los pone en «Ajustes del taller»
  // (se guardan en su navegador). Valores iniciales en js/ajustes.js.
};

// gruesos: { mm: [[largo, ancho, € por plancha, plazo si no está en stock], …] }   largo = sentido de la veta
// canto (€/m): fino = tablero hasta 19 mm (tira de 22), grueso = 25-30 mm (tira de ~45).
//   pegado: true → el precio incluye pegarlo. Sin «pegado» es SOLO el material.
// densidad (kg/m³) y E (N/mm²) son valores ORIENTATIVOS para peso y flecha; por defecto, aglomerado melaminado.
// textura: 'images/acabados/xxx.jpg' (opcional) sustituye a la veta dibujada. Imagen con la veta en vertical.
const melamina = { densidad: 650, E: 1600 };
export const CATALOGO = [
  // --- Blancos ---
  { id: "blanco-ideal-glow-brillo", nombre: "Blanco Ideal Glow brillo", familia: "Blancos", color: "#fdfdfc", canto: { fino: 2.71, grueso: null, pegado: true }, gruesos: { 18: [[2800, 1220, 163.51]] } },
  { id: "blanco-ideal-matt", nombre: "Blanco Ideal Matt", familia: "Blancos", color: "#f8f8f6", canto: { fino: 2.81, grueso: 3.56, pegado: true }, gruesos: { 18: [[2800, 1220, 179.85]] } },
  { id: "blanco-laca", nombre: "Blanco Laca", familia: "Blancos", color: "#fafaf8", canto: { fino: 2.81, grueso: 3.56, pegado: true }, gruesos: { 10: [[2850, 2100, 79.49]], 16: [[2850, 2100, 87.38]], 19: [[2850, 2100, 96.62]], 30: [[2850, 2100, 132.46]] } },
  { id: "blanco-liso", nombre: "Blanco Liso", familia: "Blancos", color: "#f6f6f4", canto: { fino: 2.24, grueso: 3.49, pegado: true }, gruesos: { 10: [[2440, 1220, 27.98]], 16: [[2440, 1220, 31.0]], 19: [[2440, 1220, 35.11], [3660, 2100, 109.1]], 25: [[2440, 1220, 35.12]], 30: [[2440, 1220, 50.59]] } },
  { id: "blanco-soft-3", nombre: "Blanco Soft 3", familia: "Blancos", color: "#f4f4f1", canto: { fino: 2.25, grueso: 3.52, pegado: true }, gruesos: { 10: [[2440, 1220, 27.98]], 16: [[2440, 1220, 31.0]], 19: [[2440, 1220, 35.11], [2850, 2100, 70.58]], 30: [[2440, 1220, 50.59]] } },
  { id: "blanco-soft-3-hidrofugo", nombre: "Blanco Soft 3 hidrófugo", familia: "Blancos", color: "#f1f3f0", canto: { fino: 2.25, grueso: 3.52, pegado: true }, gruesos: { 16: [[2440, 1220, 40.62]] } },
  // --- Maderas ---
  { id: "bohemian-blanco", nombre: "Bohemian Blanco", familia: "Maderas", color: "#f0efed", veta: true, color2: "#edecea", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 35.87]], 19: [[2440, 1220, 44.19]] } },
  { id: "cambrian-oak", nombre: "Cambrian Oak", familia: "Maderas", color: "#b49a7d", veta: true, color2: "#a58d72", canto: { fino: 1.93, grueso: null, pegado: true }, gruesos: { 10: [[2440, 1220, 27.27], [2850, 2100, 54.82, "3 días"]], 19: [[2440, 1220, 33.71], [2850, 2100, 67.78, "3 días"]], 30: [[2850, 2100, 96.91, "3 días"]] } },
  { id: "cedro-diambi", nombre: "Cedro Diambi", familia: "Maderas", color: "#b15f21", veta: true, color2: "#ab5818", canto: { fino: 0.51, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 26.52]], 16: [[2440, 1220, 29.08]], 19: [[2440, 1220, 30.93]] } },
  { id: "cognac", nombre: "Cognac", familia: "Maderas", color: "#ad927a", veta: true, color2: "#9d836a", canto: { fino: 0.43, grueso: 1.59 }, gruesos: { 10: [[2850, 2100, 97.97]], 19: [[2850, 2100, 119.72]], 30: [[2850, 2100, 147.13, "3 días"]] } },
  { id: "haya-bama", nombre: "Haya Bama", familia: "Maderas", color: "#dbae7d", veta: true, color2: "#d7a978", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 35.87]], 16: [[2440, 1220, 39.7]], 19: [[2440, 1220, 44.19]] } },
  { id: "hickory-frida", nombre: "Hickory Frida", familia: "Maderas", color: "#d4ba97", veta: true, color2: "#ceb491", canto: { fino: 0.67, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 38.58]], 19: [[2440, 1220, 46.89], [2850, 2100, 94.28, "3 días"]] } },
  { id: "maple-blanco", nombre: "Maple Blanco", familia: "Maderas", color: "#f9eacf", veta: true, color2: "#f8e9cc", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 35.87]], 19: [[2440, 1220, 44.19]], 30: [[2850, 2100, 123.81, "Consultar"]] } },
  { id: "negro-trinidad", nombre: "Negro Trinidad", familia: "Maderas", color: "#272727", veta: true, color2: "#202020", canto: { fino: 0.8, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 141.22]] } },
  { id: "nogal-boheme", nombre: "Nogal Boheme", familia: "Maderas", color: "#c9b29b", veta: true, color2: "#c3ab93", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 72.13]], 19: [[2850, 2100, 88.84]] } },
  { id: "nogal-fausto", nombre: "Nogal Fausto", familia: "Maderas", color: "#a28f76", veta: true, color2: "#99876f", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 72.13]], 19: [[2850, 2100, 88.84]], 30: [[2850, 2100, 123.81]] } },
  { id: "nogal-slow", nombre: "Nogal Slow", familia: "Maderas", color: "#a0754e", veta: true, color2: "#976c47", canto: { fino: 0.67, grueso: 1.34 }, gruesos: { 10: [[2440, 1220, 35.87]], 19: [[2440, 1220, 44.19]], 30: [[2850, 2100, 123.81, "3 días"]] } },
  { id: "nogal-valentina", nombre: "Nogal Valentina", familia: "Maderas", color: "#734e3b", veta: true, color2: "#614135", canto: { fino: 0.67, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 38.58]], 19: [[2440, 1220, 46.89]], 30: [[2850, 2100, 129.25, "3 días"]] } },
  { id: "nordico", nombre: "Nórdico", familia: "Maderas", color: "#d7d0cb", veta: true, color2: "#cfc7c2", canto: { fino: 0.75, grueso: 0.94 }, gruesos: { 10: [[2850, 2100, 97.97]], 19: [[2850, 2100, 119.72]] } },
  { id: "olmo-grace", nombre: "Olmo Grace", familia: "Maderas", color: "#e8ddcc", veta: true, color2: "#e2d5c4", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 77.57]], 19: [[2850, 2100, 94.28]] } },
  { id: "olmo-sabi", nombre: "Olmo Sabi", familia: "Maderas", color: "#a27553", veta: true, color2: "#926a4e", canto: { fino: 0.48, grueso: 0.96 }, gruesos: { 10: [[2440, 1220, 38.58]], 19: [[2440, 1220, 46.89]] } },
  { id: "olmo-wabi", nombre: "Olmo Wabi", familia: "Maderas", color: "#75695e", veta: true, color2: "#65594e", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 38.58]], 19: [[2440, 1220, 46.89]] } },
  { id: "quebec-claro", nombre: "Quebec Claro", familia: "Maderas", color: "#e6dbd1", veta: true, color2: "#d9ccc3", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 99.96]], 19: [[2850, 2100, 119.73]] } },
  { id: "roble-amazona", nombre: "Roble Amazona", familia: "Maderas", color: "#c29771", veta: true, color2: "#bb8f6a", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 35.87], [2850, 2100, 72.13, "3 días"]], 19: [[2440, 1220, 44.19], [2850, 2100, 88.84, "3 días"]], 30: [[2850, 2100, 123.81, "3 días"]] } },
  { id: "roble-aurora", nombre: "Roble Aurora", familia: "Maderas", color: "#c8b198", veta: true, color2: "#c1ab93", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 35.87], [2850, 2100, 72.13, "3 días"]], 19: [[2440, 1220, 44.19], [2850, 2100, 88.84, "3 días"]], 30: [[2440, 1220, 61.58], [2850, 2100, 123.81, "3 días"]] } },
  { id: "roble-calima", nombre: "Roble Calima", familia: "Maderas", color: "#eedabc", veta: true, color2: "#ecd5b6", canto: { fino: 0.48, grueso: 0.96 }, gruesos: { 10: [[2850, 2100, 121.91]], 19: [[2850, 2100, 141.22]] } },
  { id: "roble-estai", nombre: "Roble Estai", familia: "Maderas", color: "#d8b895", veta: true, color2: "#d3b18c", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 121.91]], 19: [[2850, 2100, 141.22]] } },
  { id: "roble-hera", nombre: "Roble Hera", familia: "Maderas", color: "#d7a67b", veta: true, color2: "#d09f77", canto: { fino: 0.65, grueso: 1.34 }, gruesos: { 10: [[2440, 1220, 35.87], [2850, 2100, 72.13, "3 días"]], 19: [[2440, 1220, 44.19], [2850, 2100, 88.84, "3 días"]] } },
  { id: "roble-hercules", nombre: "Roble Hércules", familia: "Maderas", color: "#c4a17e", veta: true, color2: "#b79572", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 38.58], [2850, 2100, 77.57, "3 días"]], 19: [[2440, 1220, 46.89], [2850, 2100, 94.28, "3 días"]], 30: [[2850, 2100, 129.25, "3 días"]] } },
  { id: "roble-lecer", nombre: "Roble Lecer", familia: "Maderas", color: "#cbb99f", veta: true, color2: "#c1af97", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 72.13]], 19: [[2850, 2100, 88.84]], 30: [[2850, 2100, 123.81]] } },
  { id: "roble-lissa-oak", nombre: "Roble Lissa Oak", familia: "Maderas", color: "#b8986a", veta: true, color2: "#b49467", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 35.87]], 16: [[2440, 1220, 39.7]], 19: [[2440, 1220, 44.19]], 30: [[2440, 1220, 61.58]] } },
  { id: "roble-niagara", nombre: "Roble Niágara", familia: "Maderas", color: "#cfa983", veta: true, color2: "#b69373", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 121.91]], 19: [[2850, 2100, 141.22]] } },
  { id: "roble-poema", nombre: "Roble Poema", familia: "Maderas", color: "#d7bb98", veta: true, color2: "#d1b18b", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 77.57]], 19: [[2850, 2100, 94.28]] } },
  { id: "roble-romance", nombre: "Roble Romance", familia: "Maderas", color: "#8c725b", veta: true, color2: "#816751", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 77.57]], 19: [[2850, 2100, 94.28]] } },
  { id: "roble-socaire", nombre: "Roble Socaire", familia: "Maderas", color: "#cfac84", veta: true, color2: "#c8a57f", canto: { fino: 0.58, grueso: 1.16 }, gruesos: { 10: [[2850, 2100, 121.91]], 19: [[2850, 2100, 141.22]] } },
  { id: "roble-trigo", nombre: "Roble Trigo", familia: "Maderas", color: "#dac498", veta: true, color2: "#d1b989", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 27.27]], 16: [[2440, 1220, 29.9]], 19: [[2440, 1220, 33.71]] } },
  { id: "roble-verso", nombre: "Roble Verso", familia: "Maderas", color: "#ddceb9", veta: true, color2: "#d8c8b1", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 77.57]], 19: [[2850, 2100, 94.28]] } },
  { id: "saona-cognac", nombre: "Saona Cognac", familia: "Maderas", color: "#765c47", veta: true, color2: "#675040", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 10: [[2850, 2100, 121.91]], 19: [[2850, 2100, 141.22]] } },
  // --- Colores lisos ---
  { id: "amarillo-pompeya", nombre: "Amarillo Pompeya", familia: "Colores lisos", color: "#dc8d31", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 88.84, "Una semana"]] } },
  { id: "amarillo-sol", nombre: "Amarillo Sol", familia: "Colores lisos", color: "#ffb200", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "3 días"]] } },
  { id: "azul-piedra", nombre: "Azul Piedra", familia: "Colores lisos", color: "#9caec4", canto: { fino: 0.66, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "Una semana"]] } },
  { id: "azul-talco", nombre: "Azul Talco", familia: "Colores lisos", color: "#6b83a7", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "Una semana"]] } },
  { id: "crema-005", nombre: "Crema 005", familia: "Colores lisos", color: "#f9efe6", canto: { fino: 0.72, grueso: 1.58 }, gruesos: { 10: [[2850, 2100, 72.13, "3 días"]], 16: [[2850, 2100, 79.82, "3 días"]], 19: [[2850, 2100, 88.84, "3 días"]], 30: [[2850, 2100, 123.81, "3 días"]] } },
  { id: "gris-coco", nombre: "Gris Coco", familia: "Colores lisos", color: "#dfd5cb", canto: { fino: 0.67, grueso: 0.97 }, gruesos: { 10: [[2440, 1220, 35.87]], 19: [[2440, 1220, 44.19]] } },
  { id: "gris-gu", nombre: "Gris Gu", familia: "Colores lisos", color: "#4d4542", canto: null, gruesos: { 10: [[2440, 1220, 27.27], [2850, 2100, 54.82, "3 días"]], 16: [[2440, 1220, 29.9], [2850, 2100, 60.11, "3 días"]], 19: [[2440, 1220, 33.71], [2850, 2100, 67.78, "3 días"]] } },
  { id: "gris-tormenta", nombre: "Gris Tormenta", familia: "Colores lisos", color: "#7f7b78", canto: { fino: 0.66, grueso: 1.27 }, gruesos: { 10: [[2440, 1220, 35.87], [2850, 2100, 72.13, "3 días"]], 16: [[2440, 1220, 39.7], [2850, 2100, 79.82, "3 días"]], 19: [[2440, 1220, 44.19], [2850, 2100, 88.84, "3 días"]] } },
  { id: "mineral-grey", nombre: "Mineral Grey", familia: "Colores lisos", color: "#b09b88", canto: { fino: 0.53, grueso: 0.97 }, gruesos: { 10: [[2440, 1220, 35.87]], 19: [[2440, 1220, 44.19]] } },
  { id: "natural-grey", nombre: "Natural Grey", familia: "Colores lisos", color: "#cfcac6", canto: { fino: 0.51, grueso: 0.98 }, gruesos: { 10: [[2440, 1220, 35.87]], 16: [[2440, 1220, 39.7]], 19: [[2440, 1220, 44.19]], 30: [[2850, 2100, 123.81, "3 días"]] } },
  { id: "negro", nombre: "Negro", familia: "Colores lisos", color: "#0d0d0e", canto: { fino: 0.45, grueso: 1.32 }, gruesos: { 10: [[2440, 1220, 27.27], [2850, 2100, 54.82, "3 días"]], 16: [[2440, 1220, 29.9], [2850, 2100, 60.11, "3 días"]], 19: [[2440, 1220, 33.71], [2850, 2100, 67.78, "3 días"]], 30: [[2850, 2100, 96.91, "3 días"]] } },
  { id: "nectar", nombre: "Néctar", familia: "Colores lisos", color: "#ff8870", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "Una semana"]] } },
  { id: "rojo-arcilla", nombre: "Rojo Arcilla", familia: "Colores lisos", color: "#c55e58", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "Una semana"]] } },
  { id: "sahara", nombre: "Sahara", familia: "Colores lisos", color: "#e6d9c9", canto: { fino: 0.8, grueso: 1.32 }, gruesos: { 10: [[2440, 1220, 35.87]], 16: [[2440, 1220, 39.7, "3 días"]], 19: [[2440, 1220, 44.19]], 30: [[2440, 1220, 61.58, "3 días"]] } },
  { id: "terracota", nombre: "Terracota", familia: "Colores lisos", color: "#df7150", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "3 días"]] } },
  { id: "verde-arcilla", nombre: "Verde Arcilla", familia: "Colores lisos", color: "#8b9783", canto: { fino: 0.67, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "3 días"]] } },
  { id: "verde-oliva", nombre: "Verde Oliva", familia: "Colores lisos", color: "#756b52", canto: { fino: 0.62, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "Una semana"]] } },
  { id: "verde-oxford", nombre: "Verde Oxford", familia: "Colores lisos", color: "#103c23", canto: { fino: 0.48, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 94.28, "Una semana"]] } },
  { id: "verde-talco", nombre: "Verde Talco", familia: "Colores lisos", color: "#9ac2a0", canto: { fino: 0.51, grueso: 0.97 }, gruesos: { 19: [[2850, 2100, 88.84, "3 días"]] } },
  // --- Piedra y textil ---
  { id: "basalto", nombre: "Basalto", familia: "Piedra y textil", color: "#65666a", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 94.28]] } },
  { id: "bronce", nombre: "Bronce", familia: "Piedra y textil", color: "#7c685b", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 94.28]] } },
  { id: "canvas-crudo", nombre: "Canvas Crudo", familia: "Piedra y textil", color: "#cabcaf", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 72.13]], 16: [[2440, 1220, 39.7]], 19: [[2850, 2100, 88.84]] } },
  { id: "canvas-greige", nombre: "Canvas Greige", familia: "Piedra y textil", color: "#c8c1b9", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 72.13]], 16: [[2440, 1220, 39.7]], 19: [[2850, 2100, 88.84]] } },
  { id: "cemento", nombre: "Cemento", familia: "Piedra y textil", color: "#7d7978", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 88.84]] } },
  { id: "creta-marfil", nombre: "Creta Marfil", familia: "Piedra y textil", color: "#e4d8cc", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 88.84]] } },
  { id: "gris-metalizado", nombre: "Gris Metalizado", familia: "Piedra y textil", color: "#999999", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2440, 1220, 27.27]], 16: [[2440, 1220, 29.9]], 19: [[2440, 1220, 33.71]] } },
  { id: "japandi", nombre: "Japandi", familia: "Piedra y textil", color: "#cdbca9", canto: { fino: 0.65, grueso: 1.25 }, gruesos: { 19: [[2850, 2100, 94.28]] } },
  { id: "lino-cancun", nombre: "Lino Cancún", familia: "Piedra y textil", color: "#c6beb3", canto: { fino: 0.67, grueso: 1.53 }, gruesos: { 10: [[2440, 1220, 27.27], [2850, 2100, 54.82, "3 días"]], 16: [[2440, 1220, 29.9], [2850, 2100, 60.11, "3 días"]], 19: [[2440, 1220, 33.71], [2850, 2100, 67.78, "3 días"]], 30: [[2440, 1220, 48.2]] } },
  { id: "luna-nueva", nombre: "Luna Nueva", familia: "Piedra y textil", color: "#ccc0b7", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 88.84, "sin dato"]] } },
  { id: "marmol-blanco", nombre: "Mármol Blanco", familia: "Piedra y textil", color: "#eaede6", veta: true, color2: "#e4e7e0", canto: { fino: 0.83, grueso: 1.59 }, gruesos: { 19: [[2850, 2100, 88.84, "3 días"]] } },
  { id: "papira-white", nombre: "Papira White", familia: "Piedra y textil", color: "#eae6db", canto: { fino: 0.97, grueso: 1.86 }, gruesos: { 19: [[2850, 2100, 94.28]] } },
  { id: "tessuto", nombre: "Tessuto", familia: "Piedra y textil", color: "#d6cbc7", canto: { fino: 0.65, grueso: 1.24 }, gruesos: { 10: [[2850, 2100, 54.82, "3 días"]], 19: [[2850, 2100, 67.78, "3 días"]] } },
  // --- MDF ---
  { id: "mdf", nombre: "MDF", familia: "MDF", color: "#b79e7c", densidad: 750, E: 2200, canto: null, gruesos: { '2.5': [[2440, 1220, 7.04]], 3: [[2440, 1220, 8.4]], 4: [[2440, 1220, 10.32]], 5: [[2440, 1220, 12.83], [3050, 1220, 15.6, "3 días"], [2750, 2440, 46.51, "3 días"]], 10: [[2440, 1220, 20.05], [3050, 1220, 25.61], [3660, 2100, 51.29]], 12: [[2440, 1220, 22.89, "3 días"], [3660, 2100, 59.09, "3 días"]], 16: [[2440, 1220, 29.23], [3050, 1220, 37.67], [3660, 2100, 75.46]], 19: [[2440, 1220, 34.83], [3050, 1220, 44.9], [3660, 2100, 89.93]], 22: [[2440, 1220, 40.32], [3660, 2100, 104.1, "3 días"]], 25: [[2440, 1220, 45.88], [3660, 2100, 111.77, "3 días"]], 30: [[2440, 1220, 55.1], [3600, 2100, 132.01]] } },
  { id: "mdf-hidrofugo", nombre: "MDF hidrófugo", familia: "MDF", color: "#aa9982", densidad: 750, E: 2200, canto: null, gruesos: { 6: [[2440, 1220, 18.47]], 10: [[2440, 1220, 26.07], [3660, 2100, 66.13, "3 días"]], 12: [[2440, 1220, 30.14]], 16: [[2440, 1220, 38.54], [3660, 2100, 99.51, "3 días"]], 19: [[2440, 1220, 46.03], [3660, 2100, 118.84, "3 días"]], 22: [[2440, 1220, 50.16, "3 días"], [3660, 2100, 137.29, "3 días"]], 25: [[2440, 1220, 57.05], [3660, 2100, 156.13, "3 días"]], 30: [[2440, 1220, 72.67], [3660, 2100, 227.43, "3 días"]] } },
  { id: "mdf-ignifugo", nombre: "MDF ignífugo", familia: "MDF", color: "#e1bb7f", densidad: 750, E: 2200, canto: null, gruesos: { 10: [[2440, 1220, 51.09], [3660, 2100, 124.45, "3 días"]], 16: [[2440, 1220, 77.22, "3 días"], [3660, 2100, 188.1, "3 días"]], 19: [[2440, 1220, 91.77], [3660, 1830, 194.79, "3 días"]], 30: [[2440, 1220, 125.23, "3 días"]] } },
  { id: "mdf-negro", nombre: "MDF negro", familia: "MDF", color: "#4e4845", densidad: 750, E: 2200, canto: null, gruesos: { 10: [[2850, 2100, 109.16]], 19: [[2440, 1220, 96.71], [2850, 2100, 194.43]] } },
  // --- Contrachapados ---
  { id: "contrachapado-abedul", nombre: "Contrachapado abedul", familia: "Contrachapados", color: "#bab4ad", veta: true, color2: "#686265", densidad: 680, E: 7000, canto: null, gruesos: { 9: [[2500, 1250, 83.67]], 12: [[2500, 1250, 97.06]], 15: [[2500, 1250, 114.27]], 18: [[2500, 1250, 134.59]], 21: [[2500, 1250, 156.83]] } },
  { id: "contrachapado-chopo", nombre: "Contrachapado chopo", familia: "Contrachapados", color: "#bfbdbb", veta: true, color2: "#878388", densidad: 420, E: 3500, canto: null, gruesos: { 5: [[2500, 1220, 23.78]], 6: [[2500, 1220, 30.03]], 8: [[2500, 1220, 32.9]], 10: [[2500, 1220, 37.41]], 15: [[2500, 1220, 51.72]] } },
  { id: "contrachapado-chopo-ligero-caras-hdf", nombre: "Contrachapado chopo ligero, caras HDF", familia: "Contrachapados", color: "#d0c2a9", densidad: 520, E: 3000, canto: null, gruesos: { '18.5': [[2450, 1230, 83.69]] } },
  { id: "contrachapado-okume", nombre: "Contrachapado okume", familia: "Contrachapados", color: "#f0cdb7", veta: true, color2: "#d3a48c", densidad: 500, E: 3500, canto: null, gruesos: { 5: [[2500, 1220, 31.2]], 8: [[2500, 1220, 57.77]], 10: [[2500, 1220, 52.75]], 12: [[2500, 1220, 83.62]], 15: [[2500, 1220, 99.72]], 18: [[2500, 1220, 121.28]], 20: [[2500, 1220, 96.38]], 22: [[2500, 1220, 150.68]], 25: [[2500, 1220, 162.07]], 30: [[2500, 1220, 189.23]] } },
  // --- Madera alistonada ---
  { id: "alistonado-paulownia", nombre: "Alistonado paulownia", familia: "Madera alistonada", color: "#e4ccb2", veta: true, color2: "#c59a84", densidad: 280, E: 4000, canto: null, gruesos: { 13: [[2400, 1200, 67.13, "Consultar"]], 15: [[2400, 1200, 74.55]], 18: [[2400, 1200, 84.97]], 22: [[2400, 1200, 102.54]], 30: [[2400, 1200, 155.52]] } },
  { id: "alistonado-pino-insignis", nombre: "Alistonado pino insignis", familia: "Madera alistonada", color: "#d0ae92", veta: true, color2: "#9c694b", densidad: 480, E: 8000, canto: null, gruesos: { 22: [[2400, 1220, 109.33]], 25: [[2400, 1220, 123.77]], 30: [[2400, 1220, 148.39], [3000, 1220, 287.62]] } },
].map(d => ({ ...melamina, ...d }));
