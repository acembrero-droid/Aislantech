// Tienda de fundas de EPS para premarco. El catálogo y los precios vienen del Worker de pagos (lo publica la
// herramienta interna de presupuestos); el pedido se recalcula en el servidor antes de ir a Redsys.
import { subtotalFunda, totalesFundas } from './precio.js?v=20261226a';
import { abrirCalculadoraCO2 } from './co2.js?v=20261226b';
import { leerLista, estimar } from './estimacion.js?v=20261231a';

const WORKER = 'https://aislantech-payment.a-cembrero.workers.dev';
const CONDICIONES_VERSION = '2026-12d'; // mismo valor que en presupuesto-eps-grafitado.html
const CLAVE = 'aislantech-fundas-premarco';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = (v) => v.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
const porMetro = (f) => Math.round(f.precios.barra / 2 * 100) / 100;   // barra de 2 m
// Mejora térmica de la ficha: «Reducción del puente térmico» y Ψ sin/con funda (filas de datos publicadas)
const dato = (f, k) => ((f.datos || []).find(([a]) => a === k) || [])[1];
const mejora = (f) => { const r = dato(f, 'Reducción del puente térmico'); return r ? { pc: r.replace(/\s*%$/, ''), sin: (dato(f, 'Ψ sin funda') || '').replace(/ W.*/, ''), con: (dato(f, 'Ψ con funda') || '').replace(/ W.*/, '') } : null; };
const entero = (v, def = 0) => { const n = Number(v); return Number.isInteger(n) ? n : def; };

let catalogo = [], entregaPrecios = null;
const S = (() => { const d = { carrito: [], cliente: {}, entrega: 'envio2m', lista: { texto: '', unidad: '1', lados: '3', margen: '0' } }; try { const j = JSON.parse(localStorage.getItem(CLAVE) || '{}'); return { ...d, ...j, lista: { ...d.lista, ...(j.lista || {}) } }; } catch { return d; } })();
const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(S));
const fundaDe = (ref) => catalogo.find((f) => f.ref === ref);

function tarjeta(f) {
  const imgs = f.imagenes.map((u) => WORKER + u);
  const fpb = f.fijacionesPorBarra || 4;
  return `<article class="funda card" id="${esc(f.ref)}" data-ref="${esc(f.ref)}">
    <div class="galeria">
      <img class="principal" src="${esc(imgs[0] || '')}" alt="${esc(f.nombre)}: sección" loading="lazy">
      ${imgs.length > 1 ? `<div class="minis">${imgs.map((u, i) => `<button type="button" class="${i ? '' : 'on'}" data-img="${esc(u)}" aria-label="Imagen ${i + 1}"><img src="${esc(u)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      <p class="muted">Sección con el premarco y el muro de referencia · vista 3D · campo de temperaturas con la funda.</p>
      <button type="button" class="btn out ficha" data-ficha>⇩ Ficha técnica (PDF)</button>
      ${f.co2 ? '<button type="button" class="btn out ficha" data-co2>Huella de CO₂ (sin y con funda)</button>' : ''}
    </div>
    <div>
      <div class="ref">REF. ${esc(f.ref)}${f.materialPremarco ? ` · <span class="metal metal-${esc(f.materialPremarco)}">Premarco de ${f.materialPremarco === 'aluminio' ? 'aluminio' : 'acero al carbono'}</span>` : ''}</div>
      <h2>${esc(f.nombre)}</h2>
      ${f.descripcion ? `<p class="desc">${esc(f.descripcion)}</p>` : ''}
      <table class="datos">${(f.datos || []).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>
      ${mejora(f) ? `<div class="mejora"><b>−${esc(mejora(f).pc)} %</b><span>de puente térmico con la funda<br><small>Ψ sin funda ${esc(mejora(f).sin)} → con funda ${esc(mejora(f).con)} W/(m·K)</small></span></div>` : ''}
      <div class="precios"><span class="precio-barra">${eur(porMetro(f))}/m</span><span class="muted">+ IVA · se sirve en barras de 2 m: ${eur(f.precios.barra)} la barra</span></div>
      <div class="muted">Escuadra impresa en 3D (${String(f.precios.gramosEscuadra).replace('.', ',')} g) ${eur(f.precios.escuadra)} · fijación (${String(f.precios.gramosFijacion).replace('.', ',')} g) ${eur(f.precios.fijacion)} (tornillos incluidos) · manipulación por referencia ${eur(f.precios.manipulacion)} · + IVA</div>
      <div class="cant">
        <div><label class="l" for="b_${esc(f.ref)}">Barras de 2 m</label><input id="b_${esc(f.ref)}" data-c="barras" type="number" min="1" step="1" value="10"></div>
        <div><label class="l" for="e_${esc(f.ref)}">Escuadras</label><input id="e_${esc(f.ref)}" data-c="escuadras" type="number" min="0" step="1" value="0"></div>
        <div><label class="l" for="f_${esc(f.ref)}">Fijaciones</label><input id="f_${esc(f.ref)}" data-c="fijaciones" type="number" min="0" step="1" value="${10 * fpb}"></div>
      </div>
      <div class="precios"><span class="muted">Importe:</span> <span class="subt" data-subt>–</span> <span class="muted">+ IVA</span></div>
      <button type="button" class="btn" data-anadir>Añadir al pedido</button>
      <p class="muted">Recomendado: ${fpb} fijaciones por barra y una escuadra por esquina.</p>
      <p class="msg" data-msg></p>
    </div>
  </article>`;
}
// Miniatura del catálogo: imagen, referencia y precio; al pulsarla se abre la ficha completa
function miniatura(f) {
  const img = f.imagenes[0] ? WORKER + f.imagenes[0] : '';
  return `<button type="button" class="mini card" data-abrir="${esc(f.ref)}" aria-label="Ver ${esc(f.nombre)}">
    <img src="${esc(img)}" alt="" loading="lazy">
    <span class="ref">${esc(f.ref)}</span>
    <span class="mnom">${esc(f.nombre)}</span>
    ${f.materialPremarco ? `<span class="metal metal-${esc(f.materialPremarco)}">${f.materialPremarco === 'aluminio' ? 'Aluminio' : 'Acero al carbono'}</span>` : ''}
    ${mejora(f) ? `<span class="mmejora">−${esc(mejora(f).pc)} % puente térmico</span>` : ''}
    <span class="mprecio"><b>${eur(porMetro(f))}/m</b> <span class="muted">+ IVA</span></span>
    <span class="muted">Barra de 2 m: ${eur(f.precios.barra)}</span>
  </button>`;
}
function cantidades(art) {
  const v = (c) => entero(art.querySelector(`[data-c="${c}"]`).value, -1);
  return { barras: v('barras'), escuadras: v('escuadras'), fijaciones: v('fijaciones') };
}
function subtotalTarjeta(art) {
  const f = fundaDe(art.dataset.ref), q = cantidades(art);
  const s = subtotalFunda(f.precios, q.barras, q.escuadras, q.fijaciones);
  art.querySelector('[data-subt]').textContent = s === null ? 'cantidad no válida' : eur(s);
  return s;
}

function lineas() {
  return S.carrito.map((l) => {
    const f = fundaDe(l.ref);
    return { l, f, subtotal: f ? subtotalFunda(f.precios, l.barras, l.escuadras, l.fijaciones) : null };
  });
}
function pintarCarrito() {
  const ls = lineas();
  $('nCarrito').textContent = S.carrito.length;
  $('carrito').innerHTML = ls.length ? ls.map(({ l, f, subtotal }, i) => `<div class="lin">
      <div><b>${esc(l.ref)}</b> · ${esc(f ? f.nombre : 'ya no está a la venta')}<br><span class="muted">${l.barras} barras de 2 m · ${l.escuadras} escuadras · ${l.fijaciones} fijaciones</span></div>
      <div>${subtotal === null ? '–' : eur(subtotal)}</div>
      <span></span><button type="button" class="x" data-quitar="${i}">Quitar</button>
    </div>`).join('') : '<p class="muted">Todavía no has añadido ninguna referencia.</p>';
  const validas = ls.filter((x) => x.subtotal !== null);
  const t = entregaPrecios ? totalesFundas(validas.map((x) => x.subtotal), entregaPrecios, S.entrega) : null;
  const put = (id, v) => { $(id).textContent = t ? eur(v) : '–'; };
  put('tSub', t && t.subtotal); put('tPrep', t && t.preparacion); put('tPortes', t && t.portes); put('tBase', t && t.baseImponible); put('tIva', t && t.iva); put('tTotal', t && t.total);
  $('tPortesL').textContent = S.entrega === 'taller' ? 'Portes (recogida en taller)' : 'Portes (España peninsular)';
  document.querySelectorAll('.envio').forEach((e) => { e.hidden = S.entrega === 'taller'; });
  $('pagar').disabled = !t || !validas.length || validas.length !== ls.length;
  if (validas.length !== ls.length) $('msg').textContent = 'Hay referencias en tu pedido que ya no están a la venta: quítalas para continuar.';
}

async function cargar() {
  try {
    const r = await fetch(WORKER + '/api/fundas', { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    catalogo = j.fundas || []; entregaPrecios = j.entrega;
  } catch (e) {
    $('catalogo').innerHTML = '<p class="msg">No se ha podido cargar el catálogo. Recarga la página o escríbenos a info@aislantech.es.</p>';
    pintarCarrito(); return;
  }
  for (const [v, k] of [['envio2m', 'portes2m'], ['envio1m', 'portes1m']]) {
    const o = $('entrega').querySelector(`option[value="${v}"]`); o.textContent = o.textContent.replace(/ \(.*\)$/, '') + ` (${eur(entregaPrecios[k])} + IVA)`;
  }
  $('catalogo').innerHTML = catalogo.length ? `<div class="minis-cat">${catalogo.map(miniatura).join('')}</div>` : '<div class="card"><p>Ahora mismo no hay fundas a la venta. Si necesitas una funda para tu premarco, escríbenos a <a href="mailto:info@aislantech.es">info@aislantech.es</a>.</p></div>';
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && fundaDe(h)) abrir(h);
  pintarCarrito(); calcularEstimacion();
}

// Ficha técnica en PDF: el generador (jsPDF y tipografía) solo se carga al pedirla
async function descargarFicha(boton) {
  const f = fundaDe(boton.closest('.funda').dataset.ref); if (!f) return;
  const texto = boton.textContent; boton.disabled = true; boton.textContent = 'Preparando la ficha…';
  try { const { fichaPdf } = await import('./ficha.js?v=20261226b'); await fichaPdf(f, WORKER); }
  catch (e) { alert('No se ha podido generar la ficha técnica: ' + e.message); }
  finally { boton.disabled = false; boton.textContent = texto; }
}
// Ficha completa en una ventana
const dlg = $('detalle');
function abrir(ref) {
  const f = fundaDe(ref); if (!f) return;
  $('detalleCont').innerHTML = tarjeta(f);
  const l = S.carrito.find((x) => x.ref === ref), art = $('detalleCont').querySelector('.funda');
  if (l) for (const c of ['barras', 'escuadras', 'fijaciones']) art.querySelector(`[data-c="${c}"]`).value = l[c];
  subtotalTarjeta(art);
  if (!dlg.open) dlg.showModal();
  history.replaceState(null, '', '#' + encodeURIComponent(ref));
}
window.addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)); if (h && fundaDe(h)) abrir(h); });
dlg.addEventListener('close', () => { history.replaceState(null, '', location.pathname + location.search); });
dlg.addEventListener('click', (ev) => { if (ev.target === dlg || ev.target.closest('[data-cerrar]')) dlg.close(); });
$('catalogo').addEventListener('click', (ev) => { const b = ev.target.closest('[data-abrir]'); if (b) abrir(b.dataset.abrir); });
$('detalleCont').addEventListener('input', (ev) => { const art = ev.target.closest('.funda'); if (art) subtotalTarjeta(art); });
$('detalleCont').addEventListener('click', (ev) => {
  const mini = ev.target.closest('[data-img]');
  if (mini) {
    const g = mini.closest('.galeria');
    g.querySelector('.principal').src = mini.dataset.img;
    g.querySelectorAll('[data-img]').forEach((b) => b.classList.toggle('on', b === mini));
    return;
  }
  const cb = ev.target.closest('[data-co2]');
  if (cb) { const f = fundaDe(cb.closest('.funda').dataset.ref); if (f && f.co2) abrirCalculadoraCO2({ ...f.co2, ref: f.ref, nombre: f.nombre }, '../Calculadora%20de%20CO2.html'); return; }
  const fb = ev.target.closest('[data-ficha]');
  if (fb) { descargarFicha(fb); return; }
  const b = ev.target.closest('[data-anadir]'); if (!b) return;
  const art = b.closest('.funda'), q = cantidades(art);
  const m = art.querySelector('[data-msg]');
  if (subtotalTarjeta(art) === null) { m.className = 'msg'; m.textContent = 'Revisa las cantidades: barras de 1 a 2000 y accesorios en números enteros.'; return; }
  const i = S.carrito.findIndex((l) => l.ref === art.dataset.ref);
  if (i >= 0) S.carrito[i] = { ref: art.dataset.ref, ...q }; else S.carrito.push({ ref: art.dataset.ref, ...q });
  guardar(); pintarCarrito();
  m.className = 'msg ok'; m.innerHTML = `${esc(art.dataset.ref)} ${i >= 0 ? 'actualizada' : 'añadida'} en el pedido. <a href="#pedido" data-cerrar>Ver el pedido</a>`;
});
$('carrito').addEventListener('click', (ev) => {
  const b = ev.target.closest('[data-quitar]'); if (!b) return;
  S.carrito.splice(Number(b.dataset.quitar), 1); guardar(); $('msg').textContent = ''; pintarCarrito();
});
$('entrega').value = S.entrega;
$('entrega').addEventListener('change', () => { S.entrega = $('entrega').value; guardar(); pintarCarrito(); });
const CAMPOS = ['nombre', 'email', 'telefono', 'direccion', 'cp', 'facturacion'];
for (const k of CAMPOS) { $('c_' + k).value = S.cliente[k] || ''; $('c_' + k).addEventListener('input', (e) => { S.cliente[k] = e.target.value; guardar(); }); }

const esCPPeninsular = (cp) => /^\d{5}$/.test(cp) && +cp.slice(0, 2) >= 1 && +cp.slice(0, 2) <= 50 && ![7, 35, 38].includes(+cp.slice(0, 2));
let enviando = false;
$('pagar').addEventListener('click', async () => {
  if (enviando) return;
  const msg = (t) => { $('msg').className = 'msg'; $('msg').textContent = t; };
  const c = Object.fromEntries(CAMPOS.map((k) => [k, String(S.cliente[k] || '').trim()]));
  const recogida = S.entrega === 'taller';
  if (!c.nombre || !c.telefono || (!recogida && !c.direccion)) return msg(recogida ? 'Completa nombre, email y teléfono.' : 'Completa nombre, email, teléfono y dirección de entrega.');
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return msg('El email no es válido.');
  if (!recogida && !esCPPeninsular(c.cp)) return msg('Solo enviamos a España peninsular: revisa el código postal (no Baleares, Canarias, Ceuta ni Melilla).');
  if (!$('acepto').checked) return msg('Debes aceptar las condiciones de contratación.');
  const ls = lineas();
  if (!ls.length || ls.some((x) => x.subtotal === null)) return msg('Revisa tu pedido.');
  const t = totalesFundas(ls.map((x) => x.subtotal), entregaPrecios, S.entrega);
  const fd = new FormData();
  fd.append('items', JSON.stringify(ls.map(({ l, subtotal }) => ({ ref: l.ref, barras: l.barras, escuadras: l.escuadras, fijaciones: l.fijaciones, subtotal: subtotal.toFixed(2) }))));
  fd.append('cliente', JSON.stringify({
    nombre: c.nombre, email: c.email, telefono: c.telefono,
    direccion: recogida ? '' : `${c.direccion}, ${c.cp}`, codigoPostal: recogida ? '' : c.cp,
    facturacion: c.facturacion, aceptaCondiciones: true, versionCondiciones: CONDICIONES_VERSION, fechaAceptacion: new Date().toISOString(),
  }));
  fd.append('entrega', S.entrega);
  for (const k of ['subtotal', 'preparacion', 'portes', 'baseImponible', 'iva', 'total']) fd.append(k, t[k].toFixed(2));
  enviando = true; $('pagar').disabled = true; msg('Preparando el pago seguro…');
  try {
    const r = await fetch(WORKER + '/api/order-fundas', { method: 'POST', body: fd });
    const html = await r.text();
    if (!r.ok) throw new Error(html || `Error del servidor (${r.status})`);
    const box = document.createElement('div'); box.hidden = true; box.innerHTML = html; document.body.appendChild(box);
    const form = box.querySelector('form');
    if (!form) { box.remove(); throw new Error('respuesta sin formulario de pago'); }
    msg('Redirigiendo a la pasarela de pago…');
    form.submit();
  } catch (e) {
    msg('No se ha podido iniciar el pago: ' + e.message + ' Si el problema continúa, escríbenos a info@aislantech.es.');
    enviando = false; $('pagar').disabled = false;
    if (/precio|venta/i.test(e.message)) cargar();
  }
});

// =================== Estimación desde una lista de premarcos ===================
const pctx = (v) => (v * 100).toLocaleString('es-ES', { maximumFractionDigits: 0 }) + ' %';
const n1 = (v) => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
let estimacion = null;
function calcularEstimacion() {
  const L = S.lista, out = $('estRes');
  if (!L.texto.trim()) { out.innerHTML = ''; $('estAnadir').hidden = true; estimacion = null; return; }
  const { filas, errores } = leerLista(L.texto, Number(L.unidad) || 1);
  const margen = Math.max(0, Math.min(200, Number(String(L.margen).replace(',', '.')) || 0));
  const e = estimar(filas, catalogo, { lados: L.lados === '4' ? 4 : 3, margen });
  estimacion = e;
  let tot = 0;
  const filasHtml = e.refs.map((r) => {
    const f = fundaDe(r.ref), s = f ? subtotalFunda(f.precios, Math.max(1, r.barras), r.escuadras, r.fijaciones) : null; tot += s || 0;
    return `<tr><td><a href="#${esc(r.ref)}" data-abrir="${esc(r.ref)}">${esc(r.ref)}</a></td><td class="r">${r.ventanas}</td><td class="r">${n1(r.metros)} m</td><td class="r"><b>${r.barras}</b></td><td class="r">${pctx(r.aprovechamiento)}</td><td class="r">${r.escuadras}</td><td class="r">${r.fijaciones}</td><td class="r">${s === null ? '–' : eur(s)}</td></tr>`;
  }).join('');
  const avisos = [
    ...errores.map((x) => `Línea ${x.n} («${esc(x.texto.slice(0, 60))}»): ${esc(x.motivo)}.`),
    ...e.desconocidas.map((x) => `Línea ${x.n}: la referencia ${esc(x.ref)} no está en el catálogo.`),
    ...e.refs.filter((r) => r.empalmes).map((r) => `${esc(r.ref)}: ${r.empalmes} tramo(s) de más de 2 m necesitan empalme.`),
  ];
  out.innerHTML = (e.refs.length ? `<div class="tabla-est"><table class="est"><thead><tr><th>Referencia</th><th class="r">Premarcos</th><th class="r">Funda</th><th class="r">Barras de 2 m</th><th class="r">Aprovech.</th><th class="r">Escuadras</th><th class="r">Fijaciones</th><th class="r">Importe</th></tr></thead>
    <tbody>${filasHtml}</tbody><tfoot><tr><th colspan="7">Total referencias (sin preparación, portes ni IVA)</th><th class="r">${eur(Math.round(tot * 100) / 100)}</th></tr></tfoot></table></div>` : '<p class="muted">No hay ninguna línea válida con una referencia del catálogo.</p>')
    + (avisos.length ? `<ul class="avisos">${avisos.map((a) => `<li>${a}</li>`).join('')}</ul>` : '');
  $('estAnadir').hidden = !e.refs.length;
}
for (const [id, k] of [['estTexto', 'texto'], ['estUnidad', 'unidad'], ['estLados', 'lados'], ['estMargen', 'margen']]) {
  $(id).value = S.lista[k];
  $(id).addEventListener('input', () => { S.lista[k] = $(id).value; guardar(); calcularEstimacion(); });
}
$('estRes').addEventListener('click', (ev) => { const b = ev.target.closest('[data-abrir]'); if (b) { ev.preventDefault(); abrir(b.dataset.abrir); } });
$('estEjemplo').addEventListener('click', () => {
  const r = catalogo[0] ? catalogo[0].ref : 'FP-REFERENCIA';
  S.lista.texto = `Referencia\tCantidad\tAncho\tAlto\n${r}\t6\t1200\t1500\n${r}\t4\t800\t2100\n${r}\t2\t2400\t1100`;
  $('estTexto').value = S.lista.texto; guardar(); calcularEstimacion();
});
$('estAnadir').addEventListener('click', () => {
  if (!estimacion) return;
  for (const r of estimacion.refs) {
    const q = { ref: r.ref, barras: Math.max(1, r.barras), escuadras: r.escuadras, fijaciones: r.fijaciones };
    const i = S.carrito.findIndex((l) => l.ref === r.ref);
    if (i >= 0) S.carrito[i] = q; else S.carrito.push(q);
  }
  guardar(); pintarCarrito();
  $('estMsg').className = 'msg ok'; $('estMsg').innerHTML = `Añadido al pedido (${estimacion.refs.length} referencia${estimacion.refs.length > 1 ? 's' : ''}). Puedes ajustar las cantidades abriendo cada ficha. <a href="#pedido">Ver el pedido</a>`;
});

cargar();
