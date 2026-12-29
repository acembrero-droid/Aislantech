// Página del almacén de retales.
import { CLAVE_AJ, guardado, ajustesCon } from './estado.js';
import { esc, bajar } from './vistas.js';
import { cambiar, vigilar, compartir, unirse, salir, cambiarClave, claveCompartida, claveDe, MOTIVO } from './compartido.js';
import { CLAVE_RET, leerAlmacen, anadir, ref, almacenACsv, csvAAlmacen } from './almacen.js';

const $ = s => document.querySelector(s), g1 = v => String(v).replace('.', ','), cat = ajustesCon(guardado(CLAVE_AJ)).catalogo; let A = leerAlmacen();
function aviso(t) { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => { m.hidden = true; }, 5000); }
const liso = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pinta() {
  const q = liso($('#busca').value).split(/\s+/).filter(Boolean), l = A.retales.filter(r => { const t = liso(`${ref(r.id)} ${r.nombre} ${g1(r.grueso)} mm ${r.largo} ${r.ancho} ${r.sitio}`); return q.every(x => t.includes(x)); }).sort((a, b) => a.nombre.localeCompare(b.nombre) || a.grueso - b.grueso || b.largo * b.ancho - a.largo * a.ancho);
  const n = l.reduce((s, r) => s + r.uds, 0), m2 = l.reduce((s, r) => s + r.uds * r.largo * r.ancho, 0) / 1e6; $('#cuenta').textContent = A.retales.length ? `${n} ${n === 1 ? 'retal' : 'retales'} · ${m2.toLocaleString('es-ES', { maximumFractionDigits: 1 })} m²` : 'Todavía no hay retales. Añádelos arriba o marca un presupuesto como cortado para guardar sus sobrantes.';
  $('#lista').innerHTML = l.map(r => `<tr data-id="${r.id}"><td><b>${ref(r.id)}</b></td><td>${esc(r.nombre)} ${g1(r.grueso)} mm${cat.find(d => d.id === r.dec)?.gruesos[r.grueso] ? '' : '<br><small>No está en tu catálogo: no se usará.</small>'}</td><td class="num">${r.largo} × ${r.ancho}</td><td><input data-k="uds" type="number" min="1" max="999" value="${r.uds}" aria-label="Unidades de ${ref(r.id)}" style="width:86px"></td><td><input data-k="sitio" maxlength="40" value="${esc(r.sitio)}" aria-label="Dónde está ${ref(r.id)}" style="min-width:120px"></td><td><button type="button" data-a="quita" aria-label="Quitar ${ref(r.id)}">Quitar</button></td></tr>`).join('');
}
/** Aplica un cambio sobre la última versión del almacén, sea propio o compartido. */
async function guarda(fn, bien, no = 'Otro equipo ha cambiado ese retal. Aquí tienes el dato actual.') {
  const r = await cambiar(fn); A = leerAlmacen(); pinta(); if (r.error || r.rechazado) { aviso(r.error ? MOTIVO[r.error] : no); return false; } if (bien) aviso(typeof bien === 'function' ? bien() : bien); return true;
}
const enlace = k => `${location.origin}${location.pathname}#clave=${k}`;
function pintaComp() {
  const k = claveCompartida(); $('#propio').hidden = !!k; $('#comun').hidden = !k; $('#dondeGuarda').textContent = k ? 'Los cambios llegan a todos los equipos unidos.' : 'Se guarda solo en este navegador. Descarga el CSV para tener una copia o llevarlo a otro equipo.';
  if (k) $('#enlace').value = enlace(k);
}
async function une(texto) {
  const k = claveDe(texto); if (!k) return aviso('Ese enlace no es de un almacén compartido.'); if (k === claveCompartida()) return aviso('Este equipo ya usa ese almacén.');
  const mios = claveCompartida() ? [] : A.retales, n = mios.reduce((s, r) => s + r.uds, 0);
  if (!confirm(claveCompartida() ? '¿Cambiar este equipo a ese almacén compartido?' : n ? `¿Unir este equipo? Sus ${n} retales propios se suman al almacén compartido y pueden cambiar de referencia.` : '¿Unir este equipo al almacén compartido?')) return;
  const r = await unirse(k, n ? B => (anadir(B, mios) ? B : null) : null); A = leerAlmacen(); pintaComp(); pinta(); aviso(r.error ? MOTIVO[r.error] : r.rechazado ? 'No caben tantos retales en el almacén compartido.' : 'Equipo unido.');
}
const gruesos = () => { const d = cat.find(x => x.id === $('#r_dec').value), v = $('#r_g').value, l = Object.keys(d.gruesos).map(Number).sort((a, b) => a - b); $('#r_g').innerHTML = l.map(g => `<option value="${g}" ${String(g) === v ? 'selected' : ''}>${g1(g)} mm</option>`).join(''); };
$('#r_dec').innerHTML = [...new Set(cat.map(d => d.familia))].map(f => `<optgroup label="${esc(f)}">${cat.filter(d => d.familia === f).map(d => `<option value="${d.id}">${esc(d.nombre)}</option>`).join('')}</optgroup>`).join(''); $('#r_dec').onchange = gruesos; gruesos();
$('#alta').onsubmit = async e => {
  e.preventDefault(); const d = cat.find(x => x.id === $('#r_dec').value), nuevo = { dec: d.id, nombre: d.nombre, grueso: $('#r_g').value, largo: $('#r_l').value, ancho: $('#r_a').value, uds: $('#r_uds').value, sitio: $('#r_s').value }; let ids;
  $('#alta .primary').disabled = true; const si = await guarda(B => ((ids = anadir(B, [nuevo])) ? B : null), () => `Guardado como ${ref(ids[0])}.`, 'No se ha podido añadir: revisa las medidas o si el almacén está lleno.'); $('#alta .primary').disabled = false; if (!si) return;
  $('#r_l').value = $('#r_a').value = ''; $('#r_uds').value = 1; $('#busca').value = ''; pinta(); $('#r_l').focus();
};
$('#lista').onchange = e => { const r = A.retales.find(x => x.id === +e.target.closest('tr').dataset.id), k = e.target.dataset.k, antes = k === 'uds' ? +e.target.defaultValue : e.target.defaultValue, v = k === 'uds' ? Math.min(999, Math.max(1, Math.round(+e.target.value) || 1)) : e.target.value.trim(); if (v === antes) return pinta();
  guarda(B => { const q = B.retales.find(x => x.id === r.id); if (!q || q[k] !== antes) return null; q[k] = v; return B; }); };
$('#lista').onclick = e => { if (e.target.dataset.a !== 'quita') return; const id = +e.target.closest('tr').dataset.id; if (!confirm(`¿Quitar ${ref(id)} del almacén?`)) return; const u = A.retales.find(r => r.id === id).uds; guarda(B => { const q = B.retales.find(r => r.id === id); if (!q || q.uds !== u) return null; B.retales = B.retales.filter(r => r.id !== id); return B; }); };
$('#busca').oninput = pinta; $('#baja').onclick = () => bajar('retales.csv', almacenACsv(A), 'text/csv');
$('#sube').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; const b = await f.arrayBuffer(); let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(b); } catch { t = new TextDecoder('windows-1252').decode(b); }
  const r = csvAAlmacen(t, cat, A.sig); $('#mal').hidden = !r.errores.length; $('#mal').textContent = r.errores.length ? `No se ha cambiado nada. ${r.errores.slice(0, 4).join(' ')}${r.errores.length > 4 ? ` Y ${r.errores.length - 4} errores más.` : ''}` : '';
  if (r.almacen && (!A.retales.length || confirm(`¿Sustituir los retales actuales por los del archivo?${claveCompartida() ? ' Cambia para todos los equipos.' : ''}`))) guarda(B => ({ ...r.almacen, sig: Math.max(B.sig, r.almacen.sig) }), 'Retales cargados.');
};
addEventListener('storage', e => { if (e.key === CLAVE_RET) { A = leerAlmacen(); pinta(); } }); addEventListener('pageshow', e => { if (e.persisted) { A = leerAlmacen(); pinta(); } });
$('#compartir').onclick = async () => { if (!confirm('¿Compartir este almacén? Sus retales se guardan en el servidor de AISLANTECH y los verá y cambiará quien tenga el enlace.')) return; $('#compartir').disabled = true; const r = await compartir(); $('#compartir').disabled = false; pintaComp(); aviso(r.error ? (r.error === 'red' ? 'Sin conexión. El almacén sigue siendo solo de este equipo.' : MOTIVO[r.error]) : 'Almacén compartido. Abre el enlace en los otros equipos.'); };
$('#unir').onclick = () => une($('#pega').value); $('#copia').onclick = async () => { try { await navigator.clipboard.writeText($('#enlace').value); aviso('Enlace copiado.'); } catch { $('#enlace').select(); aviso('Copia el enlace seleccionado.'); } };
$('#rota').onclick = async () => { if (!confirm('¿Cambiar la clave? El enlace actual deja de valer y tendrás que abrir el nuevo en los demás equipos.')) return; const r = await cambiarClave(); pintaComp(); aviso(r.error ? (r.error === 'red' ? 'Sin conexión. Comprueba si el enlace sigue valiendo antes de repetirlo.' : MOTIVO[r.error]) : 'Clave cambiada. Reparte el enlace nuevo.'); };
$('#salir').onclick = () => { if (!confirm('¿Dejar de usar el almacén compartido en este equipo? Los demás lo conservan. Guarda antes el enlace: sin él no podrás volver a entrar.')) return; salir(); A = leerAlmacen(); pintaComp(); pinta(); };
const llega = () => { const h = location.hash; if (!h.startsWith('#clave=')) return; history.replaceState(null, '', location.pathname); une(h); }; addEventListener('hashchange', llega);
pintaComp(); pinta(); vigilar(r => { $('#estado').textContent = r.error ? (r.error === 'clave' ? MOTIVO.clave : 'Sin conexión: ves la última copia.') : ''; if (r.cambio && !document.activeElement?.closest('#lista')) { A = leerAlmacen(); pinta(); } }); llega();
