// GENERADO por worker/cajon/empaquetar.mjs: no editar a mano.

// worker/cajon/ventana-shim.mjs
globalThis.window = globalThis.window || {};

// presupuestador-cajon/config/tarifas.js
window.AISLANTECH_TARIFAS = {
  ejemplo: true,
  moneda: "EUR",
  // PRECIOS DESDE EL PANEL https://pagos.aislantech.es/admin/cajon (Worker aislantech-payment, secreto ADMIN_PASSWORD).
  // Si el panel tiene una tarifa guardada, sustituye a los PRECIOS de este archivo (materiales €/m³, €/m, €/m²,
  // coeficiente y recargo) y se oculta el aviso de «tarifa de ejemplo». λ, límites e IVA se quedan aquí.
  // Si el Worker no responde, se usan los precios de este archivo.
  servidorPrecios: "https://aislantech-payment.a-cembrero.workers.dev/api/precios-cajon",
  // Material del cajón: precio, conductividad para el cálculo térmico y densidad (kg/m³) para la estimación acústica
  // y el BIM. Sin densidad se usa acustica.densidadEPS.
  // λ ORIENTATIVOS: para el informe térmico usa el λD declarado (DoP / marcado CE) del EPS que fabricáis.
  materiales: [
    { id: "eps_g", nombre: "EPS grafitado", lambda: 0.031, precio_m3: 110, densidad: 32 },
    { id: "eps", nombre: "EPS blanco", lambda: 0.036, precio_m3: 95 }
  ],
  // Costes de fabricación (sin IVA)
  osbInserto_ml: 1.2,
  // €/m de inserto OSB 9 × 40
  perfilT_ml: 2.5,
  // €/m de perfil T de acero galvanizado 0,5 mm (se cuentan los dos)
  angulo_ml: 3,
  // €/m de ángulo de refuerzo 25 × 25 (arista superior + 2 verticales)
  testero_m2: { 15: 18, 9: 12 },
  // €/m² de tablero OSB para testeros, según espesor
  manoObra_ml: 14,
  // €/m de corte CNC y montaje
  fijoUnidad: 25,
  // € fijos por cajón (preparación, embalaje)
  // La placa de yeso laminado NO se cobra nunca: es de obra y solo entra en el cálculo térmico.
  // Recrecidos opcionales (tacos pegados al cajón: superior y, después, interior y exterior, en toda la longitud).
  // Material: uno de «materiales» (por defecto EPS grafitado tipo Neopor), cobrado a su €/m³.
  // recrecido_ml: corte y pegado, € por metro de cada taco (un cajón con 3 recrecidos paga 3 × longitud).
  recrecido: { material: "eps_g" },
  recrecido_ml: 3,
  // Lámina acústica de alta densidad, pegada en la cara de la pared interior que da al rollo (opcional).
  // Se cobra por m² de cara desarrollada (de la base a la tapa) × longitud entre testeros.
  // λ PROVISIONAL: sustituir por el λ de la ficha técnica de la lámina que uséis.
  // densidad: kg/m³ ORIENTATIVA (lámina viscoelástica tipo ViscoLAM ≈ 1600), para la estimación acústica.
  laminaAcustica: { nombre: "L\xE1mina ac\xFAstica de alta densidad", lambda: 0.25, densidad: 1600, precio_m2: { 3: 9, 4: 11, 5: 13 } },
  // Estimación acústica de referencia (ley de masa del DB-HR; NO es un ensayo). Masas orientativas.
  acustica: { densidadEPS: 20, densidadOSB: 600 },
  // densidadEPS: solo para materiales sin densidad
  // Placas de yeso de la cara interior (obra: NO se cobran; solo cálculo térmico y acústico). λ en W/(m·K), masa en kg/m²
  // por placa según espesor. Valores ORIENTATIVOS de fichas técnicas: sustitúyelos por los del fabricante que uséis.
  //  · estándar tipo A (EN 520): λ ≤ 0,25; 12,5 mm 8,1–8,9 kg/m², 15 mm 9,8–11,5 kg/m² según fabricante.
  //  · acústica alta densidad (≈ 1000 kg/m³): Knauf Diamant 12,8 / 15,5 kg/m², λ 0,27; Pladur FONIC 12,5 ≈ 12,4 kg/m².
  placasYeso: {
    estandar: { nombre: "Placa de yeso laminado est\xE1ndar (tipo A)", corto: "est\xE1ndar", lambda: 0.25, masa: { 12.5: 8.6, 15: 10.5 } },
    acustica: { nombre: "Placa de yeso ac\xFAstica de alta densidad", corto: "ac\xFAstica alta densidad", lambda: 0.27, masa: { 12.5: 12.8, 15: 15.5 } }
  },
  coeficienteVenta: 1.6,
  // PVP unitario = coste × coeficiente
  recargoPersonalizada: 0,
  // fracción sobre el PVP de las líneas con medidas personalizadas (ej. 0.10 = 10 %)
  iva: 0.21,
  // Pedido: envío gratuito a la provincia de Barcelona desde este importe de cajones (sin IVA). Resto: recogida
  // en taller o transporte a consultar. Se puede cambiar en el panel /admin/cajon.
  envioBarcelonaMinimo: 2e3,
  // Límites de fabricación (PROVISIONALES: confirmar con producción)
  // recrecidoMin / recrecidoMax: espesor de cada recrecido (0 = sin recrecido). Profundidad y altura del cajón: máx. 280 mm (src/geometria.js).
  limites: { anchoMin: 400, anchoMax: 4e3, apoyoMin: 30, apoyoMax: 300, longitudMax: 4500, cantidadMax: 200, recrecidoMin: 10, recrecidoMax: 200 },
  // Cálculo térmico (Aislantherm v2): condiciones del informe
  termico: { ti: 20, te: 0, fRsiMin: 0.7, resolucion: 600 },
  // Valores con los que se abre la página
  porDefecto: {
    ancho: 1e3,
    apoyoIzq: 80,
    apoyoDer: 80,
    personalizada: false,
    P: 250,
    L: 45,
    H: 250,
    testero: 15,
    material: "eps_g",
    camara: "cav_vent",
    cantidad: 1,
    pyl: true,
    pylCapas: 1,
    pylEspesor: 12.5,
    pylTipo: "estandar",
    lamina: 0,
    recSup: 0,
    recInt: 0,
    recExt: 0,
    marco: "alu60",
    revoco: 15,
    cartelas: "auto",
    muro: true
  },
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
  flecha: {
    placa: { E: { estandar: 1e3, acustica: 1500 }, resistencia: { estandar: 0.5, acustica: 0.75 }, fluencia: 3 },
    cartelaAlta_ud: 39.7,
    cartelaAltaDesde: 300,
    cp: 0.8,
    parteExt: 50,
    limite: 500,
    limiteViento: 200,
    cartela_ud: 34.5,
    revocoE: 5e3,
    revocoResistencia: 0.4,
    marcos: { alu60: { nombre: "Aluminio, serie de 60 mm", EI: 9 }, alu70: { nombre: "Aluminio, serie de 70 mm", EI: 12 }, alu85: { nombre: "Aluminio, serie de 85 mm", EI: 18 }, pvc: { nombre: "PVC con refuerzo de acero", EI: 5 }, nd: { nombre: "No lo s\xE9 (no se cuenta)", EI: 0 } }
  },
  // Obra de referencia que se dibuja en el 3D (no entra en el cálculo térmico ni en el precio)
  obra: { muro: 300, holgura: 20, canto: 250 }
};

// presupuestador-premarco/fuente/src/perfil.js
var CATALOGO = [
  {
    id: "cor1710",
    nombre: "COR-1710 \xB7 35,7 \xD7 18,4 mm",
    origen: "catalogo",
    insunits: 4,
    materialPremarco: "acero",
    // Orientación de montaje (como en las fundas publicadas): cara interior a la izquierda del boceto (pestaña de la aleta)
    // y carpintería arriba, en la cara de la aleta; la funda envuelve el tubo por la cara de obra.
    orientacion: { ladoInt: "L", ladoCarp: "T" },
    loops: [
      { pts: [[34.7, 1, 0], [34.7, 17.4, 0], [10.4, 17.4, 0], [10.4, 1, 0]], closed: true },
      { pts: [
        [9.4, 9.6536, 0],
        [9.4, 0.5, 0.414214],
        [9.9, 0, 0],
        [35.2, 0, 0.414214],
        [35.7, 0.5, 0],
        [35.7, 17.9, 0.414214],
        [35.2, 18.4, 0],
        [0.5, 18.4, 0.414214],
        [0, 17.9, 0],
        [0, 15.9, 0.414214],
        [0.5, 15.4, 0.414214],
        [1, 15.9, 0],
        [1, 17.4, 0],
        [9.4, 17.4, 0],
        [9.4, 10.3464, 0.57735]
      ], closed: true }
    ]
  }
];
var perfilCatalogo = (id) => CATALOGO.find((p2) => p2.id === id) || null;
var UNIDADES = { 1: 25.4, 2: 304.8, 4: 1, 5: 10, 6: 1e3 };
function puntosArco(p1, p2, b) {
  const th = 4 * Math.atan(b), dx = p2[0] - p1[0], dy = p2[1] - p1[1], c2 = Math.hypot(dx, dy);
  if (c2 < 1e-12 || Math.abs(b) < 1e-9) return [[p2[0], p2[1]]];
  const r3 = c2 / (2 * Math.sin(th / 2)), d2 = r3 * Math.cos(th / 2);
  const cx = (p1[0] + p2[0]) / 2 - dy / c2 * d2, cy = (p1[1] + p2[1]) / 2 + dx / c2 * d2;
  const a1 = Math.atan2(p1[1] - cy, p1[0] - cx), n2 = Math.max(2, Math.ceil(Math.abs(th) / (Math.PI / 24))), R = Math.abs(r3), out = [];
  for (let i2 = 1; i2 <= n2; i2++) {
    const a2 = a1 + th * i2 / n2;
    out.push([cx + R * Math.cos(a2), cy + R * Math.sin(a2)]);
  }
  out[out.length - 1] = [p2[0], p2[1]];
  return out;
}
function anillo(loop) {
  const P = loop.pts, out = [[P[0][0], P[0][1]]];
  for (let i2 = 0; i2 < P.length; i2++) {
    if (i2 + 1 >= P.length && !loop.closed) break;
    out.push(...puntosArco(P[i2], P[(i2 + 1) % P.length], P[i2][2] || 0));
  }
  const f3 = out[0], l2 = out[out.length - 1];
  if (Math.hypot(f3[0] - l2[0], f3[1] - l2[1]) < 1e-9) out.pop();
  return out;
}

// presupuestador-cajon/fuente/src/apoyos.js
var APOYO = { e: 15, saliente: 30, rebaje: 35, centroMin: 30, guia: 15 };
var SALIDAS = { ext: "Por fuera, alejada de la ventana", int: "Por dentro, junto a la ventana" };
var salidaDe = (c2) => c2 && c2.salida === "int" ? "int" : "ext";
function apoyo(sec, fondo) {
  const { a: a2, b } = sec, R = APOYO.rebaje, s2 = APOYO.saliente, centro2 = b - a2 - 2 * R, cabe = centro2 >= APOYO.centroMin;
  return {
    cabe,
    centro: cabe ? centro2 : 0,
    ancho: b - a2,
    largo: fondo + (cabe ? s2 : 0),
    x0: a2 + R,
    x1: b - R,
    pts: cabe ? [[a2, -fondo], [b, -fondo], [b, 0], [b - R, 0], [b - R, s2], [a2 + R, s2], [a2 + R, 0], [a2, 0]] : [[a2, -fondo], [b, -fondo], [b, 0], [a2, 0]]
  };
}
var m2Apoyos = (sec, cfg) => [cfg.apoyoIzq, cfg.apoyoDer].reduce((m, f3) => {
  const a2 = apoyo(sec, f3);
  return m + a2.ancho * a2.largo / 1e6;
}, 0);

// presupuestador-premarco/fuente/node_modules/splaytree/dist/splaytree.js
var e = class {
  constructor(e2, t2) {
    this.next = null, this.key = e2, this.data = t2, this.left = null, this.right = null;
  }
};
function t(e2, t2) {
  return e2 > t2 ? 1 : e2 < t2 ? -1 : 0;
}
function n(t2, n2, r3) {
  let i2 = new e(null, null), a2 = i2, o2 = i2;
  for (; ; ) {
    let e2 = r3(t2, n2.key);
    if (e2 < 0) {
      if (n2.left === null) break;
      if (r3(t2, n2.left.key) < 0) {
        let e3 = n2.left;
        if (n2.left = e3.right, e3.right = n2, n2 = e3, n2.left === null) break;
      }
      o2.left = n2, o2 = n2, n2 = n2.left;
    } else if (e2 > 0) {
      if (n2.right === null) break;
      if (r3(t2, n2.right.key) > 0) {
        let e3 = n2.right;
        if (n2.right = e3.left, e3.left = n2, n2 = e3, n2.right === null) break;
      }
      a2.right = n2, a2 = n2, n2 = n2.right;
    } else break;
  }
  return a2.right = n2.left, o2.left = n2.right, n2.left = i2.right, n2.right = i2.left, n2;
}
function r(t2, r3, i2, a2) {
  let o2 = new e(t2, r3);
  if (i2 === null) return o2.left = o2.right = null, o2;
  i2 = n(t2, i2, a2);
  let s2 = a2(t2, i2.key);
  return s2 < 0 ? (o2.left = i2.left, o2.right = i2, i2.left = null) : s2 >= 0 && (o2.right = i2.right, o2.left = i2, i2.right = null), o2;
}
function i(e2, t2, r3) {
  let i2 = null, a2 = null;
  if (t2) {
    t2 = n(e2, t2, r3);
    let o2 = r3(t2.key, e2);
    o2 === 0 ? (i2 = t2.left, a2 = t2.right) : o2 < 0 ? (a2 = t2.right, t2.right = null, i2 = t2) : (i2 = t2.left, t2.left = null, a2 = t2);
  }
  return {
    left: i2,
    right: a2
  };
}
function a(e2, t2, r3) {
  return t2 === null ? e2 : e2 === null ? t2 : (t2 = n(e2.key, t2, r3), t2.left = e2, t2);
}
function o(e2, t2, n2, r3, i2) {
  if (e2) {
    r3(`${t2}${n2 ? "\u2514\u2500\u2500 " : "\u251C\u2500\u2500 "}${i2(e2)}
`);
    let a2 = t2 + (n2 ? "    " : "\u2502   ");
    e2.left && o(e2.left, a2, false, r3, i2), e2.right && o(e2.right, a2, true, r3, i2);
  }
}
var s = class {
  constructor(e2 = t) {
    this._root = null, this._size = 0, this._comparator = e2;
  }
  insert(e2, t2) {
    return this._size++, this._root = r(e2, t2, this._root, this._comparator);
  }
  add(t2, r3) {
    let i2 = new e(t2, r3);
    this._root === null && (i2.left = i2.right = null, this._size++, this._root = i2);
    let a2 = this._comparator, o2 = n(t2, this._root, a2), s2 = a2(t2, o2.key);
    return s2 === 0 ? this._root = o2 : (s2 < 0 ? (i2.left = o2.left, i2.right = o2, o2.left = null) : s2 > 0 && (i2.right = o2.right, i2.left = o2, o2.right = null), this._size++, this._root = i2), this._root;
  }
  remove(e2) {
    this._root = this._remove(e2, this._root, this._comparator);
  }
  _remove(e2, t2, r3) {
    let i2;
    return t2 === null ? null : (t2 = n(e2, t2, r3), r3(e2, t2.key) === 0 ? (t2.left === null ? i2 = t2.right : (i2 = n(e2, t2.left, r3), i2.right = t2.right), this._size--, i2) : t2);
  }
  pop() {
    let e2 = this._root;
    if (e2) {
      for (; e2.left; ) e2 = e2.left;
      return this._root = n(e2.key, this._root, this._comparator), this._root = this._remove(e2.key, this._root, this._comparator), {
        key: e2.key,
        data: e2.data
      };
    }
    return null;
  }
  findStatic(e2) {
    let t2 = this._root, n2 = this._comparator;
    for (; t2; ) {
      let r3 = n2(e2, t2.key);
      if (r3 === 0) return t2;
      t2 = r3 < 0 ? t2.left : t2.right;
    }
    return null;
  }
  find(e2) {
    return this._root && (this._root = n(e2, this._root, this._comparator), this._comparator(e2, this._root.key) !== 0) ? null : this._root;
  }
  contains(e2) {
    let t2 = this._root, n2 = this._comparator;
    for (; t2; ) {
      let r3 = n2(e2, t2.key);
      if (r3 === 0) return true;
      t2 = r3 < 0 ? t2.left : t2.right;
    }
    return false;
  }
  forEach(e2, t2) {
    let n2 = this._root, r3 = [], i2 = false;
    for (; !i2; ) n2 === null ? r3.length === 0 ? i2 = true : (n2 = r3.pop(), e2.call(t2, n2), n2 = n2.right) : (r3.push(n2), n2 = n2.left);
    return this;
  }
  range(e2, t2, n2, r3) {
    let i2 = [], a2 = this._comparator, o2 = this._root, s2;
    for (; i2.length !== 0 || o2; ) if (o2) i2.push(o2), o2 = o2.left;
    else {
      if (o2 = i2.pop(), s2 = a2(o2.key, t2), s2 > 0) break;
      if (a2(o2.key, e2) >= 0 && n2.call(r3, o2)) return this;
      o2 = o2.right;
    }
    return this;
  }
  keys() {
    let e2 = [];
    return this.forEach(({ key: t2 }) => {
      e2.push(t2);
    }), e2;
  }
  values() {
    let e2 = [];
    return this.forEach(({ data: t2 }) => {
      e2.push(t2);
    }), e2;
  }
  min() {
    return this._root ? this.minNode(this._root).key : null;
  }
  max() {
    return this._root ? this.maxNode(this._root).key : null;
  }
  minNode(e2 = this._root) {
    if (e2) for (; e2.left; ) e2 = e2.left;
    return e2;
  }
  maxNode(e2 = this._root) {
    if (e2) for (; e2.right; ) e2 = e2.right;
    return e2;
  }
  at(e2) {
    let t2 = this._root, n2 = false, r3 = 0, i2 = [];
    for (; !n2; ) if (t2) i2.push(t2), t2 = t2.left;
    else if (i2.length > 0) {
      if (t2 = i2.pop(), r3 === e2) return t2;
      r3++, t2 = t2.right;
    } else n2 = true;
    return null;
  }
  next(e2) {
    let t2 = this._root, n2 = null;
    if (e2.right) {
      for (n2 = e2.right; n2.left; ) n2 = n2.left;
      return n2;
    }
    let r3 = this._comparator;
    for (; t2; ) {
      let i2 = r3(e2.key, t2.key);
      if (i2 === 0) break;
      i2 < 0 ? (n2 = t2, t2 = t2.left) : t2 = t2.right;
    }
    return n2;
  }
  prev(e2) {
    let t2 = this._root, n2 = null;
    if (e2.left !== null) {
      for (n2 = e2.left; n2.right; ) n2 = n2.right;
      return n2;
    }
    let r3 = this._comparator;
    for (; t2; ) {
      let i2 = r3(e2.key, t2.key);
      if (i2 === 0) break;
      i2 < 0 ? t2 = t2.left : (n2 = t2, t2 = t2.right);
    }
    return n2;
  }
  clear() {
    return this._root = null, this._size = 0, this;
  }
  toList() {
    return u(this._root);
  }
  load(e2, t2 = [], n2 = false) {
    let r3 = e2.length, i2 = this._comparator;
    if (n2 && p(e2, t2, 0, r3 - 1, i2), this._root === null) this._root = c(e2, t2, 0, r3), this._size = r3;
    else {
      let n3 = f(this.toList(), l(e2, t2), i2);
      r3 = this._size + r3, this._root = d({ head: n3 }, 0, r3), this._size = r3;
    }
    return this;
  }
  isEmpty() {
    return this._root === null;
  }
  get size() {
    return this._size;
  }
  get root() {
    return this._root;
  }
  toString(e2 = (e3) => String(e3.key)) {
    let t2 = [];
    return o(this._root, "", true, (e3) => t2.push(e3), e2), t2.join("");
  }
  update(e2, t2, o2) {
    let s2 = this._comparator;
    this._root === null ? this._size++ : (this._root = n(e2, this._root, s2), s2(e2, this._root.key) !== 0 && this._size++);
    let { left: c2, right: l2 } = i(e2, this._root, s2);
    s2(e2, t2) < 0 ? l2 = r(t2, o2, l2, s2) : c2 = r(t2, o2, c2, s2), this._root = a(c2, l2, s2);
  }
  split(e2) {
    return i(e2, this._root, this._comparator);
  }
  *[Symbol.iterator]() {
    let e2 = this._root, t2 = [], n2 = false;
    for (; !n2; ) e2 === null ? t2.length === 0 ? n2 = true : (e2 = t2.pop(), yield e2, e2 = e2.right) : (t2.push(e2), e2 = e2.left);
  }
};
function c(t2, n2, r3, i2) {
  let a2 = i2 - r3;
  if (a2 > 0) {
    let o2 = r3 + Math.floor(a2 / 2), s2 = t2[o2], l2 = n2[o2], u5 = new e(s2, l2);
    return u5.left = c(t2, n2, r3, o2), u5.right = c(t2, n2, o2 + 1, i2), u5;
  }
  return null;
}
function l(t2, n2) {
  let r3 = new e(null, null), i2 = r3;
  for (let r5 = 0; r5 < t2.length; r5++) i2 = i2.next = new e(t2[r5], n2[r5]);
  return i2.next = null, r3.next;
}
function u(t2) {
  let n2 = t2, r3 = [], i2 = false, a2 = new e(null, null), o2 = a2;
  for (; !i2; ) n2 ? (r3.push(n2), n2 = n2.left) : r3.length > 0 ? (n2 = o2 = o2.next = r3.pop(), n2 = n2.right) : i2 = true;
  return o2.next = null, a2.next;
}
function d(e2, t2, n2) {
  let r3 = n2 - t2;
  if (r3 > 0) {
    let i2 = t2 + Math.floor(r3 / 2), a2 = d(e2, t2, i2), o2 = e2.head;
    return o2.left = a2, e2.head = e2.head.next, o2.right = d(e2, i2 + 1, n2), o2;
  }
  return null;
}
function f(t2, n2, r3) {
  let i2 = new e(null, null), a2 = i2, o2 = t2, s2 = n2;
  for (; o2 !== null && s2 !== null; ) r3(o2.key, s2.key) < 0 ? (a2.next = o2, o2 = o2.next) : (a2.next = s2, s2 = s2.next), a2 = a2.next;
  return o2 === null ? s2 !== null && (a2.next = s2) : a2.next = o2, i2.next;
}
function p(e2, t2, n2, r3, i2) {
  if (n2 >= r3) return;
  let a2 = e2[n2 + r3 >> 1], o2 = n2 - 1, s2 = r3 + 1;
  for (; ; ) {
    do
      o2++;
    while (i2(e2[o2], a2) < 0);
    do
      s2--;
    while (i2(e2[s2], a2) > 0);
    if (o2 >= s2) break;
    let n3 = e2[o2];
    e2[o2] = e2[s2], e2[s2] = n3, n3 = t2[o2], t2[o2] = t2[s2], t2[s2] = n3;
  }
  p(e2, t2, n2, s2, i2), p(e2, t2, s2 + 1, r3, i2);
}

// presupuestador-premarco/fuente/node_modules/robust-predicates/esm/util.js
var epsilon = 11102230246251565e-32;
var splitter = 134217729;
var resulterrbound = (3 + 8 * epsilon) * epsilon;
function sum(elen, e2, flen, f3, h) {
  let Q, Qnew, hh, bvirt;
  let enow = e2[0];
  let fnow = f3[0];
  let eindex = 0;
  let findex = 0;
  if (fnow > enow === fnow > -enow) {
    Q = enow;
    enow = e2[++eindex];
  } else {
    Q = fnow;
    fnow = f3[++findex];
  }
  let hindex = 0;
  if (eindex < elen && findex < flen) {
    if (fnow > enow === fnow > -enow) {
      Qnew = enow + Q;
      hh = Q - (Qnew - enow);
      enow = e2[++eindex];
    } else {
      Qnew = fnow + Q;
      hh = Q - (Qnew - fnow);
      fnow = f3[++findex];
    }
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
    while (eindex < elen && findex < flen) {
      if (fnow > enow === fnow > -enow) {
        Qnew = Q + enow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (enow - bvirt);
        enow = e2[++eindex];
      } else {
        Qnew = Q + fnow;
        bvirt = Qnew - Q;
        hh = Q - (Qnew - bvirt) + (fnow - bvirt);
        fnow = f3[++findex];
      }
      Q = Qnew;
      if (hh !== 0) {
        h[hindex++] = hh;
      }
    }
  }
  while (eindex < elen) {
    Qnew = Q + enow;
    bvirt = Qnew - Q;
    hh = Q - (Qnew - bvirt) + (enow - bvirt);
    enow = e2[++eindex];
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
  }
  while (findex < flen) {
    Qnew = Q + fnow;
    bvirt = Qnew - Q;
    hh = Q - (Qnew - bvirt) + (fnow - bvirt);
    fnow = f3[++findex];
    Q = Qnew;
    if (hh !== 0) {
      h[hindex++] = hh;
    }
  }
  if (Q !== 0 || hindex === 0) {
    h[hindex++] = Q;
  }
  return hindex;
}
function estimate(elen, e2) {
  let Q = e2[0];
  for (let i2 = 1; i2 < elen; i2++) Q += e2[i2];
  return Q;
}
function vec(n2) {
  return new Float64Array(n2);
}

// presupuestador-premarco/fuente/node_modules/robust-predicates/esm/orient2d.js
var ccwerrboundA = (3 + 16 * epsilon) * epsilon;
var ccwerrboundB = (2 + 12 * epsilon) * epsilon;
var ccwerrboundC = (9 + 64 * epsilon) * epsilon * epsilon;
var B = vec(4);
var C1 = vec(8);
var C2 = vec(12);
var D = vec(16);
var u2 = vec(4);
function orient2dadapt(ax, ay, bx, by, cx, cy, detsum) {
  let acxtail, acytail, bcxtail, bcytail;
  let bvirt, c2, ahi, alo, bhi, blo, _i, _j, _0, s1, s0, t1, t0, u32;
  const acx = ax - cx;
  const bcx = bx - cx;
  const acy = ay - cy;
  const bcy = by - cy;
  s1 = acx * bcy;
  c2 = splitter * acx;
  ahi = c2 - (c2 - acx);
  alo = acx - ahi;
  c2 = splitter * bcy;
  bhi = c2 - (c2 - bcy);
  blo = bcy - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acy * bcx;
  c2 = splitter * acy;
  ahi = c2 - (c2 - acy);
  alo = acy - ahi;
  c2 = splitter * bcx;
  bhi = c2 - (c2 - bcx);
  blo = bcx - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  B[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  B[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  B[2] = _j - (u32 - bvirt) + (_i - bvirt);
  B[3] = u32;
  let det = estimate(4, B);
  let errbound = ccwerrboundB * detsum;
  if (det >= errbound || -det >= errbound) {
    return det;
  }
  bvirt = ax - acx;
  acxtail = ax - (acx + bvirt) + (bvirt - cx);
  bvirt = bx - bcx;
  bcxtail = bx - (bcx + bvirt) + (bvirt - cx);
  bvirt = ay - acy;
  acytail = ay - (acy + bvirt) + (bvirt - cy);
  bvirt = by - bcy;
  bcytail = by - (bcy + bvirt) + (bvirt - cy);
  if (acxtail === 0 && acytail === 0 && bcxtail === 0 && bcytail === 0) {
    return det;
  }
  errbound = ccwerrboundC * detsum + resulterrbound * Math.abs(det);
  det += acx * bcytail + bcy * acxtail - (acy * bcxtail + bcx * acytail);
  if (det >= errbound || -det >= errbound) return det;
  s1 = acxtail * bcy;
  c2 = splitter * acxtail;
  ahi = c2 - (c2 - acxtail);
  alo = acxtail - ahi;
  c2 = splitter * bcy;
  bhi = c2 - (c2 - bcy);
  blo = bcy - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acytail * bcx;
  c2 = splitter * acytail;
  ahi = c2 - (c2 - acytail);
  alo = acytail - ahi;
  c2 = splitter * bcx;
  bhi = c2 - (c2 - bcx);
  blo = bcx - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u2[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u2[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u2[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u2[3] = u32;
  const C1len = sum(4, B, 4, u2, C1);
  s1 = acx * bcytail;
  c2 = splitter * acx;
  ahi = c2 - (c2 - acx);
  alo = acx - ahi;
  c2 = splitter * bcytail;
  bhi = c2 - (c2 - bcytail);
  blo = bcytail - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acy * bcxtail;
  c2 = splitter * acy;
  ahi = c2 - (c2 - acy);
  alo = acy - ahi;
  c2 = splitter * bcxtail;
  bhi = c2 - (c2 - bcxtail);
  blo = bcxtail - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u2[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u2[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u2[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u2[3] = u32;
  const C2len = sum(C1len, C1, 4, u2, C2);
  s1 = acxtail * bcytail;
  c2 = splitter * acxtail;
  ahi = c2 - (c2 - acxtail);
  alo = acxtail - ahi;
  c2 = splitter * bcytail;
  bhi = c2 - (c2 - bcytail);
  blo = bcytail - bhi;
  s0 = alo * blo - (s1 - ahi * bhi - alo * bhi - ahi * blo);
  t1 = acytail * bcxtail;
  c2 = splitter * acytail;
  ahi = c2 - (c2 - acytail);
  alo = acytail - ahi;
  c2 = splitter * bcxtail;
  bhi = c2 - (c2 - bcxtail);
  blo = bcxtail - bhi;
  t0 = alo * blo - (t1 - ahi * bhi - alo * bhi - ahi * blo);
  _i = s0 - t0;
  bvirt = s0 - _i;
  u2[0] = s0 - (_i + bvirt) + (bvirt - t0);
  _j = s1 + _i;
  bvirt = _j - s1;
  _0 = s1 - (_j - bvirt) + (_i - bvirt);
  _i = _0 - t1;
  bvirt = _0 - _i;
  u2[1] = _0 - (_i + bvirt) + (bvirt - t1);
  u32 = _j + _i;
  bvirt = u32 - _j;
  u2[2] = _j - (u32 - bvirt) + (_i - bvirt);
  u2[3] = u32;
  const Dlen = sum(C2len, C2, 4, u2, D);
  return D[Dlen - 1];
}
function orient2d(ax, ay, bx, by, cx, cy) {
  const detleft = (ay - cy) * (bx - cx);
  const detright = (ax - cx) * (by - cy);
  const det = detleft - detright;
  const detsum = Math.abs(detleft + detright);
  if (Math.abs(det) >= ccwerrboundA * detsum) return det;
  return -orient2dadapt(ax, ay, bx, by, cx, cy, detsum);
}

// presupuestador-premarco/fuente/node_modules/robust-predicates/esm/orient3d.js
var o3derrboundA = (7 + 56 * epsilon) * epsilon;
var o3derrboundB = (3 + 28 * epsilon) * epsilon;
var o3derrboundC = (26 + 288 * epsilon) * epsilon * epsilon;
var bc = vec(4);
var ca = vec(4);
var ab = vec(4);
var at_b = vec(4);
var at_c = vec(4);
var bt_c = vec(4);
var bt_a = vec(4);
var ct_a = vec(4);
var ct_b = vec(4);
var bct = vec(8);
var cat = vec(8);
var abt = vec(8);
var u3 = vec(4);
var _8 = vec(8);
var _8b = vec(8);
var _16 = vec(16);
var _12 = vec(12);
var fin = vec(192);
var fin2 = vec(192);

// presupuestador-premarco/fuente/node_modules/robust-predicates/esm/incircle.js
var iccerrboundA = (10 + 96 * epsilon) * epsilon;
var iccerrboundB = (4 + 48 * epsilon) * epsilon;
var iccerrboundC = (44 + 576 * epsilon) * epsilon * epsilon;
var bc2 = vec(4);
var ca2 = vec(4);
var ab2 = vec(4);
var aa = vec(4);
var bb = vec(4);
var cc = vec(4);
var u4 = vec(4);
var v = vec(4);
var axtbc = vec(8);
var aytbc = vec(8);
var bxtca = vec(8);
var bytca = vec(8);
var cxtab = vec(8);
var cytab = vec(8);
var abt2 = vec(8);
var bct2 = vec(8);
var cat2 = vec(8);
var abtt = vec(4);
var bctt = vec(4);
var catt = vec(4);
var _82 = vec(8);
var _162 = vec(16);
var _16b = vec(16);
var _16c = vec(16);
var _32 = vec(32);
var _32b = vec(32);
var _48 = vec(48);
var _64 = vec(64);
var fin3 = vec(1152);
var fin22 = vec(1152);

// presupuestador-premarco/fuente/node_modules/robust-predicates/esm/insphere.js
var isperrboundA = (16 + 224 * epsilon) * epsilon;
var isperrboundB = (5 + 72 * epsilon) * epsilon;
var isperrboundC = (71 + 1408 * epsilon) * epsilon * epsilon;
var ab3 = vec(4);
var bc3 = vec(4);
var cd = vec(4);
var de = vec(4);
var ea = vec(4);
var ac = vec(4);
var bd = vec(4);
var ce = vec(4);
var da = vec(4);
var eb = vec(4);
var abc = vec(24);
var bcd = vec(24);
var cde = vec(24);
var dea = vec(24);
var eab = vec(24);
var abd = vec(24);
var bce = vec(24);
var cda = vec(24);
var deb = vec(24);
var eac = vec(24);
var adet = vec(1152);
var bdet = vec(1152);
var cdet = vec(1152);
var ddet = vec(1152);
var edet = vec(1152);
var abdet = vec(2304);
var cddet = vec(2304);
var cdedet = vec(3456);
var deter = vec(5760);
var _83 = vec(8);
var _8b2 = vec(8);
var _8c = vec(8);
var _163 = vec(16);
var _24 = vec(24);
var _482 = vec(48);
var _48b = vec(48);
var _96 = vec(96);
var _192 = vec(192);
var _384x = vec(384);
var _384y = vec(384);
var _384z = vec(384);
var _768 = vec(768);
var xdet = vec(96);
var ydet = vec(96);
var zdet = vec(96);
var fin4 = vec(1152);

// presupuestador-premarco/fuente/node_modules/polygon-clipping/dist/polygon-clipping.esm.js
var isInBbox = (bbox, point) => {
  return bbox.ll.x <= point.x && point.x <= bbox.ur.x && bbox.ll.y <= point.y && point.y <= bbox.ur.y;
};
var getBboxOverlap = (b1, b2) => {
  if (b2.ur.x < b1.ll.x || b1.ur.x < b2.ll.x || b2.ur.y < b1.ll.y || b1.ur.y < b2.ll.y) return null;
  const lowerX = b1.ll.x < b2.ll.x ? b2.ll.x : b1.ll.x;
  const upperX = b1.ur.x < b2.ur.x ? b1.ur.x : b2.ur.x;
  const lowerY = b1.ll.y < b2.ll.y ? b2.ll.y : b1.ll.y;
  const upperY = b1.ur.y < b2.ur.y ? b1.ur.y : b2.ur.y;
  return {
    ll: {
      x: lowerX,
      y: lowerY
    },
    ur: {
      x: upperX,
      y: upperY
    }
  };
};
var epsilon2 = Number.EPSILON;
if (epsilon2 === void 0) epsilon2 = Math.pow(2, -52);
var EPSILON_SQ = epsilon2 * epsilon2;
var cmp = (a2, b) => {
  if (-epsilon2 < a2 && a2 < epsilon2) {
    if (-epsilon2 < b && b < epsilon2) {
      return 0;
    }
  }
  const ab4 = a2 - b;
  if (ab4 * ab4 < EPSILON_SQ * a2 * b) {
    return 0;
  }
  return a2 < b ? -1 : 1;
};
var PtRounder = class {
  constructor() {
    this.reset();
  }
  reset() {
    this.xRounder = new CoordRounder();
    this.yRounder = new CoordRounder();
  }
  round(x, y) {
    return {
      x: this.xRounder.round(x),
      y: this.yRounder.round(y)
    };
  }
};
var CoordRounder = class {
  constructor() {
    this.tree = new s();
    this.round(0);
  }
  // Note: this can rounds input values backwards or forwards.
  //       You might ask, why not restrict this to just rounding
  //       forwards? Wouldn't that allow left endpoints to always
  //       remain left endpoints during splitting (never change to
  //       right). No - it wouldn't, because we snap intersections
  //       to endpoints (to establish independence from the segment
  //       angle for t-intersections).
  round(coord) {
    const node = this.tree.add(coord);
    const prevNode = this.tree.prev(node);
    if (prevNode !== null && cmp(node.key, prevNode.key) === 0) {
      this.tree.remove(coord);
      return prevNode.key;
    }
    const nextNode = this.tree.next(node);
    if (nextNode !== null && cmp(node.key, nextNode.key) === 0) {
      this.tree.remove(coord);
      return nextNode.key;
    }
    return coord;
  }
};
var rounder = new PtRounder();
var crossProduct = (a2, b) => a2.x * b.y - a2.y * b.x;
var dotProduct = (a2, b) => a2.x * b.x + a2.y * b.y;
var compareVectorAngles = (basePt, endPt1, endPt2) => {
  const res = orient2d(basePt.x, basePt.y, endPt1.x, endPt1.y, endPt2.x, endPt2.y);
  if (res > 0) return -1;
  if (res < 0) return 1;
  return 0;
};
var length = (v2) => Math.sqrt(dotProduct(v2, v2));
var sineOfAngle = (pShared, pBase, pAngle) => {
  const vBase = {
    x: pBase.x - pShared.x,
    y: pBase.y - pShared.y
  };
  const vAngle = {
    x: pAngle.x - pShared.x,
    y: pAngle.y - pShared.y
  };
  return crossProduct(vAngle, vBase) / length(vAngle) / length(vBase);
};
var cosineOfAngle = (pShared, pBase, pAngle) => {
  const vBase = {
    x: pBase.x - pShared.x,
    y: pBase.y - pShared.y
  };
  const vAngle = {
    x: pAngle.x - pShared.x,
    y: pAngle.y - pShared.y
  };
  return dotProduct(vAngle, vBase) / length(vAngle) / length(vBase);
};
var horizontalIntersection = (pt, v2, y) => {
  if (v2.y === 0) return null;
  return {
    x: pt.x + v2.x / v2.y * (y - pt.y),
    y
  };
};
var verticalIntersection = (pt, v2, x) => {
  if (v2.x === 0) return null;
  return {
    x,
    y: pt.y + v2.y / v2.x * (x - pt.x)
  };
};
var intersection$1 = (pt1, v1, pt2, v2) => {
  if (v1.x === 0) return verticalIntersection(pt2, v2, pt1.x);
  if (v2.x === 0) return verticalIntersection(pt1, v1, pt2.x);
  if (v1.y === 0) return horizontalIntersection(pt2, v2, pt1.y);
  if (v2.y === 0) return horizontalIntersection(pt1, v1, pt2.y);
  const kross = crossProduct(v1, v2);
  if (kross == 0) return null;
  const ve = {
    x: pt2.x - pt1.x,
    y: pt2.y - pt1.y
  };
  const d1 = crossProduct(ve, v1) / kross;
  const d2 = crossProduct(ve, v2) / kross;
  const x1 = pt1.x + d2 * v1.x, x2 = pt2.x + d1 * v2.x;
  const y1 = pt1.y + d2 * v1.y, y2 = pt2.y + d1 * v2.y;
  const x = (x1 + x2) / 2;
  const y = (y1 + y2) / 2;
  return {
    x,
    y
  };
};
var SweepEvent = class _SweepEvent {
  // for ordering sweep events in the sweep event queue
  static compare(a2, b) {
    const ptCmp = _SweepEvent.comparePoints(a2.point, b.point);
    if (ptCmp !== 0) return ptCmp;
    if (a2.point !== b.point) a2.link(b);
    if (a2.isLeft !== b.isLeft) return a2.isLeft ? 1 : -1;
    return Segment.compare(a2.segment, b.segment);
  }
  // for ordering points in sweep line order
  static comparePoints(aPt, bPt) {
    if (aPt.x < bPt.x) return -1;
    if (aPt.x > bPt.x) return 1;
    if (aPt.y < bPt.y) return -1;
    if (aPt.y > bPt.y) return 1;
    return 0;
  }
  // Warning: 'point' input will be modified and re-used (for performance)
  constructor(point, isLeft) {
    if (point.events === void 0) point.events = [this];
    else point.events.push(this);
    this.point = point;
    this.isLeft = isLeft;
  }
  link(other) {
    if (other.point === this.point) {
      throw new Error("Tried to link already linked events");
    }
    const otherEvents = other.point.events;
    for (let i2 = 0, iMax = otherEvents.length; i2 < iMax; i2++) {
      const evt = otherEvents[i2];
      this.point.events.push(evt);
      evt.point = this.point;
    }
    this.checkForConsuming();
  }
  /* Do a pass over our linked events and check to see if any pair
   * of segments match, and should be consumed. */
  checkForConsuming() {
    const numEvents = this.point.events.length;
    for (let i2 = 0; i2 < numEvents; i2++) {
      const evt1 = this.point.events[i2];
      if (evt1.segment.consumedBy !== void 0) continue;
      for (let j = i2 + 1; j < numEvents; j++) {
        const evt2 = this.point.events[j];
        if (evt2.consumedBy !== void 0) continue;
        if (evt1.otherSE.point.events !== evt2.otherSE.point.events) continue;
        evt1.segment.consume(evt2.segment);
      }
    }
  }
  getAvailableLinkedEvents() {
    const events = [];
    for (let i2 = 0, iMax = this.point.events.length; i2 < iMax; i2++) {
      const evt = this.point.events[i2];
      if (evt !== this && !evt.segment.ringOut && evt.segment.isInResult()) {
        events.push(evt);
      }
    }
    return events;
  }
  /**
   * Returns a comparator function for sorting linked events that will
   * favor the event that will give us the smallest left-side angle.
   * All ring construction starts as low as possible heading to the right,
   * so by always turning left as sharp as possible we'll get polygons
   * without uncessary loops & holes.
   *
   * The comparator function has a compute cache such that it avoids
   * re-computing already-computed values.
   */
  getLeftmostComparator(baseEvent) {
    const cache = /* @__PURE__ */ new Map();
    const fillCache = (linkedEvent) => {
      const nextEvent = linkedEvent.otherSE;
      cache.set(linkedEvent, {
        sine: sineOfAngle(this.point, baseEvent.point, nextEvent.point),
        cosine: cosineOfAngle(this.point, baseEvent.point, nextEvent.point)
      });
    };
    return (a2, b) => {
      if (!cache.has(a2)) fillCache(a2);
      if (!cache.has(b)) fillCache(b);
      const {
        sine: asine,
        cosine: acosine
      } = cache.get(a2);
      const {
        sine: bsine,
        cosine: bcosine
      } = cache.get(b);
      if (asine >= 0 && bsine >= 0) {
        if (acosine < bcosine) return 1;
        if (acosine > bcosine) return -1;
        return 0;
      }
      if (asine < 0 && bsine < 0) {
        if (acosine < bcosine) return -1;
        if (acosine > bcosine) return 1;
        return 0;
      }
      if (bsine < asine) return -1;
      if (bsine > asine) return 1;
      return 0;
    };
  }
};
var segmentId = 0;
var Segment = class _Segment {
  /* This compare() function is for ordering segments in the sweep
   * line tree, and does so according to the following criteria:
   *
   * Consider the vertical line that lies an infinestimal step to the
   * right of the right-more of the two left endpoints of the input
   * segments. Imagine slowly moving a point up from negative infinity
   * in the increasing y direction. Which of the two segments will that
   * point intersect first? That segment comes 'before' the other one.
   *
   * If neither segment would be intersected by such a line, (if one
   * or more of the segments are vertical) then the line to be considered
   * is directly on the right-more of the two left inputs.
   */
  static compare(a2, b) {
    const alx = a2.leftSE.point.x;
    const blx = b.leftSE.point.x;
    const arx = a2.rightSE.point.x;
    const brx = b.rightSE.point.x;
    if (brx < alx) return 1;
    if (arx < blx) return -1;
    const aly = a2.leftSE.point.y;
    const bly = b.leftSE.point.y;
    const ary = a2.rightSE.point.y;
    const bry = b.rightSE.point.y;
    if (alx < blx) {
      if (bly < aly && bly < ary) return 1;
      if (bly > aly && bly > ary) return -1;
      const aCmpBLeft = a2.comparePoint(b.leftSE.point);
      if (aCmpBLeft < 0) return 1;
      if (aCmpBLeft > 0) return -1;
      const bCmpARight = b.comparePoint(a2.rightSE.point);
      if (bCmpARight !== 0) return bCmpARight;
      return -1;
    }
    if (alx > blx) {
      if (aly < bly && aly < bry) return -1;
      if (aly > bly && aly > bry) return 1;
      const bCmpALeft = b.comparePoint(a2.leftSE.point);
      if (bCmpALeft !== 0) return bCmpALeft;
      const aCmpBRight = a2.comparePoint(b.rightSE.point);
      if (aCmpBRight < 0) return 1;
      if (aCmpBRight > 0) return -1;
      return 1;
    }
    if (aly < bly) return -1;
    if (aly > bly) return 1;
    if (arx < brx) {
      const bCmpARight = b.comparePoint(a2.rightSE.point);
      if (bCmpARight !== 0) return bCmpARight;
    }
    if (arx > brx) {
      const aCmpBRight = a2.comparePoint(b.rightSE.point);
      if (aCmpBRight < 0) return 1;
      if (aCmpBRight > 0) return -1;
    }
    if (arx !== brx) {
      const ay = ary - aly;
      const ax = arx - alx;
      const by = bry - bly;
      const bx = brx - blx;
      if (ay > ax && by < bx) return 1;
      if (ay < ax && by > bx) return -1;
    }
    if (arx > brx) return 1;
    if (arx < brx) return -1;
    if (ary < bry) return -1;
    if (ary > bry) return 1;
    if (a2.id < b.id) return -1;
    if (a2.id > b.id) return 1;
    return 0;
  }
  /* Warning: a reference to ringWindings input will be stored,
   *  and possibly will be later modified */
  constructor(leftSE, rightSE, rings, windings) {
    this.id = ++segmentId;
    this.leftSE = leftSE;
    leftSE.segment = this;
    leftSE.otherSE = rightSE;
    this.rightSE = rightSE;
    rightSE.segment = this;
    rightSE.otherSE = leftSE;
    this.rings = rings;
    this.windings = windings;
  }
  static fromRing(pt1, pt2, ring) {
    let leftPt, rightPt, winding;
    const cmpPts = SweepEvent.comparePoints(pt1, pt2);
    if (cmpPts < 0) {
      leftPt = pt1;
      rightPt = pt2;
      winding = 1;
    } else if (cmpPts > 0) {
      leftPt = pt2;
      rightPt = pt1;
      winding = -1;
    } else throw new Error(`Tried to create degenerate segment at [${pt1.x}, ${pt1.y}]`);
    const leftSE = new SweepEvent(leftPt, true);
    const rightSE = new SweepEvent(rightPt, false);
    return new _Segment(leftSE, rightSE, [ring], [winding]);
  }
  /* When a segment is split, the rightSE is replaced with a new sweep event */
  replaceRightSE(newRightSE) {
    this.rightSE = newRightSE;
    this.rightSE.segment = this;
    this.rightSE.otherSE = this.leftSE;
    this.leftSE.otherSE = this.rightSE;
  }
  bbox() {
    const y1 = this.leftSE.point.y;
    const y2 = this.rightSE.point.y;
    return {
      ll: {
        x: this.leftSE.point.x,
        y: y1 < y2 ? y1 : y2
      },
      ur: {
        x: this.rightSE.point.x,
        y: y1 > y2 ? y1 : y2
      }
    };
  }
  /* A vector from the left point to the right */
  vector() {
    return {
      x: this.rightSE.point.x - this.leftSE.point.x,
      y: this.rightSE.point.y - this.leftSE.point.y
    };
  }
  isAnEndpoint(pt) {
    return pt.x === this.leftSE.point.x && pt.y === this.leftSE.point.y || pt.x === this.rightSE.point.x && pt.y === this.rightSE.point.y;
  }
  /* Compare this segment with a point.
   *
   * A point P is considered to be colinear to a segment if there
   * exists a distance D such that if we travel along the segment
   * from one * endpoint towards the other a distance D, we find
   * ourselves at point P.
   *
   * Return value indicates:
   *
   *   1: point lies above the segment (to the left of vertical)
   *   0: point is colinear to segment
   *  -1: point lies below the segment (to the right of vertical)
   */
  comparePoint(point) {
    if (this.isAnEndpoint(point)) return 0;
    const lPt = this.leftSE.point;
    const rPt = this.rightSE.point;
    const v2 = this.vector();
    if (lPt.x === rPt.x) {
      if (point.x === lPt.x) return 0;
      return point.x < lPt.x ? 1 : -1;
    }
    const yDist = (point.y - lPt.y) / v2.y;
    const xFromYDist = lPt.x + yDist * v2.x;
    if (point.x === xFromYDist) return 0;
    const xDist = (point.x - lPt.x) / v2.x;
    const yFromXDist = lPt.y + xDist * v2.y;
    if (point.y === yFromXDist) return 0;
    return point.y < yFromXDist ? -1 : 1;
  }
  /**
   * Given another segment, returns the first non-trivial intersection
   * between the two segments (in terms of sweep line ordering), if it exists.
   *
   * A 'non-trivial' intersection is one that will cause one or both of the
   * segments to be split(). As such, 'trivial' vs. 'non-trivial' intersection:
   *
   *   * endpoint of segA with endpoint of segB --> trivial
   *   * endpoint of segA with point along segB --> non-trivial
   *   * endpoint of segB with point along segA --> non-trivial
   *   * point along segA with point along segB --> non-trivial
   *
   * If no non-trivial intersection exists, return null
   * Else, return null.
   */
  getIntersection(other) {
    const tBbox = this.bbox();
    const oBbox = other.bbox();
    const bboxOverlap = getBboxOverlap(tBbox, oBbox);
    if (bboxOverlap === null) return null;
    const tlp = this.leftSE.point;
    const trp = this.rightSE.point;
    const olp = other.leftSE.point;
    const orp = other.rightSE.point;
    const touchesOtherLSE = isInBbox(tBbox, olp) && this.comparePoint(olp) === 0;
    const touchesThisLSE = isInBbox(oBbox, tlp) && other.comparePoint(tlp) === 0;
    const touchesOtherRSE = isInBbox(tBbox, orp) && this.comparePoint(orp) === 0;
    const touchesThisRSE = isInBbox(oBbox, trp) && other.comparePoint(trp) === 0;
    if (touchesThisLSE && touchesOtherLSE) {
      if (touchesThisRSE && !touchesOtherRSE) return trp;
      if (!touchesThisRSE && touchesOtherRSE) return orp;
      return null;
    }
    if (touchesThisLSE) {
      if (touchesOtherRSE) {
        if (tlp.x === orp.x && tlp.y === orp.y) return null;
      }
      return tlp;
    }
    if (touchesOtherLSE) {
      if (touchesThisRSE) {
        if (trp.x === olp.x && trp.y === olp.y) return null;
      }
      return olp;
    }
    if (touchesThisRSE && touchesOtherRSE) return null;
    if (touchesThisRSE) return trp;
    if (touchesOtherRSE) return orp;
    const pt = intersection$1(tlp, this.vector(), olp, other.vector());
    if (pt === null) return null;
    if (!isInBbox(bboxOverlap, pt)) return null;
    return rounder.round(pt.x, pt.y);
  }
  /**
   * Split the given segment into multiple segments on the given points.
   *  * Each existing segment will retain its leftSE and a new rightSE will be
   *    generated for it.
   *  * A new segment will be generated which will adopt the original segment's
   *    rightSE, and a new leftSE will be generated for it.
   *  * If there are more than two points given to split on, new segments
   *    in the middle will be generated with new leftSE and rightSE's.
   *  * An array of the newly generated SweepEvents will be returned.
   *
   * Warning: input array of points is modified
   */
  split(point) {
    const newEvents = [];
    const alreadyLinked = point.events !== void 0;
    const newLeftSE = new SweepEvent(point, true);
    const newRightSE = new SweepEvent(point, false);
    const oldRightSE = this.rightSE;
    this.replaceRightSE(newRightSE);
    newEvents.push(newRightSE);
    newEvents.push(newLeftSE);
    const newSeg = new _Segment(newLeftSE, oldRightSE, this.rings.slice(), this.windings.slice());
    if (SweepEvent.comparePoints(newSeg.leftSE.point, newSeg.rightSE.point) > 0) {
      newSeg.swapEvents();
    }
    if (SweepEvent.comparePoints(this.leftSE.point, this.rightSE.point) > 0) {
      this.swapEvents();
    }
    if (alreadyLinked) {
      newLeftSE.checkForConsuming();
      newRightSE.checkForConsuming();
    }
    return newEvents;
  }
  /* Swap which event is left and right */
  swapEvents() {
    const tmpEvt = this.rightSE;
    this.rightSE = this.leftSE;
    this.leftSE = tmpEvt;
    this.leftSE.isLeft = true;
    this.rightSE.isLeft = false;
    for (let i2 = 0, iMax = this.windings.length; i2 < iMax; i2++) {
      this.windings[i2] *= -1;
    }
  }
  /* Consume another segment. We take their rings under our wing
   * and mark them as consumed. Use for perfectly overlapping segments */
  consume(other) {
    let consumer = this;
    let consumee = other;
    while (consumer.consumedBy) consumer = consumer.consumedBy;
    while (consumee.consumedBy) consumee = consumee.consumedBy;
    const cmp2 = _Segment.compare(consumer, consumee);
    if (cmp2 === 0) return;
    if (cmp2 > 0) {
      const tmp = consumer;
      consumer = consumee;
      consumee = tmp;
    }
    if (consumer.prev === consumee) {
      const tmp = consumer;
      consumer = consumee;
      consumee = tmp;
    }
    for (let i2 = 0, iMax = consumee.rings.length; i2 < iMax; i2++) {
      const ring = consumee.rings[i2];
      const winding = consumee.windings[i2];
      const index2 = consumer.rings.indexOf(ring);
      if (index2 === -1) {
        consumer.rings.push(ring);
        consumer.windings.push(winding);
      } else consumer.windings[index2] += winding;
    }
    consumee.rings = null;
    consumee.windings = null;
    consumee.consumedBy = consumer;
    consumee.leftSE.consumedBy = consumer.leftSE;
    consumee.rightSE.consumedBy = consumer.rightSE;
  }
  /* The first segment previous segment chain that is in the result */
  prevInResult() {
    if (this._prevInResult !== void 0) return this._prevInResult;
    if (!this.prev) this._prevInResult = null;
    else if (this.prev.isInResult()) this._prevInResult = this.prev;
    else this._prevInResult = this.prev.prevInResult();
    return this._prevInResult;
  }
  beforeState() {
    if (this._beforeState !== void 0) return this._beforeState;
    if (!this.prev) this._beforeState = {
      rings: [],
      windings: [],
      multiPolys: []
    };
    else {
      const seg = this.prev.consumedBy || this.prev;
      this._beforeState = seg.afterState();
    }
    return this._beforeState;
  }
  afterState() {
    if (this._afterState !== void 0) return this._afterState;
    const beforeState = this.beforeState();
    this._afterState = {
      rings: beforeState.rings.slice(0),
      windings: beforeState.windings.slice(0),
      multiPolys: []
    };
    const ringsAfter = this._afterState.rings;
    const windingsAfter = this._afterState.windings;
    const mpsAfter = this._afterState.multiPolys;
    for (let i2 = 0, iMax = this.rings.length; i2 < iMax; i2++) {
      const ring = this.rings[i2];
      const winding = this.windings[i2];
      const index2 = ringsAfter.indexOf(ring);
      if (index2 === -1) {
        ringsAfter.push(ring);
        windingsAfter.push(winding);
      } else windingsAfter[index2] += winding;
    }
    const polysAfter = [];
    const polysExclude = [];
    for (let i2 = 0, iMax = ringsAfter.length; i2 < iMax; i2++) {
      if (windingsAfter[i2] === 0) continue;
      const ring = ringsAfter[i2];
      const poly = ring.poly;
      if (polysExclude.indexOf(poly) !== -1) continue;
      if (ring.isExterior) polysAfter.push(poly);
      else {
        if (polysExclude.indexOf(poly) === -1) polysExclude.push(poly);
        const index2 = polysAfter.indexOf(ring.poly);
        if (index2 !== -1) polysAfter.splice(index2, 1);
      }
    }
    for (let i2 = 0, iMax = polysAfter.length; i2 < iMax; i2++) {
      const mp = polysAfter[i2].multiPoly;
      if (mpsAfter.indexOf(mp) === -1) mpsAfter.push(mp);
    }
    return this._afterState;
  }
  /* Is this segment part of the final result? */
  isInResult() {
    if (this.consumedBy) return false;
    if (this._isInResult !== void 0) return this._isInResult;
    const mpsBefore = this.beforeState().multiPolys;
    const mpsAfter = this.afterState().multiPolys;
    switch (operation.type) {
      case "union": {
        const noBefores = mpsBefore.length === 0;
        const noAfters = mpsAfter.length === 0;
        this._isInResult = noBefores !== noAfters;
        break;
      }
      case "intersection": {
        let least;
        let most;
        if (mpsBefore.length < mpsAfter.length) {
          least = mpsBefore.length;
          most = mpsAfter.length;
        } else {
          least = mpsAfter.length;
          most = mpsBefore.length;
        }
        this._isInResult = most === operation.numMultiPolys && least < most;
        break;
      }
      case "xor": {
        const diff = Math.abs(mpsBefore.length - mpsAfter.length);
        this._isInResult = diff % 2 === 1;
        break;
      }
      case "difference": {
        const isJustSubject = (mps) => mps.length === 1 && mps[0].isSubject;
        this._isInResult = isJustSubject(mpsBefore) !== isJustSubject(mpsAfter);
        break;
      }
      default:
        throw new Error(`Unrecognized operation type found ${operation.type}`);
    }
    return this._isInResult;
  }
};
var RingIn = class {
  constructor(geomRing, poly, isExterior) {
    if (!Array.isArray(geomRing) || geomRing.length === 0) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    this.poly = poly;
    this.isExterior = isExterior;
    this.segments = [];
    if (typeof geomRing[0][0] !== "number" || typeof geomRing[0][1] !== "number") {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    const firstPoint = rounder.round(geomRing[0][0], geomRing[0][1]);
    this.bbox = {
      ll: {
        x: firstPoint.x,
        y: firstPoint.y
      },
      ur: {
        x: firstPoint.x,
        y: firstPoint.y
      }
    };
    let prevPoint = firstPoint;
    for (let i2 = 1, iMax = geomRing.length; i2 < iMax; i2++) {
      if (typeof geomRing[i2][0] !== "number" || typeof geomRing[i2][1] !== "number") {
        throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
      }
      let point = rounder.round(geomRing[i2][0], geomRing[i2][1]);
      if (point.x === prevPoint.x && point.y === prevPoint.y) continue;
      this.segments.push(Segment.fromRing(prevPoint, point, this));
      if (point.x < this.bbox.ll.x) this.bbox.ll.x = point.x;
      if (point.y < this.bbox.ll.y) this.bbox.ll.y = point.y;
      if (point.x > this.bbox.ur.x) this.bbox.ur.x = point.x;
      if (point.y > this.bbox.ur.y) this.bbox.ur.y = point.y;
      prevPoint = point;
    }
    if (firstPoint.x !== prevPoint.x || firstPoint.y !== prevPoint.y) {
      this.segments.push(Segment.fromRing(prevPoint, firstPoint, this));
    }
  }
  getSweepEvents() {
    const sweepEvents = [];
    for (let i2 = 0, iMax = this.segments.length; i2 < iMax; i2++) {
      const segment = this.segments[i2];
      sweepEvents.push(segment.leftSE);
      sweepEvents.push(segment.rightSE);
    }
    return sweepEvents;
  }
};
var PolyIn = class {
  constructor(geomPoly, multiPoly) {
    if (!Array.isArray(geomPoly)) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    this.exteriorRing = new RingIn(geomPoly[0], this, true);
    this.bbox = {
      ll: {
        x: this.exteriorRing.bbox.ll.x,
        y: this.exteriorRing.bbox.ll.y
      },
      ur: {
        x: this.exteriorRing.bbox.ur.x,
        y: this.exteriorRing.bbox.ur.y
      }
    };
    this.interiorRings = [];
    for (let i2 = 1, iMax = geomPoly.length; i2 < iMax; i2++) {
      const ring = new RingIn(geomPoly[i2], this, false);
      if (ring.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = ring.bbox.ll.x;
      if (ring.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = ring.bbox.ll.y;
      if (ring.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = ring.bbox.ur.x;
      if (ring.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = ring.bbox.ur.y;
      this.interiorRings.push(ring);
    }
    this.multiPoly = multiPoly;
  }
  getSweepEvents() {
    const sweepEvents = this.exteriorRing.getSweepEvents();
    for (let i2 = 0, iMax = this.interiorRings.length; i2 < iMax; i2++) {
      const ringSweepEvents = this.interiorRings[i2].getSweepEvents();
      for (let j = 0, jMax = ringSweepEvents.length; j < jMax; j++) {
        sweepEvents.push(ringSweepEvents[j]);
      }
    }
    return sweepEvents;
  }
};
var MultiPolyIn = class {
  constructor(geom, isSubject) {
    if (!Array.isArray(geom)) {
      throw new Error("Input geometry is not a valid Polygon or MultiPolygon");
    }
    try {
      if (typeof geom[0][0][0] === "number") geom = [geom];
    } catch (ex) {
    }
    this.polys = [];
    this.bbox = {
      ll: {
        x: Number.POSITIVE_INFINITY,
        y: Number.POSITIVE_INFINITY
      },
      ur: {
        x: Number.NEGATIVE_INFINITY,
        y: Number.NEGATIVE_INFINITY
      }
    };
    for (let i2 = 0, iMax = geom.length; i2 < iMax; i2++) {
      const poly = new PolyIn(geom[i2], this);
      if (poly.bbox.ll.x < this.bbox.ll.x) this.bbox.ll.x = poly.bbox.ll.x;
      if (poly.bbox.ll.y < this.bbox.ll.y) this.bbox.ll.y = poly.bbox.ll.y;
      if (poly.bbox.ur.x > this.bbox.ur.x) this.bbox.ur.x = poly.bbox.ur.x;
      if (poly.bbox.ur.y > this.bbox.ur.y) this.bbox.ur.y = poly.bbox.ur.y;
      this.polys.push(poly);
    }
    this.isSubject = isSubject;
  }
  getSweepEvents() {
    const sweepEvents = [];
    for (let i2 = 0, iMax = this.polys.length; i2 < iMax; i2++) {
      const polySweepEvents = this.polys[i2].getSweepEvents();
      for (let j = 0, jMax = polySweepEvents.length; j < jMax; j++) {
        sweepEvents.push(polySweepEvents[j]);
      }
    }
    return sweepEvents;
  }
};
var RingOut = class _RingOut {
  /* Given the segments from the sweep line pass, compute & return a series
   * of closed rings from all the segments marked to be part of the result */
  static factory(allSegments) {
    const ringsOut = [];
    for (let i2 = 0, iMax = allSegments.length; i2 < iMax; i2++) {
      const segment = allSegments[i2];
      if (!segment.isInResult() || segment.ringOut) continue;
      let prevEvent = null;
      let event = segment.leftSE;
      let nextEvent = segment.rightSE;
      const events = [event];
      const startingPoint = event.point;
      const intersectionLEs = [];
      while (true) {
        prevEvent = event;
        event = nextEvent;
        events.push(event);
        if (event.point === startingPoint) break;
        while (true) {
          const availableLEs = event.getAvailableLinkedEvents();
          if (availableLEs.length === 0) {
            const firstPt = events[0].point;
            const lastPt = events[events.length - 1].point;
            throw new Error(`Unable to complete output ring starting at [${firstPt.x}, ${firstPt.y}]. Last matching segment found ends at [${lastPt.x}, ${lastPt.y}].`);
          }
          if (availableLEs.length === 1) {
            nextEvent = availableLEs[0].otherSE;
            break;
          }
          let indexLE = null;
          for (let j = 0, jMax = intersectionLEs.length; j < jMax; j++) {
            if (intersectionLEs[j].point === event.point) {
              indexLE = j;
              break;
            }
          }
          if (indexLE !== null) {
            const intersectionLE = intersectionLEs.splice(indexLE)[0];
            const ringEvents = events.splice(intersectionLE.index);
            ringEvents.unshift(ringEvents[0].otherSE);
            ringsOut.push(new _RingOut(ringEvents.reverse()));
            continue;
          }
          intersectionLEs.push({
            index: events.length,
            point: event.point
          });
          const comparator = event.getLeftmostComparator(prevEvent);
          nextEvent = availableLEs.sort(comparator)[0].otherSE;
          break;
        }
      }
      ringsOut.push(new _RingOut(events));
    }
    return ringsOut;
  }
  constructor(events) {
    this.events = events;
    for (let i2 = 0, iMax = events.length; i2 < iMax; i2++) {
      events[i2].segment.ringOut = this;
    }
    this.poly = null;
  }
  getGeom() {
    let prevPt = this.events[0].point;
    const points = [prevPt];
    for (let i2 = 1, iMax = this.events.length - 1; i2 < iMax; i2++) {
      const pt2 = this.events[i2].point;
      const nextPt2 = this.events[i2 + 1].point;
      if (compareVectorAngles(pt2, prevPt, nextPt2) === 0) continue;
      points.push(pt2);
      prevPt = pt2;
    }
    if (points.length === 1) return null;
    const pt = points[0];
    const nextPt = points[1];
    if (compareVectorAngles(pt, prevPt, nextPt) === 0) points.shift();
    points.push(points[0]);
    const step = this.isExteriorRing() ? 1 : -1;
    const iStart = this.isExteriorRing() ? 0 : points.length - 1;
    const iEnd = this.isExteriorRing() ? points.length : -1;
    const orderedPoints = [];
    for (let i2 = iStart; i2 != iEnd; i2 += step) orderedPoints.push([points[i2].x, points[i2].y]);
    return orderedPoints;
  }
  isExteriorRing() {
    if (this._isExteriorRing === void 0) {
      const enclosing = this.enclosingRing();
      this._isExteriorRing = enclosing ? !enclosing.isExteriorRing() : true;
    }
    return this._isExteriorRing;
  }
  enclosingRing() {
    if (this._enclosingRing === void 0) {
      this._enclosingRing = this._calcEnclosingRing();
    }
    return this._enclosingRing;
  }
  /* Returns the ring that encloses this one, if any */
  _calcEnclosingRing() {
    let leftMostEvt = this.events[0];
    for (let i2 = 1, iMax = this.events.length; i2 < iMax; i2++) {
      const evt = this.events[i2];
      if (SweepEvent.compare(leftMostEvt, evt) > 0) leftMostEvt = evt;
    }
    let prevSeg = leftMostEvt.segment.prevInResult();
    let prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
    while (true) {
      if (!prevSeg) return null;
      if (!prevPrevSeg) return prevSeg.ringOut;
      if (prevPrevSeg.ringOut !== prevSeg.ringOut) {
        if (prevPrevSeg.ringOut.enclosingRing() !== prevSeg.ringOut) {
          return prevSeg.ringOut;
        } else return prevSeg.ringOut.enclosingRing();
      }
      prevSeg = prevPrevSeg.prevInResult();
      prevPrevSeg = prevSeg ? prevSeg.prevInResult() : null;
    }
  }
};
var PolyOut = class {
  constructor(exteriorRing) {
    this.exteriorRing = exteriorRing;
    exteriorRing.poly = this;
    this.interiorRings = [];
  }
  addInterior(ring) {
    this.interiorRings.push(ring);
    ring.poly = this;
  }
  getGeom() {
    const geom = [this.exteriorRing.getGeom()];
    if (geom[0] === null) return null;
    for (let i2 = 0, iMax = this.interiorRings.length; i2 < iMax; i2++) {
      const ringGeom = this.interiorRings[i2].getGeom();
      if (ringGeom === null) continue;
      geom.push(ringGeom);
    }
    return geom;
  }
};
var MultiPolyOut = class {
  constructor(rings) {
    this.rings = rings;
    this.polys = this._composePolys(rings);
  }
  getGeom() {
    const geom = [];
    for (let i2 = 0, iMax = this.polys.length; i2 < iMax; i2++) {
      const polyGeom = this.polys[i2].getGeom();
      if (polyGeom === null) continue;
      geom.push(polyGeom);
    }
    return geom;
  }
  _composePolys(rings) {
    const polys = [];
    for (let i2 = 0, iMax = rings.length; i2 < iMax; i2++) {
      const ring = rings[i2];
      if (ring.poly) continue;
      if (ring.isExteriorRing()) polys.push(new PolyOut(ring));
      else {
        const enclosingRing = ring.enclosingRing();
        if (!enclosingRing.poly) polys.push(new PolyOut(enclosingRing));
        enclosingRing.poly.addInterior(ring);
      }
    }
    return polys;
  }
};
var SweepLine = class {
  constructor(queue) {
    let comparator = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Segment.compare;
    this.queue = queue;
    this.tree = new s(comparator);
    this.segments = [];
  }
  process(event) {
    const segment = event.segment;
    const newEvents = [];
    if (event.consumedBy) {
      if (event.isLeft) this.queue.remove(event.otherSE);
      else this.tree.remove(segment);
      return newEvents;
    }
    const node = event.isLeft ? this.tree.add(segment) : this.tree.find(segment);
    if (!node) throw new Error(`Unable to find segment #${segment.id} [${segment.leftSE.point.x}, ${segment.leftSE.point.y}] -> [${segment.rightSE.point.x}, ${segment.rightSE.point.y}] in SweepLine tree.`);
    let prevNode = node;
    let nextNode = node;
    let prevSeg = void 0;
    let nextSeg = void 0;
    while (prevSeg === void 0) {
      prevNode = this.tree.prev(prevNode);
      if (prevNode === null) prevSeg = null;
      else if (prevNode.key.consumedBy === void 0) prevSeg = prevNode.key;
    }
    while (nextSeg === void 0) {
      nextNode = this.tree.next(nextNode);
      if (nextNode === null) nextSeg = null;
      else if (nextNode.key.consumedBy === void 0) nextSeg = nextNode.key;
    }
    if (event.isLeft) {
      let prevMySplitter = null;
      if (prevSeg) {
        const prevInter = prevSeg.getIntersection(segment);
        if (prevInter !== null) {
          if (!segment.isAnEndpoint(prevInter)) prevMySplitter = prevInter;
          if (!prevSeg.isAnEndpoint(prevInter)) {
            const newEventsFromSplit = this._splitSafely(prevSeg, prevInter);
            for (let i2 = 0, iMax = newEventsFromSplit.length; i2 < iMax; i2++) {
              newEvents.push(newEventsFromSplit[i2]);
            }
          }
        }
      }
      let nextMySplitter = null;
      if (nextSeg) {
        const nextInter = nextSeg.getIntersection(segment);
        if (nextInter !== null) {
          if (!segment.isAnEndpoint(nextInter)) nextMySplitter = nextInter;
          if (!nextSeg.isAnEndpoint(nextInter)) {
            const newEventsFromSplit = this._splitSafely(nextSeg, nextInter);
            for (let i2 = 0, iMax = newEventsFromSplit.length; i2 < iMax; i2++) {
              newEvents.push(newEventsFromSplit[i2]);
            }
          }
        }
      }
      if (prevMySplitter !== null || nextMySplitter !== null) {
        let mySplitter = null;
        if (prevMySplitter === null) mySplitter = nextMySplitter;
        else if (nextMySplitter === null) mySplitter = prevMySplitter;
        else {
          const cmpSplitters = SweepEvent.comparePoints(prevMySplitter, nextMySplitter);
          mySplitter = cmpSplitters <= 0 ? prevMySplitter : nextMySplitter;
        }
        this.queue.remove(segment.rightSE);
        newEvents.push(segment.rightSE);
        const newEventsFromSplit = segment.split(mySplitter);
        for (let i2 = 0, iMax = newEventsFromSplit.length; i2 < iMax; i2++) {
          newEvents.push(newEventsFromSplit[i2]);
        }
      }
      if (newEvents.length > 0) {
        this.tree.remove(segment);
        newEvents.push(event);
      } else {
        this.segments.push(segment);
        segment.prev = prevSeg;
      }
    } else {
      if (prevSeg && nextSeg) {
        const inter = prevSeg.getIntersection(nextSeg);
        if (inter !== null) {
          if (!prevSeg.isAnEndpoint(inter)) {
            const newEventsFromSplit = this._splitSafely(prevSeg, inter);
            for (let i2 = 0, iMax = newEventsFromSplit.length; i2 < iMax; i2++) {
              newEvents.push(newEventsFromSplit[i2]);
            }
          }
          if (!nextSeg.isAnEndpoint(inter)) {
            const newEventsFromSplit = this._splitSafely(nextSeg, inter);
            for (let i2 = 0, iMax = newEventsFromSplit.length; i2 < iMax; i2++) {
              newEvents.push(newEventsFromSplit[i2]);
            }
          }
        }
      }
      this.tree.remove(segment);
    }
    return newEvents;
  }
  /* Safely split a segment that is currently in the datastructures
   * IE - a segment other than the one that is currently being processed. */
  _splitSafely(seg, pt) {
    this.tree.remove(seg);
    const rightSE = seg.rightSE;
    this.queue.remove(rightSE);
    const newEvents = seg.split(pt);
    newEvents.push(rightSE);
    if (seg.consumedBy === void 0) this.tree.add(seg);
    return newEvents;
  }
};
var POLYGON_CLIPPING_MAX_QUEUE_SIZE = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_QUEUE_SIZE || 1e6;
var POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS = typeof process !== "undefined" && process.env.POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS || 1e6;
var Operation = class {
  run(type, geom, moreGeoms) {
    operation.type = type;
    rounder.reset();
    const multipolys = [new MultiPolyIn(geom, true)];
    for (let i2 = 0, iMax = moreGeoms.length; i2 < iMax; i2++) {
      multipolys.push(new MultiPolyIn(moreGeoms[i2], false));
    }
    operation.numMultiPolys = multipolys.length;
    if (operation.type === "difference") {
      const subject = multipolys[0];
      let i2 = 1;
      while (i2 < multipolys.length) {
        if (getBboxOverlap(multipolys[i2].bbox, subject.bbox) !== null) i2++;
        else multipolys.splice(i2, 1);
      }
    }
    if (operation.type === "intersection") {
      for (let i2 = 0, iMax = multipolys.length; i2 < iMax; i2++) {
        const mpA = multipolys[i2];
        for (let j = i2 + 1, jMax = multipolys.length; j < jMax; j++) {
          if (getBboxOverlap(mpA.bbox, multipolys[j].bbox) === null) return [];
        }
      }
    }
    const queue = new s(SweepEvent.compare);
    for (let i2 = 0, iMax = multipolys.length; i2 < iMax; i2++) {
      const sweepEvents = multipolys[i2].getSweepEvents();
      for (let j = 0, jMax = sweepEvents.length; j < jMax; j++) {
        queue.insert(sweepEvents[j]);
        if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
          throw new Error("Infinite loop when putting segment endpoints in a priority queue (queue size too big).");
        }
      }
    }
    const sweepLine = new SweepLine(queue);
    let prevQueueSize = queue.size;
    let node = queue.pop();
    while (node) {
      const evt = node.key;
      if (queue.size === prevQueueSize) {
        const seg = evt.segment;
        throw new Error(`Unable to pop() ${evt.isLeft ? "left" : "right"} SweepEvent [${evt.point.x}, ${evt.point.y}] from segment #${seg.id} [${seg.leftSE.point.x}, ${seg.leftSE.point.y}] -> [${seg.rightSE.point.x}, ${seg.rightSE.point.y}] from queue.`);
      }
      if (queue.size > POLYGON_CLIPPING_MAX_QUEUE_SIZE) {
        throw new Error("Infinite loop when passing sweep line over endpoints (queue size too big).");
      }
      if (sweepLine.segments.length > POLYGON_CLIPPING_MAX_SWEEPLINE_SEGMENTS) {
        throw new Error("Infinite loop when passing sweep line over endpoints (too many sweep line segments).");
      }
      const newEvents = sweepLine.process(evt);
      for (let i2 = 0, iMax = newEvents.length; i2 < iMax; i2++) {
        const evt2 = newEvents[i2];
        if (evt2.consumedBy === void 0) queue.insert(evt2);
      }
      prevQueueSize = queue.size;
      node = queue.pop();
    }
    rounder.reset();
    const ringsOut = RingOut.factory(sweepLine.segments);
    const result = new MultiPolyOut(ringsOut);
    return result.getGeom();
  }
};
var operation = new Operation();

// presupuestador-premarco/fuente/src/geometria.js
var NORMAL = { L: [-1, 0], R: [1, 0], T: [0, 1], B: [0, -1] };
var areaFirmada = (r3) => {
  let s2 = 0;
  for (let i2 = 0; i2 < r3.length; i2++) {
    const a2 = r3[i2], b = r3[(i2 + 1) % r3.length];
    s2 += a2[0] * b[1] - b[0] * a2[1];
  }
  return s2 / 2;
};
var area = (r3) => Math.abs(areaFirmada(r3));
function dentro(p2, r3) {
  let c2 = false;
  for (let i2 = 0, j = r3.length - 1; i2 < r3.length; j = i2++) {
    const a2 = r3[i2], b = r3[j];
    if (a2[1] > p2[1] !== b[1] > p2[1] && p2[0] < (b[0] - a2[0]) * (p2[1] - a2[1]) / (b[1] - a2[1]) + a2[0]) c2 = !c2;
  }
  return c2;
}
function caja(rings) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const r3 of rings) for (const p2 of r3) {
    x0 = Math.min(x0, p2[0]);
    y0 = Math.min(y0, p2[1]);
    x1 = Math.max(x1, p2[0]);
    y1 = Math.max(y1, p2[1]);
  }
  return { x0, y0, x1, y1 };
}
var r4 = (x) => Math.round(x * 1e4) / 1e4;
var cacheOrientado = /* @__PURE__ */ new Map();
function perfilOrientado(perfil, { ladoInt = "L", ladoCarp = "B", unidades = "auto" } = {}) {
  const k = `${perfil.id}|${ladoInt}|${ladoCarp}|${unidades}`;
  if (cacheOrientado.has(k)) return cacheOrientado.get(k);
  const avisos = [];
  const esc = unidades === "auto" ? UNIDADES[perfil.insunits] || 1 : Number(unidades) || 1;
  if (unidades === "auto" && perfil.origen === "dxf" && !UNIDADES[perfil.insunits]) avisos.push("El DXF no declara unidades: se toma mil\xEDmetros.");
  const rings = perfil.loops.map((l2) => anillo(l2).map((p2) => [p2[0] * esc, p2[1] * esc])).filter((r3) => r3.length > 2 && area(r3) > 1e-6).sort((a2, b2) => area(b2) - area(a2));
  if (!rings.length) throw new Error("el perfil no tiene contornos cerrados con \xE1rea");
  const ext0 = rings[0];
  const huecos0 = rings.slice(1).filter((r3) => dentro(centro(r3), ext0) && dentro(r3[0], ext0));
  const fuera = rings.length - 1 - huecos0.length;
  if (fuera > 0) avisos.push(`Se ignoran ${fuera} contorno(s) fuera del perfil principal (cotas, textos o piezas sueltas).`);
  let ni = NORMAL[ladoInt] || NORMAL.L, nc = NORMAL[ladoCarp] || NORMAL.B;
  if (ni[0] * nc[0] + ni[1] * nc[1] !== 0) {
    avisos.push("La cara interior y la de la carpinter\xEDa deben ser perpendiculares: se toma la carpinter\xEDa abajo (o a la izquierda).");
    nc = ni[0] !== 0 ? NORMAL.B : NORMAL.L;
  }
  const ud = [-ni[0], -ni[1]], vd = [-nc[0], -nc[1]];
  const tr = (r3) => r3.map((p2) => [p2[0] * ud[0] + p2[1] * ud[1], p2[0] * vd[0] + p2[1] * vd[1]]);
  let ext = tr(ext0), huecos = huecos0.map(tr);
  const b = caja([ext]), mv = (r3) => r3.map((p2) => [r4(p2[0] - b.x0), r4(p2[1] - b.y0)]);
  ext = mv(ext);
  huecos = huecos.map(mv);
  if (areaFirmada(ext) < 0) ext.reverse();
  huecos.forEach((h) => {
    if (areaFirmada(h) > 0) h.reverse();
  });
  const D2 = r4(b.x1 - b.x0), H = r4(b.y1 - b.y0);
  if (D2 > 200 || H > 200) avisos.push(`El perfil mide ${D2.toFixed(1)} \xD7 ${H.toFixed(1)} mm: revisa las unidades del DXF.`);
  if (D2 < 5 || H < 5) avisos.push(`El perfil mide ${D2.toFixed(1)} \xD7 ${H.toFixed(1)} mm: revisa las unidades del DXF (\xBFest\xE1 en metros o pulgadas?).`);
  const res = { exterior: ext, huecos, D: D2, H, avisos, areaAcero: area(ext) - huecos.reduce((s2, h) => s2 + area(h), 0) };
  cacheOrientado.set(k, res);
  while (cacheOrientado.size > 20) cacheOrientado.delete(cacheOrientado.keys().next().value);
  return res;
}
function centro(r3) {
  let x = 0, y = 0;
  for (const p2 of r3) {
    x += p2[0];
    y += p2[1];
  }
  return [x / r3.length, y / r3.length];
}

// presupuestador-cajon/fuente/src/geometria.js
var H0 = 230;
var alturaCatalogo = (P) => Number.isFinite(P) ? P : H0;
var OPCIONES = {
  P: [210, 250, 270],
  // PROFUNDIDAD_SISTEMA (_210, _240 -> 250, _270)
  L: [25, 35, 45],
  // List_5Ycac (_50, _60, _80): pared interior mínima
  testero: [15, 9]
  // List_7YPF: Por_defecto 15 mm / OSB3_9mm
};
var NO_VALIDAS = [{ P: 210, L: 35 }, { P: 210, L: 45 }];
var PREMARCO = { holgura: 0.5, ligamento: 6 };
var premarcosExtra = () => null;
function registrarPremarcos(fn) {
  premarcosExtra = fn;
}
function premarcoDe(id) {
  if (!id) return null;
  const p2 = perfilCatalogo(id) || premarcosExtra(id);
  if (!p2) return null;
  const po = perfilOrientado(p2, p2.orientacion || {});
  return { id, nombre: p2.nombre, po, xP: po.D + PREMARCO.holgura, yP: po.H + PREMARCO.holgura };
}
var f1 = (v2) => (Math.round(v2 * 10) / 10).toString().replace(".", ",");
function validarPremarco({ premarco, L, lamina = 0 }) {
  if (!premarco) return [];
  let pm;
  try {
    pm = premarcoDe(premarco);
  } catch (err) {
    return ["Premarco no v\xE1lido: " + err.message];
  }
  if (!pm) return ["El premarco de esta l\xEDnea no est\xE1 en este navegador: s\xFAbelo en el presupuestador de fundas de premarco o elige otro."];
  const eL = Number(lamina) || 0, libre = L + 9 - eL - pm.xP;
  if (!(libre >= PREMARCO.ligamento))
    return [`Premarco ${pm.nombre} (${f1(pm.po.D)} mm de fondo): no cabe bajo la pared interior. Hacen falta \u2265 ${PREMARCO.ligamento} mm de EPS entre el alojamiento y la c\xE1mara del rollo; usa una pared interior \u2265 ${Math.ceil(pm.xP + PREMARCO.ligamento + eL - 9)} mm${eL ? " o una l\xE1mina m\xE1s fina" : ""}.`];
  return [];
}
var D2R = Math.PI / 180;
var ANG = { lado: 25, e: 0.5, pliegue: 5 };
var RAN = { y1: 11.9226, y2: 10.7679, prof: 10, rLabio: 3, rFondo: 1, holgura: 0.5 };
var Trazo = class {
  constructor(x, y) {
    this.segs = [];
    this.x = x;
    this.y = y;
    this.x0 = x;
    this.y0 = y;
  }
  L(x, y) {
    if (Math.hypot(x - this.x, y - this.y) > 1e-9) this.segs.push({ t: "L", x0: this.x, y0: this.y, x1: x, y1: y });
    this.x = x;
    this.y = y;
    return this;
  }
  // Arco desde el punto actual (que debe estar sobre la circunferencia) hasta el ángulo a1.
  A(cx, cy, r3, a1, ccw) {
    const a0 = Math.atan2(this.y - cy, this.x - cx);
    if (Math.abs(Math.hypot(this.x - cx, this.y - cy) - r3) > 1e-6) throw new Error("Arco: el punto inicial no est\xE1 sobre la circunferencia");
    this.segs.push({ t: "A", cx, cy, r: r3, a0, a1, ccw });
    this.x = cx + r3 * Math.cos(a1);
    this.y = cy + r3 * Math.sin(a1);
    return this;
  }
  S(segs) {
    for (const s2 of segs) {
      const p2 = inicio(s2);
      if (Math.hypot(p2[0] - this.x, p2[1] - this.y) > 1e-6) this.L(p2[0], p2[1]);
      this.segs.push(s2);
      const q = fin5(s2);
      this.x = q[0];
      this.y = q[1];
    }
    return this;
  }
  cerrar() {
    this.L(this.x0, this.y0);
    return this.segs;
  }
};
function inicio(s2) {
  return s2.t === "L" ? [s2.x0, s2.y0] : [s2.cx + s2.r * Math.cos(s2.a0), s2.cy + s2.r * Math.sin(s2.a0)];
}
function fin5(s2) {
  return s2.t === "L" ? [s2.x1, s2.y1] : [s2.cx + s2.r * Math.cos(s2.a1), s2.cy + s2.r * Math.sin(s2.a1)];
}
function barrido(s2) {
  const tau = 2 * Math.PI;
  if (s2.ccw) {
    let d3 = (s2.a1 - s2.a0) % tau;
    if (d3 <= 1e-12) d3 += tau;
    return d3;
  }
  let d2 = (s2.a0 - s2.a1) % tau;
  if (d2 <= 1e-12) d2 += tau;
  return -d2;
}
function espejo(segs, m, invertir) {
  const mir = (s2) => s2.t === "L" ? { t: "L", x0: 2 * m - s2.x0, y0: s2.y0, x1: 2 * m - s2.x1, y1: s2.y1 } : { t: "A", cx: 2 * m - s2.cx, cy: s2.cy, r: s2.r, a0: Math.PI - s2.a0, a1: Math.PI - s2.a1, ccw: !s2.ccw };
  const rev = (s2) => s2.t === "L" ? { t: "L", x0: s2.x1, y0: s2.y1, x1: s2.x0, y1: s2.y0 } : { ...s2, a0: s2.a1, a1: s2.a0, ccw: !s2.ccw };
  const out = segs.map(mir);
  return invertir ? out.reverse().map(rev) : out;
}
function rect(x0, y0, x1, y1) {
  return new Trazo(x0, y0).L(x1, y0).L(x1, y1).L(x0, y1).cerrar();
}
var FORMATOS = {
  estandar: { nombre: "Est\xE1ndar", ext: 15, sup: 22, tapa: 40 },
  grande: { nombre: "Gran formato", ext: 27, sup: 33, tapa: 60 }
};
var formatoDe = (grande) => grande ? FORMATOS.grande : FORMATOS.estandar;
function combinacionValida(P, L) {
  return !NO_VALIDAS.some((c2) => c2.P === P && c2.L === L);
}
function esCatalogo({ P, L, H = alturaCatalogo(P) }) {
  return OPCIONES.P.includes(P) && OPCIONES.L.includes(L) && H === alturaCatalogo(P) && combinacionValida(P, L);
}
var LIMITES_PERSONALIZADA = { P: [180, 280], L: [20, 100], H: [200, 280] };
var LIMITES_GRANDE = { P: [280, 380], L: [20, 100], H: [280, 380] };
var alturaMedida = (P, L, grande = false) => {
  const [a2, b] = (grande ? LIMITES_GRANDE : LIMITES_PERSONALIZADA).H, F = formatoDe(grande), libre = Number.isFinite(L) ? P - L - F.ext + F.sup + APOYO.e : 0;
  return Number.isFinite(P) ? Math.min(b, Math.max(a2, P, libre)) : NaN;
};
var EPS_MIN_PIE_LAMINA = 2;
function validarGeometria({ P, L, H = alturaCatalogo(P), lamina = 0, grande = false }) {
  const e2 = [], LIM = grande ? LIMITES_GRANDE : LIMITES_PERSONALIZADA, F = formatoDe(grande);
  for (const [k, v2, n2] of [["P", P, "Profundidad"], ["L", L, "Pared interior"], ["H", H, "Altura"]])
    if (!Number.isFinite(v2) || v2 < LIM[k][0] || v2 > LIM[k][1]) e2.push(`${n2}: entre ${LIM[k][0]} y ${LIM[k][1]} mm`);
  if (e2.length) return e2;
  const r3 = (P - L - F.ext) / 2, a2 = L + 9, cx = L + r3, cy = H - F.sup - r3;
  if (r3 < 50) e2.push(`C\xE1mara del rollo demasiado peque\xF1a: \xD8 ${2 * r3} mm (m\xEDnimo 100 mm). Aumenta la profundidad o reduce la pared interior.`);
  else {
    const d2 = Math.hypot(a2 - cx, 20 - cy);
    if (d2 <= r3 + 1) e2.push("La c\xE1mara del rollo invade el arranque de las paredes: aumenta la altura o reduce el \xD8 de la c\xE1mara.");
    else {
      const th = Math.atan2(20 - cy, a2 - cx) - Math.acos(r3 / d2);
      if (cy + r3 * Math.sin(th) <= 21) e2.push("Geometr\xEDa no v\xE1lida: la cara de la pared no sube hacia la c\xE1mara. Aumenta la altura.");
    }
  }
  const eL = Number(lamina) || 0;
  if (eL > 0 && a2 - eL - 24 < EPS_MIN_PIE_LAMINA)
    e2.push(`L\xE1mina ac\xFAstica de ${eL} mm: con pared interior de ${L} mm no queda EPS junto al perfil T. Usa una pared interior \u2265 ${15 + eL + EPS_MIN_PIE_LAMINA} mm o una l\xE1mina m\xE1s fina.`);
  return e2;
}
var LAMINA_ESPESORES = [3, 4, 5];
var LAMINA_SOLAPE = 4;
var RECRECIDO = { claves: ["recSup", "recInt", "recExt"], min: 10, max: 200 };
var espesorRec = (v2) => Number.isFinite(Number(v2)) && Number(v2) > 0 ? Number(v2) : 0;
function seccion({ P, L, H = alturaCatalogo(P), lamina: espLamina = 0, recSup = 0, recInt = 0, recExt = 0, premarco = "", grande = false }) {
  grande = !!grande;
  const F = formatoDe(grande);
  const err = [...validarGeometria({ P, L, H, lamina: espLamina, grande }), ...validarPremarco({ premarco, L, lamina: espLamina })];
  const e2 = LAMINA_ESPESORES.includes(Number(espLamina)) ? Number(espLamina) : 0;
  if (err.length) throw new Error(err.join(" \xB7 "));
  const a2 = L + 9, b = P - F.ext - 9;
  const r3 = (P - L - F.ext) / 2, cx = L + r3, cy = H - F.sup - r3;
  const Hg = H - F.tapa / 2;
  const yTapa = H - F.tapa;
  const pm = premarco ? premarcoDe(premarco) : null, xP = pm ? pm.xP : 0, yP = pm ? pm.yP : 0;
  const qx = a2, qy = 20, dx = qx - cx, dy = qy - cy, d2 = Math.hypot(dx, dy);
  const thT = Math.atan2(dy, dx) - Math.acos(r3 / d2);
  const thS = Math.acos((a2 - cx) / r3);
  const cara = new Trazo(a2, 20);
  cara.L(cx + r3 * Math.cos(thT), cy + r3 * Math.sin(thT));
  cara.A(cx, cy, r3, thS, false);
  cara.L(a2, Hg - RAN.y1);
  const nRanura = cara.segs.length;
  cara.A(a2 - RAN.rLabio, Hg - RAN.y1, RAN.rLabio, 120 * D2R, true);
  cara.L(a2 - 9 + RAN.rFondo * Math.cos(-60 * D2R), Hg - RAN.y2 + RAN.rFondo * Math.sin(-60 * D2R));
  cara.A(a2 - 9, Hg - RAN.y2, RAN.rFondo, -180 * D2R, false);
  cara.L(a2 - RAN.prof, Hg + RAN.y2);
  cara.A(a2 - 9, Hg + RAN.y2, RAN.rFondo, 60 * D2R, false);
  cara.L(a2 - RAN.rLabio + RAN.rLabio * Math.cos(240 * D2R), Hg + RAN.y1 + RAN.rLabio * Math.sin(240 * D2R));
  cara.A(a2 - RAN.rLabio, Hg + RAN.y1, RAN.rLabio, 0, true);
  const caraInt = cara.segs;
  const ranura = caraInt.slice(nRanura);
  const h = RAN.holgura, rl = RAN.rLabio + h, rf = RAN.rFondo - h;
  const len = new Trazo(a2 + h, Hg + RAN.y1);
  len.A(a2 - RAN.rLabio, Hg + RAN.y1, rl, 240 * D2R, false);
  len.L(a2 - 9 + rf * Math.cos(60 * D2R), Hg + RAN.y2 + rf * Math.sin(60 * D2R));
  len.A(a2 - 9, Hg + RAN.y2, rf, 180 * D2R, true);
  len.L(a2 - 9 - rf, Hg - RAN.y2);
  len.A(a2 - 9, Hg - RAN.y2, rf, 300 * D2R, true);
  len.L(a2 - RAN.rLabio + rl * Math.cos(120 * D2R), Hg - RAN.y1 + rl * Math.sin(120 * D2R));
  len.A(a2 - RAN.rLabio, Hg - RAN.y1, rl, 0, false);
  const lengIzq = len.segs;
  const clip = (s2) => {
    const pts = [[0, 0], [24, 0], [24, 1], [13.3, 1], [13.3, 28.1], [15.65, 28.1], [15.65, 39.5], [8.35, 39.5], [8.35, 28.1], [10.7, 28.1], [10.7, 1], [0, 1]].map(([x, y]) => [s2(x), y]);
    const t2 = new Trazo(...pts[0]);
    pts.slice(1).forEach((p2) => t2.L(...p2));
    return t2.cerrar();
  };
  const ranuraClip = (s2) => [[10.7, 1], [10.7, 28.1], [8.35, 28.1], [8.35, 39.5], [15.65, 39.5], [15.65, 28.1], [13.3, 28.1], [13.3, 1]].map(([x, y]) => [s2(x), y]);
  let lamina = null, caraEPS = null, desarrollo = 0;
  const yLam = yTapa + LAMINA_SOLAPE;
  if (e2 > 0) {
    const ux = Math.cos(thT - Math.PI / 2), uy = Math.sin(thT - Math.PI / 2);
    const Tq = [cx + (r3 + e2) * Math.cos(thT), cy + (r3 + e2) * Math.sin(thT)];
    const k = (a2 - e2 - Tq[0]) / ux, Qe = [a2 - e2, Tq[1] + k * uy];
    const thSe = Math.acos((a2 - e2 - cx) / (r3 + e2));
    const ySe = cy + (r3 + e2) * Math.sin(thSe), yS = cy + r3 * Math.sin(thS);
    if (!(Qe[1] > 0 && Qe[1] < Tq[1] && ySe < yTapa && yS < yTapa && yLam < Hg - RAN.y1 - 1)) throw new Error("L\xE1mina ac\xFAstica: geometr\xEDa no v\xE1lida para esta secci\xF3n");
    lamina = new Trazo(a2 - e2, 0).L(a2, 0).L(a2, 20).L(cx + r3 * Math.cos(thT), cy + r3 * Math.sin(thT)).A(cx, cy, r3, thS, false).L(a2, yLam).L(a2 - e2, yLam).L(a2 - e2, ySe).A(cx, cy, r3 + e2, thT, true).L(...Qe).cerrar();
    desarrollo = 20 + Math.hypot(cx + r3 * Math.cos(thT) - a2, cy + r3 * Math.sin(thT) - 20) + r3 * Math.abs(barrido({ t: "A", a0: thT, a1: thS, ccw: false })) + (yLam - yS);
    caraEPS = new Trazo(a2 - e2, 0).L(...Qe).L(...Tq).A(cx, cy, r3 + e2, thSe, false).L(a2 - e2, yLam).L(a2, yLam).L(a2, Hg - RAN.y1).segs;
  }
  const pi = new Trazo(0, H - 40.5);
  if (pm) pi.L(0, yP).L(xP, yP).L(xP, 0);
  else {
    pi.L(0, 1);
    ranuraClip((x) => x).forEach((p2) => pi.L(...p2));
    pi.L(24, 1).L(24, 0);
  }
  if (e2 > 0) pi.S(caraEPS).S(ranura);
  else pi.L(a2, 0).L(a2, 20).S(caraInt);
  pi.L(a2, H).L(9.5, H).L(9.5, H - 40.5);
  const paredInt = pi.cerrar();
  const caraExtBajando = espejo(caraInt, cx, true);
  const pe = new Trazo(P, 1).L(P, H - 30).L(P - 1, H - 30).L(P - 1, H - 1).L(b, H - 1).L(b, Hg + RAN.y1).S(caraExtBajando);
  if (b < P - 24 - 1e-9) pe.L(b, 0).L(P - 24, 0).L(P - 24, 1);
  else pe.L(b, 1);
  ranuraClip((x) => P - x).reverse().forEach((p2) => pe.L(...p2));
  const paredExt = pe.cerrar();
  const ex = Math.sqrt(r3 * r3 - (yTapa - cy) ** 2);
  const tp = new Trazo(a2 + h, yTapa).L(cx - ex, yTapa);
  tp.A(cx, cy, r3, Math.atan2(yTapa - cy, ex), false);
  tp.L(b - h, yTapa).L(b - h, Hg - RAN.y1).S(espejo(lengIzq, cx, true)).L(b - h, H - 1).L(b - 6, H - 1).L(b - 6, H).L(a2 + h, H).L(a2 + h, Hg + RAN.y1).S(lengIzq);
  const tapa = tp.cerrar();
  const { lado: la, e: ea2, pliegue: pl } = ANG;
  const angulo = new Trazo(P - la, H).L(P, H).L(P, H - la).L(P - 2 * ea2, H - la).L(P - 2 * ea2, H - la + pl).L(P - ea2, H - la + pl).L(P - ea2, H - ea2).L(P - la + pl, H - ea2).L(P - la + pl, H - 2 * ea2).L(P - la, H - 2 * ea2).cerrar();
  const te = new Trazo(xP, 0).L(a2, 0).L(a2, APOYO.e).L(b, APOYO.e).L(b, 20).S(espejo(caraInt, cx, false)).L(b, H).L(9.5, H).L(9.5, H - 40.5).L(0, H - 40.5);
  if (pm) te.L(0, yP).L(xP, yP);
  const testero = te.cerrar();
  const piezas = [
    { id: "paredInt", nombre: "Pared interior", material: "EPS", capa: "EPS_PARED_INTERIOR", contorno: paredInt },
    { id: "paredExt", nombre: "Pared exterior", material: "EPS", capa: "EPS_PARED_EXTERIOR", contorno: paredExt },
    { id: "tapa", nombre: "Tapa superior", material: "EPS", capa: "EPS_TAPA", contorno: tapa },
    { id: "inserto", nombre: "Inserto superior OSB 9 \xD7 40", material: "OSB", capa: "OSB_INSERTO", contorno: rect(0, H - 40, 9, H) },
    ...pm ? [] : [{ id: "perfilTInt", nombre: "Perfil T acero galvanizado 0,5 mm \xB7 lado interior", material: "ACERO", capa: "ACERO_PERFIL_T", contorno: clip((x) => x), islas: [rect(9, 28.75, 15, 38.85)], alojamiento: true }],
    { id: "perfilTExt", nombre: "Perfil T acero galvanizado 0,5 mm \xB7 lado exterior", material: "ACERO", capa: "ACERO_PERFIL_T", contorno: clip((x) => P - x), islas: [rect(P - 15, 28.75, P - 9, 38.85)], alojamiento: true },
    ...lamina ? [{ id: "laminaAcustica", nombre: `L\xE1mina ac\xFAstica de alta densidad ${e2} mm`, material: "ACUSTICA", capa: "LAMINA_ACUSTICA", contorno: lamina, espesor: e2 }] : [],
    { id: "angulo", nombre: `\xC1ngulo de refuerzo ${ANG.lado} \xD7 ${ANG.lado} acero galvanizado ${ANG.e} mm`, material: "ACERO", capa: "ACERO_ANGULO", contorno: angulo }
  ];
  const anilloTrazo = (r5) => {
    const t2 = new Trazo(...r5[0]);
    r5.slice(1).forEach((q) => t2.L(...q));
    return t2.cerrar();
  };
  if (pm) piezas.push({
    id: "premarco",
    nombre: `Premarco ${pm.nombre} (de obra, no se suministra)`,
    material: "ACERO",
    capa: "PREMARCO",
    deObra: true,
    sinBorde: true,
    islasAire: true,
    contorno: anilloTrazo(pm.po.exterior),
    islas: pm.po.huecos.map(anilloTrazo)
  });
  const thSup = Math.atan2(yTapa - cy, ex);
  const cam = new Trazo(a2, 0).L(b, 0).L(b, 20).L(2 * cx - (cx + r3 * Math.cos(thT)), cy + r3 * Math.sin(thT)).A(cx, cy, r3, Math.PI - thS, true).L(b, yTapa).L(cx + ex, yTapa).A(cx, cy, r3, Math.PI - thSup, true).L(a2, yTapa).L(a2, cy + r3 * Math.sin(thS)).A(cx, cy, r3, thT, true).L(a2, 20);
  const camara = cam.cerrar();
  const gapLeng = (top) => new Trazo(a2, yTapa).L(a2, Hg - RAN.y1).S(ranura).L(a2, top).L(a2 + h, top).L(a2 + h, Hg + RAN.y1).S(lengIzq).L(a2 + h, yTapa).cerrar();
  const holguras = [
    gapLeng(H),
    espejo(gapLeng(H - 1), cx, true),
    // resto del rebaje de 30 × 30 × 1 mm que no ocupa el ángulo
    rect(b - 6, H - 1, P - la, H),
    new Trazo(P - la + pl, H - ea2).L(P - ea2, H - ea2).L(P - ea2, H - la + pl).L(P - 2 * ea2, H - la + pl).L(P - 2 * ea2, H - 2 * ea2).L(P - la + pl, H - 2 * ea2).cerrar(),
    rect(P - 1, H - 30, P, H - la),
    rect(9, H - 40.5, 9.5, H),
    rect(0, H - 40.5, 9, H - 40),
    // alrededor del inserto OSB
    ...pm ? [rect(0, 0, xP, yP)] : []
    // alojamiento del premarco (el acero va encima: gana el polígono menor)
  ];
  const rec = { sup: espesorRec(recSup), int: espesorRec(recInt), ext: espesorRec(recExt) };
  const Ht = H + rec.sup;
  if (rec.sup || rec.int || rec.ext) {
    const vert = [];
    for (const c2 of [...piezas.filter((p2) => !p2.sinBorde).flatMap((p2) => [p2.contorno, ...p2.islas || []]), camara, ...holguras]) for (const sg of c2) vert.push(inicio(sg), fin5(sg));
    const en = (eje, v2, desde, hasta) => [...new Set(vert.filter((q) => Math.abs(q[eje] - v2) < 1e-9).map((q) => q[1 - eje]).filter((u5) => u5 > desde + 1e-9 && u5 < hasta - 1e-9))].sort((m, n2) => m - n2);
    const extra = [];
    if (rec.sup) {
      const t2 = new Trazo(0, H);
      en(1, H, 0, P).forEach((x) => t2.L(x, H));
      extra.push({
        id: "recSup",
        nombre: `Recrecido superior \xB7 taco EPS grafitado ${rec.sup} mm`,
        material: "NEOPOR",
        capa: "EPS_RECRECIDO",
        recrecido: "sup",
        espesor: rec.sup,
        contorno: t2.L(P, H).L(P, Ht).L(0, Ht).cerrar()
      });
    }
    const lado = (x) => {
      const ys = en(0, x, 0, Ht);
      if (rec.sup && !ys.includes(H)) ys.push(H);
      return ys.sort((m, n2) => m - n2);
    };
    if (rec.int) {
      const t2 = new Trazo(-rec.int, 0).L(0, 0);
      lado(0).forEach((y) => t2.L(0, y));
      extra.push({
        id: "recInt",
        nombre: `Recrecido interior \xB7 taco EPS grafitado ${rec.int} mm`,
        material: "NEOPOR",
        capa: "EPS_RECRECIDO",
        recrecido: "int",
        espesor: rec.int,
        contorno: t2.L(0, Ht).L(-rec.int, Ht).cerrar()
      });
    }
    if (rec.ext) {
      const t2 = new Trazo(P, 0).L(P + rec.ext, 0).L(P + rec.ext, Ht).L(P, Ht);
      lado(P).reverse().forEach((y) => t2.L(P, y));
      extra.push({
        id: "recExt",
        nombre: `Recrecido exterior \xB7 taco EPS grafitado ${rec.ext} mm`,
        material: "NEOPOR",
        capa: "EPS_RECRECIDO",
        recrecido: "ext",
        espesor: rec.ext,
        contorno: t2.cerrar()
      });
    }
    piezas.push(...extra);
  }
  const envolvente = { x0: rec.int ? -rec.int : 0, x1: P + rec.ext, y0: 0, y1: Ht, ancho: P + rec.int + rec.ext, alto: Ht };
  return {
    P,
    L,
    H,
    a: a2,
    b,
    rollo: { cx, cy, r: r3, D: 2 * r3 },
    piezas,
    testero,
    abertura: { x0: a2, x1: b },
    aire: { camara, holguras },
    lamina: { espesor: e2, desarrollo, yMax: e2 ? yLam : 0 },
    rec,
    envolvente,
    grande,
    formato: F,
    ext: F.ext,
    yTapa,
    catalogo: !grande && esCatalogo({ P, L, H }),
    premarco: pm ? { id: pm.id, nombre: pm.nombre, D: pm.po.D, H: pm.po.H, xP, yP } : null
  };
}
function teselar(segs, tol = 0.5) {
  const out = [];
  for (const s2 of segs) {
    if (s2.t === "L") {
      out.push([s2.x0, s2.y0]);
      continue;
    }
    const sw = barrido(s2), n2 = Math.max(2, Math.ceil(Math.abs(sw) * s2.r / tol));
    for (let i2 = 0; i2 < n2; i2++) {
      const t2 = s2.a0 + sw * i2 / n2;
      out.push([s2.cx + s2.r * Math.cos(t2), s2.cy + s2.r * Math.sin(t2)]);
    }
  }
  return out;
}
function area2(pts) {
  let A = 0;
  for (let i2 = 0; i2 < pts.length; i2++) {
    const [x1, y1] = pts[i2], [x2, y2] = pts[(i2 + 1) % pts.length];
    A += x1 * y2 - x2 * y1;
  }
  return A / 2;
}
function areaPieza(p2, tol = 0.2) {
  return Math.abs(area2(teselar(p2.contorno, tol)));
}

// presupuestador-cajon/fuente/src/precio.js
function material(tar, id) {
  return (tar.materiales || []).find((m) => m.id === id) || (tar.materiales || [])[0];
}
function materialRecrecido(tar) {
  return material(tar, (tar.recrecido || {}).material || "eps_g");
}
function medir(sec, cfg) {
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  const t2 = cfg.testero;
  const A = {};
  for (const p2 of sec.piezas) A[p2.id] = areaPieza(p2);
  const recs = sec.piezas.filter((p2) => p2.recrecido);
  const Atest = Math.abs(area2(teselar(sec.testero, 0.2)));
  const lInt = lt - 2 * t2;
  const m3 = (mm3) => mm3 / 1e9;
  return {
    longitud: lt,
    volEPS: m3(A.paredExt * lt + (A.paredInt + A.tapa) * lInt),
    mlInserto: lt / 1e3,
    nPerfiles: sec.piezas.some((p2) => p2.id === "perfilTInt") ? 2 : 1,
    // con premarco no lleva el T interior
    mlPerfiles: (lt + (sec.piezas.some((p2) => p2.id === "perfilTInt") ? lInt : 0)) / 1e3,
    mlAngulo: (lt + 2 * sec.H) / 1e3,
    // arista superior exterior + 2 aristas verticales
    m2Testeros: 2 * Atest / 1e6,
    m2Apoyos: m2Apoyos(sec, cfg),
    // apoyos laterales OSB 15 mm, a rectángulo completo
    volRecrecido: m3(recs.reduce((v2, p2) => v2 + A[p2.id], 0) * lt),
    mlRecrecido: recs.length * lt / 1e3,
    // corte y pegado: cada taco en toda la longitud
    m2Lamina: sec.lamina && sec.lamina.espesor ? sec.lamina.desarrollo * lInt / 1e6 : 0,
    // cara de la pared interior entre testeros
    areaSeccion: { ...A, testero: Atest }
  };
}
function presupuesto(sec, cfg, tar) {
  const m = medir(sec, cfg), mat = material(tar, cfg.material);
  const q = Math.max(1, Math.floor(cfg.cantidad || 1));
  const lineas = [];
  const add = (concepto, cant, ud, precio) => lineas.push({ concepto, cant, ud, precio, importe: cant * precio });
  add(`${mat.nombre} (paredes y tapa)`, m.volEPS, "m\xB3", mat.precio_m3 ?? tar.eps_m3);
  add("Inserto OSB 9 \xD7 40 mm", m.mlInserto, "m", tar.osbInserto_ml);
  add(`Perfiles T acero galvanizado 0,5 mm (${m.nPerfiles} ud${m.nPerfiles > 1 ? "s" : ""}.)`, m.mlPerfiles, "m", tar.perfilT_ml ?? tar.pvcPerfil_ml);
  add(`\xC1ngulo de refuerzo ${ANG.lado} \xD7 ${ANG.lado} acero galvanizado`, m.mlAngulo, "m", tar.angulo_ml ?? 0);
  add(`Testeros OSB ${cfg.testero} mm (2 uds.)`, m.m2Testeros, "m\xB2", tar.testero_m2[cfg.testero]);
  add(`Apoyos laterales OSB ${APOYO.e} mm (2 uds.)`, m.m2Apoyos, "m\xB2", tar.testero_m2[15]);
  add("Corte CNC y montaje", m.longitud / 1e3, "m", tar.manoObra_ml);
  add("Preparaci\xF3n de pedido", 1, "ud", tar.fijoUnidad);
  if (m.m2Lamina > 0) {
    const la = tar.laminaAcustica || {}, e2 = sec.lamina.espesor;
    add(`${la.nombre || "L\xE1mina ac\xFAstica de alta densidad"} ${e2} mm`, m.m2Lamina, "m\xB2", (la.precio_m2 || {})[e2] ?? 0);
  }
  if (m.volRecrecido > 0) {
    const mr = materialRecrecido(tar), r3 = sec.rec, partes = [r3.sup && `sup. ${r3.sup}`, r3.int && `int. ${r3.int}`, r3.ext && `ext. ${r3.ext}`].filter(Boolean).join(" \xB7 ");
    add(`Recrecidos ${mr.nombre} (${partes} mm)`, m.volRecrecido, "m\xB3", mr.precio_m3 ?? tar.eps_m3);
    add("Corte y pegado de recrecidos", m.mlRecrecido, "m", tar.recrecido_ml ?? 0);
  }
  const coste = lineas.reduce((s2, l2) => s2 + l2.importe, 0);
  const recargo = !sec.catalogo && tar.recargoPersonalizada > 0 ? tar.recargoPersonalizada : 0;
  const unidad = redondear(coste * tar.coeficienteVenta * (1 + recargo));
  const nc = Math.max(0, Math.min(6, Math.floor(Number(cfg.nCartelas) || 0))), tf = tar.flecha || {}, alta = sec.H + (sec.rec && sec.rec.sup || 0) + 20 > (tf.cartelaAltaDesde ?? 300), pc = alta && typeof tf.cartelaAlta_ud === "number" && typeof tf.cartela_ud === "number" ? tf.cartelaAlta_ud : tf.cartela_ud, conPrecio = typeof pc === "number" && pc >= 0;
  const cartelas = { alta, porCajon: nc, total: nc * q, unidad: conPrecio ? pc : null, importe: conPrecio ? redondear(nc * q * pc) : 0, pendiente: nc > 0 && !conPrecio };
  const base = redondear(unidad * q + cartelas.importe);
  return { medidas: m, lineas, coste, recargo, unidad, cantidad: q, base, cartelas, moneda: tar.moneda };
}
function aplicarPreciosPanel(tar, p2) {
  const n2 = (v2) => typeof v2 === "number" && Number.isFinite(v2) ? v2 : void 0;
  const mats = { eps_g: n2(p2.eps_g_m3), eps: n2(p2.eps_m3) };
  tar.materiales = (tar.materiales || []).map((m) => mats[m.id] !== void 0 ? { ...m, precio_m3: mats[m.id] } : m);
  for (const k of ["osbInserto_ml", "perfilT_ml", "angulo_ml", "manoObra_ml", "fijoUnidad", "recrecido_ml", "coeficienteVenta", "recargoPersonalizada", "envioBarcelonaMinimo"])
    if (n2(p2[k]) !== void 0) tar[k] = p2[k];
  tar.testero_m2 = { ...tar.testero_m2, ...n2(p2.testero15_m2) !== void 0 ? { 15: p2.testero15_m2 } : {}, ...n2(p2.testero9_m2) !== void 0 ? { 9: p2.testero9_m2 } : {} };
  const la = tar.laminaAcustica || (tar.laminaAcustica = { precio_m2: {} });
  const pl = {};
  for (const e2 of [3, 4, 5]) if (n2(p2[`lamina${e2}_m2`]) !== void 0) pl[e2] = p2[`lamina${e2}_m2`];
  la.precio_m2 = { ...la.precio_m2 || {}, ...pl };
  return tar;
}
var ENTREGAS_CAJON = {
  barcelona: "Env\xEDo gratuito a la provincia de Barcelona",
  taller: "Recogida en taller (Caldes d'Estrac)",
  consultar: "Transporte a consultar"
};
var ENTREGAS_PAGO_ONLINE = ["barcelona", "taller"];
var ENVIO_BARCELONA_MINIMO = 2e3;
var minimoEnvioBarcelona = (tar) => tar.envioBarcelonaMinimo ?? ENVIO_BARCELONA_MINIMO;
var esCPBarcelona = (cp) => /^08\d{3}$/.test(String(cp ?? "").trim());
function problemaEntrega(entrega, subtotal, cp, tar) {
  if (!ENTREGAS_CAJON[entrega]) return "Modo de entrega no v\xE1lido.";
  if (entrega !== "barcelona") return "";
  const min = minimoEnvioBarcelona(tar);
  if (subtotal < min) return `El env\xEDo gratuito a la provincia de Barcelona es para pedidos desde ${min.toLocaleString("es-ES")} \u20AC sin IVA.`;
  if (cp !== void 0 && !esCPBarcelona(cp)) return "El env\xEDo gratuito es solo para la provincia de Barcelona (c\xF3digos postales 08xxx).";
  return "";
}
function totalesPedido(bases, tar, entrega) {
  const portes = 0;
  const subtotal = redondear(bases.reduce((s2, b) => s2 + b, 0));
  return { subtotal, portes, ...totalPresupuesto([subtotal, portes], tar) };
}
function totalPresupuesto(bases, tar) {
  const base = redondear(bases.reduce((s2, b) => s2 + b, 0));
  const iva = redondear(base * tar.iva);
  return { base, iva, total: redondear(base + iva) };
}
var redondear = (v2) => Math.round(v2 * 100) / 100;
function validar(cfg, lim) {
  const e2 = [];
  const ent = (v2, n2, a2, b) => {
    if (!Number.isFinite(v2) || v2 < a2 || v2 > b) e2.push(`${n2}: entre ${a2} y ${b} mm`);
  };
  ent(cfg.ancho, "Ancho del hueco", lim.anchoMin, lim.anchoMax);
  ent(cfg.apoyoIzq, "Apoyo izquierdo", lim.apoyoMin, lim.apoyoMax);
  ent(cfg.apoyoDer, "Apoyo derecho", lim.apoyoMin, lim.apoyoMax);
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  if (Number.isFinite(lt) && lt > lim.longitudMax) e2.push(`Longitud total ${lt} mm: supera el m\xE1ximo de fabricaci\xF3n (${lim.longitudMax} mm)`);
  const rMin = lim.recrecidoMin ?? RECRECIDO.min, rMax = lim.recrecidoMax ?? RECRECIDO.max;
  for (const [k, n2] of [["recSup", "Recrecido superior"], ["recInt", "Recrecido interior"], ["recExt", "Recrecido exterior"]]) {
    const v2 = cfg[k] ?? 0;
    if (!(v2 === 0 || Number.isFinite(v2) && v2 >= rMin && v2 <= rMax)) e2.push(`${n2}: 0 (sin recrecido) o entre ${rMin} y ${rMax} mm`);
  }
  if (cfg.personalizada) e2.push(...validarGeometria(cfg));
  else if (!combinacionValida(cfg.P, cfg.L)) e2.push(`Profundidad ${cfg.P} mm con pared interior ${cfg.L} mm: combinaci\xF3n no disponible en cat\xE1logo`);
  e2.push(...validarPremarco(cfg));
  if (!(cfg.cantidad >= 1 && cfg.cantidad <= lim.cantidadMax)) e2.push(`Cantidad: entre 1 y ${lim.cantidadMax}`);
  return e2;
}

// presupuestador-cajon/fuente/src/placa.js
var PLACA_ESPESORES = [12.5, 15];
var PLACA_CAPAS = [1, 2];
var PLACAS_POR_DEFECTO = {
  estandar: { nombre: "Placa de yeso laminado est\xE1ndar (tipo A)", corto: "est\xE1ndar", lambda: 0.25, masa: { 12.5: 8.6, 15: 10.5 } },
  acustica: { nombre: "Placa de yeso ac\xFAstica de alta densidad", corto: "ac\xFAstica alta densidad", lambda: 0.27, masa: { 12.5: 12.8, 15: 15.5 } }
};
var fmt = (v2) => String(v2).replace(".", ",");
function placaDe(cfg, catalogo = {}) {
  if (!cfg || !cfg.pyl) return null;
  const tipos = { ...PLACAS_POR_DEFECTO };
  for (const [k, v2] of Object.entries(catalogo || {})) tipos[k] = { ...tipos[k] || {}, ...v2, masa: { ...(tipos[k] || {}).masa || {}, ...(v2 || {}).masa || {} } };
  const tipo = tipos[cfg.pylTipo] ? cfg.pylTipo : "estandar", t2 = tipos[tipo];
  const espesor = PLACA_ESPESORES.includes(Number(cfg.pylEspesor)) ? Number(cfg.pylEspesor) : 12.5;
  const capas = PLACA_CAPAS.includes(Number(cfg.pylCapas)) ? Number(cfg.pylCapas) : 1;
  const masa1 = (t2.masa || {})[espesor] ?? 0;
  return {
    tipo,
    capas,
    espesor,
    lambda: t2.lambda,
    nombre: t2.nombre,
    masa: capas * masa1,
    masaPlaca: masa1,
    espesorTotal: capas * espesor,
    texto: `${capas === 2 ? "2 \xD7 " : ""}${fmt(espesor)} mm ${t2.corto || t2.nombre}`,
    clave: `${tipo}:${capas}x${espesor}:${t2.lambda}`
  };
}

// presupuestador-cajon/fuente/src/dxf.js
var CAPAS = [
  // nombre, color ACI, tipo de línea
  ["EPS_PARED_INTERIOR", 1, "CONTINUOUS"],
  ["EPS_PARED_EXTERIOR", 5, "CONTINUOUS"],
  ["EPS_TAPA", 3, "CONTINUOUS"],
  ["OSB_INSERTO", 30, "CONTINUOUS"],
  ["ACERO_PERFIL_T", 6, "CONTINUOUS"],
  ["ACERO_ANGULO", 6, "CONTINUOUS"],
  ["PREMARCO", 9, "CONTINUOUS"],
  ["LAMINA_ACUSTICA", 14, "CONTINUOUS"],
  ["EPS_RECRECIDO", 8, "CONTINUOUS"],
  ["CORTE_TESTERO", 30, "CONTINUOUS"],
  ["CORTE_APOYO", 34, "CONTINUOUS"],
  ["PYL_OBRA", 8, "CONTINUOUS"],
  ["EJE_ROLLO", 4, "DASHED"],
  ["COTAS", 2, "CONTINUOUS"],
  ["TEXTO", 7, "CONTINUOUS"]
];
var f2 = (v2) => (Math.abs(v2) < 1e-9 ? 0 : v2).toFixed(4);
var deg = (r3) => {
  let d2 = r3 * 180 / Math.PI % 360;
  if (d2 < 0) d2 += 360;
  return d2;
};
var Escritor = class {
  constructor() {
    this.e = [];
    this.min = [Infinity, Infinity];
    this.max = [-Infinity, -Infinity];
    this.ox = 0;
  }
  ext(x, y) {
    this.min = [Math.min(this.min[0], x), Math.min(this.min[1], y)];
    this.max = [Math.max(this.max[0], x), Math.max(this.max[1], y)];
  }
  linea(capa, x0, y0, x1, y1) {
    x0 += this.ox;
    x1 += this.ox;
    this.ext(x0, y0);
    this.ext(x1, y1);
    this.e.push("0", "LINE", "8", capa, "10", f2(x0), "20", f2(y0), "30", "0.0", "11", f2(x1), "21", f2(y1), "31", "0.0");
  }
  arco(capa, cx, cy, r3, a0, a1) {
    cx += this.ox;
    this.ext(cx - r3, cy - r3);
    this.ext(cx + r3, cy + r3);
    this.e.push("0", "ARC", "8", capa, "10", f2(cx), "20", f2(cy), "30", "0.0", "40", f2(r3), "50", deg(a0).toFixed(6), "51", deg(a1).toFixed(6));
  }
  circulo(capa, cx, cy, r3) {
    cx += this.ox;
    this.ext(cx - r3, cy - r3);
    this.ext(cx + r3, cy + r3);
    this.e.push("0", "CIRCLE", "8", capa, "10", f2(cx), "20", f2(cy), "30", "0.0", "40", f2(r3));
  }
  texto(capa, x, y, alto, txt, centrado = false, rot = 0) {
    x += this.ox;
    this.ext(x, y);
    const g = ["0", "TEXT", "8", capa, "10", f2(x), "20", f2(y), "30", "0.0", "40", f2(alto), "1", txt];
    if (rot) g.push("50", rot.toFixed(3));
    if (centrado) g.push("72", "1", "11", f2(x), "21", f2(y), "31", "0.0");
    this.e.push(...g);
  }
  contorno(capa, segs) {
    for (const s2 of segs) {
      if (s2.t === "L") this.linea(capa, s2.x0, s2.y0, s2.x1, s2.y1);
      else if (barrido(s2) > 0) this.arco(capa, s2.cx, s2.cy, s2.r, s2.a0, s2.a1);
      else this.arco(capa, s2.cx, s2.cy, s2.r, s2.a1, s2.a0);
    }
  }
  // Cota lineal sencilla (líneas + flechas oblicuas + texto). dir: 'h' o 'v'.
  cota(p0, p1, off, txt, dir, alto = 3.5) {
    const C = "COTAS", t2 = 2;
    if (dir === "h") {
      const y = off, [x0, y0] = p0, [x1, y1] = p1;
      this.linea(C, x0, y0, x0, y + Math.sign(y - y0) * 2);
      this.linea(C, x1, y1, x1, y + Math.sign(y - y1) * 2);
      this.linea(C, x0, y, x1, y);
      this.linea(C, x0 - t2 / 2, y - t2 / 2, x0 + t2 / 2, y + t2 / 2);
      this.linea(C, x1 - t2 / 2, y - t2 / 2, x1 + t2 / 2, y + t2 / 2);
      this.texto(C, (x0 + x1) / 2, y + 1.5, alto, txt, true);
    } else {
      const x = off, [x0, y0] = p0, [x1, y1] = p1;
      this.linea(C, x0, y0, x + Math.sign(x - x0) * 2, y0);
      this.linea(C, x1, y1, x + Math.sign(x - x1) * 2, y1);
      this.linea(C, x, y0, x, y1);
      this.linea(C, x - t2 / 2, y0 - t2 / 2, x + t2 / 2, y0 + t2 / 2);
      this.linea(C, x - t2 / 2, y1 - t2 / 2, x + t2 / 2, y1 + t2 / 2);
      this.texto(C, x - 1.5, (y0 + y1) / 2, alto, txt, true, 90);
    }
  }
  documento() {
    const pad = 5, mn = this.min.map((v2) => v2 - pad), mx = this.max.map((v2) => v2 + pad);
    const h = [
      "0",
      "SECTION",
      "2",
      "HEADER",
      "9",
      "$ACADVER",
      "1",
      "AC1009",
      "9",
      "$DWGCODEPAGE",
      "3",
      "ANSI_1252",
      "9",
      "$INSBASE",
      "10",
      "0.0",
      "20",
      "0.0",
      "30",
      "0.0",
      "9",
      "$EXTMIN",
      "10",
      f2(mn[0]),
      "20",
      f2(mn[1]),
      "30",
      "0.0",
      "9",
      "$EXTMAX",
      "10",
      f2(mx[0]),
      "20",
      f2(mx[1]),
      "30",
      "0.0",
      "9",
      "$LIMMIN",
      "10",
      f2(mn[0]),
      "20",
      f2(mn[1]),
      "9",
      "$LIMMAX",
      "10",
      f2(mx[0]),
      "20",
      f2(mx[1]),
      "9",
      "$LTSCALE",
      "40",
      "5.0",
      "0",
      "ENDSEC"
    ];
    const t2 = [
      "0",
      "SECTION",
      "2",
      "TABLES",
      "0",
      "TABLE",
      "2",
      "LTYPE",
      "70",
      "2",
      "0",
      "LTYPE",
      "2",
      "CONTINUOUS",
      "70",
      "0",
      "3",
      "Solid line",
      "72",
      "65",
      "73",
      "0",
      "40",
      "0.0",
      "0",
      "LTYPE",
      "2",
      "DASHED",
      "70",
      "0",
      "3",
      "__ __ __",
      "72",
      "65",
      "73",
      "2",
      "40",
      "0.75",
      "49",
      "0.5",
      "49",
      "-0.25",
      "0",
      "ENDTAB",
      "0",
      "TABLE",
      "2",
      "LAYER",
      "70",
      String(CAPAS.length + 1),
      "0",
      "LAYER",
      "2",
      "0",
      "70",
      "0",
      "62",
      "7",
      "6",
      "CONTINUOUS",
      ...CAPAS.flatMap(([n2, c2, lt]) => ["0", "LAYER", "2", n2, "70", "0", "62", String(c2), "6", lt]),
      "0",
      "ENDTAB",
      "0",
      "TABLE",
      "2",
      "STYLE",
      "70",
      "1",
      "0",
      "STYLE",
      "2",
      "STANDARD",
      "70",
      "0",
      "40",
      "0.0",
      "41",
      "1.0",
      "50",
      "0.0",
      "71",
      "0",
      "42",
      "2.5",
      "3",
      "txt",
      "4",
      "",
      "0",
      "ENDTAB",
      "0",
      "ENDSEC"
    ];
    return [...h, ...t2, "0", "SECTION", "2", "ENTITIES", ...this.e, "0", "ENDSEC", "0", "EOF"].join("\r\n") + "\r\n";
  }
};
function aBytes(txt) {
  const b = new Uint8Array(txt.length);
  for (let i2 = 0; i2 < txt.length; i2++) {
    const c2 = txt.charCodeAt(i2);
    b[i2] = c2 < 256 ? c2 : 63;
  }
  return b;
}
function dxfSeccion(sec, cfg, opciones = {}) {
  const w = new Escritor();
  dibujar(w, sec, cfg, opciones);
  return w.documento();
}
function dibujar(w, sec, cfg, { cotas = true, pyl = true, titulo = "" } = {}) {
  for (const p2 of sec.piezas) {
    w.contorno(p2.capa, p2.contorno);
    for (const isla of p2.islas || []) w.contorno(p2.capa, isla);
  }
  const pl = pyl ? placaDe(cfg, cfg.catalogoPlacas) : null;
  const E = sec.envolvente || { x0: 0, x1: sec.P, y1: sec.H }, rec = sec.rec || {}, Ht = E.y1;
  if (pl) {
    for (let i2 = 0; i2 < pl.capas; i2++) {
      const x0 = E.x0 - i2 * pl.espesor, x1 = E.x0 - (i2 + 1) * pl.espesor;
      w.linea("PYL_OBRA", x0, 0, x1, 0);
      w.linea("PYL_OBRA", x1, 0, x1, Ht);
      w.linea("PYL_OBRA", x1, Ht, x0, Ht);
    }
    w.texto("TEXTO", E.x0 - pl.espesorTotal / 2, Ht / 2, 3, `PYL ${pl.texto} (obra, solo c\xE1lculo)`, true, 90);
  }
  const { cx, cy, r: r3 } = sec.rollo;
  w.circulo("EJE_ROLLO", cx, cy, r3);
  w.linea("EJE_ROLLO", cx - 6, cy, cx + 6, cy);
  w.linea("EJE_ROLLO", cx, cy - 6, cx, cy + 6);
  w.texto("TEXTO", cx, cy - 14, 4, `\xD8 c\xE1mara rollo ${fmt2(2 * r3)}`, true);
  if (cotas) {
    const { P, H, L } = sec;
    w.cota([0, 0], [P, 0], -22, `${fmt2(P)}`, "h");
    w.cota([E.x1, 0], [E.x1, H], E.x1 + 22, `${fmt2(H)}`, "v");
    if (rec.sup || rec.int || rec.ext) {
      w.cota([E.x0, 0], [E.x1, 0], -34, `total ${fmt2(E.x1 - E.x0)}`, "h");
      w.cota([E.x1, 0], [E.x1, Ht], E.x1 + 36, `total ${fmt2(Ht)}`, "v");
      if (rec.sup) w.cota([E.x1, H], [E.x1, Ht], E.x1 + 22, `${fmt2(rec.sup)}`, "v", 3);
    }
    w.cota([0, cy], [L, cy], cy + 16, `${fmt2(L)}`, "h", 3);
    const eE = sec.ext ?? 15;
    w.cota([P - eE, cy], [P, cy], cy + 16, fmt2(eE), "h", 3);
    w.cota([sec.a, 0], [sec.b, 0], -10, `abertura ${fmt2(sec.b - sec.a)}`, "h", 3);
  }
  w.texto("TEXTO", E.x0 + 2, Ht + 10, 5, "INTERIOR");
  w.texto("TEXTO", E.x1 - 28, Ht + 10, 5, "EXTERIOR");
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  const lineas = [
    `AISLANTECH - Caj\xF3n t\xFAnel a medida - SECCI\xD3N TRANSVERSAL${titulo ? " - " + titulo : ""}`,
    `Profundidad ${sec.P} mm \xB7 Pared interior ${sec.L} mm \xB7 Altura ${sec.H} mm \xB7 \xD8 c\xE1mara ${fmt2(2 * r3)} mm`,
    `Longitud ${lt} mm (hueco ${cfg.ancho} + apoyos ${cfg.apoyoIzq} / ${cfg.apoyoDer}) \xB7 Testeros OSB ${cfg.testero} mm`,
    `${cfg.referencia ? "Ref.: " + cfg.referencia + " \xB7 " : ""}Unidades: mm \xB7 Escala 1:1 \xB7 ${cfg.fecha || ""}`
  ];
  if (rec.sup || rec.int || rec.ext) lineas.splice(3, 0, `Recrecidos EPS grafitado: superior ${rec.sup || 0} \xB7 interior ${rec.int || 0} \xB7 exterior ${rec.ext || 0} mm \xB7 secci\xF3n total ${fmt2(E.x1 - E.x0)} \xD7 ${fmt2(Ht)} mm`);
  if (sec.lamina && sec.lamina.espesor) lineas.splice(3, 0, `L\xE1mina ac\xFAstica de alta densidad ${sec.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`);
  if (sec.grande) lineas.push(`GRAN FORMATO - tapa ${fmt2(sec.formato.tapa)} mm (m\xEDn. ${fmt2(sec.formato.sup)} sobre el rollo) y pared exterior m\xEDn. ${fmt2(sec.ext)} mm`);
  const ap = apoyo(sec, 0);
  lineas.push(`Apoyos laterales: 2 x OSB ${APOYO.e} mm, ancho ${fmt2(ap.ancho)}${ap.cabe ? ` \xB7 saliente central ${fmt2(ap.centro)} x ${APOYO.saliente} \xB7 rebajes ${APOYO.rebaje}` : " \xB7 SIN SALIENTE, no cabe"} \xB7 persiana ${SALIDAS[salidaDe(cfg)].toLowerCase()}`);
  if (!sec.catalogo) lineas.push("CONFIGURACI\xD3N PERSONALIZADA - pendiente de revisi\xF3n t\xE9cnica");
  const yT = rec.sup || rec.int || rec.ext ? -46 : -40;
  lineas.forEach((t2, i2) => w.texto("TEXTO", E.x0, yT - i2 * 7, 4, t2));
  return piezasOSB(w, sec, cfg, E.x1 + 110, cotas);
}
function piezasOSB(w, sec, cfg, x0, cotas) {
  const T = "CORTE_TESTERO", A = "CORTE_APOYO", { b, H } = sec, mover = (segs, dx) => segs.map((s2) => s2.t === "L" ? { ...s2, x0: s2.x0 + dx, x1: s2.x1 + dx } : { ...s2, cx: s2.cx + dx });
  w.contorno(T, mover(sec.testero, x0));
  w.texto("TEXTO", x0, H + 10, 5, `TESTERO \xB7 OSB ${cfg.testero} mm \xB7 2 uds. por caj\xF3n`);
  if (cotas) {
    w.cota([x0, 0], [x0 + b, 0], -22, fmt2(b), "h");
    w.cota([x0, 0], [x0, H], x0 - 16, fmt2(H), "v");
    w.cota([x0 + b, 0], [x0 + b, APOYO.e], x0 + b + 12, fmt2(APOYO.e), "v", 3);
  }
  const xA = x0 + b + 90, lados = cfg.apoyoIzq === cfg.apoyoDer ? [["2 uds. por caj\xF3n", cfg.apoyoIzq]] : [["izquierdo \xB7 1 ud. por caj\xF3n", cfg.apoyoIzq], ["derecho \xB7 1 ud. por caj\xF3n", cfg.apoyoDer]];
  let y = 0;
  for (const [n2, fondo] of lados) {
    const ap = apoyo(sec, fondo), p2 = ap.pts.map(([x, z]) => [xA + x - sec.a, y + fondo + z]), ymax = y + ap.largo, R = APOYO.rebaje;
    p2.forEach((q, i2) => {
      const s2 = p2[(i2 + 1) % p2.length];
      w.linea(A, q[0], q[1], s2[0], s2[1]);
    });
    w.texto("TEXTO", xA, ymax + 22, 5, `APOYO ${n2} \xB7 OSB ${APOYO.e} mm`);
    if (cotas) {
      w.cota([xA, y], [xA + ap.ancho, y], y - 14, fmt2(ap.ancho), "h");
      w.cota([xA + ap.ancho, y], [xA + ap.ancho, ymax], xA + ap.ancho + 16, fmt2(ap.largo), "v");
      if (ap.cabe) {
        w.cota([xA, y], [xA, y + fondo], xA - 12, fmt2(fondo), "v", 3);
        w.cota([xA, y + fondo], [xA + R, y + fondo], ymax + 8, fmt2(R), "h", 3);
        w.cota([xA + R, ymax], [xA + ap.ancho - R, ymax], ymax + 8, fmt2(ap.centro), "h", 3);
        w.cota([xA + ap.ancho - R, y + fondo], [xA + ap.ancho, y + fondo], ymax + 8, fmt2(R), "h", 3);
      }
    }
    y = ymax + 60;
  }
  return xA + (sec.b - sec.a) + 20;
}
function fmt2(v2) {
  return Number.isInteger(v2) ? String(v2) : v2.toFixed(1).replace(".", ",");
}

// presupuestador-cajon/fuente/src/acustica.js
var ACUSTICA_POR_DEFECTO = { densidadEPS: 20, densidadOSB: 600, pyl_kg_m2: 8.6, densidadLamina: 1600, A0: 10, masaMinimaFiable: 5 };
var raLeyMasa = (m) => Math.max(0, m <= 150 ? 16.6 * Math.log10(m) + 5 : 36.5 * Math.log10(m) - 38.5);
function atenuacion(sec, cfg, opciones = {}) {
  const o2 = { ...ACUSTICA_POR_DEFECTO, ...opciones };
  const H = sec.H, yT = sec.yTapa ?? H - 40, pared = sec.piezas.find((p2) => p2.id === "paredInt");
  const tEPS = areaPieza(pared) / H;
  const rInt = sec.rec && sec.rec.int || 0, mRec = (o2.densidadRecrecido ?? o2.densidadEPS) * rInt / 1e3;
  const mEPS = o2.densidadEPS * tEPS / 1e3 + mRec, mPyl = cfg.pyl ? o2.masaPlaca ?? o2.pyl_kg_m2 : 0;
  const e2 = sec.lamina && sec.lamina.espesor || 0, mLam = o2.densidadLamina * e2 / 1e3;
  const mInf = mEPS + mLam + mPyl, mSup = mEPS + o2.densidadOSB * 9 / 1e3 + mPyl;
  const fInf = (e2 && sec.lamina.yMax ? sec.lamina.yMax : yT) / H, rInf = raLeyMasa(mInf), rSup = raLeyMasa(mSup);
  const RA = -10 * Math.log10(fInf * 10 ** (-rInf / 10) + (1 - fInf) * 10 ** (-rSup / 10));
  const S = H * (cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer) / 1e6;
  return { RA, rInf, rSup, mInf, mSup, S, Dne: RA + 10 * Math.log10(o2.A0 / S), fiable: mInf >= o2.masaMinimaFiable, lamina: e2, pyl: !!cfg.pyl, mPyl, mRec };
}
var AVISO_ACUSTICA = "Valor orientativo, calculado por inferencia: ley de masa emp\xEDrica del DB-HR (RA = 16,6\xB7log m + 5) sobre la pared interior del caj\xF3n y normalizaci\xF3n a 10 m\xB2 para elementos peque\xF1os. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido seg\xFAn UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la pr\xE1ctica, la estanqueidad de las juntas suele decidir el aislamiento real.";

// presupuestador-cajon/fuente/src/co2.js
var DENSIDAD_ACERO = 7850;
var MATERIAL_CO2 = {
  epsGrafitado: "eps_grafitado",
  epsBlanco: "eps_blanco",
  osb: "osb_panel",
  acero: "acero_galvanizado_chapa",
  lamina: "lamina_acustica_alta_densidad"
};
var idEPS = (mat) => /grafit/i.test(mat.nombre || "") || mat.id === "eps_g" ? MATERIAL_CO2.epsGrafitado : MATERIAL_CO2.epsBlanco;
var ALOJAMIENTO_T_MM = 1;
function areaChapaT(p2) {
  if (!p2) return 0;
  const aloj = Math.abs(area2(teselar(p2.contorno, 0.2))) - (p2.islas || []).reduce((s2, i2) => s2 + Math.abs(area2(teselar(i2, 0.2))), 0);
  return aloj * ANG.e / ALOJAMIENTO_T_MM;
}
function masasCajon(sec, cfg, tar) {
  const m = medir(sec, cfg), A = m.areaSeccion;
  const lt = m.longitud / 1e3, lInt = (m.longitud - 2 * cfg.testero) / 1e3, H = sec.H / 1e3;
  const ac2 = tar.acustica || {};
  const dEPS = (mat2) => mat2 && mat2.densidad > 0 ? mat2.densidad : ac2.densidadEPS || 20;
  const dOSB = ac2.densidadOSB || 600, dLam = (tar.laminaAcustica || {}).densidad || 1600;
  const mat = material(tar, cfg.material), rec = materialRecrecido(tar), pieza = (id) => sec.piezas.find((p2) => p2.id === id);
  const filas = [];
  const add = (materialId, nombre, kgM, kgFijo, densidad) => {
    if (kgM > 0 || kgFijo > 0) filas.push({ materialId, nombre, kgM, kgFijo, kg: kgM * lt + kgFijo, densidad });
  };
  add(idEPS(mat), `${mat.nombre} (paredes y tapa)`, m.volEPS * dEPS(mat) / lt, 0, dEPS(mat));
  add(idEPS(rec), `${rec.nombre} (recrecidos)`, m.volRecrecido * dEPS(rec) / lt, 0, dEPS(rec));
  add(MATERIAL_CO2.osb, "OSB (inserto, testeros y apoyos)", (A.inserto || 0) / 1e6 * dOSB, (m.m2Testeros * cfg.testero + m.m2Apoyos * APOYO.e) / 1e3 * dOSB, dOSB);
  add(
    MATERIAL_CO2.acero,
    "Acero galvanizado (perfiles T y \xE1ngulo)",
    (areaChapaT(pieza("perfilTInt")) * lInt + areaChapaT(pieza("perfilTExt")) * lt + (A.angulo || 0) * lt) / 1e6 * DENSIDAD_ACERO / lt,
    (A.angulo || 0) * 2 * H / 1e6 * DENSIDAD_ACERO,
    DENSIDAD_ACERO
  );
  add(MATERIAL_CO2.lamina, `L\xE1mina ac\xFAstica ${cfg.lamina || 0} mm`, m.m2Lamina * (cfg.lamina || 0) / 1e3 * dLam / lt, 0, dLam);
  return { longitud: m.longitud, filas, total: filas.reduce((s2, f3) => s2 + f3.kg, 0) };
}
var FACTORES_CO2 = {
  eps_grafitado: 3.5,
  eps_blanco: 3.5,
  osb_panel: 0.418,
  acero_galvanizado_chapa: 2.7,
  lamina_acustica_alta_densidad: 1.51
};
function huellaCajon(sec, cfg, tar) {
  const ms = masasCajon(sec, cfg, tar);
  const filas = ms.filas.map((f3) => ({ ...f3, co2: f3.kg * (FACTORES_CO2[f3.materialId] ?? NaN) }));
  return { kg: ms.total, co2: filas.reduce((s2, f3) => s2 + f3.co2, 0), filas };
}

// presupuestador-cajon/fuente/src/ficha.js
function opcionesAcustica(c2, tar) {
  const d2 = material(tar, c2.material).densidad, pl = placaDe(c2, tar.placasYeso || {}), lam = tar.laminaAcustica || {}, rec = materialRecrecido(tar);
  return {
    ...tar.acustica || {},
    ...lam.densidad ? { densidadLamina: lam.densidad } : {},
    ...d2 > 0 ? { densidadEPS: d2 } : {},
    ...pl ? { masaPlaca: pl.masa } : {},
    ...rec.densidad > 0 ? { densidadRecrecido: rec.densidad } : {}
  };
}
function fichaCajon(sec, c2, tar) {
  let acustica = null, co2 = null;
  try {
    const a2 = atenuacion(sec, c2, opcionesAcustica(c2, tar));
    acustica = { Dne: a2.Dne, RA: a2.RA, fiable: a2.fiable, mInf: a2.mInf, lamina: a2.lamina, pyl: a2.pyl };
  } catch {
    acustica = null;
  }
  try {
    const h = huellaCajon(sec, c2, tar);
    co2 = Number.isFinite(h.co2) ? h : null;
  } catch {
    co2 = null;
  }
  return { acustica, co2 };
}

// presupuestador-cajon/fuente/src/enlace.js
var MAX_LINEAS_ENLACE = 50;
var VIENTO_ENLACE = ["zona", "entorno", "altura"];
var dec = (s2) => {
  try {
    return decodeURIComponent(s2.replace(/\+/g, " "));
  } catch {
    return s2;
  }
};
function valorCrudo(texto, clave = "lineas") {
  const t2 = String(texto || "").replace(/^[#?]/, "");
  for (const par of t2.split("&")) {
    const i2 = par.indexOf("=");
    if (i2 > 0 && par.slice(0, i2) === clave) return par.slice(i2 + 1);
  }
  return null;
}
function lineasDeEnlace(crudo) {
  if (crudo == null) return [];
  let v2 = String(crudo).trim();
  if (!v2.includes(":") && /%3A/i.test(v2)) v2 = dec(v2);
  return v2.split(";").map((l2) => l2.trim()).filter(Boolean).slice(0, MAX_LINEAS_ENLACE + 1).map((l2) => {
    const q = new URLSearchParams();
    for (const campo of l2.split(",")) {
      const i2 = campo.indexOf(":");
      if (i2 > 0) q.set(dec(campo.slice(0, i2)).trim(), dec(campo.slice(i2 + 1)).trim());
    }
    return q;
  });
}
function textoLineas(lineas, claves) {
  const val = (v2) => typeof v2 === "boolean" ? v2 ? "1" : "0" : String(v2);
  return lineas.map((c2) => claves.filter((k) => c2[k] !== void 0 && c2[k] !== null && c2[k] !== "").map((k) => `${k}:${encodeURIComponent(val(c2[k]))}`).join(",")).join(";");
}
function enlaceLineas(lineas, claves, viento = {}, base = "https://aislantech.es/presupuestador-cajon/") {
  const extra = VIENTO_ENLACE.filter((k) => viento[k] !== void 0 && viento[k] !== null && viento[k] !== "").map((k) => `&${k}=${encodeURIComponent(viento[k])}`).join("");
  return `${base}#lineas=${textoLineas(lineas, claves)}${extra}`;
}

// worker/cajon/entrada.mjs
var BASE = JSON.parse(JSON.stringify(globalThis.window.AISLANTECH_TARIFAS));
if (globalThis.window && !globalThis.window.document) delete globalThis.window;
var tarifaCajon = (panel) => aplicarPreciosPanel(JSON.parse(JSON.stringify(BASE)), panel);
var NUM = ["ancho", "alto", "apoyoIzq", "apoyoDer", "P", "L", "H", "testero", "cantidad", "lamina", "recSup", "recInt", "recExt", "pylCapas", "pylEspesor", "revoco", "inercia", "nCartelas"];
var TXT = ["material", "premarco", "referencia", "camara", "pylTipo", "marco", "inerciaMat", "cartelas", "salida"];
function limpiarCfg(c2) {
  const o2 = {};
  for (const k of NUM) if (c2[k] !== void 0 && c2[k] !== null && c2[k] !== "") o2[k] = Number(c2[k]);
  for (const k of TXT) if (typeof c2[k] === "string") o2[k] = c2[k].slice(0, k === "referencia" ? 60 : 80);
  o2.personalizada = c2.personalizada === true;
  o2.grande = c2.grande === true;
  o2.pyl = c2.pyl === true;
  o2.premarco = o2.premarco || "";
  o2.lamina = o2.lamina || 0;
  for (const k of ["recSup", "recInt", "recExt"]) o2[k] = o2[k] || 0;
  if (!o2.personalizada && !o2.grande && Number.isFinite(o2.P)) o2.H = alturaCatalogo(o2.P);
  return o2;
}
var esCatalogo2 = (id) => CATALOGO.some((p2) => p2.id === id);
function lineaCajon(cfgCliente, tar, premarcos = {}) {
  const r3 = calcular(cfgCliente, tar, premarcos, { dxf: true });
  if (r3.error) return { error: r3.error };
  const { cfg, sec, pre, dxf, mat } = r3;
  return { cfg, sec: { P: sec.P, L: sec.L, H: sec.H, grande: sec.grande }, unidad: pre.unidad, base: pre.base, cantidad: pre.cantidad, longitud: pre.medidas.longitud, cartelas: pre.cartelas, material: mat.nombre, dxf };
}
function calcular(cfgCliente, tar, premarcos = {}, { dxf: conDxf = false } = {}) {
  const cfg = limpiarCfg(cfgCliente || {});
  if (!Number.isInteger(cfg.cantidad)) return { error: "cantidad no v\xE1lida", errores: ["Cantidad: n\xFAmero entero"] };
  if (cfg.premarco && !esCatalogo2(cfg.premarco) && !(premarcos && premarcos[cfg.premarco])) return { error: "falta el perfil del premarco", errores: [`Premarco \xAB${cfg.premarco}\xBB: no est\xE1 en el cat\xE1logo (${CATALOGO.map((p2) => p2.id).join(", ")})`] };
  registrarPremarcos((id) => premarcos && Object.prototype.hasOwnProperty.call(premarcos, id) ? premarcos[id] : null);
  try {
    const err = validar(cfg, tar.limites);
    if (err.length) return { error: err.join(" \xB7 "), errores: err };
    const sec = seccion(cfg);
    const pre = presupuesto(sec, cfg, tar);
    if (!(pre.base > 0)) return { error: "importe no v\xE1lido", errores: ["importe no v\xE1lido"] };
    let dxf = null;
    if (conDxf) {
      try {
        dxf = aBytes(dxfSeccion(sec, { ...cfg, catalogoPlacas: tar.placasYeso || {}, fecha: (/* @__PURE__ */ new Date()).toLocaleDateString("es-ES") }));
      } catch (e2) {
        dxf = null;
      }
    }
    return { cfg, sec, pre, dxf, mat: material(tar, cfg.material) };
  } catch (e2) {
    return { error: e2.message || "configuraci\xF3n no v\xE1lida", errores: [e2.message || "configuraci\xF3n no v\xE1lida"] };
  } finally {
    registrarPremarcos(() => null);
  }
}
var r2 = (v2) => Math.round(v2 * 100) / 100;
var r1 = (v2) => Math.round(v2 * 10) / 10;
var SI = (v2) => ["1", "true", "si", "s\xED", "yes"].includes(String(v2).trim().toLowerCase());
var BOOLS = ["personalizada", "grande", "pyl"];
var PARAMETROS_CAJON = [
  "ancho",
  "alto",
  "apoyoIzq",
  "apoyoDer",
  "personalizada",
  "grande",
  "P",
  "L",
  "H",
  "testero",
  "material",
  "cantidad",
  "pyl",
  "pylCapas",
  "pylEspesor",
  "pylTipo",
  "lamina",
  "premarco",
  "recSup",
  "recInt",
  "recExt",
  "referencia"
];
var defectoCajon = (tar) => ({
  lamina: 0,
  premarco: "",
  recSup: 0,
  recInt: 0,
  recExt: 0,
  pylCapas: 1,
  pylEspesor: 12.5,
  pylTipo: "estandar",
  ...tar.porDefecto || {},
  H: (tar.porDefecto || {}).H || H0,
  referencia: ""
});
function cfgDeConsulta(params, tar) {
  const c2 = defectoCajon(tar), desconocidos = [];
  for (const [k, v2] of params) {
    if (!PARAMETROS_CAJON.includes(k)) {
      desconocidos.push(k);
      continue;
    }
    c2[k] = BOOLS.includes(k) ? SI(v2) : v2;
  }
  if (c2.grande) c2.personalizada = true;
  if (c2.personalizada && !(params.has("H") && String(params.get("H")).trim())) {
    const h = alturaMedida(Number(c2.P), Number(c2.L), !!c2.grande);
    if (Number.isFinite(h)) c2.H = h;
  }
  delete c2.muro;
  delete c2.camara;
  return { cfg: c2, desconocidos };
}
function enlaceWeb(cfg, base = "https://aislantech.es/presupuestador-cajon/") {
  const q = new URLSearchParams();
  for (const k of PARAMETROS_CAJON) if (cfg[k] !== void 0 && cfg[k] !== "") q.set(k, typeof cfg[k] === "boolean" ? cfg[k] ? "1" : "0" : String(cfg[k]));
  return `${base}#${q.toString()}`;
}
var serieDe = (c2) => c2.grande ? "gran formato" : c2.personalizada ? "personalizada" : "cat\xE1logo";
var AVISO_PRECIO_DEFECTO = "No se ha podido leer la tarifa vigente: precio calculado con la tarifa de referencia. Conf\xEDrmalo en https://aislantech.es/presupuestador-cajon/ antes de usarlo.";
var AVISO_PRECIO = "Precio de la tarifa vigente (fecha en \xABtarifa.actualizada\xBB): es el que se cobra al hacer el pedido en https://aislantech.es/presupuestador-cajon/ mientras no cambie la tarifa. Las secciones personalizadas y de gran formato se revisan t\xE9cnicamente antes de fabricar. Condiciones: https://aislantech.es/condiciones-contratacion.html";
function cotizarCajon(params, tar, info = {}) {
  const { cfg: entrada, desconocidos } = cfgDeConsulta(params, tar);
  const avisos = desconocidos.length ? [`Par\xE1metros desconocidos (no se han usado): ${desconocidos.join(", ")}`] : [];
  if (!params.has("ancho") || String(params.get("ancho")).trim() === "") return { status: 400, cuerpo: { error: "Falta el par\xE1metro \xABancho\xBB (ancho del hueco en mm).", ayuda: `${info.api || ""}/api/v1/cajon/opciones`, avisos } };
  const r3 = calcular(entrada, tar, {}, { dxf: false });
  if (r3.error) return { status: 400, cuerpo: { error: "Configuraci\xF3n no v\xE1lida", detalles: r3.errores, ayuda: `${info.api || ""}/api/v1/cajon/opciones`, avisos } };
  const { cfg, sec, pre, mat } = r3;
  const { acustica, co2 } = fichaCajon(sec, cfg, tar);
  const T = totalPresupuesto([pre.base], tar), pl = placaDe(cfg, tar.placasYeso || {});
  const consulta = new URLSearchParams();
  for (const k of PARAMETROS_CAJON) if (cfg[k] !== void 0 && cfg[k] !== "" && !(k === "premarco" && !cfg[k])) consulta.set(k, typeof cfg[k] === "boolean" ? cfg[k] ? "1" : "0" : String(cfg[k]));
  if (cfg.premarco === "") consulta.delete("premarco");
  return { status: 200, cuerpo: {
    producto: "Caj\xF3n t\xFAnel para persiana enrollable, a medida (EPS, perfiles T de acero galvanizado, testeros de OSB)",
    fabricante: "Aislantech",
    configuracion: {
      ...cfg,
      serie: serieDe(cfg),
      longitud_mm: pre.medidas.longitud,
      seccion_mm: { P: sec.P, H: sec.H, L: sec.L, envolvente: { ancho: r1(sec.envolvente.ancho), alto: r1(sec.envolvente.alto) } },
      material_nombre: mat.nombre,
      placa_yeso: pl ? `${pl.texto} (de obra: no se suministra ni se cobra; solo entra en los c\xE1lculos)` : "sin placa"
    },
    precio: {
      moneda: tar.moneda || "EUR",
      unidad_sin_iva: pre.unidad,
      cantidad: pre.cantidad,
      base_sin_iva: T.base,
      iva_porcentaje: r2((tar.iva || 0) * 100),
      iva: T.iva,
      total_con_iva: T.total,
      incluye: `Cajones fabricados. Sin transporte (ver \xABentrega\xBB).${typeof (tar.flecha || {}).cartela_ud === "number" ? ` Sin cartelas al forjado (${tar.flecha.cartela_ud} \u20AC/ud. sin IVA${typeof tar.flecha.cartelaAlta_ud === "number" ? `; ${tar.flecha.cartelaAlta_ud} \u20AC si pasa de ${tar.flecha.cartelaAltaDesde} mm de alto` : ""}): la web calcula cu\xE1ntas hacen falta.` : ""}`,
      tarifa: { origen: info.origen || null, actualizada: info.actualizado || null },
      aviso: info.origen === "tarifa por defecto" ? AVISO_PRECIO_DEFECTO : AVISO_PRECIO
    },
    entrega: {
      plazo: "2 semanas desde la confirmaci\xF3n del pago",
      modos: ENTREGAS_CAJON,
      envio_gratis_barcelona_desde_sin_iva: minimoEnvioBarcelona(tar),
      nota: "Env\xEDo gratuito a la provincia de Barcelona (CP 08xxx) desde el m\xEDnimo; si no, recogida en taller o transporte a consultar (info@aislantech.es)."
    },
    acustica: acustica ? {
      Dn_e_A_dB: acustica.fiable ? Math.round(acustica.Dne) : null,
      RA_dB: acustica.fiable ? r1(acustica.RA) : null,
      estimable: acustica.fiable,
      masa_pared_interior_kg_m2: r1(acustica.mInf),
      metodo: "Ley de masa (DB-HR) normalizada a 10 m\xB2",
      aviso: AVISO_ACUSTICA
    } : null,
    co2: co2 ? {
      kg_co2e_por_unidad: r2(co2.co2),
      kg_co2e_total: r2(co2.co2 * pre.cantidad),
      masa_kg_por_unidad: r2(co2.kg),
      alcance: "A1-A3 (cuna a puerta)",
      materiales: co2.filas.map((f3) => ({ material: f3.nombre, kg: Math.round(f3.kg * 1e3) / 1e3, factor_kg_co2e_kg: FACTORES_CO2[f3.materialId], kg_co2e: r2(f3.co2) })),
      aviso: "Factores gen\xE9ricos (no son DAP del producto). No incluye placa de yeso, cola, tornillos, embalaje ni transporte. Detalle y fuentes: https://aislantech.es/Calculadora%20de%20CO2.html"
    } : null,
    termico: { calculado: false, nota: "U y fRsi (Aislantherm v2, c\xE1lculo 2D) se calculan en la web: abre \xABenlaces.presupuestador\xBB." },
    enlaces: { presupuestador: enlaceWeb(cfg), anadir_al_presupuesto: enlaceLineas([cfgEnlace(cfg)], CLAVES_ENLACE), dxf: `${info.api || ""}/api/v1/cajon/dxf?${consulta.toString()}`, condiciones: "https://aislantech.es/condiciones-contratacion.html", opciones: `${info.api || ""}/api/v1/cajon/opciones` },
    avisos
  } };
}
var PARAMETROS_FLECHA = ["marco", "inercia", "inerciaMat", "revoco", "cartelas", "salida"];
var CLAVES_ENLACE = [...PARAMETROS_CAJON, ...PARAMETROS_FLECHA];
var cfgEnlace = (c2) => {
  const o2 = {};
  for (const k of CLAVES_ENLACE) if (c2[k] !== void 0 && c2[k] !== "" && c2[k] !== null && !(k === "premarco" && !c2[k])) o2[k] = c2[k];
  return o2;
};
function presupuestoCajon(busqueda, tar, info = {}) {
  const params = new URLSearchParams(busqueda);
  return presupuestoDeLineas(lineasDeEnlace(valorCrudo(busqueda)), params, tar, info);
}
function presupuestoDeObjetos(objetos, viento, tar, info = {}) {
  const qs = (Array.isArray(objetos) ? objetos : []).map((o2) => {
    const q = new URLSearchParams();
    for (const [k, v2] of Object.entries(o2 || {})) if (v2 !== void 0 && v2 !== null) q.set(k, typeof v2 === "boolean" ? v2 ? "1" : "0" : String(v2));
    return q;
  });
  const p2 = new URLSearchParams();
  for (const k of VIENTO_ENLACE) if (viento && viento[k] !== void 0 && viento[k] !== null) p2.set(k, String(viento[k]));
  return presupuestoDeLineas(qs, p2, tar, info);
}
function presupuestoDeLineas(qs, params, tar, info) {
  const ayuda = `${info.api || ""}/api/v1/cajon/opciones`;
  if (!qs.length) return { status: 400, cuerpo: { error: "Falta el par\xE1metro \xABlineas\xBB: l\xEDneas separadas por \xAB;\xBB, campos por \xAB,\xBB y clave:valor (ejemplo: lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,cantidad:2).", ayuda } };
  if (qs.length > MAX_LINEAS_ENLACE) return { status: 400, cuerpo: { error: `Como m\xE1ximo ${MAX_LINEAS_ENLACE} l\xEDneas por presupuesto.`, ayuda } };
  const lineas = [], errores = [], bases = [], paraEnlace = [], avisos = [];
  const desconocidosGlobales = [...params.keys()].filter((k) => k !== "lineas" && !VIENTO_ENLACE.includes(k));
  if (desconocidosGlobales.length) avisos.push(`Par\xE1metros desconocidos (no se han usado): ${desconocidosGlobales.join(", ")}`);
  qs.forEach((q, i2) => {
    const flecha = {};
    for (const k of PARAMETROS_FLECHA) if (q.has(k)) {
      flecha[k] = q.get(k);
      q.delete(k);
    }
    if (!q.has("ancho") || !String(q.get("ancho")).trim()) {
      errores.push({ linea: i2 + 1, detalles: ["Falta \xABancho\xBB (ancho del hueco en mm)"] });
      return;
    }
    const { cfg: entrada, desconocidos } = cfgDeConsulta(q, tar);
    if (desconocidos.length) avisos.push(`L\xEDnea ${i2 + 1}: par\xE1metros desconocidos (no se han usado): ${desconocidos.join(", ")}`);
    const r3 = calcular(entrada, tar, {}, { dxf: false });
    if (r3.error) {
      errores.push({ linea: i2 + 1, detalles: r3.errores });
      return;
    }
    const { cfg, sec, pre } = r3;
    bases.push(pre.base);
    paraEnlace.push({ ...cfgEnlace(cfg), ...flecha });
    lineas.push({
      linea: i2 + 1,
      referencia: cfg.referencia || "",
      serie: serieDe(cfg),
      seccion_mm: { P: sec.P, H: sec.H, L: sec.L },
      ancho_hueco_mm: cfg.ancho,
      longitud_mm: pre.medidas.longitud,
      cantidad: pre.cantidad,
      unidad_sin_iva: pre.unidad,
      importe_sin_iva: pre.base,
      revision_tecnica: !!(cfg.personalizada || cfg.grande)
    });
  });
  if (errores.length) return { status: 400, cuerpo: { error: "Hay l\xEDneas no v\xE1lidas: corr\xEDgelas y vuelve a pedir el presupuesto.", errores, ayuda, avisos } };
  const T = totalPresupuesto(bases, tar), minimo = minimoEnvioBarcelona(tar), viento = {};
  for (const k of VIENTO_ENLACE) if (params.has(k) && String(params.get(k)).trim()) viento[k] = String(params.get(k)).trim();
  return { status: 200, cuerpo: {
    producto: "Caj\xF3n t\xFAnel para persiana enrollable, a medida",
    fabricante: "Aislantech",
    lineas,
    totales: {
      moneda: tar.moneda || "EUR",
      base_sin_iva: T.base,
      iva_porcentaje: r2((tar.iva || 0) * 100),
      iva: T.iva,
      total_con_iva: T.total,
      unidades: lineas.reduce((a2, l2) => a2 + l2.cantidad, 0),
      incluye: "Cajones fabricados. Sin transporte (ver \xABentrega\xBB) ni cartelas al forjado: la web calcula la flecha y a\xF1ade las cartelas que hagan falta, con su precio.",
      tarifa: { origen: info.origen || null, actualizada: info.actualizado || null },
      aviso: info.origen === "tarifa por defecto" ? AVISO_PRECIO_DEFECTO : AVISO_PRECIO
    },
    entrega: {
      plazo: "2 semanas desde la confirmaci\xF3n del pago",
      envio_gratis_barcelona_desde_sin_iva: minimo,
      envio_gratis_barcelona_posible: T.base >= minimo,
      nota: T.base >= minimo ? "Con este importe, el env\xEDo a la provincia de Barcelona (CP 08xxx) es gratuito. Fuera de ella: recogida en taller o transporte a consultar." : `Por debajo de ${minimo} \u20AC sin IVA: recogida en taller o transporte a consultar (info@aislantech.es).`
    },
    enlaces: { presupuesto_web: enlaceLineas(paraEnlace, CLAVES_ENLACE, viento), condiciones: "https://aislantech.es/condiciones-contratacion.html", opciones: ayuda },
    como_pedir: "Abre \xABenlaces.presupuesto_web\xBB: la web carga todas las l\xEDneas en el presupuesto, calcula la t\xE9rmica, la flecha y las cartelas, y all\xED la persona revisa, acepta las condiciones y paga. Esta API no hace pedidos.",
    avisos
  } };
}
function dxfCajon(params, tar, info = {}) {
  const { cfg: entrada } = cfgDeConsulta(params, tar);
  if (!params.has("ancho") || String(params.get("ancho")).trim() === "") return { status: 400, cuerpo: { error: "Falta el par\xE1metro \xABancho\xBB (ancho del hueco en mm).", ayuda: `${info.api || ""}/api/v1/cajon/opciones` } };
  const r3 = calcular(entrada, tar, {}, { dxf: true });
  if (r3.error || !r3.dxf) return { status: 400, cuerpo: { error: "Configuraci\xF3n no v\xE1lida", detalles: r3.errores || ["No se ha podido generar el DXF"] } };
  const { sec, pre } = r3;
  return { status: 200, bytes: r3.dxf, nombre: `cajon_tunel_${sec.grande ? "GF_" : ""}P${sec.P}_L${sec.L}_H${sec.H}_${pre.medidas.longitud}mm.dxf` };
}
var ANCHOS_CATALOGO = [800, 1200, 1600, 2e3, 2400, 3e3];
function catalogoCajon(tar, info = {}) {
  const series = [];
  for (const P of OPCIONES.P) for (const L of OPCIONES.L) {
    if (NO_VALIDAS.some((n2) => n2.P === P && n2.L === L)) continue;
    const precios = ANCHOS_CATALOGO.map((ancho) => {
      const r3 = calcular({ ...defectoCajon(tar), ancho, P, L, personalizada: false, grande: false, cantidad: 1 }, tar, {}, { dxf: false });
      return r3.error ? null : { ancho, longitud: r3.pre.medidas.longitud, unidad_sin_iva: r3.pre.unidad };
    }).filter(Boolean);
    const sec = seccion({ ...defectoCajon(tar), P, L, H: alturaCatalogo(P) });
    series.push({
      sku: `CT-P${P}-L${L}`,
      P,
      L,
      H: alturaCatalogo(P),
      camara_rollo_mm: sec && sec.rollo ? r1(sec.rollo.D) : null,
      envolvente_mm: sec && sec.envolvente ? { ancho: r1(sec.envolvente.ancho), alto: r1(sec.envolvente.alto) } : null,
      precios,
      cotizar: `${info.api || ""}/api/v1/cajon/cotizar?ancho=1400&P=${P}&L=${L}`,
      web: enlaceWeb({ ancho: 1400, P, L })
    });
  }
  return {
    series,
    anchos: ANCHOS_CATALOGO,
    moneda: tar.moneda || "EUR",
    iva_porcentaje: r2((tar.iva || 0) * 100),
    minimo_envio_barcelona: minimoEnvioBarcelona(tar),
    tarifa: { origen: info.origen || null, actualizada: info.actualizado || null },
    aviso: info.origen === "tarifa por defecto" ? AVISO_PRECIO_DEFECTO : AVISO_PRECIO
  };
}
function opcionesCajon(tar) {
  const lim = tar.limites || {};
  return {
    producto: "Caj\xF3n t\xFAnel para persiana enrollable, a medida",
    presupuesto_varias_lineas: "GET /api/v1/cajon/presupuesto?lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,P:270,L:35,cantidad:2&zona=C&entorno=IV&altura=10 \xB7 l\xEDneas separadas por \xAB;\xBB, campos por \xAB,\xBB, clave:valor con los mismos nombres que aqu\xED (valores con encodeURIComponent). Devuelve el precio de cada l\xEDnea, los totales y \xABenlaces.presupuesto_web\xBB, que abre la web con todas las l\xEDneas cargadas para que la persona revise y pida.",
    parametros_flecha: { marco: "Marco de la ventana: alu60, alu70, alu85, pvc, nd (sin contar) o propio", inercia: "Inercia del perfil (cm\u2074), con marco=propio", inerciaMat: "aluminio, acero o madera, con marco=propio", revoco: "Revoco exterior con malla (mm), 0\u201340", cartelas: "auto o 0\u20136", salida: "ext o int (salida de la persiana)", nota: "Solo en el presupuesto de varias l\xEDneas: viajan en el enlace para que la web calcule la flecha y las cartelas al forjado. La API no los calcula ni los cobra." },
    viento_obra: { zona: "A, B o C (CTE DB-SE-AE)", entorno: "I a V", altura: "Altura del hueco m\xE1s alto (m)", nota: "Solo en el presupuesto de varias l\xEDneas, para el c\xE1lculo de la flecha en la web." },
    parametros: {
      ancho: `Ancho del hueco (mm), obligatorio: ${lim.anchoMin}\u2013${lim.anchoMax}`,
      alto: "Alto del hueco (mm), opcional: solo para comprobar la persiana en la web",
      apoyoIzq: `Apoyo izquierdo (mm): ${lim.apoyoMin}\u2013${lim.apoyoMax}. Por defecto ${(tar.porDefecto || {}).apoyoIzq}`,
      apoyoDer: `Apoyo derecho (mm): ${lim.apoyoMin}\u2013${lim.apoyoMax}. Por defecto ${(tar.porDefecto || {}).apoyoDer}`,
      longitud: `Longitud total = ancho + apoyos, m\xE1ximo ${lim.longitudMax} mm`,
      P: `Profundidad (mm). Cat\xE1logo: ${OPCIONES.P.join(", ")}. Personalizada: ${LIMITES_PERSONALIZADA.P.join("\u2013")}. Gran formato: ${LIMITES_GRANDE.P.join("\u2013")}`,
      L: `Pared interior m\xEDnima frente al rollo (mm). Cat\xE1logo: ${OPCIONES.L.join(", ")}. Personalizada / gran formato: ${LIMITES_PERSONALIZADA.L.join("\u2013")}`,
      H: `Altura (mm). Cat\xE1logo: ${OPCIONES.P.map((P) => `${alturaCatalogo(P)} con P ${P}`).join(", ")}. Personalizada (${LIMITES_PERSONALIZADA.H.join("\u2013")}) y gran formato (${LIMITES_GRANDE.H.join("\u2013")}): si no se indica, igual a la profundidad`,
      combinaciones_no_disponibles_catalogo: NO_VALIDAS,
      personalizada: "1 para medidas fuera de cat\xE1logo (P, L, H libres dentro de los l\xEDmites; recargo y revisi\xF3n t\xE9cnica)",
      grande: "1 para gran formato (implica personalizada)",
      testero: `Espesor del testero de OSB (mm): ${OPCIONES.testero.join(" o ")}`,
      material: (tar.materiales || []).map((m) => ({ id: m.id, nombre: m.nombre, lambda: m.lambda })),
      lamina: `L\xE1mina ac\xFAstica (mm): 0 (sin l\xE1mina) o ${LAMINA_ESPESORES.join(", ")}`,
      pyl: "1 si la cara interior lleva placa de yeso de obra (no se suministra; entra en ac\xFAstica y t\xE9rmica)",
      pylCapas: PLACA_CAPAS,
      pylEspesor: PLACA_ESPESORES,
      pylTipo: Object.keys({ ...PLACAS_POR_DEFECTO, ...tar.placasYeso || {} }),
      premarco: `Premarco met\xE1lico de cat\xE1logo sobre el que apoya el caj\xF3n (opcional): ${CATALOGO.map((p2) => `${p2.id} (${p2.nombre})`).join(", ")}`,
      recSup: `Recrecidos de EPS (mm): 0 o ${lim.recrecidoMin}\u2013${lim.recrecidoMax}`,
      recInt: "igual que recSup",
      recExt: "igual que recSup",
      cantidad: `Unidades: 1\u2013${lim.cantidadMax}`,
      referencia: "Texto libre (m\xE1x. 60 caracteres)"
    },
    por_defecto: defectoCajon(tar),
    ejemplo: "/api/v1/cajon/cotizar?ancho=1400&P=270&L=35&lamina=5&cantidad=18",
    formatos: FORMATOS
  };
}
export {
  ANCHOS_CATALOGO,
  ENTREGAS_CAJON,
  ENTREGAS_PAGO_ONLINE,
  PARAMETROS_CAJON,
  PARAMETROS_FLECHA,
  catalogoCajon,
  cfgDeConsulta,
  cotizarCajon,
  defectoCajon,
  dxfCajon,
  enlaceWeb,
  limpiarCfg,
  lineaCajon,
  opcionesCajon,
  presupuestoCajon,
  presupuestoDeObjetos,
  problemaEntrega,
  tarifaCajon,
  totalesPedido
};
