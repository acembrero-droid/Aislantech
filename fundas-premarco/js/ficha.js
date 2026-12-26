// Ficha técnica en PDF de una funda del catálogo: datos, imágenes y análisis térmico.
// Se genera en el navegador con jsPDF (js/vendor, sin CDN) y la tipografía DejaVu Sans Condensed (fuentes/, recortada a
// latín y griego: hace falta para Ψ, λ, θ, ≥…). Todo sale de lo que publica la herramienta interna en /api/fundas.

const VERSION = '20261226a';
const A4 = { w: 210, h: 297 }, M = 15;
const OSCURO = [62, 62, 62], AMARILLO = [237, 208, 14], GRIS = [110, 110, 110], LINEA = [225, 225, 225];
const num = (v, d) => (Number.isFinite(v) ? v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }) : '—');

let cargado = null;
function cargarJsPDF() {
  if (window.jspdf) return Promise.resolve();
  return cargado || (cargado = new Promise((ok, ko) => {
    const s = document.createElement('script');
    s.src = new URL(`./vendor/jspdf.umd.min.js?v=${VERSION}`, import.meta.url).href;
    s.onload = ok; s.onerror = () => { cargado = null; ko(new Error('no se ha podido cargar el generador de PDF')); };
    document.head.appendChild(s);
  }));
}
const fuentes = {};
async function fuente(nombre) {
  if (!fuentes[nombre]) {
    const r = await fetch(new URL(`../fuentes/${nombre}.ttf?v=${VERSION}`, import.meta.url));
    if (!r.ok) throw new Error('no se ha podido cargar la tipografía');
    const b = new Uint8Array(await r.arrayBuffer());
    let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
    fuentes[nombre] = btoa(s);
  }
  return fuentes[nombre];
}
// Imagen del catálogo como data URL, con sus dimensiones (para mantener la proporción)
async function imagen(url) {
  const r = await fetch(url, { mode: 'cors' });
  if (!r.ok) throw new Error('imagen no disponible');
  const blob = await r.blob();
  const data = await new Promise((ok, ko) => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.onerror = ko; fr.readAsDataURL(blob); });
  const dim = await new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok({ w: im.naturalWidth, h: im.naturalHeight }); im.onerror = ko; im.src = data; });
  return { data, ...dim };
}

const TERMICOS = /^(Ψ|fRsi|Reducción del puente|Cálculo térmico)/;

export async function fichaPdf(f, worker) {
  await cargarJsPDF();
  const [regular, negrita] = await Promise.all([fuente('DejaVuSansCondensed'), fuente('DejaVuSansCondensed-Bold')]);
  const imgs = await Promise.all((f.imagenes || []).map((u) => imagen(worker + u).catch(() => null)));
  const [imgSeccion, img3d, img3dObra, imgCampo] = imgs;

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  pdf.addFileToVFS('DejaVu.ttf', regular); pdf.addFont('DejaVu.ttf', 'DejaVu', 'normal');
  pdf.addFileToVFS('DejaVu-Bold.ttf', negrita); pdf.addFont('DejaVu-Bold.ttf', 'DejaVu', 'bold');
  pdf.setProperties({ title: `Ficha técnica ${f.ref} – ${f.nombre}`, subject: 'Funda de EPS para premarco', author: 'AISLANTECH', creator: 'aislantech.es' });
  const fecha = new Date().toLocaleDateString('es-ES');
  const txt = (s, x, y, { tam = 9, neg = false, color = OSCURO, alinear = 'left', ancho } = {}) => {
    pdf.setFont('DejaVu', neg ? 'bold' : 'normal'); pdf.setFontSize(tam); pdf.setTextColor(...color);
    const lineas = ancho ? pdf.splitTextToSize(String(s), ancho) : [String(s)];
    pdf.text(lineas, x, y, { align: alinear, baseline: 'top' });
    return lineas.length * tam * 0.3528 * 1.25;   // alto en mm
  };
  const cabecera = (titulo) => {
    pdf.setFillColor(...OSCURO); pdf.rect(0, 0, A4.w, 20, 'F');
    pdf.setFont('DejaVu', 'bold'); pdf.setFontSize(17); pdf.setTextColor(255, 255, 255); pdf.text('AISLAN', M, 7, { baseline: 'top' });
    const w = pdf.getTextWidth('AISLAN'); pdf.setTextColor(...AMARILLO); pdf.text('TECH', M + w, 7, { baseline: 'top' });
    txt(titulo, A4.w - M, 6, { tam: 10, neg: true, color: [255, 255, 255], alinear: 'right' });
    txt(`Ref. ${f.ref} · ${fecha}`, A4.w - M, 11.5, { tam: 8, color: [220, 220, 220], alinear: 'right' });
    pdf.setFillColor(...AMARILLO); pdf.rect(0, 20, A4.w, 1.2, 'F');
  };
  const pie = (n, total) => {
    pdf.setDrawColor(...LINEA); pdf.line(M, A4.h - 14, A4.w - M, A4.h - 14);
    txt('AISLANTECH · Aislantes Técnicos del Mediterráneo S.L. · aislantech.es · info@aislantech.es', M, A4.h - 12, { tam: 7, color: GRIS });
    txt(`Página ${n} de ${total}`, A4.w - M, A4.h - 12, { tam: 7, color: GRIS, alinear: 'right' });
  };
  const titulo = (s, y) => { txt(s.toUpperCase(), M, y, { tam: 10, neg: true }); pdf.setFillColor(...AMARILLO); pdf.rect(M, y + 5, 22, 0.9, 'F'); return y + 9; };
  // Imagen encajada en una caja (x, y, w, h), centrada y con su proporción
  const encajar = (im, x, y, w, h, borde = true) => {
    if (borde) { pdf.setDrawColor(...LINEA); pdf.rect(x, y, w, h); }
    if (!im) { txt('Imagen no disponible', x + w / 2, y + h / 2 - 2, { tam: 8, color: GRIS, alinear: 'center' }); return; }
    const k = Math.min((w - 2) / im.w, (h - 2) / im.h), iw = im.w * k, ih = im.h * k;
    pdf.addImage(im.data, 'PNG', x + (w - iw) / 2, y + (h - ih) / 2, iw, ih, undefined, 'FAST');
  };
  // Tabla de dos columnas (etiqueta, valor) con salto de línea en el valor
  const tabla = (filas, y, { col = 62, ancho = A4.w - 2 * M } = {}) => {
    for (const [k, v] of filas) {
      pdf.setFont('DejaVu', 'normal'); pdf.setFontSize(8.5);
      const lv = pdf.splitTextToSize(String(v), ancho - col - 4), lk = pdf.splitTextToSize(String(k), col - 4);
      const h = Math.max(lv.length, lk.length) * 8.5 * 0.3528 * 1.3 + 2.6;
      txt(k, M + 2, y + 1.3, { tam: 8.5, neg: true, ancho: col - 4 });
      txt(v, M + col, y + 1.3, { tam: 8.5, ancho: ancho - col - 4 });
      pdf.setDrawColor(...LINEA); pdf.line(M, y + h, M + ancho, y + h);
      y += h;
    }
    return y;
  };

  // ---------- Página 1: producto ----------
  cabecera('FICHA TÉCNICA');
  let y = 27;
  y += txt(f.nombre, M, y, { tam: 15, neg: true, ancho: A4.w - 2 * M }) + 1;
  y += txt(`Funda de ${f.material || 'EPS'} para premarco ${f.materialPremarco === 'aluminio' ? 'de aluminio' : f.materialPremarco === 'acero' ? 'de acero al carbono' : 'metálico'}${f.perfil ? ` ${f.perfil}` : ''}`, M, y, { tam: 9, color: GRIS, ancho: A4.w - 2 * M }) + 2;
  if (f.descripcion) y += txt(f.descripcion, M, y, { tam: 9, ancho: A4.w - 2 * M }) + 3;
  const wi = (A4.w - 2 * M - 6) / 2, hi = 70;
  encajar(imgSeccion, M, y, wi, hi); encajar(img3d, M + wi + 6, y, wi, hi);
  txt('Sección con el premarco y el muro de referencia', M, y + hi + 1.5, { tam: 7, color: GRIS });
  txt('Vista 3D de la esquina con escuadra y fijaciones', M + wi + 6, y + hi + 1.5, { tam: 7, color: GRIS });
  y += hi + 9;
  y = titulo('Datos técnicos', y);
  y = tabla((f.datos || []).filter(([k]) => !TERMICOS.test(k)), y);
  y += 6;
  y = titulo('Accesorios impresos en 3D', y);
  y = tabla([
    ['Escuadra', `Para cada esquina a inglete. Llave en cola de milano, ${num(f.precios && f.precios.gramosEscuadra, 1)} g aprox., con 4 tornillos autotaladrantes (2 por brazo).`],
    ['Fijación', `Llave en cola de milano de 60 mm, ${num(f.precios && f.precios.gramosFijacion, 1)} g aprox., con 2 tornillos autotaladrantes. ${f.fijacionesPorBarra || 4} por barra de 2 m.`],
    ['Montaje', 'La llave entra en la ranura de la funda y el tornillo la atraviesa hasta el tubo del premarco, apretando el EPS contra el acero. Apretar con limitador de par, solo hasta asentar la llave.'],
  ], y);
  if (img3dObra && y < A4.h - 80) { y += 5; encajar(img3dObra, M + (A4.w - 2 * M - 110) / 2, y, 110, Math.min(60, A4.h - 22 - y)); }

  // ---------- Página 2: análisis térmico ----------
  pdf.addPage(); cabecera('ANÁLISIS TÉRMICO');
  y = 27;
  y = titulo('Campo de temperaturas con la funda', y);
  const hc = 108; encajar(imgCampo, M, y, A4.w - 2 * M, hc); y += hc + 6;
  y = titulo('Resultados', y);
  const t = f.termico;
  if (t) {
    // Tabla comparativa: sin funda / con funda
    const cols = [M, M + 62, M + 100, M + 140], filas = [
      ['Transmitancia térmica lineal Ψ', `${num(t.sin.psi, 3)} W/(m·K)`, `${num(t.con.psi, 3)} W/(m·K)`],
      ['Factor de temperatura fRsi', num(t.sin.fRsi, 3), `${num(t.con.fRsi, 3)} ${t.con.fRsi >= t.fRsiMin - 1e-9 ? '✓' : '✗'}`],
      ['Temperatura superficial mínima θsi,min', `${num(t.sin.tsiMin, 1)} °C`, `${num(t.con.tsiMin, 1)} °C`],
      ['Acoplamiento térmico L2D', `${num(t.sin.L2D, 3)} W/(m·K)`, `${num(t.con.L2D, 3)} W/(m·K)`],
    ];
    pdf.setFillColor(255, 248, 220); pdf.rect(M, y, A4.w - 2 * M, 7, 'F');
    txt('', M, y); txt('Sin funda', cols[2] + 36, y + 1.6, { tam: 8.5, neg: true, alinear: 'right' }); txt('Con funda', cols[3] + 40, y + 1.6, { tam: 8.5, neg: true, alinear: 'right' });
    y += 7;
    for (const [k, a, b] of filas) {
      txt(k, M + 2, y + 1.6, { tam: 8.5, neg: true }); txt(a, cols[2] + 36, y + 1.6, { tam: 8.5, alinear: 'right' }); txt(b, cols[3] + 40, y + 1.6, { tam: 8.5, neg: true, alinear: 'right' });
      pdf.setDrawColor(...LINEA); pdf.line(M, y + 7, A4.w - M, y + 7); y += 7;
    }
    y += 3;
    const extra = [];
    if (Number.isFinite(t.reduccion)) extra.push(['Reducción del puente térmico', `${num(t.reduccion * 100, 0)} % menos de Ψ con la funda`]);
    extra.push(['Criterio de condensación superficial', `fRsi ≥ ${num(t.fRsiMin, 2)}: ${t.con.fRsi >= t.fRsiMin - 1e-9 ? 'cumple' : 'no cumple'} con la funda; ${t.sin.fRsi >= t.fRsiMin - 1e-9 ? 'cumple' : 'no cumple'} sin funda`]);
    extra.push(['Condiciones de cálculo', `${num(t.ti, 0)} °C interior / ${num(t.te, 0)} °C exterior · Rsi 0,13 m²K/W para el flujo y 0,25 m²K/W para fRsi (EN ISO 13788)`]);
    if (t.muro) extra.push(['Encuentro de referencia', t.muro + (Number.isFinite(t.Umuro) ? ` · U del muro ${num(t.Umuro, 3)} W/(m²K)` : '')]);
    if (t.metodo) extra.push(['Método', t.metodo]);
    y = tabla(extra, y);
  } else {
    y = tabla((f.datos || []).filter(([k]) => TERMICOS.test(k)), y);
  }
  y += 5;
  txt('Valores calculados para el encuentro de referencia descrito, con fines comparativos entre la solución con y sin funda. No sustituyen al cálculo del encuentro real de cada obra (muro, carpintería y colocación).', M, y, { tam: 7.5, color: GRIS, ancho: A4.w - 2 * M });

  const n = pdf.getNumberOfPages();
  for (let i = 1; i <= n; i++) { pdf.setPage(i); pie(i, n); }
  pdf.save(`Ficha-tecnica-${f.ref}.pdf`);
}
