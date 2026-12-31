// Estancia: se diseña en planta o en 3D y se renderiza con trazado de rayos cuando se pide.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { construir, borrarPieza, sanear, mm, ROLES } from './modelo.js';
import { esc as txt, num } from './vistas.js';
import { num as leeNum } from './ajustes.js';
import { Seleccion } from './seleccion.js';
import { Plano, svgPlano, carrilesDe, escalaPara, margenes } from './plano.js';
import { CLAVE, CLAVE_AJ, CLAVE_AMB, codificar, descodificar, guardado, ajustesCon, disenoInicial } from './estado.js';
import { leerPresupuesto, guardarPresupuesto, nuevaLinea, MAX_LINEAS, nombreDe } from './presupuesto.js';
import { Limpieza } from './limpieza.js'; import { afinar } from './muestreo.js';
import { Estancia3D } from './escena.js';
import { LUCES, SUELOS, PAREDES, TONOS, PLANTILLAS, MUROS, TIPOS, LIM, op, preparar, resDe, sanearEstancia, sanearObjeto, armarioNuevo, disenoNuevo, migrar, plantilla, nuevoId, huella, aPlanta, alturas, cotasDe, ponerCota, arrastrar, pegar, sitio, medirSala, nombres, revisar, GIRO, conjuntoDe, conjuntos, grupoDe } from './estancia.js';

const $ = s => document.querySelector(s), el = $('#visor');
function aviso(t) { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => { m.hidden = true; }, 6000); }
const { aj, catalogo } = ajustesCon(guardado(CLAVE_AJ)); preparar(catalogo, aj);

// --- Entrada: enlace de estancia (#z=…), un armario (#c=…), todo el presupuesto (?presupuesto) o lo último guardado ---
const LINEA = new URLSearchParams(location.search).get('linea'); let nuevos = 0, sinSitio = 0;
async function comprimir(o) { const s = new Blob([JSON.stringify(o)]).stream().pipeThrough(new CompressionStream('deflate-raw')), b = new Uint8Array(await new Response(s).arrayBuffer()); let t = ''; for (const x of b) t += String.fromCharCode(x); return btoa(t).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
async function descomprimir(t) { const b = Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)), rd = new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), ps = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; if ((n += value.length) > 2e6) throw new Error('demasiado grande'); ps.push(value); } return JSON.parse(await new Blob(ps).text()); }
/** Añade un objeto donde quepa; si no hay hueco, en el centro, y los avisos dirán con qué choca. */
function meter(A, o) { const n = { ...o, id: nuevoId(A.objs.map(q => q.id)) }, s = sitio(n, A); if (!s) sinSitio++; A.objs.push(s || (n.p ? { ...n, s: (n.p === 'fondo' || n.p === 'frente' ? A.ancho : A.fondo) / 2 } : { ...n, x: A.ancho / 2, z: A.fondo / 2 })); return n.id; }
async function entrada() {
  const P = leerPresupuesto(catalogo), g = guardado(CLAVE_AMB), z = location.hash.match(/^#z=([\w-]+)$/), vieja = location.hash.match(/^#c=[\w-]+&a=([\w-]+)$/);
  if (z) try { const A = sanearEstancia(await descomprimir(z[1])); for (const o of A.objs) { delete o.lin; delete o.act; if (o.rem) delete o.rem.lin; } return A; } catch { aviso('El enlace no contiene una estancia válida.'); }      // los armarios de otro no se enlazan con tu presupuesto
  const conE = /^#c=/.test(location.hash), E = () => disenoInicial(catalogo, () => aviso('El enlace no contiene un diseño válido.')); let A;
  if (vieja) try { return migrar(descodificar(vieja[1]), [{ ...armarioNuevo(E(), { act: true }), id: 'o1' }]); } catch { /* enlace dañado: lo guardado */ }
  if (!Array.isArray(g?.objs)) return migrar(g, [{ ...armarioNuevo(E(), LINEA && P.lineas.some(l => l.id === LINEA) ? { lin: LINEA } : { act: true }), id: 'o1' }]);
  A = sanearEstancia(g); for (const o of A.objs) if (o.lin) { const l = P.lineas.find(q => q.id === o.lin); if (l) o.e = l.e; else delete o.lin; } for (const o of A.objs) if (o.rem?.lin && !P.lineas.some(l => l.id === o.rem.lin)) delete o.rem.lin;
  if (conE) { const e = E(), mio = o => (LINEA ? o.lin === LINEA : o.act); if (A.objs.some(mio)) { for (const o of A.objs) if (mio(o)) o.e = e; } else { nuevos++; meter(A, armarioNuevo(e, LINEA && P.lineas.some(l => l.id === LINEA) ? { lin: LINEA } : { act: true })); } }
  if (new URLSearchParams(location.search).has('presupuesto')) for (const l of P.lineas) if (Array.isArray(l.e.columnas)) for (let n = A.objs.filter(o => o.lin === l.id).length; n < l.uds && A.objs.filter(o => o.t === 'armario').length < LIM.armarios; n++) { nuevos++; meter(A, armarioNuevo(l.e, { lin: l.id })); }
  return sanearEstancia(A);
}
let A = await entrada(), sel = null, N = {}, avisos = [], pasado = [], futuro = [], plano;
if (location.hash || location.search) history.replaceState(null, '', location.pathname);      // ya está en la estancia: al recargar no se vuelve a añadir

// Una corredera que no se mueve con el mando general, o un cajón tapado por ella, están cerrados aunque lo demás esté abierto
const estaAbierto = (o, h) => { const R = resDe(o), p = R.piezas.find(x => x.id === h); return (o.ab?.[h] ?? ((p?.corre && !p.corre.todas) || R.tapados?.includes(h) ? 0 : A.abrir)) > 0; };
const movil = matchMedia('(pointer:coarse)').matches;
let r, cam, ctl, esc = null, E3, PT = null, trazador = null, limpia = null, hecho = false, sucio = true, modo = false, cargada = null, marca = null, turno = 0, lento = 0, ver = 0, enPlano = false, pasos = 1, tanda = null, inicio = 0, util = false;

function arrancar() {
  r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, movil ? 1 : 1.5)); r.toneMapping = THREE.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.autoUpdate = false;   // girar la cámara no cambia las sombras
   RectAreaLightUniformsLib.init(); el.appendChild(r.domElement);
  cam = new THREE.PerspectiveCamera(42, 1, .05, 60); ctl = new OrbitControls(cam, r.domElement); Object.assign(ctl, { minPolarAngle: .12, maxPolarAngle: 1.62, minDistance: .5 }); E3 = new Estancia3D(catalogo);
  ctl.addEventListener('change', () => { limitar(); reinicia(); }); marca = new Seleccion(el, r.domElement, cam, ctl, { escena: () => (modo || enPlano ? null : esc), elegido: () => sel?.id, elegir, agarrar: (id, p) => agarrar(id, { x: p.x * 1000, z: p.z * 1000 }), llevar: llevar3D, soltar });
  r.debug.onShaderError = () => sinTrazado('Este equipo no puede calcular la imagen realista: se muestra la vista rápida.');
  r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); sinTrazado('La tarjeta gráfica se ha quedado sin memoria. Recarga la página y elige calidad Rápida.'); });
  new ResizeObserver(medir).observe(el); medir(); requestAnimationFrame(bucle);
}
function sinTrazado(t) { PT = false; trazador = null; cargada = null; mover(); $('#estado').textContent = t; $('#render').hidden = true; }
/** Puntos de la imagen, en millones, según la calidad. Se traza la cuarta parte: el resto lo pone la guía (limpieza.js). */
const PUNTOS = movil ? { 150: 1, 400: 1.6, 1200: 3 } : { 150: 2.2, 400: 4, 1200: 8 };
/** Para mover basta la resolución de la pantalla; la imagen realista tiene la suya, que es también la que se descarga. */
function lienzo(w = el.clientWidth, h = el.clientHeight) {
  r.setPixelRatio(Math.min(devicePixelRatio, movil ? 1 : 1.5)); r.setSize(w, h); if (!modo) return;
  const f = Math.min(Math.sqrt((PUNTOS[A.calidad] || 4) * 1e6 / (w * h)), Math.min(4096, r.capabilities.maxTextureSize) / Math.max(w, h)); r.setDrawingBufferSize(2 * Math.round(w * f / 2), 2 * Math.round(h * f / 2), 1);
}
function medir() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; lienzo(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); reinicia(); }
function limitar() {                                           // se puede salir de la estancia: la pared que estorba se quita. No se baja del suelo
  if (!esc) return; const S = A.ancho / 1000, F = A.fondo / 1000, T = A.techo / 1000, p = cam.position, o = ctl.target, c = THREE.MathUtils.clamp; p.y = Math.max(p.y, .15); o.set(c(o.x, 0, S), c(o.y, 0, T), c(o.z, 0, F)); cam.lookAt(o);
}
/** De frente al armario elegido; si no hay ninguno elegido, al que se está diseñando. */
function encuadrar() {
  const o = A.objs.find(q => q.id === sel?.id && q.t === 'armario') || A.objs.find(q => q.act) || A.objs.find(q => q.t === 'armario'); if (!o) return general(); const m = Math.tan(cam.fov * Math.PI / 360), W = o.w / 1000, Hh = o.h / 1000, D = o.d / 1000, T = A.techo / 1000, enX = o.giro % 180 === 0, S = (enX ? A.ancho : A.fondo) / 1000, H = huella(o, A), c = THREE.MathUtils.clamp;
  const ancho = Math.min(Math.max(S, W), W + (cam.aspect > 1.1 ? 1.5 : .4)), alto = Math.min(T, Hh + .5), d = Math.max(alto / (2 * m), ancho / (2 * m * cam.aspect)) + D, [a, b] = [aPlanta(H, 0, 0), aPlanta(H, 100, 0)], u = enX ? a[0] / 1000 : a[1] / 1000, s = Math.sign(enX ? b[0] - a[0] : b[1] - a[1]) || 1, lado = u < S / 2 - .05 ? 1 : -1, v = (o.giro % 90 ? 0 : c(u + lado * (ancho - W) * .2, .6, Math.max(.6, S - .6)) - u) * s, w = o.giro % 90 ? d * .16 : (c(u + v * s + lado * d * .16, .3, Math.max(.3, S - .3)) - u) * s;
  const [tx, tz] = aPlanta(H, v * 1000, D * 100), [px, pz] = aPlanta(H, w * 1000, (D * .1 + d) * 1000); ctl.target.set(tx / 1000, Hh * .47, tz / 1000); lejos(); cam.position.set(px / 1000, Math.min(1.5, T - .3), pz / 1000); ctl.update();
}
const lejos = () => { ctl.maxDistance = Math.hypot(A.ancho, A.fondo) / 1000 * 1.8 + 3; };
/** Toda la estancia desde arriba, sin techo. */
function general() { const S = A.ancho / 1000, F = A.fondo / 1000, m = Math.tan(cam.fov * Math.PI / 360), d = Math.max(F * .62 / m, S * .62 / (m * cam.aspect)) + 1; lejos(); ctl.target.set(S / 2, .3, F / 2); cam.position.set(S / 2, d * .84, F / 2 + d * .6); ctl.update(); }

/** Lleva los datos a la escena. Lo que no cambia se queda como está. */
async function montar(enc) {
  const t = ++turno; mover(); if (!esc) $('#estado').textContent = 'Preparando la escena…'; if (!await E3.aplica(A)) return; esc = E3.e; if (enc && t === turno) encuadrar(); lejos(); limitar(); r.toneMappingExposure = 2 ** A.expo; ver++; r.shadowMap.needsUpdate = true; mover(); resaltar();
  if (PT === null) { const gl = r.getContext(); if (!r.extensions.has('EXT_color_buffer_float') || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) sinTrazado('Este equipo no puede calcular la imagen realista: solo hay vista rápida.'); }
}
/** Vista rápida: se puede girar, desplazar y seleccionar. */
function mover() {
  const venia = modo; modo = false; if (venia) lienzo(); sucio = true; hecho = false; if (ctl) ctl.enabled = true; $('#barra').hidden = true; $('#render').textContent = 'Renderizar'; el.classList.remove('fija'); for (const b of ['#m_gira', '#m_mueve', '#encuadra', '#general', '#planta']) $(b).disabled = false;
  if (PT !== false && esc) $('#estado').textContent = enPlano ? 'Plano' : 'Vista rápida';
}
/** Imagen realista: la cámara queda quieta hasta que se pulse «Volver a mover». */
async function renderizar() {
  if (modo) { mover(); pintaElegido(); return; } if (!esc || PT === false) return; if (enPlano) planta(false); const t = turno;
  modo = true; hecho = false; ctl.enabled = false; el.classList.add('fija'); $('#ficha').hidden = true; $('#cotas').hidden = true; $('#render').textContent = 'Volver a mover'; for (const b of ['#m_gira', '#m_mueve', '#encuadra', '#general', '#planta']) $(b).disabled = true; delete el.dataset.pasadas; $('#estado').textContent = 'Preparando la imagen realista…'; E3.mira(cam) && ver++; lienzo(); rapida(esc, cam);
  await new Promise(f => requestAnimationFrame(() => setTimeout(f)));                          // que se vea el aviso antes de preparar la escena
  try { if (!PT) PT = await import('pathtracer'); if (!modo || t !== turno) return; if (!trazador) crear(); E3.relleno(cam); if (cargada !== ver) { trazador.setScene(esc, cam); cargada = ver; } else { trazador.updateLights(); trazador.updateCamera(); } limpia.listo = false; }
  catch (e) { console.warn(e); sinTrazado('No se ha podido cargar el cálculo realista: solo hay vista rápida.'); }
}
function crear() {
  trazador = new PT.WebGLPathTracer(r); limpia = new Limpieza(r); if (!afinar(trazador._pathTracer?.material)) console.info('Trazador sin afinar: otra versión'); const q = trazador; let ult = 0, nUlt = -1;
  Object.assign(q, { bounces: 6, filterGlossyFactor: .5, renderDelay: 0, minSamples: 2, fadeDuration: 0, dynamicLowRes: false, renderScale: .5 }); q.tiles.set(movil ? 3 : 2, movil ? 3 : 2); q.textureSize.set(movil ? 1024 : 2048, movil ? 1024 : 2048);
  q.rasterizeSceneCallback = rapida;
  q.renderToCanvasCallback = destino => {                       // el filtro se repite cuando hay pasadas nuevas: al principio, a cada poco; luego, cuando la mejora ya se nota
    const n = Math.floor(q.samples), t = performance.now(); limpia.tamano(destino.width, destino.height); if (!limpia.listo) { limpia.guia(esc, cam); nUlt = -1; }
    if (n < nUlt || nUlt < 0 || n > nUlt && (n >= A.calidad || (n < 8 ? t - ult > 300 : n >= nUlt * 1.25 && t - ult > 1000))) { limpia.filtra(destino.texture, n); limpia.pinta(n >= A.calidad ? 16 : n < 8 ? 1 : 4); nUlt = n; ult = t; }
  };
}
/** La vista rápida no calcula rebotes: usa el cielo como relleno. El trazador, en cambio, ilumina con el panel del lado abierto. */
const rapida = (e, c) => { const { cielo, frontal } = E3; e.environment = cielo; frontal.visible = false; r.render(e, c); e.environment = null; frontal.visible = true; };
const reinicia = () => { sucio = true; if (!modo || cargada !== ver) return; trazador.updateCamera(); limpia.listo = false; hecho = false; };
function bucle() {
  requestAnimationFrame(bucle); if (!esc || document.hidden) return;
  if (!modo) { if (sucio && !enPlano) { if (E3.mira(cam)) { ver++; r.shadowMap.needsUpdate = true; } rapida(esc, cam); marca.pinta(r); situar(); sucio = false; } return; }
  if (hecho || !trazador || cargada !== ver) return;
  // Una tanda de porciones por vez. Se mira cuánto tarda la tarjeta en acabarla y se ajusta: así va a su ritmo y no al del monitor.
  const gl = r.getContext(), ahora = performance.now();
  if (tanda) {
    const ms = ahora - inicio; if (gl.getSyncParameter(tanda, gl.SYNC_STATUS) !== gl.SIGNALED && !gl.isContextLost() && ms < 10000) return; gl.deleteSync(tanda); tanda = null;
    if (util && ms < 22) pasos = Math.min(256, Math.ceil(pasos * 1.4));
    else if (ms > 45) { if (pasos === 1 && ms > 180 && trazador.samples > 0) { if (++lento > 3 && trazador.tiles.x < 6) { trazador.tiles.addScalar(1); lento = 0; } } else lento = 0; pasos = Math.max(1, Math.floor(pasos * Math.max(.2, 32 / ms))); }
  }
  try {
    const antes = trazador.samples, porcion = 1 / (trazador.tiles.x * trazador.tiles.y); let i = 1; trazador.renderToCanvas = false; for (; i < pasos && trazador.samples > 0 && A.calidad - trazador.samples > porcion + 1e-6; i++) trazador.renderSample();   // solo la última porción se filtra y se pinta
    trazador.renderToCanvas = true; trazador.renderSample(); util = i >= pasos && trazador.samples > antes;   // esperando o compilando no dice nada de la velocidad
    tanda = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); inicio = ahora;
  } catch (e) { trazador.renderToCanvas = true; console.warn(e); return sinTrazado('El cálculo realista ha fallado: se muestra la vista rápida.'); }
  const n = Math.floor(trazador.samples), b = $('#barra'); b.hidden = false; b.max = A.calidad; b.value = Math.min(n, A.calidad); $('#estado').textContent = trazador.isCompiling ? 'Preparando la tarjeta gráfica (solo la primera vez)…' : n >= A.calidad ? 'Imagen terminada' : `Calculando la luz: ${n} de ${A.calidad} pasadas`;
  el.dataset.pasadas = n; if (n >= A.calidad) hecho = true;
}

// --- Cambios: todos pasan por aquí, y todos se pueden deshacer ---
const guardar = () => { try { localStorage.setItem(CLAVE_AMB, JSON.stringify(A)); } catch { /* modo privado */ } };
/** Si cambia el diseño de un armario, cambia también donde vive: el presupuesto o el configurador. */
function sincronizar(antes) {
  const P = leerPresupuesto(catalogo); let toca = false; for (const o of A.objs) { const v = antes.objs.find(q => q.id === o.id); if (!v?.e || JSON.stringify(v.e) === JSON.stringify(o.e)) continue; const l = o.lin && P.lineas.find(q => q.id === o.lin); if (l) { l.e = structuredClone(o.e); toca = true; } if (o.act) try { localStorage.setItem(CLAVE, JSON.stringify(o.e)); } catch { /* modo privado */ } }
  for (const c of conjuntos(A)) { const l = c.o.rem.lin && P.lineas.find(q => q.id === c.o.rem.lin); if (l && c.e && JSON.stringify(l.e) !== JSON.stringify(c.e)) { if (l.nombre === nombreDe(l.e, catalogo)) l.nombre = nombreDe(c.e, catalogo); l.e = structuredClone(c.e); toca = true; } }      // los remates siguen a la estancia
  if (toca && !guardarPresupuesto(P)) aviso('Este navegador no deja guardar el cambio en el presupuesto.');
}
function poner(n, { enc = false, desde = A } = {}) { n = sanearEstancia(n); const a = JSON.stringify(desde); if (JSON.stringify(n) === a) { A = n; pintar(); return montar(false); } pasado.push(a); if (pasado.length > 60) pasado.shift(); futuro = []; A = n; sincronizar(desde); guardar(); pintar(); return montar(enc); }
function volver(de, a) { if (!de.length) return; const antes = A; a.push(JSON.stringify(A)); A = sanearEstancia(JSON.parse(de.pop())); sincronizar(antes); guardar(); pintar(); montar(false); }
const cambia = (o, x) => poner({ ...A, ...o }, x), obj = () => A.objs.find(o => o.id === sel?.id), cambiaObj = (id, x) => poner({ ...A, objs: A.objs.map(o => (o.id === id ? { ...o, ...x } : o)) });
$('#deshacer').onclick = () => volver(pasado, futuro); $('#rehacer').onclick = () => volver(futuro, pasado);

// --- Panel ---
const lista = (o, v) => o.map(([k, n]) => `<option value="${txt(k)}"${k === v ? ' selected' : ''}>${txt(n)}</option>`).join(''), opciones = (id, t, v) => { $(id).innerHTML = lista(Object.entries(t), v); };
const botonesColor = t => Object.entries(t).map(([c, n]) => `<button type="button" data-c="${c}" style="background:${c}" title="${n}" aria-label="${n}"></button>`).join(''), pulsado = (q, v) => { for (const b of document.querySelectorAll(q)) b.setAttribute('aria-pressed', b.dataset.c === v); };
const grupo = f => Object.entries(TIPOS).filter(([, t]) => f(t[5])).map(([k, t]) => `<button type="button" data-pon="${k}">${t[0]}</button>`).join('');
$('#a_sala').innerHTML = `<option value="">Elegir…</option>${lista(Object.entries(PLANTILLAS))}`; $('#a_pared').innerHTML = botonesColor(PAREDES); $('#obra').innerHTML = grupo(p => p.obra); $('#mobiliario').innerHTML = grupo(p => !p.obra); opciones('#a_luz', LUCES); opciones('#a_suelo', SUELOS);
function pintar() {
  if (sel && !/^(pared|suelo)$/.test(sel.id) && !obj()) sel = null; const P = leerPresupuesto(catalogo); N = nombres(A); for (const o of A.objs) if (o.lin) { const i = P.lineas.findIndex(l => l.id === o.lin); if (i >= 0) N[o.id] += ` (línea ${i + 1})`; } avisos = revisar(A);
  $('#a_luz').value = A.luz; $('#a_suelo').value = A.suelo; pulsado('#a_pared button', A.pared); for (const k of ['ancho', 'fondo', 'techo']) if (document.activeElement !== $('#a_' + k)) $('#a_' + k).value = A[k]; $('#a_ropa').checked = A.ropa; $('#a_abrir').value = A.abrir; $('#a_expo').value = A.expo; $('#a_calidad').value = A.calidad;
  const arm = A.objs.filter(o => o.t === 'armario'), v = $('#a_origen').value, g = guardado(CLAVE); $('#a_origen').innerHTML = `${!A.objs.some(o => o.act) && g ? '<option value="act">El del configurador</option>' : ''}${P.lineas.map((l, i) => (Array.isArray(l.e.columnas) ? `<option value="l:${l.id}">Línea ${i + 1}: ${txt(l.nombre)}</option>` : '')).join('')}<option value="nuevo">Armario de ejemplo</option>`; if ([...$('#a_origen').options].some(o => o.value === v)) $('#a_origen').value = v; $('#a_mas').disabled = arm.length >= LIM.armarios;
  $('#objetos').innerHTML = [...A.objs].sort((a, b) => (b.t === 'armario') - (a.t === 'armario')).map(o => `<li><button type="button" data-o="${o.id}" aria-pressed="${o.id === sel?.id}">${txt(N[o.id])}</button></li>`).join(''); $('#deshacer').disabled = !pasado.length; $('#rehacer').disabled = !futuro.length;
  $('#avisos').innerHTML = avisos.map(a => `<button type="button" class="av ${a.malo ? 'error' : 'aviso'}" data-o="${a.ids[0]}">${txt(a.t)}</button>`).join('');
  const act = A.objs.find(o => o.act); $('#volver').href = LINEA && P.lineas.some(l => l.id === LINEA) ? `./?linea=${LINEA}` : act ? `./#c=${codificar(act.e)}` : './'; $('#medidas').textContent = `Estancia de ${num(A.ancho)} × ${num(A.fondo)} mm, techo a ${num(A.techo)} mm · ${arm.length === 1 ? `Armario de ${num(arm[0].w)} × ${num(arm[0].h)} × ${num(arm[0].d)} mm` : `${arm.length} armarios`}`; pintaElegido();
}
document.body.addEventListener('click', e => { const id = e.target.closest('[data-o]')?.dataset.o; if (id) { elegir(id); document.querySelector(`#objetos [data-o="${id}"]`)?.focus(); } });
$('#a_sala').onchange = e => { const k = e.target.value; e.target.value = ''; if (!k) return; const arm = A.objs.filter(o => o.t === 'armario'); sel = null; const { luz, suelo, pared, ropa, abrir, expo, calidad, techo } = A; poner(plantilla(k, arm, { luz, suelo, pared, ropa, abrir, expo, calidad, techo }), { enc: true }); aviso('Estancia nueva con tus armarios en fila. Si no era lo que querías, pulsa «Deshacer».'); };
for (const k of ['luz', 'suelo']) $('#a_' + k).onchange = e => cambia({ [k]: e.target.value }); for (const k of ['ancho', 'fondo', 'techo']) $('#a_' + k).onchange = e => { const v = leeNum(e.target.value); e.target.blur(); poner(Number.isFinite(v) ? medirSala(A, k, v) : A); };
/** Otro color de pared solo cambia un material: no hace falta rehacer nada. */
$('#a_pared').onclick = e => { const c = e.target.dataset.c; if (c) cambia({ pared: c }); };
$('#a_ropa').onchange = e => cambia({ ropa: e.target.checked }); $('#a_abrir').oninput = e => { const objs = A.objs.map(({ ab, ...o }) => o); A = { ...A, abrir: +e.target.value, objs }; guardar(); montar(false); };
$('#a_expo').oninput = e => { A.expo = +e.target.value; guardar(); r.toneMappingExposure = 2 ** A.expo; sucio = true; if (modo && hecho) { trazador.pausePathTracing = true; trazador.renderSample(); trazador.pausePathTracing = false; } };
$('#a_calidad').onchange = e => { A.calidad = +e.target.value; guardar(); if (modo) { lienzo(); rapida(esc, cam); reinicia(); } };
$('#encuadra').onclick = () => { if (enPlano) planta(false); encuadrar(); }; $('#general').onclick = () => { if (enPlano) planta(false); general(); };

// --- Añadir ---
function anadir(o) { if (A.objs.length >= LIM.objs) return aviso(`La estancia admite ${LIM.objs} elementos.`); const n = structuredClone(A); sinSitio = 0; const id = meter(n, o); sel = { id }; poner(n); if (sinSitio) aviso('No hay un hueco libre donde quepa: está en el centro. Muévelo o haz sitio.'); if (innerWidth <= 1100) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
document.querySelector('.side').addEventListener('click', e => { const t = e.target.dataset.pon; if (t) { const p = TIPOS[t][5].muro ? { p: { puerta: 'der', paso: 'der', radiador: 'izq' }[t] || (t === 'ventana' ? 'izq' : 'fondo') } : {}; anadir({ ...sanearObjeto({ t, ...p, ...(t === 'viga' ? { w: A.ancho } : {}) }, A) }); } });
$('#a_mas').onclick = () => { const v = $('#a_origen').value, l = v.startsWith('l:') && leerPresupuesto(catalogo).lineas.find(q => q.id === v.slice(2)); anadir(l ? armarioNuevo(l.e, { lin: l.id }) : v === 'act' ? armarioNuevo(sanear(guardado(CLAVE), catalogo), { act: true }) : armarioNuevo(disenoNuevo())); };

// --- Enlace e imagen ---
$('#enlace').onclick = async () => { let u; try { u = `${location.origin}${location.pathname}#z=${await comprimir({ ...A, objs: A.objs.map(({ lin, act, ...o }) => (o.rem ? { ...o, rem: { ...o.rem, lin: undefined } } : o)) })}`; } catch { return aviso('Este navegador no puede crear el enlace. Actualízalo y prueba otra vez.'); } try { await navigator.clipboard.writeText(u); aviso('Enlace copiado: abre esta misma estancia con sus armarios.'); } catch { prompt('Copia este enlace:', u); } };
const bajaImagen = (c, n) => new Promise(ok => c.toBlob(b => { if (!b) return aviso('No se ha podido crear la imagen.'); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); ok(); }, 'image/jpeg', .94));
$('#descarga').onclick = async () => {
  if (!esc) return; const n = `estancia-${A.ancho}x${A.fondo}`;
  if (enPlano) { const lado = 1240, car = carrilesDe(A), u = escalaPara(A, lado, lado, car), { m } = margenes(u, car), k = 2 / u, w = Math.round((A.ancho + 2 * m) * k), h = Math.round((A.fondo + 2 * m) * k), im = new Image(); im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgPlano(A, N, { u, medidas: true, carriles: car }).replace('<svg ', `<svg width="${w}" height="${h}" `))}`; await im.decode(); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(im, 0, 0); return bajaImagen(c, `${n}-plano.jpg`); }
  if (!modo) { rapida(esc, cam); sucio = true; } bajaImagen(r.domElement, `${n}.jpg`); if (!modo && PT !== false) aviso('Descargada la vista rápida. Para la imagen realista, pulsa antes «Renderizar».'); else if (modo && !hecho) aviso('Descargada tal como está ahora. Si esperas a que termine tendrá menos grano.');
};

// --- Mover la vista, seleccionar y arrastrar ---
$('#render').onclick = renderizar;
function gesto(girar) { ctl.mouseButtons.LEFT = girar ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN; ctl.mouseButtons.RIGHT = girar ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE; ctl.touches.ONE = girar ? THREE.TOUCH.ROTATE : THREE.TOUCH.PAN; $('#m_gira').setAttribute('aria-pressed', girar); $('#m_mueve').setAttribute('aria-pressed', !girar); }
$('#m_gira').onclick = () => gesto(true); $('#m_mueve').onclick = () => gesto(false);
function planta(si) { enPlano = si; $('#plano').hidden = !si; el.classList.toggle('en-plano', si); el.parentElement.classList.toggle('con-plano', si); $('#planta').setAttribute('aria-pressed', si); $('#planta').textContent = si ? 'Ver en 3D' : 'Ver plano'; $('.gestos').hidden = si; mover(); resaltar(); }
$('#planta').onclick = () => planta(!enPlano);
let cogido = null;
function agarrar(id, p) { const o = A.objs.find(q => q.id === id); if (!o) return; const H = huella(o, A, 0); cogido = { id, antes: A, dx: o.p ? 0 : H.x - p.x, dz: o.p ? 0 : H.z - p.z }; if (o.p) { cogido.ds = o.s - (o.p === 'fondo' || o.p === 'frente' ? p.x : p.z); cogido.p = o.p; } }
function llevar(p, libre) {
  if (!cogido || !p) return; const o = cogido.antes.objs.find(q => q.id === cogido.id); let x = p.x + cogido.dx, z = p.z + cogido.dz; if (o.p) { if (cogido.p === 'fondo' || cogido.p === 'frente') x += cogido.ds; else z += cogido.ds; }
  const actual = A.objs.find(q => q.id === o.id), n = arrastrar({ ...o, ...(o.p ? { p: actual.p } : { giro: actual.giro }) }, A, x, z, libre ? 0 : 80); if (o.p && n.p !== cogido.p) { cogido.p = n.p; cogido.ds = 0; } A = { ...A, objs: A.objs.map(q => (q.id === n.id ? n : q)) }; if (!enPlano) { E3.pon(A); ver++; r.shadowMap.needsUpdate = true; } resaltar();
}
/** En 3D: lo del suelo va por su plano; lo de la pared, por la pared a la que se apunta. */
function llevar3D(p, rayo) {
  const o = obj(); if (!o) return; if (!o.p) return llevar(p && { x: p.x * 1000, z: p.z * 1000 });
  const S = A.ancho / 1000, F = A.fondo / 1000, { origin: a, direction: d } = rayo, c = { izq: d.x < 0 && -a.x / d.x, der: d.x > 0 && (S - a.x) / d.x, fondo: d.z < 0 && -a.z / d.z, frente: d.z > 0 && (F - a.z) / d.z }, t = Math.min(...Object.values(c).filter(v => v !== false && v > 0).filter(v => { const x = a.x + d.x * v, z = a.z + d.z * v; return x > -.01 && x < S + .01 && z > -.01 && z < F + .01; })); if (Number.isFinite(t)) llevar({ x: (a.x + d.x * t) * 1000, z: (a.z + d.z * t) * 1000 });
}
function soltar() { if (!cogido) return; const { antes } = cogido, n = A; cogido = null; A = antes; poner(n, { desde: antes }); }

function elegir(id, pz = null) { if (cogido) return; sel = id ? { id, pz } : null; for (const b of document.querySelectorAll('#objetos [data-o]')) b.setAttribute('aria-pressed', b.dataset.o === id); pintaElegido(); }
// Distancias alrededor del objeto elegido: se pulsan y se escriben, en 3D y en el plano
let cotas = [];
function resaltar() {
  const o = obj(), caja = $('#cotas'); if (enPlano) plano.pinta(); cotas = o && !modo ? cotasDe(o, A).filter(c => c.v >= 1).map(c => ({ ...c, y: o.p ? alturas(o, A).reduce((a, b) => a + b) / 2 : op(o).alta ? A.techo - o.h : 20 })) : []; if (enPlano && !modo) { const c = plano.total; cotas.push({ k: 'ancho', v: A.ancho, p: [[0, -c], [A.ancho, -c]], sala: 1 }, { k: 'fondo', v: A.fondo, p: [[-c, 0], [-c, A.fondo]], sala: 1 }); }
  if (esc) { marca.marcar(modo ? null : esc, sel?.id, sel?.pz); marca.lineas(cotas.filter(c => !c.sala).flatMap(c => c.p.map(([x, z]) => new THREE.Vector3(x / 1000, c.y / 1000, z / 1000)))); } if (enPlano) plano.pinta();
  caja.hidden = modo; if (!caja.querySelector('input')) caja.innerHTML = cotas.map((c, i) => `<button type="button" class="cota3${c.sala ? ' n2' : ''}" data-i="${i}" aria-label="${{ ancho: 'Ancho de la estancia', fondo: 'Fondo de la estancia', x0: 'Distancia por la izquierda', x1: 'Distancia por la derecha', z0: 'Distancia hacia el fondo', z1: 'Distancia hacia delante' }[c.k] || 'Distancia sobre la pared'}: ${num(c.v)} mm">${num(c.v)}</button>`).join(''); sucio = true; if (enPlano) situar();
}
const punto = new THREE.Vector3();
function situar() { for (const b of $('#cotas').children) { const c = cotas[b.dataset.i]; if (!c) continue; const x = (c.p[0][0] + c.p[1][0]) / 2, z = (c.p[0][1] + c.p[1][1]) / 2; let px, py, ve = true; if (enPlano) [px, py] = plano.aPx(x, z); else { punto.set(x / 1000, c.y / 1000, z / 1000).project(cam); px = (punto.x + 1) / 2 * el.clientWidth; py = (1 - punto.y) / 2 * el.clientHeight; ve = Math.abs(punto.z) < 1 && Math.abs(punto.x) < 1 && Math.abs(punto.y) < 1; } b.style.visibility = ve ? '' : 'hidden'; b.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%)`; } }
$('#cotas').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const c = cotas[b.dataset.i], id = sel?.id, i = document.createElement('input'); Object.assign(i, { className: 'cota3', value: num(c.v), inputMode: 'decimal' }); i.dataset.i = b.dataset.i; i.setAttribute('aria-label', b.getAttribute('aria-label')); b.replaceWith(i); situar(); i.select(); let ya = false;
  const fin = si => { if (ya) return; ya = true; const v = leeNum(i.value); i.remove(); if (!si || !Number.isFinite(v) || v < 0 || v === c.v) return resaltar(); if (c.sala) return poner(medirSala(A, c.k, v)); const o = A.objs.find(q => q.id === id); if (o) cambiaObj(id, ponerCota(o, A, c.k, v)); };
  i.onblur = () => fin(true); i.onkeydown = k => { if (k.key === 'Enter') fin(true); if (k.key === 'Escape') { k.stopPropagation(); fin(false); } };
};

// --- Ficha de lo elegido ---
const cab = t => `<div class="fcab"><h2>${txt(t)}</h2><button type="button" data-a="cierra" aria-label="Quitar la selección">×</button></div>`, campo = (k, t, v) => `<div class="row"><label for="f_${k}">${t}</label><input id="f_${k}" data-k="${k}" inputmode="decimal" value="${num(v)}"></div>`, colores = (t, v) => `<div class="colores">${Object.entries(t).map(([c, n]) => `<button type="button" data-c="${c}" style="background:${c}" title="${n}" aria-label="${n}" aria-pressed="${c === v}"></button>`).join('')}</div>`;
/** El remate es del grupo: se guarda en uno de sus armarios, elijas el que elijas. */
const duenoRem = o => { const ids = grupoDe(o, A).map(q => q.o.id); return A.objs.find(q => ids.includes(q.id) && q.rem) || o; };
function fichaRemates(o) {
  const d = duenoRem(o), rem = d.rem || {}, c = conjuntoDe(d, A, rem), n = c.ids.length, h = c.hueco, P = leerPresupuesto(catalogo), i = P.lineas.findIndex(l => l.id === rem.lin); if (!h) return `<fieldset class="rem"><legend>Remates</legend><p class="muted">${txt(c.avisos[0])}</p></fieldset>`;
  const s = h.sup[0] === h.sup[1] ? num(h.sup[0]) : `de ${num(h.sup[0])} a ${num(h.sup[1])}`, op1 = (k, t, v) => `<label><input type="checkbox" data-rem="${k}"${rem[k] ? ' checked' : ''}> ${t} <span class="muted">${v}</span></label>`, fam = [...new Set(catalogo.map(q => q.familia))];
  return `<fieldset class="rem"><legend>Remates ${n > 1 ? `de los ${n} armarios juntos` : 'del armario'}</legend>${op1('izq', 'Izquierda', `${num(h.izq)} mm hasta ${txt(h.hasta.izq)}`)}${op1('der', 'Derecha', `${num(h.der)} mm hasta ${txt(h.hasta.der)}`)}${op1('sup', 'Arriba', `${s} mm libres`)}
    ${c.e ? `<div class="row"><label for="f_remd">Acabado del remate</label><select id="f_remd"><option value="">Como los frentes</option>${fam.map(x => `<optgroup label="${txt(x)}">${lista(catalogo.filter(q => q.familia === x).map(q => [q.id, q.nombre]), rem.d)}</optgroup>`).join('')}</select></div>${i >= 0 ? `<p class="muted">En el presupuesto, línea ${i + 1}. Se actualiza sola si cambias algo aquí.</p>` : '<div class="btns"><button type="button" data-a="remPres">Remates al presupuesto</button></div>'}` : ''}</fieldset>`;
}
const cambiaRem = (o, x) => { const d = duenoRem(o), m = { ...d.rem, ...x }; const lin = d.rem?.lin; cambiaObj(d.id, { rem: m }); if (lin && !A.objs.find(q => q.id === d.id).rem) aviso('Remates quitados de la estancia. Su línea sigue en el presupuesto: quítala allí si ya no va.'); };
function pintaElegido() {
  const f = $('#ficha'), o = obj(); f.hidden = !sel || modo; resaltar(); if (f.hidden) return; const sala = () => `<div class="g3">${['ancho', 'fondo', 'techo'].map(k => campo('s_' + k, { ancho: 'Ancho', fondo: 'Fondo', techo: 'Techo' }[k], A[k])).join('')}</div>`;
  if (sel.id === 'pared') { f.innerHTML = `${cab('Paredes')}${sala()}${colores(PAREDES, A.pared)}`; return; } if (sel.id === 'suelo') { f.innerHTML = `${cab('Suelo')}${sala()}<select id="f_suelo" aria-label="Suelo">${lista(Object.entries(SUELOS), A.suelo)}</select>`; return; }
  const p = op(o), girar = o.p ? `<div class="row"><label for="f_p">Pared</label><select id="f_p" data-k="p">${lista(Object.entries(MUROS), o.p)}</select></div>` : campo('giro', 'Giro (grados)', o.giro), fin = extra => `<div class="btns">${extra}${o.p ? '' : '<button type="button" data-a="gira">Girar 90°</button>'}<button type="button" data-a="copia">Duplicar</button><button type="button" data-a="quita">${o.t === 'armario' ? 'Quitar armario' : 'Quitar'}</button></div>`;
  if (o.t === 'armario') {
    const q = sel.pz && resDe(o).piezas.find(x => x.id === sel.pz), h = q && (q.movil || (q.bisagra || q.corre ? q.id : null)), ab = h && estaAbierto(o, h), fam = [...new Set(catalogo.map(d => d.familia))];
    f.innerHTML = `${cab(N[o.id])}<p class="muted">${num(o.w)} × ${num(o.h)} × ${num(o.d)} mm${q ? ` · ${txt(q.nombre)}` : ''}</p>${q ? `<div class="row"><label for="f_dec">${txt(ROLES[q.rol])}</label><select id="f_dec">${fam.map(x => `<optgroup label="${txt(x)}">${lista(catalogo.filter(d => d.familia === x).map(d => [d.id, d.nombre]), q.dec)}</optgroup>`).join('')}</select></div>` : '<p class="muted">Pulsa una de sus piezas en 3D para cambiar el acabado o abrirla.</p>'}${girar}${fin(`${h ? `<button type="button" data-a="abre">${ab ? 'Cerrar' : 'Abrir'}</button>` : ''}${q ? `<button type="button" data-a="borraPz">${q.movil ? 'Borrar cajón' : 'Borrar pieza'}</button>` : ''}${resDe(o).borradas?.length ? `<button type="button" data-a="recPz">Recuperar borradas (${resDe(o).borradas.length})</button>` : ''}<button type="button" data-a="edita">Editar en el configurador</button>${o.lin ? '' : '<button type="button" data-a="pres">Añadir al presupuesto</button>'}`)}${fichaRemates(o)}`; return;
  }
  const m = [campo('w', o.t === 'tabique' || o.t === 'viga' ? 'Largo' : 'Ancho', o.w)]; if (!p.hueco) m.push(campo('d', p.muro ? 'Grueso' : o.t === 'tabique' ? 'Grueso' : 'Fondo', o.d)); m.push(campo('h', o.t === 'viga' ? 'Descuelgue' : 'Alto', o.h || A.techo)); if (p.muro && o.t !== 'puerta') m.push(campo('y', 'Desde el suelo', o.y));
  f.innerHTML = `${cab(N[o.id])}<div class="g2">${m.join('')}${girar}</div>${o.t === 'puerta' ? `<div class="g2"><div class="row"><label for="f_mano">Bisagras, vista desde dentro</label><select id="f_mano" data-k="mano">${lista([['izq', 'Izquierda'], ['der', 'Derecha']], o.mano)}</select></div><div class="row"><label for="f_fuera">Abre hacia</label><select id="f_fuera" data-k="fuera">${lista([['', 'Dentro'], ['1', 'Fuera']], o.fuera ? '1' : '')}</select></div></div>` : ''}${o.t === 'ventana' ? `<label><input type="checkbox" data-k="cortina"${o.cortina ? ' checked' : ''}> Con cortina</label>` : ''}${p.tono ? colores(TONOS, o.c) : ''}${fin('')}`;
}
const quitar = id => { sel = null; const o = A.objs.find(q => q.id === id), h = o?.rem && grupoDe(o, A).find(q => q.o.id !== id)?.o.id; poner({ ...A, objs: A.objs.filter(q => q.id !== id).map(q => (q.id === h ? { ...q, rem: o.rem } : q)) }); }, girarObj = (o, g) => { const n = { ...o, giro: (g + 360) % 360 }, pared = Object.keys(GIRO).find(k => GIRO[k] === o.giro), d = { fondo: o.z, frente: A.fondo - o.z, izq: o.x, der: A.ancho - o.x }[pared]; const q = arrastrar({ ...n, giro: n.giro }, { ...A, objs: [] }, o.x, o.z, 0); cambiaObj(o.id, op(o).pega && Math.abs(d - o.d / 2) < 5 ? q : n); };
$('#ficha').onclick = e => {
  const { a, c } = e.target.dataset, o = obj(); if (c) { sel.id === 'pared' ? cambia({ pared: c }) : cambiaObj(o.id, { c }); $(`#ficha [data-c="${c}"]`)?.focus(); } if (a === 'cierra') elegir(null); if (!o || !a) return;
  if (a === 'gira') girarObj(o, o.giro + 90); if (a === 'quita') quitar(o.id); if (a === 'copia') { if (o.t === 'armario' && A.objs.filter(q => q.t === 'armario').length >= LIM.armarios) return aviso(`Como mucho ${LIM.armarios} armarios.`); const { act, rem, ...n } = o; anadir(n); }
  if (a === 'abre') { const q = resDe(o).piezas.find(x => x.id === sel.pz), h = q.movil || q.id; cambiaObj(o.id, { ab: { ...o.ab, [h]: estaAbierto(o, h) ? 0 : 100 } }); $('#ficha [data-a=abre]')?.focus(); }
  if (a === 'borraPz') { const q = resDe(o).piezas.find(x => x.id === sel.pz); sel = { id: o.id }; piezasDe(o, borrarPieza(o.e, q.movil || q.id)); }
  if (a === 'recPz') piezasDe(o, resDe(o).borradas.reduce((e, b) => borrarPieza(e, b.id, false), o.e));
  if (a === 'edita') { if (o.lin) location.href = `./?linea=${o.lin}`; else { if (!o.act) { A = { ...A, objs: A.objs.map(({ act, ...q }) => (q.id === o.id ? { ...q, act: true } : q)) }; guardar(); } location.href = `./#c=${codificar(o.e)}`; } }      // el que se estaba diseñando se queda en la estancia tal como está
  if (a === 'remPres') { const d = duenoRem(o), c = conjuntoDe(d, A), P = leerPresupuesto(catalogo); if (!c.e) return; if (P.lineas.length >= MAX_LINEAS) return aviso(`El presupuesto ya tiene ${MAX_LINEAS} líneas, el máximo.`); const l = nuevaLinea(c.e, catalogo); P.lineas.push(l); if (!guardarPresupuesto(P)) return aviso('Este navegador no deja guardar el presupuesto.'); cambiaObj(d.id, { rem: { ...d.rem, lin: l.id } }); return aviso(`Remates añadidos al presupuesto como línea ${P.lineas.length}.`); }
  if (a === 'pres') { const malo = resDe(o).avisos.find(q => q.nivel === 'error'), P = leerPresupuesto(catalogo); if (malo) return aviso(`No se puede añadir: ${malo.t}`); if (P.lineas.length >= MAX_LINEAS) return aviso(`El presupuesto ya tiene ${MAX_LINEAS} líneas, el máximo.`); const l = nuevaLinea(o.e, catalogo); P.lineas.push(l); if (!guardarPresupuesto(P)) return aviso('Este navegador no deja guardar el presupuesto.'); const { act, ...n } = o; poner({ ...A, objs: A.objs.map(q => (q.id === o.id ? { ...n, lin: l.id } : q)) }); aviso(`Añadido al presupuesto como línea ${P.lineas.length}.`); }
};
$('#ficha').onchange = e => {
  const t = e.target, o = obj(), k = t.dataset.k; if (t.dataset.rem) { const q = t.dataset.rem; cambiaRem(o, { [q]: t.checked }); return $(`#ficha [data-rem=${q}]`)?.focus(); } if (t.id === 'f_remd') return cambiaRem(o, { d: t.value || undefined }); if (t.id === 'f_suelo') return cambia({ suelo: t.value }); if (t.id === 'f_dec') return acabado(o, resDe(o).piezas.find(p => p.id === sel.pz).rol, t.value); if (!k) return; const v = leeNum(t.value);
  if (k.startsWith('s_')) return Number.isFinite(v) ? poner(medirSala(A, k.slice(2), v)) : pintaElegido(); if (k === 'cortina') return cambiaObj(o.id, { cortina: t.checked }); if (k === 'mano' || k === 'p') return cambiaObj(o.id, { [k]: t.value }); if (k === 'fuera') return cambiaObj(o.id, { fuera: !!t.value }); if (!Number.isFinite(v)) return pintaElegido(); if (k === 'giro') return girarObj(o, v);
  cambiaObj(o.id, { [k]: k === 'h' && /^(columna|tabique)$/.test(o.t) && v >= A.techo ? 0 : v, antes: [o.w, o.d] });
};
addEventListener('keydown', e => {
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || modo) return; const o = obj(); if ((e.ctrlKey || e.metaKey) && /^[zy]$/i.test(e.key)) { e.preventDefault(); return e.key.toLowerCase() === 'y' || e.shiftKey ? volver(futuro, pasado) : volver(pasado, futuro); } if (e.key === 'Escape' && sel) return elegir(null); if (!o) return;
  if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return quitar(o.id); } const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); const p = e.shiftKey ? 100 : 10; cambiaObj(o.id, o.p ? { s: o.s + p * (o.p === 'fondo' || o.p === 'frente' ? d[0] : d[1]) } : { x: o.x + p * d[0], z: o.z + p * d[1] });
});
/** Borra o recupera piezas de un armario; si es una línea del presupuesto, en todos los de esa línea. */
function piezasDe(o, nuevo) {
  const e = sanear(nuevo, catalogo), antes = new Set(resDe(o).avisos.map(a => a.t)), n = construir(e, catalogo, aj).avisos.filter(a => a.nivel !== 'info' && !antes.has(a.t)), malo = n.find(a => a.nivel === 'error');
  if (malo) { pintaElegido(); return aviso(`No se ha cambiado. ${malo.t}`); }
  poner({ ...A, objs: A.objs.map(q => (q.id === o.id || o.lin && q.lin === o.lin ? { ...q, e } : q)) }); const t = n.map(a => a.t); if (o.lin) t.push('El cambio también está en el presupuesto.'); if (t.length) aviso(t.join(' '));
}
/** Cambia el acabado de todas las piezas de ese tipo, como en el configurador. Los que son la misma línea del presupuesto cambian a la vez. */
function acabado(o, rol, d) {
  const g0 = o.e.mat[rol].g, e = sanear({ ...structuredClone(o.e), mat: { ...structuredClone(o.e.mat), [rol]: { ...o.e.mat[rol], d } } }, catalogo), antes = new Set(resDe(o).avisos.map(a => a.t)), malo = construir(e, catalogo, aj).avisos.find(a => a.nivel === 'error' && !antes.has(a.t));
  if (malo) { pintaElegido(); return aviso(`No se ha cambiado. ${malo.t}`); } const g = v => String(v).replace('.', ','), t = []; if (e.mat[rol].g !== g0) t.push(`Ese acabado no se hace en ${g(g0)} mm: pasa a ${g(e.mat[rol].g)} mm.`); if (o.lin) t.push('El cambio también está en el presupuesto.'); if (t.length) aviso(t.join(' '));
  poner({ ...A, objs: A.objs.map(q => (q.id === o.id || o.lin && q.lin === o.lin ? { ...q, e } : q)) });
}
// Cambios hechos en otra pestaña, o al volver atrás
const alDia = () => { const P = leerPresupuesto(catalogo), g = guardado(CLAVE); let n = 0; const objs = A.objs.map(o => { const e = o.lin ? P.lineas.find(l => l.id === o.lin)?.e : o.act && g ? sanear(g, catalogo) : null; if (!e || JSON.stringify(e) === JSON.stringify(o.e)) return o; n++; return { ...o, e }; }); if (n) { A = sanearEstancia({ ...A, objs }); sincronizar(A); guardar(); montar(false); } let suelta = false; for (const o of A.objs) if (o.rem?.lin && !P.lineas.some(l => l.id === o.rem.lin)) { delete o.rem.lin; suelta = true; } if (suelta) guardar(); pintar(); };
addEventListener('storage', alDia); addEventListener('pageshow', e => { if (e.persisted) alDia(); });

plano = new Plano($('#plano'), { datos: () => ({ A, N, sel: sel?.id, malos: new Set(avisos.filter(a => a.malo).flatMap(a => a.ids)), cotas: cotas.filter(c => !c.sala), quieto: !!cogido }), elegir, agarrar, llevar, soltar, cifras: $('#cotas') }); new ResizeObserver(() => { if (enPlano) resaltar(); }).observe($('#plano'));
if (nuevos) guardar(); if (sinSitio) aviso(`${sinSitio === 1 ? 'Un armario no tiene' : `${sinSitio} armarios no tienen`} hueco libre contra la pared: está${sinSitio === 1 ? '' : 'n'} en el centro.`);
sincronizar(A); try { arrancar(); gesto(true); pintar(); montar(true).catch(e => { console.error(e); $('#estado').textContent = 'No se ha podido preparar la escena. Recarga la página.'; }); } catch (e) { console.error(e); $('#cotas').remove(); el.querySelector('#plano').hidden || el.insertAdjacentHTML('beforeend', '<p class="vacio">Tu navegador no puede mostrar 3D (WebGL desactivado).</p>'); }
