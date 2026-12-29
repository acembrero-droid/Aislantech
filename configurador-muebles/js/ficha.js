// Dibujos SVG: plano de una pieza y planchas de corte.
import { rectRanura } from './modelo.js';
import { ladoReal, norma, letraCanto } from './despiece.js';
export const COLOR_TAL = { confirmat: '#d32f2f', tirafondo: '#e65100', perno: '#6a1b9a', 'excéntrica': '#6a1b9a', espiga: '#8e24aa', soporte: '#2e7d32', cazoleta: '#1565c0', 'base bisagra': '#1976d2', 'guía': '#00838f', tirador: '#5d4037', 'uñero': '#5d4037', cable: '#f9a825' };
const n1 = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
export function svgPieza(p, dec, corto = false) {
  const nm = norma(p, dec), k = 620 / Math.max(p.U, p.V * 1.15), W = p.U * k, H = p.V * k, m = 62, y = v => m + H - v * k, x = u => m + u * k, o = [];
  o.push(`<rect x="${m}" y="${m}" width="${W}" height="${H}" fill="${dec.color}" fill-opacity=".45" stroke="#333"/>`);
  if (dec.veta) { const cx = m + W / 2, cy = m + H / 2, l = Math.min(W, H) * .32; o.push(p.veta === 'u' ? `<path class="veta" d="M${cx - l} ${cy}H${cx + l}m-9 -6l9 6l-9 6M${cx - l + 9} ${cy - 6}l-9 6l9 6"/>` : `<path class="veta" d="M${cx} ${cy - l}V${cy + l}m-6 -9l6 9l6 -9M${cx - 6} ${cy - l + 9}l6 -9l6 9"/>`); }
  for (const r of p.ranuras) { const [u, v, a, b] = rectRanura(p, r); o.push(`<rect x="${x(u)}" y="${y(v + b)}" width="${a * k}" height="${b * k}" class="ranura ${r.cara > 0 ? '' : 'b'}"><title>${{ led: 'Ranura para LED', cable: 'Canal de cable' }[r.tipo] || 'Ranura'} ${n1(r.ancho)} × ${r.prof} mm, cara ${r.cara > 0 ? 'A' : 'B'}</title></rect>`); }
  for (const h of p.taladros) o.push(`<circle cx="${x(h.u)}" cy="${y(h.v)}" r="${Math.max(2.4, h.d * k / 2)}" stroke="${COLOR_TAL[h.tipo]}" fill="${h.pasante ? COLOR_TAL[h.tipo] : '#fff'}" ${!h.pasante && h.cara < 0 ? 'stroke-dasharray="2 1.5"' : ''}><title>${h.tipo} Ø${h.d} ${h.pasante ? 'pasante' : `prof. ${h.prof}, cara ${h.cara > 0 ? 'A' : 'B'}`} · u ${n1(h.u)}, v ${n1(h.v)}</title></circle>`);
  for (const h of p.cantosTal) { const l = Math.max(7, h.prof * k), c = COLOR_TAL[h.tipo], [a, b, dx, dy] = h.lado === 'u0' ? [m, y(h.s), l, 0] : h.lado === 'u1' ? [m + W, y(h.s), -l, 0] : h.lado === 'v0' ? [x(h.s), m + H, 0, -l] : [x(h.s), m, 0, l]; o.push(`<path d="M${a} ${b}l${dx} ${dy}" stroke="${c}" stroke-width="2"><title>${h.tipo} en canto Ø${h.d} prof. ${n1(h.prof)} · a ${n1(h.s)}</title></path>`); }
  const eti = l => { const c = nm.codigoDe[l]; return corto ? letraCanto(c, nm.eje === 'u' ? { largo: p.U, ancho: p.V } : { largo: p.V, ancho: p.U }) : c; };
  const lado = { u0: [m - 9, m, 7, H, m - 34, m + H / 2], u1: [m + W + 2, m, 7, H, m + W + 34, m + H / 2], v0: [m, m + H + 2, W, 7, m + W / 2, m + H + 30], v1: [m, m - 9, W, 7, m + W / 2, m - 24] };
  for (const [l, [a, b, w, h, tx, ty]] of Object.entries(lado)) {
    const si = p.cantos.includes(l), t = `Canto ${corto ? (eti(l) === 'L' ? 'largo' : 'corto') : eti(l)} (${ladoReal(p, l)}): ${si ? 'canteado' : 'sin cantear'}`;
    o.push(`<g class="canto ${si ? 'si' : ''}" data-canto="${l}" tabindex="0" role="button" aria-pressed="${si}" aria-label="${t}"><title>${t}. Pulsa para cambiarlo.</title><rect x="${a - (w < h ? 9 : 0)}" y="${b - (w < h ? 0 : 9)}" width="${w < h ? 25 : w}" height="${w < h ? h : 25}" fill="transparent"/><rect class="tira" x="${a}" y="${b}" width="${w}" height="${h}"/><text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle">${eti(l)}</text></g>`);
  }
  return `<svg viewBox="0 0 ${W + 2 * m} ${H + 2 * m}" class="plano" role="group" aria-label="Plano de ${p.nombre}">${o.join('')}<text x="${m + W / 2}" y="${m + H + 50}" text-anchor="middle" class="cota">${n1(p.U)}</text><text transform="translate(${m - 52} ${m + H / 2}) rotate(-90)" text-anchor="middle" class="cota">${n1(p.V)}</text></svg>`;
}
export function svgPlancha(pl, mat, refilo) {
  refilo = pl.refilo ?? refilo; const [L, A] = pl.formato, o = [`<rect width="${L}" height="${A}" fill="#e6e0d6"/>`];
  for (const q of pl.piezas) {
    const g = Math.min(q.l / Math.max(5.2, q.fila.ref.length * .95), q.a / 1.9, 70);
    o.push(`<g data-pieza="${q.p.id}" class="pz"><title>${q.fila.ref} ${q.p.nombre}: corte ${n1(q.l)} × ${n1(q.a)}</title><rect x="${refilo + q.x}" y="${refilo + q.y}" width="${q.l}" height="${q.a}" fill="${mat.dec.color}"/><text x="${refilo + q.x + q.l / 2}" y="${refilo + q.y + q.a / 2 - (g > 24 && q.a > g * 2.4 ? g * .5 : 0)}" font-size="${g}">${q.fila.ref}</text>${g > 24 && q.a > g * 2.4 ? `<text x="${refilo + q.x + q.l / 2}" y="${refilo + q.y + q.a / 2 + g * .6}" font-size="${g * .7}">${n1(q.l)}×${n1(q.a)}</text>` : ''}</g>`);
  }
  return `<svg viewBox="-8 -8 ${L + 16} ${A + 16}" class="plancha" role="img" aria-label="${pl.retal ? 'Retal' : 'Plancha'} de ${L} × ${A} mm con ${pl.piezas.length} piezas">${o.join('')}</svg>`;
}
/** Alzado del mueble en miniatura, para reconocer cada línea del presupuesto. */
export function svgFrente(res, cat, abierto = false) {
  const { W, H } = res, ps = res.piezas.filter(p => !(abierto && /^(puerta|frente)$/.test(p.grupo))).sort((a, b) => a.pos[2] + a.dim[2] - b.pos[2] - b.dim[2]);
  const t = res.accesorios.filter(a => a.t === 'tirador' && !abierto).map(a => { const [A, B = A] = a.pts; return `<path d="M${A[0]} ${H - A[1]}L${B[0]} ${H - B[1]}" stroke="#222" stroke-width="16" stroke-linecap="round"/>`; }).join('');
  const u = abierto ? '' : res.accesorios.filter(a => a.t === 'unero').map(a => `<circle cx="${a.x}" cy="${H - a.y}" r="${a.d / 2}" fill="#222"/>`).join('');
  return `<svg viewBox="-20 -20 ${W + 40} ${H + 40}" class="mini" role="img" aria-label="Alzado del armario"><g stroke="#555" stroke-width="7">${ps.map(p => `<rect x="${p.pos[0]}" y="${H - p.pos[1] - p.dim[1]}" width="${p.dim[0]}" height="${p.dim[1]}" fill="${cat.find(d => d.id === p.dec).color}"/>`).join('')}</g>${t}${u}</svg>`;
}
