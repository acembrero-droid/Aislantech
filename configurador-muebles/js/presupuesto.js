// Presupuesto con varios armarios: datos, corte conjunto y reparto del coste entre líneas. Sin DOM.
import { sanear, construir, mm } from './modelo.js';
import { despiece, optimizar, cantos, coste, claveMat } from './despiece.js';

export const CLAVE_PRES = 'aislantech-muebles-presupuesto', MAX_LINEAS = 60, MAX_UDS = 50;
const texto = (t, n) => String(t ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
export const nombreDe = (e, cat) => `Armario ${mm(e.ancho)} × ${mm(e.alto)} × ${mm(e.fondo)}, ${cat.find(d => d.id === e.mat.frente.d).nombre}`;
export const nuevaLinea = (e, cat) => ({ id: id(), nombre: nombreDe(e, cat), uds: 1, e: structuredClone(e) });
export function sanearPresupuesto(o, cat) {
  const x = o && typeof o === 'object' ? o : {}, vistos = new Set();
  const lineas = (Array.isArray(x.lineas) ? x.lineas : []).filter(l => l?.e && Array.isArray(l.e.columnas)).slice(0, MAX_LINEAS).map(l => {
    const e = sanear(l.e, cat); let k = /^[a-z0-9]{4,30}$/.test(l.id) ? l.id : id(); if (vistos.has(k)) k = id(); vistos.add(k);
    return { id: k, nombre: texto(l.nombre, 80) || nombreDe(e, cat), uds: Math.min(MAX_UDS, Math.max(1, Math.round(Number(l.uds)) || 1)), e };
  });
  return { empresa: texto(x.empresa, 80), cliente: texto(x.cliente, 80), referencia: texto(x.referencia, 60), lineas };
}
export const leerPresupuesto = cat => { let o = null; try { o = JSON.parse(localStorage.getItem(CLAVE_PRES)); } catch { /* sin datos */ } return sanearPresupuesto(o, cat); };
export const guardarPresupuesto = P => { try { localStorage.setItem(CLAVE_PRES, JSON.stringify(P)); return true; } catch { return false; } };

const nTal = ps => ps.reduce((s, p) => s + p.taladros.length + p.cantosTal.length, 0);
/** Reparte `total` según pesos, en céntimos exactos: la suma siempre cuadra. */
export function repartirEuros(total, pesos) {
  const c = Math.round(total * 100), S = pesos.reduce((a, b) => a + b, 0) || 1, ex = pesos.map(p => c * p / S), r = ex.map(Math.floor); let falta = c - r.reduce((a, b) => a + b, 0);
  for (const i of ex.map((v, k) => [v - r[k], k]).sort((a, b) => b[0] - a[0]).map(v => v[1])) if (falta-- > 0) r[i]++; return r.map(v => v / 100);
}
/**
 * Corte conjunto de todas las líneas. Las que no se pueden fabricar se apartan con su motivo y NO se suman.
 * `separado` es lo que costaría cortar cada armario por su cuenta; el conjunto nunca puede salir peor.
 */
export function calcularPresupuesto(P, cat, aj, tar) {
  const lineas = P.lineas.map((l, i) => {
    const ref = `A${i + 1}`, res = construir(l.e, cat, aj), f1 = despiece(res.piezas, cat, tar), sola = optimizar(f1, tar), cSola = cantos(f1, tar), malo = res.avisos.find(a => a.nivel === 'error')?.t || sola.filter(m => m.error).map(m => `Hay piezas que no salen de ninguna plancha de ${m.dec.nombre} ${m.grueso} mm.`)[0] || null;
    return { ...l, ref, res, sola, malo, cSola: coste(sola, cSola, res.herrajes, tar, nTal(res.piezas), 1), filas: [] };
  });
  const buenas = lineas.filter(l => !l.malo), filas = [], herrajes = {}, previas = new Map();
  for (const l of buenas) {
    const uds = Array.from({ length: l.uds }, (_, u) => new Map(l.res.piezas.map(p => [p.id, { ...p, id: `${l.ref}.${u + 1}.${p.id}`, ud: u + 1 }])));
    l.filas = despiece(uds.flatMap(m => [...m.values()]), cat, tar, `${l.ref}-`); for (const f of l.filas) { f.mueble = `${l.ref} ${l.nombre}`; f.linea = { ref: l.ref, nombre: l.nombre, uds: l.uds }; } filas.push(...l.filas);
    const filaDe = new Map(l.filas.flatMap(f => f.piezas.map(p => [p, f])));
    for (const u of uds) for (const m of l.sola) { const k = claveMat(m.dec, m.grueso); if (!previas.has(k)) previas.set(k, []); previas.get(k).push(...m.planchas.map(q => ({ ...q, piezas: q.piezas.map(z => { const p = u.get(z.p.id); return { ...z, p, fila: filaDe.get(p) }; }) }))); }
    for (const [k, n] of Object.entries(l.res.herrajes)) herrajes[k] = (herrajes[k] || 0) + n * l.uds;
  }
  const piezas = filas.flatMap(f => f.piezas), muebles = buenas.reduce((s, l) => s + l.uds, 0), mats = optimizar(filas, tar, { intentos: Math.min(150, Math.round(24000 / Math.max(1, piezas.length))), previas }), cants = cantos(filas, tar), C = coste(mats, cants, herrajes, tar, nTal(piezas), muebles);
  // Tablero y corte se reparten por superficie de cada material; el resto es propio de cada armario
  const dto = 1 - (tar.dto || 0) / 100, k = 1 + (tar.recargo || 0) / 100, pesos = buenas.map(l => {
    const s = l.cSola, propio = (s.canto + s.pegado + s.herr + s.servicios.mecanizado + s.servicios.montaje + s.servicios.transporte) * l.uds; let mat = 0;
    for (const m of mats) mat += (m.coste * dto + m.planchas.length * tar.cortePlancha) * m.items.filter(i => i.p.id.startsWith(`${l.ref}.`)).reduce((t, i) => t + i.L * i.A, 0) / 1e6 / m.neto; return (propio + mat) * k;
  });
  repartirEuros(C.total, pesos).forEach((v, i) => { buenas[i].importe = v; });
  const sep = { planchas: buenas.reduce((s, l) => s + l.uds * l.sola.reduce((t, m) => t + m.planchas.length, 0), 0), total: buenas.reduce((s, l) => s + l.uds * l.cSola.total, 0) }, planchas = mats.reduce((s, m) => s + m.planchas.length, 0);
  const sobrantes = mats.flatMap(m => m.planchas.flatMap(p => p.libres.filter(r => Math.min(r.l, r.a) >= 200 && Math.max(r.l, r.a) >= 500).map(r => ({ dec: m.dec, grueso: m.grueso, l: Math.floor(r.l), a: Math.floor(r.a) })))).sort((a, b) => b.l * b.a - a.l * a.a);
  return { lineas, filas, mats, cants, C, herrajes, muebles, planchas, separado: sep, ahorro: { planchas: sep.planchas - planchas, eur: sep.total - C.total }, sobrantes, kg: buenas.reduce((s, l) => s + l.res.kg * l.uds, 0) };
}
