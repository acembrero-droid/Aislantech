// =====================================================================
//  TARIFA Y LÍMITES DEL PRESUPUESTADOR DE FUNDAS PARA PREMARCO · AISLANTECH
//  Este archivo se edita sin recompilar la aplicación.
//
//  ¡ATENCIÓN! TODOS LOS PRECIOS SON DE EJEMPLO. No son precios reales.
//  Cuando metas la tarifa real, pon  ejemplo: false  para ocultar el aviso.
//
//  En producción esta tarifa NO debe vivir en el navegador: el servidor
//  recalcula el importe con la misma función (src/precio.js) y es ese
//  importe, no el que muestra la página, el que se envía a Redsys.
// =====================================================================
window.AISLANTECH_TARIFAS = {
  ejemplo: true,
  moneda: 'EUR',

  // Precios desde un panel del Worker (como /admin/cajon). VACÍO hasta que el Worker tenga el endpoint
  // /api/precios-premarco: con la dirección puesta, si el panel tiene tarifa guardada, sustituye a los precios de aquí.
  servidorPrecios: '',

  // Material de la funda: precio, λ para el cálculo térmico y densidad (kg/m³).
  // λ ORIENTATIVOS: para el informe usa el λD declarado (DoP / marcado CE) del EPS que fabricáis.
  materiales: [
    { id: 'eps_g', nombre: 'EPS grafitado', lambda: 0.031, precio_m3: 110, densidad: 32 },
    { id: 'eps', nombre: 'EPS blanco', lambda: 0.036, precio_m3: 95, densidad: 25 },
  ],

  barra: 2000,                      // mm de cada barra de funda
  kerf: 3,                          // mm que se pierden en cada corte
  corteBarra: 1.5,                  // € de corte CNC (hilo caliente) por barra, además del material
  corteInglete: 0.4,                // € por corte a inglete (dos por pieza)
  escuadra_ud: 2.2,                 // € por escuadra impresa en 3D
  fijacion_ud: 0.6,                 // € por fijación lateral impresa en 3D
  tornillo_ud: 0.05,                // € por tornillo autotaladrante (1 por fijación, 2 por escuadra)
  empalme_ud: 1.0,                  // € por unión de empalme (piezas más largas que la barra)
  fijoLinea: 6,                     // € fijos por línea del presupuesto (preparación, embalaje)
  coeficienteVenta: 1.6,            // PVP = coste × coeficiente
  recargoPerfilDXF: 0,              // fracción sobre el PVP de líneas con un perfil subido por el cliente (ej. 0.10)
  iva: 0.21,

  // Accesorios impresos (mm). Llave en cola de milano enrasada en la ranura de la funda (colaFondo = anchura en el fondo;
  // si es igual a llaveAncho la ranura es recta). Va en la cara exterior o en la de obra (ver «caraRanura»),
  // La llave no llega al acero: un tornillo autotaladrante la atraviesa, cruza el EPS y entra en el tubo del premarco;
  // al apretarlo, la llave comprime el EPS con su superficie (fondo de la cola × largo).
  //   llave: espesor = profundidad de la ranura · llaveAncho · ranuraHolgura: por lado · ligamentoMin: EPS mínimo bajo la llave
  //   sigma10: compresión del EPS al 10 % (kPa, EN 826; EPS 100 → 100) para la fuerza de apriete admisible por llave
  //   brazo: de cada brazo de la escuadra · ancho: largo de la fijación · separacion / aExtremo: reparto de fijaciones
  //   densidad: g/cm³ del filamento (PETG 1,27; ASA 1,07) para el peso estimado
  accesorios: { llave: 5, llaveAncho: 8, colaFondo: 11, ranuraHolgura: 0.3, ligamentoMin: 6, taladro: 4.5, sigma10: 100, tornilloDiam: 4.2,
    brazo: 70, ancho: 60, separacion: 500, aExtremo: 150, densidad: 1.27 },

  // Límites de fabricación (PROVISIONALES: confirmar con producción)
  limites: { ladoMin: 200, ladoMax: 4000, cantidadMax: 500 },

  // Cálculo térmico (Aislantherm v2). Muro de referencia del encuentro: homogéneo equivalente, solo para el cálculo.
  termico: { ti: 20, te: 0, fRsiMin: 0.70, resolucion: 450 },
  muros: [
    { id: 'eq015', nombre: 'Muro con aislamiento (λeq 0,15)', espesor: 250, lambda: 0.15 },
    { id: 'eq030', nombre: 'Fábrica sin aislar (λeq 0,30)', espesor: 250, lambda: 0.30 },
    { id: 'eq008', nombre: 'Muro muy aislado (λeq 0,08)', espesor: 300, lambda: 0.08 },
  ],

  // Valores con los que se abre la página
  porDefecto: { perfil: 'cor1710', ladoInt: 'L', ladoCarp: 'B', unidades: 'auto', P: 56, e: 20, holgura: 0.3, relleno: true, caraRanura: 'auto',
    material: 'eps_g', ancho: 1200, alto: 1300, lados: 4, remate: 'funda', cantidad: 1 },
  muroPorDefecto: { muro: 'eq015', retranqueo: 0, pylCapas: 0, pylEspesor: 12.5 },   // retranqueo: + hacia el exterior, − sobresale (mm)
};
