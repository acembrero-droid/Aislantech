// Puente térmico puntual de la cartela al forjado (3 mm, dos escuadras de OSB), con un taco en T de EPS grafitado que llena
// su hueco y tapa con 5 mm los cantos de acero y de OSB por la cara de la vivienda. Con 3 mm en vez de 5 el fRsi baja a 0,69–0,70.
// χ (W/K por cartela) y fRsi local, de un cálculo 3D por volúmenes finitos (repositorio de la flecha, validacion/cartela-termica/),
// con las hipótesis del cálculo 2D: cámara bien ventilada, base y coronación adiabáticas. Acero λ 50, EPS λ 0,031. ESTIMACIÓN.
// Tabla a H 230: filas = pared interior L (mm); columnas = resistencia de la placa de yeso R (m²K/W).
const LS = [35, 45, 60, 80], RS = [0, 0.05, 0.1];
const CHI = [[0.0201, 0.0193, 0.0180], [0.0234, 0.0227, 0.0213], [0.0271, 0.0264, 0.0250], [0.0303, 0.0297, 0.0283]];
const FRSI = [[0.538, 0.716, 0.763], [0.542, 0.724, 0.772], [0.547, 0.731, 0.780], [0.555, 0.738, 0.788]];
function tramo(xs, x) {
  const v = Math.min(xs[xs.length - 1], Math.max(xs[0], x)); let i = 0;
  while (i < xs.length - 2 && v > xs[i + 1]) i++;
  return [i, (v - xs[i]) / (xs[i + 1] - xs[i])];
}
function interpolar(T, L, R) {
  const [i, f] = tramo(LS, L), [j, g] = tramo(RS, R);
  return (T[i][j] * (1 - g) + T[i][j + 1] * g) * (1 - f) + (T[i + 1][j] * (1 - g) + T[i + 1][j + 1] * g) * f;
}
// s: resumen térmico 2D { U, fRsi, fRsiMin }. N cartelas en un cajón de hueco «ancho». pl: placa de yeso { espesorTotal, lambda } o null.
export function conCartelasTermico(s, { L, H, ancho, N, pl }) {
  if (!s || !(N > 0)) return null;
  const R = pl ? pl.espesorTotal / 1000 / pl.lambda : 0;
  const chi = interpolar(CHI, L, R) * (H + 8.75) / 238.75;   // proporcional a la altura: comprobado con H 280 (< 2 %)
  const fRsi = Math.min(s.fRsi, interpolar(FRSI, L, R));
  return { N, chi, U: s.U + N * chi / (ancho * H * 1e-6), fRsi, cumple: fRsi >= s.fRsiMin - 1e-12, fRsiMin: s.fRsiMin };
}
