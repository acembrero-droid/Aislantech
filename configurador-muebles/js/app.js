import { construir, editarCota, sanear, porDefecto, ROLES, GRUPOS, UNIONES, LIMITES, mm } from './modelo.js';
import { despiece, optimizar, cantos, coste, medidas, ladoReal } from './despiece.js';
import { dxfTodo, dxfPieza, dxfCorte } from './dxf.js';
import { svgPieza, svgPlancha, COLOR_TAL } from './ficha.js';
import { CAMPOS, sanearAjustes, tarifaDe, catalogoACsv, csvACatalogo } from './ajustes.js';
import { CATALOGO as CAT_BASE, TARIFA as TAR_BASE } from '../config/tarifas.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const CLAVE = 'aislantech-muebles', CLAVE_AJ = 'aislantech-muebles-taller';
let AJ, CATALOGO, TARIFA;
function ajustar(a) {
  AJ = sanearAjustes(a);
  if (AJ.catalogo) { const r = csvACatalogo(catalogoACsv(AJ.catalogo), CAT_BASE); AJ.catalogo = r.errores.length ? null : r.catalogo; }   // misma validación venga de donde venga
  CATALOGO = AJ.catalogo || CAT_BASE; TARIFA = tarifaDe(TAR_BASE, AJ);
}
try { ajustar(JSON.parse(localStorage.getItem(CLAVE_AJ))); } catch { ajustar(null); }
const eur = v => v.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
const num = v => mm(v).toLocaleString('es-ES', { useGrouping: false });
const decor = id => CATALOGO.find(d => d.id === id);
const opt = (v, t, s) => `<option value="${v}"${String(v) === String(s) ? ' selected' : ''}>${t}</option>`;

// --- Estado: enlace (#c=…) > última sesión > ejemplo ---
const codificar = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const descodificar = t => JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/')))));
const faltan = o => { const n = Object.values(o?.mat || {}).filter(m => !CATALOGO.some(d => d.id === m?.d)).length; if (n) avisoCorto(`${n} acabado${n > 1 ? 's' : ''} de este diseño no está${n > 1 ? 'n' : ''} en tu catálogo: se ha${n > 1 ? 'n' : ''} sustituido.`); return o; };
function inicial() {
  const h = location.hash.match(/^#c=([\w-]+)$/);
  try { if (h) return sanear(faltan(descodificar(h[1])), CATALOGO); } catch { avisoCorto('El enlace no contiene un diseño válido.'); }
  try { const g = localStorage.getItem(CLAVE); if (g) return sanear(JSON.parse(g), CATALOGO); } catch { /* almacenamiento no disponible */ }
  return sanear(porDefecto(), CATALOGO);
}
let E, R, filas, mats, cants, C, visor, sel = null, col = 0, primera = true;
function avisoCorto(t) { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(avisoCorto.t); avisoCorto.t = setTimeout(() => { m.hidden = true; }, 5000); }

// --- Cálculo ---
function calcular(encuadrar) {
  E = sanear(E, CATALOGO); R = construir(E, CATALOGO, AJ); filas = despiece(R.piezas, CATALOGO, TARIFA); mats = optimizar(filas, TARIFA); cants = cantos(filas, TARIFA); C = coste(mats, cants, R.herrajes, TARIFA, R.piezas.reduce((s, p) => s + p.taladros.length + p.cantosTal.length, 0));
  for (const m of mats) if (m.error) for (const p of m.no.length ? m.no : [{ nombre: 'Material' }]) R.avisos.unshift({ nivel: 'error', t: `${p.nombre}: ${p.U ? `${num(p.U)} × ${num(p.V)} mm ` : ''}no sale de ninguna plancha de ${m.dec.nombre} ${m.grueso} mm. Cambia de acabado, gira la veta o divide el mueble en dos módulos.` });
  try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch { /* modo privado */ }
  if (!R.piezas.some(p => p.id === sel)) sel = null;
  visor?.cargar(R, CATALOGO, encuadrar || primera); primera = false;
  avisos(); columnaInfo(); tablaDespiece(); tablaCorte(); precio(); ficha();
}
const cambio = (enc) => { calcular(enc); };

// --- Panel: medidas y construcción ---
function panel() {
  for (const k of ['ancho', 'alto', 'fondo']) { const i = $('#m_' + k); i.value = E[k]; i.min = LIMITES[k][0]; i.max = LIMITES[k][1]; }
  $('#z_alto').value = E.zocalo.alto; $('#z_tipo').value = E.zocalo.tipo; $('#z_ret').value = E.zocalo.retranqueo;
  $('#techo').value = E.techo; $('#trasera').value = E.trasera; $('#union').value = E.union; $('#tirador').value = E.tirador; $('#unionNota').textContent = UNIONES[E.union].nota;
  materiales(); columnas(); cantosVeta();
}
function materiales() {
  const fams = [...new Set(CATALOGO.map(d => d.familia))];
  $('#mats').innerHTML = Object.entries(ROLES).map(([r, n]) => {
    const m = E.mat[r], d = decor(m.d);
    return `<div class="mat"><label for="d_${r}">${n}</label><i style="background:${d.color}"></i><select id="d_${r}" data-rol="${r}" data-c="d">${fams.map(f => `<optgroup label="${f}">${CATALOGO.filter(x => x.familia === f).map(x => opt(x.id, x.nombre, m.d)).join('')}</optgroup>`).join('')}</select><select aria-label="Grueso de ${n.toLowerCase()}" data-rol="${r}" data-c="g">${Object.keys(d.gruesos).map(Number).sort((a, b) => a - b).map(g => opt(g, g.toLocaleString('es-ES') + ' mm', m.g)).join('')}</select></div>`;
  }).join('');
}
// --- Panel: columnas ---
const TIPOS = { vacio: 'Hueco libre', baldas: 'Baldas', cajones: 'Cajones', barra: 'Barra de colgar' };
function columnas() {
  col = Math.min(col, E.columnas.length - 1); const c = E.columnas[col];
  $('#cols').innerHTML = E.columnas.map((_, i) => `<button type="button" role="tab" aria-selected="${i === col}" data-col="${i}" class="${i === col ? 'on' : ''}">${i + 1}</button>`).join('') + (E.columnas.length < LIMITES.columnas ? '<button type="button" id="colMas" aria-label="Añadir columna">+</button>' : '');
  $('#colBox').innerHTML = `<div class="g2"><div class="row"><label for="c_ancho">Ancho interior (mm)</label><input id="c_ancho" type="number" min="${LIMITES.anchoCol}" placeholder="auto" value="${c.ancho ?? ''}"></div>
    <div class="row"><label for="c_puerta">Puerta</label><select id="c_puerta">${[['ninguna', 'Sin puerta'], ['izquierda', 'Abre a la izquierda'], ['derecha', 'Abre a la derecha'], ['doble', 'Doble hoja']].map(([v, t]) => opt(v, t, c.puerta)).join('')}</select></div></div>
    <p class="muted" id="colInfo"></p>
    <ol class="secs">${c.secciones.map((s, i) => ({ s, i })).reverse().map(({ s, i }) => `<li data-i="${i}"><div class="sfila"><select data-s="t" aria-label="Contenido">${Object.entries(TIPOS).map(([v, t]) => opt(v, t, s.t)).join('')}</select>
      <input data-s="alto" type="number" min="60" placeholder="auto" aria-label="Alto interior en mm" value="${s.alto ?? ''}"><button type="button" data-a="sube" aria-label="Subir sección" ${i === c.secciones.length - 1 ? 'disabled' : ''}>↑</button><button type="button" data-a="quita" aria-label="Quitar sección" ${c.secciones.length === 1 ? 'disabled' : ''}>×</button></div>
      ${s.t === 'baldas' ? `<div class="sfila2"><label>Nº <input data-s="n" type="number" min="1" max="12" value="${s.n}"></label><select data-s="fijas" aria-label="Tipo de balda">${opt('', 'Regulables', s.fijas ? 1 : '')}${opt(1, 'Fijas', s.fijas ? 1 : '')}</select></div>` : ''}
      ${s.t === 'cajones' ? `<div class="sfila2"><label>Nº <input data-s="n" type="number" min="1" max="8" value="${s.n}"></label><select data-s="ext" aria-label="Tipo de cajón">${opt('', 'Interiores', s.ext ? 1 : '')}${opt(1, 'Frente exterior', s.ext ? 1 : '')}</select></div>` : ''}
      ${s.h ? '<button type="button" class="igual" data-a="igual">Repartir por igual</button>' : ''}<span class="alt" data-alt="${i}"></span></li>`).join('')}</ol>
    <div class="btns"><button type="button" id="secMas" ${c.secciones.length >= LIMITES.secciones ? 'disabled' : ''}>Añadir sección arriba</button><button type="button" id="colCopia" ${E.columnas.length >= LIMITES.columnas ? 'disabled' : ''}>Duplicar columna</button><button type="button" id="colMenos" ${E.columnas.length === 1 ? 'disabled' : ''}>Quitar columna</button></div>`;
  if (R) columnaInfo();
}
function columnaInfo() {
  const hs = R.huecos.filter(h => h.c === col); $('#colInfo').textContent = hs.length ? `Hueco: ${num(hs[0].x[1] - hs[0].x[0])} mm de ancho. Arriba se ve la sección más alta.` : '';
  for (const s of $$('[data-alt]')) { const h = hs.find(q => q.s === +s.dataset.alt); s.textContent = h ? `${num(h.y[1] - h.y[0])} mm libres` : ''; }
}
// --- Panel: veta y cantos por grupo ---
const EJE_G = { lateral: 'x', division: 'x', horizontal: 'y', balda: 'y', puerta: 'z', frente: 'z', zocalo: 'z', trasera: 'z', cajon: 'z' };
const VETA_T = { x: { v: 'Vertical', u: 'Horizontal' }, y: { u: 'A lo ancho', v: 'A lo fondo' }, z: { v: 'Vertical', u: 'Horizontal' } };
function cantosVeta() {
  $('#grupos').innerHTML = Object.entries(EJE_G).map(([g, eje]) => {
    const G = GRUPOS[g], conVeta = decor(E.mat[G.rol].d).veta, v = E.veta[g] || G.veta, cs = E.cantos[g] || G.cantos;
    return `<div class="gr" data-g="${g}"><strong>${G.nombre}</strong><select aria-label="Veta de ${G.nombre.toLowerCase()}" ${conVeta ? '' : 'disabled'}>${conVeta ? Object.entries(VETA_T[eje]).map(([k, t]) => opt(k, 'Veta: ' + t.toLowerCase(), v)).join('') : '<option>Sin veta</option>'}</select>
      <div class="lados">${['v1', 'v0', 'u0', 'u1'].map(l => `<button type="button" data-l="${l}" aria-pressed="${cs.includes(l)}" class="${cs.includes(l) ? 'on' : ''}">${ladoReal({ eje }, l)}</button>`).join('')}</div></div>`;
  }).join('') + (Object.keys(E.piezas).length ? `<div class="btns"><button type="button" id="limpiaPiezas">Quitar ${Object.keys(E.piezas).length} cambios de piezas sueltas</button></div>` : '');
}

// --- Resultados ---
function avisos() {
  const orden = { error: 0, aviso: 1, info: 2 }, vistos = new Set(), l = R.avisos.filter(a => !vistos.has(a.t) && vistos.add(a.t)).sort((a, b) => orden[a.nivel] - orden[b.nivel]);
  const e = l.filter(a => a.nivel !== 'info'), i = l.filter(a => a.nivel === 'info');
  $('#avisos').innerHTML = e.map(a => `<p class="av ${a.nivel}">${a.nivel === 'error' ? '<b>No se puede fabricar así.</b> ' : ''}${a.t}</p>`).join('') + (i.length ? `<details class="av info"><summary>${i.length} nota${i.length > 1 ? 's' : ''} de montaje</summary>${i.map(a => `<p>${a.t}</p>`).join('')}</details>` : '');
}
function tablaDespiece() {
  $('#despiece tbody').innerHTML = filas.map((f, i) => `<tr data-f="${i}" tabindex="0"><td>${f.ref}</td><td>${f.nombre}${f.piezas.length > 1 ? ' y otras' : ''}</td><td class="num">${f.piezas.length}</td><td class="num">${num(f.largo)} × ${num(f.ancho)}</td><td class="num"><b>${num(f.corteL)} × ${num(f.corteA)}</b></td><td class="num">${String(f.grueso).replace('.', ',')}</td><td>${f.dec.nombre}</td><td>${f.cod.join(' ') || '–'}</td></tr>`).join('');
  $('#resumen').textContent = `${R.piezas.length} piezas · ${Math.round(R.kg)} kg aprox. sin herrajes`; marcarFila();
}
function tablaCorte() {
  $('#corte').innerHTML = mats.map(m => m.error ? `<h3>${m.dec.nombre} ${m.grueso} mm</h3><p class="av error">Hay piezas que no caben en las planchas disponibles.</p>` : `<h3>${m.dec.nombre} ${String(m.grueso).replace('.', ',')} mm</h3><p class="muted">${m.planchas.length} plancha${m.planchas.length > 1 ? 's' : ''} de ${m.formato.join(' × ')} mm · aprovechamiento ${Math.round(m.uso * 100)} %${m.plazo ? ` · disponibilidad: ${m.plazo}` : ''}</p><div class="planchas">${m.planchas.map(p => svgPlancha(p, m, TARIFA.refilo)).join('')}</div>`).join('');
}
function precio() {
  const roto = R.avisos.some(a => a.nivel === 'error');
  const f = (a, b, c, d = '') => `<tr class="${d}"><td>${a}</td><td class="num">${b}</td><td class="num">${c}</td></tr>`;
  $('#precio tbody').innerHTML = mats.filter(m => !m.error).map(m => f(`${m.dec.nombre} ${String(m.grueso).replace('.', ',')} mm, plancha ${m.formato.join(' × ')}`, `${m.planchas.length} × ${eur(m.eur)}`, eur(m.coste))).join('')
    + cants.map(c => f(`Canto PVC ${c.dec.nombre}${c.tramo === 'grueso' ? ' ancho' : ''} <small>${c.eur == null ? '' : c.pegado ? '(pegado incluido)' : '(solo material)'}</small>`, `${c.ml.toLocaleString('es-ES', { maximumFractionDigits: 1 })} m × ${c.eur == null ? '?' : eur(c.eur)}`, c.coste == null ? 'sin precio' : eur(c.coste))).join('')
    + (C.corte ? f(`Corte en seccionadora <small>(mínimo, hasta ${TARIFA.cortesIncluidos} cortes por plancha)</small>`, `${C.corte / TARIFA.cortePlancha} × ${eur(TARIFA.cortePlancha)}`, eur(C.corte)) : '')
    + (AJ.dto && C.tableros ? f(`Tu descuento en tableros`, `${num(AJ.dto)} %`, eur(C.tableros - C.tableros / (1 - AJ.dto / 100))) : '')
    + (C.pegado ? f('Pegado de canto', `${eur(AJ.pegado)}/m`, eur(C.pegado)) : '')
    + (C.servicios.mecanizado != null ? f('Mecanizado', `${C.nTal} taladros × ${eur(AJ.taladro)}`, eur(C.servicios.mecanizado)) : '') + (C.servicios.montaje != null ? f('Montaje', '', eur(C.servicios.montaje)) : '') + (C.servicios.transporte != null ? f('Transporte', '', eur(C.servicios.transporte)) : '')
    + C.h.map(h => f(h.nombre, `${h.n} ud${h.pu == null ? '' : ` × ${eur(h.pu)}`}`, h.pu == null ? 'sin precio' : eur(h.pu * h.n), h.pu == null ? 'sin' : '')).join('') + (C.recargo ? f('Recargo sobre coste', `${num(AJ.recargo)} %`, eur(C.recargo)) : '');
  $('#pBase').textContent = eur(C.total); $('#pIva').textContent = eur(C.total * TARIFA.iva); $('#pTotal').textContent = eur(C.total * (1 + TARIFA.iva));
  $('#pTitular').textContent = roto ? '–' : eur(C.total * (1 + TARIFA.iva));
  $('#noIncluye').hidden = !C.sinPrecio.length; $('#noIncluye').innerHTML = `<b>No es el precio del mueble acabado.</b> Falta sumar: ${C.sinPrecio.join(', ')}. Ponlos en «Ajustes del taller».`;
  $('#origen').textContent = AJ.catalogo ? 'Precios de tu catálogo.' : `Tableros y cantos: precios de referencia de Fustes Pram (Argentona) consultados el ${TAR_BASE.fecha}, sin IVA ni descuento.`;
}
function marcarFila() { for (const tr of $$('#despiece tbody tr')) tr.classList.toggle('sel', filas[tr.dataset.f].piezas.some(p => p.id === sel)); }
function ficha() {
  const p = R.piezas.find(q => q.id === sel), b = $('#ficha'); if (!p) { b.innerHTML = '<p class="vacio">Pulsa una pieza en el visor o en el despiece para ver su plano, girar la veta o cambiar cantos solo en ella.</p>'; return; }
  const d = decor(p.dec), m = medidas(p, d, TARIFA.grosorCanto), eje = p.eje;
  const t = {}; for (const h of p.taladros) { const k = `${h.tipo}|Ø${h.d}|${h.pasante ? 'pasante' : `prof. ${num(h.prof)}, cara ${h.cara > 0 ? 'A' : 'B'}`}`; (t[k] ||= []).push(`${num(h.u)}; ${num(h.v)}`); }
  for (const h of p.cantosTal) { const k = `${h.tipo}|Ø${h.d}|canto ${m.codigoDe[h.lado]}, prof. ${num(h.prof)}`; (t[k] ||= []).push(`a ${num(h.s)}`); }
  for (const r of p.ranuras) (t[`ranura|${num(r.ancho)} mm|prof. ${r.prof}, cara ${r.cara > 0 ? 'A' : 'B'}`] ||= []).push(`a ${num(r.pos)} del canto ${m.codigoDe[r.a === 'u' ? 'v0' : 'u0']}`);
  b.innerHTML = `<div class="fcab"><div><h3>${p.ref} · ${p.nombre}</h3><p class="muted">${d.nombre} ${String(p.grueso).replace('.', ',')} mm · acabada ${num(m.largo)} × ${num(m.ancho)} · corte ${num(m.corteL)} × ${num(m.corteA)} · ${p.kg.toFixed(1).replace('.', ',')} kg</p></div>
    <div class="btns">${d.veta ? `<button type="button" id="giraVeta">Veta: ${VETA_T[eje][p.veta].toLowerCase()} ⟳</button>` : ''}${E.piezas[p.id] ? '<button type="button" id="restaura">Como su grupo</button>' : ''}<button type="button" id="dxf1">DXF de la pieza</button></div></div>
    <div class="fcuerpo"><div>${svgPieza(p, d)}<p class="muted">Vista por la cara A (la que mira ${{ x: 'a la derecha', y: 'hacia arriba', z: 'al frente' }[eje]}). Pulsa un canto para ponerlo o quitarlo. Relleno = pasante; trazo discontinuo = cara B.</p></div>
    <div class="scroll"><table><thead><tr><th>Operación</th><th>Medida</th><th>Detalle</th><th>Uds</th><th>Posiciones desde abajo-izquierda</th></tr></thead><tbody>${Object.entries(t).map(([k, v]) => { const [a, c, e] = k.split('|'); return `<tr><td><i class="pt" style="background:${COLOR_TAL[a] || '#6d4c41'}"></i>${a}</td><td>${c}</td><td>${e}</td><td class="num">${v.length}</td><td class="num pos">${v.join(' · ')}</td></tr>`; }).join('') || '<tr><td colspan="5">Sin mecanizado.</td></tr>'}</tbody></table></div></div>`;
}
function elegir(id, mostrar) { sel = id; visor?.elegir(id); marcarFila(); ficha(); if (id && mostrar) pestana('ficha'); }
function pestana(t) { for (const b of $$('#tabs button')) { const on = b.dataset.t === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); } for (const s of $$('.tab')) s.classList.toggle('on', s.id === 't_' + t); }

// --- Descargas ---
function bajar(nombre, datos, tipo) { const a = document.createElement('a'); a.href = datos.startsWith?.('data:') ? datos : URL.createObjectURL(new Blob([datos], { type: tipo })); a.download = nombre; a.click(); if (a.href.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
const nombre = () => `armario-${Math.round(E.ancho)}x${Math.round(E.alto)}x${Math.round(E.fondo)}`;
const enlace = () => `${location.origin}${location.pathname}#c=${codificar(E)}`;
function csv() {
  const q = v => `"${String(v).replace(/"/g, '""')}"`, l = [['Ref', 'Pieza', 'Uds', 'Largo acabado', 'Ancho acabado', 'Largo corte', 'Ancho corte', 'Grueso', 'Material', 'Veta', 'L1', 'L2', 'A1', 'A2']];
  for (const f of filas) l.push([f.ref, f.nombre, f.piezas.length, num(f.largo), num(f.ancho), num(f.corteL), num(f.corteA), String(f.grueso).replace('.', ','), f.dec.nombre, f.dec.veta ? 'a lo largo' : 'sin veta', ...['L1', 'L2', 'A1', 'A2'].map(c => (f.cod.includes(c) ? TARIFA.grosorCanto : ''))]);
  l.push([], ['Herrajes', '', 'Uds'], ...Object.entries(R.herrajes).map(([k, n]) => ['', k, n])); return '\ufeff' + l.map(r => r.map(q).join(';')).join('\r\n');
}

// --- Cotas editables desde el 3D ---
function cambiaCota(c, t) {
  const vacio = t === '' || /^auto/i.test(t), v = vacio ? null : Number(t.replace(/\s|mm/g, '').replace(',', '.'));
  if (!vacio && !(Number.isFinite(v) && v >= 0)) return avisoCorto('Escribe una medida en milímetros.');
  if (vacio && !/^(col|sec|int)/.test(c.k)) return avisoCorto('Esta medida no puede quedar vacía.');
  const nuevo = sanear(editarCota(E, R, c.k, v), CATALOGO), r = construir(nuevo, CATALOGO, AJ), antes = new Set(R.avisos.map(a => a.t)), malo = r.avisos.find(a => a.nivel === 'error' && !antes.has(a.t));
  if (malo) return avisoCorto(`No se ha cambiado. ${malo.t}`);
  E = nuevo; const m = c.k.match(/^(?:col|sec|int)-(\d+)/); if (m) col = +m[1]; cambio(['ancho', 'alto', 'fondo'].includes(c.k)); panel();
  const q = R.cotas.find(x => x.k === c.k);
  if (v != null && q && Math.abs(q.v - v) > 0.1) avisoCorto(`Queda en ${num(q.v)} mm. ${c.k.startsWith('int') ? 'Las baldas regulables van de 32 en 32 mm; para una medida exacta, ponlas fijas.' : 'Es el límite para esta medida.'}`);
}

// --- Ajustes del taller ---
const HERRAJES = ['Tornillo confirmat 7×50', 'Tirafondo 4×50', 'Tirafondo 4×30', 'Tirafondo 3,5×30', 'Excéntrica Ø15 + perno', 'Espiga Ø8×30', 'Bisagra cazoleta Ø35, recta', 'Bisagra cazoleta Ø35, acodada (media)', 'Juego de guías de bolas', 'Tirador', 'Expulsor (push)', 'Soporte de balda Ø5', 'Barra de colgar + 2 soportes', 'Pata regulable', 'Pinza de zócalo'];
function pintaAjustes() {
  const caja = (k, t, u, v, d) => `<label>${t} <small>${u}</small><input data-${k} type="number" step="any" min="0" value="${v ?? ''}" placeholder="${d ?? 'sin precio'}"></label>`;
  $('#ajCampos').innerHTML = ['Precios', 'Máquina', 'Herrajes'].map(g => `<h3>${{ Precios: 'Precios sin IVA', Máquina: 'Sierra y canteadora', Herrajes: 'Taladros según tu herraje' }[g]}</h3><div class="ajg">${Object.entries(CAMPOS).filter(([, c]) => c[0] === g).map(([k, c]) => caja(`aj="${k}"`, c[1], c[2], AJ[k], c[5])).join('')}</div>`).join('')
    + `<h3>Precio de cada herraje</h3><div class="ajg">${HERRAJES.map((h, i) => caja(`he="${i}"`, h, '€/ud', AJ.herrajes[h], null)).join('')}</div>`;
  $('#catInfo').textContent = AJ.catalogo ? `Usas tu catálogo: ${CATALOGO.length} acabados.` : `Usas el catálogo de referencia: ${CATALOGO.length} acabados.`;
}
function aplicaAjustes(a) { ajustar(a); try { localStorage.setItem(CLAVE_AJ, JSON.stringify(AJ)); } catch { avisoCorto('Este navegador no deja guardar: exporta los ajustes a un archivo.'); } visor?.mats.clear(); E = sanear(faltan(E), CATALOGO); cambio(); panel(); pintaAjustes(); }
async function leerTexto(f) { const b = await f.arrayBuffer(); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { return new TextDecoder('windows-1252').decode(b); } }   // Excel guarda a menudo en windows-1252
function eventosAjustes() {
  const d = $('#ajustes'); $('#abreAj').onclick = () => { pintaAjustes(); d.showModal(); }; $('#ajCierra').onclick = () => d.close();
  $('#ajCampos').onchange = e => { const { aj, he } = e.target.dataset, v = e.target.value; if (aj) aplicaAjustes({ ...AJ, [aj]: v }); else { const h = { ...AJ.herrajes }; if (v === '') delete h[HERRAJES[he]]; else h[HERRAJES[he]] = v; aplicaAjustes({ ...AJ, herrajes: h }); } $(aj ? `[data-aj="${aj}"]` : `[data-he="${he}"]`).focus(); };
  $('#catBaja').onclick = () => bajar('catalogo-tableros.csv', catalogoACsv(CATALOGO), 'text/csv');
  $('#catSube').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return; const r = f.size > 2e6 ? { errores: ['El archivo es demasiado grande.'] } : csvACatalogo(await leerTexto(f), CAT_BASE);
    $('#catError').hidden = !r.errores.length; $('#catError').textContent = r.errores.length ? `No se ha cambiado nada. ${r.errores.slice(0, 4).join(' ')}${r.errores.length > 4 ? ` Y ${r.errores.length - 4} errores más.` : ''}` : ''; if (!r.errores.length) aplicaAjustes({ ...AJ, catalogo: r.catalogo });
  };
  $('#catBase').onclick = () => { if (!AJ.catalogo || confirm('¿Volver al catálogo de referencia? Se borra el tuyo de este navegador.')) aplicaAjustes({ ...AJ, catalogo: null }); };
  $('#ajBaja').onclick = () => bajar('ajustes-taller.json', JSON.stringify(AJ), 'application/json');
  $('#ajSube').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const o = JSON.parse(await f.text()); if (!o || !o.herrajes) throw 0; aplicaAjustes(o); avisoCorto('Ajustes cargados.'); } catch { avisoCorto('Ese archivo no contiene ajustes del taller.'); } };
}

// --- Eventos ---
const vNum = (i, d) => { const v = parseFloat(i.value); return Number.isFinite(v) ? v : d; };
function eventos() {
  for (const k of ['ancho', 'alto', 'fondo']) $('#m_' + k).addEventListener('change', e => { E[k] = vNum(e.target, E[k]); cambio(true); e.target.value = E[k]; });
  $('#z_alto').onchange = e => { E.zocalo.alto = vNum(e.target, 0); cambio(); e.target.value = E.zocalo.alto; }; $('#z_ret').onchange = e => { E.zocalo.retranqueo = vNum(e.target, 0); cambio(); e.target.value = E.zocalo.retranqueo; }; $('#z_tipo').onchange = e => { E.zocalo.tipo = e.target.value; cambio(); };
  for (const k of ['techo', 'trasera', 'union', 'tirador']) $('#' + k).onchange = e => { E[k] = e.target.value; $('#unionNota').textContent = UNIONES[E.union].nota; cambio(); };
  $('#mats').onchange = e => { const { rol, c } = e.target.dataset; E.mat[rol][c] = c === 'g' ? +e.target.value : e.target.value; cambio(); materiales(); cantosVeta(); $(`#mats [data-rol="${rol}"][data-c="${c}"]`).focus(); };
  $('#igualar').onclick = () => { for (const r of ['horizontal', 'balda', 'cajon', 'trasera']) E.mat[r].d = E.mat.cuerpo.d; cambio(); materiales(); cantosVeta(); };
  $('#cols').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'colMas') { E.columnas.push({ ancho: null, puerta: E.columnas.at(-1).puerta, secciones: [{ t: 'baldas', n: 4, alto: null }] }); col = E.columnas.length - 1; cambio(); } else col = +b.dataset.col; columnas(); };
  $('#colBox').onchange = e => {
    const c = E.columnas[col], t = e.target, li = t.closest('li');
    if (t.id === 'c_ancho') c.ancho = t.value === '' ? null : vNum(t, null); else if (t.id === 'c_puerta') c.puerta = t.value; else if (li) { const s = c.secciones[+li.dataset.i], k = t.dataset.s; if (k === 't') { s.t = t.value; delete s.n; delete s.h; } else if (k === 'n') { s.n = vNum(t, s.n); delete s.h; } else if (k === 'fijas' || k === 'ext') s[k] = !!t.value; else s[k] = t.value === '' ? null : vNum(t, null); }
    cambio(); columnas();
  };
  $('#colBox').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const c = E.columnas[col], i = +b.closest('li')?.dataset.i;
    if (b.dataset.a === 'igual') delete c.secciones[i].h; else if (b.dataset.a === 'quita') c.secciones.splice(i, 1); else if (b.dataset.a === 'sube') [c.secciones[i], c.secciones[i + 1]] = [c.secciones[i + 1], c.secciones[i]];
    else if (b.id === 'secMas') c.secciones.push({ t: 'vacio', alto: 300 }); else if (b.id === 'colCopia') E.columnas.splice(col + 1, 0, structuredClone(c)); else if (b.id === 'colMenos') E.columnas.splice(col, 1);
    cambio(); columnas();
  };
  $('#grupos').onchange = e => { E.veta[e.target.closest('.gr').dataset.g] = e.target.value; cambio(); };
  $('#grupos').onclick = e => { if (e.target.id === 'limpiaPiezas') { E.piezas = {}; cambio(); cantosVeta(); return; } const l = e.target.dataset.l; if (!l) return; const g = e.target.closest('.gr').dataset.g, s = new Set(E.cantos[g] || GRUPOS[g].cantos); s.has(l) ? s.delete(l) : s.add(l); E.cantos[g] = [...s]; cambio(); cantosVeta(); $(`.gr[data-g="${g}"] [data-l="${l}"]`).focus(); };
  $('#tabs').onclick = e => { if (e.target.dataset.t) pestana(e.target.dataset.t); };
  const fila = e => { const tr = e.target.closest('tr[data-f]'); if (tr) elegir(filas[tr.dataset.f].piezas[0].id, true); };
  $('#despiece').onclick = fila; $('#despiece').onkeydown = e => { if (e.key === 'Enter') fila(e); };
  $('#corte').onclick = e => { const g = e.target.closest('[data-pieza]'); if (g) elegir(g.dataset.pieza, true); };
  const lado = e => { const g = e.target.closest('[data-canto]'); if (!g) return; const p = R.piezas.find(q => q.id === sel), s = new Set(p.cantos), l = g.dataset.canto; s.has(l) ? s.delete(l) : s.add(l); E.piezas[sel] = { ...E.piezas[sel], cantos: [...s] }; cambio(); cantosVeta(); $(`[data-canto="${l}"]`)?.focus(); };
  $('#ficha').onclick = e => { const p = R.piezas.find(q => q.id === sel), id = e.target.id; if (id === 'giraVeta') { E.piezas[sel] = { ...E.piezas[sel], veta: p.veta === 'u' ? 'v' : 'u' }; cambio(); cantosVeta(); } else if (id === 'restaura') { delete E.piezas[sel]; cambio(); cantosVeta(); } else if (id === 'dxf1') { const f = filas.find(q => q.piezas.includes(p)); bajar(`${f.ref}.dxf`, dxfPieza({ ...f, piezas: [p, ...f.piezas.filter(q => q !== p)] }), 'application/dxf'); } else lado(e); };
  $('#ficha').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest('[data-canto]')) { e.preventDefault(); lado(e); } } };
  $('#v_abrir').oninput = e => visor?.aplicar({ abrir: e.target.value / 100 }); $('#v_explotar').oninput = e => visor?.aplicar({ explotar: e.target.value / 100 });
  for (const [id, k] of [['v_frentes', 'frentes'], ['v_mec', 'mecanizado']]) $('#' + id).onchange = e => visor?.aplicar({ [k]: e.target.checked });
  $('#v_cotas').onchange = e => visor?.aplicar({ cotas: +e.target.value });
  $('#v_enc').onclick = () => visor?.encuadrar();
  $('#dCsv').onclick = () => bajar(`${nombre()}-despiece.csv`, csv(), 'text/csv'); $('#dDxf').onclick = () => bajar(`${nombre()}-piezas.dxf`, dxfTodo(filas), 'application/dxf'); $('#dCorte').onclick = () => bajar(`${nombre()}-corte.dxf`, dxfCorte(mats), 'application/dxf');
  $('#dFoto').onclick = () => visor && bajar(`${nombre()}.png`, visor.foto()); $('#dPdf').onclick = () => { $('#fotoImp').src = visor ? visor.foto() : ''; setTimeout(() => print(), 60); };
  $('#guardar').onclick = () => bajar(`${nombre()}.json`, JSON.stringify(E), 'application/json');
  $('#abrir').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { if (f.size > 2e5) throw 0; const o = JSON.parse(await f.text()); if (!o || !Array.isArray(o.columnas)) throw 0; E = sanear(faltan(o), CATALOGO); col = 0; cambio(true); panel(); } catch { avisoCorto('Ese archivo no es un diseño de este configurador.'); } };
  $('#enlace').onclick = async () => { const u = enlace(); try { await navigator.clipboard.writeText(u); avisoCorto('Enlace copiado. Quien lo abra verá este mismo mueble.'); } catch { prompt('Copia este enlace:', u); } };
  $('#nuevo').onclick = () => { if (!confirm('¿Volver al armario de ejemplo? Se pierde el diseño actual si no lo has guardado.')) return; E = sanear(porDefecto(), CATALOGO); col = 0; sel = null; history.replaceState(null, '', location.pathname); cambio(true); panel(); };
  $('#pedir').onclick = () => { const t = `Hola:\n\nQuiero presupuesto de este mueble.\n\nMedidas: ${num(E.ancho)} × ${num(E.alto)} × ${num(E.fondo)} mm\nCuerpo: ${decor(E.mat.cuerpo.d).nombre} ${E.mat.cuerpo.g} mm\nFrentes: ${decor(E.mat.frente.d).nombre} ${E.mat.frente.g} mm\nPiezas: ${R.piezas.length}\n\nDiseño: ${enlace()}\n`; location.href = `mailto:info@aislantech.es?subject=${encodeURIComponent(`Presupuesto armario ${num(E.ancho)}×${num(E.alto)}×${num(E.fondo)}`)}&body=${encodeURIComponent(t)}`; };
  addEventListener('hashchange', () => { if (/^#c=/.test(location.hash)) { E = inicial(); col = 0; cambio(true); panel(); } });
}

E = inicial(); panel(); eventos(); eventosAjustes();
try { const { Visor } = await import('./visor.js'); visor = new Visor($('#visor'), id => elegir(id, false), cambiaCota); } catch (e) { console.error(e); $('#visor').innerHTML = '<p class="vacio">Este navegador no puede mostrar 3D (WebGL desactivado). El despiece, el corte y los planos funcionan igual.</p>'; }
calcular(true); columnas();
