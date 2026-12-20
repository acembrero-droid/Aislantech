// Persiana del cajón: resistencia al viento (UNE-EN 13659 con la acción del viento del CTE DB-SE-AE)
// y enrollamiento en la cámara. Mismas fórmulas que «Análisis viento persianas.html», con las mismas tablas:
// datos/persianas-viento.js (globalThis.AISLANTECH_VIENTO), compartido por las dos páginas.
//
//   presión sobre la persiana  p = ½ · 1,25 · vb² · ce(z, aspereza) · Cp          [Pa]
//   ce = F · (F + 7k), F = k · ln(máx(z, Z) / L)                                   (CTE DB-SE-AE, Anejo D)
//   clase requerida: la mayor clase cuya presión mínima no supera p (V2 … V6)
//   ancho máximo por paño: tabla del sistema, interpolada entre los altos ensayados (1450 y 2250 mm)
//   Ø de enrollamiento: √(eje² + k · alto)
//
// Diferencias con la página de viento, a propósito:
//   · la altura z es la del hueco más alto de la obra, la misma para todas las líneas (del lado de la seguridad);
//   · un alto de persiana por encima del mayor alto ensayado no da ancho válido: queda «fuera de tabla, consultar»
//     (la página de viento extrapola en línea recta);
//   · si p no llega a la clase V2 se comprueba con la V2, la menor de las tablas.
// Es una comprobación orientativa para el presupuesto: el fabricante de la persiana debe confirmar el sistema.

export const VIENTO_POR_DEFECTO = { on: false, zona: 'C', entorno: 'IV', altura: 10, sistema: 'CONF-39-A', eje: 60 };
export const LIMITES_PERSIANA = { alto: [300, 4000], altura: [1, 200] };
export const ENTORNOS = {
  I: 'I · borde del mar o de un lago',
  II: 'II · terreno rural llano sin obstáculos',
  III: 'III · zona rural con algunos obstáculos',
  IV: 'IV · zona urbana, industrial o forestal',
  V: 'V · centro de ciudad con edificios en altura',
};

export function datosViento() {
  const D = globalThis.AISLANTECH_VIENTO;
  if (!D || !D.SISTEMAS) throw new Error('Falta datos/persianas-viento.js');
  return D;
}

export function coefExposicion(z, grado, D = datosViento()) {
  const p = D.CTE_PARAMS[grado];
  if (!p) return 1;
  const F = p.k * Math.log(Math.max(z, p.Z) / p.L);
  return Math.max(F * (F + 7 * p.k), 1);
}
export const presionPersiana = (vb, z, grado, D = datosViento()) => 0.5 * 1.25 * vb * vb * coefExposicion(z, grado, D) * D.CP_PERSIANA;
export function claseViento(pa, D = datosViento()) {
  for (const [c, p] of D.CLASES) if (pa >= p) return c;
  return null;
}
export function anchoMaximo(sis, alto, clase) {
  const t = sis.viento, h = Object.keys(t).map(Number).sort((a, b) => a - b);
  const w = k => t[k][clase] || 0;
  if (h.length === 1) return { ancho: w(h[0]), fuera: alto > h[0] };
  const h0 = h[0], h1 = h[h.length - 1], w0 = w(h0), w1 = w(h1);
  if (alto <= h0) return { ancho: w0, fuera: false };
  if (alto > h1) return { ancho: null, fuera: true };
  return { ancho: w0 + (w1 - w0) * (alto - h0) / (h1 - h0), fuera: false };
}
export const diametroRollo = (alto, k, eje) => Math.sqrt(eje * eje + k * alto);
// Lama para el dibujo 3D: alto = cobertura; espesor equivalente del enrollado, de k = 4·e/π
export function lamaDe(sistema, D = datosViento()) {
  const s = D.SISTEMAS[sistema];
  return s ? { nombre: sistema, alto: s.cobertura, espesor: s.k * Math.PI / 4, k: s.k } : null;
}
export const altoValido = alto => Number.isFinite(alto) && alto >= LIMITES_PERSIANA.alto[0] && alto <= LIMITES_PERSIANA.alto[1];

function evaluar(s, nombre, eje, ancho, alto, camara, op, D) {
  const Dr = diametroRollo(alto, s.k, eje), r = { sistema: nombre, eje, ancho, alto, D: Dr, camara, cabe: Dr <= camara };
  if (op.on) {
    const vb = D.VB_ZONA[op.zona], pa = presionPersiana(vb, op.altura, op.entorno, D), clase = claseViento(pa, D), claseCalc = clase || 'V2';
    const { ancho: aMax, fuera } = anchoMaximo(s, alto, claseCalc);
    r.viento = { zona: op.zona, vb, entorno: op.entorno, altura: op.altura, ce: coefExposicion(op.altura, op.entorno, D), pa, clase, claseCalc, anchoMax: aMax, fuera, panos: fuera ? null : Math.ceil(ancho / aMax) };
  }
  r.estado = !r.cabe ? 'no-cabe' : !r.viento ? 'ok' : r.viento.fuera ? 'consultar' : r.viento.panos > 1 ? 'panos' : 'ok';
  return r;
}

// Comprobación de una línea: { ancho, alto } del hueco, Ø de la cámara del cajón y opciones del proyecto.
// Devuelve null sin alto válido o sin sistema. Si no está «ok», propone el sistema (y eje) que cumple con
// el menor rollo, primero con el eje elegido y después con los demás.
export function comprobarPersiana({ ancho, alto }, camara, op, D = datosViento()) {
  const s = D.SISTEMAS[op.sistema];
  if (!s || !altoValido(alto) || !(ancho > 0) || !(camara > 0)) return null;
  const r = evaluar(s, op.sistema, op.eje, ancho, alto, camara, op, D);
  if (r.estado !== 'ok') {
    for (const eje of [op.eje, ...D.EJES.filter(e => e !== op.eje)]) {
      const ok = Object.entries(D.SISTEMAS).map(([n, si]) => evaluar(si, n, eje, ancho, alto, camara, op, D)).filter(x => x.estado === 'ok');
      if (ok.length) { ok.sort((a, b) => a.D - b.D || a.sistema.localeCompare(b.sistema)); r.alternativa = { sistema: ok[0].sistema, eje, D: ok[0].D }; break; }
    }
  }
  return r;
}
