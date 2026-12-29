// Etiquetas por pieza. Sin DOM. Medidas en mm.
import { letraCanto } from './despiece.js';
import { num, esc } from './vistas.js';

// Hojas A4 precortadas: [texto, ancho, alto, columnas, filas, margen izquierdo, margen superior, separación horizontal]
export const FORMATOS = {
  '70x37': ['A4 · 24 por hoja (70 × 37 mm)', 70, 37, 3, 8, 0, .5, 0], '63x38': ['A4 · 21 por hoja (63,5 × 38,1 mm)', 63.5, 38.1, 3, 7, 7.25, 15.15, 2.5],
  '99x38': ['A4 · 14 por hoja (99,1 × 38,1 mm)', 99.1, 38.1, 2, 7, 4.65, 15.15, 2.5], '64x34': ['A4 · 24 por hoja (64 × 33,9 mm)', 64, 33.9, 3, 8, 6.45, 12.9, 2.5],
  rollo: ['Impresora de etiquetas (rollo)'],
};
export const ETQ_DEFECTO = { formato: '70x37', ancho: 100, alto: 50, orden: 'plancha', dx: 0, dy: 0 };
const lim = (v, a, b, d) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : d; };
export function sanearEtq(o) {
  const x = o && typeof o === 'object' ? o : {}, d = ETQ_DEFECTO;
  return { formato: Object.hasOwn(FORMATOS, x.formato) ? x.formato : d.formato, ancho: lim(x.ancho, 40, 210, d.ancho), alto: lim(x.alto, 25, 150, d.alto), orden: x.orden === 'armario' ? 'armario' : 'plancha', dx: lim(x.dx, -10, 10, 0), dy: lim(x.dy, -10, 10, 0) };
}
/** Una etiqueta por pieza física: en orden de corte, o por armario y unidad para montar. */
export function listaEtiquetas(mats, orden = 'plancha', ref = '') {
  const l = mats.filter(m => !m.error).flatMap(m => m.planchas.flatMap(pl => pl.piezas.map(z => ({ p: z.p, fila: z.fila, plancha: pl.num || 0, rot: pl.rot, linea: z.fila.linea || null })))).filter(e => !ref || e.linea?.ref === ref);
  if (orden === 'armario') { const n = e => (e.linea ? +e.linea.ref.slice(1) : 0); l.sort((a, b) => n(a) - n(b) || (a.p.ud || 1) - (b.p.ud || 1) || a.fila.ref.localeCompare(b.fila.ref) || a.plancha - b.plancha); }
  return l;
}
/** Hojas con la posición de cada etiqueta. `inicio` (desde 1) salta los huecos ya usados de la primera hoja. */
export function paginar(lista, o, inicio = 1) {
  if (o.formato === 'rollo') return { w: o.ancho, h: o.alto, porHoja: 1, hojas: lista.map(e => [{ e, x: o.dx, y: o.dy, w: o.ancho, h: o.alto }]) };
  const [, w, h, c, f, mx, my, gx] = FORMATOS[o.formato], n = c * f, hojas = [], s = Math.min(n, Math.max(1, Math.round(inicio) || 1)) - 1;
  lista.forEach((e, i) => { const k = i + s, q = Math.floor(k / n), j = k % n; (hojas[q] ||= []).push({ e, x: mx + (j % c) * (w + gx) + o.dx, y: my + Math.floor(j / c) * h + o.dy, w, h }); });
  return { w: 210, h: 297, porHoja: n, hojas };
}
/** Pieza vista por la cara A con L1 arriba, sin espejo: por eso A1 cae a la izquierda o a la derecha según el eje. */
export function ladosDibujo(fila) { return fila.eje === 'u' ? { arriba: 'L1', abajo: 'L2', izq: 'A1', der: 'A2' } : { arriba: 'L1', abajo: 'L2', izq: 'A2', der: 'A1' }; }
export function svgEtiqueta(fila) {
  const W = 100, H = Math.min(62, Math.max(22, 100 * fila.ancho / fila.largo)), y = 20, d = ladosDibujo(fila), si = c => fila.cod.includes(c), b = (c, x1, y1, x2, y2) => (si(c) ? `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#000" stroke-width="7"/>` : '');
  const t = (c, x, yy) => `<text x="${x}" y="${yy}" ${si(c) ? 'font-weight="800"' : 'fill="#777"'}>${fila.corto ? letraCanto(c, fila) : c}</text>`, m = y + H / 2;
  return `<svg viewBox="0 0 146 ${H + 40}" aria-hidden="true"><rect x="23" y="${y}" width="${W}" height="${H}" fill="none" stroke="#000" stroke-width="1.5"/>${b(d.arriba, 23, y, 123, y)}${b(d.abajo, 23, y + H, 123, y + H)}${b(d.izq, 23, y, 23, y + H)}${b(d.der, 123, y, 123, y + H)}
    ${fila.dec.veta ? `<path d="M45 ${m}H101m-9 -5l9 5l-9 5M54 ${m - 5}l-9 5l9 5" fill="none" stroke="#000" stroke-width="2"/>` : ''}<g font-size="13" text-anchor="middle" dominant-baseline="central">${t(d.arriba, 73, 8)}${t(d.abajo, 73, y + H + 13)}${t(d.izq, 9, m)}${t(d.der, 137, m)}</g></svg>`;
}
export function htmlEtiqueta({ e, x, y, w, h }, pie = '') {
  const { p, fila: f, linea: l } = e, fs = Math.min((h - 4) / 8.6, w / 23, 4.6), pies = [l?.uds > 1 ? `Unidad ${p.ud} de ${l.uds}` : '', l?.nombre, pie].filter(Boolean).join(' · ');
  return `<article class="etq" style="left:${+x.toFixed(2)}mm;top:${+y.toFixed(2)}mm;width:${w}mm;height:${h}mm;font-size:${fs.toFixed(2)}mm"><div class="e1"><b>${esc(f.ref)}</b><span>${e.rot}</span></div>
    <div class="e2"><div><p>${esc(p.nombre)}</p><p class="em">${num(f.corteL)} × ${num(f.corteA)}</p><p>${String(f.grueso).replace('.', ',')} mm · ${esc(f.dec.nombre)}</p><p>Canto: ${f.canto || 'ninguno'}</p></div>${svgEtiqueta(f)}</div><p class="e3">${esc(pies)}</p></article>`;
}
