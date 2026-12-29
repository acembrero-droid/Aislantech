// Página del almacén de retales.
import { CLAVE_AJ, guardado, ajustesCon } from './estado.js';
import { esc, bajar } from './vistas.js';
import { CLAVE_RET, leerAlmacen, guardarAlmacen, sanearAlmacen, anadir, ref, almacenACsv, csvAAlmacen } from './almacen.js';

const $ = s => document.querySelector(s), g1 = v => String(v).replace('.', ','), cat = ajustesCon(guardado(CLAVE_AJ)).catalogo; let A = leerAlmacen();
function aviso(t) { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => { m.hidden = true; }, 5000); }
const liso = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pinta() {
  const q = liso($('#busca').value).split(/\s+/).filter(Boolean), l = A.retales.filter(r => { const t = liso(`${ref(r.id)} ${r.nombre} ${g1(r.grueso)} mm ${r.largo} ${r.ancho} ${r.sitio}`); return q.every(x => t.includes(x)); }).sort((a, b) => a.nombre.localeCompare(b.nombre) || a.grueso - b.grueso || b.largo * b.ancho - a.largo * a.ancho);
  const n = l.reduce((s, r) => s + r.uds, 0), m2 = l.reduce((s, r) => s + r.uds * r.largo * r.ancho, 0) / 1e6; $('#cuenta').textContent = A.retales.length ? `${n} ${n === 1 ? 'retal' : 'retales'} · ${m2.toLocaleString('es-ES', { maximumFractionDigits: 1 })} m²` : 'Todavía no hay retales. Añádelos arriba o marca un presupuesto como cortado para guardar sus sobrantes.';
  $('#lista').innerHTML = l.map(r => `<tr data-id="${r.id}"><td><b>${ref(r.id)}</b></td><td>${esc(r.nombre)} ${g1(r.grueso)} mm${cat.find(d => d.id === r.dec)?.gruesos[r.grueso] ? '' : '<br><small>No está en tu catálogo: no se usará.</small>'}</td><td class="num">${r.largo} × ${r.ancho}</td><td><input data-k="uds" type="number" min="1" max="999" value="${r.uds}" aria-label="Unidades de ${ref(r.id)}" style="width:86px"></td><td><input data-k="sitio" maxlength="40" value="${esc(r.sitio)}" aria-label="Dónde está ${ref(r.id)}" style="min-width:120px"></td><td><button type="button" data-a="quita" aria-label="Quitar ${ref(r.id)}">Quitar</button></td></tr>`).join('');
}
function guarda(t) { A = sanearAlmacen(A); if (!guardarAlmacen(A)) aviso('Este navegador no deja guardar: descarga el CSV antes de cerrar.'); else if (t) aviso(t); pinta(); }
const gruesos = () => { const d = cat.find(x => x.id === $('#r_dec').value), v = $('#r_g').value, l = Object.keys(d.gruesos).map(Number).sort((a, b) => a - b); $('#r_g').innerHTML = l.map(g => `<option value="${g}" ${String(g) === v ? 'selected' : ''}>${g1(g)} mm</option>`).join(''); };
$('#r_dec').innerHTML = [...new Set(cat.map(d => d.familia))].map(f => `<optgroup label="${esc(f)}">${cat.filter(d => d.familia === f).map(d => `<option value="${d.id}">${esc(d.nombre)}</option>`).join('')}</optgroup>`).join(''); $('#r_dec').onchange = gruesos; gruesos();
$('#alta').onsubmit = e => {
  e.preventDefault(); const d = cat.find(x => x.id === $('#r_dec').value), ids = anadir(A, [{ dec: d.id, nombre: d.nombre, grueso: $('#r_g').value, largo: $('#r_l').value, ancho: $('#r_a').value, uds: $('#r_uds').value, sitio: $('#r_s').value }]);
  if (!ids) return aviso('No se ha podido añadir: revisa las medidas o si el almacén está lleno.'); $('#r_l').value = $('#r_a').value = ''; $('#r_uds').value = 1; $('#busca').value = ''; guarda(`Guardado como ${ref(ids[0])}.`); $('#r_l').focus();
};
$('#lista').onchange = e => { const r = A.retales.find(x => x.id === +e.target.closest('tr').dataset.id), k = e.target.dataset.k; r[k] = k === 'uds' ? Math.max(1, Math.round(+e.target.value) || 1) : e.target.value; guarda(); };
$('#lista').onclick = e => { if (e.target.dataset.a !== 'quita') return; const id = +e.target.closest('tr').dataset.id; if (!confirm(`¿Quitar ${ref(id)} del almacén?`)) return; A.retales = A.retales.filter(r => r.id !== id); guarda(); };
$('#busca').oninput = pinta; $('#baja').onclick = () => bajar('retales.csv', almacenACsv(A), 'text/csv');
$('#sube').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; const b = await f.arrayBuffer(); let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { t = new TextDecoder('windows-1252').decode(b); }
  const r = csvAAlmacen(t, cat, A.sig); $('#mal').hidden = !r.errores.length; $('#mal').textContent = r.errores.length ? `No se ha cambiado nada. ${r.errores.slice(0, 4).join(' ')}${r.errores.length > 4 ? ` Y ${r.errores.length - 4} errores más.` : ''}` : '';
  if (r.almacen && (!A.retales.length || confirm('¿Sustituir los retales actuales por los del archivo?'))) { A = r.almacen; guarda('Retales cargados.'); }
};
addEventListener('storage', e => { if (e.key === CLAVE_RET) { A = leerAlmacen(); pinta(); } }); addEventListener('pageshow', e => { if (e.persisted) { A = leerAlmacen(); pinta(); } });
pinta();
