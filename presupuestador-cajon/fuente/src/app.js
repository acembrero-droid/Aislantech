import { seccion, OPCIONES, combinacionValida, H0, alturaCatalogo, LIMITES_PERSONALIZADA, LIMITES_GRANDE, alturaMedida, formatoDe, LAMINA_ESPESORES, RECRECIDO, registrarPremarcos, PREMARCO } from './geometria.js';
import { CATALOGO as CATALOGO_PREMARCO } from '../../../presupuestador-premarco/fuente/src/perfil.js';
import { dxfSeccion, dxfVarias, aBytes } from './dxf.js';
import { ifcCajones } from './ifc.js';
import { sistemaCO2, abrirCalculadoraCO2, huellaCajon } from './co2.js';
import { opcionesAcustica, fichaCajon } from './ficha.js';
import { atenuacion, AVISO_ACUSTICA } from './acustica.js';
import { placaDe, PLACAS_POR_DEFECTO, PLACA_ESPESORES, PLACA_CAPAS } from './placa.js';
import { presupuesto, totalPresupuesto, validar, material, materialRecrecido, aplicarPreciosPanel, totalesPedido, ENTREGAS_CAJON, minimoEnvioBarcelona, problemaEntrega, esCPBarcelona } from './precio.js';
import { svgSeccion } from './svg.js';
import { valorCrudo, lineasDeEnlace, MAX_LINEAS_ENLACE } from './enlace.js';
import { Visor3D } from './vista3d.js';
import { VisorCartela } from './detalle3d.js';
import { guiaMontaje } from './montaje.js';
import { VENTANA_POR_DEFECTO, enrollado } from './ventana.js';
import { APOYO, SALIDAS, salidaDe, apoyo, rolloMaximo, limitaApoyo } from './apoyos.js';
import { datosViento, comprobarPersiana, VIENTO_POR_DEFECTO, ENTORNOS, LIMITES_PERSIANA, altoValido } from './viento.js';
import { MATERIALES_MARCO, inerciaValida, rigidezMarco, opcionesFlecha, resistenciaPlaca, motivoNoCalculada, datosFlecha, calcularFlecha, textoMotivos, textoCartelas, LIMITES_FLECHA, CARTELA, PIEZA, CINTAS, SEPARACION_CINTA, numCintas } from './flecha.js';
import { linea, graficoLinea, graficoUso, graficoSeccion, RAMPA_CSS } from './graficos.js';
import { conCartelasTermico } from './cartelaTermica.js';
import { modeloTermico, parametrosSolver, calcular, resumen, pintarCampo, proyectoAislantherm, CAMARA, VERSION_NUCLEO } from './termico.js';

const TAR = window.AISLANTECH_TARIFAS;
if (!TAR) throw new Error('Falta config/tarifas.js');
const TERM = Object.assign({ ti: 20, te: 0, fRsiMin: 0.7, resolucion: 600 }, TAR.termico || {});
const $ = id => document.getElementById(id);
const eur = v => v.toLocaleString('es-ES', { style: 'currency', currency: TAR.moneda || 'EUR' });
const num = (v, d = 0) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
const dec = (v, d) => (v === null || v === undefined || !isFinite(v)) ? '—' : num(v, d);
const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const MODO_INTERNO = new URLSearchParams(location.search).get('modo') === 'interno';
const CLAVE_LS = 'aislantech.presupuestador.cajon.v2';
const CLAVE_AISLANTHERM = 'aislantech.aislantherm.importar';
const URL_AISLANTHERM = '../Aislantherm%20v2.html?importar=presupuestador';
const fechaHoy = () => new Date().toLocaleDateString('es-ES');

// =========================== ESTADO ===========================
const CLAVES = ['ancho', 'alto', 'apoyoIzq', 'apoyoDer', 'personalizada', 'grande', 'P', 'L', 'H', 'testero', 'material', 'camara', 'cantidad', 'pyl', 'pylCapas', 'pylEspesor', 'pylTipo', 'lamina', 'premarco', 'recSup', 'recInt', 'recExt', 'marco', 'inercia', 'inerciaMat', 'revoco', 'cartelas', 'salida', 'referencia'];
const BOOL = ['personalizada', 'grande', 'pyl'], TEXTO = ['referencia', 'material', 'camara', 'pylTipo', 'premarco', 'marco', 'inerciaMat', 'cartelas', 'salida'];
const defecto = () => ({ alto: 1200, lamina: 0, premarco: '', recSup: 0, recInt: 0, recExt: 0, pylCapas: 1, pylEspesor: 12.5, pylTipo: 'estandar', marco: 'alu60', inercia: 0, inerciaMat: 'aluminio', revoco: 15, cartelas: 'auto', salida: 'ext', ...TAR.porDefecto, H: TAR.porDefecto.H || H0, referencia: '' });
const LAMINA = TAR.laminaAcustica = { nombre: 'Lámina acústica de alta densidad', lambda: 0.25, precio_m2: {}, ...(TAR.laminaAcustica || {}) };
// El catálogo pasó de 230 mm de alto a la altura de su profundidad: pone al día enlaces, líneas guardadas y archivos anteriores
const alDiaCfg = c => (c && !c.personalizada && !c.grande && Number.isFinite(c.P) ? { ...c, H: alturaCatalogo(c.P) } : c);
let nAlDia = 0;
const alDia = l => { const c = alDiaCfg(l.cfg); if (!c || c.H === (l.cfg.H ?? c.H)) return l; nAlDia++; return { ...l, cfg: c, termico: null, flecha: null }; };
let cfg = leerHash() || defecto();
let lineas = [];        // [{ id, cfg, termico }]
let editando = null;    // índice de la línea en edición o null
let ultimo = null;      // { sec, pre, cfg } de la configuración en edición
const cache = new Map(); // clave térmica -> { r, modelo, resumen }
try { const s = JSON.parse(localStorage.getItem(CLAVE_LS)); if (s && Array.isArray(s.lineas)) lineas = s.lineas.map(alDia); } catch { /* sin almacenamiento */ }
const guardar = () => { try { localStorage.setItem(CLAVE_LS, JSON.stringify({ lineas })); } catch { /* cuota o modo privado */ } };
// Obra de referencia del 3D (muro y forjado): solo visual, no forma parte de las líneas ni del cálculo térmico
const CLAVE_OBRA = 'aislantech.presupuestador.cajon.obra';
let obra = { muro: 300, holgura: 20, canto: 250, ...(TAR.obra || {}) };
try { Object.assign(obra, JSON.parse(localStorage.getItem(CLAVE_OBRA)) || {}); } catch { /* sin almacenamiento */ }
// Ventana y persiana de referencia (simulación en el 3D)
const CLAVE_VENTANA = 'aislantech.presupuestador.cajon.ventana';
let ventana = { ...VENTANA_POR_DEFECTO, ...(TAR.ventana || {}) };
try { Object.assign(ventana, JSON.parse(localStorage.getItem(CLAVE_VENTANA)) || {}); } catch { /* sin almacenamiento */ }
const guardarVentana = () => { try { localStorage.setItem(CLAVE_VENTANA, JSON.stringify(ventana)); } catch { /* cuota */ } };
// Persiana y viento: comunes a todo el presupuesto (sistema de lama, eje y datos de la obra para el viento)
const DV = datosViento();
const CLAVE_PERSIANA = 'aislantech.presupuestador.cajon.persiana';
function sanearPersiana(o) {
  const d = { ...VIENTO_POR_DEFECTO, ...(TAR.persiana || {}) }, r = { ...d, ...o };
  r.on = !!r.on;
  if (!DV.SISTEMAS[r.sistema]) r.sistema = d.sistema;
  r.eje = Number(r.eje); if (!DV.EJES.includes(r.eje)) r.eje = d.eje;
  if (!DV.VB_ZONA[r.zona]) r.zona = d.zona;
  if (!DV.CTE_PARAMS[r.entorno]) r.entorno = d.entorno;
  r.altura = Number(r.altura); if (!(r.altura >= LIMITES_PERSIANA.altura[0] && r.altura <= LIMITES_PERSIANA.altura[1])) r.altura = d.altura;
  return r;
}
let persiana = { ...VIENTO_POR_DEFECTO };
try { persiana = sanearPersiana(JSON.parse(localStorage.getItem(CLAVE_PERSIANA)) || {}); } catch { persiana = sanearPersiana({}); }
const guardarPersiana = () => { try { localStorage.setItem(CLAVE_PERSIANA, JSON.stringify(persiana)); } catch { /* cuota */ } };
const perDe = (c, sec) => comprobarPersiana({ ancho: c.ancho, alto: c.alto }, rolloMaximo(sec), persiana, DV);
const ventanaDe = c => ({ ...ventana, alto: altoValido(c.alto) ? c.alto : ventana.alto, sistema: persiana.sistema, eje: persiana.eje });

// Configuración a partir de parámetros con los nombres de la API (enlace de una configuración o línea de un enlace de presupuesto)
function cfgDeParams(q) {
  const c = defecto();
  for (const k of CLAVES) if (q.has(k)) c[k] = BOOL.includes(k) ? ['1', 'true', 'si', 'sí'].includes(q.get(k).trim().toLowerCase()) : TEXTO.includes(k) ? q.get(k) : Number(q.get(k));
  if (c.grande) c.personalizada = true;
  if (c.personalizada && !q.has('H')) { const h = alturaMedida(Number(c.P), Number(c.L), !!c.grande); if (Number.isFinite(h)) c.H = h; }
  return alDiaCfg(c);
}
function leerHash() {
  if (!location.hash.slice(1) || valorCrudo(location.hash) !== null) return null;   // «#lineas=…»: presupuesto completo, se carga al arrancar
  return cfgDeParams(new URLSearchParams(location.hash.slice(1)));
}
// Enlace de presupuesto con varias líneas (src/enlace.js): lo preparan la API o un asistente; aquí una persona lo revisa y pide
function cargarLineasDeEnlace() {
  const crudo = valorCrudo(location.hash);
  if (crudo === null) return;
  const h = new URLSearchParams(location.hash.slice(1)), qs = lineasDeEnlace(crudo);
  history.replaceState(null, '', location.pathname + location.search);          // al recargar no se vuelven a cargar
  const nuevas = [], malas = [];
  qs.slice(0, MAX_LINEAS_ENLACE).forEach((q, i) => {
    const c = cfgDeParams(q), err = q.has('ancho') ? validar(c, TAR.limites) : ['falta el ancho del hueco'];
    if (err.length) malas.push(`línea ${i + 1}: ${err[0]}`);
    else nuevas.push({ id: Date.now().toString(36) + i.toString(36) + Math.random().toString(36).slice(2, 5), cfg: c, termico: null, flecha: null });
  });
  if (qs.length > MAX_LINEAS_ENLACE) malas.push(`solo se cargan las ${MAX_LINEAS_ENLACE} primeras líneas`);
  if (!nuevas.length) { aviso(`El enlace no trae ninguna línea válida${malas.length ? ` (${malas[0]})` : ''}`, 8000); return; }
  if (lineas.length && !confirm(`Este enlace trae un presupuesto de ${nuevas.length} línea${nuevas.length > 1 ? 's' : ''}. ¿Sustituye a las ${lineas.length} que ya tienes?`)) return;
  if (['zona', 'entorno', 'altura'].some(k => h.has(k))) {
    persiana = sanearPersiana({ ...persiana, ...(h.has('zona') && { zona: h.get('zona').toUpperCase() }), ...(h.has('entorno') && { entorno: h.get('entorno').toUpperCase() }), ...(h.has('altura') && { altura: h.get('altura') }) });
    guardarPersiana(); volcarPersiana();
  }
  lineas = nuevas; cfg = { ...nuevas[0].cfg }; volcarFormulario();
  salirEdicion(); guardar();
  aviso(`${nuevas.length} línea${nuevas.length > 1 ? 's' : ''} cargada${nuevas.length > 1 ? 's' : ''} desde el enlace: revísalas antes de hacer el pedido.${malas.length ? ` No se han cargado: ${malas.join('; ')}.` : ''}`, malas.length ? 10000 : 6000);
}
function escribirHash() {
  const q = new URLSearchParams();
  for (const k of CLAVES) q.set(k, typeof cfg[k] === 'boolean' ? (cfg[k] ? '1' : '0') : cfg[k]);
  history.replaceState(null, '', '#' + q.toString());
}

// =========================== FORMULARIO ===========================
function tarjetas(contenedor, nombre, valores, etiqueta) {
  $(contenedor).innerHTML = valores.map(v => `<label class="opt"><input type="radio" name="${nombre}" value="${v}"><span>${etiqueta(v)}</span></label>`).join('');
}
tarjetas('optP', 'P', OPCIONES.P, v => `<b>${v} mm</b><small>${alturaCatalogo(v)} mm de alto</small>`);
tarjetas('optL', 'L', OPCIONES.L, v => `<b>${v} mm</b><small class="diam"></small>`);
tarjetas('optSalida', 'salida', ['ext', 'int'], v => `<b>${v === 'ext' ? 'Por fuera' : 'Por dentro'}</b><small>${v === 'ext' ? 'alejada de la ventana' : 'junto a la ventana'}</small>`);
tarjetas('optT', 'testero', OPCIONES.testero, v => `<b>OSB ${v} mm</b><small>${v === 15 ? 'estándar' : 'reducido'}</small>`);
$('material').innerHTML = (TAR.materiales || []).map(m => `<option value="${esc(m.id)}">${esc(m.nombre)} · λ ${num(m.lambda, 3)}</option>`).join('');
// Premarcos: catálogo del presupuestador de fundas + los DXF que el cliente subió allí (mismo navegador)
const nombrePremarco = id => (CATALOGO_PREMARCO.find(p => p.id === id) || premarcosSubidos()[id] || { nombre: id }).nombre;
const LS_PREMARCOS = 'aislantech.presupuestador.premarco.perfiles';
const premarcosSubidos = () => { try { return JSON.parse(localStorage.getItem(LS_PREMARCOS) || '{}') || {}; } catch { return {}; } };
registrarPremarcos(id => premarcosSubidos()[id] || null);
function opcionesPremarco() {
  const sub = Object.values(premarcosSubidos());
  $('premarco').innerHTML = '<option value="">Sin premarco (perfil T interior)</option>'
    + `<optgroup label="Catálogo">${CATALOGO_PREMARCO.map(p => `<option value="${p.id}">${esc(p.nombre)}</option>`).join('')}</optgroup>`
    + (sub.length ? `<optgroup label="Subidos en el presupuestador de fundas">${sub.map(p => `<option value="${esc(p.id)}">${esc(p.nombre)}</option>`).join('')}</optgroup>` : '');
}
opcionesPremarco();
$('lamina').innerHTML = '<option value="0">Sin lámina</option>' + LAMINA_ESPESORES.map(e => `<option value="${e}">${e} mm</option>`).join('');
const PLACAS = TAR.placasYeso || {};
const placa = c => placaDe(c, PLACAS);
$('pylCapas').innerHTML = PLACA_CAPAS.map(n => `<option value="${n}">${n === 1 ? '1 placa' : '2 placas'}</option>`).join('');
$('pylEspesor').innerHTML = PLACA_ESPESORES.map(e => `<option value="${e}">${String(e).replace('.', ',')} mm</option>`).join('');
$('pylTipo').innerHTML = Object.keys({ ...PLACAS_POR_DEFECTO, ...PLACAS }).map(k => { const p = placaDe({ pyl: true, pylTipo: k }, PLACAS); const t = (PLACAS[k] || PLACAS_POR_DEFECTO[k] || {}).corto || p.nombre; return `<option value="${k}" title="${esc(p.nombre)}">${esc(t.charAt(0).toUpperCase() + t.slice(1))} · λ ${num(p.lambda, 2)}</option>`; }).join('');
$('camara').innerHTML = Object.entries(CAMARA).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
// Texto de límites según la serie: estándar a medida (hasta 280 mm) o gran formato (280–380 mm, pared exterior × 1,8 y tapa × 1,5)
function textoLimites(grande) {
  const LIM = grande ? LIMITES_GRANDE : LIMITES_PERSONALIZADA, F = formatoDe(grande), n1 = v => num(v, Number.isInteger(v) ? 0 : 1);
  return `Profundidad ${LIM.P[0]}–${LIM.P[1]} mm · pared interior ${LIM.L[0]}–${LIM.L[1]} mm · altura ${LIM.H[0]}–${LIM.H[1]} mm. Cámara del rollo Ø = profundidad − pared interior − ${n1(F.ext)} mm (mínimo 100 mm).`
    + (grande ? ` Gran formato: tapa de ${F.tapa} mm (${F.sup} mm como mínimo sobre el rollo) y pared exterior de ${n1(F.ext)} mm como mínimo frente al rollo, 1,5 veces las del estándar.` : ' Para más medida, usa los recrecidos o el gran formato.');
}
const textoSerie = c => c.grande ? 'Gran formato' : 'Personalizada';
const REC_LIM = [TAR.limites.recrecidoMin ?? RECRECIDO.min, TAR.limites.recrecidoMax ?? RECRECIDO.max];
const MAT_REC = materialRecrecido(TAR);
const hayRec = c => !!(c.recSup || c.recInt || c.recExt);
const textoRec = c => [c.recSup && `sup. ${num(c.recSup)}`, c.recInt && `int. ${num(c.recInt)}`, c.recExt && `ext. ${num(c.recExt)}`].filter(Boolean).join(' · ');

const OPF = opcionesFlecha(TAR);
$('marco').innerHTML = Object.entries(OPF.marcos).map(([k, m]) => `<option value="${esc(k)}">${esc(m.nombre)}</option>`).join('') + '<option value="propio">Introducir su inercia</option>';
$('inerciaMat').innerHTML = Object.entries(MATERIALES_MARCO).map(([k, m]) => `<option value="${k}">${m.nombre}</option>`).join('');
$('cartelas').innerHTML = '<option value="auto">Las necesarias</option><option value="0">Ninguna</option>' + Array.from({ length: LIMITES_FLECHA.cartelasMax }, (_, i) => `<option>${i + 1}</option>`).join('');

function volcarFormulario() {
  for (const k of ['ancho', 'apoyoIzq', 'apoyoDer', 'cantidad', 'referencia', 'material', 'camara']) $(k).value = cfg[k] ?? '';
  $('alto').value = Number.isFinite(cfg.alto) && cfg.alto > 0 ? cfg.alto : '';
  $('pyl').checked = !!cfg.pyl;
  $('pylCapas').value = String(cfg.pylCapas || 1); $('pylEspesor').value = String(cfg.pylEspesor || 12.5); $('pylTipo').value = cfg.pylTipo || 'estandar';
  marcarPlaca();
  $('lamina').value = String(cfg.lamina || 0);
  $('marco').value = OPF.marcos[cfg.marco] || cfg.marco === 'propio' ? cfg.marco : 'nd'; $('inercia').value = cfg.inercia > 0 ? cfg.inercia : ''; $('inerciaMat').value = MATERIALES_MARCO[cfg.inerciaMat] ? cfg.inerciaMat : 'aluminio'; $('revoco').value = Number.isFinite(cfg.revoco) ? cfg.revoco : ''; $('cartelas').value = String(cfg.cartelas ?? 'auto');
  opcionesPremarco(); $('premarco').value = cfg.premarco || '';
  for (const k of RECRECIDO.claves) $(k).value = cfg[k] > 0 ? cfg[k] : '';
  document.querySelector(`input[name="tipoSec"][value="${cfg.grande ? 'gran' : cfg.personalizada ? 'per' : 'cat'}"]`).checked = true;
  $('Pp').value = cfg.P; $('Lp').value = cfg.L; $('Hp').value = cfg.H; alturaPropia = !!cfg.personalizada && cfg.H !== alturaMedida(cfg.P, cfg.L, !!cfg.grande);
  for (const n of ['P', 'L', 'testero']) document.querySelectorAll(`input[name="${n}"]`).forEach(r => { r.checked = Number(r.value) === cfg[n]; });
  document.querySelector(`input[name="salida"][value="${salidaDe(cfg)}"]`).checked = true;
  mostrarTipo();
}
function mostrarTipo() { ponerAltura();
  const t = document.querySelector('input[name="tipoSec"]:checked').value, per = t !== 'cat';
  $('secCatalogo').hidden = per; $('secPersonal').hidden = !per;
  $('limitesPer').textContent = textoLimites(t === 'gran');
}
function leerFormulario() {
  const v = id => { const s = $(id).value.trim(); return s === '' ? NaN : Number(s); };
  const tipo = document.querySelector('input[name="tipoSec"]:checked').value, per = tipo !== 'cat';
  const radio = n => Number(document.querySelector(`input[name="${n}"]:checked`)?.value);
  cfg = {
    ancho: v('ancho'), alto: v('alto'), apoyoIzq: v('apoyoIzq'), apoyoDer: v('apoyoDer'), cantidad: v('cantidad'),
    referencia: $('referencia').value.trim(), pyl: $('pyl').checked, pylCapas: Number($('pylCapas').value) || 1, pylEspesor: Number($('pylEspesor').value) || 12.5, pylTipo: $('pylTipo').value || 'estandar', lamina: Number($('lamina').value) || 0, premarco: $('premarco').value || '', material: $('material').value, camara: $('camara').value,
    marco: $('marco').value, inercia: v('inercia') || 0, inerciaMat: $('inerciaMat').value, revoco: v('revoco'), cartelas: $('cartelas').value, salida: document.querySelector('input[name="salida"]:checked')?.value || 'ext',
    personalizada: per, grande: tipo === 'gran', testero: radio('testero'),
    P: per ? v('Pp') : radio('P'), L: per ? v('Lp') : radio('L'), H: per ? v('Hp') : alturaCatalogo(radio('P')),
  };
  for (const k of RECRECIDO.claves) { const x = v(k); cfg[k] = Number.isNaN(x) ? 0 : x; }   // vacío = sin recrecido
}

// =========================== CÁLCULO TÉRMICO ===========================
const lambdaDe = c => material(TAR, c.material).lambda;
const claveTermica = c => [c.P, c.L, c.H, ...(c.grande ? ['G'] : []), ...(hayRec(c) ? [`r${c.recSup || 0}/${c.recInt || 0}/${c.recExt || 0}/${MAT_REC.lambda}`] : []), lambdaDe(c), placa(c) ? placa(c).clave : 0, c.lamina || 0, c.lamina ? LAMINA.lambda : '', c.premarco || '', c.camara, TERM.ti, TERM.te, TERM.resolucion].join('|');
function modeloDe(c) { const m = material(TAR, c.material); return modeloTermico(seccion(c), { mat: { nombre: m.nombre, lambda: m.lambda }, pyl: c.pyl, placa: placa(c), camara: c.camara, lamina: LAMINA, recrecido: { nombre: MAT_REC.nombre, lambda: MAT_REC.lambda } }); }

async function termica(c, alProgreso) {
  const k = claveTermica(c);
  if (cache.has(k) && cache.get(k).r) return cache.get(k);
  const modelo = modeloDe(c);
  const r = await calcular(parametrosSolver(modelo, { res: TERM.resolucion, ti: TERM.ti, te: TERM.te, mallado: true }), alProgreso);
  const ent = { r, modelo, resumen: resumen(r, { ti: TERM.ti, te: TERM.te, fRsiMin: TERM.fRsiMin }) };
  cache.set(k, ent);
  while (cache.size > 8) cache.delete(cache.keys().next().value);   // los campos ocupan memoria
  // las líneas con la misma configuración térmica reciben el resultado
  let cambio = false;
  for (const l of lineas) if (claveTermica(l.cfg) === k) { l.termico = { ...ent.resumen, clave: k }; cambio = true; }
  if (cambio) { guardar(); pintarLineas(); }
  return ent;
}
function resumenGuardado(c) {
  const k = claveTermica(c);
  if (cache.has(k)) return cache.get(k).resumen;
  const l = lineas.find(x => x.termico && claveTermica(x.cfg) === k);
  return l ? l.termico : null;
}
const progresoTxt = p => p && p.stage ? `${p.stage === 'U' ? 'Cálculo de U' : p.stage === 'fRsi' ? 'Cálculo de fRsi' : 'Comprobación de malla'} · iteración ${p.iter ?? ''}` : 'Calculando…';

async function calcularEditor() {
  if (!ultimo) return;
  const c = { ...ultimo.cfg };
  $('btnTermico').disabled = true; $('termEstado').textContent = 'Calculando con Aislantherm v2…';
  try { await termica(c, p => { $('termEstado').textContent = progresoTxt(p); }); }
  catch (e) { $('termEstado').innerHTML = `<span class="ko">Error en el cálculo: ${esc(e.message)}</span>`; }
  finally { $('btnTermico').disabled = false; pintarTermico(); }
}

// Con cartelas, cada una es un puente térmico puntual (χ): sube U y baja el fRsi. null si no hay cartelas.
const termCartelas = (c, s) => { const f = s && flechaGuardada(c); return f ? conCartelasTermico(s, { L: c.L, H: c.H, ancho: c.ancho, N: f.N, pl: placa(c), rec: { sup: c.recSup, int: c.recInt }, lambdaRec: MAT_REC.lambda }) : null; };
const celdaTermCartelas = (c, s) => { const t = termCartelas(c, s); return t ? `<br><small class="${t.cumple ? '' : 'ko'}">con cartelas: U ${dec(t.U, 3)}, f<sub>Rsi</sub> ${dec(t.fRsi, 2)}</small>` : ''; };
function kpisCartelas(t) {
  return !t ? '' : `
    <div class="kpi"><div class="kpi-l">U con ${textoCartelas(t.N)}</div><div class="kpi-v">${dec(t.U, 3)} <small>W/(m²K)</small></div><div class="kpi-s">χ ${dec(t.chi, 3)} W/K cada una</div></div>
    <div class="kpi ${t.cumple ? 'ok' : 'bad'}"><div class="kpi-l">f<sub>Rsi</sub> en la cartela</div><div class="kpi-v">${dec(t.fRsi, 2)}</div><div class="kpi-s">${t.cumple ? '✔ cumple' : '✘ riesgo de condensación:'} ≥ ${dec(t.fRsiMin, 2)}</div></div>`;
}
function kpisHtml(s) {
  if (!s) return '';
  const avisos = [];
  if (!s.convergido) avisos.push('<div class="errbox">Cálculo no convergido: no uses estos valores.</div>');
  if (s.malla !== null && s.malla >= 0.01) avisos.push(`<div class="warn">Malla: L2D varía ${dec(s.malla * 100, 2)} % (criterio &lt; 1 %).</div>`);
  return `${avisos.join('')}
    <div class="kpi"><div class="kpi-l">U<sub>sb</sub></div><div class="kpi-v">${dec(s.U, 3)} <small>W/(m²K)</small></div></div>
    <div class="kpi ${s.cumpleFRsi ? 'ok' : 'bad'}"><div class="kpi-l">f<sub>Rsi</sub></div><div class="kpi-v">${dec(s.fRsi, 3)}</div><div class="kpi-s">${s.cumpleFRsi ? '✔ cumple' : '✘ no cumple'} ≥ ${dec(s.fRsiMin, 2)}</div></div>
    <div class="kpi"><div class="kpi-l">θ<sub>si,min</sub></div><div class="kpi-v">${dec(s.tsiMin, 1)} <small>°C</small></div><div class="kpi-s">${s.ti} / ${s.te} °C</div></div>`;
}
function pintarTermico() {
  const ok = !!ultimo;
  $('btnTermico').disabled = !ok;
  if (!ok) { $('termKpis').innerHTML = ''; $('campo').hidden = true; ['btnInforme', 'btnAislantherm', 'btnProyecto'].forEach(b => { $(b).disabled = true; }); return; }
  const c = ultimo.cfg, ent = cache.get(claveTermica(c)), s = resumenGuardado(c);
  $('termKpis').innerHTML = kpisHtml(s) + kpisCartelas(termCartelas(c, s));
  $('btnInforme').disabled = !s; $('btnAislantherm').disabled = $('btnProyecto').disabled = false;
  if (ent && ent.r) { $('campo').hidden = false; pintarCampo($('campo'), ent.r, ent.modelo, TERM); }
  else $('campo').hidden = true;
  if (!$('btnTermico').disabled) $('termEstado').innerHTML = s
    ? `Calculado con el núcleo Aislantherm ${esc(s.version)} · malla ${s.malla !== null ? dec(s.malla * 100, 2) + ' %' : '—'} · λ ${num(lambdaDe(c), 3)} (${esc(material(TAR, c.material).nombre)})`
    : 'Sin calcular para esta configuración. Tarda unos segundos.';
}

// =========================== RENDER ===========================
const visor = new Visor3D($('visor'), $('tip'));
// Detalle de la cartela en «Fijación a la obra»: solo se rehace si cambia la sección o la vista
const visorCartela = new VisorCartela($('visorCartela'), $('tip')); let claveDetalle = '';
function pintarDetalle(sec) {
  const cabe = sec.L - CARTELA.tapa >= CARTELA.fondoMin, despiece = document.querySelector('input[name=vistaCartela]:checked').value === 'despiece', k = [sec.P, sec.L, sec.H, sec.rec && sec.rec.sup, sec.grande, despiece].join();
  $('detalleCartela').hidden = !cabe; $('detalleNo').hidden = cabe; if (!cabe || k === claveDetalle) return;
  claveDetalle = k; visorCartela.detalle(sec, { despiece });
}

function actualizar({ reencuadrar = false } = {}) {
  leerFormulario();
  leerPersiana();
  if (!cfg.personalizada && Number.isFinite(cfg.P) && Number.isFinite(cfg.L) && !combinacionValida(cfg.P, cfg.L)) {
    const alt = OPCIONES.L.find(L => combinacionValida(cfg.P, L));
    document.querySelectorAll('input[name="L"]').forEach(r => { r.checked = Number(r.value) === alt; });
    aviso(`Con profundidad ${cfg.P} mm solo está disponible la pared interior de ${alt} mm`);
    cfg.L = alt;
  }
  document.querySelectorAll('input[name="L"]').forEach(r => {
    const L = Number(r.value), ok = combinacionValida(cfg.P, L);
    r.disabled = !ok; r.closest('.opt').classList.toggle('off', !ok);
    r.closest('.opt').querySelector('.diam').textContent = ok ? `Ø cámara ${cfg.P - L - 15} mm` : 'no disponible';
  });
  const errores = validar(cfg, TAR.limites);
  const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer;
  $('longitudTotal').innerHTML = Number.isFinite(lt) ? `Longitud total del cajón: <b>${num(lt)} mm</b> (hueco + apoyos)` : '';
  $('diamCamara').textContent = Number.isFinite(cfg.P - cfg.L) ? `Ø cámara del rollo: ${num(cfg.P - cfg.L - formatoDe(cfg.grande).ext, 1)} mm · altura ${num(cfg.H)} mm` : '';
  const Pt = cfg.P + (cfg.recInt || 0) + (cfg.recExt || 0), Ht = cfg.H + (cfg.recSup || 0);
  $('recNota').textContent = `Primero el superior (ancho = profundidad del cajón); después interior y exterior, de la base a la coronación del superior. Espesor de ${REC_LIM[0]} a ${REC_LIM[1]} mm, en ${MAT_REC.nombre} (λ ${num(MAT_REC.lambda, 3)}).`
    + (hayRec(cfg) && Number.isFinite(Pt + Ht) ? ` Sección total: ${num(Pt)} × ${num(Ht)} mm.` : '');
  $('premarcoNota').textContent = cfg.premarco ? `El cajón apoya en el dintel del premarco, que queda alojado en la base de la pared interior (holgura ${num(PREMARCO.holgura, 1)} mm). Sustituye al perfil T interior. Las jambas del premarco llevan la funda de EPS (presupuestador de fundas, remate superior «cajón túnel»).` : '';
  $('errores').hidden = !errores.length;
  $('errores').innerHTML = errores.length ? '<b>Revisa:</b><ul>' + errores.map(e => `<li>${esc(e)}</li>`).join('') + '</ul>' : '';
  document.body.classList.toggle('invalido', errores.length > 0);
  $('btnDxf').disabled = $('btnIfc').disabled = $('btnCO2').disabled = $('btnAnadir').disabled = errores.length > 0;
  if (errores.length) { ultimo = null; $('precioLinea').textContent = ''; $('acustica').innerHTML = ''; $('persianaRes').innerHTML = ''; pintarTermico(); pintarFlecha(); return; }

  const sec = seccion(cfg);
  const pre = presupuesto(sec, conCartelas(cfg), TAR);
  ultimo = { sec, pre, cfg: { ...cfg } };
  const clave = `${pre.medidas.longitud}|${sec.envolvente.ancho}|${sec.envolvente.alto}`;
  if (clave !== actualizar.clave) { reencuadrar = true; actualizar.clave = clave; }
  visor.construir(sec, cfg, { placa: placa(cfg), muro: $('muro').checked, tapa: $('tapaReg').checked, fijaciones: fijacionesDe(cfg), obra, ventana: ventanaDe(cfg), reencuadrar, corte: $('corte').checked, posCorte: $('posCorte').value / 100 });
  pintarSimulacion();
  pintarDetalle(sec);
  if (reencuadrar && $('corte').checked) visor.encuadrarCorte();
  pintarPersiana(sec);
  pintarAcustica(sec);
  $('seccion').innerHTML = svgSeccion(sec, cfg, PLACAS);
  $('precioLinea').innerHTML = `${sec.catalogo ? '' : `<span class="badge">${textoSerie(cfg)}</span> `}Precio de esta línea: <b>${eur(pre.unidad)}</b> /ud × ${pre.cantidad}${sumaCartelas(pre)} = <b>${eur(pre.base)}</b> + IVA${textoPrecioCartelas(pre)}`;
  pintarDatos(sec, pre);
  pintarTermico();
  pintarFlecha();
  programarFlecha();
  escribirHash();
}

// =========================== FLECHA DEL CAJÓN ===========================
// Se calcula sola en un Web Worker al cambiar los datos. Cada línea guarda su resumen; el número de cartelas entra en el
// presupuesto como concepto aparte.
const flechas = new Map();   // clave → { resumen, dibujo } | { error }
const enCurso = new Map();
const vientoFlecha = () => ({ zona: persiana.zona, entorno: persiana.entorno, altura: persiana.altura });
const completa = c => ({ ...defecto(), ...c });
const claveFlecha = c => JSON.stringify(datosFlecha(completa(c), vientoFlecha(), TAR));
function flechaDe(c) {   // resumen, { error } o null si falta calcularla
  const k = claveFlecha(c), m = flechas.get(k);
  if (m) return m.error ? m : m.resumen;
  const l = lineas.find(x => x.flecha && x.flecha.clave === k);
  return l ? l.flecha : null;
}
const flechaGuardada = c => { const r = motivoNoCalculada(completa(c)) ? null : flechaDe(c); return r && !r.error ? { ...r, clave: claveFlecha(c) } : null; };
const fijacionesDe = c => { const r = $('fijaciones').checked ? flechaGuardada(c) : null; return r && r.zCartelas ? { cartelas: r.zCartelas, cintas: cintasDesplazadas(r), cintasExt: r.carasCinta === 2 ? r.cintas : [], fondo: r.fondo, tapa: CARTELA.tapa, espesor: CARTELA.espesor } : null; };
const flechaPendiente = c => !motivoNoCalculada(completa(c)) && !flechaDe(c);
const conCartelas = c => { const r = flechaGuardada(c); return { ...c, nCartelas: r ? r.N : 0 }; };
async function flecha(c) {
  const k = claveFlecha(c);
  if (flechas.has(k)) return;
  if (!enCurso.has(k)) enCurso.set(k, calcularFlecha(JSON.parse(k)).then(r => { flechas.set(k, r); }, e => { flechas.set(k, { error: e.message }); }).finally(() => enCurso.delete(k)));
  await enCurso.get(k);
  while (flechas.size > 25) flechas.delete(flechas.keys().next().value);
}
let esperaFlecha;
function programarFlecha() {
  clearTimeout(esperaFlecha);
  if (!ultimo || motivoNoCalculada(completa(ultimo.cfg)) || flechas.has(claveFlecha(ultimo.cfg))) return;
  esperaFlecha = setTimeout(async () => { if (!ultimo) return; const k = claveFlecha(ultimo.cfg); await flecha(ultimo.cfg); if (ultimo && claveFlecha(ultimo.cfg) === k) actualizar(); }, 500);
}
let revisando = false;
async function revisarFlechas() {   // líneas sin resultado, o calculadas con otro viento
  if (revisando) return; revisando = true;
  let hechas = false;
  try {
    for (let l; (l = lineas.find(x => flechaPendiente(x.cfg)));) { const k = claveFlecha(l.cfg); await flecha(l.cfg); const m = flechas.get(k); if (m && m.resumen) l.flecha = { ...m.resumen, clave: k }; hechas = true; }
    let cambio = hechas;
    for (const l of lineas) { const g = flechaGuardada(l.cfg); if (JSON.stringify(g) !== JSON.stringify(l.flecha || null)) { l.flecha = g; cambio = true; } }
    revisando = false;
    if (cambio) { guardar(); pintarLineas(); }
  } finally { revisando = false; }
}
function textoFlecha(c) {
  const no = motivoNoCalculada(completa(c)); if (no) return `no calculada: ${esc(no)}`;
  const r = flechaDe(c); if (!r) return 'calculando…';
  if (r.error) return `no calculada: ${esc(r.error)}`;
  return `hacia la vivienda ${num(r.dentro, 1)} mm de ${num(r.limViento ?? r.lim, 1)} · hacia abajo ${num(r.abajo, 1)} mm de ${num(r.lim, 1)} · ${textoCartelas(r.N)}${r.cintas && r.cintas.length ? ` · ${textoCintas(numCintas(r))}` : ''} · ${r.cumple ? 'cumple' : '<b class="ko">pendiente de revisión técnica</b>'}`;
}
function chipFlecha(c) {
  const r = motivoNoCalculada(completa(c)) ? null : flechaDe(c), cl = !r || r.error ? '' : r.cumple ? 'ok' : 'ko';
  return `<div class="fle-chip ${cl}">Flecha: ${textoFlecha(c)}</div>`;
}
const textoPrecioCartelas = pre => !pre.cartelas.porCajon ? '' : pre.cartelas.pendiente ? `<br>${textoCartelas(pre.cartelas.total)} al forjado: <b>precio aparte, a consultar</b>` : '';
const nomCartelas = c => textoCartelas(c.total) + (c.alta ? (c.total > 1 ? ' altas' : ' alta') : '');
const sumaCartelas = pre => pre.cartelas.porCajon && !pre.cartelas.pendiente ? ` + ${nomCartelas(pre.cartelas)} × ${eur(pre.cartelas.unidad)}` : '';
const celdaCartelas = pre => !pre.cartelas.porCajon ? '' : `<br><small>${pre.cartelas.pendiente ? `+ ${textoCartelas(pre.cartelas.total)}, a consultar` : `+ ${nomCartelas(pre.cartelas)} × ${eur(pre.cartelas.unidad)}`}</small>`;
function avisoPedidoFlecha(calc) {
  const sinPrecio = calc.reduce((s, x) => s + (x.pre && x.pre.cartelas.pendiente ? x.pre.cartelas.total : 0), 0);
  const rev = lineas.map((l, i) => { const g = flechaGuardada(l.cfg); return g && !g.cumple ? i + 1 : 0; }).filter(Boolean);
  return [sinPrecio && `El importe no incluye ${textoCartelas(sinPrecio)} al forjado: te enviamos su precio aparte.`, rev.length && `Pendiente de revisión técnica por flecha: línea${rev.length > 1 ? 's' : ''} ${rev.join(', ')}.`].filter(Boolean).join(' ');
}
const notaFlecha = () => `Flecha del cajón: estimación por cálculo, sin contrastar con ensayo; no es una garantía. Viento sobre el cajón con C<sub>p</sub> ${num(OPF.cp, 2)}, ${num(OPF.parteExt)} % en la pared exterior y ${num(100 - OPF.parteExt)} % en la interior. Es distinto del C<sub>p</sub> ${num(DV.CP_PERSIANA, 2)} de la persiana, que sirve para elegir su clase según UNE-EN 13659. Admisible: ancho / ${num(OPF.limiteViento)} por viento y ancho / ${num(OPF.limite)} hacia abajo. La placa de yeso interior, si la hay, cuenta con su peso, su tipo y su grosor total, pegada en toda la cara del cajón y sin juntas abiertas; si va con pelladas sueltas o sobre perfiles propios, desmárcala. Supone el revoco sin fisurar y adherido, la rigidez del marco estimada, o la que resulta de la inercia que indiques, y forjado de hormigón macizo. Hacia abajo cuenta con todas las cintas de las dos T fijadas al forjado y tensas. Con cartelas, cuenta con el hueco superior relleno de espuma y las escuadras calzadas. Hay que confirmarlo antes de ejecutar la obra.`;
const textoCintas = n => `${n} cinta${n > 1 ? 's' : ''}`;
const montajeCintas = n => `<div class="note mt-s"><b>Fija las ${textoCintas(n)} al forjado</b>, tensas, antes de la espuma y del revoco. Van atornilladas a las dos T, ${n / 2} en la interior y ${n / 2} en la exterior, cada ${num(CINTAS.paso)} mm. Si en la interior coinciden con una cartela, desplázalas ${num(SEPARACION_CINTA)} mm. Una cinta floja no sujeta: la flecha crece lo que mida la holgura.</div>`;
const montajeCartelas = c => `<div class="note mt-s"><b>Montaje obligatorio de las cartelas</b><ol>
  <li>Calza el extremo de cada escuadra de OSB contra el forjado con un taco rígido.</li>
  <li>Rellena de espuma de poliuretano rígida (compresión de 20 kPa o más) todo el hueco entre el cajón y el forjado, sin zonas vacías. Deja libre solo el sitio de la cartela.</li>
  <li>Sube la cartela por los colisos hasta pegarla al forjado, fija los dos M10, separados 70 mm y con 100 mm de empotramiento, y aprieta los tornillos a las escuadras.</li>
  <li>Afloja los dos M8 de la pieza de plástico, bájala hasta que apoye entera en la carpintería (regula ${PIEZA.regula} mm), aprieta los M8 y atorníllala a la carpintería con sus dos tornillos. La espuma no sustituye a esta pieza.</li>
  <li>Pega al final el taco en T de EPS grafitado. Su cabeza de 5 mm debe tapar todo el acero y el OSB, a ras de la pared, sin huecos; después va la placa de yeso.</li>${c.recSup ? '\n  <li>Recrecido superior: déjale un paso de 140 mm en cada cartela. La cartela y las escuadras suben por él hasta el forjado.</li>' : ''}${c.recInt ? '\n  <li>Recrecido interior: deja sin pegar un tramo de 140 mm delante de cada cartela y colócalo al final. Fija también antes las cintas interiores.</li>' : ''}${c.recExt ? '\n  <li>Recrecido exterior: fija las cintas exteriores antes de pegarlo.</li>' : ''}${c.lamina ? '\n  <li>Lámina acústica: se interrumpe 140 mm en cada cartela. Sella las juntas con masilla acústica.</li>' : ''}</ol></div>`;
const textoInercia = c => inerciaValida(c) ? `marco con inercia de ${num(c.inercia, 1)} cm⁴ (${(MATERIALES_MARCO[c.inerciaMat] || MATERIALES_MARCO.madera).nombre.toLowerCase()})` : 'marco sin inercia válida: no se cuenta';
function pintarMarco(c) {
  $('marcoPropio').hidden = c.marco !== 'propio'; if (c.marco !== 'propio') return;
  const [a, b] = LIMITES_FLECHA.inercia, al = ['alu60', 'alu70', 'alu85'].map(k => OPF.marcos[k] && num(OPF.marcos[k].EI / MATERIALES_MARCO.aluminio.E * 100)).filter(Boolean);
  $('inerciaNota').classList.toggle('ko', !inerciaValida(c));
  $('inerciaNota').textContent = inerciaValida(c) ? `Rigidez que se usa: ${num(rigidezMarco(c, OPF.marcos), 1)} kN·m². Como referencia, las series de 60, 70 y 85 mm de la lista equivalen a ${al.join(', ')} cm⁴ de aluminio.` : `Escribe un valor entre ${a} y ${b} cm⁴. Mientras tanto, se calcula sin contar el marco.`;
}
function pintarFlecha() {
  if (ultimo) pintarMarco(ultimo.cfg);
  $('flechaNota').innerHTML = notaFlecha();
  const caja = $('flecha'), no = ultimo && motivoNoCalculada(completa(ultimo.cfg)), r = ultimo && !no ? flechaDe(ultimo.cfg) : null;
  $('flechaDetalle').hidden = !r || !!r.error;
  if (!ultimo) { caja.innerHTML = ''; return; }
  if (no || !r || r.error) { caja.innerHTML = `<p class="note">${no ? `Flecha no calculada: ${esc(no)}.` : r ? `Flecha no calculada: ${esc(r.error)}.` : 'Calculando la flecha…'}</p>`; return; }
  const k = (t, v, s, c) => `<div class="kpi ${c}"><div class="kpi-l">${t}</div><div class="kpi-v">${v}</div><div class="kpi-s">${s}</div></div>`, adm = v => `admisible ${num(v, 1)} mm`;
  const mot = textoMotivos(r, num(ultimo.cfg.L));
  caja.innerHTML = `<div class="kpis">${k('Hacia la vivienda, por viento', `${num(r.dentro, 1)} <small>mm</small>`, adm(r.limViento), r.dentro <= r.limViento ? 'ok' : 'bad')}${k('Hacia abajo, a largo plazo', `${num(r.abajo, 1)} <small>mm</small>`, adm(r.lim), r.abajo <= r.lim ? 'ok' : 'bad')}${k('Cartelas al forjado', r.N, r.N ? `${CARTELA.espesor} mm, dos M10 cada una` : 'ninguna', '')}${k('Cintas al forjado', numCintas(r), r.cintas.length ? `${r.cintas.length} en cada T, tiro hasta ${num(r.tiroCinta)} N` : 'no hacen falta', '')}</div>
    <div class="per-res mt-s ${r.cumple ? '' : 'ko'}"><b>${r.cumple ? `Cumple ${r.N ? 'con ' : ''}${textoCartelas(r.N)}${r.N ? ' al forjado' : ''}` : 'Pendiente de revisión técnica'}</b>${r.cumple ? '' : `<br>${esc(mot.charAt(0).toUpperCase() + mot.slice(1))}.`}</div>${r.cintas.length ? montajeCintas(numCintas(r)) : ''}${r.N ? montajeCartelas(ultimo.cfg) : ''}`;
  $('flechaDatos').innerHTML = [['Rigidez del marco de la ventana', rigidezMarco(ultimo.cfg, OPF.marcos) ? `${num(rigidezMarco(ultimo.cfg, OPF.marcos), 1)} kN·m²${ultimo.cfg.marco === 'propio' ? ', con la inercia indicada' : ', estimada'}` : 'no se cuenta'], ['Presión de viento sobre el cajón', `${num(r.presion)} Pa`], ['Si todo el viento fuera a la pared exterior', `${num(r.exterior, 1)} mm`], ['Si todo el viento fuera a la pared interior', `${num(r.interior, 1)} mm`],
    ['Hacia abajo, inicial', `${num(r.inicial, 2)} mm`], ['Hacia abajo, si no se fijan las cintas', `${num(r.abajoSin, 1)} mm`], ...(ultimo.cfg.revoco > 0 ? [['Tracción en el revoco', `${num(r.revoco, 2)} de ${num(OPF.revocoResistencia, 1)} MPa`]] : []), ...(placa(ultimo.cfg) ? [['Placa de yeso', `${num(placa(ultimo.cfg).espesorTotal, 1)} mm, colabora pegada`], ['Tracción en la placa de yeso', `${num(r.placa, 2)} de ${num(resistenciaPlaca(placa(ultimo.cfg), OPF), 2)} MPa`]] : []),
    ...(r.N ? [['Cartela', `${CARTELA.ancho} × ${num(r.fondo, 1)} × ${num(r.alto)} mm, acero S235`], ['Empuje por cartela', `${num(r.empuje)} de ${num(r.empujeMax)} N`], ['Tracción por anclaje M10', `${num(r.traccion, 1)} de ${num(r.Nrd, 1)} kN`]] : [])].map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('');
  const m = flechas.get(claveFlecha(ultimo.cfg));
  $('mecanica').hidden = !m; if (m) pintarMecanica(m.dibujo, r);
}
function pintarMecanica(d, r) {
  const f = d.campo, marcas = r.zCartelas.map(z => ({ z, tipo: 'cartela' })), cintas = cintasDesplazadas(r).map(z => ({ z, tipo: 'cinta' }));
  const ley = (n, t, c) => (n ? `<span><i class="${c}"></i>${t}</span>` : '');
  graficoLinea($('gViento'), { titulo: 'Hacia la vivienda, por viento', con: linea(f, 'viento', 0), sin: r.N ? linea(f, 'vientoSin', 0) : null, nombreCon: r.N ? 'Con cartelas' : 'Sin cartelas', nombreSin: 'Sin cartelas', lim: r.limViento, luz: f.luz, marcas, leyenda: ley(r.N, 'cartela', 'm-car'), tip: $('tip') });
  graficoLinea($('gPeso'), { titulo: 'Hacia abajo, a largo plazo', con: linea(f, 'peso', 1), sin: cintas.length ? linea(f, 'pesoSin', 1) : null, nombreCon: cintas.length ? 'Con cintas' : 'Sin cintas', nombreSin: 'Sin cintas', lim: r.lim, luz: f.luz, marcas: cintas, leyenda: ley(cintas.length, 'cinta', 'm-cin'), tip: $('tip') });
  graficoUso($('gUso'), [{ nombre: 'Flecha por viento', valor: r.dentro, max: r.limViento, unidad: 'mm', d: 1 }, { nombre: 'Flecha hacia abajo', valor: r.abajo, max: r.lim, unidad: 'mm', d: 1 },
    ...(ultimo.cfg.revoco > 0 ? [{ nombre: 'Tracción en el revoco', valor: r.revoco, max: OPF.revocoResistencia, unidad: 'MPa', d: 2 }] : []),
    ...(placa(ultimo.cfg) ? [{ nombre: 'Tracción en la placa', valor: r.placa, max: resistenciaPlaca(placa(ultimo.cfg), OPF), unidad: 'MPa', d: 2 }] : []),
    ...(r.N ? [{ nombre: 'Empuje en la cartela', valor: r.empuje, max: r.empujeMax, unidad: 'N', d: 0 }, { nombre: 'Tiro del anclaje M10', valor: r.traccion, max: r.Nrd, unidad: 'kN', d: 1 }] : [])]);
  graficoSeccion($('secViento'), d, d.u, 'Viento'); graficoSeccion($('secPeso'), d, d.uPeso, 'Peso, a largo plazo');
}
// La cartela interrumpe la T: la cinta que cae encima se pone a un lado
const cintasDesplazadas = r => (r.cintas || []).map(z => { const c = r.zCartelas.find(q => Math.abs(q - z) < SEPARACION_CINTA); return c === undefined ? z : c + (c > r.luz / 2 ? 1 : -1) * SEPARACION_CINTA; });
let esperaTam; window.addEventListener('resize', () => { clearTimeout(esperaTam); esperaTam = setTimeout(() => { const m = ultimo && flechas.get(claveFlecha(ultimo.cfg)); if (m && m.dibujo) pintarMecanica(m.dibujo, m.resumen); }, 150); });

// Simulación en el visor 3D
function pintarSimulacion() {
  const m = ultimo && !motivoNoCalculada(completa(ultimo.cfg)) ? flechas.get(claveFlecha(ultimo.cfg)) : null, ok = !!(m && m.dibujo), caso = document.querySelector('input[name=sim]:checked').value;
  document.querySelectorAll('input[name=sim]').forEach(i => { if (i.value) i.disabled = !ok; });
  const fijo = caso === 'viento' ? ok && m.resumen.N > 0 : ok && m.resumen.cintas.length > 0, sin = $('simSin').checked && fijo;
  $('simSin').disabled = !fijo; $('simSinTxt').textContent = caso === 'peso' ? 'Ver sin fijar las cintas' : 'Ver sin cartelas'; $('simFila').hidden = !caso || !ok;
  if (!caso || !ok) { visor.simular(null); return; }
  const s = visor.simular({ campo: m.dibujo.campo, caso, sin, testero: ultimo.cfg.testero });
  $('simMax').textContent = `${num(s.max, s.max < 1 ? 2 : 1)} mm`; $('simEsc').textContent = `Movimiento dibujado ×${num(s.escala)}`;
}

// =========================== PERSIANA Y VIENTO ===========================
// Comprobación orientativa (src/viento.js, con las tablas de datos/persianas-viento.js): el rollo cabe en la cámara
// y, si se pide, la persiana resiste el viento de la obra. No cambia el precio.
const URL_VIENTO = '../An%C3%A1lisis%20viento%20persianas.html';
const sistemasOrden = Object.keys(DV.SISTEMAS).sort((a, b) => DV.SISTEMAS[b].tipo.localeCompare(DV.SISTEMAS[a].tipo) || a.localeCompare(b));
$('perSistema').innerHTML = ['PUR', 'EX'].map(t => `<optgroup label="${t === 'PUR' ? 'Conformadas (CONF)' : 'Extrusionadas (EXTR)'}">${sistemasOrden.filter(k => DV.SISTEMAS[k].tipo === t).map(k => { const x = DV.SISTEMAS[k]; return `<option value="${k}">${k} · cobertura ${x.cobertura} mm${x.densidad === 'AD' ? ' · alta densidad' : ''}</option>`; }).join('')}</optgroup>`).join('');
$('perEje').innerHTML = DV.EJES.map(e => `<option value="${e}">Ø ${e} mm</option>`).join('');
$('vientoZona').innerHTML = Object.entries(DV.VB_ZONA).map(([z, v]) => `<option value="${z}">${z} · vb ${v} m/s</option>`).join('');
$('vientoEntorno').innerHTML = Object.entries(ENTORNOS).map(([k, t]) => `<option value="${k}">${esc(t)}</option>`).join('');
function volcarPersiana() {
  $('perSistema').value = persiana.sistema; $('perEje').value = String(persiana.eje);
  $('vientoOn').checked = persiana.on; $('vientoZona').value = persiana.zona; $('vientoEntorno').value = persiana.entorno; $('vientoAltura').value = persiana.altura;
  marcarViento();
}
function marcarViento() {
  // La zona, el entorno y la altura sirven también para la flecha del cajón: siempre editables
  $('vientoOpciones').classList.remove('off');
}
function leerPersiana() {
  const antes = JSON.stringify(persiana);
  const alt = Number($('vientoAltura').value);
  persiana = sanearPersiana({ ...persiana, sistema: $('perSistema').value, eje: $('perEje').value, on: $('vientoOn').checked, zona: $('vientoZona').value, entorno: $('vientoEntorno').value,
    altura: $('vientoAltura').value.trim() !== '' && alt >= LIMITES_PERSIANA.altura[0] && alt <= LIMITES_PERSIANA.altura[1] ? alt : persiana.altura });
  marcarViento();
  if (JSON.stringify(persiana) !== antes) { guardarPersiana(); if (lineas.length) pintarLineas(); }
}
const ESTADO_PER = { ok: 'ok', panos: 'aviso', consultar: 'aviso', 'no-cabe': 'ko' };
function textoViento(v) {
  if (!v) return '';
  const cl = v.clase ? `clase ${v.clase}` : `por debajo de V2 (se comprueba con V2)`;
  return v.fuera ? `${cl} · alto fuera de la tabla ensayada: consultar`
    : `${cl} · ancho máx. por paño ${num(v.anchoMax)} mm → ${v.panos === 1 ? '1 paño' : `${v.panos} paños (guía intermedia)`}`;
}
const textoAlternativa = a => a ? `${a.sistema} con eje Ø ${a.eje} (rollo Ø ${num(a.D)} mm)` : 'ningún sistema de la tabla cumple: consultar';
function chipPersiana(r) {
  if (!r) return '<div class="per-chip">Persiana: sin alto del hueco</div>';
  const v = r.viento;
  const t = `${esc(r.sistema)} Ø${r.eje} · rollo Ø ${num(r.D)}/${num(r.camara)} mm${r.cabe ? '' : ' NO CABE'}${v ? ` · viento ${v.clase || '< V2'}${v.fuera ? ': consultar' : v.panos > 1 ? `: ${v.panos} paños` : ''}` : ''}`;
  return `<div class="per-chip ${ESTADO_PER[r.estado]}">Persiana: ${t}${r.estado !== 'ok' ? ` · alternativa: ${esc(textoAlternativa(r.alternativa))}` : ''}</div>`;
}
function filasPersiana(r, c) {
  const f = [['Persiana (referencia)', `${esc(persiana.sistema)} · eje Ø ${persiana.eje} mm${altoValido(c.alto) ? ` · alto ${num(c.alto)} mm` : ' · sin alto del hueco'}`]];
  if (!r) return f;
  f.push(['Rollo de la persiana subida', `Ø ≈ ${num(r.D)} mm = √(eje² + k · alto) · máximo Ø ${num(r.camara, 1)} mm · ${r.cabe ? 'cabe' : '<b class="ko">NO CABE</b>'}`]);
  const v = r.viento;
  f.push(['Viento (UNE-EN 13659 · CTE DB-SE-AE)', v ? `zona ${v.zona} (vb ${v.vb} m/s), entorno ${v.entorno}, z ${num(v.altura, 1)} m → p ≈ ${num(Math.round(v.pa))} Pa · ${textoViento(v)}` : 'sin comprobar']);
  if (r.estado !== 'ok') f.push(['Alternativa que cumple', esc(textoAlternativa(r.alternativa))]);
  return f;
}
function pintarPersiana(sec) {
  notaSalida(sec);
  const vv = ventanaDe(cfg), { D, Dmax } = enrollado(vv), dMax = rolloMaximo(sec), cabe = Dmax <= dMax;
  $('ventanaFila').classList.toggle('off', !ventana.on);
  $('ventanaCierreTxt').textContent = `${Math.round(ventana.cierre * 100)} %`;
  $('rolloInfo').className = 'obra-info' + (cabe ? '' : ' ko');
  $('rolloInfo').textContent = `${persiana.sistema} · eje Ø ${persiana.eje} · alto ${num(vv.alto)} mm${altoValido(cfg.alto) ? '' : ' (sin alto del hueco: valor de simulación)'}: rollo subido Ø ≈ ${num(Dmax)} mm · máximo Ø ${num(dMax, 1)} mm${limitaApoyo(sec) ? ', por el apoyo de madera' : ''}${cabe ? ' · cabe' : ' · NO CABE'} (ahora Ø ≈ ${num(D)} mm).`;
  const r = perDe(cfg, sec);
  let h;
  if (!r) h = `<p class="note">Indica el alto del hueco (${num(LIMITES_PERSIANA.alto[0])} a ${num(LIMITES_PERSIANA.alto[1])} mm) para comprobar el rollo${persiana.on ? ' y el viento' : ''} de esta línea.</p>`;
  else {
    const v = r.viento, est = ESTADO_PER[r.estado];
    const titulo = { ok: 'Cumple', panos: `Necesita ${v && v.panos} paños`, consultar: 'Consultar al fabricante', 'no-cabe': 'El rollo no cabe' }[r.estado];
    h = `<div class="per-res ${est}"><b>${titulo}</b> <small>· línea en edición, hueco ${num(r.ancho)} × ${num(r.alto)} mm</small>
      <ul><li>Rollo subido: Ø ≈ ${num(r.D)} mm (${esc(r.sistema)}, eje Ø ${r.eje}) · máximo Ø ${num(r.camara, 1)} mm · ${r.cabe ? 'cabe' : '<b>no cabe</b>'}</li>
      ${v ? `<li>Viento: p ≈ ${num(Math.round(v.pa))} Pa (vb ${v.vb} m/s · c<sub>e</sub> ${num(v.ce, 2)} · C<sub>p</sub> ${num(DV.CP_PERSIANA, 2)} · z ${num(v.altura, 1)} m) → ${textoViento(v)}</li>` : ''}
      ${r.estado !== 'ok' ? `<li>Alternativa: ${esc(textoAlternativa(r.alternativa))}</li>` : ''}</ul></div>`;
  }
  $('persianaRes').innerHTML = h;
  $('vientoNota').textContent = persiana.on
    ? 'Zona según el mapa de la Figura D.1 del CTE (por ejemplo, Bilbao, A Coruña y Barcelona: C; Zaragoza, Murcia y Vigo: B; Madrid, Sevilla y València: A). Ancho máximo por paño según las tablas del sistema.'
    : 'Sin marcar la casilla, de la persiana solo se comprueba que el rollo cabe. La zona, el entorno y la altura se usan siempre para la flecha del cajón.';
}
function notaPersiana() {
  const v = persiana;
  return `<p class="note"><b>Persiana:</b> ${esc(v.sistema)}, eje Ø ${v.eje} mm; rollo Ø = √(eje² + k · alto). ${v.on
    ? `<b>Viento</b> (orientativo, no cambia el precio): zona ${v.zona} (vb ${DV.VB_ZONA[v.zona]} m/s), entorno ${v.entorno}, altura del hueco más alto ${num(v.altura, 1)} m, C<sub>p</sub> ${num(DV.CP_PERSIANA, 2)}; clase según UNE-EN 13659 y ancho máximo por paño según las tablas del sistema. El fabricante de la persiana debe confirmar el sistema.`
    : 'Resistencia al viento no comprobada.'}</p>`;
}
// Enlace a la página de viento con los huecos del presupuesto (o la línea en edición) ya cargados
document.addEventListener('click', e => {
  const a = e.target.closest('#lnkViento'); if (!a) return;
  const fuente = lineas.length ? lineas.map((l, i) => ({ c: l.cfg, ref: l.cfg.referencia || `Línea ${i + 1}` })) : [{ c: cfg, ref: cfg.referencia || 'Hueco' }];
  const huecos = fuente.filter(x => altoValido(x.c.alto) && x.c.ancho > 0).map(x => ({ ref: x.ref, planta: +(persiana.altura / DV.ALTURA_PLANTA).toFixed(3), ancho: x.c.ancho, alto: x.c.alto }));
  const d = { zona: persiana.on ? persiana.zona : null, aspereza: persiana.entorno, altura: persiana.altura, sistema: persiana.sistema, eje: persiana.eje, huecos };
  a.href = `${URL_VIENTO}#presupuestador=${encodeURIComponent(JSON.stringify(d))}`;
});
$('vientoOn').addEventListener('change', marcarViento);

// =========================== ACÚSTICA (referencia) ===========================
const opcAcustica = (c = cfg) => opcionesAcustica(c, TAR);
const dB = v => num(Math.round(v));
function pintarAcustica(sec) {
  const a = atenuacion(sec, cfg, opcAcustica());
  let h;
  if (!a.fiable) h = `<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">no estimable</div></div>
    <p class="note">La pared interior sola pesa ≈ ${num(a.mInf, 1)} kg/m²: por debajo de ${num(5)} kg/m² la ley de masa no es aplicable. Marca la placa de yeso o añade la lámina acústica para obtener una referencia.</p>`;
  else {
    let mejora = '';
    if (!a.lamina) { try { const s5 = seccion({ ...cfg, lamina: 5 }); const a5 = atenuacion(s5, cfg, opcAcustica()); mejora = ` · con lámina acústica de 5 mm ≈ ${dB(a5.Dne)} dB`; } catch { /* la lámina de 5 mm no cabe (p. ej. con premarco) */ } }
    h = `<div class="kpi"><div class="kpi-l">D<sub>n,e,A</sub> estimado</div><div class="kpi-v">≈ ${dB(a.Dne)} <small>dB</small></div><div class="kpi-s">solo referencia</div></div>
    <p class="note">Pared interior: R<sub>A</sub> ≈ ${dB(a.RA)} dBA (franja inferior ${num(a.mInf, 1)} kg/m² → ${dB(a.rInf)} dBA; franja superior sin lámina ${num(a.mSup, 1)} kg/m² → ${dB(a.rSup)} dBA) · cara interior ${num(a.S, 2)} m²${mejora}.</p>`;
  }
  $('acustica').innerHTML = h + `<div class="warn aviso-ac"><b>Solo como referencia.</b> ${esc(AVISO_ACUSTICA)}${a.pyl ? '' : ' Sin la placa de yeso el valor es todavía menos fiable.'}</div>`;
  return a;
}

// Atenuación (referencia) y huella A1-A3 de un cajón, para las líneas del presupuesto
function acusticaCO2(sec, c) {
  const f = fichaCajon(sec, c, TAR);
  return { Dne: f.acustica && f.acustica.fiable ? f.acustica.Dne : null, co2: f.co2 ? f.co2.co2 : NaN };
}
const celdaAcusticaCO2 = a => `<span title="Dn,e,A estimado por ley de masa: solo referencia">${a.Dne === null ? 'D<sub>n,e,A</sub> no estimable' : `D<sub>n,e,A</sub> ≈ ${dB(a.Dne)} dB`}</span><br>${Number.isFinite(a.co2) ? `${num(a.co2, 1)} kg CO₂e/ud` : 'CO₂ —'}`;
const notaCO2 = (total, completo) => total > 0 ? `<p class="note">Huella de producción del presupuesto (A1-A3, cuna a puerta): <b>≈ ${num(total, 0)} kg CO₂e</b>${completo ? '' : ' (sin las líneas con error)'}. Factores genéricos (EPS 3,50 · OSB 0,418 · acero galvanizado 2,70 · lámina acústica 1,51 kg CO₂e/kg); no incluye placa de yeso, cola, tornillos, embalaje ni transporte. Atenuación D<sub>n,e,A</sub>: estimación por ley de masa, solo referencia; no sustituye a un ensayo.</p>` : '';

function textoApoyo(sec, c) {
  const a = apoyo(sec, 0);
  return `2 × OSB ${APOYO.e} mm, ${num(a.ancho, 1)} mm de ancho y ${[...new Set([c.apoyoIzq, c.apoyoDer])].map(v => num(v + a.largo)).join(' / ')} mm de largo · ${a.cabe ? `saliente central de ${num(a.centro, 1)} × ${APOYO.saliente} mm y dos rebajes de ${APOYO.rebaje} mm para la persiana` : '<b class="ko">sin saliente: la abertura es demasiado estrecha para los dos rebajes</b>'}`;
}
// Líneas a medida guardadas con menos altura: rollo máximo con la altura que corresponde ahora
function mejoraMedida(sec) {
  const H = alturaMedida(sec.P, sec.L, sec.grande); if (!(H > sec.H)) return '';
  try { const m = rolloMaximo(seccion({ ...cfg, H })); return ` Con ${num(H)} mm de alto admite un rollo de Ø ${num(m, 1)} mm.`; } catch { return ''; }
}
function notaSalida(sec) {
  const a = apoyo(sec, 0);
  $('salidaNota').innerHTML = `Dos tableros OSB de ${APOYO.e} mm, uno en cada extremo, hacen de apoyo sobre las jambas. ${a.cabe ? `Su parte central sobresale ${APOYO.saliente} mm hacia el hueco para atornillar la tapa de registro. La pieza es la misma en las dos opciones.` : '<b>En esta sección no caben los dos rebajes y el saliente: consulta con el taller.</b>'}${limitaApoyo(sec) ? ` <b>El saliente limita el rollo a Ø ${num(rolloMaximo(sec), 1)} mm</b>, frente a los ${num(sec.rollo.D, 1)} mm de la cámara.${mejoraMedida(sec)}` : ''}${salidaDe(cfg) === 'int' ? ' Con la persiana por dentro, la tapa queda en el lado de la calle: comprueba que se puede abrir.' : ''}`;
}
function pintarDatos(sec, p) {
  const m = p.medidas, c = cfg, mat = material(TAR, c.material);
  const filas = [
    ['Tipo', sec.catalogo ? 'Catálogo' : `${textoSerie(c)} · requiere revisión técnica`],
    ['Dimensiones (P × H × L)', `${num(sec.P, 1)} × ${num(sec.H, 1)} × ${num(m.longitud)} mm`],
    ['Recrecidos', hayRec(c) ? `${esc(MAT_REC.nombre)} λ ${num(MAT_REC.lambda, 3)}: ${textoRec(c)} mm · ${num(m.volRecrecido, 4)} m³ · sección total ${num(sec.envolvente.ancho, 1)} × ${num(sec.envolvente.alto, 1)} mm` : 'sin recrecidos'],
    ['Hueco / apoyos', `${c.ancho} mm · izq. ${c.apoyoIzq} mm · der. ${c.apoyoDer} mm`],
    ['Pared interior (mínimo frente al rollo)', `${num(sec.L, 1)} mm`],
    ['Pared exterior (mínimo frente al rollo)', `${num(sec.ext, 1)} mm`],
    ['Tapa superior', `${num(sec.formato.tapa)} mm · ${num(sec.formato.sup)} mm como mínimo sobre el rollo`],
    ['Ø cámara del rollo', `${num(sec.rollo.D, 1)} mm`],
    ['Abertura inferior entre paredes', `${num(sec.b - sec.a, 1)} mm`],
    ['Material', `${mat.nombre} · λ ${num(mat.lambda, 3)} W/(m·K)`],
    ['Testeros', `2 × OSB ${c.testero} mm`],
    ['Apoyos laterales de madera', textoApoyo(sec, c)],
    ['Salida de la persiana', SALIDAS[salidaDe(c)]],
    ['Volumen de EPS', `${num(m.volEPS, 4)} m³`],
    ['Premarco', sec.premarco ? `${esc(sec.premarco.nombre)} · ${num(sec.premarco.D, 1)} × ${num(sec.premarco.H, 1)} mm · alojamiento ${num(sec.premarco.xP, 1)} × ${num(sec.premarco.yP, 1)} mm en la base de la pared interior · sustituye al perfil T interior · de obra, no se suministra` : 'sin premarco'],
    ['Lámina acústica (cara del rollo, pared interior)', c.lamina ? `${esc(LAMINA.nombre)} ${c.lamina} mm · ${num(m.m2Lamina, 3)} m² · λ ${num(LAMINA.lambda, 3)}` : 'sin lámina'],
    ['Atenuación acústica (referencia, no ensayada)', (() => { const a = atenuacion(sec, c, opcAcustica(c)); return a.fiable ? `D<sub>n,e,A</sub> ≈ ${dB(a.Dne)} dB (estimación por ley de masa)` : 'no estimable sin placa de yeso ni lámina'; })()],
    ['Huella de CO₂ (A1-A3, por cajón)', (() => { try { const h = huellaCajon(sec, c, TAR); return `≈ ${num(h.co2, 1)} kg CO₂e · ${num(h.kg, 2)} kg de material (${h.filas.map(f => `${esc(f.nombre.split(' (')[0])} ${num(f.kg, 2)} kg`).join(' · ')}). Factores genéricos; detalle y fuentes en la Calculadora de CO₂`; } catch { return '—'; } })()],
    ...filasPersiana(perDe(c, sec), c),
    ['Flecha del cajón (estimación, sin ensayo)', textoFlecha(c)],
    ['Cara interior', placa(c) ? `placa de yeso ${placa(c).texto} · ${num(placa(c).masa, 1)} kg/m² · λ ${num(placa(c).lambda, 2)} (obra; solo para el cálculo, no se suministra)` : 'sin placa'],
  ];
  $('datos').innerHTML = filas.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('');
}

function descripcion(c, per) {
  const mat = material(TAR, c.material);
  return `${c.personalizada ? `<span class="badge">${textoSerie(c)}</span> ` : ''}P ${num(c.P, 1)} · H ${num(c.H, 1)} · pared int. ${num(c.L, 1)} mm<br>
    <small>L ${num(c.ancho + c.apoyoIzq + c.apoyoDer)} mm (hueco ${c.ancho}${altoValido(c.alto) ? ` × ${c.alto}` : ''} + ${c.apoyoIzq}/${c.apoyoDer}) · ${esc(mat.nombre)} · testeros ${c.testero} mm · persiana ${salidaDe(c) === 'int' ? 'por dentro' : 'por fuera'}${hayRec(c) ? ` · recrecidos ${textoRec(c)} mm` : ''}${c.lamina ? ` · lámina acústica ${c.lamina} mm` : ''}${c.premarco ? ` · sobre premarco ${esc(nombrePremarco(c.premarco))}` : ''}${placa(c) ? ` · PYL ${placa(c).texto} (cálculo)` : ''}${c.marco === 'propio' ? ` · ${textoInercia(c)}` : ''}</small>${per === undefined ? '' : chipPersiana(per)}${chipFlecha(c)}`;
}
function calcLinea(l) {
  try { const sec = seccion(l.cfg); return { sec, pre: presupuesto(sec, conCartelas(l.cfg), TAR), err: validar(l.cfg, TAR.limites), per: perDe(l.cfg, sec) }; }
  catch (e) { return { err: [e.message] }; }
}
function pintarLineas() {
  $('nLineas').textContent = lineas.length ? `${lineas.length} línea${lineas.length > 1 ? 's' : ''}` : '';
  ['btnTermTodas', 'btnDxfTodas', 'btnIfcTodas', 'btnAislanthermTodas', 'btnImprimir', 'btnExportar', 'btnVaciar'].forEach(b => { $(b).disabled = !lineas.length; });
  if (!lineas.length) { $('lineas').innerHTML = '<p class="note">Todavía no hay líneas. Configura un cajón y pulsa «Añadir al presupuesto». Puedes añadir tantas como ventanas tenga la obra.</p>'; pintarPedido(); return; }
  const bases = [];
  let h = `<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuración</th><th>Térmica</th><th title="Atenuación acústica estimada (ley de masa, solo referencia) y huella de producción A1-A3 por cajón">Acústica · CO₂</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th><th></th></tr>`;
  let co2Total = 0, co2Completo = true;
  lineas.forEach((l, i) => {
    const { sec, pre, err, per } = calcLinea(l);
    if (pre && !err.length) bases.push(pre.base);
    const ac = sec && !err.length ? acusticaCO2(sec, l.cfg) : null;
    if (ac && Number.isFinite(ac.co2)) co2Total += ac.co2 * l.cfg.cantidad; else co2Completo = false;
    const s = l.termico && claveTermica(l.cfg) === l.termico.clave ? l.termico : (resumenGuardado(l.cfg) || null);
    const term = s ? `<span class="${s.cumpleFRsi ? '' : 'ko'}">U ${dec(s.U, 3)}<br>f<sub>Rsi</sub> ${dec(s.fRsi, 3)}</span>${celdaTermCartelas(l.cfg, s)}` : `<button class="btn btn-out btn-xs" data-acc="term" data-i="${i}" type="button">Calcular</button>`;
    h += `<tr class="${editando === i ? 'editando' : ''}"><td>${i + 1}</td><td>${esc(l.cfg.referencia) || '—'}</td><td>${descripcion(l.cfg, per)}${err.length ? `<div class="ko">${esc(err.join(' · '))}</div>` : ''}</td>
      <td class="term">${term}</td><td class="term">${ac ? celdaAcusticaCO2(ac) : '—'}</td><td class="r">${l.cfg.cantidad}</td><td class="r">${pre ? eur(pre.unidad) + celdaCartelas(pre) : '—'}</td><td class="r"><b>${pre ? eur(pre.base) : '—'}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${i}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${i}" type="button">Duplicar</button><button class="btn btn-out btn-xs" data-acc="dxf" data-i="${i}" type="button">DXF</button><button class="btn btn-out btn-xs" data-acc="ifc" data-i="${i}" type="button">BIM</button><button class="btn btn-out btn-xs" data-acc="informe" data-i="${i}" type="button">Informe</button><button class="btn btn-out btn-xs del" data-acc="borrar" data-i="${i}" type="button" aria-label="Eliminar línea ${i + 1}">✕</button></td></tr>`;
  });
  const T = totalPresupuesto(bases, TAR);
  h += `<tr class="subt"><td colspan="7">Base imponible</td><td class="r">${eur(T.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="7">IVA ${num(TAR.iva * 100)} %</td><td class="r">${eur(T.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="7">TOTAL</td><td class="r">${eur(T.total)}</td><td></td></tr></table></div>
        ${notaCO2(co2Total, co2Completo)}`;
  $('lineas').innerHTML = h;
  pintarPedido();
  revisarFlechas();
}

// =========================== LÍNEAS ===========================
function anadirOGuardar() {
  if (!ultimo) return;
  const s = resumenGuardado(ultimo.cfg);
  const datos = { cfg: { ...ultimo.cfg }, termico: s ? { ...s, clave: claveTermica(ultimo.cfg) } : null, flecha: flechaGuardada(ultimo.cfg) };
  if (editando !== null) { lineas[editando] = { ...lineas[editando], ...datos }; aviso(`Línea ${editando + 1} actualizada`); salirEdicion(); }
  else { lineas.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...datos }); aviso(`Línea ${lineas.length} añadida al presupuesto`); $('referencia').value = ''; }
  guardar(); pintarLineas(); actualizar();
}
function editar(i) {
  editando = i; cfg = { ...defecto(), ...lineas[i].cfg }; volcarFormulario();
  $('modoEdicion').hidden = false; $('modoEdicion').innerHTML = `Editando la <b>línea ${i + 1}</b>${lineas[i].cfg.referencia ? ' · ' + esc(lineas[i].cfg.referencia) : ''}`;
  $('btnAnadir').textContent = `Guardar cambios en la línea ${i + 1}`; $('btnCancelar').hidden = false;
  actualizar({ reencuadrar: true }); pintarLineas(); window.scrollTo({ top: 0, behavior: 'smooth' });
}
function salirEdicion() { editando = null; $('modoEdicion').hidden = true; $('btnAnadir').textContent = 'Añadir al presupuesto'; $('btnCancelar').hidden = true; pintarLineas(); }

$('lineas').addEventListener('click', async e => {
  const b = e.target.closest('button[data-acc]'); if (!b) return;
  const i = Number(b.dataset.i), l = lineas[i];
  if (b.dataset.acc === 'editar') editar(i);
  else if (b.dataset.acc === 'dup') { lineas.splice(i + 1, 0, { ...JSON.parse(JSON.stringify(l)), id: Date.now().toString(36) }); guardar(); pintarLineas(); aviso(`Línea ${i + 1} duplicada`); }
  else if (b.dataset.acc === 'borrar') {
    if (!confirm(`¿Eliminar la línea ${i + 1}${l.cfg.referencia ? ' (' + l.cfg.referencia + ')' : ''}?`)) return;
    lineas.splice(i, 1); if (editando === i) salirEdicion(); else if (editando !== null && editando > i) editando--; guardar(); pintarLineas();
  }
  else if (b.dataset.acc === 'dxf') descargarDxf([{ cfg: l.cfg, titulo: `Línea ${i + 1}` }]);
  else if (b.dataset.acc === 'ifc') descargarIfc([{ cfg: l.cfg, titulo: `Línea ${i + 1}` }]);
  else if (b.dataset.acc === 'term') { b.disabled = true; b.textContent = '…'; try { await termica(l.cfg); } catch (er) { aviso('Error: ' + er.message); } pintarLineas(); pintarTermico(); }
  else if (b.dataset.acc === 'informe') informe(l.cfg, `Línea ${i + 1}`);
});

async function termicaTodas() {
  const btn = $('btnTermTodas'); btn.disabled = true;
  try {
    for (let i = 0; i < lineas.length; i++) {
      if (resumenGuardado(lineas[i].cfg)) continue;
      btn.textContent = `Calculando ${i + 1}/${lineas.length}…`;
      try { await termica(lineas[i].cfg); } catch (e) { aviso(`Línea ${i + 1}: ${e.message}`); }
    }
  } finally { btn.textContent = 'Calcular térmica de todas'; btn.disabled = false; pintarLineas(); pintarTermico(); }
}

// =========================== DXF ===========================
function descargar(nombre, datos, tipo) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([datos], { type: tipo }));
  a.download = nombre; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
const slug = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '_').slice(0, 30);
function descargarDxf(items) {
  const lista = items.map(({ cfg: c, titulo }) => ({ sec: seccion(c), cfg: { ...c, fecha: fechaHoy(), catalogoPlacas: PLACAS }, titulo }));
  let nombre, txt;
  if (lista.length === 1) {
    const { sec, cfg: c, titulo } = lista[0];
    txt = lista[0].titulo ? dxfVarias(lista) : dxfSeccion(sec, c);
    nombre = `cajon_tunel_${sec.grande ? 'GF_' : ''}P${sec.P}_L${sec.L}_H${sec.H}${hayRec(c) ? `_R${c.recSup || 0}-${c.recInt || 0}-${c.recExt || 0}` : ''}_${c.ancho + c.apoyoIzq + c.apoyoDer}mm${c.referencia ? '_' + slug(c.referencia) : ''}${titulo ? '_' + slug(titulo) : ''}.dxf`;
  } else { txt = dxfVarias(lista); nombre = `presupuesto_cajon_tunel_${lista.length}_lineas.dxf`; }
  descargar(nombre, aBytes(txt), 'application/dxf');
  aviso(`DXF descargado: ${nombre}`);
}

// =========================== BIM (IFC4) ===========================
function descargarIfc(items) {
  const lista = items.map(({ cfg: c, titulo }) => {
    const sec = seccion(c), m = material(TAR, c.material);
    return { sec, cfg: c, pre: presupuesto(sec, c, TAR), termico: resumenGuardado(c), titulo, matEPS: { nombre: m.nombre, lambda: m.lambda, densidad: m.densidad }, matRec: { nombre: MAT_REC.nombre, lambda: MAT_REC.lambda, densidad: MAT_REC.densidad }, lamina: LAMINA, placa: placa(c), persiana: perDe(c, sec), cp: DV.CP_PERSIANA };
  });
  const sinTermica = lista.filter(x => !x.termico).length;
  const c0 = lista[0].cfg, s0 = lista[0].sec;
  const nombre = lista.length === 1
    ? `cajon_tunel_${s0.grande ? 'GF_' : ''}P${s0.P}_L${s0.L}_H${s0.H}_${c0.ancho + c0.apoyoIzq + c0.apoyoDer}mm${c0.referencia ? '_' + slug(c0.referencia) : ''}${lista[0].titulo ? '_' + slug(lista[0].titulo) : ''}.ifc`
    : `presupuesto_cajon_tunel_${lista.length}_lineas.ifc`;
  descargar(nombre, ifcCajones(lista, { nombreArchivo: nombre, condiciones: TERM, nucleo: VERSION_NUCLEO }), 'application/x-step');
  aviso(`BIM descargado: ${nombre}${sinTermica ? ` · ${sinTermica === 1 && lista.length === 1 ? 'sin' : sinTermica + ' sin'} resultados térmicos (calcula antes para incluirlos)` : ''}`);
}

// =========================== AISLANTHERM ===========================
function proyecto(items) { return proyectoAislantherm(items.map(({ cfg: c, titulo }) => ({ nombre: `${titulo ? titulo + ' · ' : ''}${c.referencia ? c.referencia + ' · ' : ''}P${c.P} L${c.L} H${c.H}${hayRec(c) ? ` · rec. ${c.recSup || 0}/${c.recInt || 0}/${c.recExt || 0}` : ''}`, modelo: modeloDe(c), ti: TERM.ti, te: TERM.te }))); }
function abrirAislantherm(items) {
  const datos = JSON.stringify(proyecto(items));
  try { localStorage.setItem(CLAVE_AISLANTHERM, datos); }
  catch { descargar('Aislantherm_v2_cajon.json', datos, 'application/json'); aviso('No se pudo pasar directamente: abre el .json descargado en Aislantherm v2'); return; }
  window.open(URL_AISLANTHERM, '_blank');
}

// =========================== IMPRESIÓN ===========================
function imprimir(html, clase) {
  $('impresion').className = 'impresion ' + clase; $('impresion').innerHTML = html;
  setTimeout(() => window.print(), 60);
}
const cabecera = titulo => `<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${titulo}</b><br>${fechaHoy()}</div></div>`;

async function informe(c, titulo = '') {
  aviso('Preparando el informe térmico…');
  let ent;
  try { ent = await termica(c); } catch (e) { aviso('Error en el cálculo: ' + e.message); return; }
  const s = ent.resumen, sec = seccion(c), mat = material(TAR, c.material), cv = document.createElement('canvas');
  cv.width = 1100; cv.height = 900; pintarCampo(cv, ent.r, ent.modelo, TERM);
  const r = ent.r, mats = Object.values(ent.modelo.materiales);
  const html = `${cabecera('Informe térmico · cajón túnel a medida')}
  <h3>${esc(titulo)}${c.referencia ? ' · ' + esc(c.referencia) : ''}</h3>
  <p>${sec.catalogo ? 'Sección de catálogo' : `<b>${sec.grande ? 'Sección de gran formato (pared exterior × 1,8 y tapa × 1,5)' : 'Sección personalizada'} (pendiente de revisión técnica)</b>`}: profundidad ${num(sec.P, 1)} mm, altura ${num(sec.H, 1)} mm, pared interior ${num(sec.L, 1)} mm, Ø cámara del rollo ${num(sec.rollo.D, 1)} mm. Longitud ${num(c.ancho + c.apoyoIzq + c.apoyoDer)} mm.${hayRec(c) ? ` Recrecidos de ${esc(MAT_REC.nombre)} (λ ${num(MAT_REC.lambda, 3)}): ${textoRec(c)} mm; sección total ${num(sec.envolvente.ancho, 1)} × ${num(sec.envolvente.alto, 1)} mm.` : ''}</p>
  <div class="kpis imp">${kpisHtml(s)}<div class="kpi"><div class="kpi-l">L<sup>2D</sup></div><div class="kpi-v">${dec(s.L2D, 4)} <small>W/(m·K)</small></div></div></div>
  <div class="f-g"><img src="${cv.toDataURL('image/png')}" alt="Campo de temperaturas"><div>${svgSeccion(sec, c, PLACAS)}</div></div>
  <h3>Materiales</h3>
  <table class="t">${mats.map(m => `<tr><th>${esc(m.nombre)}</th><td>${m.kind === 'solid' ? 'λ = ' + num(m.k, 3) + ' W/(m·K)' : m.kind === 'cav_vent' ? 'ambiente exterior, Rs = 0,13 m²K/W' : m.kind === 'cav_slight' ? '2 · λeq (ISO 10077-2)' : 'λeq según ISO 10077-2 (cavidad no ventilada)'}</td></tr>`).join('')}</table>
  <h3>Condiciones y método</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>θi = ${TERM.ti} °C · θe = ${TERM.te} °C</td></tr>
    <tr><th>U (ISO 10077-2)</th><td>Rsi = 0,13 · Rse = 0,04 m²K/W · U = L2D / altura de la cara interior (${num(sec.envolvente.alto, 1)} mm)</td></tr>
    <tr><th>fRsi (ISO 13788)</th><td>Rsi = 0,25 m²K/W · criterio fRsi ≥ ${num(TERM.fRsiMin, 2)}</td></tr>
    <tr><th>Contornos</th><td>Cara interior: ${placa(c) ? `placa de yeso ${esc(placa(c).texto)}, λ ${num(placa(c).lambda, 2)}` : 'EPS sin placa'} (Rsi) · cara exterior (Rse) · base y coronación adiabáticas (cajón aislado)</td></tr>
    <tr><th>Cálculo</th><td>Diferencias finitas 2D, gradiente conjugado · resolución ${s.res || TERM.resolucion} · convergencia ${s.convergido ? 'OK' : 'NO'} (balance U ${r.conv.U.balance.toExponential(1)}) · independencia de malla ΔL2D ${s.malla !== null ? dec(s.malla * 100, 2) + ' %' : '—'} (criterio &lt; 1 %)</td></tr>
    <tr><th>Software</th><td>Núcleo Aislantherm ${esc(VERSION_NUCLEO)}. Batería de verificación con soluciones exactas (muro multicapa, Laplace 2D, λeq de cavidades, regiones anidadas): 9/9 casos OK.</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> Cálculo del cajón aislado, con base y coronación adiabáticas. No incluye el puente térmico de su instalación en obra (muro, dintel, carpintería, guía). Para Ψ y el fRsi en obra hay que modelar el encuentro completo en Aislantherm v2. Los λ son ${TAR.ejemplo ? 'orientativos' : 'los de la tarifa'}: para documentación oficial usa el λD declarado (DoP) del material.${sec.catalogo ? '' : ' La geometría personalizada se genera con las reglas del modelo CAD de catálogo y debe revisarse antes de fabricar.'}</p>`;
  imprimir(html, 'informe');
}

function imprimirPresupuesto() {
  const bases = [];
  let co2Total = 0, co2Completo = true;
  let filas = '';
  lineas.forEach((l, i) => {
    const { sec, pre, per, err } = calcLinea(l); if (!pre) return; bases.push(pre.base);
    const s = resumenGuardado(l.cfg), ac = !err.length ? acusticaCO2(sec, l.cfg) : null;
    if (ac && Number.isFinite(ac.co2)) co2Total += ac.co2 * l.cfg.cantidad; else co2Completo = false;
    filas += `<tr><td>${i + 1}</td><td class="mini">${svgSeccion(sec, l.cfg, PLACAS)}</td><td><b>${esc(l.cfg.referencia) || '—'}</b><br>${descripcion(l.cfg, per)}</td>
      <td>${s ? `U ${dec(s.U, 3)}<br>fRsi ${dec(s.fRsi, 3)}${celdaTermCartelas(l.cfg, s)}` : '—'}</td><td>${ac ? celdaAcusticaCO2(ac) : '—'}</td><td class="r">${l.cfg.cantidad}</td><td class="r">${eur(pre.unidad)}${celdaCartelas(pre)}</td><td class="r">${eur(pre.base)}</td></tr>`;
  });
  const T = totalPresupuesto(bases, TAR);
  imprimir(`${cabecera('Presupuesto · cajón túnel a medida')}
    <table class="t lineas"><tr><th>#</th><th>Sección</th><th>Configuración</th><th>Térmica</th><th>Acústica · CO₂</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>${filas}
    <tr class="subt"><td colspan="7">Base imponible</td><td class="r">${eur(T.base)}</td></tr><tr class="subt"><td colspan="7">IVA ${num(TAR.iva * 100)} %</td><td class="r">${eur(T.iva)}</td></tr>
    <tr class="total"><td colspan="7">TOTAL</td><td class="r">${eur(T.total)}</td></tr></table>
    ${notaCO2(co2Total, co2Completo)}
    <p class="note">${TAR.ejemplo ? '<b>TARIFA DE EJEMPLO, sin validez comercial.</b>' : `${esc(TAR.origenPrecios || 'Tarifa vigente.')} Son los precios que se cobran al hacer el pedido en la web.`} U y fRsi: cajón aislado, cálculo Aislantherm v2 (Rsi 0,13 / 0,25; θi ${TERM.ti} °C, θe ${TERM.te} °C). Las secciones personalizadas y de gran formato se revisan técnicamente antes de fabricar; si una línea no se puede fabricar, se devuelve su importe.</p><p class="note">${notaFlecha()}</p>${notaPersiana()}`, 'presupuesto');
}

// =========================== GUARDAR / ABRIR ===========================
function exportar() {
  descargar(`presupuesto_cajon_tunel_${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify({ formato: 'aislantech-presupuesto-cajon', version: 2, fecha: new Date().toISOString(), persiana, lineas }, null, 1), 'application/json');
}
function importar(fich) {
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const d = JSON.parse(rd.result);
      if (d.formato !== 'aislantech-presupuesto-cajon' || !Array.isArray(d.lineas)) throw new Error('no es un presupuesto de cajón túnel');
      const nuevas = d.lineas.filter(l => l && l.cfg).map(l => ({ id: l.id || Date.now().toString(36), cfg: { ...defecto(), ...l.cfg }, termico: l.termico || null, flecha: l.flecha || null })).map(alDia);
      if (lineas.length && !confirm(`¿Sustituir las ${lineas.length} líneas actuales por las ${nuevas.length} del archivo?`)) return;
      lineas = nuevas;
      if (d.persiana) { persiana = sanearPersiana(d.persiana); guardarPersiana(); volcarPersiana(); }
      salirEdicion(); guardar(); actualizar(); aviso(`${nuevas.length} líneas cargadas${d.persiana ? ' (con su persiana y viento)' : ''}`);
    } catch (e) { aviso('Archivo no válido: ' + e.message); }
  };
  rd.readAsText(fich);
}

function aviso(t, ms = 2800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(aviso._t); aviso._t = setTimeout(() => el.classList.remove('on'), ms); }

// =========================== EVENTOS ===========================
// Apartado de montaje (src/montaje.js) y accesos a los documentos de la línea
$('guiaMontaje').innerHTML = guiaMontaje();
$('btnMontaje').addEventListener('click', () => imprimir(`${cabecera('Guía de montaje · cajón túnel a medida')}${guiaMontaje()}`, 'guia'));
$('montaje').addEventListener('click', e => { const b = e.target.closest('[data-pulsa]'); if (!b) return; const d = $(b.dataset.pulsa); if (d.disabled) aviso('Calcula primero el comportamiento térmico'); else d.click(); });
// La altura a medida sigue a la profundidad y a la pared interior hasta que el cliente escribe otra; «Usar la recomendada» o vaciarla la devuelve a automática
let alturaPropia = false;
function ponerAltura() { const h = alturaMedida(Number($('Pp').value) || NaN, Number($('Lp').value) || NaN, document.querySelector('input[name="tipoSec"]:checked').value === 'gran'); if (!alturaPropia) $('Hp').value = Number.isFinite(h) ? h : ''; $('alturaAuto').innerHTML = !Number.isFinite(h) ? '' : alturaPropia ? `Altura elegida por ti. Para aprovechar todo el rollo se recomiendan ${num(h)} mm. <button type="button" class="enlace" id="btnAlturaAuto">Usar la recomendada</button>` : `Altura recomendada: ${num(h)} mm, para aprovechar todo el rollo. Puedes escribir otra.`; }
for (const k of ['Pp', 'Lp']) $(k).addEventListener('input', ponerAltura);
$('Hp').addEventListener('input', () => { alturaPropia = true; ponerAltura(); });
$('Hp').addEventListener('change', () => { if ($('Hp').value === '') { alturaPropia = false; ponerAltura(); } });
$('alturaAuto').addEventListener('click', e => { if (e.target.id === 'btnAlturaAuto') { alturaPropia = false; ponerAltura(); actualizar(); } });
$('form').addEventListener('input', e => { if (e.target.name !== 'tipoSec') actualizar(); });
$('form').addEventListener('change', e => {
  if (e.target.name === 'tipoSec') {       // al pasar a personalizada se parte de la sección actual
    alturaPropia = false;
    if (e.target.value === 'per') { $('Pp').value = cfg.P; $('Lp').value = cfg.L; ponerAltura(); }
    else if (e.target.value === 'gran') {    // gran formato: se parte de la sección actual llevada al rango 280–380
      const G = LIMITES_GRANDE, enG = (v, k, d) => (v >= G[k][0] && v <= G[k][1] ? v : d);
      $('Pp').value = enG(cfg.P, 'P', 320); $('Lp').value = cfg.L; ponerAltura();
    }
    mostrarTipo();
  }
  actualizar();
});
$('form').addEventListener('submit', e => e.preventDefault());
$('btnAnadir').addEventListener('click', anadirOGuardar);
$('btnCancelar').addEventListener('click', () => { salirEdicion(); cfg = defecto(); volcarFormulario(); actualizar({ reencuadrar: true }); });
$('btnDxf').addEventListener('click', () => ultimo && descargarDxf([{ cfg: ultimo.cfg }]));
$('btnIfc').addEventListener('click', () => ultimo && descargarIfc([{ cfg: ultimo.cfg }]));
$('btnCO2').addEventListener('click', () => ultimo && abrirCalculadoraCO2(sistemaCO2(ultimo.sec, ultimo.cfg, TAR), '../Calculadora%20de%20CO2.html'));
$('btnIfcTodas').addEventListener('click', () => descargarIfc(lineas.map((l, i) => ({ cfg: l.cfg, titulo: `Línea ${i + 1}` }))));
$('btnTermico').addEventListener('click', calcularEditor);
$('btnInforme').addEventListener('click', () => ultimo && informe(ultimo.cfg, editando !== null ? `Línea ${editando + 1}` : 'Configuración en edición'));
$('btnAislantherm').addEventListener('click', () => ultimo && abrirAislantherm([{ cfg: ultimo.cfg }]));
$('btnProyecto').addEventListener('click', () => ultimo && descargar('Aislantherm_v2_cajon.json', JSON.stringify(proyecto([{ cfg: ultimo.cfg }])), 'application/json'));
$('btnTermTodas').addEventListener('click', termicaTodas);
$('btnDxfTodas').addEventListener('click', () => descargarDxf(lineas.map((l, i) => ({ cfg: l.cfg, titulo: `Línea ${i + 1}` }))));
$('btnAislanthermTodas').addEventListener('click', () => abrirAislantherm(lineas.map((l, i) => ({ cfg: l.cfg, titulo: `Línea ${i + 1}` }))));
$('btnImprimir').addEventListener('click', imprimirPresupuesto);
$('btnExportar').addEventListener('click', exportar);
$('fichImportar').addEventListener('change', e => { if (e.target.files[0]) importar(e.target.files[0]); e.target.value = ''; });
$('btnVaciar').addEventListener('click', () => { if (confirm('¿Vaciar el presupuesto? Se eliminan todas las líneas.')) { lineas = []; salirEdicion(); guardar(); pintarLineas(); } });
$('muro').addEventListener('change', () => actualizar());
$('corte').addEventListener('change', () => {
  $('posCorte').disabled = !$('corte').checked; actualizar();
  if ($('corte').checked) visor.encuadrarCorte(); else visor.encuadrar();
});
$('posCorte').addEventListener('input', () => actualizar());
$('fijaciones').addEventListener('change', () => actualizar());
$('tapaReg').addEventListener('change', () => actualizar());
$('simRampa').style.background = RAMPA_CSS;
document.querySelectorAll('input[name=sim]').forEach(i => i.addEventListener('change', () => { if (i.value && $('corte').checked) $('corte').click(); pintarSimulacion(); }));
$('simSin').addEventListener('change', pintarSimulacion);
document.querySelectorAll('input[name=vistaCartela]').forEach(i => i.addEventListener('change', e => { e.stopPropagation(); if (ultimo) pintarDetalle(ultimo.sec); }));
$('btnEncuadrar').addEventListener('click', () => ($('corte').checked ? visor.encuadrarCorte() : visor.encuadrar()));
$('btnReiniciar').addEventListener('click', () => { salirEdicion(); cfg = defecto(); volcarFormulario(); actualizar({ reencuadrar: true }); });
$('btnEnlace').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(location.href); aviso('Enlace copiado: abre esta misma configuración'); }
  catch { aviso('No se pudo copiar; copia la dirección de la barra del navegador'); }
});
// --- Obra de referencia (3D) ---
const OBRA_CAMPOS = { obraMuro: ['muro', 100, 1000], obraHolgura: ['holgura', 0, 300], obraCanto: ['canto', 100, 600] };
for (const [id, [k, min, max]] of Object.entries(OBRA_CAMPOS)) {
  $(id).value = obra[k];
  $(id).addEventListener('input', () => {
    const v = Number($(id).value);
    if (!Number.isFinite(v) || v < min || v > max) return;     // se ignora hasta que el valor sea válido
    obra[k] = v; try { localStorage.setItem(CLAVE_OBRA, JSON.stringify(obra)); } catch { /* sin almacenamiento */ }
    actualizar();
  });
}
// --- Ventana y persiana (simulación) ---
$('ventana').checked = ventana.on;
$('ventanaCierre').value = Math.round(ventana.cierre * 100);
function cambiarVentana() {
  ventana.on = $('ventana').checked; ventana.cierre = Number($('ventanaCierre').value) / 100;
  guardarVentana(); actualizar();
}
$('ventanaCierre').addEventListener('input', cambiarVentana);
$('ventana').addEventListener('change', () => { cambiarVentana(); if (!$('corte').checked) visor.encuadrar(); });
function marcarPlaca() { $('pylOpciones').classList.toggle('off', !$('pyl').checked); for (const id of ['pylCapas', 'pylEspesor', 'pylTipo']) $(id).disabled = !$('pyl').checked; }
$('pyl').addEventListener('change', marcarPlaca);
const marcarObra = () => $('obraFila').classList.toggle('off', !$('muro').checked);
$('muro').addEventListener('change', marcarObra);

// =========================== PEDIDO CON PAGO (Redsys, vía el Worker) ===========================
// El servidor (POST /api/order-cajon) recalcula cada línea con este mismo código (worker/cajon-precio.mjs) y
// rechaza el pedido si el importe no coincide. Los premarcos subidos por el cliente viajan con el pedido.
const URL_PEDIDO = (TAR.servidorPrecios || '').replace(/\/api\/precios-cajon$/, '/api/order-cajon');
const CONDICIONES_VERSION = '2027-01a';
const CLAVE_CLIENTE = 'aislantech.presupuestador.cajon.cliente';
const CAMPOS_CLIENTE = ['nombre', 'email', 'telefono', 'direccion', 'cp', 'facturacion'];
const clienteGuardado = (() => { try { return JSON.parse(localStorage.getItem(CLAVE_CLIENTE)) || {}; } catch { return {}; } })();
for (const k of CAMPOS_CLIENTE) {
  $('c_' + k).value = clienteGuardado[k] || '';
  $('c_' + k).addEventListener('input', () => { clienteGuardado[k] = $('c_' + k).value; try { localStorage.setItem(CLAVE_CLIENTE, JSON.stringify(clienteGuardado)); } catch { /* cuota */ } pintarPedido(); });
}
$('entrega').value = ENTREGAS_CAJON[clienteGuardado.entrega] ? clienteGuardado.entrega : 'barcelona';
$('acepto').addEventListener('change', () => pintarPedido());
$('entrega').addEventListener('change', () => { clienteGuardado.entrega = $('entrega').value; try { localStorage.setItem(CLAVE_CLIENTE, JSON.stringify(clienteGuardado)); } catch { /* cuota */ } pintarPedido(); });
function estadoPedido() {
  const calc = lineas.map(calcLinea);
  const validas = calc.every(x => x.pre && !x.err.length);
  const t = totalesPedido(calc.filter(x => x.pre).map(x => x.pre.base), TAR, $('entrega').value);
  return { calc, validas, t };
}
// Entrega: envío gratuito a la provincia de Barcelona desde el mínimo (cajones, sin IVA); si no, recogida en taller
// o transporte a consultar, que no se paga online: se envía la consulta por email con el resumen del pedido.
function pintarPedido() {
  const { calc, validas, t } = estadoPedido(), entrega = $('entrega').value, taller = entrega === 'taller', consultar = entrega === 'consultar';
  const min = minimoEnvioBarcelona(TAR), falta = Math.max(0, min - t.subtotal), minTxt = eur(min).replace(/,00(?=\s*€)/, '');
  document.querySelectorAll('.pedido .envio').forEach(e => e.classList.toggle('off', taller));
  $('entregaNota').textContent = entrega === 'barcelona' ? `Envío gratuito a la provincia de Barcelona (CP 08xxx) en pedidos desde ${minTxt} sin IVA.` + (falta > 0 && lineas.length ? ` Te faltan ${eur(falta)}.` : '')
    : taller ? "Sin portes. Taller: Riera, 3 · 08393 Caldes d'Estrac (Barcelona). Te avisamos cuando esté listo."
    : `Fuera de la provincia de Barcelona, o en pedidos por debajo de ${minTxt}: te enviamos el precio del transporte y el pedido se paga cuando lo confirmes.`;
  $('totalesPedido').innerHTML = `<tr><td>Cajones (${lineas.length} línea${lineas.length === 1 ? '' : 's'})</td><td class="r">${eur(t.subtotal)}</td></tr>
    <tr><td>${taller ? 'Portes (recogida en taller)' : consultar ? 'Transporte' : 'Portes (provincia de Barcelona)'}</td><td class="r">${consultar ? 'a consultar' : eur(t.portes)}</td></tr>
    <tr><td>Base imponible${consultar ? ' (sin transporte)' : ''}</td><td class="r">${eur(t.base)}</td></tr><tr><td>IVA ${num(TAR.iva * 100)} %</td><td class="r">${eur(t.iva)}</td></tr>
    <tr class="total"><td>Total${consultar ? ' sin transporte' : ''}</td><td class="r">${eur(t.total)}</td></tr>`;
  const pe = lineas.length && validas ? problemaEntrega(entrega, t.subtotal, undefined, TAR) : '';
  const avisoFlecha = avisoPedidoFlecha(calc);
  const motivo = !lineas.length ? 'Añade al menos un cajón al presupuesto.' : !validas ? 'Corrige las líneas marcadas en rojo.' : lineas.some(l => flechaPendiente(l.cfg)) ? 'Calculando la flecha de las líneas…' : pe ? pe + ' Elige recogida en taller o consulta el transporte.'
    : !consultar && !TAR.preciosServidor ? 'No se han podido cargar los precios vigentes: recarga la página.' : '';
  $('btnPedido').textContent = consultar ? 'Consultar transporte por email' : 'Pagar con tarjeta';
  $('btnPedido').disabled = !!motivo || enviandoPedido;
  if (!enviandoPedido) {
    $('msgPedido').className = 'note' + (motivo && lineas.length ? ' ko' : '');
    $('msgPedido').textContent = motivo || (consultar ? 'Se abre tu correo con el resumen del pedido para info@aislantech.es. Te respondemos con el precio del transporte. Plazo de entrega: 2 semanas desde el pago.' : 'Pago seguro con tarjeta a través de Redsys. Plazo de entrega: 2 semanas desde la confirmación del pago. Te enviamos la confirmación por email.');
    if (avisoFlecha && lineas.length) $('msgPedido').textContent += ' ' + avisoFlecha;
  }
}
// Consulta de transporte: email a Aislantech con el resumen del pedido (no se paga online)
function consultaTransporte(c, calc, t) {
  const n1 = v => num(v, Number.isInteger(v) ? 0 : 1);
  const filas = lineas.map((l, i) => {
    const g = l.cfg, lon = g.ancho + g.apoyoIzq + g.apoyoDer;
    return `${i + 1}. ${g.referencia ? `«${g.referencia}» ` : ''}${g.grande ? 'Gran formato · ' : g.personalizada ? 'Personalizada · ' : ''}P ${n1(g.P)} × H ${n1(g.H)} · pared int. ${n1(g.L)} mm · longitud ${lon} mm · ${g.cantidad} ud · ${eur(calc[i].pre.base)} sin IVA`;
  });
  const cuerpo = ['Hola, quiero el precio del transporte para este pedido de cajones túnel:', '', ...filas, '',
    `Cajones: ${eur(t.subtotal)} sin IVA (${eur(t.total)} con IVA, sin transporte)`, '',
    `Entrega en: ${c.direccion}, ${c.cp}`, `Nombre o empresa: ${c.nombre}`, `Teléfono: ${c.telefono}`, `Email: ${c.email}`, c.facturacion ? `Facturación: ${c.facturacion}` : '',
    '', 'Configuración completa: adjunto el presupuesto guardado (.json) si lo necesitáis.'].filter((x, i, a) => x !== '' || a[i - 1] !== '');
  return `mailto:info@aislantech.es?subject=${encodeURIComponent(`Consulta de transporte · cajón túnel · CP ${c.cp}`)}&body=${encodeURIComponent(cuerpo.join('\n'))}`;
}
let enviandoPedido = false;
$('btnPedido').addEventListener('click', async () => {
  if (enviandoPedido) return;
  const msg = (t, ko = true) => { $('msgPedido').className = 'note' + (ko ? ' ko' : ''); $('msgPedido').textContent = t; };
  if (editando !== null) return msg('Guarda o cancela la línea que estás editando antes de pagar.');
  const c = Object.fromEntries(CAMPOS_CLIENTE.map(k => [k, String($('c_' + k).value || '').trim()]));
  const entrega = $('entrega').value, recogida = entrega === 'taller';
  if (!c.nombre || !c.telefono || (!recogida && !c.direccion)) return msg(recogida ? 'Completa nombre, email y teléfono.' : 'Completa nombre, email, teléfono y dirección de entrega.');
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return msg('El email no es válido.');
  if (!recogida && !/^\d{5}$/.test(c.cp)) return msg('Revisa el código postal (5 cifras).');
  const { calc, validas, t } = estadoPedido();
  if (!lineas.length || !validas) return msg('Revisa las líneas del presupuesto.');
  if (entrega === 'consultar') {
    const url = consultaTransporte(c, calc, t);
    $('msgPedido').className = 'note';
    $('msgPedido').innerHTML = `Se abre tu correo con la consulta. Si no se abre, <a id="enlaceConsulta" href="${esc(url)}">pulsa aquí</a> o escríbenos a info@aislantech.es.`;
    location.href = url; return;
  }
  if (entrega === 'barcelona' && !esCPBarcelona(c.cp)) return msg('El envío gratuito es solo para la provincia de Barcelona (códigos postales 08xxx). Para otras provincias, elige «consultar transporte».');
  const pe = problemaEntrega(entrega, t.subtotal, c.cp, TAR);
  if (pe) return msg(pe);
  if (!$('acepto').checked) return msg('Debes aceptar las condiciones de contratación.');
  const subidos = premarcosSubidos(), premarcos = {};
  for (const l of lineas) if (l.cfg.premarco && subidos[l.cfg.premarco]) premarcos[l.cfg.premarco] = subidos[l.cfg.premarco];
  const fd = new FormData();
  fd.append('items', JSON.stringify(lineas.map((l, i) => ({ cfg: conCartelas(l.cfg), base: calc[i].pre.base }))));
  fd.append('premarcos', JSON.stringify(premarcos));
  fd.append('cliente', JSON.stringify({
    nombre: c.nombre, email: c.email, telefono: c.telefono,
    direccion: recogida ? '' : `${c.direccion}, ${c.cp}`, codigoPostal: recogida ? '' : c.cp,
    facturacion: c.facturacion, aceptaCondiciones: true, versionCondiciones: CONDICIONES_VERSION, fechaAceptacion: new Date().toISOString(),
  }));
  fd.append('entrega', entrega);
  fd.append('total', t.total.toFixed(2));
  enviandoPedido = true; $('btnPedido').disabled = true; msg('Preparando el pago seguro…', false);
  try {
    const r = await fetch(URL_PEDIDO, { method: 'POST', body: fd });
    const html = await r.text();
    if (!r.ok) throw new Error(html || `Error del servidor (${r.status})`);
    const box = document.createElement('div'); box.hidden = true; box.innerHTML = html; document.body.appendChild(box);
    const form = box.querySelector('form');
    if (!form) { box.remove(); throw new Error('respuesta sin formulario de pago'); }
    msg('Redirigiendo a la pasarela de pago…', false);
    form.submit();
  } catch (e) {
    enviandoPedido = false;
    msg('No se ha podido iniciar el pago: ' + e.message + ' Si el problema continúa, escríbenos a info@aislantech.es.');
    $('btnPedido').disabled = false;
  }
});

// --- Precios del panel /admin/cajon (Worker). Si no responde, se usan los de config/tarifas.js ---
async function cargarPreciosServidor() {
  if (!TAR.servidorPrecios) return;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
  try {
    const r = await fetch(TAR.servidorPrecios, { cache: 'no-store', signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const p = await r.json();
    aplicarPreciosPanel(TAR, p); TAR.preciosServidor = true;     // también con los precios por defecto del servidor: son los que cobra
    if (p.origen !== 'panel') return;                            // el panel aún no tiene tarifa guardada
    TAR.ejemplo = false;
    TAR.origenPrecios = 'Tarifa vigente' + (p.actualizado ? ` (actualizada el ${new Date(p.actualizado).toLocaleDateString('es-ES')}).` : '.');
  } catch (e) { console.warn('Precios del servidor no disponibles; se usa config/tarifas.js:', e.message); }
  finally { clearTimeout(t); }
}

if (MODO_INTERNO) document.body.classList.add('interno');
$('muro').checked = TAR.porDefecto.muro !== false;
marcarObra();
const listo = (async () => {
  await cargarPreciosServidor();
  $('avisoTarifa').hidden = !TAR.ejemplo;
  $('origenPrecios').textContent = TAR.origenPrecios || '';
  volcarFormulario();
  volcarPersiana();
  cargarLineasDeEnlace();
  actualizar({ reencuadrar: true });
  pintarLineas();
  if (nAlDia) { guardar(); aviso(`${nAlDia === 1 ? '1 línea de catálogo cambia' : `${nAlDia} líneas de catálogo cambian`} de altura (ahora igual a la profundidad): revisa su precio`); }
})();
// Un enlace de presupuesto pegado con la página ya abierta
window.addEventListener('hashchange', () => { if (valorCrudo(location.hash) !== null) listo.then(() => { cargarLineasDeEnlace(); actualizar({ reencuadrar: true }); }); });
window.PRESUPUESTADOR = { estado: () => ultimo, lineas: () => lineas, persiana: () => persiana, actualizar, termica, cache, listo, tarifa: TAR, visor, visorCartela, seccion, ventanaDe };
