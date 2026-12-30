// Flecha del cajón (hacia la vivienda por viento y hacia abajo a largo plazo) y cartelas de acero al forjado.
// El cálculo (src/flecha/nucleo.txt) corre en un Web Worker. ESTIMACIÓN sin contrastar con ensayo.
// Hipótesis en config/tarifas.js → flecha.
import NUCLEO from './flecha/nucleo.txt';
import { material } from './precio.js';
import { placaDe } from './placa.js';

export const FLECHA_POR_DEFECTO = {
  cp: 0.8, parteExt: 50, limite: 500, limiteViento: 200, cartela_ud: null, revocoE: 5000, revocoResistencia: 0.4,
  marcos: { alu60: { nombre: 'Aluminio, serie de 60 mm', EI: 9 }, alu70: { nombre: 'Aluminio, serie de 70 mm', EI: 12 }, alu85: { nombre: 'Aluminio, serie de 85 mm', EI: 18 }, pvc: { nombre: 'PVC con refuerzo de acero', EI: 5 }, nd: { nombre: 'No lo sé (no se cuenta)', EI: 0 } },
};
export const opcionesFlecha = tar => ({ ...FLECHA_POR_DEFECTO, ...(tar.flecha || {}) });
export const LIMITES_FLECHA = { revoco: [0, 40], cartelasMax: 6 };
// Cartela de 3 mm con doble pliegue y fondo igual a la pared interior menos los 5 mm (tapa) del taco en T de EPS, dos escuadras de OSB de 15 mm calzadas contra el forjado y el hueco relleno de espuma.
// k (N/mm), anclaje (N de tiro por M8 y N de empuje) y empuje (N, máximo calculado) salen del cálculo con contacto y plastificación
// de P250/L45/H230 (repositorio de la flecha, validacion/). Las demás medidas se llevan con cartela.js, en proporción a «ref»:
// comprobado con fondos de 30 mm (rigidez y tiro, 2 %) y de 60 mm (rigidez 6 % alta, tiro 9 % bajo; sobra margen).
// Con un fondo de 25 mm el cálculo no converge: fondoMin deja fuera las paredes de menos de 35 mm.
// separacion: distancia máxima entre apoyos (mm). espuma: E prudente, estimado de la compresión al 10 % de fichas comerciales.
export const CARTELA = { ancho: 110, espesor: 3, tapa: 5, saliente: 20, k: 208, anclaje: 6.1, empuje: 714, fondoMin: 30, separacion: 850,
  ref: { d: 40, h: 250, k: 448.7, tension: 0.3664, anclaje: 6.239 }, espuma: { E: 0.1, e: 20 } };

// Lo que el modelo no contempla: motivo, o '' si se puede calcular
export function motivoNoCalculada(c) {
  if (c.recSup || c.recInt || c.recExt) return 'no se calcula con recrecidos';
  if (c.premarco) return 'no se calcula sobre premarco metálico';
  if (c.lamina) return 'no se calcula con lámina acústica';
  if (c.material !== 'eps_g') return 'solo se calcula con EPS grafitado de 32 kg/m³';
  if (!(c.alto >= 300 && c.alto <= 4000)) return 'indica el alto del hueco';
  if (!(c.revoco >= LIMITES_FLECHA.revoco[0] && c.revoco <= LIMITES_FLECHA.revoco[1])) return `revoco: entre ${LIMITES_FLECHA.revoco[0]} y ${LIMITES_FLECHA.revoco[1]} mm`;
  return '';
}
// Datos del cálculo. viento: { zona, entorno, altura } de la obra, los mismos de la persiana.
export function datosFlecha(c, viento, tar) {
  const op = opcionesFlecha(tar), pl = placaDe(c, tar.placasYeso || {}), marco = op.marcos[c.marco] || op.marcos.nd;
  return {
    ancho: c.ancho, viento: { zona: viento.zona, entorno: viento.entorno, altura: viento.altura, cp: op.cp }, limite: op.limite, limiteViento: op.limiteViento, resistencia: op.revocoResistencia,
    cartelas: c.cartelas === 'auto' ? 'auto' : Number(c.cartelas) || 0, cartela: CARTELA, maxCartelas: LIMITES_FLECHA.cartelasMax,
    modelo: { P: c.P, L: c.L, H: c.H, grande: !!c.grande, luz: c.ancho + c.apoyoIzq + c.apoyoDer - c.testero, Eeps: 8.4, fluencia: 7, revExt: 0, revInt: pl ? pl.masa : 0, extra: 0, h: 4,
      reparto: 'repartido', parteExt: op.parteExt, altoVentana: c.alto, EImarco: marco.EI, revoco: c.revoco > 0 ? { e: c.revoco, E: op.revocoE } : null },
  };
}

// Se ejecuta dentro del Worker (y en las pruebas): solo usa sus argumentos.
export function resolver(o, FC, CF) {
  const lim = o.ancho / o.limite, limViento = o.ancho / o.limiteViento, K = o.cartela, d = o.modelo.L - K.tapa, presion = FC.presionViento(o.viento.zona, o.viento.entorno, o.viento.altura, o.viento.cp).presion;
  const cabe = d >= Math.max(K.fondoMin, CF.fondoMinimo(K.espesor)), max = cabe ? Math.min(o.maxCartelas, Math.floor(o.ancho * 0.8 / K.ancho)) : 0;
  let pieza = null, anc = null;
  const con = N => {
    if (N && !pieza) { const q = CF.calcular({ b: K.ancho, d, t: K.espesor, h: o.modelo.H + K.saliente }), R = K.ref; pieza = { k: K.k * q.k / R.k, anclaje: K.anclaje * q.anclaje / R.anclaje, empuje: K.empuje * R.tension / q.tension }; anc = CF.anclaje({ hef: 45, c: 100, s: K.ancho / 2, Nrkp: 9.5 }); }
    const r = FC.calcular({ ...o.modelo, viento: presion, espuma: N ? K.espuma : null, cartelas: N ? { N, donde: 'interior', ancho: K.ancho, k: pieza.k, nmax: 11 } : null });
    const F = 1.5 * r.dentro.reaccion, traccion = N ? F * pieza.anclaje / 1000 : 0;
    const x = { N, lim, limViento, presion, dentro: r.dentro.final.valor, exterior: r.dentro.exterior.valor, interior: r.dentro.interior.valor, abajo: r.abajo.final.valor, inicial: r.abajo.inicial.valor,
      revoco: r.revoco.traccion, empuje: N ? F : 0, empujeMax: N ? pieza.empuje : 0, traccion, Nrd: N ? anc.Nrd : 0, fondo: d };
    x.motivos = [];
    if (x.dentro > limViento) x.motivos.push('viento');
    if (x.abajo > lim) x.motivos.push('peso');
    if (N && (F > x.empujeMax || traccion > anc.Nrd)) x.motivos.push('cartela');
    if (N && o.ancho / (N + 1) > K.separacion) x.motivos.push('separacion');
    if (o.modelo.revoco && x.revoco > o.resistencia) x.motivos.push('revoco');
    return { x, r };
  };
  let s;
  if (o.cartelas === 'auto') {
    for (let N = 0; N <= max; N++) {
      const n = con(N);
      // Se para si cumple todo lo que las cartelas pueden arreglar, o si una más ya no mejora la flecha
      if (s && !s.x.motivos.some(m => m === 'cartela' || m === 'separacion') && s.x.dentro - n.x.dentro < 0.02 * n.x.dentro) break;
      s = n;
      if (!n.x.motivos.some(m => m !== 'peso')) break;
    }
  } else {
    s = con(Math.min(o.cartelas, max));
    if (o.cartelas > max) s.x.motivos.push('caben');
  }
  if (!cabe && s.x.motivos.length) s.x.motivos.push('pared');
  s.x.cumple = !s.x.motivos.length;
  const m = s.r.malla, g = s.r.geo, vis = m.celdas.filter(q => q.eps + q.osb + q.acero + q.revoco > 0.4);
  const dibujo = { X: Array.from(m.X), Y: Array.from(m.Y), u: Array.from(s.r.dentro.u), P: g.P, H: g.H, e: g.eRev, celdas: vis.map(q => ({ n: Array.from(q.n), c: q.revoco ? 3 : q.acero > 0.2 ? 2 : q.osb > 0.5 ? 1 : 0 })) };
  return { resumen: s.x, dibujo };
}

let url = null, cola = Promise.resolve();
export function calcularFlecha(datos) {
  const tarea = () => new Promise((ok, ko) => {
    if (!url) url = URL.createObjectURL(new Blob([`${NUCLEO}\nconst resolver=${resolver.toString()};\nonmessage=e=>{try{postMessage({r:resolver(e.data,FlechaCajon,CartelaForjado)})}catch(er){postMessage({mensaje:er.message})}};`], { type: 'text/javascript' }));
    const w = new Worker(url);
    w.onmessage = e => { w.terminate(); e.data.r ? ok(e.data.r) : ko(new Error(e.data.mensaje)); };
    w.onerror = er => { w.terminate(); ko(new Error(er.message || 'error en el cálculo')); };
    w.postMessage(datos);
  });
  const p = cola.then(tarea, tarea); cola = p.catch(() => {}); return p;
}

export function textoMotivos(r, L) {
  const T = { viento: 'la flecha por viento supera el límite', peso: 'la flecha hacia abajo supera el límite y las cartelas no la reducen', cartela: 'la cartela o sus anclajes no resisten', revoco: 'el revoco se fisuraría', separacion: 'las cartelas quedan demasiado separadas',
    caben: 'no caben tantas cartelas', pared: `en la pared de ${L} mm la cartela no es viable (mínimo ${CARTELA.fondoMin + CARTELA.tapa} mm)` };
  return r.motivos.map(m => T[m]).join('; ');
}
export const textoCartelas = n => (n ? `${n} cartela${n > 1 ? 's' : ''}` : 'sin cartelas');

// Sección deformada por el viento
export function pintarDeformada(cv, d, valor) {
  const W = cv.clientWidth; if (!W) return;
  const al = W * 0.95, dp = window.devicePixelRatio || 1, esc = [1, 2, 5, 10, 20, 50, 100].filter(e => e * valor <= 45).pop() || 1;
  cv.style.height = al + 'px'; cv.width = W * dp; cv.height = al * dp;
  const c = cv.getContext('2d'); c.scale(dp, dp);
  const s = Math.min((W - 20) / (d.P + d.e + 60), (al - 80) / (d.H + 20)), px = x => 10 + s * (x + 50), py = y => al - 38 - s * y;
  const q = (n, k) => { c.beginPath(); n.forEach((i, j) => c[j ? 'lineTo' : 'moveTo'](px(d.X[i] + k * d.u[3 * i]), py(d.Y[i] + k * d.u[3 * i + 1]))); c.closePath(); c.fill(); c.stroke(); };
  c.lineWidth = 0.6; c.fillStyle = c.strokeStyle = '#dedcd2'; for (const x of d.celdas) q(x.n, 0);
  for (const x of d.celdas) { c.fillStyle = c.strokeStyle = ['#868b90', '#b07a2a', '#1d1d1d', '#cdb98c'][x.c]; q(x.n, esc); }
  c.font = '600 13px "Open Sans",sans-serif'; c.fillStyle = '#333'; c.fillText('Interior', 10, 20); c.textAlign = 'right'; c.fillText('Exterior', W - 10, 20);
  c.textAlign = 'center'; c.fillText(`Por viento, dibujada ×${esc}`, W / 2, al - 12);
}
