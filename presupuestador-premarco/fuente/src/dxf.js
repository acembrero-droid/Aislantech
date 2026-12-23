// Exportación DXF (AutoCAD R12 / AC1009). Unidades: mm. Una capa por pieza.
// Perfil (en la orientación de montaje) y funda como polilíneas cerradas: los arcos se aproximan con segmentos
// de ≤ 7,5° (misma geometría que el cálculo térmico y el 3D).

import { piezaPrincipal } from './geometria.js';

const CAPAS = [['FUNDA_EPS', 3], ['PERFIL_ACERO', 8], ['ACCESORIO_LLAVE', 30], ['EJE_TORNILLO', 1], ['COTAS', 2], ['TEXTO', 7]];
const f = v => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(4);

class Escritor {
  constructor() { this.e = []; this.ox = 0; this.min = [Infinity, Infinity]; this.max = [-Infinity, -Infinity]; }
  ext(x, y) { this.min = [Math.min(this.min[0], x), Math.min(this.min[1], y)]; this.max = [Math.max(this.max[0], x), Math.max(this.max[1], y)]; }
  polilinea(capa, pts, cerrada = true) {   // pts: [[x, y, bulge?]]
    this.e.push('0', 'POLYLINE', '8', capa, '66', '1', '10', '0.0', '20', '0.0', '30', '0.0', '70', cerrada ? '1' : '0');
    for (const p of pts) {
      const x = p[0] + this.ox, y = p[1]; this.ext(x, y);
      this.e.push('0', 'VERTEX', '8', capa, '10', f(x), '20', f(y), '30', '0.0');
      if (p[2]) this.e.push('42', p[2].toFixed(6));
    }
    this.e.push('0', 'SEQEND', '8', capa);
  }
  linea(capa, x0, y0, x1, y1) { x0 += this.ox; x1 += this.ox; this.ext(x0, y0); this.ext(x1, y1); this.e.push('0', 'LINE', '8', capa, '10', f(x0), '20', f(y0), '30', '0.0', '11', f(x1), '21', f(y1), '31', '0.0'); }
  texto(capa, x, y, alto, txt, centrado = false, rot = 0) {
    x += this.ox; this.ext(x, y);
    this.e.push('0', 'TEXT', '8', capa, '10', f(x), '20', f(y), '30', '0.0', '40', f(alto), '1', txt.replace(/[\r\n]+/g, ' '));
    if (rot) this.e.push('50', rot.toFixed(3));
    if (centrado) this.e.push('72', '1', '11', f(x), '21', f(y), '31', '0.0');
  }
  cota(a, b, pos, txt, dir, alto = 2.5) {
    if (dir === 'h') {
      this.linea('COTAS', a[0], a[1], a[0], pos); this.linea('COTAS', b[0], b[1], b[0], pos); this.linea('COTAS', a[0], pos, b[0], pos);
      this.texto('COTAS', (a[0] + b[0]) / 2, pos + 1, alto, txt, true);
    } else {
      this.linea('COTAS', a[0], a[1], pos, a[1]); this.linea('COTAS', b[0], b[1], pos, b[1]); this.linea('COTAS', pos, a[1], pos, b[1]);
      this.texto('COTAS', pos + 1.5, (a[1] + b[1]) / 2, alto, txt);
    }
  }
  documento() {
    const h = ['0', 'SECTION', '2', 'HEADER', '9', '$ACADVER', '1', 'AC1009', '9', '$INSUNITS', '70', '4',
      '9', '$EXTMIN', '10', f(this.min[0]), '20', f(this.min[1]), '9', '$EXTMAX', '10', f(this.max[0]), '20', f(this.max[1]), '0', 'ENDSEC',
      '0', 'SECTION', '2', 'TABLES', '0', 'TABLE', '2', 'LAYER', '70', String(CAPAS.length)];
    for (const [nom, col] of CAPAS) h.push('0', 'LAYER', '2', nom, '70', '0', '62', String(col), '6', 'CONTINUOUS');
    h.push('0', 'ENDTAB', '0', 'ENDSEC', '0', 'SECTION', '2', 'ENTITIES');
    return [...h, ...this.e, '0', 'ENDSEC', '0', 'EOF'].join('\r\n') + '\r\n';
  }
}

export function aBytes(txt) {
  const b = new Uint8Array(txt.length);
  for (let i = 0; i < txt.length; i++) { const c = txt.charCodeAt(i); b[i] = c < 256 ? c : 63; }
  return b;
}
const fmt = v => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1).replace('.', ','));

// items: [{ sec, llave, lineas: [texto], titulo }]
export function dxfSecciones(items) {
  const w = new Escritor(); let x = 0;
  for (const it of items) { w.ox = x; dibujar(w, it); x += it.sec.P + 160; }
  return w.documento();
}
function dibujar(w, { sec, llave, lineas = [], relleno = true }) {
  const po = sec.perfil;
  const piezas = relleno ? sec.funda : piezaPrincipal(sec.funda);
  for (const poly of piezas) for (const r of poly) w.polilinea('FUNDA_EPS', r.slice(0, -1));
  w.polilinea('PERFIL_ACERO', po.exterior); po.huecos.forEach(h => w.polilinea('PERFIL_ACERO', h));
  if (llave) { w.polilinea('ACCESORIO_LLAVE', llave.llave); w.polilinea('ACCESORIO_LLAVE', llave.casquillo); w.linea('EJE_TORNILLO', ...llave.eje[0], ...llave.eje[1]); }
  const { P, S, D, H, e } = sec;
  w.cota([0, 0], [P, 0], -8, `P ${fmt(P)}`, 'h');
  w.cota([0, 0], [D, 0], -16, `perfil ${fmt(D)}`, 'h');
  w.cota([P, 0], [P, S], P + 10, fmt(S), 'v');
  w.cota([0, H], [0, S], -10, `e ${fmt(e)}`, 'v');
  w.texto('TEXTO', -4, S / 2, 3, 'INTERIOR', true, 90);
  w.texto('TEXTO', P + 22, S / 2, 3, 'EXTERIOR', true, 90);
  w.texto('TEXTO', P / 2, S + 6, 3, 'OBRA', true);
  w.texto('TEXTO', D / 2, -24, 2.5, 'cara de la carpintería (v = 0)', true);
  lineas.forEach((t, i) => w.texto('TEXTO', 0, -34 - i * 5, 2.5, t));
}
