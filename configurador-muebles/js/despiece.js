// Despiece, optimización de corte y coste de material. Sin DOM.
export const nombreLado = { u0: 'izquierdo', u1: 'derecho', v0: 'inferior', v1: 'superior' };
const LADO_REAL = {
  x: { u0: 'trasero', u1: 'delantero', v0: 'inferior', v1: 'superior' },
  y: { u0: 'izquierdo', u1: 'derecho', v0: 'trasero', v1: 'delantero' },
  z: { u0: 'izquierdo', u1: 'derecho', v0: 'inferior', v1: 'superior' },
};
export const ladoReal = (p, l) => LADO_REAL[p.eje][l];

// Largo y ancho. Con veta, el LARGO es siempre el sentido de la veta (norma de taller); sin veta, el lado mayor.
// L1/L2 = cantos a lo largo; A1/A2 = cantos a lo ancho. L1 es el delantero (o el derecho).
export function norma(p, dec) {
  const eje = dec.veta ? p.veta : (p.U >= p.V ? 'u' : 'v');
  const c = eje === 'u' ? { L1: 'v1', L2: 'v0', A1: 'u0', A2: 'u1' } : { L1: 'u1', L2: 'u0', A1: 'v0', A2: 'v1' };
  return { eje, codigos: c, codigoDe: Object.fromEntries(Object.entries(c).map(([k, v]) => [v, k])) };
}

const r1 = v => Math.round(v * 10) / 10;
export function medidas(p, dec, gCanto) {
  const n = norma(p, dec), t = l => (p.cantos.includes(l) ? gCanto : 0);
  const u = p.U - t('u0') - t('u1'), v = p.V - t('v0') - t('v1');
  const a = n.eje === 'u' ? [p.U, p.V, u, v] : [p.V, p.U, v, u];
  return { largo: r1(a[0]), ancho: r1(a[1]), corteL: r1(a[2]), corteA: r1(a[3]), ...n };
}

export function despiece(piezas, cat, tar) {
  const grupos = new Map();
  for (const p of piezas) {
    const dec = cat.find(d => d.id === p.dec), m = medidas(p, dec, tar.grosorCanto);
    const cod = Object.keys(m.codigos).filter(k => p.cantos.includes(m.codigos[k]));
    const f = [p.dec, p.grueso, m.largo, m.ancho, cod, p.grupo, m.eje, p.cara, p.taladros.map(h => [r1(h.u), r1(h.v), h.d, r1(h.prof), h.pasante ? 0 : h.cara]), p.cantosTal.map(h => [h.lado, r1(h.s), h.d]), p.ranuras.map(r => [r.a, r.pos, r.ancho])];
    const k = JSON.stringify(f);
    if (!grupos.has(k)) grupos.set(k, { ...m, cod, dec, grueso: p.grueso, grupo: p.grupo, nombre: p.nombre, piezas: [] });
    grupos.get(k).piezas.push(p);
  }
  const filas = [...grupos.values()];
  filas.forEach((f, i) => { f.ref = `P${String(i + 1).padStart(2, '0')}`; for (const p of f.piezas) p.ref = f.ref; });
  return filas;
}

// Corte guillotina (seccionadora): cada pieza parte un hueco en dos rectángulos.
function empaquetar(items, PL, PA, kerf, gira, criterio, corte) {
  const planchas = [], resto = [...items].sort(criterio);
  for (const it of resto) {
    let mejor = null;
    const ors = gira ? [[it.L, it.A, false], [it.A, it.L, true]] : [[it.L, it.A, false]];
    for (const [pi, pl] of planchas.entries()) for (const [ri, r] of pl.libres.entries()) for (const [l, a, g] of ors) {
      if (l > r.l + 1e-6 || a > r.a + 1e-6) continue;
      const nota = Math.min(r.l - l, r.a - a) + pi * 1e4;
      if (!mejor || nota < mejor.nota) mejor = { nota, pl, ri, l, a, g };
    }
    if (!mejor) {
      const o = ors.find(([l, a]) => l <= PL && a <= PA); if (!o) return null;
      const pl = { libres: [{ x: 0, y: 0, l: PL, a: PA }], piezas: [] }; planchas.push(pl);
      mejor = { pl, ri: 0, l: o[0], a: o[1], g: o[2] };
    }
    const { pl, ri, l, a, g } = mejor, [r] = pl.libres.splice(ri, 1);
    pl.piezas.push({ x: r.x, y: r.y, l, a, girada: g, p: it.p, fila: it.fila });
    const rl = r.l - l - kerf, ra = r.a - a - kerf, horiz = corte === 'l' ? true : corte === 'a' ? false : rl * r.a < ra * r.l;
    if (rl > 0) pl.libres.push({ x: r.x + l + kerf, y: r.y, l: rl, a: horiz ? a : r.a });
    if (ra > 0) pl.libres.push({ x: r.x, y: r.y + a + kerf, l: horiz ? r.l : l, a: ra });
  }
  return planchas;
}
const ORDENES = [(a, b) => b.A - a.A || b.L - a.L, (a, b) => b.L - a.L || b.A - a.A, (a, b) => b.L * b.A - a.L * a.A];

export function optimizar(filas, tar) {
  const mats = new Map();
  for (const f of filas) {
    const k = f.dec.id + '|' + f.grueso;
    if (!mats.has(k)) mats.set(k, { dec: f.dec, grueso: f.grueso, items: [] });
    for (const p of f.piezas) mats.get(k).items.push({ L: f.corteL, A: f.corteA, p, fila: f });
  }
  const sal = [];
  for (const m of mats.values()) {
    const formatos = m.dec.gruesos[m.grueso] || [], refilo = tar.refilo * 2; let mejor = null;
    for (const [L, A, eur, plazo] of formatos) for (const o of ORDENES) for (const corte of ['l', 'a', 'x']) {
      const pl = empaquetar(m.items, L - refilo, A - refilo, tar.kerf, !m.dec.veta, o, corte); if (!pl) continue;
      const coste = pl.length * eur, total = coste + pl.length * tar.cortePlancha;   // gana lo más barato contando el corte
      if (!mejor || total < mejor.total - 1e-9) mejor = { total, formato: [L, A], planchas: pl, m2: pl.length * L * A / 1e6, coste, eur, plazo };
    }
    const neto = m.items.reduce((s, i) => s + i.L * i.A, 0) / 1e6;
    if (!mejor) sal.push({ ...m, neto, error: true, no: m.items.filter(i => !formatos.some(([L, A]) => (i.L <= L - refilo && i.A <= A - refilo) || (!m.dec.veta && i.A <= L - refilo && i.L <= A - refilo))).map(i => i.p) });
    else sal.push({ ...m, ...mejor, neto, uso: neto / mejor.m2 });
  }
  return sal;
}

export function cantos(filas, tar) {
  const m = new Map();
  for (const f of filas) for (const c of f.cod) {
    const largo = c[0] === 'L' ? f.largo : f.ancho, tramo = f.grueso <= 19 ? 'fino' : 'grueso', k = f.dec.id + '|' + tramo;
    if (!m.has(k)) m.set(k, { dec: f.dec, tramo, ml: 0 });
    m.get(k).ml += largo * f.piezas.length / 1000;
  }
  return [...m.values()].map(x => { const c = x.dec.canto; const eur = c == null ? null : c[x.tramo] ?? null; const ml = x.ml * (1 + tar.mermaCanto); return { ...x, ml, eur, pegado: !!c?.pegado, coste: eur == null ? null : ml * eur }; });
}

// Solo suma lo que tiene precio; lo demás se devuelve en «sinPrecio» para enseñarlo, nunca se inventa.
export function coste(mats, cants, herrajes, tar, nTal = 0) {
  const dto = 1 - (tar.dto || 0) / 100;
  const sinPrecio = []; let tableros = 0, canto = 0, herr = 0, corte = 0, pegado = 0;
  for (const m of mats) if (m.error) sinPrecio.push(`${m.dec.nombre} ${m.grueso} mm`); else { tableros += m.coste * dto; corte += m.planchas.length * tar.cortePlancha; }
  for (const c of cants) if (c.coste == null) sinPrecio.push(`canto ${c.dec.nombre}`); else { canto += c.coste; if (!c.pegado) { if (tar.pegado != null) pegado += c.ml / (1 + tar.mermaCanto) * tar.pegado; else if (!sinPrecio.includes('pegado del canto')) sinPrecio.push('pegado del canto'); } }
  const h = Object.entries(herrajes).map(([k, n]) => { const pu = tar.herrajes[k.replace(/ \d+ mm$/, '')] ?? null; if (pu != null) herr += pu * n; return { nombre: k, n, pu }; });
  if (h.some(x => x.pu == null)) sinPrecio.push('herrajes');
  const s = { mecanizado: tar.taladro == null ? null : tar.taladro * nTal, montaje: tar.montaje ?? null, transporte: tar.transporte ?? null };
  for (const [k, v] of Object.entries(s)) if (v == null) sinPrecio.push(k);
  const base = tableros + canto + corte + pegado + herr + s.mecanizado + s.montaje + s.transporte, recargo = base * (tar.recargo || 0) / 100;
  return { tableros, canto, corte, pegado, herr, h, servicios: s, nTal, base, recargo, total: base + recargo, sinPrecio };
}
