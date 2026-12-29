// Almacén propio de este navegador o compartido entre equipos. La copia local sirve para calcular; el que manda es el servidor.
import { leerAlmacen, guardarAlmacen, sanearAlmacen } from './almacen.js';

const API = '/api/retales', CLAVE_COMP = 'aislantech-muebles-retales-compartido', FORMA = /^[\w-]{24}$/;
const lee = () => { try { const c = localStorage.getItem(CLAVE_COMP); return FORMA.test(c) ? c : null; } catch { return null; } };
export const claveCompartida = lee;
export const MOTIVO = { red: 'Sin conexión con el almacén compartido. No se ha guardado el cambio.', clave: 'La clave del almacén compartido ya no vale. Pide el enlace nuevo.', ocupado: 'Otros equipos están cambiando el almacén. Inténtalo otra vez.', limite: 'Demasiados intentos seguidos. Espera un minuto.', servidor: 'El almacén compartido no responde bien. Inténtalo más tarde.', local: 'Este navegador no deja guardar.' };
const motivo = s => (s === 401 ? 'clave' : s === 429 ? 'limite' : 'servidor');
async function pide(metodo, clave, extra = {}, ruta = '') {
  const r = await fetch(API + ruta, { method: metodo, cache: 'no-store', signal: AbortSignal.timeout(12000), ...extra, headers: { ...(clave ? { authorization: `Bearer ${clave}` } : {}), ...(extra.body ? { 'content-type': 'application/json' } : {}), ...extra.headers } });
  let o = {}; try { o = await r.json(); } catch { /* respuesta que no es nuestra */ } return { s: r.status, o };
}
const lote = (op, A) => JSON.stringify({ op, datos: A }), nuevoOp = () => crypto.getRandomValues(new Uint32Array(2)).join('-');
const bien = r => r.s === 200 && Number.isInteger(r.o.version) && r.o.datos;

/** Actualiza la copia local. { cambio } dice si había novedades; { error } si no se ha podido. */
export async function traer() {
  const k = lee(); if (!k) return { cambio: false };
  try { const r = await pide('GET', k); if (!bien(r)) return { error: motivo(r.s) }; const A = sanearAlmacen(r.o.datos), cambio = JSON.stringify(A) !== JSON.stringify(leerAlmacen()); if (cambio && !guardarAlmacen(A)) return { error: 'local' }; return { cambio }; } catch { return { error: 'red' }; }
}
let cola = Promise.resolve();
/** Aplica `fn(almacén) → almacén nuevo o null` sobre la última versión. Devuelve { almacen }, { rechazado } si fn da null, o { error }. */
export function cambiar(fn) { const p = cola.then(() => aplica(fn)); cola = p.catch(() => {}); return p; }
async function aplica(fn) {
  const k = lee(), guarda = A => (guardarAlmacen(A) ? { almacen: A } : { error: 'local' });
  if (!k) { const B = fn(leerAlmacen()); return B ? guarda(sanearAlmacen(B)) : { rechazado: true }; }
  // Cada cambio lleva un identificador y se guardan los últimos: si la respuesta se pierde o el navegador reintenta, no se aplica dos veces
  const op = nuevoOp(), entro = r => String(r.o.op).split(' ').includes(op);
  for (let i = 0; i < 6; i++) {
    let r; try { r = await pide('GET', k); } catch { return { error: 'red' }; } if (!bien(r)) return { error: motivo(r.s) };
    const A = sanearAlmacen(r.o.datos); if (i && entro(r)) return guarda(A); const B0 = fn(structuredClone(A)); if (!B0) { guardarAlmacen(A); return { rechazado: true }; } const B = sanearAlmacen(B0);
    let q; try { q = await pide('PUT', k, { body: lote([op, ...String(r.o.op).split(' ')].slice(0, 8).join(' '), B), headers: { 'if-match': String(r.o.version) } }); } catch {
      try { const v = await pide('GET', k); if (bien(v) && entro(v)) return guarda(sanearAlmacen(v.o.datos)); } catch { /* sigue sin red */ } return { error: 'red' };      // se cortó a medias: se mira si llegó antes de decir nada
    }
    if (q.s === 200) return guarda(B); if (q.s !== 409) return { error: motivo(q.s) };
    await new Promise(s => setTimeout(s, 40 + Math.random() * 160 * (i + 1)));
  }
  return { error: 'ocupado' };
}
export async function compartir() {
  try { const r = await pide('POST', null, { body: lote(nuevoOp(), leerAlmacen()) }); if (r.s !== 201 || !FORMA.test(r.o.clave)) return { error: motivo(r.s) }; try { localStorage.setItem(CLAVE_COMP, r.o.clave); } catch { return { error: 'local' }; } return { clave: r.o.clave }; } catch { return { error: 'red' }; }
}
export const claveDe = t => { const c = String(t).trim().replace(/^.*#clave=/, ''); return FORMA.test(c) ? c : null; };
/** Une este equipo. `sumar`: añade antes sus retales propios (reciben referencia nueva). */
export async function unirse(clave, sumar) {
  const antes = lee(); try { const r = await pide('GET', clave); if (!bien(r)) return { error: motivo(r.s) }; } catch { return { error: 'red' }; }
  try { localStorage.setItem(CLAVE_COMP, clave); } catch { return { error: 'local' }; }
  const r = sumar ? await cambiar(sumar) : await traer(); if (r.error || r.rechazado) { try { if (antes) localStorage.setItem(CLAVE_COMP, antes); else localStorage.removeItem(CLAVE_COMP); } catch { /* sin almacenamiento */ } } return r;
}
/** Deja de usar el compartido aquí. Los demás equipos no lo notan. */
export function salir() { localStorage.removeItem(CLAVE_COMP); guardarAlmacen({ sig: 1, retales: [] }); }
export async function cambiarClave() { try { const r = await pide('POST', lee(), {}, '/clave'); if (r.s !== 200 || !FORMA.test(r.o.clave)) return { error: motivo(r.s) }; localStorage.setItem(CLAVE_COMP, r.o.clave); return { clave: r.o.clave }; } catch { return { error: 'red' }; } }
/** Trae novedades al abrir y al volver a la pestaña. */
export function vigilar(alCambiar) {
  let t = 0; const mira = async () => { if (document.hidden || !lee() || Date.now() - t < 10000) return; t = Date.now(); alCambiar(await traer()); };
  document.addEventListener('visibilitychange', mira); addEventListener('focus', mira); addEventListener('online', mira); mira();
}
