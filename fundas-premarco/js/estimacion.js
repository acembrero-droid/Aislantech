// Estimación de barras y accesorios a partir de una lista de premarcos (referencia, cantidad, ancho, alto).
// Funciones puras: las usa la tienda (app.js) y las pruebas (pruebas/estimacion.test.mjs).
//
// Supuestos (se explican en la página):
// - ancho y alto son las medidas exteriores del premarco; cada lado lleva un tramo de funda de esa longitud + margen.
// - 3 lados: dos jambas (alto) y un dintel (ancho); 4 lados: además el alféizar (ancho).
// - Corte en barras de 2 m con reparto «primero el más largo» (first-fit decreasing). Un tramo de más de 2 m se hace con
//   barras enteras y un trozo, y cuenta como empalme.
// - Escuadras: una por esquina (2 con 3 lados, 4 con 4 lados). Fijaciones: una cada `separacion` mm, mínimo 2 por tramo.
export const BARRA_MM = 2000;

const num = (s) => { const t = String(s).trim().replace(/\s/g, ''); if (!/^-?\d+([.,]\d+)?$/.test(t)) return NaN; return Number(t.replace(',', '.')); };
export const normRef = (s) => String(s || '').toUpperCase().replace(/\s+/g, '');

// texto: una línea por premarco. Separadores: tabulador (copiado de Excel), punto y coma o espacios.
// factor: mm por unidad de las medidas (1 = mm, 10 = cm, 1000 = m).
export function leerLista(texto, factor = 1) {
  const filas = [], errores = [];
  String(texto || '').split(/\r?\n/).forEach((linea, i) => {
    const t = linea.trim(); if (!t) return;
    let c = t.includes('\t') ? t.split('\t') : t.includes(';') ? t.split(';') : t.split(/\s+/);
    c = c.map((x) => x.trim()).filter((x) => x !== '');
    if (c.length < 4) { errores.push({ n: i + 1, texto: t, motivo: 'faltan columnas (referencia, cantidad, ancho, alto)' }); return; }
    const [ref, cs, as, hs] = c, cant = num(cs), ancho = num(as) * factor, alto = num(hs) * factor;
    if (!Number.isFinite(cant) && !Number.isFinite(num(as)) && i === 0) return;   // fila de títulos
    if (!Number.isInteger(cant) || cant < 1 || cant > 10000) { errores.push({ n: i + 1, texto: t, motivo: 'cantidad no válida' }); return; }
    if (!(ancho >= 100 && ancho <= 10000 && alto >= 100 && alto <= 10000)) { errores.push({ n: i + 1, texto: t, motivo: 'ancho o alto fuera de 100–10 000 mm (revisa las unidades)' }); return; }
    filas.push({ n: i + 1, ref: normRef(ref), cant, ancho, alto });
  });
  return { filas, errores };
}

// Reparto de tramos en barras de `barra` mm. Devuelve { barras, empalmes, usado }.
export function cortar(tramos, barra = BARRA_MM) {
  const piezas = []; let barrasEnteras = 0, empalmes = 0;
  for (const L of tramos) {
    if (L <= barra) { piezas.push(L); continue; }
    const enteras = Math.floor(L / barra), resto = L - enteras * barra;
    barrasEnteras += enteras; empalmes += resto > 0.5 ? enteras : enteras - 1;
    if (resto > 0.5) piezas.push(resto);
  }
  piezas.sort((a, b) => b - a);
  const libres = [];
  for (const p of piezas) {
    const i = libres.findIndex((l) => l >= p - 1e-9);
    if (i >= 0) libres[i] -= p; else libres.push(barra - p);
  }
  const usado = tramos.reduce((s, x) => s + x, 0);
  return { barras: barrasEnteras + libres.length, empalmes, usado };
}

// filas de leerLista; catalogo: fundas públicas; op: { lados: 3 | 4, margen: mm por tramo }
export function estimar(filas, catalogo, { lados = 3, margen = 0 } = {}) {
  const porRef = new Map(catalogo.map((f) => [normRef(f.ref), f]));
  const grupos = new Map(), desconocidas = [];
  for (const r of filas) {
    const f = porRef.get(r.ref);
    if (!f) { desconocidas.push(r); continue; }
    if (!grupos.has(f.ref)) grupos.set(f.ref, { f, filas: [] });
    grupos.get(f.ref).filas.push(r);
  }
  const res = [];
  for (const { f, filas: fs } of grupos.values()) {
    const sep = BARRA_MM / (f.fijacionesPorBarra || 4);
    const tramos = []; let ventanas = 0, fijaciones = 0;
    for (const r of fs) {
      ventanas += r.cant;
      const lados1 = [r.alto, r.alto, r.ancho, ...(lados === 4 ? [r.ancho] : [])];
      for (let k = 0; k < r.cant; k++) for (const L of lados1) { tramos.push(L + margen); fijaciones += Math.max(2, Math.ceil(L / sep)); }
    }
    const c = cortar(tramos);
    res.push({ ref: f.ref, nombre: f.nombre, ventanas, tramos: tramos.length, metros: c.usado / 1000, barras: c.barras,
      aprovechamiento: c.barras ? c.usado / (c.barras * BARRA_MM) : 0, empalmes: c.empalmes,
      escuadras: ventanas * (lados === 4 ? 4 : 2), fijaciones });
  }
  return { refs: res, desconocidas };
}
