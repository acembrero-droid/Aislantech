import * as THREE from './three.module.js';
const $ = s => document.querySelector(s);
const ACI = { 1: '#ff453a', 2: '#ffd60a', 3: '#32d74b', 4: '#40d8f0', 5: '#5b8cff', 6: '#ff5fd8', 7: '#f2f2f2', 8: '#8e8e93', 9: '#c0c0c0', 14: '#c77dff', 30: '#ff9f0a' };
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const cl = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const [dxf, mallas] = await Promise.all([fetch('dxf.json').then(r => r.json()), fetch('ifc_mallas.json').then(r => r.json())]);
const NOMBRE = 'cajon_tunel_P270_L35_H230_1560mm_Vivienda_2A';
const rot = (paso, t, sub) => { $('#paso').textContent = paso; $('#titulo').textContent = t; $('#sub').textContent = sub; };

// ---------- DXF ----------
const ORDEN = ['EPS_PARED_INTERIOR', 'EPS_PARED_EXTERIOR', 'EPS_TAPA', 'LAMINA_ACUSTICA', 'OSB_INSERTO', 'ACERO_PERFIL_T', 'ACERO_ANGULO', 'PYL_OBRA', 'EJE_ROLLO', 'COTAS', 'TEXTO'];
const vD = document.createElement('div'); vD.className = 'dxf';
const NS = 'http://www.w3.org/2000/svg';
const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '-30 -288 340 404');
const grupos = {};
for (const c of ORDEN) { const g = document.createElementNS(NS, 'g'); g.setAttribute('stroke', ACI[dxf.col[c]] || '#fff'); g.setAttribute('fill', 'none'); g.setAttribute('stroke-width', c === 'COTAS' || c === 'EJE_ROLLO' ? .45 : .8); g.setAttribute('stroke-linejoin', 'round'); g.setAttribute('stroke-linecap', 'round'); if (c === 'EJE_ROLLO') g.setAttribute('stroke-dasharray', '6 2 1 2'); svg.appendChild(g); grupos[c] = { g, trazos: [], textos: [] }; }
for (const [c, pls] of Object.entries(dxf.capas)) for (const pl of pls) { const e = document.createElementNS(NS, 'polyline'); e.setAttribute('points', pl.map(([x, y]) => `${x},${-y}`).join(' ')); grupos[c].g.appendChild(e); grupos[c].trazos.push(e); }
for (const t of dxf.textos) { const e = document.createElementNS(NS, 'text'); e.textContent = t.t; e.setAttribute('font-family', 'Open Sans'); e.setAttribute('font-size', t.h); e.setAttribute('fill', ACI[dxf.col[t.c]] || '#fff'); e.setAttribute('stroke', 'none'); e.setAttribute('text-anchor', t.al === 'CENTER' ? 'middle' : 'start'); e.setAttribute('transform', `translate(${t.x},${-t.y}) rotate(${-t.r})`); grupos[t.c].g.appendChild(e); grupos[t.c].textos.push(e); }
const lien = document.createElement('div'); lien.className = 'lienzo'; lien.appendChild(svg);
lien.insertAdjacentHTML('beforeend', `<div class="estado"><span>Unidades: mm</span><span>Escala 1:1</span><span>${dxf.n} entidades</span><span>${ORDEN.length} capas</span></div>`);
const lat = document.createElement('div'); lat.className = 'lateral'; lat.innerHTML = '<h3>CAPAS</h3>' + ORDEN.map(c => `<div class="capa" data-c="${c}"><i style="background:${ACI[dxf.col[c]]}"></i>${c}</div>`).join('');
vD.append(lien, lat);
let largos = null;
function dxfEn(t) {
  if (!largos) largos = new Map([...svg.querySelectorAll('polyline')].map(e => [e, e.getTotalLength() + 1]));
  ORDEN.forEach((c, i) => {
    const a = .25 + i * .34, k = ease(cl(t, a, a + .55));
    for (const e of grupos[c].trazos) { const L = largos.get(e); e.style.strokeDasharray = c === 'EJE_ROLLO' ? '' : `${L} ${L}`; e.style.strokeDashoffset = c === 'EJE_ROLLO' ? 0 : L * (1 - k); e.style.opacity = c === 'EJE_ROLLO' ? k : 1; }
    for (const e of grupos[c].textos) e.style.opacity = k;
    const fila = lat.querySelector(`[data-c="${c}"]`); fila.classList.toggle('vis', k > 0); fila.classList.toggle('act', (k > 0 && k < 1) || (c === 'LAMINA_ACUSTICA' && t > 4.55 && t < 5.65));
    const foco = t > 4.55 && t < 5.65; grupos[c].g.style.opacity = foco && c !== 'LAMINA_ACUSTICA' ? .18 : 1;
  });
  const z = 1 + .05 * ease(cl(t, 3.6, 6.2)); svg.style.transform = `scale(${z})`;
}

// ---------- IFC ----------
const vB = document.createElement('div'); vB.className = 'bim';
const lB = document.createElement('div'); lB.className = 'lienzo';
const ren = new THREE.WebGLRenderer({ antialias: true, alpha: true }); ren.setPixelRatio(window.devicePixelRatio); ren.setSize(1000, 470); lB.appendChild(ren.domElement);
lB.insertAdjacentHTML('beforeend', '<div class="chip">IFC4 · 10 piezas · IfcElementAssembly</div>');
const esc = new THREE.Scene(); esc.add(new THREE.HemisphereLight(0xffffff, 0x8a8f96, 2.2)); const sol = new THREE.DirectionalLight(0xffffff, 2.2); sol.position.set(1.5, -2, 3); esc.add(sol); const sol2 = new THREE.DirectionalLight(0xffffff, .8); sol2.position.set(-2, 1, 1); esc.add(sol2);
const COL = { 'Lámina acústica de alta densidad (λ provisional)': 0x4b3f5c, 'EPS grafitado': 0x8f959c, 'Tablero OSB': 0xd2a868, 'Acero galvanizado': 0xc9ced4 };
const raiz = new THREE.Group(); esc.add(raiz); const piezas = [];
for (const m of mallas) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(m.v, 3)); g.setIndex(m.f); g.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ color: COL[m.m] || 0xaaaaaa, roughness: .85, metalness: m.m.startsWith('Acero') ? .35 : 0, transparent: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const me = new THREE.Mesh(g, mat); const ar = new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), new THREE.LineBasicMaterial({ color: 0x2b2b2b, transparent: true, opacity: .55 }));
  const o = new THREE.Group(); o.add(me, ar); raiz.add(o); piezas.push({ n: m.n, mat, ar: ar.material });
}
raiz.position.set(-.135, -.78, -.115);
const cam = new THREE.PerspectiveCamera(30, 1000 / 470, .01, 20); cam.up.set(0, 0, 1);
const TREE = ['Pared interior · EPS grafitado', 'Pared exterior · EPS grafitado', 'Tapa superior · EPS grafitado', 'Inserto superior OSB 9 × 40', 'Perfil T acero 0,5 · interior', 'Perfil T acero 0,5 · exterior', 'Lámina acústica alta densidad 5 mm', 'Ángulo de refuerzo 25 × 25', 'Testero izquierdo OSB 15', 'Testero derecho OSB 15'];
const PROPS = [['Referencia', 'Vivienda 2A'], ['P × H × L', '270 × 230 × 1560 mm'], ['Aislante', 'EPS grafitado · λ 0,031'], ['Lámina acústica', '5 mm · cara del rollo'], ['Placa (cálculo)', 'PYL acústica 12,5 mm'], ['U (ThermalTransmittance)', '0,704 W/m²K'], ['fRsi', '0,770 · cumple'], ['Cantidad', '18 ud'], ['Precio unitario', '131,29 € + IVA']];
const lt = document.createElement('div'); lt.className = 'lateral';
lt.innerHTML = `<div><h3>ESTRUCTURA IFC</h3><div class="arbol"><div class="fila" data-i="-1"><b>IfcElementAssembly</b> · Cajón túnel · Vivienda 2A</div>${TREE.map((n, i) => `<div class="fila h" data-i="${i}">${i === TREE.length - 1 ? '└' : '├'} ${n}</div>`).join('')}</div></div><div><h3>PROPIEDADES · Pset_Aislantech</h3><div class="props">${PROPS.map(([k, v], i) => `<div class="p" data-p="${i}"><span>${k}</span><b>${v}</b></div>`).join('')}</div></div>`;
vB.append(lB, lt);
const SEL = [[1.25, 2.75, 0], [2.75, 4.25, 6], [4.25, 5.6, 8]];
function bimEn(t) {
  const az = THREE.MathUtils.degToRad(-28 - 22 * ease(cl(t, 0, 7.5))), el = THREE.MathUtils.degToRad(26), d = window.D || 1.95;
  cam.position.set(d * Math.cos(el) * Math.cos(az), d * Math.cos(el) * Math.sin(az), d * Math.sin(el)); cam.lookAt(0, 0, -.02);
  const s = SEL.find(([a, b]) => t >= a && t < b); const i = s ? s[2] : -1;
  piezas.forEach((p, k) => { const op = i < 0 || k === i ? 1 : .12; p.mat.opacity = op; p.mat.depthWrite = op === 1; p.ar.opacity = .55 * op; p.mat.emissive.setHex(k === i ? 0x6b5a00 : 0); });
  lt.querySelectorAll('.fila').forEach(f => f.classList.toggle('act', +f.dataset.i === i || (f.dataset.i === '-1' && t >= 5.6)));
  lt.querySelectorAll('.p').forEach(f => f.classList.toggle('act', t >= 5.9 && [3, 5, 6, 8].includes(+f.dataset.p)));
  ren.render(esc, cam);
}

// ---------- cursor ----------
const CUR = {
  dxf: [[0, [700, 1000]], [4.0, [700, 1000]], [4.45, '.capa[data-c="LAMINA_ACUSTICA"]'], [5.9, '.capa[data-c="LAMINA_ACUSTICA"]'], [6.6, [560, 900]]],
  bim: [[0, [560, 640]], [.9, [560, 640]], [1.2, '.fila[data-i="0"]'], [2.45, '.fila[data-i="0"]'], [2.75, '.fila[data-i="6"]'], [3.95, '.fila[data-i="6"]'], [4.25, '.fila[data-i="8"]'], [5.3, '.fila[data-i="8"]'], [5.6, '.fila[data-i="-1"]'], [7.5, '.fila[data-i="-1"]']] };
const pt = q => { if (Array.isArray(q)) return q; const r = document.querySelector(q).getBoundingClientRect(); return [r.left + Math.min(150, r.width / 2), r.top + r.height / 2]; };
const CLICS = { dxf: [4.5], bim: [1.25, 2.75, 4.25, 5.6] };
function cursorEn(modo, t) {
  const k = CUR[modo]; let j = 0; while (j < k.length - 2 && t > k[j + 1][0]) j++;
  const [ta, qa] = k[j], [tb, qb] = k[j + 1]; const [xa, ya] = pt(qa), [xb, yb] = pt(qb); const u = ease(cl(t, ta, tb));
  $('#cursor').style.transition = 'none'; $('#cursor').style.transform = `translate(${xa + (xb - xa) * u - 4}px,${ya + (yb - ya) * u - 2}px)`;
  const o = $('#onda'); const c = CLICS[modo].find(c => t >= c && t < c + .55); o.classList.remove('on');
  if (c !== undefined) { const v = (t - c) / .55; o.style.left = (xb + 0) + 'px'; o.style.top = yb + 'px'; o.style.opacity = 1 - v; o.style.transform = `scale(${.3 + 1.1 * v})`; } else o.style.opacity = 0;
}
window.pinta = (modo, t) => {
  const v = $('#vista'); v.replaceChildren(modo === 'dxf' ? vD : vB);
  if (modo === 'dxf') { rot('8/9', 'Plano DXF y modelo BIM', 'El DXF de la sección, con una capa por material, listo para tu CAD'); $('#url').textContent = NOMBRE + '.dxf'; dxfEn(t); }
  else { rot('8/9', 'Plano DXF y modelo BIM', 'El IFC4 con piezas, materiales, U, fRsi y precio, listo para tu modelo BIM'); $('#url').textContent = NOMBRE + '.ifc'; bimEn(t); }
  cursorEn(modo, t);
};
await document.fonts.ready; window.listo = true;
