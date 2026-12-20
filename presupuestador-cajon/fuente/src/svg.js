// Vista 2D de la sección (SVG) con cotas principales. Misma geometría que el DXF.
import { teselar } from './geometria.js';
import { placaDe } from './placa.js';

const RELLENO = { EPS: '#e4e7ea', OSB: '#d8b43a', ACERO: '#6f7b86', ACUSTICA: '#5d4037', NEOPOR: '#b0b6bd' };
const n = v => (Number.isInteger(v) ? v : +v.toFixed(1)).toString().replace('.', ',');

export function svgSeccion(sec, cfg, catalogoPlacas) {
  const pl = placaDe(cfg, catalogoPlacas), tP = pl ? pl.espesorTotal : 0;
  const { P, H } = sec, E = sec.envolvente || { x0: 0, x1: P, y1: H }, rec = sec.rec || {}, hayRec = !!(rec.sup || rec.int || rec.ext);
  const m = 42, mPyl = pl ? tP + 2 : 0, mCota = hayRec ? 22 : 0, Ht = E.y1;
  const vb = [E.x0 - m - mPyl, -m, E.x1 - E.x0 + 2 * m + mPyl + mCota, Ht + 2 * m + 8 + mCota];
  const Y = y => Ht - y; // SVG con y hacia abajo
  const camino = segs => 'M' + teselar(segs, 0.4).map(([x, y]) => `${x.toFixed(2)},${Y(y).toFixed(2)}`).join('L') + 'Z';
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" class="svg-seccion" role="img" aria-label="Sección transversal del cajón">`;
  s += `<defs><pattern id="tramaPyl" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="4" stroke="#bbb" stroke-width="1"/></pattern></defs>`;
  if (pl) for (let i = 0; i < pl.capas; i++) s += `<rect x="${E.x0 - (i + 1) * pl.espesor}" y="0" width="${pl.espesor}" height="${Ht}" fill="url(#tramaPyl)" stroke="#999" stroke-width=".5"><title>Placa de yeso ${pl.texto} (obra; solo cálculo, no se suministra)</title></rect>`;
  const { cx, cy, r } = sec.rollo;
  for (const p of sec.piezas) {
    s += `<path d="${camino(p.contorno)}" fill="${RELLENO[p.material]}" stroke="#333" stroke-width=".45"><title>${p.nombre} (${p.material})</title></path>`;
    for (const isla of p.islas || []) s += `<path d="${camino(isla)}" fill="none" stroke="#333" stroke-width=".3"/>`;
  }
  s += `<circle cx="${cx}" cy="${Y(cy)}" r="${r}" fill="none" stroke="#1976d2" stroke-width=".5" stroke-dasharray="4 2"/>`;
  s += `<text x="${cx}" y="${Y(cy) + 4}" class="t-diam" text-anchor="middle">Ø ${n(2 * r)}</text>`;
  // cotas
  const cotaH = (x0, x1, y, txt) => `<g class="cota"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/><line x1="${x0}" y1="${y - 4}" x2="${x0}" y2="${y + 4}"/><line x1="${x1}" y1="${y - 4}" x2="${x1}" y2="${y + 4}"/><text x="${(x0 + x1) / 2}" y="${y - 3}" text-anchor="middle">${txt}</text></g>`;
  const cotaV = (y0, y1, x, txt) => `<g class="cota"><line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/><line x1="${x - 4}" y1="${y0}" x2="${x + 4}" y2="${y0}"/><line x1="${x - 4}" y1="${y1}" x2="${x + 4}" y2="${y1}"/><text x="${x + 5}" y="${(y0 + y1) / 2}" transform="rotate(90 ${x + 5} ${(y0 + y1) / 2})" text-anchor="middle">${txt}</text></g>`;
  s += cotaH(0, P, Y(0) + 26, n(P));
  s += cotaV(Y(H), Y(0), E.x1 + 18, n(H));
  if (hayRec) {                               // cotas de la envolvente con los recrecidos
    s += cotaH(E.x0, E.x1, Y(0) + 46, 'total ' + n(E.x1 - E.x0));
    s += cotaV(Y(Ht), Y(0), E.x1 + 40, 'total ' + n(Ht));
    if (rec.sup) s += cotaV(Y(Ht), Y(H), E.x1 + 18, n(rec.sup));
  }
  s += cotaH(0, sec.L, Y(cy) - 8, n(sec.L));
  s += cotaH(sec.a, sec.b, Y(0) + 12, 'abertura ' + n(sec.b - sec.a));
  s += `<text x="${E.x0}" y="${-m + 16}" class="t-lado int">INTERIOR</text><text x="${E.x1}" y="${-m + 16}" text-anchor="end" class="t-lado ext">EXTERIOR</text>`;
  return s + '</svg>';
}
