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

// Código corto de taller, alternativo a L1/L2/A1/A2: cuenta cantos largos (L) y cortos (c) por MEDIDA, no por veta.
export const CODIGOS = { Ts: 'sin canto', '1L': '1 canto largo', '2L': '2 cantos largos', '1c': '1 canto corto', '2c': '2 cantos cortos', '4c': '4 cantos', '1L+1c': '1 largo y 1 corto', '2L+1c': '2 largos y 1 corto', '1L+2c': '1 largo y 2 cortos' };
const codigoDe = (l, c) => (l + c === 4 ? '4c' : [l && `${l}L`, c && `${c}c`].filter(Boolean).join('+') || 'Ts');
/** 'L' o 'c' según el lado mida más o menos; en una pieza cuadrada, los del sentido del largo son L. */
export const letraCanto = (k, m) => ((k[0] === 'L') === (m.largo >= m.ancho) ? 'L' : 'c');
export function codigoCorto(cod, m) { const l = cod.filter(k => letraCanto(k, m) === 'L').length; return codigoDe(l, cod.length - l); }
/** Lados de la pieza para un código. Con un solo canto respeta el que ya hubiera; si no, el delantero, derecho o superior. */
export function ladosDeCodigo(codigo, p, m) {
  if (!Object.hasOwn(CODIGOS, codigo)) return [...p.cantos];
  const n = t => (codigo === '4c' ? 2 : +(codigo.match(new RegExp(`(\\d)${t}`))?.[1] || 0));
  return ['L', 'c'].flatMap(t => { const ls = Object.keys(m.codigos).filter(k => letraCanto(k, m) === t).map(k => m.codigos[k]), ya = ls.filter(l => p.cantos.includes(l)); return n(t) === 2 ? ls : n(t) === 0 ? [] : ya.length === 1 ? ya : [ls.find(l => l[1] === '1')]; });
}

const r1 = v => Math.round(v * 10) / 10;
export function medidas(p, dec, gCanto) {
  const n = norma(p, dec), t = l => (p.cantos.includes(l) ? gCanto : 0);
  const u = p.U - t('u0') - t('u1'), v = p.V - t('v0') - t('v1');
  const a = n.eje === 'u' ? [p.U, p.V, u, v] : [p.V, p.U, v, u];
  return { largo: r1(a[0]), ancho: r1(a[1]), corteL: r1(a[2]), corteA: r1(a[3]), ...n };
}

export function despiece(piezas, cat, tar, prefijo = '') {
  const grupos = new Map();
  for (const p of piezas) {
    const dec = cat.find(d => d.id === p.dec), m = medidas(p, dec, tar.grosorCanto);
    const cod = Object.keys(m.codigos).filter(k => p.cantos.includes(m.codigos[k]));
    const f = [p.dec, p.grueso, m.largo, m.ancho, cod, p.grupo, m.eje, p.cara, p.taladros.map(h => [r1(h.u), r1(h.v), h.d, r1(h.prof), h.pasante ? 0 : h.cara]), p.cantosTal.map(h => [h.lado, r1(h.s), h.d]), p.ranuras.map(r => [r.a, r1(r.pos), r.ancho, r.prof, r.cara, r1(r.desde ?? 0), r1(r.hasta ?? 0)])];
    const k = JSON.stringify(f);
    if (!grupos.has(k)) grupos.set(k, { ...m, cod, dec, grueso: p.grueso, grupo: p.grupo, nombre: p.nombre, piezas: [] });
    grupos.get(k).piezas.push(p);
  }
  const filas = [...grupos.values()];
  filas.forEach((f, i) => { f.ref = `${prefijo}P${String(i + 1).padStart(2, '0')}`; f.corto = tar.codCantos === 'corto'; f.canto = f.corto ? codigoCorto(f.cod, f) : f.cod.join(' '); for (const p of f.piezas) p.ref = f.ref; });
  return filas;
}

// Corte guillotina (seccionadora): cada pieza parte un hueco en dos rectángulos.
function empaquetar(items, PL, PA, kerf, gira, criterio, corte, abiertas = []) {   // `abiertas`: planchas o retales ya empezados; con PL = 0 no se abre ninguna más
  const planchas = abiertas.map(q => ({ ...q, libres: [...q.libres], piezas: [...q.piezas] })), resto = [...items].sort(criterio);
  for (const it of resto) {
    let mejor = null;
    const ors = gira ? [[it.L, it.A, false], [it.A, it.L, true]] : [[it.L, it.A, false]];
    for (const [pi, pl] of planchas.entries()) for (const [ri, r] of pl.libres.entries()) for (const [l, a, g] of ors) {
      if (l > r.l + 1e-6 || a > r.a + 1e-6) continue;
      const nota = Math.min(r.l - l, r.a - a) + pi * 1e4;
      if (!mejor || nota < mejor.nota) mejor = { nota, pl, ri, l, a, g };
    }
    if (!mejor) {
      const o = ors.find(([l, a]) => l <= PL && a <= PA && PL > 0); if (!o) return null;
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
const CORTES = ['l', 'a', 'x'];
export const claveMat = (dec, grueso) => dec.id + '|' + grueso;

/** Agrupa las planchas (o retales) iguales de un material: [{ formato, eur, plazo, n, retal }]. */
export function formatosDe(planchas) {
  const g = new Map(); for (const p of planchas) { const k = p.formato.join('x') + p.eur + !!p.retal; if (!g.has(k)) g.set(k, { formato: p.formato, eur: p.eur, plazo: p.plazo, retal: !!p.retal, n: 0 }); g.get(k).n++; } return [...g.values()];
}
/** Cada unidad de retal que sirve para el material, de mayor a menor, lista para empaquetar. */
function retalesDe(retales, m, formatos, gira, tar) {
  const r = (tar.refiloRetal || 0) * 2, m2 = Math.min(...formatos.map(([L, A, eur]) => eur / (L * A))) * (tar.valorRetal || 0) / 100;
  return retales.filter(x => x.dec === m.dec.id && x.grueso === m.grueso && m.items.some(i => (i.L <= x.largo - r && i.A <= x.ancho - r) || (gira && i.A <= x.largo - r && i.L <= x.ancho - r)))
    .flatMap(x => Array.from({ length: Math.min(x.uds, 40) }, (_, u) => ({ retal: x, k: `${x.id}.${u}`, formato: [x.largo, x.ancho], refilo: tar.refiloRetal || 0, eur: x.largo * x.ancho * m2, piezas: [], libres: [{ x: 0, y: 0, l: x.largo - r, a: x.ancho - r }] })))
    .sort((a, b) => b.formato[0] * b.formato[1] - a.formato[0] * a.formato[1]).slice(0, 200);
}
/**
 * Reparte las piezas en planchas buscando lo más barato, contando material y corte; a igual coste, el que deja el sobrante entero más grande.
 * `intentos`: ordenaciones extra que se prueban (siempre las mismas: el resultado se repite). `previas`: Map clave → planchas ya resueltas que hay que mejorar.
 * `retales`: los del almacén. Solo se usan si abaratan; `sinRetales` guarda lo que costaría sin ellos.
 */
export function optimizar(filas, tar, { intentos = 0, previas = null, retales = [] } = {}) {
  const mats = new Map(), refilo = tar.refilo * 2, dto = 1 - (tar.dto || 0) / 100;
  for (const f of filas) {
    const k = claveMat(f.dec, f.grueso); if (!mats.has(k)) mats.set(k, { dec: f.dec, grueso: f.grueso, items: [] });
    for (const p of f.piezas) mats.get(k).items.push({ L: f.corteL, A: f.corteA, p, fila: f });
  }
  const sal = [], precio = pl => pl.reduce((s, p) => s + p.eur * dto + tar.cortePlancha, 0), sobrante = pl => Math.max(0, ...pl.flatMap(p => p.libres.map(r => r.l * r.a)));
  for (const [clave, m] of mats) {
    const formatos = m.dec.gruesos[m.grueso] || [], gira = !m.dec.veta; let mejor = null;
    const pon = pl => { const total = precio(pl), libre = sobrante(pl); if (!mejor || total < mejor.total - 1e-6 || (total < mejor.total + 1e-6 && libre > mejor.libre + 1)) mejor = { total, libre, planchas: pl }; };
    // Una plancha medio vacía puede salir de un formato más barato
    const rebaja = pl => pl.map(q => {
      if (q.retal) return q;
      const it = q.piezas.map(z => ({ L: z.girada ? z.a : z.l, A: z.girada ? z.l : z.a, p: z.p, fila: z.fila })), area = it.reduce((t, i) => t + i.L * i.A, 0);
      for (const [L, A, eur, plazo] of [...formatos].sort((x, y) => x[2] - y[2])) { if (eur >= q.eur) break; if (area > (L - refilo) * (A - refilo)) continue; for (const o of ORDENES) for (const c of CORTES) { const r = empaquetar(it, L - refilo, A - refilo, tar.kerf, gira, o, c); if (r?.length === 1) return { ...r[0], formato: [L, A], eur, plazo }; } }
      return q;
    });
    const prueba = (items, [L, A, eur, plazo], o, corte) => { const pl = empaquetar(items, L - refilo, A - refilo, tar.kerf, gira, o, corte); if (pl) pon(rebaja(pl.map(q => ({ ...q, formato: [L, A], eur, plazo })))); };
    const previa = previas?.get(clave); if (previa) pon(previa);
    for (const f of formatos) for (const o of ORDENES) for (const corte of CORTES) prueba(m.items, f, o, corte);
    if (mejor && mejor.planchas.length > 1) {
      let h = 20261229; const azar = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
      for (let i = 0; i < intentos; i++) { const ruido = new Map(m.items.map(x => [x, 1 + (azar() - .5) * (.15 + .5 * (i % 4) / 3)])), k = i % 3, peso = x => (k === 0 ? x.A * 1e4 + x.L : k === 1 ? x.L * 1e4 + x.A : x.L * x.A) * ruido.get(x); prueba(m.items, formatos[i % formatos.length], (a, b) => peso(b) - peso(a), CORTES[Math.floor(i / 3) % 3]); }
    }
    let sinRetales = null; const stock = mejor ? retalesDe(retales, m, formatos, gira, tar) : [];
    if (stock.length) {
      sinRetales = { total: mejor.total, planchas: mejor.planchas.length }; const base = mejor.planchas, gasto = pl => pl.reduce((s, p) => s + (p.retal ? p.formato[0] * p.formato[1] : 0), 0); mejor.gasto = 0;
      const ponR = pl => { const total = precio(pl), g = gasto(pl), libre = sobrante(pl); if (total < mejor.total - 1e-6 || (total < mejor.total + 1e-6 && (g < mejor.gasto - 1 || (g < mejor.gasto + 1 && libre > mejor.libre + 1)))) mejor = { total, libre, planchas: pl, gasto: g }; };
      const grande = m.items.length > 250, OR = grande ? ORDENES.slice(0, 1) : ORDENES, CO = grande ? ['x'] : CORTES;     // en pedidos grandes, menos variantes: que no se pare la página
      const sueltas = q => q.piezas.map(z => ({ L: z.girada ? z.a : z.l, A: z.girada ? z.l : z.a, p: z.p, fila: z.fila })), usadas = pl => pl.filter(q => q.piezas.length);
      // Vacía planchas nuevas en retales libres, y retales en huecos de lo demás, mientras baje el precio
      const afina = pl => {
        let l = [...pl].sort((a, b) => a.piezas.length - b.piezas.length);
        for (const q of [...l]) {
          const it = sueltas(q), otras = l.filter(x => x !== q), en = new Set(l.filter(x => x.retal).map(x => x.k)), libres = stock.filter(r => !en.has(r.k)), antes = precio(l); let gana = null;
          const mira = (abiertas, resto) => { for (const o of OR) for (const c of CO) { const r = empaquetar(it, 0, 0, tar.kerf, gira, o, c, abiertas); if (!r) continue; const n = [...resto, ...usadas(r)], t = precio(n); if (t < (gana?.t ?? antes) - 1e-6) gana = { t, n }; } };
          if (it.length <= 60) { mira(otras, []); if (!q.retal) { const ar = it.reduce((s, i) => s + i.L * i.A, 0), uno = [...libres].reverse().find(r => r.libres[0].l * r.libres[0].a >= ar && empaquetar(it, 0, 0, tar.kerf, gira, ORDENES[0], 'x', [r])); if (uno) mira([uno], otras); mira(libres.slice(0, 12), otras); } }
          if (gana) l = gana.n;
        }
        return l;
      };
      ponR(afina(base));
      const tope = grande ? [2, 8, 20] : [1, 2, 3, 4, 6, 8, 12, 20, 40];
      for (const orden of [stock, [...stock].reverse()]) for (const n of new Set(tope.map(t => Math.min(t, stock.length)))) for (const o of OR) for (const c of CORTES) for (const [L, A, eur, plazo] of formatos) {
        const r = empaquetar(m.items, L - refilo, A - refilo, tar.kerf, gira, o, c, orden.slice(0, n)); if (r) ponR(rebaja(usadas(r).map(q => (q.retal ? q : { ...q, formato: [L, A], eur, plazo }))));
      }
      ponR(afina(mejor.planchas)); mejor.planchas = [...mejor.planchas].sort((a, b) => !!b.retal - !!a.retal);        // primero los retales
    }
    const neto = m.items.reduce((s, i) => s + i.L * i.A, 0) / 1e6;
    if (!mejor) sal.push({ ...m, neto, error: true, no: m.items.filter(i => !formatos.some(([L, A]) => (i.L <= L - refilo && i.A <= A - refilo) || (gira && i.A <= L - refilo && i.L <= A - refilo))).map(i => i.p) });
    else { const m2 = mejor.planchas.reduce((s, p) => s + p.formato[0] * p.formato[1] / 1e6, 0); sal.push({ ...m, ...mejor, sinRetales, m2, neto, uso: neto / m2, coste: mejor.planchas.reduce((s, p) => s + p.eur, 0), formatos: formatosDe(mejor.planchas) }); }
  }
  let n = 0; for (const m of sal) for (const p of m.planchas || []) p.rot = p.retal ? `Retal R${p.retal.id}` : `Plancha ${p.num = ++n}`;                      // numeración corrida: la misma en plano, DXF y etiquetas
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
export function coste(mats, cants, herrajes, tar, nTal = 0, muebles = 1) {
  const dto = 1 - (tar.dto || 0) / 100;
  const sinPrecio = []; let tableros = 0, canto = 0, herr = 0, corte = 0, pegado = 0;
  for (const m of mats) if (m.error) sinPrecio.push(`${m.dec.nombre} ${m.grueso} mm`); else { tableros += m.coste * dto; corte += m.planchas.length * tar.cortePlancha; }
  for (const c of cants) if (c.coste == null) sinPrecio.push(`canto ${c.dec.nombre}`); else { canto += c.coste; if (!c.pegado) { if (tar.pegado != null) pegado += c.ml / (1 + tar.mermaCanto) * tar.pegado; else if (!sinPrecio.includes('pegado del canto')) sinPrecio.push('pegado del canto'); } }
  const h = Object.entries(herrajes).map(([k, n]) => { const pu = tar.herrajes[k.replace(/ \d+ mm$/, '')] ?? null; if (pu != null) herr += pu * n; return { nombre: k, n, pu }; });
  if (h.some(x => x.pu == null)) sinPrecio.push('herrajes');
  const s = { mecanizado: tar.taladro == null ? null : tar.taladro * nTal, montaje: tar.montaje == null ? null : tar.montaje * muebles, transporte: tar.transporte == null ? null : tar.transporte * muebles };
  for (const [k, v] of Object.entries(s)) if (v == null) sinPrecio.push(k);
  const base = tableros + canto + corte + pegado + herr + s.mecanizado + s.montaje + s.transporte, recargo = base * (tar.recargo || 0) / 100;
  return { tableros, canto, corte, pegado, herr, h, servicios: s, nTal, base, recargo, total: base + recargo, sinPrecio };
}
