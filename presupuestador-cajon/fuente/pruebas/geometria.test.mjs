// Compara la sección paramétrica con la sección real exportada de Onshape (P = 250, L = 45).
// Criterio: distancia máxima entre contornos < 0,05 mm y diferencia de área < 0,05 %.
import { readFileSync } from 'node:fs';
import { seccion, teselar, area, OPCIONES, combinacionValida, validarGeometria, areaPieza, FORMATOS, LIMITES_PERSONALIZADA, LIMITES_GRANDE, alturaMedida } from '../src/geometria.js';
import { presupuesto, validar } from '../src/precio.js';
import { APOYO, apoyo, rolloMaximo, limitaApoyo, ejePersiana } from '../src/apoyos.js';
const ref = JSON.parse(readFileSync(new URL('./referencia_onshape_P250_L45.json', import.meta.url)));
const dSeg = ([px, py], [ax, ay], [bx, by]) => { const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy;
  const t = L2 ? Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / L2)) : 0; return Math.hypot(px - ax - t * vx, py - ay - t * vy); };
const dPol = (p, pol) => Math.min(...pol.map((a, i) => dSeg(p, a, pol[(i + 1) % pol.length])));
const hausdorff = (A, B) => Math.max(Math.max(...A.map(p => dPol(p, B))), Math.max(...B.map(p => dPol(p, A))));
let fallos = 0;
const s = seccion({ P: 250, L: 45, H: 230 });
// El perfil T conserva el alojamiento del boceto (antes «clip»). El ángulo de refuerzo no está en el boceto
// de Onshape (solo su rebaje), así que no tiene referencia.
const REF_ID = { perfilTInt: 'clipInt', perfilTExt: 'clipExt' };
for (const p of s.piezas) {
  const R = ref.piezas[REF_ID[p.id] || p.id];
  if (!R) { console.log(`--  ${p.id.padEnd(9)} sin referencia en Onshape`); continue; }
  const G = teselar(p.contorno, 0.05);
  const h = hausdorff(G, R), dA = Math.abs(Math.abs(area(G)) - Math.abs(area(R))) / Math.abs(area(R)) * 100;
  // tolerancia 0,05 mm: la referencia aproxima los arcos con cuerdas de ~2 mm (flecha ≈ 0,005 mm en R95)
  const ok = h < 0.05 && dA < 0.05; if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLO'} ${p.id.padEnd(9)} desviación máx ${h.toFixed(4)} mm · Δárea ${dA.toFixed(4)} %`);
}
// Todas las combinaciones válidas: contornos cerrados y sin autointersecciones evidentes (área > 0)
for (const P of OPCIONES.P) for (const L of OPCIONES.L) {
  if (!combinacionValida(P, L)) continue;
  const q = seccion({ P, L });
  const ok = q.piezas.every(p => Math.abs(area(teselar(p.contorno))) > 20) && q.rollo.D === P - L - 15;
  if (!ok) fallos++;
  console.log(`${ok ? 'OK ' : 'FALLO'} P${P} L${L} Ø ${q.rollo.D}`);
}
// Límite de 280 mm en profundidad y altura (medidas personalizadas)
const chk = (ok, txt) => { if (!ok) fallos++; console.log(`${ok ? 'OK ' : 'FALLO'} ${txt}`); };
chk(!validarGeometria({ P: 280, L: 45, H: 280 }).length, 'P 280 × H 280 admitido');
chk(validarGeometria({ P: 281, L: 45, H: 230 }).some(e => e.startsWith('Profundidad')), 'P 281 rechazado');
chk(validarGeometria({ P: 250, L: 45, H: 281 }).some(e => e.startsWith('Altura')), 'H 281 rechazado');
// Recrecidos: superior de ancho P; interior y exterior de toda la altura (incluido el superior)
{
  const r = seccion({ P: 250, L: 45, H: 230, recSup: 60, recInt: 40, recExt: 30 }), A = id => areaPieza(r.piezas.find(p => p.id === id));
  chk(Math.abs(A('recSup') - 250 * 60) < 1e-6 && Math.abs(A('recInt') - 40 * 290) < 1e-6 && Math.abs(A('recExt') - 30 * 290) < 1e-6, 'áreas de los recrecidos (250×60, 40×290, 30×290)');
  chk(r.envolvente.x0 === -40 && r.envolvente.x1 === 280 && r.envolvente.y1 === 290, 'envolvente −40…280 × 290');
  // aristas de contacto compartidas: cada arista de un recrecido sobre una cara del cajón tiene su gemela en otra pieza
  const k = (a, b) => [a, b].map(q => q.map(v => Math.round(v * 1000)).join(',')).sort().join('|');
  const cuenta = new Map();
  for (const c of [...r.piezas.map(p => p.contorno), r.aire.camara, ...r.aire.holguras]) { const t = teselar(c, 0.5); t.forEach((a, i) => { const kk = k(a, t[(i + 1) % t.length]); cuenta.set(kk, (cuenta.get(kk) || 0) + 1); }); }
  let sueltas = 0;
  for (const p of r.piezas.filter(q => q.recrecido)) { const t = teselar(p.contorno, 0.5); t.forEach((a, i) => { const b = t[(i + 1) % t.length];
    const enCara = (a[0] === 0 && b[0] === 0 && a[1] <= 230 + 1e-9 && b[1] <= 230 + 1e-9) || (a[0] === 250 && b[0] === 250 && a[1] <= 230 + 1e-9 && b[1] <= 230 + 1e-9) || (a[1] === 230 && b[1] === 230 && a[0] >= 0 && b[0] <= 250);
    if (enCara && cuenta.get(k(a, b)) !== 2) sueltas++; }); }
  chk(sueltas === 0, `caras de contacto con vértices compartidos (${sueltas} aristas sueltas)`);
  const cfg = { ancho: 1000, apoyoIzq: 80, apoyoDer: 80, testero: 15, material: 'eps_g', cantidad: 1, P: 250, L: 45, H: 230, recSup: 60, recInt: 40, recExt: 30 };
  const tar = { materiales: [{ id: 'eps_g', nombre: 'EPS grafitado', lambda: 0.031, precio_m3: 110 }], osbInserto_ml: 1, perfilT_ml: 1, angulo_ml: 1, testero_m2: { 15: 1 }, manoObra_ml: 1, fijoUnidad: 1, recrecido_ml: 3, coeficienteVenta: 1, recargoPersonalizada: 0, moneda: 'EUR' };
  const pr = presupuesto(r, cfg, tar), lr = pr.lineas.filter(l => /ecrecido/.test(l.concepto));
  const vol = (250 * 60 + 40 * 290 + 30 * 290) * 1160 / 1e9;
  chk(lr.length === 2 && Math.abs(lr[0].cant - vol) < 1e-9 && Math.abs(lr[1].cant - 3 * 1.16) < 1e-9, `precio: ${vol.toFixed(5)} m³ de recrecidos y 3 × 1,16 m de corte y pegado`);
  const lim = { anchoMin: 400, anchoMax: 4000, apoyoMin: 30, apoyoMax: 300, longitudMax: 4500, cantidadMax: 200, recrecidoMin: 10, recrecidoMax: 200 };
  chk(!validar(cfg, lim).length && validar({ ...cfg, recInt: 5 }, lim).length === 1 && validar({ ...cfg, recSup: 201 }, lim).length === 1, 'validación de espesores (0 o 10–200 mm)');
  const sin = seccion({ P: 250, L: 45, H: 230 });
  chk(!sin.piezas.some(p => p.recrecido) && presupuesto(sin, { ...cfg, recSup: 0, recInt: 0, recExt: 0 }, tar).lineas.every(l => !/ecrecido/.test(l.concepto)), 'sin recrecidos: ni piezas ni líneas de precio');
}
// Gran formato: pared exterior × 1,8 y tapa × 1,5, profundidad y altura 280–380 mm, siempre a medida
{
  chk(FORMATOS.grande.ext === 1.8 * FORMATOS.estandar.ext && FORMATOS.grande.sup === 1.5 * FORMATOS.estandar.sup && FORMATOS.grande.tapa === 1.5 * FORMATOS.estandar.tapa, 'gran formato: pared ext. × 1,8 (27) · tapa sobre el rollo × 1,5 (33) · tapa × 1,5 (60)');
  const g = seccion({ P: 340, L: 45, H: 340, grande: true }), bb = id => { const t = teselar(g.piezas.find(p => p.id === id).contorno, 0.2); return [Math.min(...t.map(q => q[0])), Math.max(...t.map(q => q[0])), Math.min(...t.map(q => q[1])), Math.max(...t.map(q => q[1]))]; };
  const { cx, cy, r } = g.rollo, tapa = bb('tapa');
  chk(g.rollo.D === 340 - 45 - 27 && Math.abs(g.P - (cx + r) - 27) < 1e-9 && Math.abs(g.H - (cy + r) - 33) < 1e-9, `rollo Ø ${g.rollo.D}: 27 mm hasta la cara exterior y 33 mm hasta la coronación`);
  chk(Math.abs(tapa[2] - (340 - 60)) < 1e-9 && tapa[3] === 340 && g.b === 340 - 36, `tapa de 60 mm (y ${tapa[2]}–${tapa[3]}) y cara interior de la pared exterior en P − 36`);
  chk(!g.catalogo && g.grande, 'gran formato nunca es de catálogo');
  chk(validarGeometria({ P: 279, L: 45, H: 300, grande: true }).some(e => e.startsWith('Profundidad')) && validarGeometria({ P: 300, L: 45, H: 381, grande: true }).some(e => e.startsWith('Altura')) && !validarGeometria({ P: 380, L: 45, H: 380, grande: true }).length, 'límites del gran formato: 280–380 mm');
  const est = seccion({ P: 280, L: 45, H: 280 }), gr = seccion({ P: 280, L: 45, H: 280, grande: true });
  chk(est.rollo.D - gr.rollo.D === 12 && areaPieza(gr.piezas.find(p => p.id === 'paredExt')) > areaPieza(est.piezas.find(p => p.id === 'paredExt')) && areaPieza(gr.piezas.find(p => p.id === 'tapa')) > areaPieza(est.piezas.find(p => p.id === 'tapa')), `P280/H280: gran formato con cámara 12 mm menor (Ø ${gr.rollo.D}) y más EPS en tapa y pared exterior`);
}
{ // Apoyos laterales de madera
  for (const [P, L, max] of [[250, 45, 190], [250, 25, 210], [250, 35, 200], [270, 25, 230], [270, 35, 220], [270, 45, 210], [210, 25, 170]]) {
    const q = seccion({ P, L }), ap = apoyo(q, 65), zs = ap.pts.map(v => v[1]), A = Math.abs(area(ap.pts)), w = q.b - q.a;
    chk(Math.max(...zs) === 30 && Math.min(...zs) === -65 && Math.abs(A - (w * 65 + (w - 70) * 30)) < 1e-6 && rolloMaximo(q) === max, `apoyo P${P} L${L}: 30 mm más allá de la jamba, rollo máximo Ø ${rolloMaximo(q)}`);
    chk(ejePersiana(q, 'int') + 11 < ap.x0 && ejePersiana(q, 'ext') - 11 > ap.x1 && ejePersiana(q, 'int') - 11 > q.a && ejePersiana(q, 'ext') + 11 < q.b, `P${P} L${L}: la guía cabe en los dos rebajes`);
  }
  { const q = seccion({ P: 250, L: 45 }), ys = teselar(q.testero).filter(v => v[0] > q.a && v[0] < q.b).map(v => v[1]);
    const c = { ancho: 1000, apoyoIzq: 80, apoyoDer: 100, testero: 9, material: 'x', cantidad: 1 }, pr = presupuesto(q, c, { materiales: [{ id: 'x', nombre: 'x', precio_m3: 0 }], testero_m2: { 15: 18, 9: 12 }, coeficienteVenta: 1 }), l = pr.lineas.find(v => /Apoyos/.test(v.concepto));
    chk(APOYO.e === 15 && Math.min(...ys) >= 15 && Math.abs(l.cant - 0.172 * (0.11 + 0.13)) < 1e-9 && l.precio === 18, `apoyos cobrados a rectángulo completo: ${l.cant.toFixed(5)} m² a ${l.precio} €/m²; testero recortado encima`); }
  chk(rolloMaximo(seccion({ P: 270, L: 25, H: 230 })) === 156 && !seccion({ P: 270, L: 25, H: 230 }).catalogo && seccion({ P: 270, L: 25 }).H === 270 && seccion({ P: 270, L: 25 }).catalogo && seccion({ P: 250, L: 45 }).H === 250 && seccion({ P: 210, L: 25 }).H === 210, 'catálogo: 210 × 210, 250 × 250 y 270 × 270; con 230 el apoyo limitaría a Ø 156');
  { let mal = [], tope = [];   // altura automática: en todas las medidas admitidas el rollo aprovecha la cámara entera, salvo en el tope de la serie
    for (const [gr, LIM] of [[false, LIMITES_PERSONALIZADA], [true, LIMITES_GRANDE]]) for (let P = LIM.P[0]; P <= LIM.P[1]; P++) for (let L = LIM.L[0]; L <= LIM.L[1]; L++) {
      const H = alturaMedida(P, L, gr); if (validarGeometria({ P, L, H, grande: gr }).length) continue;
      if (limitaApoyo(seccion({ P, L, H, grande: gr }))) (H === LIM.H[1] ? tope : mal).push(`${P}/${L}`); }
    console.log('   con tope de altura:', tope.join(' ')); chk(!mal.length && tope.length < 6 && alturaMedida(250, 20) === 252 && alturaMedida(260, 45) === 260, 'altura automática: el apoyo no limita el rollo ' + mal.slice(0, 5)); }
  const est = seccion({ P: 215, L: 90 }); chk(!apoyo(est, 65).cabe && rolloMaximo(est) === est.rollo.D, 'abertura estrecha: sin saliente');
}
console.log(fallos ? `${fallos} FALLOS` : 'TODO OK'); process.exit(fallos ? 1 : 0);
