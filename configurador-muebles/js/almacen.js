// Almacén de retales. Sin DOM. Medidas en mm; el LARGO sigue la veta. Se guarda solo en el navegador.
import { filasCsv, num, slug } from './ajustes.js';

export const CLAVE_RET = 'aislantech-muebles-retales', MAX_RET = 1000, MIN_LADO = 40;
const texto = (t, n) => String(t ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n), ent = (v, a, b, d) => { const n = Math.round(num(v)); return Number.isFinite(n) ? Math.min(b, Math.max(a, n)) : d; };
/** Un retal válido o null. No se exige que el acabado siga en el catálogo: se conserva aunque hoy no se pueda usar. */
export function sanearRetal(r) {
  const g = num(r?.grueso), l = Math.floor(num(r?.largo)), a = Math.floor(num(r?.ancho)), dec = String(r?.dec ?? '');
  if (!/^[a-z0-9-]{1,60}$/.test(dec) || !(g >= 2 && g <= 60) || !(l >= MIN_LADO && l <= 6000 && a >= MIN_LADO && a <= 6000)) return null;
  return { id: ent(r.id, 1, 1e6, 0), dec, nombre: texto(r.nombre, 60) || dec, grueso: g, largo: l, ancho: a, uds: ent(r.uds, 0, 999, 1), sitio: texto(r.sitio, 40) };
}
export function sanearAlmacen(o) {
  const l = (Array.isArray(o?.retales) ? o.retales : []).slice(0, MAX_RET).map(sanearRetal).filter(r => r && r.uds > 0), vistos = new Set();
  let sig = Math.max(ent(o?.sig, 1, 1e6, 1), 1 + Math.max(0, ...l.map(r => r.id))); for (const r of l) { if (!r.id || vistos.has(r.id)) r.id = sig++; vistos.add(r.id); }
  return { sig, retales: l };
}
export const leerAlmacen = () => { let o = null; try { o = JSON.parse(localStorage.getItem(CLAVE_RET)); } catch { /* sin datos */ } return sanearAlmacen(o); };
export const guardarAlmacen = A => { try { localStorage.setItem(CLAVE_RET, JSON.stringify(A)); return true; } catch { return false; } };
/** Añade retales; si ya hay uno igual en el mismo sitio, suma unidades. Devuelve los ids que han recibido cada uno, o null si no caben. */
export function anadir(A, lista) {
  const ids = []; for (const x of lista) {
    const r = sanearRetal({ ...x, id: 0 }); if (!r || !r.uds) return null; const ig = A.retales.find(q => ['dec', 'grueso', 'largo', 'ancho', 'sitio'].every(k => q[k] === r[k]) && q.uds + r.uds <= 999);
    if (ig) { ig.uds += r.uds; ids.push(ig.id); } else { if (A.retales.length >= MAX_RET) return null; r.id = A.sig++; A.retales.push(r); ids.push(r.id); }
  } return ids;
}
export const ref = id => `R${id}`;
/** Los retales con que se calcula un presupuesto: si ya está cortado, los que había al cortarlo. */
export const retalesPara = P => (P.corte ? P.corte.stock : P.sinRetales ? [] : leerAlmacen().retales);

const COL = ['ref', 'acabado', 'grueso', 'largo', 'ancho', 'unidades', 'sitio'];
export function almacenACsv(A) {
  const q = v => { let t = String(v); if (/^[=+@-]/.test(t)) t = "'" + t; return /[";\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  return '\ufeff' + [COL, ...A.retales.map(r => [ref(r.id), r.nombre, String(r.grueso).replace('.', ','), r.largo, r.ancho, r.uds, r.sitio])].map(l => l.map(q).join(';')).join('\r\n');
}
/** { almacen, errores }. Con algún error no se debe aplicar nada. */
export function csvAAlmacen(t, cat, sig = 1) {
  const [cab, ...fs] = filasCsv(t), errores = [], ix = Object.fromEntries((cab || []).map((c, i) => [c.trim().toLowerCase(), i])), l = [];
  const falta = ['acabado', 'grueso', 'largo', 'ancho'].filter(c => !(c in ix)); if (falta.length) return { almacen: null, errores: [`Faltan columnas: ${falta.join(', ')}.`] };
  if (fs.length > MAX_RET) return { almacen: null, errores: [`Caben ${MAX_RET} filas como máximo.`] };
  fs.forEach((f, i) => {
    const v = c => (c in ix ? String(f[ix[c]] ?? '').trim() : ''), n = v('acabado'), d = cat.find(x => x.id === slug(n) || slug(x.nombre) === slug(n)), mal = m => errores.push(`Fila ${i + 2}: ${m}`);
    if (!d) return mal(`«${texto(n, 40)}» no está en el catálogo.`); if (!d.gruesos[num(v('grueso'))]) return mal(`${d.nombre} no tiene ese grueso.`);
    const u = v('unidades') === '' ? 1 : num(v('unidades')); if (!(Number.isInteger(u) && u >= 0 && u <= 999)) return mal('unidades no válidas.');
    const r = sanearRetal({ id: /^R?\d+$/i.test(v('ref')) ? v('ref').replace(/^R/i, '') : 0, dec: d.id, nombre: d.nombre, grueso: v('grueso'), largo: v('largo'), ancho: v('ancho'), uds: u, sitio: v('sitio').replace(/^'/, '') }); if (r) l.push(r); else mal('largo o ancho no válido (en mm).');
  });
  if (!l.length && !errores.length) errores.push('El archivo no tiene filas.');
  return { almacen: errores.length ? null : sanearAlmacen({ sig, retales: l }), errores };
}

/** Descuenta los retales usados y guarda los sobrantes. Devuelve lo necesario para deshacerlo, o null si el almacén ya no los tiene. */
export function cortar(A, usados, sobrantes) {
  const n = new Map(); for (const r of usados) n.set(r.id, (n.get(r.id) || 0) + 1);
  for (const [id, k] of n) if (!((A.retales.find(r => r.id === id)?.uds || 0) >= k)) return null;
  const uso = [...n].map(([id, k]) => ({ ...A.retales.find(r => r.id === id), uds: k })), B = structuredClone(A); for (const u of uso) B.retales.find(r => r.id === u.id).uds -= u.uds; B.retales = B.retales.filter(r => r.uds > 0);
  const ids = anadir(B, sobrantes); return ids && { almacen: B, uso, dejo: ids };
}
/** Devuelve los usados y retira los sobrantes que sigan en el almacén. `faltan`: sobrantes que ya no estaban. */
export function deshacer(A, { uso, dejo }) {
  const B = structuredClone(A); let faltan = 0;
  for (const id of dejo) { const r = B.retales.find(x => x.id === id); if (r?.uds > 0) r.uds--; else faltan++; }
  for (const u of uso) { const r = B.retales.find(x => x.id === u.id); if (r) r.uds += u.uds; else B.retales.push({ ...u }); }
  B.retales = B.retales.filter(r => r.uds > 0); return { almacen: B, faltan };
}
