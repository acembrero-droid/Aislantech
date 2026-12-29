// Vista en ambiente: vista rápida mientras se mueve y, al parar, trazado de rayos que se afina pasada a pasada.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { construir, mm } from './modelo.js';
import { CLAVE_AJ, CLAVE_AMB, codificar, descodificar, guardado, ajustesCon, disenoInicial } from './estado.js';
import { Limpieza } from './limpieza.js';
import { AMBIENTES, LUCES, SUELOS, PAREDES, POSICIONES, sanearAmbiente, salaDe, escena } from './escena.js';

const $ = s => document.querySelector(s), el = $('#visor');
function aviso(t) { const m = $('#msg'); m.textContent = t; m.hidden = false; clearTimeout(aviso.t); aviso.t = setTimeout(() => { m.hidden = true; }, 5000); }
const { aj, catalogo } = ajustesCon(guardado(CLAVE_AJ)), E = disenoInicial(catalogo, () => aviso('El enlace no contiene un diseño válido.')), R = construir(E, catalogo, aj);
let A = (() => { const h = location.hash.match(/&a=([\w-]+)$/); try { if (h) return sanearAmbiente(descodificar(h[1])); } catch { /* enlace dañado: valores guardados */ } return sanearAmbiente(guardado(CLAVE_AMB)); })();

const movil = matchMedia('(pointer:coarse)').matches;
let r, cam, ctl, esc, PT = null, trazador = null, limpia = null, hecho = false, sucio = true, turno = 0, lento = 0, pasos = 1, tanda = null, inicio = 0, util = false;

function arrancar() {
  r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  r.setPixelRatio(Math.min(devicePixelRatio, movil ? 1 : 1.5)); r.toneMapping = THREE.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.autoUpdate = false;   // girar la cámara no cambia las sombras
   RectAreaLightUniformsLib.init(); el.appendChild(r.domElement);
  cam = new THREE.PerspectiveCamera(42, 1, .05, 60); ctl = new OrbitControls(cam, r.domElement); Object.assign(ctl, { minPolarAngle: .75, maxPolarAngle: 1.62, minAzimuthAngle: -1.25, maxAzimuthAngle: 1.25, minDistance: .5 });
  ctl.addEventListener('change', () => { limitar(); reinicia(); });
  r.debug.onShaderError = () => sinTrazado('Este equipo no puede calcular la imagen realista: se muestra la vista rápida.');
  r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); sinTrazado('La tarjeta gráfica se ha quedado sin memoria. Recarga la página y elige calidad Rápida.'); });
  new ResizeObserver(medir).observe(el); medir(); requestAnimationFrame(bucle);
}
function sinTrazado(t) { PT = false; trazador = null; sucio = true; $('#estado').textContent = t; $('#barra').hidden = true; }
function medir() { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; r.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); reinicia(); }
function limitar() {                                           // la cámara no atraviesa paredes, suelo ni techo
  if (!esc) return; const { S, T, D, prof } = esc.userData.sala, p = cam.position; if (p.z < prof) p.x = THREE.MathUtils.clamp(p.x, -S / 2 + .15, S / 2 - .15); p.y = THREE.MathUtils.clamp(p.y, .15, T - .12); p.z = Math.max(p.z, D + .35); cam.lookAt(ctl.target);
}
function encuadrar() {
  const s = esc.userData.sala, m = Math.tan(cam.fov * Math.PI / 360), ancho = Math.min(s.S, s.W + (cam.aspect > 1.1 ? 1.5 : .4)), alto = Math.min(s.T, s.H + .5), d = Math.max(alto / (2 * m), ancho / (2 * m * cam.aspect)) + s.D, cx = s.x + s.W / 2, x = THREE.MathUtils.clamp(cx + Math.sign(-cx || 1) * (ancho - s.W) * .2, -s.S / 2 + .6, s.S / 2 - .6);
  ctl.target.set(x, s.H * .47, s.D * .6); cam.position.set(THREE.MathUtils.clamp(x + (cx > .1 ? -1 : 1) * d * .16, -s.S / 2 + .3, s.S / 2 - .3), Math.min(1.5, s.T - .3), s.D * .6 + d); ctl.maxDistance = d * 1.6 + 1; ctl.update();
}

async function montar(enc) {
  const t = ++turno; $('#estado').textContent = 'Preparando la escena…'; const n = await escena(R, catalogo, A); if (t !== turno) return n.userData.libera();
  const vieja = esc; esc = n; if (enc) encuadrar(); limitar(); r.toneMappingExposure = 2 ** A.expo; hecho = false; sucio = true; r.shadowMap.needsUpdate = true;
  const s = n.userData.sala, no = []; if (s.corto) no.push('El mueble no cabe en esa sala: se ha ampliado lo justo para mostrarlo.'); else if (A.techo < R.H + 60 && R.H) no.push(`Quedan ${mm(A.techo - R.H)} mm hasta el techo: si lo montas tumbado, comprueba la diagonal al levantarlo.`);
  if (A.abrir && !R.piezas.some(p => p.bisagra || p.movil)) no.push('Este mueble no tiene puertas ni cajones que abrir.'); $('#nota').textContent = no.join(' ');
  if (PT === null) {
    const gl = r.getContext(); if (!r.extensions.has('EXT_color_buffer_float') || gl.getParameter(gl.MAX_TEXTURE_SIZE) < 4096) sinTrazado('Este equipo no puede calcular la imagen realista: se muestra la vista rápida.');
    else try { PT = await import('pathtracer'); crear(); } catch (e) { console.warn(e); sinTrazado('No se ha podido cargar el cálculo realista: se muestra la vista rápida.'); }
  }
  if (trazador && t === turno) { trazador.setScene(esc, cam); limpia.listo = false; } vieja?.userData.libera();
}
function crear() {
  trazador = new PT.WebGLPathTracer(r); limpia = new Limpieza(r); const q = trazador; let ult = 0, nUlt = -1;
  Object.assign(q, { bounces: 6, filterGlossyFactor: .5, renderDelay: 200, minSamples: 2, fadeDuration: 0, dynamicLowRes: false }); q.tiles.set(movil ? 3 : 2, movil ? 3 : 2); q.textureSize.set(movil ? 1024 : 2048, movil ? 1024 : 2048);
  q.rasterizeSceneCallback = rapida;
  q.renderToCanvasCallback = destino => {                       // el filtro se repite solo cuando hay pasadas nuevas
    const n = Math.floor(q.samples), t = performance.now(); limpia.tamano(destino.width, destino.height); if (!limpia.listo) { limpia.guia(esc, cam); nUlt = -1; }
    if (n < nUlt || nUlt < 0 || n > nUlt && (t - ult > 300 || n >= A.calidad)) { limpia.filtra(destino.texture, n); nUlt = n; ult = t; } limpia.pinta();
  };
}
/** La vista rápida no calcula rebotes: usa el cielo como relleno. El trazador, en cambio, ilumina con el panel del lado abierto. */
const rapida = (e, c) => { const { cielo, frontal } = e.userData; e.environment = cielo; frontal.visible = false; r.render(e, c); e.environment = null; frontal.visible = true; };
const reinicia = () => { trazador?.updateCamera(); if (limpia) limpia.listo = false; hecho = false; sucio = true; };
function bucle() {
  requestAnimationFrame(bucle); if (!esc || document.hidden) return;
  if (!trazador) { if (sucio) { rapida(esc, cam); sucio = false; if (PT === null) $('#estado').textContent = 'Preparando la imagen realista…'; } return; }
  if (hecho) return; if (trazador.scene !== esc) { rapida(esc, cam); return; }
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

// --- Panel ---
const opciones = (id, t, v) => { $(id).innerHTML = Object.entries(t).map(([k, n]) => `<option value="${k}"${k === v ? ' selected' : ''}>${n}</option>`).join(''); };
function panel() {
  opciones('#a_sala', AMBIENTES, A.sala); opciones('#a_luz', LUCES, A.luz); opciones('#a_suelo', SUELOS, A.suelo); opciones('#a_pos', POSICIONES, A.pos);
  $('#a_pared').innerHTML = Object.entries(PAREDES).map(([c, n]) => `<button type="button" data-c="${c}" style="background:${c}" title="${n}" aria-label="${n}" aria-pressed="${c === A.pared}"></button>`).join('');
  $('#a_ancho').value = A.ancho || ''; $('#a_ancho').placeholder = Math.round(salaDe(R, { ...A, ancho: 0 }).S * 1000); $('#a_techo').value = A.techo; $('#a_ropa').checked = A.ropa; $('#a_abrir').value = A.abrir; $('#a_expo').value = A.expo; $('#a_calidad').value = A.calidad;
}
const guardar = () => { try { localStorage.setItem(CLAVE_AMB, JSON.stringify(A)); } catch { /* modo privado */ } };
function cambia(o, enc = false) { A = sanearAmbiente({ ...A, ...o }); guardar(); panel(); montar(enc); }
/** Otro color de pared solo cambia un material: no hace falta rehacer la escena. */
function pintarPared(c) {
  const m = esc?.userData.pared; if (!m || (trazador && trazador.scene !== esc)) return cambia({ pared: c }); A = sanearAmbiente({ ...A, pared: c }); guardar(); panel(); m.color.set(c); limpia?.olvida(m); trazador?.updateMaterials(); reinicia();
}
for (const k of ['sala', 'luz', 'suelo', 'pos']) $('#a_' + k).onchange = e => cambia({ [k]: e.target.value }, k === 'sala' || k === 'pos');
$('#a_pared').onclick = e => { const c = e.target.dataset.c; if (c) { pintarPared(c); $(`#a_pared [data-c="${c}"]`).focus(); } };
$('#a_ancho').onchange = e => cambia({ ancho: +e.target.value || 0 }, true); $('#a_techo').onchange = e => cambia({ techo: +e.target.value || 2500 }, true); $('#a_ropa').onchange = e => cambia({ ropa: e.target.checked }); $('#a_abrir').onchange = e => cambia({ abrir: +e.target.value });
$('#a_expo').oninput = e => { A.expo = +e.target.value; guardar(); r.toneMappingExposure = 2 ** A.expo; sucio = true; if (hecho) { trazador.pausePathTracing = true; trazador.renderSample(); trazador.pausePathTracing = false; } };
$('#a_calidad').onchange = e => { A = sanearAmbiente({ ...A, calidad: +e.target.value }); guardar(); if (trazador && trazador.samples < A.calidad) hecho = false; };
$('#encuadra').onclick = () => encuadrar();
$('#volver').href = `./${location.search}#c=${codificar(E)}`;
$('#enlace').onclick = async () => { const u = `${location.origin}${location.pathname}#c=${codificar(E)}&a=${codificar(A)}`; try { await navigator.clipboard.writeText(u); aviso('Enlace copiado: abre este mueble en este mismo ambiente.'); } catch { prompt('Copia este enlace:', u); } };
$('#descarga').onclick = () => { r.domElement.toBlob(b => { if (!b) return aviso('No se ha podido crear la imagen.'); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `armario-${R.W}x${R.H}x${R.D}-${A.sala}.jpg`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); if (trazador && !hecho) aviso('Descargada tal como está ahora. Si esperas a que termine tendrá menos grano.'); }, 'image/jpeg', .94); };
$('#medidas').textContent = `Armario de ${mm(R.W)} × ${mm(R.H)} × ${mm(R.D)} mm · ${catalogo.find(d => d.id === E.mat.frente.d).nombre}`;

panel();
try { arrancar(); montar(true).catch(e => { console.error(e); $('#estado').textContent = 'No se ha podido preparar la escena. Recarga la página.'; }); } catch { el.innerHTML = '<p class="vacio">Tu navegador no puede mostrar 3D (WebGL desactivado).</p>'; }
