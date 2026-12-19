// =====================================================================
//  TARIFA Y LÍMITES DEL PRESUPUESTADOR · AISLANTECH
//  Este archivo se edita sin recompilar la aplicación.
//
//  ¡ATENCIÓN! TODOS LOS VALORES SON DE EJEMPLO. No son precios reales.
//  Cuando metas la tarifa real, pon  ejemplo: false  para ocultar el aviso.
//
//  En producción esta tarifa NO debe vivir en el navegador: el servidor
//  recalcula el importe con la misma función (src/precio.js) y es ese
//  importe, no el que muestra la página, el que se envía a Redsys.
// =====================================================================
window.AISLANTECH_TARIFAS = {
  ejemplo: true,
  moneda: 'EUR',

  // Costes de material y fabricación (sin IVA)
  eps_m3: 95,                       // €/m³ de EPS cortado (paredes + tapa)
  osbInserto_ml: 1.2,               // €/m de inserto OSB 9 × 40
  pvcPerfil_ml: 2.5,                // €/m de perfil inferior PVC (se cuentan los dos)
  testero_m2: { 15: 18, 9: 12 },    // €/m² de tablero OSB para testeros, según espesor
  manoObra_ml: 14,                  // €/m de corte CNC y montaje
  fijoUnidad: 25,                   // € fijos por cajón (preparación, embalaje)
  incluirPyl: false,                // false: la placa de yeso es de obra y no se cobra
  pyl_m2: 6,                        // €/m² si incluirPyl = true

  coeficienteVenta: 1.6,            // PVP unitario = coste × coeficiente
  iva: 0.21,

  // Límites de fabricación (PROVISIONALES: confirmar con producción)
  limites: { anchoMin: 400, anchoMax: 4000, apoyoMin: 30, apoyoMax: 300, longitudMax: 4500, cantidadMax: 200 },

  // Valores con los que se abre la página
  porDefecto: { ancho: 1000, apoyoIzq: 80, apoyoDer: 80, P: 250, L: 45, testero: 15, cantidad: 1, pyl: true, muro: true },
};
