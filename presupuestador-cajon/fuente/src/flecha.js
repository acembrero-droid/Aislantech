// Flecha del cajón (hacia la vivienda por viento y hacia abajo a largo plazo) y cartelas de acero al forjado.
// El cálculo (src/flecha/nucleo.txt) corre en un Web Worker. ESTIMACIÓN sin contrastar con ensayo.
// Hipótesis en config/tarifas.js → flecha.
import NUCLEO from './flecha/nucleo.txt';
import { material } from './precio.js';
import { placaDe } from './placa.js';

export const FLECHA_POR_DEFECTO = {
  cp: 0.8, parteExt: 50, limite: 500, limiteViento: 200, cartela_ud: null, revocoE: 5000, revocoResistencia: 0.4, placa: { E: { estandar: 1000, acustica: 1500 }, resistencia: { estandar: 0.5, acustica: 0.75 }, fluencia: 3 },
  marcos: { alu60: { nombre: 'Aluminio, serie de 60 mm', EI: 9 }, alu70: { nombre: 'Aluminio, serie de 70 mm', EI: 12 }, alu85: { nombre: 'Aluminio, serie de 85 mm', EI: 18 }, pvc: { nombre: 'PVC con refuerzo de acero', EI: 5 }, nd: { nombre: 'No lo sé (no se cuenta)', EI: 0 } },
};
// Resistencia a tracción (MPa) que se admite en la placa de yeso, según su tipo
export const resistenciaPlaca = (pl, op) => op.placa.resistencia[pl.tipo] ?? op.placa.resistencia.estandar;
export const opcionesFlecha = tar => ({ ...FLECHA_POR_DEFECTO, ...(tar.flecha || {}) });
export const LIMITES_FLECHA = { revoco: [0, 40], inercia: [1, 500], cartelasMax: 6 };
// Marco con la inercia que da el cliente (cm⁴, la que trabaja frente al viento). E en GPa. En PVC, la inercia es la del refuerzo de acero.
export const MATERIALES_MARCO = { aluminio: { nombre: 'Aluminio', E: 70 }, acero: { nombre: 'Acero (refuerzo del PVC)', E: 210 }, madera: { nombre: 'Madera', E: 11 } };
export const inerciaValida = c => c.inercia >= LIMITES_FLECHA.inercia[0] && c.inercia <= LIMITES_FLECHA.inercia[1];
// Rigidez EI en kN·m². Sin una inercia válida no se cuenta el marco (del lado seguro): así un olvido no quita cartelas.
export function rigidezMarco(c, marcos) {
  if (c.marco === 'propio') return inerciaValida(c) ? (MATERIALES_MARCO[c.inerciaMat] || MATERIALES_MARCO.madera).E * c.inercia / 100 : 0;
  return (marcos[c.marco] || marcos.nd).EI;
}
// Cartela de 4 mm en U, con doble pliegue solo arriba, pieza regulable de plástico abajo (PIEZA) y fondo igual a la pared interior menos los 5 mm (tapa) del taco en T de EPS, dos escuadras de OSB de 15 mm calzadas contra el forjado y el hueco relleno de espuma.
// k (N/mm) y anclaje (N de tiro por M10 y N de empuje) salen del cálculo con contacto y plastificación de P250/L45/H230, con la pieza bajada 25 mm y el peor sentido del viento
// (repositorio de la flecha, validacion/). Las demás medidas se llevan con cartela.js, en proporción a «ref»; con fondo 30 queda del lado seguro.
// empuje: N admisibles por cartela (viento × 1,5). Calculada hasta 1.100 N; el tope se mantiene por prudencia, sin ensayo.
// altoMax: hasta esa altura (mm) vale el tope entero; por encima baja en proporción (mismo momento). Calculado con contacto hasta 400 mm; más alto, extrapolado.
// m10: hef empotramiento, c distancia al canto (mm), Nrkp extracción característica en hormigón C20/25 fisurado (kN). 100 es el máximo homologado para M10; exige forjado de 150 mm o más. sep: separación entre los dos M10 (mm); más no cabe en 110.
// espuma: E prudente, estimado de la compresión al 10 % de fichas comerciales.
export const CARTELA = { ancho: 110, espesor: 4, tapa: 5, saliente: 20, sep: 70, k: 350, anclaje: 7.5, empuje: 950, altoMax: 300, fondoMin: 30, m10: { hef: 100, c: 100, Nrkp: 15.6 },
  ref: { d: 40, h: 250, k: 1652.04, tension: 0.11106, anclaje: 5.3599 }, espuma: { E: 0.1, e: 20 } };

// Pieza regulable de plástico rígido entre la parte baja de la cartela y la carpintería (medidas en mm). Apoya en el alma y se aprieta con dos M8
// por colisos verticales. Propuesta de diseño, sin ensayo ni molde: material y medidas a confirmar por un técnico.
export const PIEZA = { material: 'poliamida con 30 % de fibra de vidrio', alto: 80, ancho: 98, respaldo: 12, base: 14, regula: 30, coliso: [10.75, 49.25], anchoColiso: 8.5, ejeM8: 45, sepAlma: 72, sepMarco: 25, nervios: [[-2.5, 2.5], [22, 26], [-26, -22], [46, 49], [-49, -46]] };

// Cintas metálicas de serie, atornilladas a las dos T (interior y exterior) y fijadas al forjado: sujetan el peso (solo a tracción), no el viento.
// k: rigidez de cinta, tornillo y taco (N/mm), estimada; entre 100 y 5000 la flecha cambia menos de 0,3 mm.
export const CINTAS = { paso: 800, donde: 'ambas', k: 500, ancho: 30 };
export const numCintas = r => (r.cintas || []).length * (r.carasCinta || 1);
export const SEPARACION_CINTA = 110;   // de eje de cinta a eje de cartela: la cartela interrumpe la T

// Lo que el modelo no contempla: motivo, o '' si se puede calcular
export function motivoNoCalculada(c) {
  if (c.premarco) return 'no se calcula sobre premarco metálico';
  if (c.material !== 'eps_g') return 'solo se calcula con EPS grafitado de 32 kg/m³';
  if (!(c.alto >= 300 && c.alto <= 4000)) return 'indica el alto del hueco';
  if (!(c.revoco >= LIMITES_FLECHA.revoco[0] && c.revoco <= LIMITES_FLECHA.revoco[1])) return `revoco: entre ${LIMITES_FLECHA.revoco[0]} y ${LIMITES_FLECHA.revoco[1]} mm`;
  return '';
}
// Datos del cálculo. viento: { zona, entorno, altura } de la obra, los mismos de la persiana.
export function datosFlecha(c, viento, tar) {
  const op = opcionesFlecha(tar), pl = placaDe(c, tar.placasYeso || {}), la = c.lamina ? (tar.laminaAcustica || {}).densidad || 1600 : 0, rec = { sup: c.recSup || 0, int: c.recInt || 0, ext: c.recExt || 0 };
  return {
    ancho: c.ancho, viento: { zona: viento.zona, entorno: viento.entorno, altura: viento.altura, cp: op.cp }, limite: op.limite, limiteViento: op.limiteViento, resistencia: op.revocoResistencia, ...(pl ? { resistenciaPlaca: resistenciaPlaca(pl, op) } : {}),
    cartelas: c.cartelas === 'auto' ? 'auto' : Number(c.cartelas) || 0, cartela: CARTELA, cintas: { ...CINTAS, ...(op.cintas || {}) }, maxCartelas: LIMITES_FLECHA.cartelasMax,
    modelo: { P: c.P, L: c.L, H: c.H, grande: !!c.grande, luz: c.ancho + c.apoyoIzq + c.apoyoDer - c.testero, Eeps: 8.4, fluencia: 7, revExt: 0, revInt: (pl ? pl.masa : 0) + la * (c.lamina || 0) / 1000, ...(pl ? { placa: { e: pl.espesorTotal, E: op.placa.E[pl.tipo] ?? op.placa.E.estandar, fluencia: op.placa.fluencia } } : {}), ...(c.lamina ? { lamina: c.lamina } : {}), ...(rec.sup || rec.int || rec.ext ? { rec } : {}), extra: 0, h: 4,
      reparto: 'repartido', parteExt: op.parteExt, altoVentana: c.alto, EImarco: rigidezMarco(c, op.marcos), revoco: c.revoco > 0 ? { e: c.revoco, E: op.revocoE } : null },
  };
}

// Se ejecuta dentro del Worker (y en las pruebas): solo usa sus argumentos.
export function resolver(o, FC, CF) {
  const lim = o.ancho / o.limite, limViento = o.ancho / o.limiteViento, K = o.cartela, d = o.modelo.L - K.tapa, rec = o.modelo.rec || {}, alto = o.modelo.H + (rec.sup || 0) + K.saliente, presion = FC.presionViento(o.viento.zona, o.viento.entorno, o.viento.altura, o.viento.cp).presion;
  const cabe = d >= Math.max(K.fondoMin, CF.fondoMinimo(K.espesor)), max = cabe ? Math.min(o.maxCartelas, Math.floor(o.ancho * 0.8 / K.ancho)) : 0;
  let pieza = null, anc = null;
  const memo = new Map(), zs = o.cintas.paso > 0 ? FC.posicionesCintas(o.modelo.luz, o.cintas.paso) : [];
  const con = (N, campo) => {
    if (N && !pieza) { const q = CF.calcular({ b: K.ancho, d, t: K.espesor, h: alto, sep: K.sep }), R = K.ref; pieza = { k: K.k * q.k / R.k, anclaje: K.anclaje * q.anclaje / R.anclaje, empuje: K.empuje * Math.min(1, K.altoMax / alto) }; anc = CF.anclaje({ ...K.m10, s: K.sep }); }
    const r = FC.calcular({ ...o.modelo, viento: presion, memo, campo, nmax: 11, cintas: { ...o.cintas, zs }, espuma: N ? K.espuma : null, cartelas: N ? { N, donde: 'interior', ancho: K.ancho, k: pieza.k, nmax: 11 } : null });
    const F = 1.5 * r.dentro.reaccion, traccion = N ? F * pieza.anclaje / 1000 : 0;
    const x = { N, lim, limViento, presion, dentro: r.dentro.final.valor, exterior: r.dentro.exterior.valor, interior: r.dentro.interior.valor, abajo: r.abajo.final.valor, inicial: r.abajo.inicial.valor, abajoSin: r.abajo.sinCintas.valor, cintas: zs, carasCinta: o.cintas.donde === 'ambas' ? 2 : 1, tiroCinta: Math.max(0, ...r.abajo.cintas.map(c => c.R)),
      luz: o.modelo.luz, zCartelas: FC.posiciones(o.modelo.luz, N),
      revoco: r.revoco.traccion, placa: r.placa.traccion, empuje: N ? F : 0, empujeMax: N ? pieza.empuje : 0, traccion, Nrd: N ? anc.Nrd : 0, fondo: d, alto };
    x.motivos = [];
    if (x.dentro > limViento) x.motivos.push('viento');
    if (x.abajo > lim) x.motivos.push('peso');
    if (N && (F > x.empujeMax || traccion > anc.Nrd)) x.motivos.push('cartela');
    if (o.modelo.revoco && x.revoco > o.resistencia) x.motivos.push('revoco');
    if (o.modelo.placa && x.placa > o.resistenciaPlaca) x.motivos.push('placa');
    return { x, r };
  };
  let s;
  if (o.cartelas === 'auto') {
    // Los recrecidos van pegados: nunca quitan cartelas respecto al mismo cajón sin ellos
    const min = o.modelo.rec ? Math.min(max, resolver({ ...o, modelo: { ...o.modelo, rec: undefined } }, FC, CF).resumen.N) : 0;
    for (let N = min; N <= max; N++) {
      const n = con(N);
      // Se para si cumple todo lo que las cartelas pueden arreglar, o si una más ya no mejora la flecha
      if (s && !s.x.motivos.includes('cartela') && s.x.dentro - n.x.dentro < 0.02 * n.x.dentro) break;
      s = n;
      if (!n.x.motivos.some(m => m !== 'peso')) break;
    }
  } else {
    s = con(Math.min(o.cartelas, max));
    if (o.cartelas > max) s.x.motivos.push('caben');
  }
  if (!cabe && s.x.motivos.length) s.x.motivos.push('pared');
  s.x.cumple = !s.x.motivos.length;
  const k = con(s.x.N, true).r.campo, m = s.r.malla, g = s.r.geo, vis = m.celdas.filter(q => q.eps + q.osb + q.acero + q.revoco + q.placa > 0.4);
  const dibujo = { X: Array.from(m.X), Y: Array.from(m.Y), u: Array.from(s.r.dentro.u), uPeso: Array.from(s.r.abajo.u), campo: k, P: g.P + g.re, H: g.H + g.rs, x0: g.ri + g.ePla, e: g.eRev, celdas: vis.map(q => ({ n: Array.from(q.n), c: q.revoco ? 3 : q.acero > 0.2 ? 2 : q.osb > 0.5 ? 1 : 0 })) };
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
  const T = { viento: 'la flecha por viento supera el límite', peso: 'la flecha hacia abajo supera el límite aun con las cintas fijadas', cartela: (r.dentro <= r.limViento ? 'la flecha por viento cumple, pero ' : '') + [r.empuje > r.empujeMax && `cada cartela recibiría ${Math.round(r.empuje)} N y se admiten ${Math.round(r.empujeMax)}`, r.traccion > r.Nrd && `cada anclaje tiraría ${r.traccion.toFixed(1).replace('.', ',')} kN y se admiten ${r.Nrd.toFixed(1).replace('.', ',')}`].filter(Boolean).join('; ') + '. Pon más cartelas', revoco: 'el revoco se fisuraría',
    placa: 'la placa de yeso se fisuraría', caben: 'no caben tantas cartelas', pared: `en la pared de ${L} mm la cartela no es viable (mínimo ${CARTELA.fondoMin + CARTELA.tapa} mm)` };
  return r.motivos.map(m => T[m]).join('; ');
}
export const textoCartelas = n => (n ? `${n} cartela${n > 1 ? 's' : ''}` : 'sin cartelas');
