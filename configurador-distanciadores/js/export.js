// Plano de mecanizado: DXF (R12, compatible con cualquier CAD/CAM) y SVG imprimible.
import { sectionOutlines, positions, ALLEN } from './spacer.js';

const f3 = (v) => (Math.round(v * 1000) / 1000).toString();
const f1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');

// ---------- construcción geométrica común ----------
// Devuelve primitivas {layer, type:'poly'|'circle'|'text', ...} en mm, plano XY.
export function buildPlan(state, mech) {
  const { faces, params: p, place, bar } = state;
  const prims = [];
  const on = faces.filter((f) => f.on);
  const pts = on.flatMap((f) => f.P);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const { d, n, o } = mech;
  const P = (s, t) => [o[0] + d[0] * s + n[0] * t, o[1] + d[1] * s + n[1] * t];

  // --- vista 1: sección (en su posición original)
  for (const f of on) for (const R of [f.P, ...f.holes]) prims.push({ layer: 'PERFIL', type: 'poly', pts: R, closed: true });
  const sA = mech.ref.entrada - 8, sB = Math.max(mech.ref.salida, p.plateT + p.regMax) + 8;
  prims.push({ layer: 'EJE', type: 'poly', pts: [P(sA, 0), P(sB, 0)] });
  for (const part of sectionOutlines(p)) prims.push({ layer: 'DISTANCIADOR', type: 'poly', pts: part.pts.map(([s, t]) => P(s, t)), closed: true });
  mech.drills.forEach((w, i) => {
    const r = w.d / 2;
    prims.push({ layer: 'MECANIZADO', type: 'poly', pts: [P(w.s0, -r), P(w.s1, -r), P(w.s1, r), P(w.s0, r)], closed: true });
    const lp = P((w.s0 + w.s1) / 2, r + 2.5);
    prims.push({ layer: 'TEXTOS', type: 'text', at: lp, h: 1.8, text: `T${i + 1}` });
  });
  // título sección
  prims.push({ layer: 'TEXTOS', type: 'text', at: [x0, y1 + 6], h: 3, text: 'SECCION - MECANIZADO' });

  // --- vista 2: alzados de las dos caras (barra desplegada), debajo de la sección.
  // Lado interior = taladro de acceso (llave Allen y tornillo); lado exterior = casquillo, con la placa de referencia.
  const W = mech.ref.anchoCara;
  const L = bar.L;
  const pos = positions(bar);
  const gx = x0;
  let gy = y0 - 30 - W;
  const views = [
    ['LADO INTERIOR (acceso llave y tornillo)', mech.drills.filter((w) => w.centro && w.kind === 'acceso'), false],
    ['LADO EXTERIOR (casquillo, cara de apoyo de la placa)', mech.drills.filter((w) => w.centro && w.kind !== 'acceso'), true],
  ];
  for (const [title, ds, placa] of views) {
    prims.push({ layer: 'PERFIL', type: 'poly', pts: [[gx, gy], [gx + L, gy], [gx + L, gy + W], [gx, gy + W]], closed: true });
    const yAxis = gy + mech.ref.desdeLadoA;
    prims.push({ layer: 'EJE', type: 'poly', pts: [[gx - 5, yAxis], [gx + L + 5, yAxis]] });
    const dias = [...new Set(ds.map((w) => Math.round(w.d * 100) / 100))].sort((a, b) => b - a);
    for (const z of pos) {
      for (const dd of dias) prims.push({ layer: 'MECANIZADO', type: 'circle', c: [gx + z, yAxis], r: dd / 2 });
      // huella de la placa (no se mecaniza: va atornillada con 2 autorroscantes Ø4,8)
      if (placa) prims.push({ layer: 'DISTANCIADOR', type: 'poly', closed: true, pts: [[gx + z - p.plateL / 2, yAxis - p.plateW / 2], [gx + z + p.plateL / 2, yAxis - p.plateW / 2], [gx + z + p.plateL / 2, yAxis + p.plateW / 2], [gx + z - p.plateL / 2, yAxis + p.plateW / 2]] });
      prims.push({ layer: 'COTAS', type: 'poly', pts: [[gx + z, gy - 2], [gx + z, gy - 6]] });
      prims.push({ layer: 'COTAS', type: 'text', at: [gx + z - 4, gy - 10], h: 2.5, text: f1(z) });
    }
    prims.push({ layer: 'COTAS', type: 'text', at: [gx - 2, gy - 10], h: 2.5, text: '0' });
    prims.push({ layer: 'COTAS', type: 'text', at: [gx + L + 8, yAxis - 1], h: 2.5, text: `eje a ${f1(mech.ref.desdeLadoA)} del lado A` });
    prims.push({ layer: 'TEXTOS', type: 'text', at: [gx, gy + W + 4], h: 3, text: `${title} - BARRA ${f1(L)} mm - ${dias.length ? dias.map((v) => 'Ø' + f1(v)).join(' + ') : 'sin taladros'}` });
    gy -= W + 26;
  }

  // --- tabla
  let ty = gy + W + 4;
  const tx = gx;
  const rows = [
    `PERFIL: ${state.fileName || '-'}   DISTANCIADORES POR BARRA: ${pos.length}   BARRAS: ${bar.barras}`,
    `EJE: ${f1(mech.ref.desdeLadoA)} mm desde lado A / ${f1(mech.ref.desdeLadoB)} mm desde lado B (cara de ${f1(W)} mm)   ANGULO SECCION: ${f1(place.ang)} grados`,
    `CASQUILLO Ø${f1(p.tubeD)}x${f1(p.tubeL)}  PLACA ${f1(p.plateL)}x${f1(p.plateW)}x${f1(p.plateT)} (a lo largo de la barra, 2 autorroscantes Ø4,8)  HUSILLO Ø${f1(p.husD)}x${f1(p.husL)} ALLEN ${ALLEN}  REGULACION ${f1(p.reg)}/${f1(p.regMax)}  TORNILLO A OBRA Ø${f1(p.screwD)} AVELL. Ø${f1(p.csinkD)}`,
    'TALADROS (s = distancia sobre el eje desde la cara de apoyo de la placa; - dentro del perfil):',
    ...mech.drills.map((w, i) => `T${i + 1}  ${w.tramo.padEnd(18)}  Ø ${f1(w.d)}  s ${f1(w.s0)} a ${f1(w.s1)}  pared ${f1(w.grosor)}${w.centro ? '' : '  (ROCE LATERAL)'}`),
    'POSICIONES EN BARRA (mm desde el extremo): ' + pos.map(f1).join('  '),
  ];
  if (mech.warnings.length) rows.push('AVISOS: ' + mech.warnings.join(' | '));
  for (const r of rows) { prims.push({ layer: 'TEXTOS', type: 'text', at: [tx, ty], h: 2.2, text: r }); ty -= 4.5; }
  return { prims, rows };
}

// ---------- DXF R12 ----------
export function toDXF(plan) {
  const layers = [...new Set(plan.prims.map((p) => p.layer))];
  const col = { PERFIL: 7, EJE: 4, DISTANCIADOR: 3, MECANIZADO: 1, COTAS: 2, TEXTOS: 7 };
  const L = [];
  const w = (...a) => { for (let i = 0; i < a.length; i += 2) L.push(String(a[i]), String(a[i + 1])); };
  w(0, 'SECTION', 2, 'HEADER', 9, '$ACADVER', 1, 'AC1009', 9, '$INSUNITS', 70, 4, 0, 'ENDSEC');
  w(0, 'SECTION', 2, 'TABLES', 0, 'TABLE', 2, 'LAYER', 70, layers.length);
  for (const l of layers) w(0, 'LAYER', 2, l, 70, 0, 62, col[l] || 7, 6, l === 'EJE' ? 'CONTINUOUS' : 'CONTINUOUS');
  w(0, 'ENDTAB', 0, 'ENDSEC', 0, 'SECTION', 2, 'ENTITIES');
  for (const p of plan.prims) {
    if (p.type === 'poly') {
      if (p.pts.length === 2 && !p.closed) {
        w(0, 'LINE', 8, p.layer, 10, f3(p.pts[0][0]), 20, f3(p.pts[0][1]), 30, 0, 11, f3(p.pts[1][0]), 21, f3(p.pts[1][1]), 31, 0);
      } else {
        w(0, 'POLYLINE', 8, p.layer, 66, 1, 70, p.closed ? 1 : 0);
        for (const q of p.pts) w(0, 'VERTEX', 8, p.layer, 10, f3(q[0]), 20, f3(q[1]), 30, 0);
        w(0, 'SEQEND', 8, p.layer);
      }
    } else if (p.type === 'circle') w(0, 'CIRCLE', 8, p.layer, 10, f3(p.c[0]), 20, f3(p.c[1]), 30, 0, 40, f3(p.r));
    else if (p.type === 'text') w(0, 'TEXT', 8, p.layer, 10, f3(p.at[0]), 20, f3(p.at[1]), 30, 0, 40, p.h, 1, p.text.replace(/[^\x20-\x7E]/g, (c) => ({ 'Ø': '%%c', 'º': '%%d' })[c] || c));
  }
  w(0, 'ENDSEC', 0, 'EOF');
  return L.join('\r\n');
}

// ---------- SVG (imprimible, A3 apaisado aprox.) ----------
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export function toSVG(plan) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const grow = (x, y) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  for (const p of plan.prims) {
    if (p.type === 'poly') p.pts.forEach((q) => grow(q[0], q[1]));
    else if (p.type === 'circle') { grow(p.c[0] - p.r, p.c[1] - p.r); grow(p.c[0] + p.r, p.c[1] + p.r); }
    else { grow(p.at[0], p.at[1]); grow(p.at[0] + p.text.length * p.h * 0.6, p.at[1] + p.h); }
  }
  const m = 10;
  const sty = { PERFIL: 'stroke:#3e3e3e;fill:none', EJE: 'stroke:#1976d2;fill:none;stroke-dasharray:4 1 1 1', DISTANCIADOR: 'stroke:#3e3e3e;fill:#3e3e3e1f', MECANIZADO: 'stroke:#B8860B;fill:#EDD00E55', COTAS: 'stroke:#1976d2;fill:none' };
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0 - m} ${-y1 - m} ${x1 - x0 + 2 * m} ${y1 - y0 + 2 * m}" width="${(x1 - x0 + 2 * m) * 3}" style="background:#fff"><g stroke-width="0.25">`;
  for (const p of plan.prims) {
    if (p.type === 'poly') out += `<path d="M${p.pts.map((q) => `${f3(q[0])},${f3(-q[1])}`).join('L')}${p.closed ? 'Z' : ''}" style="${sty[p.layer] || 'stroke:#111;fill:none'}"/>`;
    else if (p.type === 'circle') out += `<circle cx="${f3(p.c[0])}" cy="${f3(-p.c[1])}" r="${f3(p.r)}" style="${sty[p.layer]}"/>`;
    else out += `<text x="${f3(p.at[0])}" y="${f3(-p.at[1])}" font-size="${p.h}" font-family="Arial,sans-serif" fill="#111" stroke="none" xml:space="preserve">${esc(p.text)}</text>`;
  }
  return out + '</g></svg>';
}
