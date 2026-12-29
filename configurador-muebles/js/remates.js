// Remates de un conjunto de armarios: un diseño más (`tipo: 'remates'`), con sus piezas, para que siga el mismo camino
// que un armario: despiece, corte conjunto, DXF y etiquetas. Las medidas las calcula la estancia (`conjuntoDe`). Sin DOM.
// Ejes como en modelo.js. x = 0 es el extremo izquierdo del conjunto y z = fondo es el plano de los frentes.
const n1 = v => Math.round(v * 10) / 10, lim = (v, a, b, d) => { v = Number(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
export const REMATE = { min: 30, max: 400, junta: 1.5, agarre: 60 };
export const esRemates = e => e?.tipo === 'remates';

/** Sobremedida para recortar en obra. Solo cambia U y V, que es lo que se corta; `pos` y `dim` siguen siendo el remate ya ajustado. */
export function conSobra(p, s, lados) {
  if (!(s > 0) || !lados.length) return p; p.sobra = Object.fromEntries(lados.map(l => [l, s])); for (const l of lados) p[l[0].toUpperCase()] = n1(p[l[0].toUpperCase()] + s);
  p.nombre += ` (+${String(s).replace('.', ',')} obra)`; return p;
}
export const textoSobra = s => (s > 0 ? `Los remates se cortan con ${String(s).replace('.', ',')} mm de más en el lado de la pared y en el del techo, para recortarlos en obra. El 3D los enseña ya ajustados. Ese canto va sin PVC.` : 'Los remates salen a la medida exacta, sin margen para recortar. Mide en obra el punto más ancho.');

/** `tramos`: [{ w, h, t, f }] de izquierda a derecha: ancho, alto del armario, hasta dónde llega el remate de arriba (0 = no lleva) y lo que sobresale el frente del cuerpo. */
export function sanearRemates(e, cat) {
  const mat = {}; for (const r of ['frente', 'cuerpo']) {
    const m = e.mat?.[r] || {}, d = cat.find(x => x.id === m.d) || cat[0], gs = Object.keys(d.gruesos).map(Number).filter(g => g >= 10 && g <= 30), l = gs.length ? gs : Object.keys(d.gruesos).map(Number), g = Number(m.g) || 19;
    mat[r] = { d: d.id, g: l.reduce((p, q) => (Math.abs(q - g) < Math.abs(p - g) ? q : p)) };
  }
  const tramos = (Array.isArray(e.tramos) ? e.tramos : []).slice(0, 60).map(t => { const h = n1(lim(t?.h, 100, 4500, 2000)), a = n1(lim(t?.t, 0, 4500, 0)); return { w: n1(lim(t?.w, 1, 6000, 1000)), h, t: a - h >= REMATE.min - .05 ? a : 0, f: n1(lim(t?.f, 0, 150, 21)) }; });
  if (!tramos.length) tramos.push({ w: 1000, h: 2000, t: 0, f: 21 });
  const lado = (q, t) => (Number(q?.w) > 0 ? { w: n1(lim(q.w, REMATE.min, REMATE.max, REMATE.min)), t: n1(lim(q.t, 100, 4500, t.h)) } : null);
  const o = { v: 1, tipo: 'remates', mat, tramos, izq: lado(e.izq, tramos[0]), der: lado(e.der, tramos.at(-1)) };
  o.ancho = n1(tramos.reduce((s, t) => s + t.w, 0) + (o.izq?.w || 0) + (o.der?.w || 0)); o.alto = Math.max(o.izq?.t || 0, o.der?.t || 0, ...tramos.map(t => t.t || 0)) || tramos[0].h; o.fondo = n1(Math.max(...tramos.map(t => t.f)) + REMATE.agarre);
  return o;
}
/** Parte un largo en trozos de `max` como mucho, a ser posible en las juntas entre armarios. */
export function partir(a, b, max, juntas = []) {
  const c = [a]; while (b - c.at(-1) > max + .01) { const x = c.at(-1), j = juntas.filter(q => q > x + 200 && q <= x + max && b - q > 200).at(-1); c.push(j ?? (b - x < 2 * max ? x + (b - x) / 2 : x + max)); } c.push(b); return c;
}
export function construirRemates(e, cat, ajustes = {}) {
  const piezas = [], avisos = [], herrajes = {}, W = e.ancho, H = e.alto, D = e.fondo, J = REMATE.junta, tf = e.mat.frente.g, tc = e.mat.cuerpo.g, sobra = Number.isFinite(ajustes.SOBRA) ? ajustes.SOBRA : 10, info = t => avisos.push({ nivel: 'info', t });
  const maxDe = r => { const d = cat.find(x => x.id === e.mat[r].d); return Math.max(...d.gruesos[e.mat[r].g].map(f => f[0])) - 30 - (r === 'frente' ? sobra : 0); }, mF = maxDe('frente'), mC = maxDe('cuerpo');
  const pieza = (id, rol, nombre, eje, pos, dim, cantos = []) => { const [u, v, g] = { x: [2, 1, 0], y: [0, 2, 1], z: [0, 1, 2] }[eje], p = { id, grupo: rol === 'frente' ? 'remate' : 'soporte', nombre, eje, pos, dim, rol, dec: e.mat[rol].d, grueso: dim[g], U: dim[u], V: dim[v], taladros: [], cantosTal: [], ranuras: [], cara: 1, cantos }; p.veta = p.U >= p.V ? 'u' : 'v'; p.kg = p.U * p.V * p.grueso * 1e-9 * cat.find(d => d.id === p.dec).densidad; piezas.push(p); herrajes['Tirafondo 4×30'] = (herrajes['Tirafondo 4×30'] || 0) + (rol === 'cuerpo' ? 2 * Math.ceil(Math.max(p.U, p.V) / 400) : 0); return p; };
  const x0 = e.izq?.w || 0, varios = (l, i) => (l.length > 2 ? ` ${i + 1}` : '');
  for (const [k, n, q, t, xr, xl, canto] of [['izq', 'izquierdo', e.izq, e.tramos[0], 0, x0 - tc, 'u1'], ['der', 'derecho', e.der, e.tramos.at(-1), W - (e.der?.w || 0) + J, W - (e.der?.w || 0), 'u0']]) if (q) {
    const l = partir(0, q.t, mF); for (let i = 0; i + 1 < l.length; i++) conSobra(pieza(`conj-${k}${l.length > 2 ? '-' + (i + 1) : ''}`, 'frente', `Remate ${n} del conjunto${varios(l, i)}`, 'z', [xr, l[i], D - tf], [q.w - J, l[i + 1] - l[i], tf], [canto]), sobra, [k === 'izq' ? 'u0' : 'u1', ...(i + 2 === l.length && q.t > t.h + .1 ? ['v1'] : [])]);
    const h = partir(0, Math.min(t.h, q.t), mC); for (let i = 0; i + 1 < h.length; i++) pieza(`conj-liston-${k}${h.length > 2 ? '-' + (i + 1) : ''}`, 'cuerpo', `Listón de remate ${n}${varios(h, i)}`, 'x', [xl, h[i], D - t.f - REMATE.agarre], [tc, h[i + 1] - h[i], t.f + REMATE.agarre - tf]);
  }
  // Arriba: los armarios seguidos con la misma altura comparten una sola pieza
  const seg = []; let x = x0; for (const t of e.tramos) { const s = seg.at(-1); if (t.t) { if (s && s.x1 === x && Math.abs(s.h - t.h) < .1 && Math.abs(s.t - t.t) < .1) { s.j.push(x); s.x1 = n1(x + t.w); s.f = Math.max(s.f, t.f); s.fm = Math.min(s.fm, t.f); } else seg.push({ x0: x, x1: n1(x + t.w), h: t.h, t: t.t, f: t.f, fm: t.f, j: [] }); } x = n1(x + t.w); }
  let n = 0, m = 0; const tot = seg.reduce((s, q) => s + partir(q.x0, q.x1, mF, q.j).length - 1, 0), totL = seg.reduce((s, q) => s + partir(q.x0, q.x1, mC).length - 1, 0);
  for (const q of seg) {
    const l = partir(q.x0, q.x1, mF, q.j); for (let i = 0; i + 1 < l.length; i++) { n++; conSobra(pieza(`conj-sup${tot > 1 ? '-' + n : ''}`, 'frente', `Remate superior del conjunto${tot > 1 ? ' ' + n : ''}`, 'z', [l[i], q.h + J, D - tf], [l[i + 1] - l[i], q.t - q.h - J, tf], ['v0']), sobra, ['v1']); }
    const h = partir(q.x0, q.x1, mC); for (let i = 0; i + 1 < h.length; i++) { m++; pieza(`conj-liston-sup${totL > 1 ? '-' + m : ''}`, 'cuerpo', `Listón de remate superior${totL > 1 ? ' ' + m : ''}`, 'y', [h[i], q.h, D - q.f - REMATE.agarre], [h[i + 1] - h[i], tc, q.f + REMATE.agarre - tf]); }
  }
  if (!piezas.length) avisos.push({ nivel: 'error', t: 'Este conjunto se ha quedado sin remates: no hay hueco que tapar.' }); if (tf >= REMATE.agarre - 10) avisos.push({ nivel: 'error', t: 'El tablero del remate es demasiado grueso.' });
  info(textoSobra(sobra));
  return { piezas, avisos, herrajes, accesorios: [], huecos: [], cotas: [], W, H, D, veta: {}, kg: piezas.reduce((s, p) => s + p.kg, 0) };
}
