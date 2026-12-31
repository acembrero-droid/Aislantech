// Puente térmico puntual de la cartela al forjado (4 mm, dos escuadras de OSB), con un taco en T de EPS grafitado que llena
// su hueco y tapa con 5 mm los cantos de acero y de OSB por la cara de la vivienda. Con 3 mm de taco en vez de 5 el fRsi baja a 0,69–0,70.
// χ (W/K por cartela) y fRsi local, de un cálculo 3D por volúmenes finitos (repositorio de la flecha, validacion/cartela-termica/),
// con las hipótesis del cálculo 2D: cámara bien ventilada, base y coronación adiabáticas. Acero λ 50, EPS λ 0,031. ESTIMACIÓN.
// Tabla a H 230: filas = pared interior L (mm); columnas = resistencia de la placa de yeso R (m²K/W).
const LS = [35, 45, 60, 80], RS = [0, 0.05, 0.1];
const CHI = [[0.0208, 0.0199, 0.0186], [0.0242, 0.0234, 0.0219], [0.0279, 0.0272, 0.0257], [0.0312, 0.0305, 0.0291]];
const FRSI = [[0.536, 0.713, 0.760], [0.539, 0.721, 0.768], [0.543, 0.727, 0.777], [0.550, 0.734, 0.784]];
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
export function conCartelasTermico(s, { L, H, ancho, N, pl, rec = {}, lambdaRec = 0.031 }) {
  if (!s || !(N > 0)) return null;
  // Con recrecido interior, su resistencia se suma a la de la placa; la tabla acaba en R 0,1 y no se extrapola: queda del lado seguro.
  // Con recrecido superior, la cartela crece lo mismo y χ se lleva en proporción a la altura.
  const R = (pl ? pl.espesorTotal / 1000 / pl.lambda : 0) + (rec.int || 0) / 1000 / lambdaRec, Hc = H + (rec.sup || 0);
  const chi = interpolar(CHI, L, R) * (Hc + 8.75) / 238.75;   // proporcional a la altura: comprobado con H 280 (< 2 %)
  const fRsi = Math.min(s.fRsi, interpolar(FRSI, L, R));
  return { N, chi, U: s.U + N * chi / (ancho * Hc * 1e-6), fRsi, cumple: fRsi >= s.fRsiMin - 1e-12, fRsiMin: s.fRsiMin };
}
