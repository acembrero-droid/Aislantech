// Página de etiquetas: del presupuesto o, con ?suelto, del armario que llega en el enlace.
import { construir } from './modelo.js';
import { despiece, optimizar } from './despiece.js';
import { tarifaDe } from './ajustes.js';
import { CLAVE_AJ, codificar, guardado, ajustesCon, disenoInicial } from './estado.js';
import { TARIFA as TAR_BASE } from '../config/tarifas.js';
import { esc } from './vistas.js';
import { leerPresupuesto, calcularPresupuesto, nombreDe } from './presupuesto.js';
import { retalesPara } from './almacen.js';
import { FORMATOS, sanearEtq, listaEtiquetas, paginar, htmlEtiqueta } from './etiquetas.js';

const $ = s => document.querySelector(s), CLAVE = 'aislantech-muebles-etiquetas', suelto = new URLSearchParams(location.search).has('suelto');
const { aj, catalogo } = ajustesCon(guardado(CLAVE_AJ)), tar = tarifaDe(TAR_BASE, aj); let O = sanearEtq(guardado(CLAVE)), mats, pie, lineas = [], fuera = 0;
if (suelto) {                                                   // mismo cálculo que el configurador: los números coinciden con su plano
  const e = disenoInicial(catalogo), f = despiece(construir(e, catalogo, aj).piezas, catalogo, tar); mats = optimizar(f, tar); pie = nombreDe(e, catalogo); $('#volver').href = `./#c=${codificar(e)}`; $('#volver').textContent = 'Volver al configurador';
} else { const P = leerPresupuesto(catalogo), Q = calcularPresupuesto(P, catalogo, aj, tar, retalesPara(P)); mats = Q.mats; lineas = Q.lineas.filter(l => !l.malo); fuera = Q.lineas.length - lineas.length; pie = [P.cliente, P.referencia].filter(Boolean).join(' · '); }

$('#formato').innerHTML = Object.entries(FORMATOS).map(([k, f]) => `<option value="${k}">${f[0]}</option>`).join('');
$('#cual').innerHTML = '<option value="">Todos</option>' + lineas.map(l => `<option value="${l.ref}">${l.ref} · ${esc(l.nombre)}</option>`).join(''); $('#f_cual').hidden = suelto || lineas.length < 2;
function pinta() {
  const rollo = O.formato === 'rollo', l = listaEtiquetas(mats, O.orden, $('#cual').value), q = paginar(l, O, +$('#inicio').value); for (const k of ['formato', 'ancho', 'alto', 'orden', 'dx', 'dy']) $('#' + k).value = O[k];
  $('#f_rollo').hidden = !rollo; $('#f_inicio').hidden = rollo; $('#inicio').max = q.porHoja; $('#pagina').textContent = `@page { size:${q.w}mm ${q.h}mm; margin:0; }`;
  $('#hojas').innerHTML = q.hojas.map(h => `<div class="hoja" style="width:${q.w}mm;height:${q.h}mm">${h.map(e => htmlEtiqueta(e, pie)).join('')}</div>`).join('');
  $('#cuenta').textContent = l.length ? `${l.length} etiquetas${rollo ? '' : ` en ${q.hojas.length} hoja${q.hojas.length > 1 ? 's' : ''}`}.` : 'No hay piezas que etiquetar. Añade armarios al presupuesto.'; $('#imprimir').disabled = !l.length;
  const n = mats.filter(m => m.error).length; $('#falta').hidden = !fuera && !n; $('#falta').textContent = fuera ? `Falta${fuera > 1 ? 'n' : ''} ${fuera} armario${fuera > 1 ? 's' : ''} que no se puede${fuera > 1 ? 'n' : ''} fabricar así. Míralo en el presupuesto.` : 'Faltan piezas que no caben en ninguna plancha. Corrige el armario.';
}
for (const k of ['formato', 'ancho', 'alto', 'orden', 'dx', 'dy']) $('#' + k).onchange = e => { O = sanearEtq({ ...O, [k]: e.target.value }); try { localStorage.setItem(CLAVE, JSON.stringify(O)); } catch { /* modo privado */ } pinta(); };
$('#cual').onchange = pinta; $('#inicio').onchange = e => { e.target.value = Math.min(+e.target.max, Math.max(1, Math.round(+e.target.value) || 1)); pinta(); }; $('#imprimir').onclick = () => print();
pinta();
