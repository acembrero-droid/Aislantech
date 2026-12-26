// Vistas 2D (SVG): sección de la funda con cotas y vista previa del perfil del DXF con la orientación elegida.
import { seccionLlave, piezaPrincipal as principal, posicionMuro, muroEncaje } from './geometria.js';
import { anillo } from './perfil.js';

const n = v => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1).replace('.', ','));
const camino = (r, Y) => 'M' + r.map(([x, y]) => `${x.toFixed(3)},${Y(y).toFixed(3)}`).join('L') + 'Z';

// sec: seccion(); opciones: { accesorios, relleno, mini, muro, editable }
// muro: { espesor, retranqueo, pylCapas, pylEspesor }: dibuja el muro en su posición y la placa de yeso delante.
// editable: añade tiradores (data-drag) para mover el premarco, la placa, las caras de la funda y la cola de milano.
// El SVG está en mm: x = u, y = Ht − v (ver Y). app.js convierte el arrastre con getScreenCTM().
export function svgSeccion(sec, { accesorios = null, relleno = true, mini = false, muro = null, editable = false } = {}) {
  const { P, S, D, H, e } = sec, po = sec.perfil;
  const ac = 0;
  const off = muro ? Number(muro.retranqueo) || 0 : 0, tp = muro ? (Number(muro.pylCapas) || 0) * (Number(muro.pylEspesor) || 0) : 0;
  const pm = muro ? posicionMuro(muro, S) : { cam: 0, vP: S };
  const cam = pm.cam, vP = pm.vP;
  const xw = -off, xc = xw - cam, xi = xc - tp, xe = muro ? muro.espesor - off : P;   // muro, cámara, cara acabada
  const u0 = Math.min(0, ...sec.funda.flatMap(p => p[0].map(q => q[0])));                // cara interior real de la funda (EPS)
  const W = P + ac, k = Math.max(W, S) / 100;          // k: escala de textos y márgenes
  const hObra = muro ? 26 * k : 0;                     // franja de muro dibujada sobre la cara de obra
  const Ht = S + ac + hObra;
  const m = 14 * k, mx = 30 * k;
  const xmin = Math.min(-mx, xi - 18 * k, u0 - 18 * k), xmax = Math.max(W + mx, muro ? Math.min(xe, W + 3 * mx) + 4 * k : 0);
  const vb = [xmin, -m - 6 * k, xmax - xmin, Ht + 2 * m + 18 * k];
  const Y = y => Ht - y;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(v => v.toFixed(2)).join(' ')}" class="svg-seccion svg-funda${editable ? ' editable' : ''}" role="img" aria-label="Sección de la funda" data-ht="${Ht}">`;
  s += `<defs><pattern id="tramaObra" width="${3 * k}" height="${3 * k}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3 * k}" stroke="#c8b49c" stroke-width="${0.6 * k}"/></pattern></defs>`;
  // obra y carpintería
  if (muro) {
    const x1 = Math.min(xe, xmax - 2 * k);
    // muro hasta la cara de la carpintería, con el encaje del premarco y la funda
    const mp = muroEncaje({ xw, xe: x1, uInt: sec.uInt || 0, P, S, sube: sec.sube, vTop: S + hObra });
    s += `<g ${editable ? 'data-drag="muro" class="arrastre"' : ''}><path d="${mp.map(poly => poly.map(r => camino(r.slice(0, -1), Y)).join('')).join('')}" fill="url(#tramaObra)" fill-rule="evenodd" stroke="#a38b6d" stroke-width="${0.2 * k}"><title>Muro (${muro.espesor} mm) con el encaje del premarco${editable ? ' · arrastra para mover el premarco respecto al muro' : ''}</title></path>`;
    s += '</g>';
    const vC = Math.min(xw <= 0 ? Math.max(0, vP) : Math.max(S, vP), S + hObra);
    if (cam > 0) s += `<rect x="${xc}" y="${Y(S + hObra)}" width="${cam}" height="${S + hObra - vC}" fill="#fafafa" stroke="#bdbdbd" stroke-dasharray="${k} ${0.6 * k}" stroke-width="${0.15 * k}"><title>Cámara del trasdosado ${n(cam)} mm (aire)</title></rect>`;
    if (tp > 0) s += `<g ${editable ? 'data-drag="pyl" class="arrastre"' : ''}><rect x="${xi}" y="${Y(S + hObra)}" width="${tp}" height="${Math.max(0.5 * k, S + hObra - Math.min(vP, S + hObra - 0.5 * k))}" fill="#eadfc6" stroke="#7d7462" stroke-width="${0.25 * k}"><title>Placa de yeso ${muro.pylCapas} × ${String(muro.pylEspesor).replace('.', ',')} mm${editable ? ' · arrastra: ←→ separación al muro, ↑↓ borde de la placa' : ''}</title></rect>`
      + (muro.pylCapas > 1 ? `<line x1="${xi + tp / 2}" y1="${Y(S + hObra)}" x2="${xi + tp / 2}" y2="${Y(Math.min(vP, S + hObra))}" stroke="#9e9e9e" stroke-width="${0.12 * k}"/>` : '') + '</g>';
  } else s += `<rect x="${-mx * 0.6}" y="${Y(Ht) - m}" width="${W + mx * 1.2}" height="${m - 2 * k}" fill="url(#tramaObra)"><title>Obra (muro)</title></rect>`;
  s += `<rect x="0" y="${Y(0) + 1.5 * k}" width="${Math.min(P, D) * 0.9}" height="${5 * k}" fill="#9aa0a6" opacity=".45"><title>Carpintería (apoya en esta cara)</title></rect>`;
  const piezas = sec.funda;
  for (const poly of piezas) s += `<path d="${poly.map(r => camino(r.slice(0, -1), Y)).join('')}" fill="#e4e7ea" fill-rule="evenodd" stroke="#333" stroke-width="${0.25 * k}"><title>Funda de EPS (una sola pieza)</title></path>`;
  for (const poly of sec.aire || []) s += `<path d="${poly.map(r => camino(r.slice(0, -1), Y)).join('')}" fill="#e3f2fd" fill-rule="evenodd" stroke="#64b5f6" stroke-dasharray="${0.8 * k} ${0.5 * k}" stroke-width="${0.15 * k}"><title>Aire: hueco sin EPS (más estrecho que ${n(sec.eMin)} mm o separado de la pieza)</title></path>`;
  s += `<path ${editable ? 'data-drag="premarco" class="arrastre"' : ''} d="${[po.exterior, ...po.huecos].map(r => camino(r, Y)).join('')}" fill="#6f7b86" fill-rule="evenodd" stroke="#222" stroke-width="${0.15 * k}"><title>Premarco metálico${editable ? ' · arrastra para moverlo respecto al muro' : ''}</title></path>`;
  // zona de agarre del premarco (también sobre sus cámaras)
  if (editable) s += `<rect data-drag="premarco" class="arrastre" x="0" y="${Y(H)}" width="${D}" height="${H}" fill="transparent" pointer-events="all"><title>Premarco metálico · arrastra para moverlo respecto al muro</title></rect>`;
  const ll = accesorios ? seccionLlave(sec) : null;
  if (ll) {
    const [p0, p1] = ll.eje;
    s += `<line x1="${p0[0]}" y1="${Y(p0[1])}" x2="${p1[0]}" y2="${Y(p1[1])}" stroke="#1b5e20" stroke-width="${ll.taladro * 0.8}" stroke-linecap="round" opacity=".55"><title>Tornillo autotaladrante Ø${sec.ac.tornilloDiam} × ${sec.ranura.tornillo} mm</title></line>`;
    s += `<path ${editable ? 'data-drag="ranura" class="arrastre"' : ''} d="${camino(ll.llave, Y)}" fill="#c98a55" stroke="#7a4a22" stroke-width="${0.15 * k}"><title>Llave en cola de milano${editable ? ' · arrastra para mover la ranura' : ''}</title></path>`;
  }
  // cotas
  const t = 3.2 * k, tic = 1.6 * k;
  const cotaH = (x0, x1, y, txt) => `<g class="cota"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/><line x1="${x0}" y1="${y - tic}" x2="${x0}" y2="${y + tic}"/><line x1="${x1}" y1="${y - tic}" x2="${x1}" y2="${y + tic}"/><text x="${(x0 + x1) / 2}" y="${y - 0.8 * k}" text-anchor="middle" style="font-size:${t}px">${txt}</text></g>`;
  const cotaV = (y0, y1, x, txt) => `<g class="cota"><line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/><line x1="${x - tic}" y1="${y0}" x2="${x + tic}" y2="${y0}"/><line x1="${x - tic}" y1="${y1}" x2="${x + tic}" y2="${y1}"/><text x="${x + 1.2 * k}" y="${(y0 + y1) / 2 + t / 3}" style="font-size:${t}px">${txt}</text></g>`;
  if (!mini) {
    s += cotaH(0, P, Y(0) + 11 * k, 'P ' + n(P));
    s += cotaH(0, D, Y(0) + 17 * k, 'perfil ' + n(D));
    if (sec.ext > 0) s += cotaH(D, P, Y(0) + 17 * k, n(sec.ext));
    s += cotaV(Y(S), Y(0), W + 6 * k, n(S));
    s += cotaV(Y(S), Y(H), Math.min(0, sec.uInt || 0) - 6 * k, 'e ' + n(e));
    s += cotaV(Y(H), Y(0), Math.min(0, sec.uInt || 0) - 6 * k, n(H));
    const rz = sec.ranura;
    if (rz) s += rz.cara === 'exterior'
      ? cotaV(Y(rz.centro + rz.ancho / 2), Y(rz.centro - rz.ancho / 2), W + 14 * k, n(rz.ancho) + '×' + n(rz.prof))
      : cotaH(rz.centro - rz.ancho / 2, rz.centro + rz.ancho / 2, Y(S) - 8 * k, 'ranura ' + n(rz.ancho) + '×' + n(rz.prof));
  }
  if (editable) {
    // tiradores de las caras de la funda: exterior (P) y de obra (e)
    const tir = (x, y, w, h, tipo, txt) => `<rect data-drag="${tipo}" class="arrastre tirador" x="${x}" y="${y}" width="${w}" height="${h}" rx="${0.8 * k}" fill="#1976d2" opacity=".55"><title>${txt}</title></rect>`;
    s += tir(P - 0.9 * k, Y(S * 0.62), 1.8 * k, S * 0.24, 'P', 'Arrastra para cambiar la profundidad P');
    s += tir(P * 0.62, Y(S) - 0.9 * k, P * 0.24, 1.8 * k, 'e', 'Arrastra para cambiar el grosor en la cara de obra e');
  }
  if (muro && !mini && Math.abs(off) > 0.05 && !(u0 < 0)) {
    const yc = Y(S) + 4 * k;
    s += `<g class="cota"><line x1="${xw}" y1="${yc}" x2="0" y2="${yc}"/><text x="${Math.min(xw, 0) - 1 * k}" y="${yc + t / 3}" text-anchor="end" style="font-size:${t}px">${off > 0 ? '+' : '−'}${n(Math.abs(off))}</text></g>`;
  }
  if (!mini && u0 < 0) s += cotaH(u0, 0, Y(0) + 11 * k, 'relleno ' + n(-u0));   // EPS entre la cara acabada y el premarco
  s += `<text x="${xmin + 4 * k}" y="${Y(S / 2)}" class="t-lado int" style="font-size:${3.4 * k}px" transform="rotate(-90 ${xmin + 6 * k} ${Y(S / 2)})" text-anchor="middle">INTERIOR</text>`;
  s += `<text x="${xmax - 4 * k}" y="${Y(S / 2)}" class="t-lado ext" style="font-size:${3.4 * k}px" transform="rotate(90 ${xmax - 6 * k} ${Y(S / 2)})" text-anchor="middle">EXTERIOR</text>`;
  s += `<text x="${muro ? (xw + Math.min(xe, xmax)) / 2 : W / 2}" y="${Y(Ht) - (muro ? 1.5 * k : m + 1.5 * k)}" style="font-size:${3 * k}px" text-anchor="middle" fill="#8d6e63">${muro ? 'MURO' : 'OBRA'}</text>`;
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
