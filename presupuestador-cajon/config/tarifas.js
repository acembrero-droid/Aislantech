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

  // PRECIOS DESDE EL PANEL https://pagos.aislantech.es/admin/cajon (Worker aislantech-payment, secreto ADMIN_PASSWORD).
  // Si el panel tiene una tarifa guardada, sustituye a los PRECIOS de este archivo (materiales €/m³, €/m, €/m²,
  // coeficiente y recargo) y se oculta el aviso de «tarifa de ejemplo». λ, límites e IVA se quedan aquí.
  // Si el Worker no responde, se usan los precios de este archivo.
  servidorPrecios: 'https://aislantech-payment.a-cembrero.workers.dev/api/precios-cajon',

  // Material del cajón: precio, conductividad para el cálculo térmico y densidad (kg/m³) para la estimación acústica
  // y el BIM. Sin densidad se usa acustica.densidadEPS.
  // λ ORIENTATIVOS: para el informe térmico usa el λD declarado (DoP / marcado CE) del EPS que fabricáis.
  materiales: [
    { id: 'eps_g', nombre: 'EPS grafitado', lambda: 0.031, precio_m3: 110, densidad: 32 },
    { id: 'eps', nombre: 'EPS blanco', lambda: 0.036, precio_m3: 95 },
  ],

  // Costes de fabricación (sin IVA)
  osbInserto_ml: 1.2,               // €/m de inserto OSB 9 × 40
  perfilT_ml: 2.5,                  // €/m de perfil T de acero galvanizado 0,5 mm (se cuentan los dos)
  angulo_ml: 3.0,                   // €/m de ángulo de refuerzo 25 × 25 (arista superior + 2 verticales)
  testero_m2: { 15: 18, 9: 12 },    // €/m² de tablero OSB para testeros, según espesor
  manoObra_ml: 14,                  // €/m de corte CNC y montaje
  fijoUnidad: 25,                   // € fijos por cajón (preparación, embalaje)
  // La placa de yeso laminado NO se cobra nunca: es de obra y solo entra en el cálculo térmico.

  // Recrecidos opcionales (tacos pegados al cajón: superior y, después, interior y exterior, en toda la longitud).
  // Material: uno de «materiales» (por defecto EPS grafitado tipo Neopor), cobrado a su €/m³.
  // recrecido_ml: corte y pegado, € por metro de cada taco (un cajón con 3 recrecidos paga 3 × longitud).
  recrecido: { material: 'eps_g' },
  recrecido_ml: 3,

  // Lámina acústica de alta densidad, pegada en la cara de la pared interior que da al rollo (opcional).
  // Se cobra por m² de cara desarrollada (de la base a la tapa) × longitud entre testeros.
  // λ PROVISIONAL: sustituir por el λ de la ficha técnica de la lámina que uséis.
  // densidad: kg/m³ ORIENTATIVA (lámina viscoelástica tipo ViscoLAM ≈ 1600), para la estimación acústica.
  laminaAcustica: { nombre: 'Lámina acústica de alta densidad', lambda: 0.25, densidad: 1600, precio_m2: { 3: 9, 4: 11, 5: 13 } },

  // Estimación acústica de referencia (ley de masa del DB-HR; NO es un ensayo). Masas orientativas.
  acustica: { densidadEPS: 20, densidadOSB: 600 },   // densidadEPS: solo para materiales sin densidad

  // Placas de yeso de la cara interior (obra: NO se cobran; solo cálculo térmico y acústico). λ en W/(m·K), masa en kg/m²
  // por placa según espesor. Valores ORIENTATIVOS de fichas técnicas: sustitúyelos por los del fabricante que uséis.
  //  · estándar tipo A (EN 520): λ ≤ 0,25; 12,5 mm 8,1–8,9 kg/m², 15 mm 9,8–11,5 kg/m² según fabricante.
  //  · acústica alta densidad (≈ 1000 kg/m³): Knauf Diamant 12,8 / 15,5 kg/m², λ 0,27; Pladur FONIC 12,5 ≈ 12,4 kg/m².
  placasYeso: {
    estandar: { nombre: 'Placa de yeso laminado estándar (tipo A)', corto: 'estándar', lambda: 0.25, masa: { 12.5: 8.6, 15: 10.5 } },
    acustica: { nombre: 'Placa de yeso acústica de alta densidad', corto: 'acústica alta densidad', lambda: 0.27, masa: { 12.5: 12.8, 15: 15.5 } },
  },

  coeficienteVenta: 1.6,            // PVP unitario = coste × coeficiente
  recargoPersonalizada: 0,          // fracción sobre el PVP de las líneas con medidas personalizadas (ej. 0.10 = 10 %)
  iva: 0.21,

  // Pedido: envío gratuito a la provincia de Barcelona desde este importe de cajones (sin IVA). Resto: recogida
  // en taller o transporte a consultar. Se puede cambiar en el panel /admin/cajon.
  envioBarcelonaMinimo: 2000,

  // Límites de fabricación (PROVISIONALES: confirmar con producción)
  // recrecidoMin / recrecidoMax: espesor de cada recrecido (0 = sin recrecido). Profundidad y altura del cajón: máx. 280 mm (src/geometria.js).
  limites: { anchoMin: 400, anchoMax: 4000, apoyoMin: 30, apoyoMax: 300, longitudMax: 4500, cantidadMax: 200, recrecidoMin: 10, recrecidoMax: 200 },

  // Cálculo térmico (Aislantherm v2): condiciones del informe
  termico: { ti: 20, te: 0, fRsiMin: 0.70, resolucion: 600 },

  // Valores con los que se abre la página
  porDefecto: { ancho: 1000, apoyoIzq: 80, apoyoDer: 80, personalizada: false, P: 250, L: 45, H: 250, testero: 15,
    material: 'eps_g', camara: 'cav_vent', cantidad: 1, pyl: true, pylCapas: 1, pylEspesor: 12.5, pylTipo: 'estandar', lamina: 0, recSup: 0, recInt: 0, recExt: 0, marco: 'alu60', revoco: 15, cartelas: 'auto', muro: true },

  // Flecha del cajón y cartelas al forjado (src/flecha.js). ESTIMACIÓN sin ensayo; hipótesis a confirmar por un técnico:
  //  · cp: coeficiente de presión del viento sobre el cajón (el de la persiana, 0,18, es otro y está en datos/persianas-viento.js)
  //  · parteExt: % del viento que recibe la pared exterior; el resto, la interior · limite: flecha admisible hacia abajo = ancho / limite
  //  · limiteViento: flecha admisible por viento = ancho / limiteViento
  //  · marcos: rigidez EI del marco de la ventana en kN·m², ESTIMADA: sustituir por la de los perfiles reales.
  //    Aluminio: media de 4 marcos RPT de catálogo (ITESAL IT-65 23,7 cm⁴ e IT-71 29,1; Cortizo COR 70 HO 29,3; Elipse P70 17,8),
  //    llevada a 60, 70 y 85 mm con el cuadrado del fondo, E 70.000 MPa y × 0,7 por el deslizamiento de la rotura de puente térmico (supuesto).
  //  · cartela_ud: PVP en € por cartela, sin IVA y sin coeficiente de venta. null = sin precio: se avisa y NO se suma al importe.
  //    Al ponerle precio hay que ejecutar «npm run version» y «node worker/cajon/empaquetar.mjs», y desplegar el Worker ANTES que la web.
  //  · cartelaAlta_ud: PVP de la cartela de más de cartelaAltaDesde mm de alto (altura del cajón + recrecido superior + 20 mm).
  //  · placa: placa de yeso interior como capa resistente, con su grosor total (capas × espesor). ESTIMADO: E en MPa, por debajo de los mínimos
  //    de ficha vistos (≈ 2.200 estándar y 3.500 alta densidad, sin contrastar) para cubrir juntas y adherencia; resistencia a tracción (MPa); fluencia a largo plazo.
  //    Supone la placa pegada en toda la cara interior del cajón y continua.
  flecha: { placa: { E: { estandar: 1000, acustica: 1500 }, resistencia: { estandar: 0.5, acustica: 0.75 }, fluencia: 3 }, cartelaAlta_ud: 39.70, cartelaAltaDesde: 300, cp: 0.8, parteExt: 50, limite: 500, limiteViento: 200, cartela_ud: 34.50, revocoE: 5000, revocoResistencia: 0.4,
    marcos: { alu60: { nombre: 'Aluminio, serie de 60 mm', EI: 9 }, alu70: { nombre: 'Aluminio, serie de 70 mm', EI: 12 }, alu85: { nombre: 'Aluminio, serie de 85 mm', EI: 18 }, pvc: { nombre: 'PVC con refuerzo de acero', EI: 5 }, nd: { nombre: 'No lo sé (no se cuenta)', EI: 0 } } },

  // Obra de referencia que se dibuja en el 3D (no entra en el cálculo térmico ni en el precio)
  obra: { muro: 300, holgura: 20, canto: 250 },
};
