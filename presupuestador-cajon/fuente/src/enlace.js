// Enlace de presupuesto con varias líneas: https://aislantech.es/presupuestador-cajon/#lineas=…
// Lo generan la API (/api/v1/cajon/presupuesto) y los asistentes de IA, y lo lee la web, que carga las líneas
// en el presupuesto para que una persona lo revise y haga el pedido. Mismo código en la web y en el Worker.
//
//   #lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,P:270,L:35,cantidad:2&zona=C&entorno=IV&altura=10
//
// Líneas separadas por «;», campos por «,» y clave y valor por «:». Los valores van con encodeURIComponent
// (una «,» de la referencia es %2C). Se admite también el valor entero codificado una vez (ancho%3A1400%2C…).

export const MAX_LINEAS_ENLACE = 50;
export const VIENTO_ENLACE = ['zona', 'entorno', 'altura'];

const dec = s => { try { return decodeURIComponent(s.replace(/\+/g, ' ')); } catch { return s; } };

// Valor crudo del parámetro «lineas» de un hash o query (sin decodificar: las comas codificadas son datos)
export function valorCrudo(texto, clave = 'lineas') {
  const t = String(texto || '').replace(/^[#?]/, '');
  for (const par of t.split('&')) { const i = par.indexOf('='); if (i > 0 && par.slice(0, i) === clave) return par.slice(i + 1); }
  return null;
}

// Texto de «lineas» → [URLSearchParams] (una por línea, con los valores ya decodificados)
export function lineasDeEnlace(crudo) {
  if (crudo == null) return [];
  let v = String(crudo).trim();
  if (!v.includes(':') && /%3A/i.test(v)) v = dec(v);            // valor entero codificado una vez
  return v.split(';').map(l => l.trim()).filter(Boolean).slice(0, MAX_LINEAS_ENLACE + 1).map(l => {
    const q = new URLSearchParams();
    for (const campo of l.split(',')) { const i = campo.indexOf(':'); if (i > 0) q.set(dec(campo.slice(0, i)).trim(), dec(campo.slice(i + 1)).trim()); }
    return q;
  });
}

// [{ clave: valor }] → texto de «lineas» (omite vacíos; booleanos como 1/0)
export function textoLineas(lineas, claves) {
  const val = v => (typeof v === 'boolean' ? (v ? '1' : '0') : String(v));
  return lineas.map(c => claves.filter(k => c[k] !== undefined && c[k] !== null && c[k] !== '').map(k => `${k}:${encodeURIComponent(val(c[k]))}`).join(',')).join(';');
}

export function enlaceLineas(lineas, claves, viento = {}, base = 'https://aislantech.es/presupuestador-cajon/') {
  const extra = VIENTO_ENLACE.filter(k => viento[k] !== undefined && viento[k] !== null && viento[k] !== '').map(k => `&${k}=${encodeURIComponent(viento[k])}`).join('');
  return `${base}#lineas=${textoLineas(lineas, claves)}${extra}`;
}
