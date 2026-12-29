// Página del presupuesto: líneas, corte conjunto y documentos.
import { dxfTodo, dxfCorte } from './dxf.js';
import { svgFrente } from './ficha.js';
import { tarifaDe } from './ajustes.js';
import { CLAVE_AJ, guardado, ajustesCon } from './estado.js';
import { TARIFA as TAR_BASE } from '../config/tarifas.js';
import { eur, num, totales, esc, bajar, htmlCorte, htmlPrecio, htmlFalta, csvDespiece, notaCantos } from './vistas.js';
import { leerPresupuesto, guardarPresupuesto, sanearPresupuesto, calcularPresupuesto, firmaCorte, CLAVE_PRES, MAX_LINEAS, MAX_UDS } from './presupuesto.js';
import { esRemates } from './remates.js';
import { cambiar, vigilar, MOTIVO } from './compartido.js';
import { CLAVE_RET, retalesPara, cortar, deshacer } from './almacen.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let AJ, CAT, TAR, P, Q;
function taller() { const r = ajustesCon(guardado(CLAVE_AJ)); AJ = r.aj; CAT = r.catalogo; TAR = tarifaDe(TAR_BASE, AJ); }
function aviso(t) { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => { m.hidden = true; }, 5000); }
const pl = (n, t, ts = t + 's') => `${n} ${n === 1 ? t : ts}`;

function pinta() {
  Q = calcularPresupuesto(P, CAT, AJ, TAR, retalesPara(P)); const hay = P.lineas.length > 0, vale = Q.unidades > 0;
  $('#vacio').hidden = hay; $('#contenido').hidden = !vale; for (const b of $$('[data-req]')) b.disabled = !vale;
  for (const k of ['empresa', 'cliente', 'referencia']) if (document.activeElement !== $('#p_' + k)) $('#p_' + k).value = P[k];
  $('#lineas').innerHTML = Q.lineas.map(l => `<li data-id="${l.id}" class="${l.malo ? 'roto' : ''}"><span class="ref">${l.ref}</span>${svgFrente(l.res, CAT)}
    <div class="ldat"><input data-k="nombre" maxlength="80" aria-label="Nombre de ${l.ref}" value="${esc(l.nombre)}"><p>${num(l.e.ancho)} × ${num(l.e.alto)} × ${num(l.e.fondo)} mm · ${esc(CAT.find(d => d.id === l.e.mat.cuerpo.d).nombre)} · frentes ${esc(CAT.find(d => d.id === l.e.mat.frente.d).nombre)}</p>${l.malo ? `<p class="av error"><b>No está sumado: no se puede fabricar así.</b> ${esc(l.malo)}</p>` : ''}</div>
    <label class="uds">Unidades<input data-k="uds" type="number" min="1" max="${MAX_UDS}" value="${l.uds}"></label>
    <div class="limp">${l.malo ? '–' : `${eur(l.importe)}<small>sin IVA</small>`}</div>
    <div class="btns noimp"><a class="boton" href="${esRemates(l.e) ? 'ambiente.html' : `./?linea=${l.id}`}">${esRemates(l.e) ? 'Ver en la estancia' : 'Editar'}</a><button type="button" data-a="copia">Duplicar</button><button type="button" data-a="quita" aria-label="Quitar ${l.ref}">Quitar</button></div></li>`).join('');
  $('#fecha').textContent = new Date().toLocaleDateString('es-ES'); for (const k of ['empresa', 'cliente', 'referencia']) $('#i_' + k).textContent = P[k]; document.body.classList.toggle('propia', !!P.empresa); if (!vale) return;
  const { C, ahorro: a } = Q;
  const tt = totales(C.total, TAR.iva); $('#pBase').textContent = eur(tt.base); $('#pIva').textContent = eur(tt.iva); $('#pTotal').textContent = eur(tt.total);
  $('#ahorro').hidden = Q.unidades < 2; $('#ahorro').innerHTML = a.eur > .005 ? `<b>Cortar todo junto ahorra ${eur(a.eur)} sin IVA${a.planchas > 0 ? ` y ${pl(a.planchas, 'plancha')}` : ''}.</b> ${a.planchas < 0 ? `Usa ${Q.planchasSinRetal} planchas en vez de ${Q.separado.planchas}, pero de formatos más baratos.` : a.planchas > 0 ? `Por separado harían falta ${Q.separado.planchas} planchas; juntos, ${Q.planchasSinRetal}.` : 'Son las mismas planchas, pero en formatos más baratos.'}` : 'En este caso, cortar todo junto no ahorra planchas: los armarios no comparten material o ya aprovechan bien las suyas.';
  $('#resumen').textContent = `${pl(Q.muebles, 'armario')}${Q.unidades > Q.muebles ? ` y ${pl(Q.unidades - Q.muebles, 'juego de remates', 'juegos de remates')}` : ''} · ${pl(Q.filas.reduce((s, f) => s + f.piezas.length, 0), 'pieza')} · ${pl(Q.planchas, 'plancha')}${Q.usados.length ? ` y ${pl(Q.usados.length, 'retal', 'retales')}` : ''} · ${Math.round(Q.kg)} kg aprox. sin herrajes`;
  $('#precio tbody').innerHTML = htmlPrecio(Q.mats, Q.cants, C, AJ, TAR); $('#noIncluye').hidden = !C.sinPrecio.length; $('#noIncluye').innerHTML = htmlFalta(C).replace('«Ajustes del taller»', '<a href="./#ajustes">Ajustes del taller</a>'); $('#iNo').textContent = C.sinPrecio.length ? `No incluye: ${C.sinPrecio.join(', ')}.` : '';
  $('#origen').textContent = AJ.catalogo ? 'Precios de tu catálogo.' : `Tableros y cantos: precios de referencia de Fustes Pram (Argentona) consultados el ${TAR_BASE.fecha}, sin IVA ni descuento.`;
  retales();
  $('#codCantos').value = AJ.codCantos; $('#notaCantos').textContent = notaCantos(AJ.codCantos === 'corto');
  $('#corte').innerHTML = htmlCorte(Q.mats, TAR);
  $('#sobra').innerHTML = Q.sobrantes.length ? Q.sobrantes.map(s => `<tr><td>${s.dec.nombre}</td><td class="num">${String(s.grueso).replace('.', ',')}</td><td class="num">${s.l} × ${s.a}</td></tr>`).join('') : '<tr><td colspan="3">Ninguno de más de 500 × 200 mm.</td></tr>';
  $('#despiece tbody').innerHTML = Q.lineas.filter(l => !l.malo).map(l => `<tr><th colspan="7">${l.ref} · ${esc(l.nombre)}${l.uds > 1 ? ` · ${l.uds} unidades` : ''}</th></tr>` + l.filas.map(f => `<tr><td>${f.ref}</td><td>${f.nombre}${f.piezas.length / l.uds > 1 ? ' y otras' : ''}</td><td class="num">${f.piezas.length}</td><td class="num"><b>${num(f.corteL)} × ${num(f.corteA)}</b></td><td class="num">${String(f.grueso).replace('.', ',')}</td><td>${f.dec.nombre}</td><td>${f.canto || '–'}</td></tr>`).join('')).join('');
}
function retales() {
  const n = Q.usados.length, hay = retalesPara(P).length, c = P.corte, r = Q.porRetal; $('#ahorroRet').hidden = !n; $('#usaRet').checked = !P.sinRetales; $('#usaRet').disabled = !!c;
  if (n) $('#ahorroRet').innerHTML = `<b>Usar ${pl(n, 'retal', 'retales')} del almacén ahorra ${eur(r.eur)} sin IVA${r.planchas > 0 ? ` y ${pl(r.planchas, 'plancha')}` : ''}.</b>`;
  $('#retInfo').textContent = c || P.sinRetales || n ? '' : hay ? 'Ningún retal abarata este pedido.' : 'No hay retales en el almacén.';
  $('#cortado').hidden = !!c; $('#descorta').hidden = !c; $('#corteInfo').hidden = !c; if (!c) return;
  const otro = firmaCorte(Q.mats) !== c.firma; $('#corteInfo').className = `av ${otro ? 'aviso' : 'info'}`; $('#corteInfo').textContent = `Cortado el ${c.fecha}. ${otro ? 'Después has cambiado el presupuesto o los ajustes: este plano ya no es el que cortaste.' : 'El almacén ya está actualizado.'}`;
}
function cambia() { P = sanearPresupuesto(P, CAT); if (!guardarPresupuesto(P)) aviso('Este navegador no deja guardar: descarga el presupuesto antes de cerrar.'); pinta(); }
const archivo = () => { const t = [P.referencia, P.cliente].filter(Boolean).join('-').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '-').slice(0, 50); return `presupuesto${t ? '-' + t : ''}`; };
const imprime = c => { document.body.classList.add(c); addEventListener('afterprint', () => document.body.classList.remove(c), { once: true }); setTimeout(() => print(), 60); };

for (const k of ['empresa', 'cliente', 'referencia']) $('#p_' + k).onchange = e => { P[k] = e.target.value; cambia(); };
$('#lineas').onchange = e => { const l = P.lineas.find(x => x.id === e.target.closest('li').dataset.id), k = e.target.dataset.k; l[k] = e.target.value; cambia(); $(`li[data-id="${l.id}"] [data-k="${k}"]`)?.focus(); };
$('#lineas').onclick = e => {
  const a = e.target.dataset.a; if (!a) return; const i = P.lineas.findIndex(x => x.id === e.target.closest('li').dataset.id), l = P.lineas[i];
  if (a === 'copia') { if (P.lineas.length >= MAX_LINEAS) return aviso(`El máximo son ${MAX_LINEAS} líneas.`); P.lineas.splice(i + 1, 0, { ...structuredClone(l), id: '', nombre: `${l.nombre} (copia)`.slice(0, 80) }); }
  if (a === 'quita') { if (!confirm(`¿Quitar «${l.nombre}» del presupuesto?`)) return; P.lineas.splice(i, 1); } cambia();
};
$('#tabs').onclick = e => { const t = e.target.dataset.t; if (!t) return; for (const b of $$('#tabs button')) { b.classList.toggle('on', b.dataset.t === t); b.setAttribute('aria-selected', b.dataset.t === t); } for (const s of $$('.tab')) s.classList.toggle('on', s.id === 't_' + t); };
$('#codCantos').onchange = e => { try { localStorage.setItem(CLAVE_AJ, JSON.stringify({ ...AJ, codCantos: e.target.value })); } catch { return aviso('Este navegador no deja guardar el cambio.'); } taller(); pinta(); };
$('#dCsv').onclick = () => bajar(`${archivo()}-despiece.csv`, csvDespiece(Q.filas, Q.herrajes, TAR, true), 'text/csv'); $('#dDxf').onclick = () => bajar(`${archivo()}-piezas.dxf`, dxfTodo(Q.filas), 'application/dxf'); $('#dCorte').onclick = () => bajar(`${archivo()}-corte.dxf`, dxfCorte(Q.mats, TAR.refilo), 'application/dxf');
$('#usaRet').onchange = e => { P.sinRetales = !e.target.checked; cambia(); };
const ocupa = v => { $('#cortado').disabled = $('#descorta').disabled = v; };
$('#cortado').onclick = async () => {
  const stock = retalesPara(P), n = Q.usados.length, s = Q.sobrantes.length; if (!confirm(`¿Ya está cortado? Se quita${n === 1 ? '' : 'n'} del almacén ${pl(n, 'retal usado', 'retales usados')} y se guarda${s === 1 ? '' : 'n'} ${pl(s, 'sobrante')}.`)) return;
  let r = null; const q = Q, firma = firmaCorte(Q.mats), sobr = Q.sobrantes.map(x => ({ dec: x.dec.id, nombre: x.dec.nombre, grueso: x.grueso, largo: x.l, ancho: x.a, uds: 1, sitio: '' })); ocupa(true); const v = await cambiar(A => (r = cortar(A, q.usados, sobr))?.almacen); ocupa(false);
  if (v.rechazado) { pinta(); return aviso('No se ha guardado: ya no quedan algunos retales de este plano o el almacén está lleno. Revisa el plano nuevo.'); } if (v.error) return aviso(MOTIVO[v.error]);
  P.corte = { fecha: new Date().toLocaleDateString('es-ES'), firma, stock, uso: r.uso, dejo: r.dejo }; cambia(); aviso('Almacén actualizado.');
};
$('#descorta').onclick = async () => { if (!confirm('¿Deshacer? Los retales usados vuelven al almacén y se quitan los sobrantes de este pedido.')) return; let r; const c = P.corte; ocupa(true); const v = await cambiar(A => (r = deshacer(A, c)).almacen); ocupa(false); if (v.error) return aviso(MOTIVO[v.error]); P.corte = null; cambia(); aviso(r.faltan ? `Deshecho. ${pl(r.faltan, 'sobrante')} ya no estaba${r.faltan === 1 ? '' : 'n'} en el almacén.` : 'Deshecho.'); };
$('#impCliente').onclick = () => imprime('cliente'); $('#impTaller').onclick = () => imprime('taller-imp');
$('#guardar').onclick = () => bajar(`${archivo()}.json`, JSON.stringify({ tipo: 'presupuesto', ...P }), 'application/json');
$('#abrir').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { if (f.size > 3e6) throw 0; const o = JSON.parse(await f.text()), n = sanearPresupuesto(o, CAT); if (!n.lineas.length) throw 0; if (P.lineas.length && !confirm('¿Sustituir el presupuesto actual por el del archivo?')) return; P = n; cambia(); } catch { aviso('Ese archivo no es un presupuesto de este configurador.'); }
};
$('#nuevo').onclick = () => { if (P.lineas.length && !confirm('¿Empezar un presupuesto nuevo? Se borra el actual si no lo has guardado.')) return; P = { empresa: P.empresa, lineas: [] }; cambia(); };
addEventListener('storage', e => { if ([CLAVE_PRES, CLAVE_AJ, CLAVE_RET].includes(e.key)) { taller(); P = leerPresupuesto(CAT); pinta(); } }); addEventListener('pageshow', e => { if (e.persisted) { taller(); P = leerPresupuesto(CAT); pinta(); } });
taller(); P = leerPresupuesto(CAT); pinta();
vigilar(r => { if (r.error) return aviso(r.error === 'clave' ? MOTIVO.clave : 'Sin conexión con el almacén compartido: se calcula con la última copia.'); if (!r.cambio || P.corte || P.sinRetales) return; const f = Q.mats && firmaCorte(Q.mats); pinta(); if (P.lineas.length && firmaCorte(Q.mats) !== f) aviso('El almacén ha cambiado: se ha recalculado el plano de corte.'); });
