// Gráficos del comportamiento mecánico: flecha a lo largo del cajón, aprovechamientos y secciones deformadas. SVG y canvas, sin librerías.
const AZUL = '#1976d2', NARANJA = '#eb6834', ROJO = '#d32f2f', TINTA = '#333', GRIS = '#666', REJA = '#e6e8eb';
const nf = (v, d = 1) => v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d });
// Rampa secuencial de un solo tono: claro = quieto, oscuro = se mueve más
const RAMPA = [[0.87, 0.93, 0.99], [0.62, 0.78, 0.97], [0.32, 0.61, 0.93], [0.14, 0.44, 0.8], [0.06, 0.29, 0.59], [0.04, 0.2, 0.43]];
export function color(t) {
  const x = Math.min(1, Math.max(0, t)) * (RAMPA.length - 1), i = Math.min(RAMPA.length - 2, Math.floor(x)), f = x - i;
  return RAMPA[i].map((v, k) => v + (RAMPA[i + 1][k] - v) * f);
}
const css = c => `rgb(${c.map(v => Math.round(v * 255)).join(',')})`;
export const RAMPA_CSS = `linear-gradient(90deg,${RAMPA.map(css).join(',')})`;
// Flecha máxima en cada sección (mm). eje: 0 hacia la vivienda, 1 hacia abajo
export function linea(campo, caso, eje) {
  const u = campo.u[caso], n = campo.X.length, o = [];
  for (let t = 0; t <= campo.nz; t++) { let m = 0; for (let i = 0; i < n; i++) m = Math.max(m, -u[2 * (t * n + i) + eje]); o.push(m); }
  return o;
}
const bonito = v => { const p = 10 ** Math.floor(Math.log10(v)), q = v / p; return (q <= 1 ? 1 : q <= 2 ? 2 : q <= 2.5 ? 2.5 : q <= 5 ? 5 : 10) * p; };

// o: { titulo, con, sin, nombreCon, nombreSin, lim, luz, marcas: [{ z, tipo }], tip }
export function graficoLinea(caja, o) {
  const W = Math.max(280, caja.clientWidth || 520), Hh = 232, mi = 40, md = 14, ma = 16, mb = 46, series = [o.sin && { n: o.nombreSin, v: o.sin, c: NARANJA }, { n: o.nombreCon, v: o.con, c: AZUL }].filter(Boolean);
  const mx = Math.max(o.lim, ...series.flatMap(s => s.v)) * 1.12, paso = bonito(mx / 4), top = Math.ceil(mx / paso) * paso, d = paso < 1 ? (paso < 0.1 ? 2 : 1) : paso % 1 ? 1 : 0;
  const x = z => mi + (W - mi - md) * z / o.luz, y = v => ma + (Hh - ma - mb) * v / top, zt = i => o.luz * i / (o.con.length - 1);   // hacia abajo: como se deforma
  let g = '';
  for (let v = 0; v <= top + 1e-9; v += paso) g += `<line x1="${mi}" x2="${W - md}" y1="${y(v)}" y2="${y(v)}" stroke="${REJA}"/><text x="${mi - 6}" y="${y(v) + 4}" text-anchor="end">${nf(v, d)}</text>`;
  const pz = o.luz > 2200 ? 1000 : 500; for (let z = 0; z <= o.luz; z += pz) g += `<text x="${x(z)}" y="${Hh - mb + 16}" text-anchor="middle">${nf(z, 0)}</text>`;
  for (const m of o.marcas) g += m.tipo === 'cartela' ? `<rect x="${x(m.z) - 5}" y="${ma - 9}" width="10" height="9" fill="${TINTA}"/>` : `<path d="M${x(m.z)} ${ma - 9}v9" stroke="${TINTA}" stroke-width="3"/>`;
  for (const s of series) { const p = s.v.map((v, i) => `${x(zt(i)).toFixed(1)},${y(v).toFixed(1)}`); g += `<polygon points="${mi},${y(0)} ${p.join(' ')} ${W - md},${y(0)}" fill="${s.c}" opacity=".1"/><polyline points="${p.join(' ')}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linejoin="round"/>`; }
  g += `<line x1="${mi}" x2="${W - md}" y1="${y(o.lim)}" y2="${y(o.lim)}" stroke="${GRIS}" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${W - md}" y="${y(o.lim) + 14}" text-anchor="end" class="gl-lim">Admisible ${nf(o.lim)} mm</text>`;
  g += `<text x="${(mi + W - md) / 2}" y="${Hh - mb + 34}" text-anchor="middle">Posición a lo largo del cajón (mm)</text><g class="gl-cruz" visibility="hidden"><line y1="${ma}" y2="${Hh - mb}" stroke="${GRIS}"/>${series.map(s => `<circle r="4.5" fill="${s.c}" stroke="#fff" stroke-width="2"/>`).join('')}</g>`;
  caja.innerHTML = `<h3>${o.titulo}</h3><div class="gl-ley">${series.map(s => `<span><i style="background:${s.c}"></i>${s.n}: <b>${nf(Math.max(...s.v))} mm</b></span>`).join('')}${o.leyenda || ''}</div><svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="${o.titulo}">${g}</svg>`;
  const svg = caja.querySelector('svg'), cr = svg.querySelector('.gl-cruz'), tip = o.tip;
  svg.addEventListener('pointermove', e => {
    const r = svg.getBoundingClientRect(), i = Math.min(o.con.length - 1, Math.max(0, Math.round(((e.clientX - r.left) * W / r.width - mi) / (W - mi - md) * (o.con.length - 1))));
    cr.setAttribute('visibility', 'visible'); cr.querySelector('line').setAttribute('x1', x(zt(i))); cr.querySelector('line').setAttribute('x2', x(zt(i)));
    cr.querySelectorAll('circle').forEach((c, k) => { c.setAttribute('cx', x(zt(i))); c.setAttribute('cy', y(series[k].v[i])); });
    tip.textContent = `A ${nf(zt(i), 0)} mm · ` + series.map(s => `${s.n}: ${nf(s.v[i], 2)} mm`).join(' · ');
    tip.style.display = 'block'; tip.style.left = Math.min(e.clientX + 14, innerWidth - 260) + 'px'; tip.style.top = e.clientY + 14 + 'px';
  });
  svg.addEventListener('pointerleave', () => { cr.setAttribute('visibility', 'hidden'); tip.style.display = 'none'; });
}

// filas: [{ nombre, valor, max, unidad, d }]
export function graficoUso(caja, filas) {
  caja.innerHTML = `<h3>Cuánto se aprovecha cada límite</h3>` + filas.map(f => {
    const p = f.valor / f.max * 100, mal = p > 100.05;
    return `<div class="uso" title="${nf(f.valor, f.d)} de ${nf(f.max, f.d)} ${f.unidad}"><span>${f.nombre}</span><div class="uso-p"><i style="width:${Math.min(100, Math.max(p, 0.6))}%;${mal ? `background:${ROJO}` : ''}"></i></div><b>${mal ? '✘ ' : ''}${nf(p, 0)} %</b></div>`;
  }).join('');
}

// Sección deformada y coloreada por lo que se mueve cada punto. u: [x, y, z] por nodo
export function graficoSeccion(cv, d, u, rotulo) {
  const W = cv.clientWidth; if (!W) return;
  const al = Math.round(W * 0.92), dp = window.devicePixelRatio || 1, mov = i => Math.hypot(u[3 * i], u[3 * i + 1]);
  let max = 0; for (const q of d.celdas) for (const i of q.n) max = Math.max(max, mov(i));
  const esc = [1, 2, 5, 10, 20, 50, 100, 200].filter(e => e * max <= 34).pop() || 1;
  cv.style.height = al + 'px'; cv.width = W * dp; cv.height = al * dp;
  const c = cv.getContext('2d'); c.scale(dp, dp);
  const xi = d.x0 || 0, s = Math.min((W - 24) / (xi + d.P + d.e + 50), (al - 92) / (d.H + 44)), x0 = (W - s * (xi + d.P + d.e + 40)) / 2 + s * (40 + xi), px = x => x0 + s * x, py = y => 34 + s * (d.H + 6 - y);
  const q = (n, k) => { c.beginPath(); n.forEach((i, j) => c[j ? 'lineTo' : 'moveTo'](px(d.X[i] + k * u[3 * i]), py(d.Y[i] + k * u[3 * i + 1]))); c.closePath(); c.fill(); c.stroke(); };
  c.lineWidth = 0.7; c.fillStyle = c.strokeStyle = '#e3e5e8'; for (const x of d.celdas) q(x.n, 0);
  for (const x of d.celdas) { c.fillStyle = c.strokeStyle = x.c === 1 ? '#b07a2a' : x.c === 2 ? '#1d1d1d' : css(color(max ? x.n.reduce((a, i) => a + mov(i), 0) / 4 / max : 0)); q(x.n, esc); }
  c.fillStyle = TINTA; c.font = '600 13px "Open Sans",sans-serif'; c.fillText(rotulo, 10, 19); c.textAlign = 'right'; c.font = '12px "Open Sans",sans-serif'; c.fillStyle = GRIS; c.fillText(`dibujada ×${esc}`, W - 10, 19);
  const gw = Math.min(160, W - 150), gx = (W - gw) / 2, gy = al - 30, gr = c.createLinearGradient(gx, 0, gx + gw, 0); RAMPA.forEach((v, i) => gr.addColorStop(i / (RAMPA.length - 1), css(v)));
  c.fillStyle = gr; c.fillRect(gx, gy, gw, 8); c.fillStyle = GRIS; c.fillText('0', gx - 6, gy + 9); c.textAlign = 'left'; c.fillText(`${nf(max, max < 1 ? 2 : 1)} mm`, gx + gw + 6, gy + 9);
  c.textAlign = 'left'; c.fillText('← vivienda', 10, al - 8); c.textAlign = 'right'; c.fillText('calle →', W - 10, al - 8);
}
