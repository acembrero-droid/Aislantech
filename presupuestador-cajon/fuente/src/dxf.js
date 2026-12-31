// Exportación DXF (AutoCAD R12 / AC1009, el formato más compatible: AutoCAD, BricsCAD,
// LibreCAD, QCAD, DraftSight, Onshape, Revit/ArchiCAD como importación). Unidades: mm.
// Las rectas se escriben como LINE y los arcos como ARC verdaderos (no polilíneas).
import { barrido } from './geometria.js';
import { placaDe } from './placa.js';
import { APOYO, SALIDAS, salidaDe, apoyo } from './apoyos.js';

const CAPAS = [
  // nombre, color ACI, tipo de línea
  ['EPS_PARED_INTERIOR', 1, 'CONTINUOUS'],
  ['EPS_PARED_EXTERIOR', 5, 'CONTINUOUS'],
  ['EPS_TAPA', 3, 'CONTINUOUS'],
  ['OSB_INSERTO', 30, 'CONTINUOUS'],
  ['ACERO_PERFIL_T', 6, 'CONTINUOUS'],
  ['ACERO_ANGULO', 6, 'CONTINUOUS'],
  ['PREMARCO', 9, 'CONTINUOUS'],
  ['LAMINA_ACUSTICA', 14, 'CONTINUOUS'],
  ['EPS_RECRECIDO', 8, 'CONTINUOUS'],
  ['CORTE_TESTERO', 30, 'CONTINUOUS'],
  ['CORTE_APOYO', 34, 'CONTINUOUS'],
  ['PYL_OBRA', 8, 'CONTINUOUS'],
  ['EJE_ROLLO', 4, 'DASHED'],
  ['COTAS', 2, 'CONTINUOUS'],
  ['TEXTO', 7, 'CONTINUOUS'],
];

const f = v => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(4);
const deg = r => { let d = r * 180 / Math.PI % 360; if (d < 0) d += 360; return d; };

class Escritor {
  constructor() { this.e = []; this.min = [Infinity, Infinity]; this.max = [-Infinity, -Infinity]; this.ox = 0; }
  ext(x, y) { this.min = [Math.min(this.min[0], x), Math.min(this.min[1], y)]; this.max = [Math.max(this.max[0], x), Math.max(this.max[1], y)]; }
  linea(capa, x0, y0, x1, y1) {
    x0 += this.ox; x1 += this.ox;
    this.ext(x0, y0); this.ext(x1, y1);
    this.e.push('0', 'LINE', '8', capa, '10', f(x0), '20', f(y0), '30', '0.0', '11', f(x1), '21', f(y1), '31', '0.0');
  }
  arco(capa, cx, cy, r, a0, a1) { // a0 -> a1 en sentido antihorario (convención DXF)
    cx += this.ox;
    this.ext(cx - r, cy - r); this.ext(cx + r, cy + r);
    this.e.push('0', 'ARC', '8', capa, '10', f(cx), '20', f(cy), '30', '0.0', '40', f(r), '50', deg(a0).toFixed(6), '51', deg(a1).toFixed(6));
  }
  circulo(capa, cx, cy, r) { cx += this.ox; this.ext(cx - r, cy - r); this.ext(cx + r, cy + r); this.e.push('0', 'CIRCLE', '8', capa, '10', f(cx), '20', f(cy), '30', '0.0', '40', f(r)); }
  texto(capa, x, y, alto, txt, centrado = false, rot = 0) {
    x += this.ox;
    this.ext(x, y);
    const g = ['0', 'TEXT', '8', capa, '10', f(x), '20', f(y), '30', '0.0', '40', f(alto), '1', txt];
    if (rot) g.push('50', rot.toFixed(3));
    if (centrado) g.push('72', '1', '11', f(x), '21', f(y), '31', '0.0');
    this.e.push(...g);
  }
  contorno(capa, segs) {
    for (const s of segs) {
      if (s.t === 'L') this.linea(capa, s.x0, s.y0, s.x1, s.y1);
      else if (barrido(s) > 0) this.arco(capa, s.cx, s.cy, s.r, s.a0, s.a1);
      else this.arco(capa, s.cx, s.cy, s.r, s.a1, s.a0);
    }
  }
  // Cota lineal sencilla (líneas + flechas oblicuas + texto). dir: 'h' o 'v'.
  cota(p0, p1, off, txt, dir, alto = 3.5) {
    const C = 'COTAS', t = 2;
    if (dir === 'h') {
      const y = off, [x0, y0] = p0, [x1, y1] = p1;
      this.linea(C, x0, y0, x0, y + Math.sign(y - y0) * 2); this.linea(C, x1, y1, x1, y + Math.sign(y - y1) * 2);
      this.linea(C, x0, y, x1, y);
      this.linea(C, x0 - t / 2, y - t / 2, x0 + t / 2, y + t / 2); this.linea(C, x1 - t / 2, y - t / 2, x1 + t / 2, y + t / 2);
      this.texto(C, (x0 + x1) / 2, y + 1.5, alto, txt, true);
    } else {
      const x = off, [x0, y0] = p0, [x1, y1] = p1;
      this.linea(C, x0, y0, x + Math.sign(x - x0) * 2, y0); this.linea(C, x1, y1, x + Math.sign(x - x1) * 2, y1);
      this.linea(C, x, y0, x, y1);
      this.linea(C, x - t / 2, y0 - t / 2, x + t / 2, y0 + t / 2); this.linea(C, x - t / 2, y1 - t / 2, x + t / 2, y1 + t / 2);
      this.texto(C, x - 1.5, (y0 + y1) / 2, alto, txt, true, 90);
    }
  }
  documento() {
    const pad = 5, mn = this.min.map(v => v - pad), mx = this.max.map(v => v + pad);
    const h = ['0', 'SECTION', '2', 'HEADER',
      '9', '$ACADVER', '1', 'AC1009',
      '9', '$DWGCODEPAGE', '3', 'ANSI_1252',
      '9', '$INSBASE', '10', '0.0', '20', '0.0', '30', '0.0',
      '9', '$EXTMIN', '10', f(mn[0]), '20', f(mn[1]), '30', '0.0',
      '9', '$EXTMAX', '10', f(mx[0]), '20', f(mx[1]), '30', '0.0',
      '9', '$LIMMIN', '10', f(mn[0]), '20', f(mn[1]),
      '9', '$LIMMAX', '10', f(mx[0]), '20', f(mx[1]),
      '9', '$LTSCALE', '40', '5.0',
      '0', 'ENDSEC'];
    const t = ['0', 'SECTION', '2', 'TABLES',
      '0', 'TABLE', '2', 'LTYPE', '70', '2',
      '0', 'LTYPE', '2', 'CONTINUOUS', '70', '0', '3', 'Solid line', '72', '65', '73', '0', '40', '0.0',
      '0', 'LTYPE', '2', 'DASHED', '70', '0', '3', '__ __ __', '72', '65', '73', '2', '40', '0.75', '49', '0.5', '49', '-0.25',
      '0', 'ENDTAB',
      '0', 'TABLE', '2', 'LAYER', '70', String(CAPAS.length + 1),
      '0', 'LAYER', '2', '0', '70', '0', '62', '7', '6', 'CONTINUOUS',
      ...CAPAS.flatMap(([n, c, lt]) => ['0', 'LAYER', '2', n, '70', '0', '62', String(c), '6', lt]),
      '0', 'ENDTAB',
      '0', 'TABLE', '2', 'STYLE', '70', '1',
      '0', 'STYLE', '2', 'STANDARD', '70', '0', '40', '0.0', '41', '1.0', '50', '0.0', '71', '0', '42', '2.5', '3', 'txt', '4', '',
      '0', 'ENDTAB',
      '0', 'ENDSEC'];
    return [...h, ...t, '0', 'SECTION', '2', 'ENTITIES', ...this.e, '0', 'ENDSEC', '0', 'EOF'].join('\r\n') + '\r\n';
  }
}

// Texto -> bytes Windows-1252 (coincide con Latin-1 en U+00A0–U+00FF, suficiente para el español).
export function aBytes(txt) {
  const b = new Uint8Array(txt.length);
  for (let i = 0; i < txt.length; i++) { const c = txt.charCodeAt(i); b[i] = c < 256 ? c : 63; }
  return b;
}

/**
 * sec: resultado de seccion(); cfg: { ancho, apoyoIzq, apoyoDer, testero, pyl, referencia, fecha }
 */
export function dxfSeccion(sec, cfg, opciones = {}) {
  const w = new Escritor(); dibujar(w, sec, cfg, opciones); return w.documento();
}
// Varias líneas en un mismo DXF, una al lado de otra (separación 250 mm).
export function dxfVarias(items, opciones = {}) {
  const w = new Escritor(); let x = 0;
  for (const { sec, cfg, titulo } of items) {
    const E = sec.envolvente || { x0: 0, x1: sec.P };
    w.ox = x + 20 - E.x0; const xF = dibujar(w, sec, cfg, { ...opciones, titulo }); x = w.ox + Math.max(xF + 80, E.x1 + 330);
  }
  return w.documento();
}
function dibujar(w, sec, cfg, { cotas = true, pyl = true, titulo = '' } = {}) {
  for (const p of sec.piezas) {
    w.contorno(p.capa, p.contorno);
    for (const isla of p.islas || []) w.contorno(p.capa, isla);
  }
  const pl = pyl ? placaDe(cfg, cfg.catalogoPlacas) : null;
  const E = sec.envolvente || { x0: 0, x1: sec.P, y1: sec.H }, rec = sec.rec || {}, Ht = E.y1;
  if (pl) { // placa(s) de yeso de obra sobre la cara interior acabada (solo cálculo)
    for (let i = 0; i < pl.capas; i++) {
      const x0 = E.x0 - i * pl.espesor, x1 = E.x0 - (i + 1) * pl.espesor;
      w.linea('PYL_OBRA', x0, 0, x1, 0); w.linea('PYL_OBRA', x1, 0, x1, Ht); w.linea('PYL_OBRA', x1, Ht, x0, Ht);
    }
    w.texto('TEXTO', E.x0 - pl.espesorTotal / 2, Ht / 2, 3, `PYL ${pl.texto} (obra, solo cálculo)`, true, 90);
  }
  const { cx, cy, r } = sec.rollo;
  w.circulo('EJE_ROLLO', cx, cy, r);
  w.linea('EJE_ROLLO', cx - 6, cy, cx + 6, cy); w.linea('EJE_ROLLO', cx, cy - 6, cx, cy + 6);
  w.texto('TEXTO', cx, cy - 14, 4, `Ø cámara rollo ${fmt(2 * r)}`, true);

  if (cotas) {
    const { P, H, L } = sec;
    w.cota([0, 0], [P, 0], -22, `${fmt(P)}`, 'h');
    w.cota([E.x1, 0], [E.x1, H], E.x1 + 22, `${fmt(H)}`, 'v');
    if (rec.sup || rec.int || rec.ext) {
      w.cota([E.x0, 0], [E.x1, 0], -34, `total ${fmt(E.x1 - E.x0)}`, 'h');
      w.cota([E.x1, 0], [E.x1, Ht], E.x1 + 36, `total ${fmt(Ht)}`, 'v');
      if (rec.sup) w.cota([E.x1, H], [E.x1, Ht], E.x1 + 22, `${fmt(rec.sup)}`, 'v', 3);
    }
    w.cota([0, cy], [L, cy], cy + 16, `${fmt(L)}`, 'h', 3);
    const eE = sec.ext ?? 15; w.cota([P - eE, cy], [P, cy], cy + 16, fmt(eE), 'h', 3);
    w.cota([sec.a, 0], [sec.b, 0], -10, `abertura ${fmt(sec.b - sec.a)}`, 'h', 3);
  }
  w.texto('TEXTO', E.x0 + 2, Ht + 10, 5, 'INTERIOR');
  w.texto('TEXTO', E.x1 - 28, Ht + 10, 5, 'EXTERIOR');
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  const lineas = [
    `AISLANTECH - Cajón túnel a medida - SECCIÓN TRANSVERSAL${titulo ? ' - ' + titulo : ''}`,
    `Profundidad ${sec.P} mm · Pared interior ${sec.L} mm · Altura ${sec.H} mm · Ø cámara ${fmt(2 * r)} mm`,
    `Longitud ${lt} mm (hueco ${cfg.ancho} + apoyos ${cfg.apoyoIzq} / ${cfg.apoyoDer}) · Testeros OSB ${cfg.testero} mm`,
    `${cfg.referencia ? 'Ref.: ' + cfg.referencia + ' · ' : ''}Unidades: mm · Escala 1:1 · ${cfg.fecha || ''}`,
  ];
  if (rec.sup || rec.int || rec.ext) lineas.splice(3, 0, `Recrecidos EPS grafitado: superior ${rec.sup || 0} · interior ${rec.int || 0} · exterior ${rec.ext || 0} mm · sección total ${fmt(E.x1 - E.x0)} × ${fmt(Ht)} mm`);
  if (sec.lamina && sec.lamina.espesor) lineas.splice(3, 0, `Lámina acústica de alta densidad ${sec.lamina.espesor} mm en la cara de la pared interior (lado del rollo)`);
  if (sec.grande) lineas.push(`GRAN FORMATO - tapa ${fmt(sec.formato.tapa)} mm (mín. ${fmt(sec.formato.sup)} sobre el rollo) y pared exterior mín. ${fmt(sec.ext)} mm`);
  const ap = apoyo(sec, 0);
  lineas.push(`Apoyos laterales: 2 x OSB ${APOYO.e} mm, ancho ${fmt(ap.ancho)}${ap.cabe ? ` · saliente central ${fmt(ap.centro)} x ${APOYO.saliente} · rebajes ${APOYO.rebaje}` : ' · SIN SALIENTE, no cabe'} · persiana ${SALIDAS[salidaDe(cfg)].toLowerCase()}`);
  if (!sec.catalogo) lineas.push('CONFIGURACIÓN PERSONALIZADA - pendiente de revisión técnica');
  const yT = rec.sup || rec.int || rec.ext ? -46 : -40;
  lineas.forEach((t, i) => w.texto('TEXTO', E.x0, yT - i * 7, 4, t));
  return piezasOSB(w, sec, cfg, E.x1 + 110, cotas);
}
// Piezas de OSB para cortar, en verdadera magnitud, a la derecha de la sección: testero y apoyos laterales. Devuelve la x final.
function piezasOSB(w, sec, cfg, x0, cotas) {
  const T = 'CORTE_TESTERO', A = 'CORTE_APOYO', { b, H } = sec, mover = (segs, dx) => segs.map(s => (s.t === 'L' ? { ...s, x0: s.x0 + dx, x1: s.x1 + dx } : { ...s, cx: s.cx + dx }));
  w.contorno(T, mover(sec.testero, x0));
  w.texto('TEXTO', x0, H + 10, 5, `TESTERO · OSB ${cfg.testero} mm · 2 uds. por cajón`);
  if (cotas) { w.cota([x0, 0], [x0 + b, 0], -22, fmt(b), 'h'); w.cota([x0, 0], [x0, H], x0 - 16, fmt(H), 'v'); w.cota([x0 + b, 0], [x0 + b, APOYO.e], x0 + b + 12, fmt(APOYO.e), 'v', 3); }
  const xA = x0 + b + 90, lados = cfg.apoyoIzq === cfg.apoyoDer ? [['2 uds. por cajón', cfg.apoyoIzq]] : [['izquierdo · 1 ud. por cajón', cfg.apoyoIzq], ['derecho · 1 ud. por cajón', cfg.apoyoDer]];
  let y = 0;
  for (const [n, fondo] of lados) {
    const ap = apoyo(sec, fondo), p = ap.pts.map(([x, z]) => [xA + x - sec.a, y + fondo + z]), ymax = y + ap.largo, R = APOYO.rebaje;
    p.forEach((q, i) => { const s = p[(i + 1) % p.length]; w.linea(A, q[0], q[1], s[0], s[1]); });
    w.texto('TEXTO', xA, ymax + 22, 5, `APOYO ${n} · OSB ${APOYO.e} mm`);
    if (cotas) {
      w.cota([xA, y], [xA + ap.ancho, y], y - 14, fmt(ap.ancho), 'h'); w.cota([xA + ap.ancho, y], [xA + ap.ancho, ymax], xA + ap.ancho + 16, fmt(ap.largo), 'v');
      if (ap.cabe) { w.cota([xA, y], [xA, y + fondo], xA - 12, fmt(fondo), 'v', 3); w.cota([xA, y + fondo], [xA + R, y + fondo], ymax + 8, fmt(R), 'h', 3); w.cota([xA + R, ymax], [xA + ap.ancho - R, ymax], ymax + 8, fmt(ap.centro), 'h', 3); w.cota([xA + ap.ancho - R, y + fondo], [xA + ap.ancho, y + fondo], ymax + 8, fmt(R), 'h', 3); }
    }
    y = ymax + 60;
  }
  return xA + (sec.b - sec.a) + 20;
}

function fmt(v) { return Number.isInteger(v) ? String(v) : v.toFixed(1).replace('.', ','); }
