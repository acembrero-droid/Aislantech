import { abrirCalculadoraCO2 } from '../../../fundas-premarco/js/co2.js';
import { CATALOGO, perfilCatalogo, perfilDeDXF } from './perfil.js';
import { perfilOrientado, seccion, validarSeccion, seccionLlave, apriete, ACCESORIOS_POR_DEFECTO, LIMITES_GEO } from './geometria.js';
import { presupuesto, totalPresupuesto, validar, material, fijacionesSugeridas } from './precio.js';
import { svgSeccion, svgPerfilDXF } from './svg.js';
import { dxfSecciones, aBytes } from './dxf.js';
import { escuadraImpresion, fijacionImpresion, stlBinario, volumen } from './accesorios.js';
import { Visor3D } from './vista3d.js';
import { modeloTermico, parametrosSolver, calcular, resumen, pintarCampo, proyectoAislantherm, uMuro, uInteriorFunda, camaraPyl, VERSION_NUCLEO, L_MURO } from './termico.js';

const TAR = window.AISLANTECH_TARIFAS;
if (!TAR) throw new Error('Falta config/tarifas.js');
const MAT_PREMARCO = TAR.materialesPremarco || { acero: { nombre: 'Acero al carbono', lambda: 50, densidad: 7850, co2: 'acero_perfil' } };
const TERM = Object.assign({ ti: 20, te: 0, fRsiMin: 0.7, resolucion: 450 }, TAR.termico || {});
const AC = { ...ACCESORIOS_POR_DEFECTO, ...(TAR.accesorios || {}) };
let arrastre = null, pendiente = false;
// El 3D dibuja una esquina de un cerco de ejemplo (no entra en el precio, que es por barras)
const CERCO_3D = { ancho: 1000, alto: 1000, lados: 4, remate: 'funda' };
const LIM = { ...LIMITES_GEO, ...(TAR.limites || {}) };
const MUROS = TAR.muros && TAR.muros.length ? TAR.muros : [{ id: 'eq015', nombre: 'Muro con aislamiento (λeq 0,15)', espesor: 250, lambda: 0.15 }];
const $ = id => document.getElementById(id);
const eur = v => v.toLocaleString('es-ES', { style: 'currency', currency: TAR.moneda || 'EUR' });
const num = (v, d = 0) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
const dec = (v, d) => (v === null || v === undefined || !isFinite(v)) ? '—' : num(v, d);
const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
// Herramienta interna: siempre se muestra el desglose de coste
const MODO_INTERNO = true;
const CLAVE_LS = 'aislantech.presupuestador.premarco.v1';
const CLAVE_PERFILES = 'aislantech.presupuestador.premarco.perfiles';
const CLAVE_MURO = 'aislantech.presupuestador.premarco.muro';
const CLAVE_AISLANTHERM = 'aislantech.aislantherm.importar';
const URL_AISLANTHERM = '../Aislantherm%20v2.html?importar=presupuestador';
const fechaHoy = () => new Date().toLocaleDateString('es-ES');
const ls = { leer: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, escribir: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };

// =========================== ESTADO ===========================
const CLAVES = ['perfil', 'ladoInt', 'ladoCarp', 'unidades', 'P', 'e', 'holgura', 'eMin', 'caraRanura', 'posRanura', 'colaBoca', 'colaFondo', 'colaProf', 'material', 'matPremarco', 'barras', 'escuadras', 'fijaciones', 'referencia'];
const BOOL = [], TEXTO = ['perfil', 'ladoInt', 'ladoCarp', 'unidades', 'material', 'matPremarco', 'referencia', 'caraRanura'];
const defecto = () => ({ ...TAR.porDefecto, referencia: '' });
let perfiles = ls.leer(CLAVE_PERFILES, {});          // perfiles DXF subidos: { id: perfil }
let muroCfg = { ...(TAR.muroPorDefecto || { muro: MUROS[0].id, retranqueo: 0 }), ...ls.leer(CLAVE_MURO, {}) };
let cfg = leerHash() || defecto();
// Las líneas guardadas antes de la venta por barras no tienen «barras»: toman el valor por defecto.
let lineas = (ls.leer(CLAVE_LS, {}).lineas || []).map(l => ({ ...l, cfg: { ...defecto(), ...l.cfg } }));
let editando = null, ultimo = null, dibujo = null, publicadas = [];   // publicadas: fundas a la venta (lista del panel)   // dibujo: lo que hay en la sección (válido o boceto con errores)
const cache = new Map();                              // clave térmica → { r, modelo, resumen }
const guardar = () => ls.escribir(CLAVE_LS, { lineas, entrega: entrega() });
// Entrega (como en el presupuestador de EPS grafitado): portes una vez por pedido
const TEXTO_ENTREGA = { envio2m: 'Portes · barras enteras de 2 m', envio1m: 'Portes · cortado en trozos de 1 m', taller: 'Recogida en taller (sin portes)' };
const entrega = () => (document.getElementById('entrega') || {}).value || 'envio2m';
const guardarPerfiles = () => {
  const usados = new Set([cfg.perfil, ...lineas.map(l => l.cfg.perfil)]);
  for (const id of Object.keys(perfiles)) if (!usados.has(id) && Object.keys(perfiles).length > 12) delete perfiles[id];
  if (!ls.escribir(CLAVE_PERFILES, perfiles)) aviso('No se pudo guardar el perfil en este navegador (almacenamiento lleno o privado).');
};
const perfilDe = id => perfilCatalogo(id) || perfiles[id] || null;
const muroActual = () => { const m = MUROS.find(x => x.id === muroCfg.muro) || MUROS[0]; return { ...m, retranqueo: Number(muroCfg.retranqueo) || 0, pylCapas: Number(muroCfg.pylCapas) || 0, pylEspesor: Number(muroCfg.pylEspesor) || 12.5, pylSeparacion: Math.max(0, Number(muroCfg.pylSeparacion) || 0), pylBorde: Number(muroCfg.pylBorde) || 0 }; };
const textoPosicion = m => m.retranqueo > 0 ? `retranqueado ${num(m.retranqueo, 1)} mm hacia el exterior` : m.retranqueo < 0 ? `sobresale ${num(-m.retranqueo, 1)} mm hacia el interior` : 'enrasado con la cara del muro';
const textoPyl = m => m.pylCapas ? `${m.pylCapas} × ${num(m.pylEspesor, 1)} mm` : 'sin placa';

function leerHash() {
  if (!location.hash.slice(1)) return null;
  const q = new URLSearchParams(location.hash.slice(1)), c = defecto();
  for (const k of CLAVES) if (q.has(k)) c[k] = BOOL.includes(k) ? q.get(k) === '1' : TEXTO.includes(k) ? q.get(k) : Number(q.get(k));
  return c;
}
function escribirHash() {
  const q = new URLSearchParams();
  for (const k of CLAVES) q.set(k, typeof cfg[k] === 'boolean' ? (cfg[k] ? '1' : '0') : cfg[k]);
  history.replaceState(null, '', '#' + q.toString());
}

// =========================== GEOMETRÍA DE UNA LÍNEA ===========================
// { perfil, po, sec, err[] } · err vacío = válida
// Parámetros de la sección: la línea + los accesorios de la tarifa (ranura y llaves)
// Accesorios de la línea: los de la tarifa con la cola de milano de la línea (boca, fondo, profundidad), si la tiene
const acDe = c => ({ ...AC, ...(Number.isFinite(c.colaBoca) ? { llaveAncho: c.colaBoca } : {}), ...(Number.isFinite(c.colaFondo) ? { colaFondo: c.colaFondo } : {}),
  ...(Number.isFinite(c.colaProf) ? { llave: c.colaProf } : {}) });
const fSec = c => ({ ...c, muro: muroActual(), ac: acDe(c), ranura: c.caraRanura !== 'no', caraRanura: c.caraRanura === 'no' ? 'auto' : (c.caraRanura || 'auto'),
  posRanura: Number.isFinite(c.posRanura) ? c.posRanura : undefined });
function geometria(c) {
  const perfil = perfilDe(c.perfil);
  if (!perfil) return { err: ['El perfil de esta línea no está en este navegador: vuelve a subir su DXF o abre el presupuesto (.json) que lo contiene.'] };
  let po;
  try { po = perfilOrientado(perfil, c); } catch (e) { return { perfil, err: ['Perfil no válido: ' + e.message] }; }
  const err = validarSeccion(po, fSec(c));
  if (err.length) {   // se dibuja igualmente (boceto) para poder ver y corregir la colisión en la sección
    let boceto = null; try { boceto = seccion(po, fSec(c)); } catch { boceto = null; }
    return { perfil, po, err, boceto };
  }
  try { return { perfil, po, sec: seccion(po, fSec(c)), err: [] }; } catch (e) { return { perfil, po, err: [e.message] }; }
}
// Volumen (cm³) de la escuadra y la fijación impresas para esta sección (para su precio por gramo); en caché por ranura
const cacheCm3 = new Map();
function cm3Accesorios(sec) {
  const k = JSON.stringify([sec.ranura && sec.ranura.rect, sec.ac, sec.P, sec.S]);
  if (!cacheCm3.has(k)) {
    let v = { escuadra: 0, fijacion: 0 };
    try { v = { escuadra: volumen(escuadraImpresion(sec, sec.ac)) / 1000, fijacion: volumen(fijacionImpresion(sec, sec.ac)) / 1000 }; } catch { /* sin ranura */ }
    cacheCm3.set(k, v); while (cacheCm3.size > 30) cacheCm3.delete(cacheCm3.keys().next().value);
  }
  return cacheCm3.get(k);
}
function calcLinea(c) {
  const g = geometria(c), err = [...g.err, ...validar(c, LIM)];
  if (err.length || !g.sec) return { ...g, err };
  return { ...g, err, pre: presupuesto(g.sec, c, TAR, { perfilCatalogo: g.perfil.origen === 'catalogo', cm3: cm3Accesorios(g.sec) }) };
}

// =========================== FORMULARIO ===========================
$('matPremarco').innerHTML = Object.entries(MAT_PREMARCO).map(([k, m]) => `<option value="${esc(k)}">${esc(m.nombre)} · λ ${num(m.lambda, 0)}</option>`).join('');
$('material').innerHTML = (TAR.materiales || []).map(m => `<option value="${esc(m.id)}">${esc(m.nombre)} · λ ${num(m.lambda, 3)}</option>`).join('');
$('muro').innerHTML = MUROS.map(m => `<option value="${esc(m.id)}">${esc(m.nombre)} · ${m.espesor} mm</option>`).join('');
function opcionesPerfil() {
  const sub = Object.values(perfiles);
  $('perfil').innerHTML = `<optgroup label="Catálogo">${CATALOGO.map(p => `<option value="${p.id}">${esc(p.nombre)}</option>`).join('')}</optgroup>`
    + (sub.length ? `<optgroup label="Subidos (DXF)">${sub.map(p => `<option value="${p.id}">${esc(p.nombre)}</option>`).join('')}</optgroup>` : '');
}
function volcarFormulario() {
  opcionesPerfil();
  if (!perfilDe(cfg.perfil)) { aviso('El perfil del enlace no está en este navegador: se usa el de catálogo.'); cfg.perfil = CATALOGO[0].id; }
  if (!MAT_PREMARCO[cfg.matPremarco]) cfg.matPremarco = (perfilDe(cfg.perfil) || {}).materialPremarco || 'acero';
  for (const k of ['perfil', 'ladoInt', 'ladoCarp', 'unidades', 'P', 'e', 'holgura', 'eMin', 'caraRanura', 'posRanura', 'colaBoca', 'colaFondo', 'colaProf', 'material', 'matPremarco', 'barras', 'escuadras', 'fijaciones', 'referencia']) $(k).value = cfg[k] ?? '';
  $('muro').value = muroCfg.muro; $('retranqueo').value = muroCfg.retranqueo; $('pylCapas').value = String(muroCfg.pylCapas || 0); $('pylEspesor').value = String(muroCfg.pylEspesor || 12.5); $('pylSeparacion').value = muroCfg.pylSeparacion || 0; $('pylBorde').value = muroCfg.pylBorde || 0;
}
function leerFormulario() {
  const v = id => { const s = $(id).value.trim(); return s === '' ? NaN : Number(s); };
  cfg = {
    perfil: $('perfil').value, ladoInt: $('ladoInt').value, ladoCarp: $('ladoCarp').value, unidades: $('unidades').value,
    P: v('P'), e: v('e'), holgura: v('holgura'), eMin: v('eMin'), caraRanura: $('caraRanura').value, posRanura: v('posRanura'), colaBoca: v('colaBoca'), colaFondo: v('colaFondo'), colaProf: v('colaProf'), material: $('material').value, matPremarco: MAT_PREMARCO[$('matPremarco').value] ? $('matPremarco').value : 'acero',
    barras: v('barras'), escuadras: v('escuadras'), fijaciones: v('fijaciones'),
    referencia: $('referencia').value.trim(),
  };
  const r = v('retranqueo'), sp = v('pylSeparacion'), pb = v('pylBorde');
  muroCfg = { muro: $('muro').value, retranqueo: Number.isFinite(r) && r >= -60 && r <= 200 ? r : muroCfg.retranqueo, pylCapas: Number($('pylCapas').value) || 0, pylEspesor: Number($('pylEspesor').value) || 12.5,
    pylSeparacion: Number.isFinite(sp) && sp >= 0 && sp <= 150 ? sp : (muroCfg.pylSeparacion || 0),
    pylBorde: Number.isFinite(pb) && pb >= -400 && pb <= 150 ? pb : (muroCfg.pylBorde || 0) };
  ls.escribir(CLAVE_MURO, muroCfg);
}
// Al cambiar de perfil: orientación de catálogo y profundidad = perfil + 20 mm
function alCambiarPerfil() {
  const p = perfilDe($('perfil').value); if (!p) return;
  const o = p.orientacion || { ladoInt: 'L', ladoCarp: 'B' };
  $('ladoInt').value = o.ladoInt; $('ladoCarp').value = o.ladoCarp; $('unidades').value = 'auto';
  if (p.materialPremarco && MAT_PREMARCO[p.materialPremarco]) $('matPremarco').value = p.materialPremarco;
  ajustarProfundidad(true);
}
function ajustarProfundidad(forzar) {
  const p = perfilDe($('perfil').value); if (!p) return;
  try {
    const po = perfilOrientado(p, { ladoInt: $('ladoInt').value, ladoCarp: $('ladoCarp').value, unidades: $('unidades').value });
    if (forzar || !(Number($('P').value) >= po.D)) $('P').value = Math.ceil(po.D) + 20;
  } catch { /* se avisa al actualizar */ }
}

// =========================== CÁLCULO TÉRMICO ===========================
const lambdaDe = c => material(TAR, c.material).lambda;
const metalDe = c => MAT_PREMARCO[c.matPremarco] || MAT_PREMARCO.acero;
function claveTermica(c, conFunda = true) {
  const m = muroActual();
  return [c.perfil, c.ladoInt, c.ladoCarp, c.unidades, metalDe(c).lambda, ...(conFunda ? ['F', c.P, c.e, c.holgura, c.eMin ?? '', c.caraRanura || 'auto', c.posRanura ?? '', c.colaBoca ?? '', c.colaFondo ?? '', c.colaProf ?? '', lambdaDe(c)] : ['S', c.e]),
    m.espesor, m.lambda, m.retranqueo, m.pylCapas, m.pylCapas ? m.pylEspesor : 0, camaraPyl(m), m.pylCapas ? m.pylBorde : 0, TERM.ti, TERM.te, TERM.resolucion, VERSION_NUCLEO].join('|');
}
function modeloDe(c, conFunda) {
  const { po } = geometria(c), m = material(TAR, c.material);
  const mp = metalDe(c);
  return modeloTermico(po, fSec(c), { mat: { nombre: m.nombre, lambda: m.lambda }, muro: muroActual(), conFunda, lambdaAcero: mp.lambda, nombreMetal: mp.nombre });
}
async function unaTermica(c, conFunda, alProgreso) {
  const k = claveTermica(c, conFunda);
  if (cache.has(k)) return cache.get(k);
  const modelo = modeloDe(c, conFunda);
  const r = await calcular(parametrosSolver(modelo, { res: TERM.resolucion, ti: TERM.ti, te: TERM.te }), alProgreso);
  const ent = { r, modelo, resumen: resumen(r, TERM, modelo) };
  cache.set(k, ent);
  while (cache.size > 10) cache.delete(cache.keys().next().value);
  return ent;
}
async function termica(c, alProgreso) {
  const pr = t => p => alProgreso && alProgreso({ ...p, caso: t });
  const con = await unaTermica(c, true, pr('con funda'));
  const sin = await unaTermica(c, false, pr('sin funda'));
  const k = claveTermica(c);
  let cambio = false;
  for (const l of lineas) if (claveTermica(l.cfg) === k) { l.termico = { clave: k, con: con.resumen, sin: sin.resumen }; cambio = true; }
  if (cambio) { guardar(); pintarLineas(); }
  return { con, sin };
}
function resumenGuardado(c) {
  const k = claveTermica(c), kc = claveTermica(c, false);
  if (cache.has(k) && cache.has(kc)) return { con: cache.get(k).resumen, sin: cache.get(kc).resumen };
  const l = lineas.find(x => x.termico && x.termico.clave === k);
  return l ? l.termico : null;
}
const progresoTxt = p => p && p.stage ? `${p.caso ? p.caso + ' · ' : ''}${p.stage === 'U' ? 'flujo de calor (Rsi 0,13)' : p.stage === 'fRsi' ? 'fRsi (Rsi 0,25)' : 'malla'} · iteración ${p.iter ?? ''}` : 'Calculando…';
async function calcularEditor() {
  if (!ultimo) return;
  const c = { ...ultimo.cfg };
  $('btnTermico').disabled = true; $('termEstado').textContent = 'Calculando con Aislantherm v2 (con y sin funda)…';
  try { await termica(c, p => { $('termEstado').textContent = progresoTxt(p); }); }
  catch (e) { $('termEstado').innerHTML = `<span class="ko">Error en el cálculo: ${esc(e.message)}</span>`; }
  finally { $('btnTermico').disabled = false; pintarTermico(); }
}
const mejora = s => (s && s.sin && s.con && s.sin.psi > 0 ? 1 - s.con.psi / s.sin.psi : null);
function kpisHtml(s) {
  if (!s) return '';
  const { con, sin } = s, avisos = [];
  if (!con.convergido || !sin.convergido) avisos.push('<div class="errbox">Cálculo no convergido: no uses estos valores.</div>');
  const m = mejora(s);
  return `${avisos.join('')}
    <div class="kpi"><div class="kpi-l">Ψ con funda</div><div class="kpi-v">${dec(con.psi, 3)} <small>W/(m·K)</small></div><div class="kpi-s">sin funda ${dec(sin.psi, 3)}</div></div>
    <div class="kpi ${m > 0 ? 'ok' : ''}"><div class="kpi-l">Reducción de Ψ</div><div class="kpi-v">${m === null ? '—' : dec(m * 100, 0) + ' %'}</div><div class="kpi-s">por metro de premarco</div></div>
    <div class="kpi ${con.cumpleFRsi ? 'ok' : 'bad'}"><div class="kpi-l">f<sub>Rsi</sub> con funda</div><div class="kpi-v">${dec(con.fRsi, 3)}</div><div class="kpi-s">${con.cumpleFRsi ? '✔ cumple' : '✘ no cumple'} ≥ ${dec(con.fRsiMin, 2)} · sin funda ${dec(sin.fRsi, 3)}</div></div>
    <div class="kpi"><div class="kpi-l">θ<sub>si,min</sub> con funda</div><div class="kpi-v">${dec(con.tsiMin, 1)} <small>°C</small></div><div class="kpi-s">sin funda ${dec(sin.tsiMin, 1)} °C · ${con.ti} / ${con.te} °C</div></div>`;
}
function pintarTermico() {
  const ok = !!ultimo;
  $('btnTermico').disabled = !ok;
  if (!ok) { $('termKpis').innerHTML = ''; $('campo').hidden = true; $('campoSel').hidden = true; ['btnInforme', 'btnAislantherm', 'btnProyecto'].forEach(b => { $(b).disabled = true; }); return; }
  const c = ultimo.cfg, s = resumenGuardado(c);
  $('termKpis').innerHTML = kpisHtml(s);
  $('btnInforme').disabled = !s; $('btnAislantherm').disabled = $('btnProyecto').disabled = $('btnCO2').disabled = false;
  const ver = document.querySelector('input[name="campoVer"]:checked').value;
  const ent = cache.get(claveTermica(c, ver === 'con'));
  $('campoSel').hidden = !(cache.has(claveTermica(c)) && cache.has(claveTermica(c, false)));
  if (ent && ent.r) { $('campo').hidden = false; pintarCampo($('campo'), ent.r, ent.modelo, TERM); } else $('campo').hidden = true;
  if (!$('btnTermico').disabled) $('termEstado').innerHTML = s
    ? `Núcleo Aislantherm ${esc(s.con.version)} · encuentro premarco + funda + muro ${esc(muroActual().nombre)} · λ funda ${num(lambdaDe(c), 3)} · Ψ referido a U<sub>muro</sub> ${dec(s.con.Umuro, 3)} W/(m²K)`
    : 'Sin calcular para esta configuración. Son dos cálculos (con y sin funda) de unos segundos cada uno.';
}

// =========================== RENDER ===========================
const visor = new Visor3D($('visor'), $('tip'));
function pintar3D(reencuadrar = false) {
  if (!ultimo) return;
  visor.construir(ultimo.sec, { ...ultimo.cfg, ...CERCO_3D }, { vista: $('vista3d').value, ac: ultimo.sec.ac, muro: muroActual(), verMuro: $('verMuro').checked, transparente: $('transp').checked,
    grafitado: ultimo.cfg.material === 'eps_g', accesorios: $('verAcc').checked, reencuadrar });
}

function actualizar({ reencuadrar = false } = {}) {
  leerFormulario();
  const p = perfilDe(cfg.perfil);
  $('perfilVista').innerHTML = p ? svgPerfilDXF(p, cfg) : '';
  const L = calcLinea(cfg);
  const avisosPerfil = L.po ? [...L.po.avisos] : [];
  if (p && p.ignorado && Object.keys(p.ignorado).length) avisosPerfil.push('Entidades del DXF no usadas: ' + Object.entries(p.ignorado).map(([k, n]) => `${k} × ${n}`).join(', ') + (p.ignorado.INSERT ? ' (descompón los bloques antes de exportar).' : '.'));
  $('perfilAvisos').hidden = !avisosPerfil.length; $('perfilAvisos').innerHTML = avisosPerfil.map(esc).join('<br>');
  $('perfilInfo').innerHTML = L.po ? `${esc(p.nombre)} · <b>${num(L.po.D, 1)} × ${num(L.po.H, 1)} mm</b> (profundidad × altura de montaje) · ${esc(metalDe(cfg).nombre.toLowerCase())}, sección ${num(L.po.areaAcero, 1)} mm² (${num(L.po.areaAcero * metalDe(cfg).densidad / 1e6, 2)} kg/m)${L.po.huecos.length ? ` · ${L.po.huecos.length} cámara(s) cerrada(s)` : ''}${p.origen === 'dxf' ? ' · <span class="badge">DXF del cliente</span> requiere revisión técnica' : ''}` : '';
  $('fundaNota').innerHTML = L.po ? `Recubrimiento exterior = profundidad − perfil = <b>${num(cfg.P - L.po.D, 1)} mm</b> (0 o ≥ ${LIM.recExt} mm). Grosor en obra ${LIM.e[0]}–${LIM.e[1]} mm. ${L.sec ? `Sección de EPS ${num(L.sec.area, 0)} mm², una sola pieza${L.sec.areaAire > 0.5 ? ` · ${num(L.sec.areaAire, 0)} mm² quedan de aire (huecos de menos de ${num(L.sec.eMin, 1)} mm o separados de la pieza)` : ''}.` : ''}` : '';
  const rz = L.sec && L.sec.ranura;
  $('ranuraNota').innerHTML = rz ? `Ranura ${num(rz.ancho, 1)} × ${num(rz.prof, 1)} mm en la cara <b>${rz.cara === 'exterior' ? 'exterior' : 'de obra'}</b>, eje a ${num(rz.centro, 1)} mm `
    + `(${rz.cara === 'exterior' ? 'desde la carpintería' : 'desde la cara interior'}) · EPS bajo la llave ${num(rz.lig, 1)} mm · tornillo Ø${AC.tornilloDiam} × ${rz.tornillo} mm`
    + (() => { const a = apriete(L.sec.ac); return `<br>Apriete: cada fijación comprime el EPS con ${num(a.areaFij / 100, 1)} cm² y admite ≈ <b>${num(a.fuerzaFij, 0)} N</b> antes de deformarlo un 10 % (σ10 ${a.sigma10} kPa); cada brazo de escuadra, ${num(a.areaEsc / 100, 1)} cm² y ≈ ${num(a.fuerzaEsc, 0)} N. La llave no hace tope en el acero: aprieta con limitador de par y solo hasta asentar la llave.`; })()
    + (rz.avisos.length ? `<br><span style="color:#b3261e">${rz.avisos.map(esc).join('<br>')}</span>` : '')
    : (cfg.caraRanura === 'no' ? 'Sin ranura: escuadras y fijaciones no se pueden colocar (solo para pegar la funda).' : '');
  ['btnStlEsc', 'btnStlFij'].forEach(b => { if ($(b)) $(b).disabled = !rz; });
  $('pedidoNota').innerHTML = Number.isInteger(cfg.barras) && cfg.barras > 0
    ? `${cfg.barras} barra${cfg.barras > 1 ? 's' : ''} = ${num(cfg.barras * (TAR.barra || 2000) / 1000, 1)} m de funda. Fijaciones sugeridas: ${fijacionesSugeridas(cfg.barras, TAR)} (una cada ${AC.separacion} mm); deja el campo vacío para usarlas. Escuadras: una por esquina a inglete.` : '';
  $('fijaciones').placeholder = Number.isInteger(cfg.barras) ? `${fijacionesSugeridas(cfg.barras, TAR)}` : '';
  const m = muroActual();
  { const tp = m.pylCapas * m.pylEspesor || 0, cam = camaraPyl(m), uI = uInteriorFunda(m);
    $('pylSeparacion').disabled = $('pylBorde').disabled = !m.pylCapas;
    $('muroNota').innerHTML = `Premarco ${textoPosicion(m)} · cara acabada ${m.pylCapas ? `con placa ${textoPyl(m)}${cam ? ` a ${num(cam, 1)} mm del muro (cámara de aire)` : ' pegada al muro'}${m.retranqueo >= 0
        ? (m.pylBorde < 0 ? `, sobresaliendo ${num(-m.pylBorde, 1)} mm del hueco` : m.pylBorde > 0 ? `, quedándose ${num(m.pylBorde, 1)} mm antes del hueco` : ', hasta el hueco')
        : (m.pylBorde < 0 ? `, bajando ${num(-m.pylBorde, 1)} mm por delante de la funda` : m.pylBorde > 0 ? `, quedándose ${num(m.pylBorde, 1)} mm antes de la funda (lo rellena el EPS)` : '')}` : 'sin placa'}.`
      + ' El muro llega hasta la cara de la carpintería, enrasado con el premarco, con el encaje del premarco y la funda.'
      + (m.retranqueo >= 0 ? ` ${m.retranqueo > 0 ? `El muro rodea el premarco con ${num(m.retranqueo, 1)} mm por el interior` : 'La cara interior del muro coincide con la del premarco'}: la funda no lleva relleno.` : '')
      + (uI < 0 ? ` <b>La funda rellena ${num(-uI, 1)} mm de EPS</b> entre la cara acabada y el premarco.` : (m.retranqueo + cam + tp < 0 ? ` El premarco sobresale ${num(-(m.retranqueo + cam + tp), 1)} mm de la cara acabada.` : ' Premarco enrasado con la cara acabada.'))
      + ` En la sección puedes arrastrar el premarco, el muro y la placa.<br>λ equivalente ${num(m.lambda, 2)} W/(m·K), U<sub>muro</sub> ${dec(uMuro(m), 3)} W/(m²K). Muro homogéneo de referencia para comparar con y sin funda; no es el muro real de la obra.`; }
  $('errores').hidden = !L.err.length;
  $('errores').innerHTML = L.err.length ? '<b>Revisa:</b><ul>' + L.err.map(e => `<li>${esc(e)}</li>`).join('') + '</ul>' : '';
  document.body.classList.toggle('invalido', L.err.length > 0);
  for (const b of ['btnDxf', 'btnStlEsc', 'btnStlFij', 'btnAnadir']) $(b).disabled = L.err.length > 0 || (b.startsWith('btnStl') && !(L.sec && L.sec.ranura));
  if (L.err.length) {
    ultimo = null; $('precioLinea').textContent = ''; pintarPlan(null); pintarTermico(); $('datos').innerHTML = '';
    const bs = L.sec || L.boceto;
    if (bs && L.po) {   // boceto: se sigue viendo y se puede mover; no se puede presupuestar hasta corregirlo
      dibujo = { sec: bs, po: L.po, cfg: { ...cfg } };
      $('seccion').innerHTML = `<div class="seccion-aviso">No válido: ${esc(L.err.join(' · '))}</div>` + svgSeccion(bs, { accesorios: bs.ac, muro: muroActual(), editable: true });
    } else if (!arrastre) { dibujo = null; $('seccion').innerHTML = ''; }
    return;
  }
  ultimo = { ...L, cfg: { ...cfg } };
  dibujo = { sec: L.sec, po: L.po, cfg: ultimo.cfg };
  sugerenciasVenta();
  const clave = `${cfg.perfil}|${cfg.ladoInt}|${cfg.ladoCarp}`;
  if (clave !== actualizar.clave) { reencuadrar = true; actualizar.clave = clave; }
  pintar3D(reencuadrar);
  $('seccion').innerHTML = svgSeccion(L.sec, { accesorios: L.sec.ac, muro: muroActual(), editable: true });
  $('precioLinea').innerHTML = `${p.origen === 'dxf' ? '<span class="badge">Perfil DXF</span> ' : ''}Barra de ${num((TAR.barra || 2000) / 1000, 0)} m: <b>${eur(L.pre.precioBarra)}</b> + IVA · Esta línea (${L.pre.medidas.barras} barras${L.pre.medidas.escuadras || L.pre.medidas.fijaciones ? ' + accesorios' : ''}): <b>${eur(L.pre.base)}</b> + IVA`;
  pintarPlan(L.pre);
  pintarDatos(L);
  pintarTermico();
  escribirHash();
}

// =========================== PLAN DE CORTE ===========================
const pesoAcc = (() => { const c = new Map(); return (sec, tipo) => { const k = `${tipo}|${sec.P}|${sec.S}|${sec.ext > 0}|${sec.ranura ? sec.ranura.cara + sec.ranura.lig : ''}|${sec.ac.llave}|${sec.ac.llaveAncho}|${sec.ac.colaFondo}`; if (!c.has(k)) c.set(k, volumen(tipo === 'esc' ? escuadraImpresion(sec, sec.ac) : fijacionImpresion(sec, sec.ac)) / 1000 * (AC.densidad || 1.24)); return c.get(k); }; })();
function pintarPlan(pre) {
  if (!pre) { $('planKpis').innerHTML = $('planTabla').innerHTML = ''; $('planResumen').textContent = ''; return; }
  const m = pre.medidas, sec = ultimo.sec;
  $('planResumen').textContent = `${m.barras} barra${m.barras > 1 ? 's' : ''} de ${num(m.barra / 1000, 0)} m`;
  $('planKpis').innerHTML = [
    [eur(pre.precioBarra), `por barra de ${num(m.barra / 1000, 0)} m + IVA`], [num(m.metros, 1), 'm de funda'], [num(m.volBarras, 3), 'm³ de EPS'],
    [m.escuadras, `escuadras · ${num(pesoAcc(sec, 'esc'), 0)} g/ud`], [m.fijaciones, `fijaciones · ${num(pesoAcc(sec, 'fij'), 1)} g/ud`], [m.tornillos, `tornillos${m.largoTornillo ? ` Ø${AC.tornilloDiam} × ${m.largoTornillo}` : ''}`],
  ].map(([v, t]) => `<div class="kpi"><div class="kpi-v">${v}</div><div class="kpi-s">${t}</div></div>`).join('');
  $('planTabla').innerHTML = '<tr><th>Concepto</th><th class="r">Cant.</th><th class="r">Precio ud.</th><th class="r">Importe</th></tr>'
    + pre.lineas.map(l => `<tr><td>${esc(l.concepto)}</td><td class="r">${num(l.cant)}</td><td class="r">${eur(l.pvp)}</td><td class="r">${eur(l.pvp * l.cant)}</td></tr>`).join('')
    + `<tr><th colspan="3">Base imponible</th><td class="r"><b>${eur(pre.base)}</b></td></tr>`;
}

function pintarDatos(L) {
  const { po, sec, pre, perfil } = L, c = cfg, mat = material(TAR, c.material), m = pre.medidas;
  const filas = [
    ['Perfil', `${esc(perfil.nombre)} · ${num(po.D, 1)} × ${num(po.H, 1)} mm${perfil.origen === 'dxf' ? ' · DXF del cliente (requiere revisión técnica)' : ' · catálogo'}`],
    ['Funda', `profundidad ${num(sec.P, 1)} mm · grosor en obra ${num(sec.e, 1)} mm · recubrimiento exterior ${num(sec.ext, 1)} mm · holgura ${num(sec.holgura, 1)} mm`],
    ['Sección de EPS', `${num(m.areaSeccion, 0)} mm² · ${num(m.areaSeccion / 1000, 3)} m³ por km de barra${sec.areaAire > 0.5 ? ` · ${num(sec.areaAire, 0)} mm² de aire sin EPS` : ''}`],
    ['Material', `${esc(mat.nombre)} · λ ${num(mat.lambda, 3)} W/(m·K)`],
    ['Barras', `${m.barras} × ${m.barra} mm · ${num(m.metros, 1)} m · ${num(m.volBarras, 4)} m³ de EPS · ${eur(pre.precioBarra)} por barra + IVA`],
    ['Accesorios impresos', `${m.escuadras} escuadras (brazo ${AC.brazo} mm, ≈ ${num(pesoAcc(sec, 'esc'), 0)} g) · ${m.fijaciones} fijaciones laterales (${AC.ancho} mm, ≈ ${num(pesoAcc(sec, 'fij'), 1)} g) · llave en cola de milano ${sec.ac.llaveAncho} → ${sec.ac.colaFondo} × ${sec.ac.llave} mm · ${m.tornillos} tornillos${m.largoTornillo ? ` Ø${AC.tornilloDiam} × ${m.largoTornillo} mm` : ''}`],
  ];
  if (MODO_INTERNO) { const d = pre.desgloseBarra; filas.push(['Coste de la barra (interno)', `pieza ${eur(d.pieza)} + retal ${eur(d.retal)} + corte ${eur(d.corte)} + fijo por barra ${eur(d.fijo)} = ${eur(d.pieza + d.retal + d.corte + d.fijo)} ÷ ${num(TAR.precios.divisor, 2)}${(TAR.fundas || {}).multiplicador && TAR.fundas.multiplicador !== 1 ? ` × ${num(TAR.fundas.multiplicador, 2)}` : ''} = ${eur(pre.precioBarra)}`]); }
  if (MODO_INTERNO) filas.push(['Desglose de coste (interno)', '<table class="t">' + pre.lineas.map(l => `<tr><td>${esc(l.concepto)}</td><td class="r">${num(l.cant, l.ud === 'barra' || l.ud === 'ud' || l.ud === 'corte' ? 0 : 3)} ${l.ud}</td><td class="r">${eur(l.precio)}</td><td class="r">${eur(l.importe)}</td></tr>`).join('') + `<tr><th colspan="3">Coste</th><td class="r">${eur(pre.coste)}</td></tr></table>`]);
  $('datos').innerHTML = filas.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('');
}

function descripcion(c) {
  const p = perfilDe(c.perfil), mat = material(TAR, c.material);
  return `${p && p.origen === 'dxf' ? '<span class="badge">Perfil DXF</span> ' : ''}${esc(p ? p.nombre : c.perfil)} · P ${num(c.P, 1)} · e ${num(c.e, 1)} mm<br>
    <small>${c.barras} barras de ${num((TAR.barra || 2000) / 1000, 0)} m${c.escuadras ? ` · ${c.escuadras} escuadras` : ''} · ${Number.isFinite(c.fijaciones) ? c.fijaciones : fijacionesSugeridas(c.barras, TAR)} fijaciones · ${esc(mat.nombre)}</small>`;
}
function pintarLineas() {
  $('nLineas').textContent = lineas.length ? `${lineas.length} línea${lineas.length > 1 ? 's' : ''}` : '';
  ['btnTermTodas', 'btnDxfTodas', 'btnAislanthermTodas', 'btnImprimir', 'btnExportar', 'btnVaciar'].forEach(b => { $(b).disabled = !lineas.length; });
  if (!lineas.length) { $('lineas').innerHTML = '<p class="note">Todavía no hay líneas. Configura la funda y el número de barras y pulsa «Añadir al presupuesto». Añade una línea por cada sección distinta.</p>'; return; }
  const bases = [];
  let h = `<div class="tabla-scroll"><table class="t lineas"><tr><th>#</th><th>Referencia</th><th>Configuración</th><th>Térmica</th><th class="r">Barras</th><th class="r">€/barra</th><th class="r">Importe</th><th></th></tr>`;
  lineas.forEach((l, i) => {
    const { pre, err } = calcLinea(l.cfg);
    if (pre && !err.length) bases.push(pre.base);
    const s = l.termico && l.termico.clave === claveTermica(l.cfg) ? l.termico : resumenGuardado(l.cfg);
    const term = s ? `<span class="${s.con.cumpleFRsi ? '' : 'ko'}">Ψ ${dec(s.con.psi, 3)} (−${dec(mejora(s) * 100, 0)} %)<br>f<sub>Rsi</sub> ${dec(s.con.fRsi, 3)}</span>` : `<button class="btn btn-out btn-xs" data-acc="term" data-i="${i}" type="button"${err.length ? ' disabled' : ''}>Calcular</button>`;
    h += `<tr class="${editando === i ? 'editando' : ''}"><td>${i + 1}</td><td>${esc(l.cfg.referencia) || '—'}</td><td>${descripcion(l.cfg)}${err.length ? `<div class="ko">${esc(err.join(' · '))}</div>` : ''}</td>
      <td class="term">${term}</td><td class="r">${l.cfg.barras}</td><td class="r">${pre ? eur(pre.precioBarra) : '—'}</td><td class="r"><b>${pre ? eur(pre.base) : '—'}</b></td>
      <td class="acc"><button class="btn btn-out btn-xs" data-acc="editar" data-i="${i}" type="button">Editar</button><button class="btn btn-out btn-xs" data-acc="dup" data-i="${i}" type="button">Duplicar</button>${pre ? `<button class="btn btn-out btn-xs" data-acc="dxf" data-i="${i}" type="button">DXF</button>` : ''}${s ? `<button class="btn btn-out btn-xs" data-acc="informe" data-i="${i}" type="button">Informe</button>` : ''}<button class="btn btn-out btn-xs" data-acc="borrar" data-i="${i}" type="button" aria-label="Eliminar línea ${i + 1}">✕</button></td></tr>`;
  });
  const T = totalPresupuesto(bases, TAR, entrega());
  h += `<tr class="subt"><td colspan="6">Preparación de pedido</td><td class="r">${eur(T.preparacion)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">${esc(TEXTO_ENTREGA[entrega()])}</td><td class="r">${eur(T.portes)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${eur(T.base)}</td><td></td></tr>
        <tr class="subt"><td colspan="6">IVA ${num(TAR.iva * 100)} %</td><td class="r">${eur(T.iva)}</td><td></td></tr>
        <tr class="total"><td colspan="6">TOTAL</td><td class="r">${eur(T.total)}</td><td></td></tr></table></div>`;
  $('lineas').innerHTML = h;
}

// =========================== LÍNEAS ===========================
function anadirOGuardar() {
  if (!ultimo) return;
  const s = resumenGuardado(ultimo.cfg);
  const datos = { cfg: { ...ultimo.cfg }, termico: s ? { ...s, clave: claveTermica(ultimo.cfg) } : null };
  if (editando !== null) { lineas[editando] = { ...lineas[editando], ...datos }; aviso(`Línea ${editando + 1} actualizada`); salirEdicion(); }
  else { lineas.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), ...datos }); aviso(`Línea ${lineas.length} añadida al presupuesto`); $('referencia').value = ''; }
  guardar(); guardarPerfiles(); pintarLineas(); actualizar();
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
  else if (b.dataset.acc === 'term') { b.disabled = true; b.textContent = '…'; try { await termica(l.cfg); } catch (er) { aviso('Error: ' + er.message); } pintarLineas(); pintarTermico(); }
  else if (b.dataset.acc === 'informe') informe(l.cfg, `Línea ${i + 1}`);
});
async function termicaTodas() {
  const btn = $('btnTermTodas'); btn.disabled = true;
  try {
    for (let i = 0; i < lineas.length; i++) {
      if (resumenGuardado(lineas[i].cfg) || calcLinea(lineas[i].cfg).err.length) continue;
      btn.textContent = `Calculando ${i + 1}/${lineas.length}…`;
      try { await termica(lineas[i].cfg); } catch (e) { aviso(`Línea ${i + 1}: ${e.message}`); }
    }
  } finally { btn.textContent = 'Calcular térmica de todas'; btn.disabled = false; pintarLineas(); pintarTermico(); }
}

// =========================== DESCARGAS ===========================
function descargar(nombre, datos, tipo) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([datos], { type: tipo }));
  a.download = nombre; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
const slug = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '_').slice(0, 30);
const nombreBase = (c, g) => `funda_${slug(g.perfil.nombre.split(' ')[0])}_P${Math.round(c.P)}_e${Math.round(c.e)}`;
function descargarDxf(items) {
  const lista = items.map(({ cfg: c, titulo }) => {
    const g = calcLinea(c); if (!g.sec) return null;
    const m = material(TAR, c.material);
    return { sec: g.sec, llave: seccionLlave(g.sec), lineas: [
      `AISLANTECH - Funda de EPS para premarco - SECCIÓN${titulo ? ' - ' + titulo : ''}`,
      `Perfil ${g.perfil.nombre} (${num(g.po.D, 1)} x ${num(g.po.H, 1)}) · P ${num(c.P, 1)} · e ${num(c.e, 1)} · holgura ${num(c.holgura, 1)} mm · ${m.nombre}`,
      `${c.barras} barras de ${(TAR.barra || 2000) / 1000} m${c.referencia ? ' · Ref.: ' + c.referencia : ''} · Unidades: mm · ${fechaHoy()}`,
    ], g };
  }).filter(Boolean);
  if (!lista.length) return;
  const nombre = lista.length === 1 ? `${nombreBase(items[0].cfg, lista[0].g)}${items[0].cfg.referencia ? '_' + slug(items[0].cfg.referencia) : ''}.dxf` : `presupuesto_funda_premarco_${lista.length}_lineas.dxf`;
  descargar(nombre, aBytes(dxfSecciones(lista)), 'application/dxf');
  aviso(`DXF descargado: ${nombre}`);
}
function descargarStl(tipo) {
  if (!ultimo) return;
  const geos = tipo === 'esc' ? escuadraImpresion(ultimo.sec, ultimo.sec.ac) : fijacionImpresion(ultimo.sec, ultimo.sec.ac);
  const nombre = `${tipo === 'esc' ? 'escuadra' : 'fijacion'}_${nombreBase(ultimo.cfg, ultimo)}.stl`;
  descargar(nombre, stlBinario(geos, `AISLANTECH ${nombre}`), 'model/stl');
  aviso(`STL descargado: ${nombre} (mm, orientación de impresión)`);
}

// =========================== AISLANTHERM ===========================
function proyecto(items) {
  const ws = [];
  for (const { cfg: c, titulo } of items) {
    if (calcLinea(c).err.length) continue;
    const p = perfilDe(c.perfil), base = `${titulo ? titulo + ' · ' : ''}${c.referencia ? c.referencia + ' · ' : ''}${p.nombre.split(' ')[0]} P${c.P} e${c.e}`;
    for (const conFunda of [true, false]) ws.push({ nombre: `${base} · ${conFunda ? 'con' : 'sin'} funda`, modelo: modeloDe(c, conFunda), ti: TERM.ti, te: TERM.te });
  }
  const pr = proyectoAislantherm(ws);
  pr.workspaces.forEach((w, i) => { const m = ws[i].modelo; Object.assign(w.settings, { res: TERM.resolucion, meshCheck: false, psi: [{ U: +uMuro(m.muro).toFixed(4), l_mm: m.lRef }] }); });
  return pr;
}
function abrirAislantherm(items) {
  const datos = JSON.stringify(proyecto(items));
  try { localStorage.setItem(CLAVE_AISLANTHERM, datos); }
  catch { descargar('Aislantherm_v2_funda_premarco.json', datos, 'application/json'); aviso('No se pudo pasar directamente: abre el .json descargado en Aislantherm v2'); return; }
  window.open(URL_AISLANTHERM, '_blank');
}

// =========================== IMPRESIÓN ===========================
function imprimir(html, clase) { $('impresion').className = 'impresion ' + clase; $('impresion').innerHTML = html; setTimeout(() => window.print(), 60); }
const cabecera = titulo => `<div class="f-cab"><span class="logo">AISLAN<b>TECH</b></span><div><b>${titulo}</b><br>${fechaHoy()}</div></div>`;
async function informe(c, titulo = '') {
  aviso('Preparando el informe térmico…');
  let t;
  try { t = await termica(c); } catch (e) { aviso('Error en el cálculo: ' + e.message); return; }
  const g = calcLinea(c), s = { con: t.con.resumen, sin: t.sin.resumen }, m = muroActual(), mat = material(TAR, c.material);
  const img = ent => { const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 860; pintarCampo(cv, ent.r, ent.modelo, TERM); return cv.toDataURL('image/png'); };
  const mats = Object.values(t.con.modelo.materiales);
  imprimir(`${cabecera('Informe térmico · funda de EPS para premarco')}
  <h3>${esc(titulo)}${c.referencia ? ' · ' + esc(c.referencia) : ''}</h3>
  <p>Perfil ${esc(g.perfil.nombre)} (${num(g.po.D, 1)} × ${num(g.po.H, 1)} mm${g.perfil.origen === 'dxf' ? ', DXF del cliente: <b>pendiente de revisión técnica</b>' : ''}) con funda de ${esc(mat.nombre)} de profundidad ${num(c.P, 1)} mm, grosor en obra ${num(c.e, 1)} mm y recubrimiento exterior ${num(g.sec.ext, 1)} mm.</p>
  <div class="kpis imp">${kpisHtml(s)}</div>
  <div class="f-g"><div><b>Con funda</b><img src="${img(t.con)}" alt="Campo de temperaturas con funda"></div><div><b>Sin funda</b><img src="${img(t.sin)}" alt="Campo de temperaturas sin funda"></div></div>
  <table class="t comparativa"><tr><th></th><th class="r">L<sup>2D</sup> W/(m·K)</th><th class="r">Ψ W/(m·K)</th><th class="r">f<sub>Rsi</sub></th><th class="r">θ<sub>si,min</sub> °C</th></tr>
    <tr><th>Sin funda</th><td class="r">${dec(s.sin.L2D, 4)}</td><td class="r">${dec(s.sin.psi, 4)}</td><td class="r">${dec(s.sin.fRsi, 3)}</td><td class="r">${dec(s.sin.tsiMin, 1)}</td></tr>
    <tr><th>Con funda</th><td class="r">${dec(s.con.L2D, 4)}</td><td class="r">${dec(s.con.psi, 4)}</td><td class="r">${dec(s.con.fRsi, 3)}</td><td class="r">${dec(s.con.tsiMin, 1)}</td></tr></table>
  <h3>Materiales</h3>
  <table class="t">${[...mats, ...Object.values(t.sin.modelo.materiales).filter(x => !mats.some(y => y.nombre === x.nombre))].map(x => `<tr><th>${esc(x.nombre)}</th><td>${x.kind === 'solid' ? 'λ = ' + num(x.k, 3) + ' W/(m·K)' : 'λeq según ISO 10077-2 (calculada por el núcleo)'}</td></tr>`).join('')}</table>
  <h3>Condiciones y método</h3>
  <table class="t">
    <tr><th>Temperaturas</th><td>θi = ${TERM.ti} °C · θe = ${TERM.te} °C</td></tr>
    <tr><th>Encuentro modelado</th><td>Premarco + funda + ${esc(m.nombre)}: muro homogéneo de ${m.espesor} mm, λ ${num(m.lambda, 2)} (U = ${dec(uMuro(m), 3)} W/(m²K)), premarco ${textoPosicion(m)}, placa de yeso ${textoPyl(m)} (λ 0,25), franja de ${L_MURO} mm desde la cara de obra del premarco con corte adiabático. La carpintería no se modela: su plano de apoyo es adiabático.</td></tr>
    <tr><th>Ψ</th><td>Ψ = L<sup>2D</sup> − U<sub>muro</sub> · l, con l = ${num(t.con.modelo.lRef, 1)} mm (de la cara de la carpintería al corte del muro). Valor <b>comparativo</b> con la ventana adiabática; no sustituye al Ψ de instalación de ISO 10211 / ISO 10077-2 con la carpintería real.</td></tr>
    <tr><th>f<sub>Rsi</sub> (ISO 13788)</th><td>Rsi = 0,25 m²K/W en todas las caras interiores · criterio f<sub>Rsi</sub> ≥ ${num(TERM.fRsiMin, 2)}. Flujo con Rsi 0,13 / Rse 0,04.</td></tr>
    <tr><th>Cálculo</th><td>Diferencias finitas 2D, gradiente conjugado · resolución ${TERM.resolucion} · convergencia ${s.con.convergido && s.sin.convergido ? 'OK' : 'NO'} · estudio de malla con el COR-1710 (res 400–1200): L<sup>2D</sup> ±1 %.</td></tr>
    <tr><th>Software</th><td>Núcleo Aislantherm ${esc(VERSION_NUCLEO)} (el mismo de Aislantherm v2 y del presupuestador del cajón túnel).</td></tr>
  </table>
  <p class="note"><b>Alcance.</b> Comparación con y sin funda en un muro de referencia. Para el Ψ real de la obra hay que modelar el muro, el aislamiento y la carpintería reales (botón «Abrir en Aislantherm v2»).</p>`, 'informe');
}
function imprimirPresupuesto() {
  const bases = []; let filas = '';
  lineas.forEach((l, i) => {
    const g = calcLinea(l.cfg); if (!g.pre) return; bases.push(g.pre.base);
    const s = resumenGuardado(l.cfg) || (l.termico && l.termico.clave === claveTermica(l.cfg) ? l.termico : null);
    const mm = g.pre.medidas;
    filas += `<tr><td>${i + 1}</td><td class="mini">${svgSeccion(g.sec, { mini: true })}</td><td><b>${esc(l.cfg.referencia) || '—'}</b><br>${descripcion(l.cfg)}<br><small>${mm.barras} barras · ${mm.escuadras} escuadras · ${mm.fijaciones} fijaciones</small></td>
      <td>${s ? `Ψ ${dec(s.con.psi, 3)}<br>fRsi ${dec(s.con.fRsi, 3)}` : '—'}</td><td class="r">${l.cfg.barras}</td><td class="r">${eur(g.pre.precioBarra)}</td><td class="r">${eur(g.pre.base)}</td></tr>`;
  });
  const T = totalPresupuesto(bases, TAR, entrega());
  imprimir(`${cabecera('Presupuesto · funda de EPS para premarco')}
    <table class="t lineas"><tr><th>#</th><th>Sección</th><th>Configuración</th><th>Térmica</th><th class="r">Barras</th><th class="r">€/barra</th><th class="r">Importe</th></tr>${filas}
    <tr class="subt"><td colspan="6">Preparación de pedido</td><td class="r">${eur(T.preparacion)}</td></tr><tr class="subt"><td colspan="6">${esc(TEXTO_ENTREGA[entrega()])}</td><td class="r">${eur(T.portes)}</td></tr>
    <tr class="subt"><td colspan="6">Base imponible</td><td class="r">${eur(T.base)}</td></tr><tr class="subt"><td colspan="6">IVA ${num(TAR.iva * 100)} %</td><td class="r">${eur(T.iva)}</td></tr>
    <tr class="total"><td colspan="6">TOTAL</td><td class="r">${eur(T.total)}</td></tr></table>
    <p class="note">${TAR.ejemplo ? '<b>TARIFA DE EJEMPLO, sin validez comercial.</b> ' : ''}Precio orientativo sujeto a revisión técnica. Barras de funda de ${TAR.barra || 2000} mm sin cortar (el corte a inglete en obra no está incluido), con los mismos criterios de precio que el EPS grafitado a medida; escuadras, fijaciones y tornillos según la cantidad de cada línea. Ψ y fRsi: comparación con un muro de referencia (${esc(muroActual().nombre)}), cálculo Aislantherm v2.</p>`, 'presupuesto');
}

// =========================== GUARDAR / ABRIR ===========================
function exportar() {
  const usados = {}; for (const l of lineas) if (perfiles[l.cfg.perfil]) usados[l.cfg.perfil] = perfiles[l.cfg.perfil];
  descargar(`presupuesto_funda_premarco_${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify({ formato: 'aislantech-presupuesto-premarco', version: 1, fecha: new Date().toISOString(), muro: muroCfg, perfiles: usados, lineas }, null, 1), 'application/json');
}
function importar(fich) {
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const d = JSON.parse(rd.result);
      if (d.formato !== 'aislantech-presupuesto-premarco' || !Array.isArray(d.lineas)) throw new Error('no es un presupuesto de funda de premarco');
      const nuevas = d.lineas.filter(l => l && l.cfg).map(l => ({ id: l.id || Date.now().toString(36), cfg: { ...defecto(), ...l.cfg }, termico: l.termico || null }));
      if (lineas.length && !confirm(`¿Sustituir las ${lineas.length} líneas actuales por las ${nuevas.length} del archivo?`)) return;
      Object.assign(perfiles, d.perfiles || {}); guardarPerfiles();
      if (d.muro) { muroCfg = { ...muroCfg, ...d.muro }; ls.escribir(CLAVE_MURO, muroCfg); }
      lineas = nuevas; salirEdicion(); guardar(); volcarFormulario(); actualizar(); aviso(`${nuevas.length} líneas cargadas`);
    } catch (e) { aviso('Archivo no válido: ' + e.message); }
  };
  rd.readAsText(fich);
}
function subirDxf(fich) {
  const rd = new FileReader();
  rd.onload = () => {
    try {
      const p = perfilDeDXF(String(rd.result), fich.name);
      const po = perfilOrientado(p, { ladoInt: 'L', ladoCarp: 'B', unidades: 'auto' });
      perfiles[p.id] = p; guardarPerfiles(); opcionesPerfil();
      $('perfil').value = p.id; alCambiarPerfil(); actualizar({ reencuadrar: true });
      aviso(`Perfil cargado: ${p.loops.length} contorno(s), ${num(po.D, 1)} × ${num(po.H, 1)} mm. Comprueba la cara interior (rojo) y la de la carpintería (azul).`);
    } catch (e) { aviso('No se pudo leer el DXF: ' + e.message); }
  };
  rd.readAsText(fich);
}

function aviso(t) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(aviso._t); aviso._t = setTimeout(() => el.classList.remove('on'), 3600); }

// =========================== ARRASTRE EN LA SECCIÓN 2D ===========================
// Premarco o muro/placa: posición del premarco respecto al muro · tiradores P y e: caras de la funda · llave: ranura.
// El desplazamiento se mide en píxeles de pantalla con la escala del inicio (el SVG se redibuja y cambia de encuadre).
const r05 = v => Math.round(v * 2) / 2, r01 = v => Math.round(v * 10) / 10;
$('seccion').addEventListener('pointerdown', ev => {
  const el = ev.target.closest('[data-drag]'); if (!el || !dibujo) return;
  const svg = el.ownerSVGElement || el.closest('svg'), m = svg.getScreenCTM(); if (!m) return;
  const rz = dibujo.sec.ranura;
  arrastre = { tipo: el.dataset.drag, x0: ev.clientX, y0: ev.clientY, mm: 1 / m.a, off0: Number(muroCfg.retranqueo) || 0, sep0: Number(muroCfg.pylSeparacion) || 0, borde0: Number(muroCfg.pylBorde) || 0, P0: cfg.P, e0: cfg.e,
    c0: rz ? rz.centro : 0, cara: rz ? rz.cara : null, D: dibujo.po.D, H: dibujo.po.H, wr: rz ? rz.ancho : 0 };
  document.body.classList.add('arrastrando'); ev.preventDefault();
});
window.addEventListener('pointermove', ev => {
  if (!arrastre) return;
  const a = arrastre, du = (ev.clientX - a.x0) * a.mm, dv = -(ev.clientY - a.y0) * a.mm;
  if (a.tipo === 'premarco') $('retranqueo').value = Math.min(200, Math.max(-60, r01(a.off0 + du)));
  else if (a.tipo === 'muro') $('retranqueo').value = Math.min(200, Math.max(-60, r01(a.off0 - du)));
  else if (a.tipo === 'pyl') {   // hacia el interior = más cámara; arriba/abajo = borde de la placa
    $('pylSeparacion').value = Math.min(150, Math.max(0, r01(a.sep0 - du)));
    $('pylBorde').value = Math.min(150, Math.max(-(a.H + cfg.e + 100), r01(a.borde0 + dv)));
  }
  else if (a.tipo === 'P') {
    let P = r05(a.P0 + du); const ext = P - a.D;
    if (ext < LIM.recExt) P = ext < LIM.recExt / 2 ? Math.ceil(a.D * 10) / 10 : r05(a.D + LIM.recExt + 0.25);   // 0 o ≥ mínimo
    $('P').value = Math.min(LIM.Pmax, P);
  } else if (a.tipo === 'e') $('e').value = Math.min(LIM.e[1], Math.max(LIM.e[0], r05(a.e0 + dv)));
  else if (a.tipo === 'ranura') {
    const lim = a.cara === 'exterior' ? a.H + cfg.e : cfg.P, c = r05(a.c0 + (a.cara === 'exterior' ? dv : du));
    $('posRanura').value = Math.min(lim - a.wr / 2 - 1, Math.max(a.wr / 2 + 1, c));
  }
  if (!pendiente) { pendiente = true; requestAnimationFrame(() => { pendiente = false; actualizar(); }); }
});
// Botones de ajuste (PASO_BOTON mm). Premarco: ←→ posición respecto al muro, ↑↓ grosor e (el premarco sube hacia la obra
// = menos e). Placa: ←→ separación al muro (← más cámara), ↑↓ borde de la placa.
const PASO_BOTON = 0.5;
function moverFino(tipo, dx, dy) {
  const val = id => Number($(id).value) || 0, pon = (id, v, a, b) => { $(id).value = r01(Math.min(b, Math.max(a, v))); };
  if (tipo === 'premarco') {
    if (dx) pon('retranqueo', val('retranqueo') + PASO_BOTON * dx, -60, 200);
    if (dy) pon('e', val('e') - PASO_BOTON * dy, LIM.e[0], LIM.e[1]);
  } else {
    if (!(Number($('pylCapas').value) > 0)) return;
    if (dx) pon('pylSeparacion', val('pylSeparacion') - PASO_BOTON * dx, 0, 150);
    if (dy) pon('pylBorde', val('pylBorde') + PASO_BOTON * dy, -400, 150);
  }
  actualizar();
}
let repeticion = null;
const pararRepeticion = () => { clearTimeout(repeticion); clearInterval(repeticion); repeticion = null; };
$('mover').addEventListener('pointerdown', ev => {
  const b = ev.target.closest('[data-mov]'); if (!b) return; ev.preventDefault();
  const go = () => moverFino(b.dataset.mov, Number(b.dataset.dx), Number(b.dataset.dy));
  go(); pararRepeticion(); repeticion = setTimeout(() => { repeticion = setInterval(go, 70); }, 400);
});
for (const t of ['pointerup', 'pointerleave', 'pointercancel']) $('mover').addEventListener(t, pararRepeticion);
window.addEventListener('pointerup', () => { if (!arrastre) return; arrastre = null; document.body.classList.remove('arrastrando'); actualizar(); });

// =========================== EVENTOS ===========================
$('form').addEventListener('input', e => { if (!['perfil', 'fichDxf'].includes(e.target.id)) actualizar(); });
$('form').addEventListener('change', e => {
  if (e.target.id === 'fichDxf') return;
  if (e.target.id === 'perfil') alCambiarPerfil();
  if (['ladoInt', 'ladoCarp', 'unidades'].includes(e.target.id)) ajustarProfundidad(false);
  actualizar();
});
$('form').addEventListener('submit', e => e.preventDefault());
$('fichDxf').addEventListener('change', e => { if (e.target.files[0]) subirDxf(e.target.files[0]); e.target.value = ''; });
$('btnAnadir').addEventListener('click', anadirOGuardar);
$('btnCancelar').addEventListener('click', () => { salirEdicion(); cfg = defecto(); volcarFormulario(); actualizar({ reencuadrar: true }); });
$('btnDxf').addEventListener('click', () => ultimo && descargarDxf([{ cfg: ultimo.cfg }]));
$('btnStlEsc').addEventListener('click', () => descargarStl('esc'));
$('btnStlFij').addEventListener('click', () => descargarStl('fij'));
$('btnTermico').addEventListener('click', calcularEditor);
document.querySelectorAll('input[name="campoVer"]').forEach(r => r.addEventListener('change', pintarTermico));
$('btnInforme').addEventListener('click', () => ultimo && informe(ultimo.cfg, editando !== null ? `Línea ${editando + 1}` : 'Configuración en edición'));
$('btnAislantherm').addEventListener('click', () => ultimo && abrirAislantherm([{ cfg: ultimo.cfg }]));
$('btnCO2').addEventListener('click', () => ultimo && abrirCalculadoraCO2(datosCO2(ultimo, ultimo.cfg), '../Calculadora%20de%20CO2.html'));
$('btnProyecto').addEventListener('click', () => ultimo && descargar('Aislantherm_v2_funda_premarco.json', JSON.stringify(proyecto([{ cfg: ultimo.cfg }])), 'application/json'));
$('btnTermTodas').addEventListener('click', termicaTodas);
$('btnDxfTodas').addEventListener('click', () => descargarDxf(lineas.map((l, i) => ({ cfg: l.cfg, titulo: `Línea ${i + 1}` }))));
$('btnAislanthermTodas').addEventListener('click', () => abrirAislantherm(lineas.map((l, i) => ({ cfg: l.cfg, titulo: `Línea ${i + 1}` }))));
$('btnImprimir').addEventListener('click', imprimirPresupuesto);
$('btnExportar').addEventListener('click', exportar);
$('fichImportar').addEventListener('change', e => { if (e.target.files[0]) importar(e.target.files[0]); e.target.value = ''; });
$('btnVaciar').addEventListener('click', () => { if (confirm('¿Vaciar el presupuesto? Se eliminan todas las líneas.')) { lineas = []; salirEdicion(); guardar(); pintarLineas(); } });
for (const id of ['vista3d', 'verAcc', 'verMuro', 'transp']) $(id).addEventListener('change', () => pintar3D(id === 'vista3d'));
$('btnEncuadrar').addEventListener('click', () => visor.encuadrar());
$('btnReiniciar').addEventListener('click', () => { salirEdicion(); cfg = defecto(); muroCfg = { ...(TAR.muroPorDefecto || {}) }; volcarFormulario(); actualizar({ reencuadrar: true }); });
$('btnEnlace').addEventListener('click', async () => {
  if (perfiles[cfg.perfil]) aviso('Ojo: el enlace no lleva el DXF subido; quien lo abra verá el perfil de catálogo. Envía el presupuesto (.json).');
  try { await navigator.clipboard.writeText(location.href); if (!perfiles[cfg.perfil]) aviso('Enlace copiado: abre esta misma configuración'); }
  catch { aviso('No se pudo copiar; copia la dirección de la barra del navegador'); }
});

// =========================== PONER A LA VENTA (tienda de la web) ===========================
// Publica la línea en edición en el catálogo del Worker (KV + R2): referencia, imágenes PNG (sección, 3D y campo de
// temperaturas), datos técnicos, medidas de la sección (el precio lo calcula el servidor con los precios del panel)
// y el DXF de la sección para producción. Protegido con la contraseña del panel de precios.
const URL_WORKER = String(TAR.servidorPrecios || '').replace(/\/api\/precios\/?$/, '');
const ESTILO_SVG = '<style>.cota line{stroke:#1976d2;stroke-width:.6}.cota text,.t-diam{font:600 9px Arial,sans-serif;fill:#1976d2}.t-lado{font:800 10px Arial,sans-serif}.t-lado.int{fill:#d32f2f}.t-lado.ext{fill:#1976d2}</style>';
const aBlob = cv => new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko(new Error('imagen vacía'))), 'image/png'));
function svgAPng(svg, ancho = 1400) {
  const vb = (svg.match(/viewBox="([^"]+)"/) || [])[1], [, , w, h] = vb ? vb.split(/\s+/).map(Number) : [0, 0, 4, 3];
  const alto = Math.round(ancho * h / w);
  const fuente = svg.replace(/<svg /, `<svg width="${ancho}" height="${alto}" `).replace(/(<svg[^>]*>)/, `$1${ESTILO_SVG}`);
  return new Promise((ok, ko) => {
    const img = new Image();
    img.onload = () => { const cv = document.createElement('canvas'); cv.width = ancho; cv.height = alto; const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, ancho, alto); ctx.drawImage(img, 0, 0, ancho, alto); aBlob(cv).then(ok, ko); };
    img.onerror = () => ko(new Error('no se pudo convertir la sección a imagen'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fuente);
  });
}
const refSugerida = c => `FP-${String(c.perfil || 'perfil').replace(/^dxf[-_]?/i, '').replace(/[^A-Za-z0-9]+/g, '').toUpperCase().slice(0, 12)}-${Math.round(c.P)}-${Math.round(c.e)}`;
function sugerenciasVenta() {
  if (!ultimo) return;
  $('ventaRef').placeholder = refSugerida(ultimo.cfg);
  $('ventaNombre').placeholder = `Funda para premarco ${ultimo.perfil.nombre.split(' · ')[0]} · P ${num(ultimo.cfg.P, 1)} · e ${num(ultimo.cfg.e, 1)} mm`;
}
// Datos para la Calculadora de CO₂ (kg/m de acero y EPS, gramos de PETG de las piezas impresas)
function datosCO2(g, c) {
  const sec = g.sec, mat = material(TAR, c.material), separacion = (TAR.accesorios || {}).separacion || 500;
  return {
    ref: $('ventaRef').value.trim() || refSugerida(c), nombre: `funda P ${num(c.P, 1)} · e ${num(c.e, 1)} mm`, perfil: g.perfil.nombre.split(' · ')[0],
    metal: MAT_PREMARCO.aluminio === metalDe(c) ? 'aluminio' : 'acero', aceroKgM: (g.po.areaAcero || 0) * metalDe(c).densidad / 1e6, epsKgM: sec.area * (mat.densidad || 30) / 1e6,
    escuadraG: pesoAcc(sec, 'esc'), fijacionG: pesoAcc(sec, 'fij'), fijacionesPorM: 1000 / separacion,
  };
}
async function datosVenta(c, g, t) {
  const sec = g.sec, mat = material(TAR, c.material), m = muroActual(), pre = presupuesto(sec, c, TAR, { perfilCatalogo: g.perfil.origen === 'catalogo', cm3: cm3Accesorios(sec) });
  let a = Infinity, b = -Infinity, cc = Infinity, d = -Infinity;
  for (const poly of sec.funda) for (const [u, v] of poly[0]) { a = Math.min(a, u); b = Math.max(b, u); cc = Math.min(cc, v); d = Math.max(d, v); }
  const s = { con: t.con.resumen, sin: t.sin.resumen }, mj = mejora(s), barra = TAR.barra || 2000;
  const fpb = Math.ceil(barra / ((TAR.accesorios || {}).separacion || 500));
  const datos = [
    ['Premarco', `${/×/.test(g.perfil.nombre) ? g.perfil.nombre : `${g.perfil.nombre} (${num(g.po.D, 1)} × ${num(g.po.H, 1)} mm)`} · ${metalDe(c).nombre.toLowerCase()}`],
    ['Profundidad de la funda (P)', `${num(c.P, 1)} mm`],
    ['Grosor en la cara de obra (e)', `${num(c.e, 1)} mm`],
    ['Sección envolvente', `${num(b - a, 1)} × ${num(d - cc, 1)} mm`],
    ['Sección de EPS', `${num(sec.area, 0)} mm²`],
    ['Material', `${mat.nombre} · λ ${num(mat.lambda, 3)} W/(m·K)`],
    ['Barra', `${num(barra, 0)} mm · ${num(sec.area * barra / 1e6 * (mat.densidad || 30), 0)} g aprox.`],
    ...(sec.ranura ? [['Encaje', `ranura en cola de milano en la cara ${sec.ranura.cara === 'exterior' ? 'exterior' : 'de obra'}, para escuadras y fijaciones impresas en 3D`]] : []),
    ['Fijaciones recomendadas', `${fpb} por barra (una cada ${(TAR.accesorios || {}).separacion || 500} mm) · escuadras: una por esquina`],
    ['Ψ con funda', `${dec(s.con.psi, 3)} W/(m·K)`],
    ['Ψ sin funda', `${dec(s.sin.psi, 3)} W/(m·K)`],
    ...(mj !== null ? [['Reducción del puente térmico', `${dec(mj * 100, 0)} %`]] : []),
    ['fRsi con funda', `${dec(s.con.fRsi, 3)}${s.con.cumpleFRsi ? ' (cumple ≥ ' + dec(s.con.fRsiMin, 2) + ')' : ''} · sin funda ${dec(s.sin.fRsi, 3)}`],
    ['Cálculo térmico', `Aislantherm v2 (2D), ${TERM.ti} / ${TERM.te} °C, muro de referencia de ${m.espesor} mm (λ ${num(m.lambda, 2)})${m.pylCapas ? `, placa ${textoPyl(m)}` : ''}. Valores comparativos.`],
  ];
  return {
    ref: $('ventaRef').value.trim() || refSugerida(c),
    nombre: $('ventaNombre').value.trim() || $('ventaNombre').placeholder,
    descripcion: $('ventaDesc').value.trim(),
    perfil: g.perfil.nombre, material: mat.nombre, materialPremarco: metalDe(c) === MAT_PREMARCO.aluminio ? 'aluminio' : 'acero',
    medidas: { volPieza: pre.medidas.volPieza, volRetal: pre.medidas.volRetal, corte: pre.medidas.corte, areaSeccion: sec.area, ancho: b - a, alto: d - cc },
    accesorios: { escuadraCm3: cm3Accesorios(sec).escuadra, fijacionCm3: cm3Accesorios(sec).fijacion },
    datos, fijacionesPorBarra: fpb,
    co2: datosCO2(g, c),
    // Configuración para volver a editarla desde «Fundas a la venta» (solo la ve el panel)
    config: { cfg: Object.fromEntries(CLAVES.map(k => [k, c[k]])), muro: { ...muroCfg }, perfil: g.perfil.origen === 'catalogo' ? null : g.perfil },
    // Resultados del cálculo térmico, para la ficha técnica de la tienda
    termico: {
      ti: TERM.ti, te: TERM.te, fRsiMin: s.con.fRsiMin,
      con: { psi: s.con.psi, fRsi: s.con.fRsi, tsiMin: s.con.tsiMin, L2D: s.con.L2D },
      sin: { psi: s.sin.psi, fRsi: s.sin.fRsi, tsiMin: s.sin.tsiMin, L2D: s.sin.L2D },
      reduccion: mj, Umuro: s.con.Umuro,
      muro: `muro de ${m.espesor} mm (λ ${num(m.lambda, 2)} W/(m·K))${m.pylCapas ? `, placa ${textoPyl(m)}` : ''}`,
      metodo: `Aislantherm v2 · cálculo 2D por diferencias finitas · malla ${s.con.res || '—'} · ${s.con.convergido ? 'convergido' : 'sin converger'}`,
    },
  };
}
async function ponerALaVenta() {
  const est = $('ventaEstado');
  if (!ultimo) { est.innerHTML = '<span class="ko">Corrige la línea en edición antes de ponerla a la venta.</span>'; return; }
  if (!URL_WORKER) { est.innerHTML = '<span class="ko">Falta servidorPrecios en config/tarifas.js.</span>'; return; }
  const clave = $('ventaClave').value;
  if (!clave) { est.innerHTML = '<span class="ko">Escribe la contraseña del panel de precios.</span>'; $('ventaClave').focus(); return; }
  const c = { ...ultimo.cfg }, g = calcLinea(c);
  $('btnVender').disabled = true;
  try {
    est.textContent = 'Calculando con Aislantherm v2 (con y sin funda)…';
    const t = await termica(c, p => { est.textContent = progresoTxt(p); });
    est.textContent = 'Preparando imágenes y datos…';
    const funda = await datosVenta(c, g, t);
    const imgs = [await svgAPng(svgSeccion(g.sec, { accesorios: g.sec.ac, muro: muroActual(), editable: false, mejora: { sin: t.sin.resumen.psi, con: t.con.resumen.psi }, eps: c.material === 'eps_g' ? 'EPS grafitado' : 'EPS', metal: 'Premarco de ' + metalDe(c).nombre.split(' ')[0].toLowerCase() }))];
    // Vista 3D para la tienda: esquina del cerco, sin muro, con los accesorios, encuadrada; luego se deja como estaba
    visor.construir(g.sec, { ...c, ...CERCO_3D }, { vista: 'esquina', ac: g.sec.ac, muro: muroActual(), verMuro: false, transparente: false, grafitado: c.material === 'eps_g', accesorios: true, reencuadrar: true });
    await new Promise(r => requestAnimationFrame(r));
    try { visor.renderer.render(visor.scene, visor.camera); imgs.push(await aBlob(visor.renderer.domElement)); } catch { /* sin vista 3D */ }
    try {   // y desde la cara de obra: ranura en cola de milano con las escuadras y fijaciones
      const V = visor.camera.position.constructor; visor.encuadrar(new V(-0.85, 0.95, 0.55));
      visor.renderer.render(visor.scene, visor.camera); imgs.push(await aBlob(visor.renderer.domElement));
    } catch { /* sin vista 3D */ }
    pintar3D(true);
    const cv = document.createElement('canvas'); cv.width = 1000; cv.height = 860; pintarCampo(cv, t.con.r, t.con.modelo, TERM); imgs.push(await aBlob(cv));
    const dxf = dxfSecciones([{ sec: g.sec, llave: seccionLlave(g.sec), lineas: [`AISLANTECH - Funda de EPS para premarco - Ref. ${funda.ref}`, `${funda.nombre} · ${g.perfil.nombre} · P ${num(c.P, 1)} · e ${num(c.e, 1)} · holgura ${num(c.holgura, 1)} mm`, `Barra de ${(TAR.barra || 2000) / 1000} m · Unidades: mm · ${fechaHoy()}`] }]);
    const fd = new FormData();
    fd.append('password', clave);
    fd.append('funda', JSON.stringify(funda));
    imgs.forEach((b, i) => fd.append('imagen', b, `${funda.ref}_${i}.png`));
    fd.append('dxf', new Blob([aBytes(dxf)], { type: 'application/dxf' }), `${funda.ref}.dxf`);
    est.textContent = 'Publicando…';
    const r = await fetch(URL_WORKER + '/api/admin/fundas', { method: 'POST', body: fd });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) throw new Error(j.error || `error del servidor (${r.status})`);
    est.innerHTML = `<span class="ok">✔ ${j.nueva ? 'Puesta a la venta' : 'Actualizada'}: ${esc(j.funda.ref)} · ${eur(j.funda.precios.barra)} la barra de 2 m + IVA.</span> <a href="../fundas-premarco/#${encodeURIComponent(j.funda.ref)}" target="_blank" rel="noopener">Ver en la tienda</a>`;
    listaVenta();
  } catch (e) {
    est.innerHTML = `<span class="ko">No se ha publicado: ${esc(e.message)}</span>`;
  } finally { $('btnVender').disabled = false; }
}
async function listaVenta() {
  if (!URL_WORKER) return;
  try {
    const r = await fetch(URL_WORKER + '/api/fundas', { cache: 'no-store' });
    const j = await r.json(); publicadas = j.fundas || [];
    $('ventaLista').innerHTML = j.fundas.length ? `<table class="t mt-s"><tr><th>Referencia</th><th>Nombre</th><th class="r">Barra 2 m</th><th></th></tr>${j.fundas.map(f => `<tr><td>${esc(f.ref)}</td><td>${esc(f.nombre)}</td><td class="r">${eur(f.precios.barra)}</td><td class="r"><button class="btn btn-sm" type="button" data-editar="${esc(f.ref)}">Editar</button> <button class="btn btn-out btn-sm" type="button" data-retirar="${esc(f.ref)}">Retirar</button></td></tr>`).join('')}</table>` : '<p class="note">No hay fundas a la venta.</p>';
  } catch { $('ventaLista').innerHTML = '<p class="note">No se ha podido leer el catálogo de la tienda.</p>'; }
}
$('btnVender').addEventListener('click', ponerALaVenta);
// --- Editar una funda publicada: carga su configuración en el formulario y su referencia, nombre y descripción ---
const datoFicha = (f, k) => ((f.datos || []).find(([a]) => a === k) || [])[1] || '';
const numFicha = t => { const m = String(t).match(/-?\d+(?:,\d+)?/); return m ? Number(m[0].replace(',', '.')) : NaN; };
// Fundas publicadas antes de guardar la configuración: se reconstruye lo que dice la ficha; el resto, por defecto.
function configDesdeFicha(f) {
  const base = defecto(), avisos = [];
  const nombrePerfil = String(f.perfil || '').split(' · ')[0].trim();
  const p = CATALOGO.find(x => x.nombre.split(' · ')[0] === nombrePerfil) || Object.values(perfiles).find(x => x.nombre === f.perfil || x.nombre.split(' · ')[0] === nombrePerfil);
  if (p) { base.perfil = p.id; if (p.orientacion) { base.ladoInt = p.orientacion.ladoInt; base.ladoCarp = p.orientacion.ladoCarp; } }
  else avisos.push(`el perfil «${f.perfil}» no está en este navegador: súbelo (DXF) y elígelo`);
  const P = numFicha(datoFicha(f, 'Profundidad de la funda (P)')), e = numFicha(datoFicha(f, 'Grosor en la cara de obra (e)'));
  if (Number.isFinite(P)) base.P = P; if (Number.isFinite(e)) base.e = e;
  const mat = (TAR.materiales || []).find(m => String(f.material || '').startsWith(m.nombre) || datoFicha(f, 'Material').startsWith(m.nombre));
  if (mat) base.material = mat.id;
  if (f.materialPremarco && MAT_PREMARCO[f.materialPremarco]) base.matPremarco = f.materialPremarco;
  if (/cara exterior/.test(datoFicha(f, 'Encaje'))) base.caraRanura = 'exterior'; else if (/cara de obra/.test(datoFicha(f, 'Encaje'))) base.caraRanura = 'obra';
  const muro = { ...(TAR.muroPorDefecto || {}) }, ct = datoFicha(f, 'Cálculo térmico'), pl = ct.match(/placa (\d+) × (\d+(?:,\d+)?)/);
  if (pl) { muro.pylCapas = Number(pl[1]); muro.pylEspesor = Number(pl[2].replace(',', '.')); }
  const mu = MUROS.find(m => ct.includes(`${m.espesor} mm`) && ct.includes(`λ ${num(m.lambda, 2)}`)); if (mu) muro.muro = mu.id;
  return { cfg: base, muro, perfil: null, avisos };
}
async function editarPublicada(ref) {
  const f = publicadas.find(x => x.ref === ref), est = $('ventaEstado'); if (!f) return;
  let conf = null;
  const clave = $('ventaClave').value;
  if (clave) try {
    const r = await fetch(URL_WORKER + '/api/admin/fundas/config', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: clave, ref }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || `error ${r.status}`);
    conf = j.config;
  } catch (e) { est.innerHTML = `<span class="ko">No se ha podido leer la configuración guardada: ${esc(e.message)}</span>`; return; }
  const guardada = !!(conf && conf.cfg);
  if (!guardada) conf = configDesdeFicha(f);
  if (conf.perfil && conf.perfil.id && conf.perfil.loops && !perfiles[conf.perfil.id] && !perfilCatalogo(conf.perfil.id)) { perfiles[conf.perfil.id] = conf.perfil; guardarPerfiles(); }
  salirEdicion();
  cfg = { ...defecto(), ...conf.cfg };
  if (conf.muro) { muroCfg = { ...muroCfg, ...conf.muro }; ls.escribir(CLAVE_MURO, muroCfg); }
  volcarFormulario(); actualizar({ reencuadrar: true });
  $('ventaRef').value = f.ref; $('ventaNombre').value = f.nombre; $('ventaDesc').value = f.descripcion || '';
  est.innerHTML = guardada
    ? `<span class="ok">✔ ${esc(ref)} cargada con la configuración con la que se publicó.</span> Cámbiala y pulsa «Poner a la venta» para actualizarla (misma referencia).`
    : `<span class="ko">${esc(ref)} se publicó antes de guardar la configuración: se ha reconstruido desde su ficha (perfil, P, e, material, encaje, muro y placa).</span> Revisa la orientación, la holgura, la posición de la ranura y de la placa y el retranqueo antes de volver a ponerla a la venta${conf.avisos && conf.avisos.length ? ` · ${esc(conf.avisos.join(' · '))}` : ''}.${clave ? '' : ' (Con la contraseña escrita se usa la configuración guardada, si la hay.)'}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
$('ventaLista').addEventListener('click', async ev => {
  const be = ev.target.closest('[data-editar]'); if (be) { editarPublicada(be.dataset.editar); return; }
  const b = ev.target.closest('[data-retirar]'); if (!b) return;
  const ref = b.dataset.retirar, clave = $('ventaClave').value;
  if (!clave) { $('ventaEstado').innerHTML = '<span class="ko">Escribe la contraseña del panel para retirar una referencia.</span>'; return; }
  if (!confirm(`¿Retirar ${ref} de la tienda?`)) return;
  try {
    const r = await fetch(URL_WORKER + '/api/admin/fundas/retirar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: clave, ref }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || `error ${r.status}`);
    $('ventaEstado').innerHTML = `<span class="ok">✔ ${esc(ref)} retirada de la tienda.</span>`;
  } catch (e) { $('ventaEstado').innerHTML = `<span class="ko">No se ha retirado: ${esc(e.message)}</span>`; }
  listaVenta();
});

// --- Precios del panel (Worker), si config/tarifas.js tiene servidorPrecios ---
async function cargarPreciosServidor() {
  if (!TAR.servidorPrecios) return;
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
  try {
    const r = await fetch(TAR.servidorPrecios, { cache: 'no-store', signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const p = await r.json();
    if (p.origen !== 'panel') return;
    const n = v => (typeof v === 'number' && Number.isFinite(v) ? v : undefined);
    // mismas claves que el panel del presupuestador de EPS grafitado (/admin)
    for (const k of Object.keys(TAR.precios)) if (n(p[k]) !== undefined) TAR.precios[k] = p[k];
    if (!(TAR.precios.divisor > 0)) throw new Error('divisor no válido');
    TAR.ejemplo = false;
    TAR.origenPrecios = 'Tarifa vigente' + (p.actualizado ? ` (actualizada el ${new Date(p.actualizado).toLocaleDateString('es-ES')}).` : '.');
  } catch (e) { console.warn('Precios del servidor no disponibles; se usa config/tarifas.js:', e.message); }
  finally { clearTimeout(t); }
  // Coste fijo por barra y tornillo: panel de las fundas
  if (TAR.servidorPreciosFundas) try {
    const r = await fetch(TAR.servidorPreciosFundas, { cache: 'no-store' });
    const p = await r.json();
    if (Number.isFinite(p.fijoBarra) && Number.isFinite(p.tornilloUd)) TAR.fundas = { fijoBarra: p.fijoBarra, tornilloUd: p.tornilloUd, multiplicador: Number.isFinite(p.multiplicador) && p.multiplicador > 0 ? p.multiplicador : 1 };
  } catch (e) { console.warn('Precios de fundas no disponibles; se usa config/tarifas.js:', e.message); }
  // €/g y densidad de las piezas impresas: los del panel de distanciadores
  if (TAR.servidorPreciosImpresion) try {
    const r = await fetch(TAR.servidorPreciosImpresion, { cache: 'no-store' });
    const p = await r.json();
    if (p.porGramo > 0 && p.densidad > 0) TAR.impresion = { porGramo: p.porGramo, densidad: p.densidad };
  } catch (e) { console.warn('Precio por gramo no disponible; se usa config/tarifas.js:', e.message); }
}

if (MODO_INTERNO) document.body.classList.add('interno');
const listo = (async () => {
  await cargarPreciosServidor();
  listaVenta();
  { const e = ls.leer(CLAVE_LS, {}).entrega; if (TEXTO_ENTREGA[e]) $('entrega').value = e; }
  $('entrega').addEventListener('change', () => { guardar(); pintarLineas(); });
  const opcionesEntrega = () => { const f = TAR.precios; [['envio2m', f.portes2m], ['envio1m', f.portes1m], ['taller', 0]].forEach(([v, x]) => { $('entrega').querySelector(`option[value="${v}"]`).textContent = `${TEXTO_ENTREGA[v]} – ${eur(x)}`; }); };
  opcionesEntrega();
  $('avisoTarifa').hidden = !TAR.ejemplo;
  $('origenPrecios').textContent = TAR.origenPrecios || '';
  volcarFormulario();
  actualizar({ reencuadrar: true });
  pintarLineas();
})();
window.PRESUPUESTADOR = { estado: () => ultimo, lineas: () => lineas, actualizar, termica, cache, listo, tarifa: TAR, perfiles: () => perfiles };
