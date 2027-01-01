// =====================================================================
//  TARIFA Y LÍMITES DEL PRESUPUESTADOR DE FUNDAS PARA PREMARCO · AISLANTECH
//  Este archivo se edita sin recompilar la aplicación.
//
//  ¡ATENCIÓN! TODOS LOS PRECIOS SON DE EJEMPLO. No son precios reales.
//  Cuando metas la tarifa real, pon  ejemplo: false  para ocultar el aviso.
//
//  Herramienta interna de presupuestos: no hay pago en línea.
// =====================================================================
window.AISLANTECH_TARIFAS = {
  ejemplo: true,
  moneda: 'EUR',

  // Las barras se calculan con los MISMOS criterios y precios que el presupuestador de EPS grafitado a medida
  // (presupuesto-eps-grafitado.html), que se editan en el panel https://pagos.aislantech.es/admin.
  // La página los lee de servidorPrecios al cargar; «precios» es la copia local (= valores por defecto del Worker)
  // que se usa si el servidor no responde.
  servidorPrecios: 'https://aislantech-payment.a-cembrero.workers.dev/api/precios',
  precios: {
    precioFigura: 220,              // €/m³ de EPS de la propia pieza
    precioRetal: 260,               // €/m³ del sobrante: rectángulo envolvente (con margenBloque por lado) − pieza
    corteMetro: 3.25,               // € por metro de contorno cortado, por barra
    manipulacionLinea: 12,          // € fijos por línea del presupuesto
    divisor: 0.7,                   // PVP = coste ÷ divisor (0,70 = +42,9 %)
    preparacionPedido: 12,          // € por pedido (sin margen)
    portes2m: 69,                   // € por pedido, España peninsular, barras de 2 m
    portes1m: 19,                   // € por pedido, cortado en trozos de 1 m
  },
  margenBloque: 5,                  // mm de margen de corte por lado alrededor de la sección (como en el presupuestador de EPS)

  // Material: Knauf EPS200 SE GR (el mismo bloque del presupuestador de EPS grafitado). λ ORIENTATIVO:
  // para el informe usa el λD declarado en la DoP del fabricante.
  materiales: [
    { id: 'eps_g', nombre: 'EPS grafitado EPS200', lambda: 0.031, densidad: 30 },
  ],

  // Material del premarco metálico: conductividad para el cálculo térmico, densidad para el peso y material equivalente
  // de la Calculadora de CO₂. λ de diseño de EN ISO 10456 / EN ISO 10077-2: acero 50, aleaciones de aluminio 160 W/(m·K).
  materialesPremarco: {
    acero: { nombre: 'Acero al carbono', lambda: 50, densidad: 7850, co2: 'acero_perfil' },
    aluminio: { nombre: 'Aluminio (aleación 6063)', lambda: 160, densidad: 2700, co2: 'aluminio_6063_perfil' },
  },

  barra: 2000,                      // mm de cada barra de funda
  // Escuadras y fijaciones impresas en 3D: precio de venta (sin IVA, sin margen añadido) = gramos de la pieza × porGramo,
  // con el MISMO €/g y densidad que los distanciadores (panel /admin/distanciadores del Worker). Los gramos salen del
  // volumen real de cada pieza (depende de la ranura). «impresion» es la copia local por si el servidor no responde.
  servidorPreciosImpresion: 'https://aislantech-payment.a-cembrero.workers.dev/api/precios-distanciadores',
  impresion: { porGramo: 0.12, densidad: 1.25 },
  // Precios propios de las fundas (panel /admin/fundas del Worker): coste fijo por barra (máquina, manipulación y
  // embalaje; se suma al coste de la sección) y coste del tornillo autotaladrante (2 por fijación, 4 por escuadra).
  // A los dos se les aplica el divisor. Copia local por si el servidor no responde.
  servidorPreciosFundas: 'https://aislantech-payment.a-cembrero.workers.dev/api/precios-fundas',
  fundas: { fijoBarra: 3, tornilloUd: 0.12, multiplicador: 1 },
  recargoPerfilDXF: 0,              // fracción sobre el PVP de líneas con un perfil subido por el cliente (ej. 0.10)
  iva: 0.21,

  // Accesorios impresos (mm). Llave en cola de milano enrasada en la ranura de la funda (colaFondo = anchura en el fondo;
  // si es igual a llaveAncho la ranura es recta). Va en la cara exterior o en la de obra (ver «caraRanura»),
  // La llave no llega al acero: un tornillo autotaladrante la atraviesa, cruza el EPS y entra en el tubo del premarco;
  // al apretarlo, la llave comprime el EPS con su superficie (fondo de la cola × largo).
  //   llave: espesor = profundidad de la ranura · llaveAncho · ranuraHolgura: por lado · ligamentoMin: EPS mínimo bajo la llave
//   cabezaDiam: Ø de la cabeza avellanada del tornillo (DIN 7504-O ST4,2 ≈ 8,2) · avellanadoDiam: Ø del avellanado en la llave
  //   sigma10: compresión del EPS al 10 % (kPa, EN 826; EPS200 → 200) para la fuerza de apriete admisible por llave
  //   brazo: de cada brazo de la escuadra · ancho: largo de la fijación · separacion / aExtremo: reparto de fijaciones
  //   densidad: g/cm³ del filamento (PETG 1,27; ASA 1,07) para el peso estimado
  accesorios: { llave: 5, llaveAncho: 10, colaFondo: 13, cabezaDiam: 8.2, avellanadoDiam: 8.8, ranuraHolgura: 0.3, ligamentoMin: 6, taladro: 4.5, sigma10: 200, tornilloDiam: 4.2,
    brazo: 60, ancho: 60, separacion: 500, aExtremo: 150, densidad: 1.27 },

  // Límites de fabricación (PROVISIONALES: confirmar con producción)
  limites: { barrasMax: 2000 },

  // Cálculo térmico (Aislantherm v2). Muro de referencia del encuentro: homogéneo equivalente, solo para el cálculo.
  termico: { ti: 20, te: 0, fRsiMin: 0.70, resolucion: 450 },
  muros: [
    { id: 'eq015', nombre: 'Muro con aislamiento (λeq 0,15)', espesor: 250, lambda: 0.15 },
    { id: 'eq030', nombre: 'Fábrica sin aislar (λeq 0,30)', espesor: 250, lambda: 0.30 },
    { id: 'eq008', nombre: 'Muro muy aislado (λeq 0,08)', espesor: 300, lambda: 0.08 },
  ],

  // Valores con los que se abre la página
  porDefecto: { perfil: 'cor1710', ladoInt: 'L', ladoCarp: 'B', unidades: 'auto', P: 56, e: 20, holgura: 0.3, eMin: 5, caraRanura: 'obra',
    material: 'eps_g', barras: 10, escuadras: 0 },
  muroPorDefecto: { muro: 'eq015', retranqueo: 0, pylCapas: 0, pylEspesor: 12.5, pylSeparacion: 0 },   // retranqueo: + hacia el exterior, − sobresale (mm)
};
