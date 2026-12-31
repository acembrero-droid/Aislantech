// Apoyos laterales de madera: un tablero OSB de 15 mm, plano, en cada extremo, entre las dos paredes y a ras de la base. Va del
// extremo del cajón (cara exterior del testero, que se recorta encima) a la jamba, y su parte central sobresale 30 mm hacia el hueco
// para atornillar la tapa de registro. A cada lado del saliente queda un rebaje, enrasado con la jamba, por el que pasa la persiana:
// el interior (junto a la ventana) o el exterior. La pieza es la misma en los dos casos. Medidas en mm. El rebaje es una PROPUESTA.
export const APOYO = { e: 15, saliente: 30, rebaje: 35, centroMin: 30, guia: 15 };
export const SALIDAS = { ext: 'Por fuera, alejada de la ventana', int: 'Por dentro, junto a la ventana' };
export const salidaDe = c => (c && c.salida === 'int' ? 'int' : 'ext');

// Contorno en planta: [x, z], con z = 0 en la jamba y positivo hacia el hueco. fondo: del extremo del cajón a la jamba.
export function apoyo(sec, fondo) {
  const { a, b } = sec, R = APOYO.rebaje, s = APOYO.saliente, centro = b - a - 2 * R, cabe = centro >= APOYO.centroMin;
  return { cabe, centro: cabe ? centro : 0, ancho: b - a, largo: fondo + (cabe ? s : 0), x0: a + R, x1: b - R,
    pts: cabe ? [[a, -fondo], [b, -fondo], [b, 0], [b - R, 0], [b - R, s], [a + R, s], [a + R, 0], [a, 0]] : [[a, -fondo], [b, -fondo], [b, 0], [a, 0]] };
}
// Superficie que se cobra: el rectángulo que circunscribe cada pieza, sin descontar los rebajes (m², las dos)
export const m2Apoyos = (sec, cfg) => [cfg.apoyoIzq, cfg.apoyoDer].reduce((m, f) => { const a = apoyo(sec, f); return m + a.ancho * a.largo / 1e6; }, 0);
// Ø máximo del rollo: lo que admite la cámara y, además, sin tocar los salientes, que quedan justo debajo del rollo.
export function rolloMaximo(sec) {
  const { cy, D } = sec.rollo;
  return apoyo(sec, 0).cabe ? Math.min(D, 2 * (cy - APOYO.e)) : D;
}
export const limitaApoyo = sec => rolloMaximo(sec) < sec.rollo.D - 1e-6;
// Altura de cajón con la que el saliente ya no limita el rollo (null si ya no limita)
export const alturaLibre = sec => (limitaApoyo(sec) ? Math.ceil(sec.H + (sec.rollo.D - rolloMaximo(sec)) / 2) : null);
// Eje del paño y de la guía
export const ejePersiana = (sec, salida) => (salida === 'int' ? sec.a + APOYO.guia : sec.b - APOYO.guia);
