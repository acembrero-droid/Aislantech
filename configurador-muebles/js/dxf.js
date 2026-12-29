// DXF R12 en mm. Capas por operación: CONTORNO, TAL_D7_PASANTE, TAL_D5_P11_CARA_A…, RANURA…, CANTO, VETA, TEXTO.
import { rectRanura } from './modelo.js';
const f = v => (Math.round(v * 1000) / 1000).toString();
const limpio = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Ø/g, 'D').replace(/×/g, 'x').replace(/[^\x20-\x7e]/g, '-');
const AZUL = 150;   // nunca el 7: muchos visores lo pintan blanco y el contorno desaparece sobre fondo blanco
export class Dxf {
  constructor() { this.e = []; this.capas = new Map(); this.lim = [Infinity, Infinity, -Infinity, -Infinity]; }
  ve(x, y) { const l = this.lim; l[0] = Math.min(l[0], x); l[1] = Math.min(l[1], y); l[2] = Math.max(l[2], x); l[3] = Math.max(l[3], y); }
  capa(n, color = 150) { n = limpio(n).replace(/[^A-Za-z0-9_]/g, '_').toUpperCase(); if (!this.capas.has(n)) this.capas.set(n, color); return n; }
  linea(c, x1, y1, x2, y2) { this.ve(x1, y1); this.ve(x2, y2); this.e.push(`0\nLINE\n8\n${c}\n10\n${f(x1)}\n20\n${f(y1)}\n30\n0\n11\n${f(x2)}\n21\n${f(y2)}\n31\n0`); }
  poli(c, pts) { for (const [x, y] of pts) this.ve(x, y); this.e.push(`0\nPOLYLINE\n8\n${c}\n66\n1\n70\n1\n10\n0\n20\n0\n30\n0`, ...pts.map(([x, y]) => `0\nVERTEX\n8\n${c}\n10\n${f(x)}\n20\n${f(y)}\n30\n0`), `0\nSEQEND\n8\n${c}`); }
  rect(c, x, y, l, a) { this.poli(c, [[x, y], [x + l, y], [x + l, y + a], [x, y + a]]); }
  circ(c, x, y, d) { this.e.push(`0\nCIRCLE\n8\n${c}\n10\n${f(x)}\n20\n${f(y)}\n30\n0\n40\n${f(d / 2)}`); }
  texto(c, x, y, h, t) { this.e.push(`0\nTEXT\n8\n${c}\n10\n${f(x)}\n20\n${f(y)}\n30\n0\n40\n${f(h)}\n1\n${limpio(t)}`); }
  toString() {
    const [a, b, c, d] = this.lim.map(v => (Number.isFinite(v) ? v : 0));
    const cs = [...this.capas].map(([n, k]) => `0\nLAYER\n2\n${n}\n70\n0\n62\n${k}\n6\nCONTINUOUS`).join('\n');
    return `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n9\n$INSUNITS\n70\n4\n9\n$EXTMIN\n10\n${f(a)}\n20\n${f(b)}\n30\n0\n9\n$EXTMAX\n10\n${f(c)}\n20\n${f(d)}\n30\n0\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLTYPE\n70\n1\n0\nLTYPE\n2\nCONTINUOUS\n70\n0\n3\nSolid line\n72\n65\n73\n0\n40\n0\n0\nENDTAB\n0\nTABLE\n2\nLAYER\n70\n${this.capas.size}\n${cs}\n0\nENDTAB\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n${this.e.join('\n')}\n0\nENDSEC\n0\nEOF\n`;
  }
}
const num = v => String(Math.round(v * 10) / 10).replace('.', '_');
// Pieza vista por su cara A, medidas acabadas. La cara A es la que mira hacia +X, +Y o +Z del mueble.
export function dibujarPieza(d, p, fila, ox = 0, oy = 0) {
  d.rect(d.capa('CONTORNO', AZUL), ox, oy, p.U, p.V);
  for (const h of p.taladros) d.circ(d.capa(`TAL_D${num(h.d)}_${h.pasante ? 'PASANTE' : `P${num(h.prof)}_CARA_${h.cara > 0 ? 'A' : 'B'}`}`, h.pasante ? 1 : h.cara > 0 ? 3 : 5), ox + h.u, oy + h.v, h.d);
  for (const r of p.ranuras) { const c = d.capa(`${{ led: 'LED', cable: 'CABLE' }[r.tipo] || 'RANURA'}_A${num(r.ancho)}_P${num(r.prof)}_CARA_${r.cara > 0 ? 'A' : 'B'}`, 6); const [u, v, a, b] = rectRanura(p, r); d.rect(c, ox + u, oy + v, a, b); }
  for (const h of p.cantosTal) {                         // taladro en canto: se dibuja su eje, hacia dentro
    const c = d.capa(`CANTO_D${num(h.d)}_P${num(h.prof)}`, 4), s = h.s, k = h.lado;
    if (k === 'u0') d.linea(c, ox, oy + s, ox + h.prof, oy + s); if (k === 'u1') d.linea(c, ox + p.U, oy + s, ox + p.U - h.prof, oy + s);
    if (k === 'v0') d.linea(c, ox + s, oy, ox + s, oy + h.prof); if (k === 'v1') d.linea(c, ox + s, oy + p.V, ox + s, oy + p.V - h.prof);
  }
  const cc = d.capa('CANTEADO', 30), o = 6;
  for (const l of p.cantos) { if (l === 'u0') d.linea(cc, ox - o, oy, ox - o, oy + p.V); if (l === 'u1') d.linea(cc, ox + p.U + o, oy, ox + p.U + o, oy + p.V); if (l === 'v0') d.linea(cc, ox, oy - o, ox + p.U, oy - o); if (l === 'v1') d.linea(cc, ox, oy + p.V + o, ox + p.U, oy + p.V + o); }
  if (fila.dec.veta) { const c = d.capa('VETA', 8), x = ox + p.U / 2, y = oy + p.V / 2, k = Math.min(p.U, p.V) * .3; if (p.veta === 'u') d.linea(c, x - k, y, x + k, y); else d.linea(c, x, y - k, x, y + k); }
  d.texto(d.capa('TEXTO', 8), ox, oy + p.V + 16, 14, `${fila.ref} ${p.nombre} ${p.U.toFixed(1)}x${p.V.toFixed(1)}x${p.grueso} ${fila.dec.nombre} cantos: ${fila.canto || 'ninguno'} (x${fila.piezas.length})`);
}
export const dxfPieza = fila => { const d = new Dxf(); dibujarPieza(d, fila.piezas[0], fila); return d.toString(); };
export function dxfTodo(filas) {
  const d = new Dxf(); let x = 0, y = 0, alto = 0;
  for (const f of filas) { const p = f.piezas[0]; if (x > 0 && x + p.U > 8000) { x = 0; y += alto + 120; alto = 0; } dibujarPieza(d, p, f, x, y); x += Math.max(p.U, 900) + 120; alto = Math.max(alto, p.V); }
  return d.toString();
}
export function dxfCorte(mats, refilo = 10) {
  const d = new Dxf(); let y = 0;
  for (const m of mats) if (!m.error) m.planchas.forEach(pl => {
    const rf = pl.refilo ?? refilo;
    d.rect(d.capa('PLANCHA', AZUL), 0, y, ...pl.formato); d.texto(d.capa('TEXTO', 8), 0, y + pl.formato[1] + 20, 30, `${m.dec.nombre} ${m.grueso} mm - ${pl.rot}`);
    for (const q of pl.piezas) { d.rect(d.capa('CORTE', 1), rf + q.x, y + rf + q.y, q.l, q.a); d.texto(d.capa('TEXTO', 8), rf + 10 + q.x, y + rf + 10 + q.y, 16, `${q.fila.ref} ${q.l}x${q.a}`); }
    y += pl.formato[1] + 200;
  });
  return d.toString();
}
