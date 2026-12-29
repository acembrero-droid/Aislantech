// Plano en planta de la estancia: se dibuja en SVG, en mm, y se arrastra con ratón o dedo.
import { huella, esquinas, aPlanta, op, resDe, MUROS, GIRO, SUELOS } from './estancia.js';
import { esc, num } from './vistas.js';

const GR = 160, MARGEN = 620, pts = l => l.map(p => p.map(v => Math.round(v * 10) / 10).join()).join(' ');
const ESTILO = 'text{font-family:Montserrat,Arial,sans-serif;font-weight:700;text-anchor:middle;dominant-baseline:central;fill:#333;pointer-events:none}.muro{fill:#4a4a4a}.obra{fill:#b9b9b9;stroke:#444}.armario{fill:#fff0a0;stroke:#8a6500}.mueble{fill:#e9eef2;stroke:#7b8a96}.suelto{fill:#f4f0e8;stroke:#c3b9a5}.viga{fill:none;stroke:#777;stroke-dasharray:60 40}.fino{fill:none;stroke:#8a6500;stroke-dasharray:25 20}.ven{fill:#fff;stroke:#1976d2}.hue{fill:#fff;stroke:#777}.arco{fill:none;stroke:#777}.malo{stroke:#c62828!important;fill:#fbd5d2}.sel{stroke:#1769d2!important}';
/** `u`: mm por píxel, para que textos y trazos se lean igual en cualquier estancia. */
export function svgPlano(A, N, { sel = null, malos = new Set(), cotas = [], u = 8, medidas = false } = {}) {
  const S = A.ancho, F = A.fondo, t = 1.3 * u, rot2 = [], vb = [-MARGEN, -MARGEN, S + 2 * MARGEN, F + 2 * MARGEN], out = [], cl = (o, c) => `${c}${malos.has(o.id) ? ' malo' : ''}${o.id === sel ? ' sel' : ''}`, g = (o, d) => `<g data-id="${o.id}" stroke-width="${o.id === sel ? t * 2.2 : t}">${d}</g>`;
  const rot = (H, d) => `<g transform="translate(${H.x} ${H.z}) rotate(${-H.a * 180 / Math.PI})">${d}</g>`;
  const rotulo = (o, H) => { const m = esquinas(H), w = Math.max(...m.map(p => p[0])) - Math.min(...m.map(p => p[0])), n = N[o.id], f = Math.min(12.5 * u, w / n.length * 1.5); if (f < (medidas ? 4.5 : 7) * u) return ''; const dos = o.t === 'armario' || medidas && !op(o).suelto; return `<text x="${H.x}" y="${H.z - (dos ? f * .6 : 0)}" font-size="${f}">${esc(n)}</text>${dos ? `<text x="${H.x}" y="${H.z + f * .7}" font-size="${f * .85}">${num(o.w)} × ${num(o.d)}</text>` : ''}`; };
  out.push(`<rect class="muro" x="${-GR}" y="${-GR}" width="${S + 2 * GR}" height="${F + 2 * GR}"/><rect data-id="suelo" x="0" y="0" width="${S}" height="${F}" fill="#fff"/>`); let r = ''; for (let x = 500; x < S; x += 500) r += `M${x} 0V${F}`; for (let z = 500; z < F; z += 500) r += `M0 ${z}H${S}`; out.push(`<path d="${r}" stroke="#eee" stroke-width="${u}" fill="none" pointer-events="none"/>`);
  const orden = o => (op(o).suelto ? 0 : op(o).alta ? 3 : op(o).encima ? 2 : 1);
  for (const o of A.objs.filter(q => !q.p).sort((a, b) => orden(a) - orden(b))) {
    const H = huella(o, A), e = esquinas(H), x = -H.w, y = -H.d; let d = `<polygon class="${cl(o, op(o).alta ? 'viga' : op(o).obra ? 'obra' : o.t === 'armario' ? 'armario' : op(o).suelto ? 'suelto' : 'mueble')}" points="${pts(e)}"${op(o).alta ? ' pointer-events="all"' : ''}/>`;
    if (o.t === 'armario') { const R = resDe(o), ab = [], ya = new Set(); for (const p of R.piezas) if (p.bisagra) { const k = [p.pos[0], p.bisagra].join(); if (ya.has(k)) continue; ya.add(k); const w = p.dim[0], a = x + p.pos[0], i = p.bisagra === 'izquierda'; ab.push(i ? `M${a} ${H.d}V${H.d + w}A${w} ${w} 0 0 0 ${a + w} ${H.d}` : `M${a + w} ${H.d}V${H.d + w}A${w} ${w} 0 0 1 ${a} ${H.d}`); } d += rot(H, `<path class="fino" pointer-events="none" d="${ab.join('')}"/><path d="M${x} ${H.d}H${-x}" stroke="#8a6500" stroke-width="${3.5 * u}" pointer-events="none"/>`); }
    else if (o.t === 'cama') d += rot(H, `<path d="M${x} ${y + 520}H${-x}" stroke="#7b8a96" fill="none" pointer-events="none"/>`); else if (/^(sofa|butaca|silla)$/.test(o.t)) d += rot(H, `<path d="M${x} ${y + o.d * .2}H${-x}" stroke="#7b8a96" fill="none" pointer-events="none"/>`);
    out.push(g(o, d)); if (!op(o).alta) rot2.push(rotulo(o, H));
  }
  out.push(...rot2);
  for (const o of A.objs.filter(q => q.p)) {
    const h = op(o).hueco, H = huella(o, A, h ? GR : Math.max(o.d, 60)); if (h) { const n = huella(o, A, -GR); H.x = n.x; H.z = n.z; } let d = `<polygon class="${cl(o, h ? (o.t === 'ventana' ? 'ven' : 'hue') : 'mueble')}" points="${pts(esquinas(H))}"/>`; const q = huella(o, A, 0), w = o.w;
    if (o.t === 'ventana') { const [a, b] = [aPlanta(H, -H.w, 0), aPlanta(H, H.w, 0)]; d += `<path d="M${a}L${b}" stroke="#1976d2" fill="none"/>`; }
    if (o.t === 'puerta') { const i = o.mano === 'izq' ? 1 : -1, f = o.fuera ? -1 : 1, z = o.fuera ? -GR : 0; d += rot(q, `<path class="arco" pointer-events="none" d="M${-i * w / 2} ${z}V${z + f * w}A${w} ${w} 0 0 ${i * f > 0 ? 0 : 1} ${i * w / 2} ${z}"/>`); }
    d += `<polygon points="${pts(esquinas({ ...H, w: Math.max(H.w, 14 * u), d: Math.max(H.d + 30, 14 * u) }))}" fill="transparent" stroke="none"/>`; const b = aPlanta(q, 0, h ? 230 : o.d + 90); out.push(g(o, `${d}${w > 500 ? `<text x="${b[0]}" y="${b[1]}" font-size="${10 * u}"${GIRO[o.p] % 180 ? ` transform="rotate(-90 ${b[0]} ${b[1]})"` : ''}>${esc(N[o.id])}${medidas ? ` ${num(o.w)}` : ''}</text>` : ''}`));
  }
  if (cotas.length) out.push(`<path pointer-events="none" d="${cotas.map(c => `M${c.p[0]}L${c.p[1]}`).join('')}" stroke="#1769d2" stroke-width="${1.6 * u}" fill="none"/>`);
  const c = GR + 170; out.push(`<path d="M0 ${-c}H${S}M0 ${-c - 60}V${-c + 60}M${S} ${-c - 60}V${-c + 60}M${-c} 0V${F}M${-c - 60} 0H${-c + 60}M${-c - 60} ${F}H${-c + 60}" stroke="#666" stroke-width="${1.2 * u}" fill="none"/>`);
  if (medidas) out.push(`<text x="${S / 2}" y="${-c - 10 * u}" font-size="${14 * u}">${num(S)}</text><text x="${-c - 10 * u}" y="${F / 2}" font-size="${14 * u}" transform="rotate(-90 ${-c - 10 * u} ${F / 2})">${num(F)}</text><text x="${S / 2}" y="${F + GR + 25 * u}" font-size="${12 * u}">Techo ${num(A.techo)} mm · suelo de ${esc(SUELOS[A.suelo].toLowerCase())}</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" role="img" aria-label="Plano en planta de la estancia"><style>${ESTILO}</style>${out.join('')}</svg>`;
}

export class Plano {
  /** `api`: datos() → { A, N, sel, malos, cotas } · elegir · agarrar(id, punto) · llevar(punto) · soltar */
  constructor(el, api) {
    this.el = el; this.api = api; let ini = null; const pt = e => this.aMm(e.clientX, e.clientY);
    el.addEventListener('pointerdown', e => { if (e.button !== 0 || ini) return; const id = e.target.closest('[data-id]')?.dataset.id || null; ini = { id, x: e.clientX, y: e.clientY, p: pt(e), k: e.pointerId, m: false }; el.setPointerCapture(e.pointerId); api.elegir(id, null); });
    el.addEventListener('pointermove', e => { if (!ini || e.pointerId !== ini.k || !ini.id || Object.hasOwn(MUROS, ini.id) || ini.id === 'suelo') return; if (!ini.m) { if (Math.hypot(e.clientX - ini.x, e.clientY - ini.y) < 5) return; ini.m = true; api.agarrar(ini.id, ini.p); } api.llevar(pt(e)); });
    for (const t of ['pointerup', 'pointercancel']) el.addEventListener(t, e => { if (!ini || e.pointerId !== ini.k) return; const m = ini.m; ini = null; if (m) api.soltar(); });
  }
  escala(A) { return Math.max((A.ancho + 2 * MARGEN) / (this.el.clientWidth || 800), (A.fondo + 2 * MARGEN) / (this.el.clientHeight || 600)); }
  pinta() { const d = this.api.datos(); this.el.innerHTML = svgPlano(d.A, d.N, { ...d, u: this.escala(d.A) }); }
  aMm(x, y) { const m = this.el.firstElementChild.getScreenCTM().inverse(); return { x: x * m.a + y * m.c + m.e, z: x * m.b + y * m.d + m.f }; }
  aPx(x, z) { const m = this.el.firstElementChild.getScreenCTM(), c = this.el.parentElement.getBoundingClientRect(); return [x * m.a + z * m.c + m.e - c.left, x * m.b + z * m.d + m.f - c.top]; }
}
