// Ajustes propios de cada taller o almacén: tarifa, máquina, herrajes y catálogo. Sin DOM.
// Se guardan solo en el navegador; no viajan en el enlace del diseño.
export const num = v => { if (typeof v === 'number') return v; const t = String(v ?? '').replace(/[€\s]/g, ''); return t === '' ? NaN : Number(t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t); };
// clave: [grupo, texto, unidad, mínimo, máximo, valor inicial]. null = sin definir: se avisa y no se suma.
export const CAMPOS = {
  dto: ['Precios', 'Tu descuento en tableros', '%', 0, 90, 0], recargo: ['Precios', 'Recargo sobre coste', '%', 0, 500, 0], valorRetal: ['Precios', 'Retales: cobrar del precio de plancha', '%', 0, 100, 0],
  cortePlancha: ['Precios', 'Corte', '€/plancha', 0, 500, 10], pegado: ['Precios', 'Pegar canto', '€/m', 0, 50, null],
  taladro: ['Precios', 'Mecanizado', '€/taladro', 0, 20, null], montaje: ['Precios', 'Montaje', '€/mueble', 0, 20000, null], transporte: ['Precios', 'Transporte', '€/mueble', 0, 20000, null],
  kerf: ['Máquina', 'Grueso del disco', 'mm', 0, 12, 4], refilo: ['Máquina', 'Refilo por borde', 'mm', 0, 50, 10], grosorCanto: ['Máquina', 'Grueso del canto', 'mm', 0, 3, 1], refiloRetal: ['Máquina', 'Refilo por borde en retales', 'mm', 0, 50, 5], merma: ['Máquina', 'Merma de canto', '%', 0, 50, 10],
  CAZOLETA_EJE: ['Herrajes', 'Cazoleta: centro a canto', 'mm', 20, 30, 22.5], CAZOLETA_PROF: ['Herrajes', 'Cazoleta: profundidad', 'mm', 10, 15, 13], BISAGRA_EXTREMO: ['Herrajes', 'Bisagra a extremo de puerta', 'mm', 70, 200, 100],
  LINEA_HERRAJE: ['Herrajes', 'Base de bisagra a frente', 'mm', 25, 60, 37], GUIA_LADO: ['Herrajes', 'Hueco por lado de la guía', 'mm', 5, 30, 13],
  GUIA_1: ['Herrajes', 'Guía: 1.er taladro a frente', 'mm', 20, 120, 37], GUIA_2: ['Herrajes', 'Guía: separación al 2.º', 'mm', 64, 480, 224], TIRADOR: ['Herrajes', 'Tirador entre ejes', 'mm', 32, 480, 128],
  LED_ANCHO: ['Herrajes', 'LED: ancho de ranura', 'mm', 6, 30, 17.1], LED_PROF: ['Herrajes', 'LED: profundidad', 'mm', 3, 15, 7], UNERO_D: ['Herrajes', 'Uñero: diámetro', 'mm', 20, 80, 35], UNERO_PROF: ['Herrajes', 'Uñero: profundidad', 'mm', 5, 16, 10],
  SOBRA: ['Máquina', 'Remates: sobremedida para obra', 'mm', 0, 50, 10],
  CORR_HUECO: ['Herrajes', 'Corredera: hueco al cuerpo', 'mm', 2, 40, 8], CORR_ENTRE: ['Herrajes', 'Corredera: hueco entre hojas', 'mm', 2, 40, 8], CORR_SOLAPE: ['Herrajes', 'Corredera: solape', 'mm', 10, 100, 30], CORR_CARRIL: ['Herrajes', 'Corredera: alto para el carril', 'mm', 0, 120, 60], CORR_KG: ['Herrajes', 'Corredera: peso por hoja', 'kg', 10, 200, 50],
};
export function sanearAjustes(a) {
  a = a && typeof a === 'object' ? a : {}; const o = { herrajes: {} };
  for (const [k, [, , , min, max, d]] of Object.entries(CAMPOS)) { const v = num(a[k]); o[k] = Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d; }
  for (const [k, v] of Object.entries(a.herrajes || {}).slice(0, 100)) { const n = num(v); if (Number.isFinite(n) && n >= 0 && k.length < 60) o.herrajes[k] = n; }
  o.catalogo = Array.isArray(a.catalogo) && a.catalogo.length ? a.catalogo : null;
  o.codCantos = a.codCantos === 'corto' ? 'corto' : 'lados';
  return o;
}
export const tarifaDe = (base, a) => ({ ...base, ...a, mermaCanto: a.merma / 100, herrajes: { ...base.herrajes, ...a.herrajes } });

// --- Catálogo en CSV: una fila por acabado, grueso y formato ---
const COL = ['id', 'nombre', 'familia', 'veta', 'color', 'grueso', 'largo', 'ancho', 'precio_plancha', 'plazo', 'canto_fino', 'canto_grueso', 'canto_pegado'];
const es = v => (v == null ? '' : String(v).replace('.', ','));
export function catalogoACsv(cat) {
  const q = v => (/[";\n]/.test(v) ? `"${String(v).replace(/"/g, '""')}"` : v), l = [COL];
  for (const d of cat) for (const [g, fs] of Object.entries(d.gruesos)) for (const [L, A, eur, plazo] of fs) l.push([d.id, d.nombre, d.familia, d.veta ? 'si' : 'no', d.color, es(+g), L, A, es(eur), plazo || '', es(d.canto?.fino), es(d.canto?.grueso), d.canto?.pegado ? 'si' : 'no']);
  return '\ufeff' + l.map(r => r.map(q).join(';')).join('\r\n');
}
export function filasCsv(t) {
  t = t.replace(/^\ufeff/, ''); const cab = t.split(/\r?\n/, 1)[0], sep = (cab.match(/;/g) || []).length >= (cab.match(/,/g) || []).length ? ';' : ',';
  const r = [[]]; let c = '', q = false;
  for (let i = 0; i < t.length; i++) { const k = t[i]; if (q) { if (k === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += k; } else if (k === '"') q = true; else if (k === sep) { r.at(-1).push(c); c = ''; } else if (k === '\n') { r.at(-1).push(c); c = ''; r.push([]); } else if (k !== '\r') c += k; }
  r.at(-1).push(c); return r.filter(f => f.some(x => x.trim()));
}
const texto = (t, n = 60) => String(t ?? '').replace(/[<>&"'`]/g, '').trim().slice(0, n);   // estos textos acaban en HTML
export const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
// Devuelve { catalogo, errores }. Si hay algún error no se debe aplicar: mejor nada que media tarifa.
export function csvACatalogo(t, base) {
  const [cab, ...fs] = filasCsv(t), errores = [], ix = Object.fromEntries((cab || []).map((c, i) => [c.trim().toLowerCase(), i]));
  const falta = ['nombre', 'grueso', 'largo', 'ancho', 'precio_plancha'].filter(c => !(c in ix)); if (falta.length) return { catalogo: [], errores: [`Faltan columnas: ${falta.join(', ')}.`] };
  const m = new Map(), si = v => /^(s|si|sí|1|x|true)$/i.test(String(v ?? '').trim());
  fs.slice(0, 5000).forEach((f, i) => {
    const v = c => f[ix[c]], nombre = texto(v('nombre')), id = slug(texto(v('id')) || nombre), [g, L, A, eur] = ['grueso', 'largo', 'ancho', 'precio_plancha'].map(c => num(v(c))), mal = t2 => errores.push(`Fila ${i + 2}: ${t2}`);
    if (!nombre || !id) return mal('falta el nombre.');
    if (!(g >= 2 && g <= 60)) return mal('grueso no válido.');
    if (!(L >= 500 && L <= 6000 && A >= 200 && A <= 3000)) return mal('largo o ancho no válido (en mm).');
    if (!(eur > 0 && eur < 5000)) return mal('precio no válido.');
    if (!m.has(id)) {
      const b = base.find(d => d.id === id), fino = num(v('canto_fino')), grueso = num(v('canto_grueso')), color = String(v('color') ?? '').trim(), ok = x => (x >= 0 ? x : null);
      m.set(id, { densidad: b?.densidad ?? 650, E: b?.E ?? 1600, ...(b?.color2 ? { color2: b.color2 } : {}), ...(b?.textura ? { textura: b.textura } : {}), id, nombre, familia: texto(v('familia'), 40) || 'Propios', color: /^#[0-9a-f]{6}$/i.test(color) ? color : b?.color || '#d9cfc0', veta: si(v('veta')), canto: ok(fino) == null && ok(grueso) == null ? null : { fino: ok(fino), grueso: ok(grueso), pegado: si(v('canto_pegado')) }, gruesos: {} });
    }
    (m.get(id).gruesos[g] ||= []).push([L, A, eur, ...(texto(v('plazo'), 30) ? [texto(v('plazo'), 30)] : [])]);
  });
  if (!m.size && !errores.length) errores.push('El archivo no tiene filas.');
  return { catalogo: [...m.values()], errores };
}
