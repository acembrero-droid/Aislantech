// Piezas de la cartela al forjado en 3D, comunes al modelo general (vista3d.js) y al detalle de «Fijación a la obra» (detalle3d.js).
// Cartela de acero en U, con doble pliegue solo arriba, y pieza regulable de plástico rígido que une su parte baja con la carpintería.
// Ejes del visor: x de la vivienda (0) a la calle, y vertical, z a lo largo del cajón. Medidas en mm.
import { Shape, Path, ExtrudeGeometry, CylinderGeometry, Vector2 } from 'three';
import { CARTELA, PIEZA } from './flecha.js';

const rect = (a0, b0, a1, b1) => new Shape([[a0, b0], [a1, b0], [a1, b1], [a0, b1]].map(p => new Vector2(...p)));
function ranura(c, y0, y1, d) { const h = new Path(), r = d / 2; h.moveTo(c + r, y0 + r); h.lineTo(c + r, y1 - r); h.absarc(c, y1 - r, r, 0, Math.PI, false); h.lineTo(c - r, y0 + r); h.absarc(c, y0 + r, r, Math.PI, 2 * Math.PI, false); return h; }

// Piezas de una cartela centrada en z = 0. y1: cara inferior del forjado; alto: de la cartela; baja: lo que asoma la pieza de plástico por debajo.
export function piezasCartela({ L, tapa, y1, alto, baja }) {
  const e = CARTELA.espesor, A = CARTELA.ancho / 2, y0 = y1 - alto, yB = y0 - baja, xa = L - e, xe = (L + tapa - e) / 2, P = PIEZA, o = [];
  const pon = (grupo, mat, info, geo) => o.push({ grupo, mat, info, geo });
  // Placas perpendiculares a x: el contorno va en (z, y)
  const enX = (s, x0, x1) => { const g = new ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false, curveSegments: 10 }); g.rotateY(Math.PI / 2); g.translate(x0, 0, 0); return g; };   // (z, y) → z cambia de signo: las piezas son simétricas
  const enZ = (s, z0, z1) => { const g = new ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 10 }); g.translate(0, 0, z0); return g; };
  const enY = (s, h0, h1) => { const g = new ExtrudeGeometry(s, { depth: h1 - h0, bevelEnabled: false, curveSegments: 16 }); g.rotateX(Math.PI / 2); g.translate(0, h1, 0); return g; };   // contorno en (x, z)
  const cil = (r, x0, y, z, x1, eje = 'y', lados = 20) => { const g = new CylinderGeometry(r, r, x1 - x0, lados); if (eje === 'x') { g.rotateZ(Math.PI / 2); g.translate((x0 + x1) / 2, y, z); } else if (eje === 'z') { g.rotateX(Math.PI / 2); g.translate(z, y, (x0 + x1) / 2); } else g.translate(y, (x0 + x1) / 2, z); return g; };
  const nC = `Cartela · acero ${e} mm en U, con doble pliegue arriba`;
  const alma = rect(-A, y0, A, y1); alma.holes.push(ranura(0, y0 + 0.65 * alto, y0 + 0.88 * alto, 8)); for (const s of [-1, 1]) alma.holes.push(ranura(s * P.sepAlma / 2, y0 + P.coliso[0], y0 + P.coliso[1], P.anchoColiso));
  pon('cartela', 'CARTELA', nC, enX(alma, xa, L));
  for (const s of [-1, 1]) { const ala = rect(tapa, y0, xa, y1); ala.holes.push(ranura(xe, y0 + 0.65 * alto, y0 + 0.88 * alto, 8), ranura(xe, y0 + 0.19 * alto, y0 + 0.42 * alto, 8)); pon('cartela', 'CARTELA', nC, enZ(ala, s > 0 ? A - e : -A, s > 0 ? A : e - A)); }
  const sup = rect(tapa, e - A, xa, A - e); for (const s of [-1, 1]) { const h = new Path(); h.absarc(xe, s * CARTELA.sep / 2, 6, 0, 2 * Math.PI, false); sup.holes.push(h); }
  pon('cartela', 'CARTELA', `${nC} · contra el forjado`, enY(sup, y1 - 2 * e, y1));
  for (const s of [-1, 1]) {
    const z = s * CARTELA.sep / 2, n = `Anclaje M10 al forjado, ${CARTELA.m10.hef} mm de empotramiento`;
    pon('anclaje', 'ACERO', n, cil(5, y1 - 2 * e - 14, xe, z, y1 + CARTELA.m10.hef)); pon('anclaje', 'ACERO', n, cil(8.5, y1 - 2 * e - 10, xe, z, y1 - 2 * e - 2, 'y', 6)); pon('anclaje', 'ACERO', n, cil(10, y1 - 2 * e - 2, xe, z, y1 - 2 * e));
  }
  // Pieza de plástico: respaldo contra el alma, base sobre la carpintería y nervios
  const nP = `Pieza regulable de plástico rígido (${P.material}) · sube y baja ${P.regula} mm`, xf = tapa + 2, B = P.ancho / 2, yT = yB + P.alto, yM = yB + P.ejeM8;
  const resp = rect(-B, yB, B, yT); for (const s of [-1, 1]) { const h = new Path(); h.absarc(s * P.sepAlma / 2, yM, P.anchoColiso / 2, 0, 2 * Math.PI, false); resp.holes.push(h); }
  pon('pieza', 'PLASTICO', nP, enX(resp, xa - P.respaldo, xa));
  const base = rect(xf, -B, xa - P.respaldo, B); for (const s of [-1, 1]) { const h = new Path(); h.absarc(xe, s * P.sepMarco / 2, 3.25, 0, 2 * Math.PI, false); base.holes.push(h); }
  pon('pieza', 'PLASTICO', nP, enY(base, yB, yB + P.base));
  for (const [z0, z1] of P.nervios) pon('pieza', 'PLASTICO', nP, enZ(new Shape([[xf, yB + P.base], [xa - P.respaldo, yB + P.base], [xa - P.respaldo, yT], [xf, yB + P.base + 6]].map(p => new Vector2(...p))), z0, z1));
  for (const s of [-1, 1]) {
    const z = s * P.sepAlma / 2, n = 'Tornillo M8 de regulación, por el coliso del alma', zm = s * P.sepMarco / 2, m = 'Tornillo de 5,5 mm a la carpintería';
    pon('m8', 'ACERO', n, cil(4, xa - P.respaldo - 10, yM, z, L + 2, 'x')); pon('m8', 'ACERO', n, cil(8.5, L, yM, z, L + 4, 'x')); pon('m8', 'ACERO', n, cil(10, xa - P.respaldo - 1.6, yM, z, xa - P.respaldo, 'x')); pon('m8', 'ACERO', n, cil(7.5, xa - P.respaldo - 8, yM, z, xa - P.respaldo - 1.6, 'x', 6));
    pon('marco', 'ACERO', m, cil(2.75, yB - 25, xe, zm, yB + P.base + 1)); pon('marco', 'ACERO', m, cil(5.5, yB + P.base, xe, zm, yB + P.base + 3.5));
  }
  return { piezas: o, y0, yB, xe, yM };
}
