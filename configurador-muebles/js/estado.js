// Diseño y ajustes guardados: lo comparten el configurador y la vista en ambiente.
import { sanear, porDefecto } from './modelo.js';
import { esRemates } from './remates.js';
import { sanearAjustes, catalogoACsv, csvACatalogo } from './ajustes.js';
import { CATALOGO as CAT_BASE } from '../config/tarifas.js';

export const CLAVE = 'aislantech-muebles', CLAVE_AJ = 'aislantech-muebles-taller', CLAVE_AMB = 'aislantech-muebles-ambiente';
export const codificar = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const descodificar = t => JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/')))));
export const guardado = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
export function ajustesCon(a) {
  const aj = sanearAjustes(a);
  if (aj.catalogo) { const r = csvACatalogo(catalogoACsv(aj.catalogo), CAT_BASE); aj.catalogo = r.errores.length ? null : r.catalogo; }   // misma validación venga de donde venga
  return { aj, catalogo: aj.catalogo || CAT_BASE };
}
/** Enlace (#c=…) > última sesión > ejemplo. `alMal` avisa si el enlace no vale; `antes` puede revisar el diseño. */
export function disenoInicial(catalogo, alMal = () => {}, antes = o => o) {
  const h = location.hash.match(/^#c=([\w-]+)(?:&a=[\w-]+)?$/);
  try { if (h) { const o = descodificar(h[1]); if (esRemates(o)) throw new Error('no es un armario'); return sanear(antes(o), catalogo); } } catch { alMal(); }
  const g = guardado(CLAVE); return sanear(g && !esRemates(g) ? g : porDefecto(), catalogo);
}
