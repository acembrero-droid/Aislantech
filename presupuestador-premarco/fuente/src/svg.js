// Vistas 2D (SVG): sección de la funda con cotas y vista previa del perfil del DXF con la orientación elegida.
import { seccionLlave, piezaPrincipal as principal, posicionMuro, muroEncaje } from './geometria.js';
import { anillo } from './perfil.js';
import { avellanado } from './accesorios.js';

const n = v => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1).replace('.', ','));
const camino = (r, Y) => 'M' + r.map(([x, y]) => `${x.toFixed(3)},${Y(y).toFixed(3)}`).join('L') + 'Z';

// Tornillo autotaladrante de cabeza avellanada (90°) visto de lado, enrasado con la cara de la llave, con su avellanado
// (algo mayor que la cabeza) y el taladro de paso hasta el premarco; caña roscada y punta de broca.
// F: punto de la cara de la llave en el eje; u: dirección hacia la punta (SVG); L: largo; d: Ø nominal;
// dk: Ø de la cabeza; paso: largo del taladro de paso (hasta el premarco); rt: radio del taladro.
function tornillo(F, u, L, d, dk, paso, rt, av, k, titulo) {
  if (!(L > d)) return '';
  const ang = Math.atan2(u[1], u[0]) * 180 / Math.PI, f = v => v.toFixed(3);
  const r = d / 2, rc = d * 0.34, pr = d <= 3.5 ? 1.1 : d <= 4.2 ? 1.4 : 1.6;
  const hk = (dk - d) / 2, R = av.rA, hA = av.hA;                          // cabeza a 90°: alto = (dk − d)/2; avellanado de la llave
  const xb = L - 1.6 * d;
  const arriba = [], abajo = [];
  for (let x = hk + 0.6 * pr, i = 0; x < xb; x += pr / 2, i++) { const y = i % 2 ? rc : r; arriba.push([x, -y]); abajo.push([x + pr / 4, y]); }
  const pts = [[0, -dk / 2], [hk, -r], ...arriba, [xb, -rc], [L - 0.55 * d, -0.22 * d], [L, 0], [L - 0.55 * d, 0.22 * d], [xb, rc], ...abajo.reverse(), [hk, r], [0, dk / 2]];
  let g = `<g transform="translate(${f(F[0])} ${f(F[1])}) rotate(${f(ang)})"><title>${titulo}</title>`;
  // taladro de paso y avellanado (hueco en la llave y el EPS)
  g += `<path d="M0,${f(-R)}L${f(hA)},${f(-rt)}L${f(paso)},${f(-rt)}L${f(paso)},${f(rt)}L${f(hA)},${f(rt)}L0,${f(R)}Z" fill="#f4f6f8" stroke="#9aa3ab" stroke-width="${f(0.1 * k)}"/>`;
  g += `<path d="M${pts.map(([x, y]) => f(x) + ',' + f(y)).join('L')}Z" fill="url(#gTornillo)" stroke="#5f5012" stroke-width="${f(0.1 * k)}" stroke-linejoin="round"/>`;
  g += `<line x1="${f(hk + 0.3 * d)}" y1="0" x2="${f(xb)}" y2="0" stroke="#fff6c8" stroke-width="${f(0.16 * d)}" opacity=".5" stroke-linecap="round"/>`;
  g += `<path d="M0,${f(-0.22 * d)}L${f(0.45 * hk + 0.2)},0L0,${f(0.22 * d)}Z" fill="#5f5012" opacity=".75"/>`;   // huella Phillips
  return g + '</g>';
}

// Carpintería de ejemplo bajo el premarco (v < 0): marco de aluminio de 70 mm con rotura de puente térmico (dos
// semiperfiles unidos por pletinas de poliamida), juntas de EPDM y arranque de la hoja, semitransparente; tapajuntas
// interior; distanciador Aislantech como en el configurador de distanciadores: la placa apoya en la cara del marco hacia
// la obra, el casquillo entra en el tubo y el husillo lo recorre hasta su cara interior (placa + fondo − 0,5), con la
// llave y la cabeza del tornillo a obra Ø5,5 en ese extremo; el husillo sale 2,5 mm hasta tocar el premarco.
function carpinteriaEjemplo({ CA, uf0, uf1, xi, vP, Y, k, sec }) {
  const { g, hf, df } = CA, v0 = -g, v1 = -g - hf, f = x => x.toFixed(3), e = 1.6, hT = 28;   // pared y alto del tubo del marco
  const R = (u, v, w, h, extra = '') => `<rect x="${f(u)}" y="${f(Y(v))}" width="${f(w)}" height="${f(h)}" ${extra}/>`;
  // rectángulo en coordenadas del marco: a de 0 (interior) a 70, b de 0 (cara hacia la obra) hacia abajo
  const M = (a0, a1, b0, b1, extra) => R(uf0 + a0, v0 - b0, a1 - a0, b1 - b0, extra);
  const alu = `fill="url(#gAlu)" stroke="#6b757e" stroke-width="${f(0.22 * k)}"`, hueco = `fill="#fbfcfd" stroke="#9aa3ab" stroke-width="${f(0.15 * k)}"`;
  const pa = `fill="#3d4145" stroke="#222" stroke-width="${f(0.12 * k)}"`, epdm = `rx=".8" fill="#1d1f21"`;
  let s = `<g opacity=".6" pointer-events="none"><title>Carpintería de ejemplo: aluminio con rotura de puente térmico, marco de 70 mm</title>`;
  // hoja (arranque, cortada abajo con línea de rotura)
  const hb0 = hT + 7, hb1 = hf - 1, zz = [...Array(9)].map((_, i) => [uf0 + 8 + i * 52 / 8, v0 - hb1 + (i % 2 ? 1.4 : -1.4)]);
  s += `<path d="M${f(uf0 + 8)},${f(Y(v0 - hb0))}L${f(uf0 + 60)},${f(Y(v0 - hb0))}L${zz.reverse().map(([u, v]) => f(u) + ',' + f(Y(v))).join('L')}Z" fill="url(#gAlu)" stroke="#6b757e" stroke-width="${f(0.22 * k)}" opacity=".7"/>`;
  s += M(8 + e, 31, hb0 + e, hb1 - 2, hueco) + M(41, 60 - e, hb0 + e, hb1 - 2, hueco) + M(31, 41, hb0 + 3, hb0 + 6, pa) + M(31, 41, hb1 - 8, hb1 - 5, pa);
  s += `<text x="${f(uf0 + 34)}" y="${f(Y(v0 - hb1) - 1.5 * k)}" text-anchor="middle" style="font:600 ${f(2.3 * k)}px Arial,sans-serif" fill="#555">hoja</text>`;
  // marco: semiperfil interior, rotura de puente térmico y semiperfil exterior
  s += M(0, 30, 0, hT, alu) + M(0, 2.2, hT, hf - 6, alu) + M(23, 30, hT, hT + 4, alu);
  s += M(e, 13.4, e, hT - e, hueco) + M(15, 30 - e, e, hT - e, hueco);
  s += M(30, 46, 1.2, 4.2, pa) + M(30, 46, hT - 4.2, hT - 1.2, pa);
  s += M(46, 70, 0, hT, alu) + M(67.8, 70, hT, hT + 14, alu);
  s += M(46 + e, 70 - e, e, hT - e, hueco);
  s += M(2.2, 5, hf - 12, hf - 8, epdm) + M(65, 67.8, hT + 9, hT + 13, epdm) + M(24, 27, hT + 4, hT + 7, epdm);
  s += `<text x="${f(uf0 + 38)}" y="${f(Y(v0 - hT / 2) + 1)}" text-anchor="middle" style="font:600 ${f(2.2 * k)}px Arial,sans-serif" fill="#555">RPT</text>`;
  s += `<text x="${f(uf0 + 58)}" y="${f(Y(v1) + 4.2 * k)}" text-anchor="middle" style="font:600 ${f(2.6 * k)}px Arial,sans-serif" fill="#555">carpintería de aluminio (ejemplo)</text>`;
  s += '</g>';
  // tapajuntas interior: pletina de 6 mm sobre la cara acabada, desde el marco hasta 25 mm por encima de la junta
  const tj0 = v0 - 30, tj1 = Math.max(vP, 0) + 25;
  s += `<g opacity=".8" pointer-events="none"><title>Tapajuntas interior</title>${R(xi - 6, tj1, 6, tj1 - tj0, `rx="1" fill="url(#gPvc)" stroke="#7d868e" stroke-width="${f(0.25 * k)}"`)}</g>`;
  s += `<text x="${f(xi - 8)}" y="${f(Y((tj0 + tj1) / 2))}" transform="rotate(-90 ${f(xi - 8)} ${f(Y((tj0 + tj1) / 2))})" text-anchor="middle" style="font:600 ${f(2.4 * k)}px Arial,sans-serif" fill="#666">tapajuntas</text>`;
  // distanciador: eje bajo una pared de acero del premarco, a un lado del tornillo de la llave (en obra van en otra
  // posición de la barra; aquí se separan para verlos los dos)
  const uL = sec.ranura ? sec.ranura.centro : -99, po = sec.perfil;
  const dentro = (r, x, y) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xa, ya] = r[i], [xb, yb] = r[j]; if ((ya > y) !== (yb > y) && x < (xb - xa) * (y - ya) / (yb - ya) + xa) c = !c; } return c; };
  const acero = u => dentro(po.exterior, u, 0.5) && !po.huecos.some(h => dentro(h, u, 0.5));
  // el casquillo (Ø21,8) tiene que caber en un tubo del marco: semiperfil interior (0–30) o exterior (46–70)
  const enTubo = u => { const a = u - uf0; return (a >= 11.5 && a <= 18.5) || (a >= 57.5 && a <= 58.5); };
  const cand = []; for (let u = 1; u <= sec.D - 1; u += 0.5) if (enTubo(u) && acero(u) && acero(u - 2.5) && acero(u + 2.5)) cand.push(u);
  cand.sort((a, b) => Math.min(Math.abs(b - uL), 14) - Math.min(Math.abs(a - uL), 14) || Math.abs(a - sec.D / 2) - Math.abs(b - sec.D / 2));
  const ua = cand[0] ?? Math.min(Math.max(uf0 + 15, 1), sec.D - 1);
  const pT = 7.5, pW = 15.4, tD = 21.8, tL = 19.5, hD = 16.3, reg = g - pT;   // el husillo sale hasta tocar el premarco
  const hTop = v0 + pT + reg, hBot = v0 - hT + 0.5, hL = hTop - hBot, aD = 14.5;
  let d = `<g pointer-events="none"><title>Distanciador Aislantech (PETG-CF): placa en la cara del marco, casquillo y husillo de ${Math.round(hL)} mm regulado ${String(reg).replace('.', ',')} mm hasta el premarco</title>`;
  d += R(ua - aD / 2, v0 - hT + e, aD, e, `fill="#fff" stroke="#9aa3ab" stroke-dasharray="1 .7" stroke-width="${f(0.12 * k)}"`);              // taladro de acceso en la cara interior
  d += R(ua - tD / 2, v0 + pT, tD, tL, `fill="url(#gPetg)" stroke="#111" stroke-width="${f(0.15 * k)}"`);                          // casquillo (con la placa)
  d += R(ua - pW / 2, v0 + pT, pW, pT, `fill="none" stroke="#8d969e" stroke-dasharray=".8 .5" stroke-width="${f(0.12 * k)}"`);    // placa (40 mm a lo largo de la barra)
  d += R(ua - hD / 2, hTop, hD, hL, `fill="#4a5057" stroke="#111" stroke-width="${f(0.15 * k)}"`);                                 // husillo
  d += `<path d="${[...Array(Math.floor(hL / 2))].map((_, i) => `M${f(ua - hD / 2)},${f(Y(hTop - i * 2 - 1))}L${f(ua + hD / 2)},${f(Y(hTop - i * 2 - 2))}`).join('')}" stroke="#8d969e" stroke-width="${f(0.12 * k)}"/>`;
  d += R(ua - 5, hBot + 5, 10, 5, `fill="#2a2e33"`);                                                                                // hexágono de la llave (5 mm)
  d += `<path d="${[...Array(6)].map((_, i) => `M${f(ua - tD / 2 + i * 4)},${f(Y(v0 + pT))}l${f(-4)},${f(4)}`).join('')}" stroke="#fff" stroke-width=".25" opacity=".35"/>`;
  d += '</g>';
  // tornillo a obra Ø5,5: cabeza avellanada en el fondo del hexágono, atraviesa el husillo y entra 6 mm en el premarco
  const vh = hBot + 5, tip = Math.min((sec.H || 18) - 2, 6), L = tip - vh;
  d += tornillo([ua, Y(vh)], [0, -1], L, 5.5, 10, hTop - vh, 3, { rA: 5, hA: 2.2 }, k, `Tornillo a obra Ø5,5 × ${Math.round(L / 5) * 5} mm a través del husillo`);
  return s + d;
}

// sec: seccion(); opciones: { accesorios, relleno, mini, muro, editable }
// muro: { espesor, retranqueo, pylCapas, pylEspesor }: dibuja el muro en su posición y la placa de yeso delante.
// editable: añade tiradores (data-drag) para mover el premarco, la placa, las caras de la funda y la cola de milano.
// El SVG está en mm: x = u, y = Ht − v (ver Y). app.js convierte el arrastre con getScreenCTM().
export function svgSeccion(sec, { accesorios = null, relleno = true, mini = false, muro = null, editable = false, leyenda = !editable && !mini, eps = 'EPS grafitado', metal = 'Premarco metálico', carpinteria = false, mejora = null } = {}) {   // carpinteria: detalle de ejemplo (desactivado)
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
  // Carpintería de ejemplo (PVC de 70 mm, semitransparente) a 10 mm del premarco, con tapajuntas interior y un distanciador
  const CA = carpinteria ? { g: 10, hf: 64, df: 70 } : null;
  const uf0 = CA ? (muro ? xi : 0) : 0, uf1 = uf0 + (CA ? CA.df : 0);
  const yB = CA ? CA.g + CA.hf + 2 : 0;                // lo que baja el dibujo bajo la cara del premarco (mm)
  const xmin = Math.min(-mx, xi - 18 * k, u0 - 18 * k, CA ? uf0 - 14 * k : 0), xmax = Math.max(W + mx, muro ? Math.min(xe, W + 3 * mx) + 4 * k : 0, CA ? uf1 + 10 * k : 0);
  const hLey = leyenda ? (carpinteria ? 19 : 12) * k : 0;   // franja de la leyenda bajo las cotas
  const vb = [xmin, -m - 6 * k, xmax - xmin, Ht + 2 * m + 18 * k + hLey + yB];
  const Y = y => Ht - y;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.map(v => v.toFixed(2)).join(' ')}" class="svg-seccion svg-funda${editable ? ' editable' : ''}" role="img" aria-label="Sección de la funda" data-ht="${Ht}">`;
  s += `<defs><pattern id="tramaObra" width="${3 * k}" height="${3 * k}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${3 * k}" stroke="#c8b49c" stroke-width="${0.6 * k}"/></pattern>`
    // EPS: perlas de unos 3 mm; premarco con brillo de metal; llave en PETG con fibra de carbono; tornillo cincado
    + `<pattern id="perlasEps" width="6" height="5.2" patternUnits="userSpaceOnUse"><rect width="6" height="5.2" fill="#d9dde1"/><circle cx="1.5" cy="1.3" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="4.5" cy="3.9" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="4.5" cy="-1.3" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="1.5" cy="6.5" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="-1.5" cy="3.9" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/><circle cx="7.5" cy="1.3" r="1.45" fill="#dee2e6" stroke="#d2d7dc" stroke-width=".12"/></pattern>`
    + `<pattern id="rayadoClaro" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="1.6" stroke="#fff" stroke-width=".22" opacity=".45"/></pattern>`
    + `<pattern id="rayadoOscuro" width="1.6" height="1.6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="1.6" stroke="#1f2428" stroke-width=".2" opacity=".5"/></pattern>`
    + '<linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa6b1"/><stop offset=".45" stop-color="#6f7b86"/><stop offset="1" stop-color="#4f5961"/></linearGradient>'
    + '<linearGradient id="gPetg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5057"/><stop offset="1" stop-color="#25292d"/></linearGradient>'
    + '<linearGradient id="gTornillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f7a22"/><stop offset=".35" stop-color="#f3dd79"/><stop offset=".6" stop-color="#d8bd4a"/><stop offset="1" stop-color="#7d6a1c"/></linearGradient>'
    + '<linearGradient id="gPvc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe4e8"/></linearGradient>'
    + '<linearGradient id="gAlu" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9edf0"/><stop offset="1" stop-color="#b9c1c8"/></linearGradient>'
    + '<linearGradient id="gCarp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd3d6"/><stop offset="1" stop-color="#9aa0a6"/></linearGradient></defs>';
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
  if (!CA) s += `<rect x="0" y="${Y(0) + 1.5 * k}" width="${Math.min(P, D) * 0.9}" height="${5 * k}" rx="${0.6 * k}" fill="url(#gCarp)" stroke="#8a9096" stroke-width="${0.12 * k}" opacity=".8"><title>Carpintería (apoya en esta cara)</title></rect>`;
  const piezas = sec.funda;
  for (const poly of piezas) s += `<path d="${poly.map(r => camino(r.slice(0, -1), Y)).join('')}" fill="${relleno ? 'url(#perlasEps)' : '#e4e7ea'}" fill-rule="evenodd" stroke="#3a3f44" stroke-width="${0.25 * k}" stroke-linejoin="round"><title>Funda de EPS (una sola pieza)</title></path>`;
  for (const poly of sec.aire || []) s += `<path d="${poly.map(r => camino(r.slice(0, -1), Y)).join('')}" fill="#e3f2fd" fill-rule="evenodd" stroke="#64b5f6" stroke-dasharray="${0.8 * k} ${0.5 * k}" stroke-width="${0.15 * k}"><title>Aire: hueco sin EPS (más estrecho que ${n(sec.eMin)} mm o separado de la pieza)</title></path>`;
  s += `<path ${editable ? 'data-drag="premarco" class="arrastre"' : ''} d="${[po.exterior, ...po.huecos].map(r => camino(r, Y)).join('')}" fill="url(#gMetal)" fill-rule="evenodd" stroke="#2b3035" stroke-width="${0.18 * k}" stroke-linejoin="round"><title>Premarco metálico${editable ? ' · arrastra para moverlo respecto al muro' : ''}</title></path>`;
  const corte = !!accesorios && !mini;   // con el tornillo, la sección pasa por su eje: piezas cortadas con rayado
  if (corte) s += `<path d="${[po.exterior, ...po.huecos].map(r => camino(r, Y)).join('')}" fill="url(#rayadoOscuro)" fill-rule="evenodd" pointer-events="none"/>`;
  // zona de agarre del premarco (también sobre sus cámaras)
  if (editable) s += `<rect data-drag="premarco" class="arrastre" x="0" y="${Y(H)}" width="${D}" height="${H}" fill="transparent" pointer-events="all"><title>Premarco metálico · arrastra para moverlo respecto al muro</title></rect>`;
  const ll = accesorios ? seccionLlave(sec) : null;
  if (ll) {
    const [p0, p1] = ll.eje;
    s += `<path ${editable ? 'data-drag="ranura" class="arrastre"' : ''} d="${camino(ll.llave, Y)}" fill="url(#gPetg)" stroke="#111" stroke-width="${0.15 * k}" stroke-linejoin="round"><title>Llave en cola de milano (PETG con fibra de carbono)${editable ? ' · arrastra para mover la ranura' : ''}</title></path>`;
    if (corte) s += `<path d="${camino(ll.llave, Y)}" fill="url(#rayadoClaro)" pointer-events="none"/>`;
    // cabeza avellanada enrasada con la cara de la llave (2 mm después del inicio del eje); largo real del tornillo
    const dx = p1[0] - p0[0], dy = p1[1] - p0[1], Le = Math.hypot(dx, dy), ux = dx / Le, uy = dy / Le;
    const dT = Number(sec.ac.tornilloDiam) || 4.2, av = avellanado(sec.ac), dk = Math.min(sec.ac.cabezaDiam || 2 * dT, 2 * av.rA - 0.6);
    const paso = sec.ranura.cara === 'exterior' ? sec.P - sec.D : sec.S - sec.H;   // de la cara de la funda al premarco
    s += tornillo([p0[0] + 2 * ux, Y(p0[1] + 2 * uy)], [ux, -uy], Number(sec.ranura.tornillo) || Le, dT, dk, paso, ll.taladro, av, k,
      `Tornillo autotaladrante de cabeza avellanada Ø${dT} × ${sec.ranura.tornillo} mm, enrasado con la llave`);
  }
  if (CA) s += carpinteriaEjemplo({ CA, uf0, uf1, xi: muro ? xi : uf0, vP: muro ? vP : 0, Y, k, sec });
  // cotas
  const t = 3.2 * k, tic = 1.6 * k;
  const cotaH = (x0, x1, y, txt) => `<g class="cota"><line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}"/><line x1="${x0}" y1="${y - tic}" x2="${x0}" y2="${y + tic}"/><line x1="${x1}" y1="${y - tic}" x2="${x1}" y2="${y + tic}"/><text x="${(x0 + x1) / 2}" y="${y - 0.8 * k}" text-anchor="middle" style="font-size:${t}px">${txt}</text></g>`;
  const cotaV = (y0, y1, x, txt) => `<g class="cota"><line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}"/><line x1="${x - tic}" y1="${y0}" x2="${x + tic}" y2="${y0}"/><line x1="${x - tic}" y1="${y1}" x2="${x + tic}" y2="${y1}"/><text x="${x + 1.2 * k}" y="${(y0 + y1) / 2 + t / 3}" style="font-size:${t}px">${txt}</text></g>`;
  if (!mini) {
    s += cotaH(0, P, Y(0) + yB + 11 * k, 'P ' + n(P));
    s += cotaH(0, D, Y(0) + yB + 17 * k, 'perfil ' + n(D));
    if (sec.ext > 0) s += cotaH(D, P, Y(0) + yB + 17 * k, n(sec.ext));
    s += cotaV(Y(S), Y(0), W + 6 * k, n(S));
    s += cotaV(Y(S), Y(H), Math.min(0, sec.uInt || 0) - 6 * k, 'e ' + n(e));
    s += cotaV(Y(H), Y(0), Math.min(0, sec.uInt || 0) - 6 * k, n(H));
    const rz = sec.ranura;
    if (rz) s += rz.cara === 'exterior'
      ? cotaV(Y(rz.centro + rz.ancho / 2), Y(rz.centro - rz.ancho / 2), W + 14 * k, n(rz.ancho) + '×' + n(rz.prof))
      : cotaH(rz.centro - rz.ancho / 2, rz.centro + rz.ancho / 2, Y(S) - (accesorios ? 12 : 8) * k, 'ranura ' + n(rz.ancho) + '×' + n(rz.prof));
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
  if (!mini && u0 < 0) s += cotaH(u0, 0, Y(0) + yB + 11 * k, 'relleno ' + n(-u0));   // EPS entre la cara acabada y el premarco
  if (leyenda && ll) s += `<text x="${W / 2}" y="${Y(Ht) - (muro ? 6.5 * k : m + 6.5 * k)}" style="font:italic 600 ${2.8 * k}px Arial,sans-serif" text-anchor="middle" fill="#555">Sección por el eje del tornillo</text>`;
  if (mejora && mejora.sin > 0 && mejora.con >= 0) {   // mejora térmica con la funda (Aislantherm v2)
    const pc = Math.round((1 - mejora.con / mejora.sin) * 100), d3 = v => v.toFixed(3).replace('.', ',');
    const bw = 70 * k, bh = 13 * k, bx = xmax - bw - 3 * k, by = -m - 5 * k;
    s += `<g><rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="${1.5 * k}" fill="#fffbe6" stroke="#EDD00E" stroke-width="${0.5 * k}"/>`
      + `<text x="${bx + 3 * k}" y="${by + 6.2 * k}" style="font:800 ${5 * k}px Arial,sans-serif" fill="#2e7d32">−${pc} %</text>`
      + `<text x="${bx + 22 * k}" y="${by + 5 * k}" style="font:700 ${2.6 * k}px Arial,sans-serif" fill="#3a3a3a">de puente térmico con la funda</text>`
      + `<text x="${bx + 22 * k}" y="${by + 8.6 * k}" style="font:${2.4 * k}px Arial,sans-serif" fill="#555">Ψ sin funda ${d3(mejora.sin)} → con funda ${d3(mejora.con)}</text>`
      + `<text x="${bx + 22 * k}" y="${by + 11.6 * k}" style="font:${2.1 * k}px Arial,sans-serif" fill="#777">W/(m·K) · cálculo Aislantherm v2</text></g>`;
  }
  if (leyenda) {
    const yl = Y(0) + yB + 24 * k, tl = 2.9 * k, items = [['url(#perlasEps)', '#3a3f44', eps], ['url(#gMetal)', '#2b3035', metal],
      ...(ll ? [['url(#gPetg)', '#111', 'Llave PETG-CF'], ['url(#gTornillo)', '#6d5a12', `Tornillo Ø${String(sec.ac.tornilloDiam).replace('.', ',')} × ${sec.ranura.tornillo}`]] : []),
      ...(muro ? [['url(#tramaObra)', '#a38b6d', 'Muro']] : [])];
    if (CA) items.push(['url(#gAlu)', '#6b757e', 'Carpintería de aluminio (ejemplo)'], ['url(#gPetg)', '#111', 'Distanciador PETG-CF'], ['url(#gTornillo)', '#6d5a12', 'Tornillo Ø5,5 a obra']);
    const porFila = items.length > 5 ? Math.ceil(items.length / 2) : items.length, paso = (xmax - xmin - 8 * k) / porFila;
    items.forEach(([fill, st, txt], j) => {
      const i = j % porFila, yl2 = yl + Math.floor(j / porFila) * 6.5 * k;
      const x = xmin + 4 * k + i * paso;
      s += `<rect x="${x}" y="${yl2 - tl}" width="${4 * k}" height="${tl * 1.1}" rx="${0.4 * k}" fill="${fill}" stroke="${st}" stroke-width="${0.15 * k}"/><text x="${x + 5.2 * k}" y="${yl2 - 0.15 * tl}" style="font:600 ${tl}px Arial,sans-serif" fill="#444">${txt}</text>`;
    });
  }
  s += `<text x="${xmin + 4 * k}" y="${Y(S / 2)}" class="t-lado int" style="font-size:${3.4 * k}px" transform="rotate(-90 ${xmin + 6 * k} ${Y(S / 2)})" text-anchor="middle">INTERIOR</text>`;
  s += `<text x="${xmax - 4 * k}" y="${Y(S / 2)}" class="t-lado ext" style="font-size:${3.4 * k}px" transform="rotate(90 ${xmax - 6 * k} ${Y(S / 2)})" text-anchor="middle">EXTERIOR</text>`;
  s += `<text x="${muro ? (xw + Math.min(xe, xmax)) / 2 : W / 2}" y="${Y(Ht) - (muro ? 1.5 * k : m + 1.5 * k)}" style="font:700 ${3 * k}px Arial,sans-serif;letter-spacing:.08em" text-anchor="middle" fill="#8d6e63">${muro ? 'MURO' : 'OBRA'}</text>`;
  if (!CA) s += `<text x="${Math.min(P, D) * 0.45}" y="${Y(0) + 5.4 * k}" style="font:${2.6 * k}px Arial,sans-serif" text-anchor="middle" fill="#555">carpintería</text>`;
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
