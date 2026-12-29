// Trozos de interfaz que comparten el configurador y el presupuesto.
import { mm } from './modelo.js';
import { svgPlancha } from './ficha.js';
import { ladoReal, CODIGOS } from './despiece.js';

export const eur = v => v.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
export const num = v => mm(v).toLocaleString('es-ES', { useGrouping: false });
export const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
/** Base, IVA y total redondeados al céntimo uno a uno, para que la suma impresa cuadre. */
export function totales(total, iva) { const b = Math.round(total * 100), i = Math.round(b * iva); return { base: b / 100, iva: i / 100, total: (b + i) / 100 }; }
const g1 = v => String(v).replace('.', ',');
export function bajar(nombre, datos, tipo) { const a = document.createElement('a'); a.href = datos.startsWith?.('data:') ? datos : URL.createObjectURL(new Blob([datos], { type: tipo })); a.download = nombre; a.click(); if (a.href.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
export const htmlFalta = C => `<b>No es el precio del mueble acabado.</b> Falta sumar: ${C.sinPrecio.map(esc).join(', ')}. Ponlos en «Ajustes del taller».`;
export function htmlCorte(mats, tar) {
  return mats.map(m => m.error ? `<h3>${m.dec.nombre} ${m.grueso} mm</h3><p class="av error">Hay piezas que no caben en las planchas disponibles.</p>` : `<h3>${m.dec.nombre} ${g1(m.grueso)} mm</h3><p class="muted">${m.formatos.map(f => `${f.n} ${f.retal ? 'retal' : 'plancha'}${f.n > 1 ? (f.retal ? 'es' : 's') : ''} de ${f.formato.join(' × ')} mm${f.plazo ? ` (disponibilidad: ${f.plazo})` : ''}`).join(' + ')} · aprovechamiento ${Math.round(m.uso * 100)} %</p><div class="planchas">${m.planchas.map(p => `<figure><figcaption>${p.rot}${p.retal ? ` · ${p.formato.join(' × ')}${p.retal.sitio ? ` · ${esc(p.retal.sitio)}` : ''}` : ''}</figcaption>${svgPlancha(p, m, tar.refilo)}</figure>`).join('')}</div>`).join('');
}
export function htmlPrecio(mats, cants, C, aj, tar) {
  const f = (a, b, c, d = '') => `<tr class="${d}"><td>${a}</td><td class="num">${b}</td><td class="num">${c}</td></tr>`;
  return mats.filter(m => !m.error).flatMap(m => m.formatos.map(q => f(`${m.dec.nombre} ${g1(m.grueso)} mm, ${q.retal ? 'retal' : 'plancha'} ${q.formato.join(' × ')}`, `${q.n} × ${eur(q.eur)}`, eur(q.n * q.eur)))).join('')
    + cants.map(c => f(`Canto PVC ${c.dec.nombre}${c.tramo === 'grueso' ? ' ancho' : ''} <small>${c.eur == null ? '' : c.pegado ? '(pegado incluido)' : '(solo material)'}</small>`, `${c.ml.toLocaleString('es-ES', { maximumFractionDigits: 1 })} m × ${c.eur == null ? '?' : eur(c.eur)}`, c.coste == null ? 'sin precio' : eur(c.coste))).join('')
    + (C.corte ? f(`Corte en seccionadora <small>(mínimo, hasta ${tar.cortesIncluidos} cortes por plancha)</small>`, `${C.corte / tar.cortePlancha} × ${eur(tar.cortePlancha)}`, eur(C.corte)) : '')
    + (aj.dto && C.tableros ? f('Tu descuento en tableros', `${num(aj.dto)} %`, eur(C.tableros - C.tableros / (1 - aj.dto / 100))) : '')
    + (C.pegado ? f('Pegado de canto', `${eur(aj.pegado)}/m`, eur(C.pegado)) : '')
    + (C.servicios.mecanizado != null ? f('Mecanizado', `${C.nTal} taladros × ${eur(aj.taladro)}`, eur(C.servicios.mecanizado)) : '') + (C.servicios.montaje != null ? f('Montaje', '', eur(C.servicios.montaje)) : '') + (C.servicios.transporte != null ? f('Transporte', '', eur(C.servicios.transporte)) : '')
    + C.h.map(h => f(h.nombre.replace(' (m)', ''), `${num(h.n)} ${h.nombre.endsWith('(m)') ? 'm' : 'ud'}${h.pu == null ? '' : ` × ${eur(h.pu)}`}`, h.pu == null ? 'sin precio' : eur(h.pu * h.n), h.pu == null ? 'sin' : '')).join('') + (C.recargo ? f('Recargo sobre coste', `${num(aj.recargo)} %`, eur(C.recargo)) : '');
}
export const notaCantos = corto => (corto ? `Cantos: ${Object.entries(CODIGOS).slice(0, 6).map(([k, t]) => `${k}, ${t}`).join('; ')}. Largo y corto van por la medida del lado, no por la veta. Si hay de los dos, se suman: 1L+1c.` : 'L1 y L2 son los cantos a lo largo de la veta (L1, el delantero o derecho); A1 y A2, a lo ancho.');
/** Con `lineas` añade una primera columna con el armario al que pertenece cada pieza. */
export function csvDespiece(filas, herrajes, tar, conMueble = false) {
  const corto = tar.codCantos === 'corto', G = tar.grosorCanto;
  const q = v => { let t = String(v).replace(/"/g, '""'); if (/^[=+@\t\r]/.test(t) || /^-[^\d]/.test(t)) t = "'" + t; return `"${t}"`; }, m = v => (conMueble ? [v] : []);   // un nombre no puede colarse como fórmula en Excel
  const l = [[...m('Armario'), 'Ref', 'Pieza', 'Uds', 'Largo acabado', 'Ancho acabado', 'Largo corte', 'Ancho corte', 'Grueso', 'Material', 'Veta', ...(corto ? ['Cantos', 'Lados con canto', 'Grueso canto'] : ['L1', 'L2', 'A1', 'A2'])]];
  for (const f of filas) l.push([...m(f.mueble), f.ref, f.nombre, f.piezas.length, num(f.largo), num(f.ancho), num(f.corteL), num(f.corteA), g1(f.grueso), f.dec.nombre, f.dec.veta ? 'a lo largo' : 'sin veta', ...(corto ? [f.canto, f.cod.map(c => ladoReal(f.piezas[0], f.codigos[c])).join(', '), f.cod.length ? G : ''] : ['L1', 'L2', 'A1', 'A2'].map(c => (f.cod.includes(c) ? G : '')))]);
  l.push([], [...m(''), 'Herrajes', '', 'Uds'], ...Object.entries(herrajes).map(([k, n]) => [...m(''), '', k, k.endsWith('(m)') ? num(n) : n])); return '\ufeff' + l.map(r => r.map(q).join(';')).join('\r\n');
}
