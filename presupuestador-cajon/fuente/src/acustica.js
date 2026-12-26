// Atenuación acústica a ruido aéreo: ESTIMACIÓN DE REFERENCIA por inferencia (no es un ensayo).
// Modelo: la cámara del rollo está abierta al exterior por la ranura de las lamas, así que la barrera entre
// el exterior y la habitación es la pared interior del cajón (EPS + lámina acústica + placa de yeso si se marca).
//  · R_A de cada franja con la ley de masa empírica del DB-HR para elementos de una hoja:
//      m ≤ 150 kg/m²: R_A = 16,6·log m + 5      m > 150 kg/m²: R_A = 36,5·log m − 38,5   (dBA)
//  · Franja inferior (de la base al canto de la lámina, o a la tapa sin lámina): EPS + lámina + PYL (+ recrecido interior).
//    Franja superior (resto, ≈ 36–40 mm): EPS + inserto OSB + PYL.
//  · R_A compuesto por áreas: −10·log Σ fᵢ·10^(−Rᵢ/10).
//  · Elemento pequeño: D_n,e,A = R_A + 10·log(A0 / S), A0 = 10 m², S = cara interior del cajón (H × longitud).
// No considera rendijas, juntas, testeros, transmisión por la obra, resonancias de la rigidez del EPS ni la coincidencia.
import { areaPieza } from './geometria.js';

export const ACUSTICA_POR_DEFECTO = { densidadEPS: 20, densidadOSB: 600, pyl_kg_m2: 8.6, densidadLamina: 1600, A0: 10, masaMinimaFiable: 5 };
export const raLeyMasa = m => Math.max(0, m <= 150 ? 16.6 * Math.log10(m) + 5 : 36.5 * Math.log10(m) - 38.5);

export function atenuacion(sec, cfg, opciones = {}) {
  const o = { ...ACUSTICA_POR_DEFECTO, ...opciones };
  const H = sec.H, yT = sec.yTapa ?? H - 40, pared = sec.piezas.find(p => p.id === 'paredInt');
  const tEPS = areaPieza(pared) / H;                                      // espesor medio de la pared interior (mm)
  // Recrecido interior (EPS grafitado): suma su masa a las dos franjas de la pared interior.
  const rInt = (sec.rec && sec.rec.int) || 0, mRec = (o.densidadRecrecido ?? o.densidadEPS) * rInt / 1000;
  const mEPS = o.densidadEPS * tEPS / 1000 + mRec, mPyl = cfg.pyl ? (o.masaPlaca ?? o.pyl_kg_m2) : 0;      // masaPlaca: total de las placas (src/placa.js)
  const e = (sec.lamina && sec.lamina.espesor) || 0, mLam = o.densidadLamina * e / 1000;
  const mInf = mEPS + mLam + mPyl, mSup = mEPS + o.densidadOSB * 9 / 1000 + mPyl;
  const fInf = (e && sec.lamina.yMax ? sec.lamina.yMax : yT) / H, rInf = raLeyMasa(mInf), rSup = raLeyMasa(mSup);
  const RA = -10 * Math.log10(fInf * 10 ** (-rInf / 10) + (1 - fInf) * 10 ** (-rSup / 10));
  const S = H * (cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer) / 1e6;
  return { RA, rInf, rSup, mInf, mSup, S, Dne: RA + 10 * Math.log10(o.A0 / S), fiable: mInf >= o.masaMinimaFiable, lamina: e, pyl: !!cfg.pyl, mPyl, mRec };
}

export const AVISO_ACUSTICA = 'Valor orientativo, calculado por inferencia: ley de masa empírica del DB-HR (RA = 16,6·log m + 5) sobre la pared interior del cajón y normalización a 10 m² para elementos pequeños. No es un ensayo: no sustituye al Dn,e,w (C; Ctr) medido según UNE-EN ISO 10140-2 y UNE-EN ISO 717-1, ni sirve para justificar el DB-HR, que pide el Dn,e,Atr de ensayo. No tiene en cuenta rendijas, juntas, testeros, transmisiones por la obra ni la rigidez del EPS. En la práctica, la estanqueidad de las juntas suele decidir el aislamiento real.';
