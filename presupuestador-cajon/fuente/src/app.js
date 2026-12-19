import { seccion, OPCIONES, combinacionValida } from './geometria.js';
import { dxfSeccion, aBytes } from './dxf.js';
import { presupuesto, validar } from './precio.js';
import { svgSeccion } from './svg.js';
import { Visor3D } from './vista3d.js';

const TAR = window.AISLANTECH_TARIFAS;
if (!TAR) throw new Error('Falta config/tarifas.js');
const $ = id => document.getElementById(id);
const eur = v => v.toLocaleString('es-ES', { style: 'currency', currency: TAR.moneda || 'EUR' });
const num = (v, d = 0) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
const MODO_INTERNO = new URLSearchParams(location.search).get('modo') === 'interno';

// ---------------- estado ----------------
const CLAVES = ['ancho', 'apoyoIzq', 'apoyoDer', 'P', 'L', 'testero', 'cantidad', 'pyl', 'muro', 'referencia'];
let cfg = leerHash() || { ...TAR.porDefecto, referencia: '' };

function leerHash() {
  if (!location.hash.slice(1)) return null;
  const q = new URLSearchParams(location.hash.slice(1)), c = { ...TAR.porDefecto, referencia: '' };
  for (const k of CLAVES) if (q.has(k)) c[k] = ['pyl', 'muro'].includes(k) ? q.get(k) === '1' : k === 'referencia' ? q.get(k) : Number(q.get(k));
  return c;
}
function escribirHash() {
  const q = new URLSearchParams();
  for (const k of CLAVES) q.set(k, typeof cfg[k] === 'boolean' ? (cfg[k] ? '1' : '0') : cfg[k]);
  history.replaceState(null, '', '#' + q.toString());
}

// ---------------- opciones tipo tarjeta ----------------
function tarjetas(contenedor, nombre, valores, etiqueta) {
  $(contenedor).innerHTML = valores.map(v => `<label class="opt"><input type="radio" name="${nombre}" value="${v}"><span>${etiqueta(v)}</span></label>`).join('');
}
tarjetas('optP', 'P', OPCIONES.P, v => `<b>${v} mm</b><small>profundidad total</small>`);
tarjetas('optL', 'L', OPCIONES.L, v => `<b>${v} mm</b><small class="diam"></small>`);
tarjetas('optT', 'testero', OPCIONES.testero, v => `<b>OSB ${v} mm</b><small>${v === 15 ? 'estándar' : 'reducido'}</small>`);

function volcarFormulario() {
  for (const k of ['ancho', 'apoyoIzq', 'apoyoDer', 'cantidad', 'referencia']) $(k).value = cfg[k];
  $('pyl').checked = !!cfg.pyl; $('muro').checked = !!cfg.muro;
  for (const n of ['P', 'L', 'testero']) document.querySelectorAll(`input[name="${n}"]`).forEach(r => { r.checked = Number(r.value) === cfg[n]; });
}
function leerFormulario() {
  const v = id => { const s = $(id).value.trim(); return s === '' ? NaN : Number(s); };
  cfg = {
    ancho: v('ancho'), apoyoIzq: v('apoyoIzq'), apoyoDer: v('apoyoDer'), cantidad: v('cantidad'),
    referencia: $('referencia').value.trim(), pyl: $('pyl').checked, muro: $('muro').checked,
    P: Number(document.querySelector('input[name="P"]:checked')?.value),
    L: Number(document.querySelector('input[name="L"]:checked')?.value),
    testero: Number(document.querySelector('input[name="testero"]:checked')?.value),
  };
}

// ---------------- render ----------------
const visor = new Visor3D($('visor'), $('tip'));
let ultimo = null;

function actualizar({ reencuadrar = false } = {}) {
  leerFormulario();
  // Con P = 210 solo existe la pared de 25 mm: se cambia automáticamente.
  if (Number.isFinite(cfg.P) && Number.isFinite(cfg.L) && !combinacionValida(cfg.P, cfg.L)) {
    const alt = OPCIONES.L.find(L => combinacionValida(cfg.P, L));
    document.querySelectorAll('input[name="L"]').forEach(r => { r.checked = Number(r.value) === alt; });
    aviso(`Con profundidad ${cfg.P} mm solo está disponible la pared interior de ${alt} mm`);
    cfg.L = alt;
  }
  // estado de las opciones de pared según profundidad
  document.querySelectorAll('input[name="L"]').forEach(r => {
    const L = Number(r.value), ok = combinacionValida(cfg.P, L);
    r.disabled = !ok; r.closest('.opt').classList.toggle('off', !ok);
    r.closest('.opt').querySelector('.diam').textContent = ok ? `Ø cámara ${cfg.P - L - 15} mm` : 'no disponible';
  });
  const errores = validar(cfg, TAR.limites, combinacionValida);
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  $('longitudTotal').innerHTML = Number.isFinite(lt) ? `Longitud total del cajón: <b>${num(lt)} mm</b> (hueco + apoyos)` : '';
  $('errores').hidden = !errores.length;
  $('errores').innerHTML = errores.length ? '<b>Revisa:</b><ul>' + errores.map(e => `<li>${e}</li>`).join('') + '</ul>' : '';
  document.body.classList.toggle('invalido', errores.length > 0);
  $('btnDxf').disabled = $('btnFicha').disabled = errores.length > 0;
  if (errores.length) { $('presupuesto').innerHTML = '<p class="note">Corrige los datos para calcular el presupuesto.</p>'; return; }

  const sec = seccion({ P: cfg.P, L: cfg.L });
  const pre = presupuesto(sec, cfg, TAR);
  ultimo = { sec, pre, cfg: { ...cfg } };
  const clave = `${pre.medidas.longitud}|${sec.P}`;
  if (clave !== actualizar.clave) { reencuadrar = true; actualizar.clave = clave; }   // nuevas medidas: reencuadra
  visor.construir(sec, cfg, { pyl: cfg.pyl, muro: cfg.muro, reencuadrar, corte: $('corte').checked, posCorte: $('posCorte').value / 100 });
  if (reencuadrar && $('corte').checked) visor.encuadrarCorte();
  $('seccion').innerHTML = svgSeccion(sec, cfg);
  pintarPresupuesto(pre);
  pintarDatos(sec, pre);
  escribirHash();
}

function pintarPresupuesto(p) {
  let h = '<table class="t precio">';
  if (MODO_INTERNO) {
    h += '<tr><th>Concepto (coste)</th><th class="r">Cant.</th><th class="r">Precio</th><th class="r">Importe</th></tr>';
    for (const l of p.lineas) h += `<tr><td>${l.concepto}</td><td class="r">${num(l.cant, l.ud === 'ud' ? 0 : 3)} ${l.ud}</td><td class="r">${eur(l.precio)}</td><td class="r">${eur(l.importe)}</td></tr>`;
    h += `<tr class="sub"><td colspan="3">Coste unitario × coeficiente ${num(TAR.coeficienteVenta, 2)}</td><td class="r">${eur(p.coste)}</td></tr>`;
  }
  h += `<tr><td colspan="3">Precio unitario</td><td class="r">${eur(p.unidad)}</td></tr>`;
  h += `<tr><td colspan="3">Cantidad</td><td class="r">× ${p.cantidad}</td></tr>`;
  h += `<tr><td colspan="3">Base imponible</td><td class="r">${eur(p.base)}</td></tr>`;
  h += `<tr><td colspan="3">IVA ${num(TAR.iva * 100)} %</td><td class="r">${eur(p.iva)}</td></tr>`;
  h += `<tr class="total"><td colspan="3">TOTAL</td><td class="r">${eur(p.total)}</td></tr></table>`;
  $('presupuesto').innerHTML = h;
}

function pintarDatos(sec, p) {
  const m = p.medidas, c = cfg;
  const filas = [
    ['Dimensiones (P × H × L)', `${sec.P} × ${sec.H} × ${num(m.longitud)} mm`],
    ['Hueco / apoyos', `${c.ancho} mm · izq. ${c.apoyoIzq} mm · der. ${c.apoyoDer} mm`],
    ['Pared interior (mínimo frente al rollo)', `${sec.L} mm EPS`],
    ['Pared exterior (mínimo frente al rollo)', '15 mm EPS'],
    ['Ø cámara del rollo', `${sec.rollo.D} mm`],
    ['Abertura inferior entre paredes', `${sec.b - sec.a} mm`],
    ['Testeros', `2 × OSB ${c.testero} mm`],
    ['Volumen de EPS', `${num(m.volEPS, 4)} m³`],
    ['Cara interior', c.pyl ? 'placa de yeso laminado 12,5 mm (obra)' : 'sin placa'],
  ];
  $('datos').innerHTML = filas.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('');
}

// ---------------- acciones ----------------
function fechaHoy() { return new Date().toLocaleDateString('es-ES'); }
function descargarDxf() {
  if (!ultimo) return;
  const { sec, cfg: c } = ultimo;
  const txt = dxfSeccion(sec, { ...c, fecha: fechaHoy() });
  const nombre = `cajon_tunel_P${sec.P}_L${sec.L}_${c.ancho + c.apoyoIzq + c.apoyoDer}mm${c.referencia ? '_' + c.referencia.replace(/[^\w-]+/g, '_').slice(0, 30) : ''}.dxf`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([aBytes(txt)], { type: 'application/dxf' }));
  a.download = nombre; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  aviso(`DXF descargado: ${nombre}`);
}

function ficha() {
  if (!ultimo) return;
  const { sec, pre, cfg: c } = ultimo;
  const img = visor.captura();
  $('ficha').innerHTML = `
    <div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>Cajón túnel a medida · Ficha técnica y presupuesto</b><br>${fechaHoy()}${c.referencia ? ' · Ref.: ' + escapar(c.referencia) : ''}</div></div>
    <div class="f-g"><img src="${img}" alt="Modelo 3D"><div>${svgSeccion(sec, c)}</div></div>
    <table class="t">${$('datos').innerHTML}</table>
    <h3>Presupuesto</h3>${$('presupuesto').innerHTML}
    <p class="note">${TAR.ejemplo ? '<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ' : ''}Precio orientativo sujeto a revisión técnica. Geometría según el modelo paramétrico «Cajón a medida». Las prestaciones térmicas se acreditan aparte con el cálculo Aislantherm del cajón instalado.</p>`;
  window.print();
}
const escapar = s => s.replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

function aviso(t) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(aviso._t); aviso._t = setTimeout(() => el.classList.remove('on'), 2600); }

// ---------------- eventos ----------------
$('form').addEventListener('input', () => actualizar());
$('form').addEventListener('change', () => actualizar());
$('form').addEventListener('submit', e => e.preventDefault());
$('btnDxf').addEventListener('click', descargarDxf);
$('corte').addEventListener('change', () => {
  $('posCorte').disabled = !$('corte').checked; actualizar();
  if ($('corte').checked) visor.encuadrarCorte(); else visor.encuadrar();
});
$('posCorte').addEventListener('input', () => actualizar());
$('btnFicha').addEventListener('click', ficha);
$('btnEncuadrar').addEventListener('click', () => ($('corte').checked ? visor.encuadrarCorte() : visor.encuadrar()));
$('btnReiniciar').addEventListener('click', () => { cfg = { ...TAR.porDefecto, referencia: '' }; volcarFormulario(); actualizar({ reencuadrar: true }); });
$('btnEnlace').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href); aviso('Enlace copiado: abre esta misma configuración'); }
  catch { aviso('No se pudo copiar; copia la dirección de la barra del navegador'); }
});
$('avisoTarifa').hidden = !TAR.ejemplo;
if (MODO_INTERNO) document.body.classList.add('interno');

volcarFormulario();
actualizar({ reencuadrar: true });
window.PRESUPUESTADOR = { estado: () => ultimo, actualizar };
