// =====================================================================
//  MODELO PARAMÉTRICO DEL ARMARIO (sin DOM: se prueba con node --test)
//
//  Ejes (mm): X = ancho (0 izquierda), Y = alto (0 suelo), Z = fondo
//  (0 pared, crece hacia el frente).
//
//  Cada pieza es una caja: pos (esquina mínima), dim y eje (el del grueso).
//  Sobre su cara se usan dos coordenadas (u, v), siempre las mismas:
//     eje x (laterales, divisiones)  u = Z   v = Y
//     eje y (base, techo, baldas)    u = X   v = Z
//     eje z (frentes, traseras)      u = X   v = Y
//  Los cantos se llaman u0, u1, v0, v1 (el lado en u=0, u=máximo, etc.).
//  Las medidas son ACABADAS (con el canto ya pegado).
// =====================================================================

export const EJES = { x: { u: 2, v: 1, g: 0 }, y: { u: 0, v: 2, g: 1 }, z: { u: 0, v: 1, g: 2 } };
export const ROLES = {
  cuerpo: 'Laterales y divisiones', horizontal: 'Base y techo', balda: 'Baldas',
  frente: 'Puertas y frentes', trasera: 'Trasera y fondos', cajon: 'Cajones (caja)',
};
// Veta por defecto de cada grupo: 'u' o 'v' (ver tabla de ejes)
export const GRUPOS = {
  lateral: { nombre: 'Laterales', rol: 'cuerpo', veta: 'v', cantos: ['u1'] },
  division: { nombre: 'Divisiones', rol: 'cuerpo', veta: 'v', cantos: ['u1'] },
  horizontal: { nombre: 'Base y techo', rol: 'horizontal', veta: 'u', cantos: ['v1'] },
  balda: { nombre: 'Baldas', rol: 'balda', veta: 'u', cantos: ['v1'] },
  puerta: { nombre: 'Puertas', rol: 'frente', veta: 'v', cantos: ['u0', 'u1', 'v0', 'v1'] },
  frente: { nombre: 'Frentes de cajón', rol: 'frente', veta: 'v', cantos: ['u0', 'u1', 'v0', 'v1'] },
  zocalo: { nombre: 'Zócalo', rol: 'frente', veta: 'u', cantos: [] },
  soporte: { nombre: 'Refuerzos y suplementos', rol: 'cuerpo', veta: null, cantos: [] },
  trasera: { nombre: 'Trasera', rol: 'trasera', veta: 'v', cantos: [] },
  cajon: { nombre: 'Cajas de cajón', rol: 'cajon', veta: 'u', cantos: ['v1'] },
  fondo: { nombre: 'Fondos de cajón', rol: 'trasera', veta: 'u', cantos: [] },
};

export const TECNICA = {
  HOLGURA: 3,            // separación entre frentes
  RANURA_PROF: 8, RANURA_ATRAS: 10, RANURA_HOLGURA: 0.5,
  GUIA_LADO: 13,         // hueco por lado de una guía de bolas estándar
  GUIAS: [250, 300, 350, 400, 450, 500, 550, 600],
  PASO: 32,              // sistema 32
  LINEA_HERRAJE: 37, LINEA_SOPORTE: 69,
  RETRANQUEO_BALDA: 5, HOLGURA_BALDA: 1,
  CAZOLETA_D: 35, CAZOLETA_PROF: 13, CAZOLETA_EJE: 22.5, BISAGRA_EXTREMO: 100,
  GUIA_1: 37, GUIA_2: 224, TIRADOR: 128, UNERO: 28,  // UNERO: hueco para meter los dedos sobre un cajón interior sin tirador
};
export const LIMITES = { ancho: [250, 6000], alto: [300, 2800], fondo: [200, 1000], zocalo: [0, 300], columnas: 8, secciones: 8, anchoCol: 150 };

export const UNIONES = {
  confirmat: { nombre: 'Tornillo confirmat 7×50', nota: 'La cabeza queda vista por fuera (admite tapón).' },
  excentrica: { nombre: 'Excéntrica Ø15 + espiga Ø8', nota: 'Unión oculta y desmontable.' },
  tirafondo: { nombre: 'Tirafondo 4×50', nota: 'La cabeza queda vista por fuera.' },
};

export const mm = v => Math.round(v * 10) / 10;
const lim = (v, [a, b], d) => { v = Number(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : d; };
const uno = (v, ops, d) => (ops.includes(v) ? v : d);

export const porDefecto = () => ({
  v: 1, ancho: 1580, alto: 2080, fondo: 600, techo: 'entre',
  zocalo: { alto: 80, tipo: 'lateral', retranqueo: 40 },
  trasera: 'ranura', union: 'confirmat', tirador: 'barra',
  mat: {
    cuerpo: { d: 'blanco-soft-3', g: 19 }, horizontal: { d: 'blanco-soft-3', g: 19 }, balda: { d: 'blanco-soft-3', g: 19 },
    frente: { d: 'roble-estai', g: 19 }, trasera: { d: 'blanco-soft-3', g: 10 }, cajon: { d: 'blanco-soft-3', g: 16 },
  },
  veta: {}, cantos: {}, piezas: {},
  columnas: [
    { ancho: null, puerta: 'doble', secciones: [{ t: 'cajones', n: 2, alto: 400, ext: false }, { t: 'barra', alto: null }, { t: 'vacio', alto: 300 }] },
    { ancho: null, puerta: 'doble', secciones: [{ t: 'cajones', n: 3, alto: 600, ext: true }, { t: 'baldas', n: 4, alto: null, fijas: false }] },
  ],
});

// Lo que llega de un enlace o un archivo no es de fiar: se reconstruye campo a campo.
export function sanear(e, catalogo) {
  const b = porDefecto(); e = e && typeof e === 'object' ? e : {};
  const o = { v: 1 };
  for (const k of ['ancho', 'alto', 'fondo']) o[k] = lim(e[k], LIMITES[k], b[k]);
  o.techo = uno(e.techo, ['entre', 'sobre'], b.techo);
  o.zocalo = {
    alto: lim(e.zocalo?.alto, LIMITES.zocalo, b.zocalo.alto), tipo: uno(e.zocalo?.tipo, ['lateral', 'patas'], b.zocalo.tipo),
    retranqueo: lim(e.zocalo?.retranqueo, [0, 100], b.zocalo.retranqueo),
  };
  o.trasera = uno(e.trasera, ['ranura', 'superpuesta', 'sin'], b.trasera);
  o.union = uno(e.union, Object.keys(UNIONES), b.union);
  o.tirador = uno(e.tirador, ['barra', 'push'], b.tirador);
  o.mat = {};
  for (const r of Object.keys(ROLES)) {
    const m = e.mat?.[r] || b.mat[r];
    const dec = catalogo.find(x => x.id === m.d) || catalogo.find(x => x.id === b.mat[r].d) || catalogo[0];
    const gs = Object.keys(dec.gruesos).map(Number), g = Number(m.g);
    o.mat[r] = { d: dec.id, g: gs.includes(g) ? g : gs.reduce((p, q) => (Math.abs(q - (g || 19)) < Math.abs(p - (g || 19)) ? q : p)) };
  }
  const lados = v => (Array.isArray(v) ? ['u0', 'u1', 'v0', 'v1'].filter(x => v.includes(x)) : undefined);
  o.veta = {}; o.cantos = {}; o.piezas = {};
  for (const g of Object.keys(GRUPOS)) {
    if (['u', 'v'].includes(e.veta?.[g])) o.veta[g] = e.veta[g];
    const c = lados(e.cantos?.[g]); if (c) o.cantos[g] = c;
  }
  for (const [k, p] of Object.entries(e.piezas || {}).slice(0, 400)) {
    if (!/^[a-z0-9-]{1,40}$/.test(k) || !p || typeof p !== 'object') continue;
    const q = {}; if (['u', 'v'].includes(p.veta)) q.veta = p.veta;
    const c = lados(p.cantos); if (c) q.cantos = c;
    if (Object.keys(q).length) o.piezas[k] = q;
  }
  const cols = Array.isArray(e.columnas) && e.columnas.length ? e.columnas.slice(0, LIMITES.columnas) : b.columnas;
  o.columnas = cols.map(c => ({
    ancho: c?.ancho == null || c.ancho === '' ? null : lim(c.ancho, [LIMITES.anchoCol, 3000], null),
    puerta: uno(c?.puerta, ['ninguna', 'izquierda', 'derecha', 'doble'], 'ninguna'),
    secciones: (Array.isArray(c?.secciones) && c.secciones.length ? c.secciones.slice(0, LIMITES.secciones) : [{ t: 'vacio' }]).map(s => {
      const t = uno(s?.t, ['vacio', 'baldas', 'cajones', 'barra'], 'vacio');
      const r = { t, alto: s?.alto == null || s.alto === '' ? null : lim(s.alto, [60, 2700], null) };
      if (t === 'baldas') { r.n = Math.round(lim(s.n, [1, 12], 3)); r.fijas = !!s.fijas; }
      if (t === 'cajones') { r.n = Math.round(lim(s.n, [1, 8], 3)); r.ext = !!s.ext; }
      return r;
    }),
  }));
  return o;
}

// Reparte un total entre valores fijos y automáticos (null). Devuelve null si no cabe.
export function repartir(valores, total, minimo) {
  const fijos = valores.reduce((s, v) => s + (v ?? 0), 0), autos = valores.filter(v => v == null).length;
  if (!autos) return Math.abs(fijos - total) < 0.05 ? { v: [...valores] } : { v: valores.map(v => v * total / fijos), ajustado: true };
  const r = (total - fijos) / autos;
  if (r < minimo) return null;
  return { v: valores.map(v => v ?? r) };
}

export function construir(e, catalogo, ajustes = {}) {
  const C = { ...TECNICA }; for (const k in C) if (Number.isFinite(ajustes[k])) C[k] = ajustes[k];   // medidas de herraje del taller
  const piezas = [], avisos = [], herrajes = {}, accesorios = [], huecos = [];
  const pon = nivel => t => avisos.push({ nivel, t: t.replace(/(\d)\.(\d+)(?= mm)/g, '$1,$2') }), error = pon('error'), aviso = pon('aviso'), info = pon('info');
  const herraje = (k, n) => { herrajes[k] = (herrajes[k] || 0) + n; };
  const dec = r => catalogo.find(d => d.id === e.mat[r].d);
  const g = Object.fromEntries(Object.keys(ROLES).map(r => [r, e.mat[r].g]));

  const pieza = (id, grupo, nombre, eje, pos, dim, extra = {}) => {
    const G = GRUPOS[grupo], rol = extra.rol || G.rol, ax = EJES[eje];
    const p = { id, grupo, nombre, eje, pos, dim, rol, dec: e.mat[rol].d, grueso: dim[ax.g], U: dim[ax.u], V: dim[ax.v], taladros: [], cantosTal: [], ranuras: [], ...extra };
    const ov = e.piezas[id] || {};
    const vg = e.veta[grupo] || G.veta || (p.U >= p.V ? 'u' : 'v');
    p.veta = ov.veta || vg;
    p.cantos = [...(ov.cantos || e.cantos[grupo] || extra.cantosDef || G.cantos)];
    if (p.U <= 0 || p.V <= 0) { error(`${nombre}: no cabe con estas medidas.`); return p; }
    piezas.push(p); return p;
  };

  // --- Medidas generales ---
  const { ancho: W, alto: H, fondo: D } = e, Z0 = e.zocalo.alto;
  const hayFrentes = e.columnas.some(c => c.puerta !== 'ninguna' || c.secciones.some(s => s.t === 'cajones' && s.ext));
  const tc = g.cuerpo, th = g.horizontal, tb = g.balda, tf = g.frente, tt = g.trasera;
  const zAtras = e.trasera === 'superpuesta' ? tt : 0;          // donde empieza el cuerpo
  const zFrente = D - (hayFrentes ? tf + 2 : 0);                // canto delantero del cuerpo (2 mm de tope/holgura)
  const zInt = e.trasera === 'ranura' ? C.RANURA_ATRAS + tt + 1 : zAtras; // fondo útil: por detrás está la trasera
  const Dc = zFrente - zAtras, Di = zFrente - zInt;
  const sobre = e.techo === 'sobre';
  const yLat = Z0 > 0 && e.zocalo.tipo === 'patas' ? Z0 : 0;
  const hLat = H - yLat - (sobre ? th : 0);
  const y0 = Z0 + th, y1 = H - th;                              // interior: de la base al techo
  const res = { piezas, avisos, herrajes, accesorios, huecos, W, H, D, Z0, zFrente, zInt, Di, y0, y1, veta: {} };
  if (Di < 120) { error('El fondo útil es menor de 120 mm.'); return res; }
  if (y1 - y0 < 150) { error('No queda altura interior.'); return res; }

  const izq = pieza('lat-i', 'lateral', 'Lateral izquierdo', 'x', [0, yLat, zAtras], [tc, hLat, Dc], { cara: 1 });
  const der = pieza('lat-d', 'lateral', 'Lateral derecho', 'x', [W - tc, yLat, zAtras], [tc, hLat, Dc], { cara: -1 });
  const base = pieza('base', 'horizontal', 'Base', 'y', [tc, Z0, zAtras], [W - 2 * tc, th, Dc], { cara: 1 });
  const techo = pieza('techo', 'horizontal', 'Techo', 'y', sobre ? [0, H - th, zAtras] : [tc, H - th, zAtras], [sobre ? W : W - 2 * tc, th, Dc],
    { cara: -1, cantosDef: sobre ? ['u0', 'u1', 'v1'] : undefined });

  // --- Uniones -------------------------------------------------------
  // host: pieza atravesada o que recibe el perno; guest: pieza que apoya de canto en ella.
  const aUV = (p, w) => { const a = EJES[p.eje]; return [w[a.u] - p.pos[a.u], w[a.v] - p.pos[a.v]]; };
  const taladro = (p, w, d, prof, cara, tipo) => { const [u, v] = aUV(p, w); p.taladros.push({ u, v, d, prof: Math.min(prof, p.grueso), cara, tipo, pasante: prof >= p.grueso }); };
  const posiciones = (a, b, margen) => {
    const L = b - a; if (L < 2.4 * margen) return L < 60 ? [a + L / 2] : [a + L / 4, b - L / 4];
    const n = Math.max(1, Math.ceil((L - 2 * margen) / 320));
    return Array.from({ length: n + 1 }, (_, i) => a + margen + i * (L - 2 * margen) / n);
  };
  function unir(host, guest, eje, tipo = e.union, desfase = 0) {              // eje: a lo largo de cuál se reparten los tornillos ('z' | 'y')
    const hg = EJES[host.eje].g, gg = EJES[guest.eje].g, k = eje === 'z' ? 2 : 1;
    const lado1 = guest.pos[hg] + guest.dim[hg] <= host.pos[hg] + 0.01;   // el invitado queda en el lado negativo del host
    const a = Math.max(host.pos[k], guest.pos[k]), b = Math.min(host.pos[k] + host.dim[k], guest.pos[k] + guest.dim[k]);
    const carin = lado1 ? -1 : 1;                                // cara del host que toca al invitado
    const ladoG = (EJES[guest.eje].u === hg ? 'u' : 'v') + (lado1 ? '1' : '0');
    const mitad = guest.pos[gg] + guest.dim[gg] / 2;
    const canto = (s, d, prof, t) => guest.cantosTal.push({ lado: ladoG, s: s - guest.pos[k], d, prof, tipo: t });
    for (const s0 of posiciones(a, b, 50)) {
      const s = s0 + (s0 < (a + b) / 2 ? desfase : -desfase);
      const w = [0, 0, 0]; w[hg] = 0; w[gg] = mitad; w[k] = s;
      if (tipo === 'excentrica') {
        const s2 = s + (s < (a + b) / 2 ? 32 : -32), w2 = [...w]; w2[k] = s2;
        taladro(host, w, 5, 11, carin, 'perno'); canto(s, 8, 34, 'perno');
        const wc = [...w]; wc[hg] = lado1 ? host.pos[hg] - 34 : host.pos[hg] + host.dim[hg] + 34;
        taladro(guest, wc, 15, guest.grueso >= 19 ? 14 : 12.5, guest.pos[1] > H / 2 && guest.eje === 'y' ? 1 : -1, 'excéntrica');
        herraje('Excéntrica Ø15 + perno', 1);
        if (b - a > 100) { taladro(host, w2, 8, 11, carin, 'espiga'); canto(s2, 8, 24, 'espiga'); herraje('Espiga Ø8×30', 1); }
      } else {
        const conf = tipo === 'confirmat';
        taladro(host, w, conf ? 7 : 4.5, 99, -carin, conf ? 'confirmat' : 'tirafondo');
        canto(s, conf ? 5 : 3, Math.max(10, 52 - host.grueso), conf ? 'confirmat' : 'tirafondo');
        herraje(conf ? 'Tornillo confirmat 7×50' : 'Tirafondo 4×50', 1);
      }
    }
    if (tipo !== 'tirafondo' && guest.grueso < 16) error(`${guest.nombre}: con ${guest.grueso} mm de grueso no se puede taladrar el canto para ${tipo === 'confirmat' ? 'confirmat' : 'excéntrica'} (mínimo 16 mm).`);
    if (tipo === 'tirafondo' && guest.grueso < 16) aviso(`${guest.nombre}: atornillar en canto de ${guest.grueso} mm tiende a reventar el tablero.`);
  }
  for (const l of [izq, der]) unir(l, base, 'z');
  if (sobre) for (const l of [izq, der]) unir(techo, l, 'z'); else for (const l of [izq, der]) unir(l, techo, 'z');

  // --- Columnas --------------------------------------------------------
  const nc = e.columnas.length, util = W - 2 * tc - (nc - 1) * tc;
  const rep = repartir(e.columnas.map(c => c.ancho), util, LIMITES.anchoCol);
  if (!rep || rep.v.some(v => v < LIMITES.anchoCol - 0.01)) { error('Las columnas no caben en el ancho total. Reduce alguna medida fija o quita una columna.'); return res; }
  if (rep.ajustado) aviso('Todas las columnas tienen ancho fijo y no suman el ancho interior: se han escalado. Deja al menos una en automático.');
  const xs = []; { let x = tc; for (const w of rep.v) { xs.push([x, x + w]); x += w + tc; } }
  const divs = [];
  for (let i = 0; i < nc - 1; i++) {
    const dv = pieza(`div-${i + 1}`, 'division', `División ${i + 1}`, 'x', [xs[i][1], y0, zInt], [tc, y1 - y0, Di], { cara: 1 });
    unir(base, dv, 'z'); unir(techo, dv, 'z'); divs.push(dv);
  }

  // --- Zócalo -----------------------------------------------------------
  if (Z0 > 0) {
    const zz = zFrente - e.zocalo.retranqueo - tf;
    if (e.zocalo.tipo === 'lateral') {
      const z1 = pieza('zocalo', 'zocalo', 'Zócalo', 'z', [tc, 0, zz], [W - 2 * tc, Z0, tf], { cara: 1 });
      const z2 = pieza('zocalo-t', 'soporte', 'Travesaño trasero', 'z', [tc, 0, zAtras + 40], [W - 2 * tc, Z0, tc], { cara: 1 });
      if (Z0 >= 40) for (const l of [izq, der]) for (const zc of [z1, z2]) if (zc.grueso >= 16) unir(l, zc, 'y');
      for (const [i, dv] of divs.entries()) {
        const a = zAtras + 40 + tc;
        if (zz - a > 50) { pieza(`apoyo-${i + 1}`, 'soporte', `Apoyo bajo división ${i + 1}`, 'x', [dv.pos[0], 0, a], [tc, Z0, zz - a], { cara: 1 }); herraje('Tirafondo 4×50', 4); }
      }
    } else {
      pieza('zocalo', 'zocalo', 'Zócalo', 'z', [0, 3, zz], [W, Z0 - 5, tf], { cara: 1, cantosDef: ['u0', 'u1'] });
      const filas = [40, W - 40, ...divs.map(d => d.pos[0] + tc / 2)].sort((a, b) => a - b);
      for (let i = 0; i < filas.length - 1; i++) if (filas[i + 1] - filas[i] > 800) filas.splice(i + 1, 0, (filas[i] + filas[i + 1]) / 2);
      for (const x of filas) for (const z of [zAtras + 60, zz - 40]) accesorios.push({ t: 'pata', x, y: 0, z, alto: Z0 });
      herraje('Pata regulable', filas.length * 2); herraje('Pinza de zócalo', filas.length);
      if (Z0 < 60 || Z0 > 200) aviso(`Zócalo de ${Z0} mm sobre patas: lo habitual en patas regulables es de 60 a 200 mm. Comprueba que existe esa altura.`);
    }
  }

  // --- Interior ------------------------------------------------------
  const yRed = y => Z0 + Math.round((y - Z0) / C.PASO) * C.PASO;   // posición en la retícula de 32, común a todo el mueble
  const fijas = [];                                                 // [columna, y centro]
  const guiaPara = z => [...C.GUIAS].reverse().find(l => l <= z);

  e.columnas.forEach((c, ci) => {
    const [xa, xb] = xs[ci], w = xb - xa, n = ci + 1;
    const pi = ci === 0 ? izq : divs[ci - 1], pd = ci === nc - 1 ? der : divs[ci];
    const libre = y1 - y0 - (c.secciones.length - 1) * tb;
    const rs = repartir(c.secciones.map(s => s.alto), libre, 60);
    if (!rs) { error(`Columna ${n}: las secciones no caben en ${mm(libre)} mm de altura libre.`); return; }
    if (rs.ajustado) aviso(`Columna ${n}: todas las alturas son fijas y no suman ${mm(libre)} mm; se han escalado. Deja una en automático.`);

    const fijar = (id, nombre, y) => {
      const p = pieza(id, 'balda', nombre, 'y', [xa, y, zInt], [w, tb, Di], { cara: 1, fija: true, luz: w });
      for (const [host, otra] of [[pi, ci - 1], [pd, ci + 1]]) {
        // En una división no se puede atornillar por las dos caras a la misma altura: el segundo tornillo no tendría acceso.
        const interior = host !== izq && host !== der;
        const choca = interior && fijas.some(f => f.c === otra && Math.abs(f.y - (y + tb / 2)) < tb + 10);
        unir(host, p, 'z', choca ? 'excentrica' : e.union, choca ? 64 : 0);   // desfasada para no coincidir con la de enfrente
        if (choca && e.union !== 'excentrica' && !res.mixta) { res.mixta = true; info('Hay baldas fijas a la misma altura a ambos lados de una división: ahí no hay acceso para el segundo tornillo, así que esas uniones pasan a excéntrica.'); }
      }
      fijas.push({ c: ci, y: y + tb / 2 });
      return p;
    };

    // límites de cada sección
    let y = y0; const secs = c.secciones.map((s, i) => { const r = { ...s, i, a: y, b: y + rs.v[i] }; y = r.b + tb; return r; });
    secs.forEach((s, i) => { if (i < secs.length - 1) fijar(`c${n}-f${i + 1}`, `Balda fija C${n}.${i + 1}`, s.b); huecos.push({ c: ci, s: i, x: [xa, xb], y: [s.a, s.b] }); });

    const conPuerta = c.puerta !== 'ninguna';
    const xF = [ci === 0 ? 0 : xa - tc / 2, ci === nc - 1 ? W : xb + tc / 2];    // ancho que cubren los frentes
    const yF = i => [i[0] === 0 ? Z0 : secs[i[0]].a - tb / 2, i[1] === secs.length - 1 ? H : secs[i[1]].b + tb / 2];

    for (const s of secs) {
      const h = s.b - s.a, id = `c${n}-s${s.i + 1}`;
      if (s.t === 'baldas') {
        const paso = (h - s.n * tb) / (s.n + 1);
        if (paso < 40) { error(`Columna ${n}: ${s.n} baldas no caben en ${mm(h)} mm.`); continue; }
        for (let k = 0; k < s.n; k++) {
          let yb = s.a + paso * (k + 1) + tb * k;
          if (s.fijas) { fijar(`${id}-b${k + 1}`, `Balda fija C${n}.${s.i + 1}.${k + 1}`, yb); continue; }
          const yp = yRed(yb - 2.5); yb = yp + 2.5;                 // apoya sobre el soporte Ø5
          pieza(`${id}-b${k + 1}`, 'balda', `Balda regulable C${n}.${s.i + 1}.${k + 1}`, 'y', [xa + C.HOLGURA_BALDA, yb, zInt + 2], [w - 2 * C.HOLGURA_BALDA, tb, Di - 2 - C.RETRANQUEO_BALDA], { cara: 1, luz: w });
          for (const [host, cara] of [[pi, 1], [pd, -1]]) for (const zs of [zFrente - C.LINEA_SOPORTE, zInt + C.LINEA_HERRAJE])
            for (let q = -2; q <= 2; q++) { const yq = yp + q * C.PASO; if (yq > s.a + 20 && yq < s.b - 20) taladro(host, [0, yq, zs], 5, 11, cara, 'soporte'); }
          herraje('Soporte de balda Ø5', 4);
        }
      }
      if (s.t === 'barra') {
        const yb = s.b - 60; accesorios.push({ t: 'barra', x: [xa, xb], y: yb, z: (zInt + zFrente) / 2 });
        herraje('Barra de colgar + 2 soportes', 1);
        if (Di < 530) aviso(`Columna ${n}: el fondo útil es de ${mm(Di)} mm. Una percha necesita unos 550 mm; la ropa rozará la puerta.`);
        if (h < 900) aviso(`Columna ${n}: ${mm(h)} mm de altura para colgar es poco (camisas ≈ 1000 mm, prendas largas ≈ 1500 mm).`);
        if (w > 1000) aviso(`Columna ${n}: una barra de ${mm(w)} mm necesita soporte central.`);
      }
      if (s.t === 'cajones') {
        const paso = h / s.n; let xa2 = xa, xb2 = xb, hi = pi, hd = pd;
        const dentro = !s.ext, tg = g.cajon;
        const L = guiaPara(Di - 10 - (dentro ? tf + 5 : 0));
        if (!L) { error(`Columna ${n}: no hay fondo para guías de cajón (mínimo 250 mm).`); continue; }
        if (paso < 90) { error(`Columna ${n}: cajones de ${mm(paso)} mm de alto son demasiado bajos (mínimo 90 mm).`); continue; }
        const zc = zFrente - (dentro ? tf + 5 : 0);                // cara delantera de la caja
        if (dentro && conPuerta) {                                  // suplementos: el cajón debe librar la puerta y las bisagras
          hi = pieza(`${id}-sup-i`, 'soporte', `Suplemento cajones C${n} izq.`, 'x', [xa, s.a, zc - L], [tc, h, L], { cara: 1 });
          hd = pieza(`${id}-sup-d`, 'soporte', `Suplemento cajones C${n} der.`, 'x', [xb - tc, s.a, zc - L], [tc, h, L], { cara: -1 });
          xa2 += tc; xb2 -= tc; herraje('Tirafondo 4×30', 8);
        }
        const bw = xb2 - xa2 - 2 * C.GUIA_LADO, bx = xa2 + C.GUIA_LADO;
        if (bw < 120) { error(`Columna ${n}: demasiado estrecha para cajones.`); continue; }
        const bh = Math.min(250, paso - 45);
        for (let k = 0; k < s.n; k++) {
          const yk = s.a + k * paso, by = yk + 20, idk = `${id}-k${k + 1}`, nom = `C${n}.${s.i + 1}.${k + 1}`, m = { movil: idk };
          const cl = [0, 1].map(q => pieza(`${idk}-l${q}`, 'cajon', `Cajón ${nom} costado`, 'x', [q ? bx + bw - tg : bx, by, zc - L], [tg, bh, L], { ...m, cara: q ? -1 : 1 }));
          const ct = [0, 1].map(q => pieza(`${idk}-t${q}`, 'cajon', `Cajón ${nom} ${q ? 'delantera' : 'trasera'}`, 'z', [bx + tg, by, q ? zc - tg : zc - L], [bw - 2 * tg, bh, tg], { ...m, cara: q ? -1 : 1 }));
          for (const l of cl) for (const t of ct) unir(l, t, 'y', 'tirafondo');
          pieza(`${idk}-fondo`, 'fondo', `Cajón ${nom} fondo`, 'y', [bx + tg - 5.5, by + 10, zc - L + tg - 5.5], [bw - 2 * tg + 11, tt, L - 2 * tg + 11], { ...m, cara: 1 });
          for (const p of [...cl, ...ct]) p.ranuras.push({ a: 'u', pos: 10, ancho: tt + C.RANURA_HOLGURA, prof: 6, cara: p.cara });
          const yg = Math.min(by + bh - 25, Math.max(by + 25, yRed(by + bh / 2)));
          for (const [host, cara] of [[hi, 1], [hd, -1]]) for (const dz of [C.GUIA_1, C.GUIA_1 + Math.min(C.GUIA_2, Math.floor((L - C.GUIA_1 - 30) / C.PASO) * C.PASO)]) taladro(host, [0, yg, zc - dz], 5, 11, cara, 'guía');
          herraje(`Juego de guías de bolas ${L} mm`, 1);
          if (s.ext) {
            const [ya, yb] = yF([s.i, s.i]), hf = (yb - ya) / s.n;
            const f = pieza(`${idk}-frente`, 'frente', `Frente cajón ${nom}`, 'z', [xF[0] + 1.5, ya + k * hf + 1.5, zFrente + 2], [xF[1] - xF[0] - 3, hf - 3, tf], { ...m, cara: 1, rol: 'frente' });
            tirador(f, 'cajon');
          } else {
            const f = pieza(`${idk}-frente`, 'frente', `Frente cajón ${nom}`, 'z', [xa2 + 2, yk + 2, zc], [xb2 - xa2 - 4, paso - 4 - (conPuerta ? C.UNERO : 0), tf], { ...m, cara: 1 });
            if (!conPuerta) tirador(f, 'cajon');                   // tras una puerta el tirador chocaría: se abre por el hueco superior
          }
          herraje('Tirafondo 4×30', 4);
        }
      }
    }

    // --- Puertas: cubren tramos seguidos de secciones que no llevan cajones exteriores ---
    if (conPuerta) {
      const tramos = []; let ini = null;
      secs.forEach((s, i) => { const ext = s.t === 'cajones' && s.ext; if (!ext && ini === null) ini = i; if (ext && ini !== null) { tramos.push([ini, i - 1]); ini = null; } });
      if (ini !== null) tramos.push([ini, secs.length - 1]);
      tramos.forEach((t, ti) => {
        const [ya, yb] = yF(t), hp = yb - ya - 3, wt = xF[1] - xF[0];
        const hojas = c.puerta === 'doble' ? [['izquierda', 0, wt / 2], ['derecha', wt / 2, wt / 2]] : [[c.puerta, 0, wt]];
        for (const [mano, dx, wh] of hojas) {
          const p = pieza(`c${n}-p${ti + 1}-${mano[0]}`, 'puerta', `Puerta C${n}${tramos.length > 1 ? '.' + (ti + 1) : ''} ${mano}`, 'z', [xF[0] + dx + 1.5, ya + 1.5, zFrente + 2], [wh - 3, hp, tf], { cara: -1, bisagra: mano });
          if (p.U <= 0) continue;
          const kg = p.U * p.V * tf * 1e-9 * dec('frente').densidad; p.kg = kg;
          let nb = hp <= 900 ? 2 : hp <= 1600 ? 3 : hp <= 2000 ? 4 : 5;
          while (nb < 6 && kg > [0, 0, 6, 12, 17, 22, 27][nb]) nb++;
          const host = mano === 'izquierda' ? pi : pd, cara = mano === 'izquierda' ? 1 : -1;
          const obst = fijas.filter(f => f.c === ci).map(f => f.y);
          for (let q = 0; q < nb; q++) {
            const ideal = p.pos[1] + C.BISAGRA_EXTREMO + q * (hp - 2 * C.BISAGRA_EXTREMO) / (nb - 1);
            // base de bisagra en la retícula de 32 y apartada de las baldas fijas
            const cand = [0, 1, -1, 2, -2, 3, -3, 4, -4].map(o => yRed(ideal) + 16 + o * 32).filter(yy => yy > p.pos[1] + 50 && yy < p.pos[1] + hp - 50 && obst.every(f => Math.abs(f - yy) > 45));
            const yy = cand.sort((A, B) => Math.abs(A - ideal) - Math.abs(B - ideal))[0];
            if (yy === undefined) { error(`${p.nombre}: no hay sitio para una bisagra.`); continue; }
            const xz = mano === 'izquierda' ? p.pos[0] + C.CAZOLETA_EJE : p.pos[0] + p.U - C.CAZOLETA_EJE;
            taladro(p, [xz, yy, 0], C.CAZOLETA_D, C.CAZOLETA_PROF, -1, 'cazoleta');
            for (const o of [-16, 16]) taladro(host, [0, yy + o, zFrente - C.LINEA_HERRAJE], 5, 11, cara, 'base bisagra');
          }
          herraje(host === izq || host === der ? 'Bisagra cazoleta Ø35, recta' : 'Bisagra cazoleta Ø35, acodada (media)', nb);
          tirador(p, mano);
          if (tf < 16) error(`${p.nombre}: la cazoleta necesita 13 mm de profundidad; usa un frente de 16 mm o más.`);
          if (p.U > 600) aviso(`${p.nombre}: ${mm(p.U)} mm de ancho. Por encima de 600 mm la puerta tiende a caer; mejor doble.`);
          if (hp > 2000) aviso(`${p.nombre}: ${mm(hp)} mm de alto. Con más de 2 m conviene poner tensor para que no se alabee.`);
        }
      });
    }
  });

  function tirador(p, donde) {
    if (e.tirador === 'push') { herraje('Expulsor (push)', 1); return; }
    const cx = p.pos[0] + p.U / 2, r = C.TIRADOR / 2; let pts;
    if (donde === 'cajon') { const y = p.pos[1] + p.V / 2; pts = p.U > 200 ? [[cx - r, y], [cx + r, y]] : [[cx, y]]; } else {
      const x = donde === 'izquierda' ? p.pos[0] + p.U - 40 : p.pos[0] + 40;
      const y = p.V > 300 ? Math.min(p.pos[1] + p.V - 100, Math.max(p.pos[1] + 100, 1050)) : p.pos[1] + p.V / 2;
      pts = [[x, y - r], [x, y + r]];
    }
    for (const [x, y] of pts) taladro(p, [x, y, 0], 5, 99, 1, 'tirador');
    accesorios.push({ t: 'tirador', pts, z: p.pos[2] + p.dim[2], movil: p.movil, puerta: p.id }); herraje('Tirador', 1);
  }

  // --- Trasera ---------------------------------------------------------
  // Si no cabe entera en ninguna plancha se parte por el eje de las divisiones, donde la junta queda tapada y apoyada.
  if (e.trasera !== 'sin') {
    const ran = e.trasera === 'ranura', pr = C.RANURA_PROF - 0.5;
    const [ax, bx, ay, by] = ran ? [tc - pr, W - tc + pr, y0 - pr, y1 + pr] : [1, W - 1, Z0 + 1, H - 1];
    const veta = e.veta.trasera || GRUPOS.trasera.veta, alto = by - ay;
    const cabe = w => dec('trasera').gruesos[tt].some(([L, A]) => (!(dec('trasera').veta && veta === 'v') && w <= L - 20 && alto <= A - 20) || (!(dec('trasera').veta && veta === 'u') && alto <= L - 20 && w <= A - 20));
    const cortes = [ax], ejes = [...divs.map(d => d.pos[0] + tc / 2), bx];
    ejes.forEach((x, i) => { if (i < ejes.length - 1 && !cabe(ejes[i + 1] - cortes.at(-1))) cortes.push(x); });
    cortes.push(bx);
    for (let i = 0; i < cortes.length - 1; i++) pieza(cortes.length > 2 ? `trasera-${i + 1}` : 'trasera', 'trasera', `Trasera${cortes.length > 2 ? ' ' + (i + 1) : ''}`, 'z', [cortes[i], ay, ran ? C.RANURA_ATRAS : 0], [cortes[i + 1] - cortes[i], alto, tt], { cara: 1 });
    if (cortes.length > 2) info(`La trasera no sale de una sola plancha: va en ${cortes.length - 1} piezas, con la junta detrás de las divisiones.`);
    if (ran) {
      // a: eje a lo largo del cual corre la ranura; pos: distancia al canto u0/v0 perpendicular
      const r = { ancho: tt + C.RANURA_HOLGURA, prof: C.RANURA_PROF, pos: C.RANURA_ATRAS };
      for (const q of [izq, der]) q.ranuras.push({ ...r, a: 'v', cara: q.cara });
      for (const q of [base, techo]) q.ranuras.push({ ...r, a: 'u', cara: q.cara });
      if (Math.min(tc, th) - C.RANURA_PROF < 7) aviso('Ranura de 8 mm en tablero fino: queda poco material detrás. Usa 16 mm o más, o trasera superpuesta.');
    } else herraje('Tirafondo 3,5×30', Math.ceil(2 * (W + H) / 150));
  } else aviso('Sin trasera, el mueble no tiene quien lo escuadre: se descuadra al cargarlo o moverlo. Fíjalo a la pared o pon trasera.');

  // --- Taladros enfrentados y choques ------------------------------------
  for (const p of piezas) {
    const lim2 = []; const t = [];
    for (const h of p.taladros) {
      const igual = t.find(k => Math.hypot(k.u - h.u, k.v - h.v) < 0.6 && k.d === h.d);
      if (igual) { if (igual.cara !== h.cara && !igual.pasante) { igual.pasante = igual.prof + h.prof > p.grueso - 2; if (igual.pasante) igual.prof = p.grueso; else t.push(h); } continue; }
      t.push(h);
    }
    p.taladros = t;
    for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) {
      const A = t[i], B = t[j]; if (Math.hypot(A.u - B.u, A.v - B.v) >= (A.d + B.d) / 2 + 0.5) continue;
      if (A.cara !== B.cara && !A.pasante && !B.pasante && A.prof + B.prof <= p.grueso - 1) continue;
      lim2.push([A, B]);
    }
    if (lim2.length) aviso(`${p.nombre}: ${lim2.length} choque${lim2.length > 1 ? 's' : ''} de taladros (${lim2[0][0].tipo} con ${lim2[0][1].tipo}). Mueve una sección unos milímetros.`);
    p.kg = p.U * p.V * p.grueso * 1e-9 * (catalogo.find(d => d.id === p.dec).densidad);
  }

  // --- Comprobaciones de uso ----------------------------------------------
  const E = dec('balda').E, q = 9.81 * (40 + dec('balda').densidad * tb / 1000) * 1e-6;   // N/mm²: 40 kg/m² + peso propio
  const fl = {};
  for (const p of piezas) if (p.luz) { const f = 5 * q * p.luz ** 4 / (384 * E * tb ** 3 / 12); p.flecha = f; if (f > p.luz / 300) (fl[mm(p.luz)] ||= f); }
  for (const [l, f] of Object.entries(fl)) aviso(`Baldas de ${l} mm de luz en ${tb} mm: flecha estimada ${mm(f)} mm con 40 kg/m² (límite L/300 = ${mm(l / 300)} mm), y crece con el tiempo. Añade una división o sube el grueso.`);
  res.kg = piezas.reduce((s, p) => s + p.kg, 0);
  if (H / D > 3 || H > 1200) info('Ánclalo a la pared: a esta altura puede volcar, sobre todo con cajones abiertos.');
  if (hLat > 1200) info(`Si se monta tumbado, para levantarlo hace falta un techo de al menos ${Math.ceil(Math.hypot(H, D) / 10) * 10} mm.`);
  return res;
}
