// Vistas 2D (SVG): sección de la funda con cotas y vista previa del perfil del DXF con la orientación elegida.
import { seccionLlave, piezaPrincipal as principal } from './geometria.js';
import { anillo } from './perfil.js';

const n = v => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1).replace('.', ','));
const camino = (r, Y) => 'M' + r.map(([x, y]) => `${x.toFixed(3)},${Y(y).toFixed(3)}`).join('L') + 'Z';

// sec: seccion(); po: perfil orientado; opciones: { accesorios, relleno, mini }
export function svgSeccion(sec, { accesorios = null, relleno = true, mini = false } = {}) {
  const { P, S, D, H, e } = sec, po = sec.perfil;
  const ac = 0;
  const W = P + ac, Ht = S + ac, k = Math.max(W, Ht) / 100;          // k: escala de textos y márgenes
  const m = 14 * k, mx = 30 * k;
  const vb = [-mx, -m - 6 * k, W + 2 * mx, Ht + 2 * m + 18 * k];
  const Y = y => Ht - y;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(v => v.toFixed(2)).join(' ')}" class="svg-seccion svg-funda" role="img" aria-label="Sección de la funda">`;
  s += `<defs><pattern id="tramaObra" width="${3 * k}" height="${3 * k}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3 * k}" stroke="#c8b49c" stroke-width="${0.6 * k}"/></pattern></defs>`;
  // obra (indicativa) y carpintería
  s += `<rect x="${-mx * 0.6}" y="${Y(Ht) - m}" width="${W + mx * 1.2}" height="${m - 2 * k}" fill="url(#tramaObra)"><title>Obra (muro)</title></rect>`;
  s += `<rect x="0" y="${Y(0) + 1.5 * k}" width="${Math.min(P, D) * 0.9}" height="${5 * k}" fill="#9aa0a6" opacity=".45"><title>Carpintería (apoya en esta cara)</title></rect>`;
  const piezas = relleno ? sec.funda : principal(sec.funda);
  for (const poly of piezas) s += `<path d="${poly.map(r => camino(r.slice(0, -1), Y)).join('')}" fill="#e4e7ea" fill-rule="evenodd" stroke="#333" stroke-width="${0.25 * k}"><title>Funda de EPS</title></path>`;
  s += `<path d="${[po.exterior, ...po.huecos].map(r => camino(r, Y)).join('')}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${0.15 * k}"><title>Premarco de acero</title></path>`;
  const ll = accesorios ? seccionLlave(sec) : null;
  if (ll) {
    const [p0, p1] = ll.eje;
    s += `<line x1="${p0[0]}" y1="${Y(p0[1])}" x2="${p1[0]}" y2="${Y(p1[1])}" stroke="#1b5e20" stroke-width="${ll.taladro * 0.8}" stroke-linecap="round" opacity=".55"><title>Tornillo autotaladrante Ø${sec.ac.tornilloDiam} × ${sec.ranura.tornillo} mm</title></line>`;
    s += `<path d="${camino(ll.casquillo, Y)}" fill="#c98a55" opacity=".9" stroke="#7a4a22" stroke-width="${0.12 * k}"><title>Casquillo de tope (apoya en el acero)</title></path>`;
    s += `<path d="${camino(ll.llave, Y)}" fill="#c98a55" stroke="#7a4a22" stroke-width="${0.15 * k}"><title>Llave de la escuadra / fijación, enrasada en la ranura</title></path>`;
  }
  // cotas
  const t = 3.2 * k, tic = 1.6 * k;
  const cotaH = (x0, x1, y, txt) => `<g class="cota"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/><line x1="${x0}" y1="${y - tic}" x2="${x0}" y2="${y + tic}"/><line x1="${x1}" y1="${y - tic}" x2="${x1}" y2="${y + tic}"/><text x="${(x0 + x1) / 2}" y="${y - 0.8 * k}" text-anchor="middle" style="font-size:${t}px">${txt}</text></g>`;
  const cotaV = (y0, y1, x, txt) => `<g class="cota"><line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/><line x1="${x - tic}" y1="${y0}" x2="${x + tic}" y2="${y0}"/><line x1="${x - tic}" y1="${y1}" x2="${x + tic}" y2="${y1}"/><text x="${x + 1.2 * k}" y="${(y0 + y1) / 2 + t / 3}" style="font-size:${t}px">${txt}</text></g>`;
  if (!mini) {
    s += cotaH(0, P, Y(0) + 11 * k, 'P ' + n(P));
    s += cotaH(0, D, Y(0) + 17 * k, 'perfil ' + n(D));
    if (sec.ext > 0) s += cotaH(D, P, Y(S) - 3 * k - ac, n(sec.ext));
    s += cotaV(Y(S), Y(0), W + 6 * k, n(S));
    s += cotaV(Y(S), Y(H), -6 * k, 'e ' + n(e));
    s += cotaV(Y(H), Y(0), -6 * k, n(H));
    const rz = sec.ranura;
    if (rz) s += rz.cara === 'exterior'
      ? cotaV(Y(rz.centro + rz.ancho / 2), Y(rz.centro - rz.ancho / 2), W + 14 * k, n(rz.ancho) + '×' + n(rz.prof))
      : cotaH(rz.centro - rz.ancho / 2, rz.centro + rz.ancho / 2, Y(S) - 8 * k, 'ranura ' + n(rz.ancho) + '×' + n(rz.prof));
  }
  s += `<text x="${-mx + 2 * k}" y="${Y(S / 2)}" class="t-lado int" style="font-size:${3.4 * k}px" transform="rotate(-90 ${-mx + 4 * k} ${Y(S / 2)})" text-anchor="middle">INTERIOR</text>`;
  s += `<text x="${W + mx - 2 * k}" y="${Y(S / 2)}" class="t-lado ext" style="font-size:${3.4 * k}px" transform="rotate(90 ${W + mx - 4 * k} ${Y(S / 2)})" text-anchor="middle">EXTERIOR</text>`;
  s += `<text x="${W / 2}" y="${Y(Ht) - m - 1.5 * k}" style="font-size:${3 * k}px" text-anchor="middle" fill="#8d6e63">OBRA</text>`;
  s += `<text x="${Math.min(P, D) * 0.45}" y="${Y(0) + 5.4 * k}" style="font-size:${2.6 * k}px" text-anchor="middle" fill="#555">carpintería</text>`;
  return s + '</svg>';
}

// Vista previa del perfil tal como viene en el DXF, con la cara interior (rojo) y la de carpintería (azul) marcadas.
export function svgPerfilDXF(perfil, { ladoInt = 'L', ladoCarp = 'B' } = {}) {
  const rings = perfil.loops.map(anillo);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  rings.forEach(r => r.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }));
  const w = x1 - x0, h = y1 - y0, k = Math.max(w, h) / 100, m = 12 * k;
  const Y = y => y1 - y + y0;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(x0 - m).toFixed(3)} ${(y0 - m).toFixed(3)} ${(w + 2 * m).toFixed(3)} ${(h + 2 * m).toFixed(3)}" class="svg-perfil" role="img" aria-label="Perfil del DXF">`;
  s += `<path d="${rings.map(r => camino(r, Y)).join('')}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${0.2 * k}"/>`;
  const lado = (l, color, txt) => {
    const g = 4 * k, ln = { L: [x0 - g, y0, x0 - g, y1], R: [x1 + g, y0, x1 + g, y1], T: [x0, y0 - g, x1, y0 - g], B: [x0, y1 + g, x1, y1 + g] }[l];
    if (!ln) return '';
    const [a, b, c, d] = ln, tx = (a + c) / 2, ty = (b + d) / 2, rot = l === 'L' || l === 'R' ? (l === 'L' ? -90 : 90) : 0;
    const off = { L: [-3 * k, 0], R: [3 * k, 0], T: [0, -2.4 * k], B: [0, 4.6 * k] }[l];
    return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${1.6 * k}" stroke-linecap="round"/><text x="${tx + off[0]}" y="${ty + off[1]}" fill="${color}" style="font-size:${3.6 * k}px" font-weight="700" text-anchor="middle" transform="rotate(${rot} ${tx + off[0]} ${ty + off[1]})">${txt}</text>`;
  };
  s += lado(ladoInt, '#d32f2f', 'INTERIOR') + lado(ladoCarp, '#1976d2', 'CARPINTERÍA');
  return s + '</svg>';
}
