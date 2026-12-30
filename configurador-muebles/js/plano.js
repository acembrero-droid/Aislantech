// Plano en planta de la estancia: se dibuja en SVG, en mm, y se arrastra con ratón o dedo.
import { huella, esquinas, aPlanta, op, resDe, cadenas, sueltos, conjuntos, largo, MUROS, GIRO, SUELOS } from './estancia.js';
import { esc, num } from './vistas.js';

const GR = 160, MARGEN = 620, PASO = 24;
/** Márgenes en mm: con cadenas crecen con el número de carriles; `total` es donde va la medida de la sala. */
export const margenes = (u, carriles) => (carriles ? { m: GR + (PASO * (carriles + 1.4) + 26) * u, total: GR + PASO * (carriles + 1.35) * u } : { m: MARGEN, total: GR + 170 });
export const carrilesDe = A => Math.max(1, ...Object.keys(MUROS).map(p => cadenas(A, p).length));
/** mm por píxel para que quepa en w × h píxeles. */
export function escalaPara(A, w, h, carriles) { if (!carriles) return Math.max((A.ancho + 2 * MARGEN) / w, (A.fondo + 2 * MARGEN) / h); const px = 2 * (PASO * (carriles + 1.4) + 26); return Math.max((A.ancho + 2 * GR) / Math.max(80, w - px), (A.fondo + 2 * GR) / Math.max(80, h - px)); }
const pts = l => l.map(p => p.map(v => Math.round(v * 10) / 10).join()).join(' ');
const ESTILO = 'text{font-family:Montserrat,Arial,sans-serif;font-weight:700;text-anchor:middle;dominant-baseline:central;fill:#333;pointer-events:none}.cad{fill:#444;font-weight:600;stroke:#fff;stroke-width:.3em;paint-order:stroke}.muro{fill:#4a4a4a}.obra{fill:#b9b9b9;stroke:#444}.armario{fill:#fff0a0;stroke:#8a6500}.mueble{fill:#e9eef2;stroke:#7b8a96}.suelto{fill:#f4f0e8;stroke:#c3b9a5}.viga{fill:none;stroke:#777;stroke-dasharray:60 40}.fino{fill:none;stroke:#8a6500;stroke-dasharray:25 20}.ven{fill:#fff;stroke:#1976d2}.hue{fill:#fff;stroke:#777}.arco{fill:none;stroke:#777}.malo{stroke:#c62828!important;fill:#fbd5d2}.sel{stroke:#1769d2!important}';
/** `u`: mm por píxel, para que textos y trazos se lean igual en cualquier estancia. */
export function svgPlano(A, N, { sel = null, malos = new Set(), cotas = [], u = 8, medidas = false, carriles = 0 } = {}) {
  const S = A.ancho, F = A.fondo, t = 1.3 * u, rot2 = [], { m: MG, total: c } = margenes(u, carriles), vb = [-MG, -MG, S + 2 * MG, F + 2 * MG], out = [], cl = (o, c) => `${c}${malos.has(o.id) ? ' malo' : ''}${o.id === sel ? ' sel' : ''}`, g = (o, d) => `<g data-id="${o.id}" stroke-width="${o.id === sel ? t * 2.2 : t}">${d}</g>`;
  const rot = (H, d) => `<g transform="translate(${H.x} ${H.z}) rotate(${-H.a * 180 / Math.PI})">${d}</g>`;
  const rotulo = (o, H) => { if (op(o).encima) return ''; const m = esquinas(H); if (op(o).suelto) H = { ...H, z: Math.max(...m.map(p => p[1])) - 11 * u }; const w = Math.max(...m.map(p => p[0])) - Math.min(...m.map(p => p[0])), n = N[o.id], f = Math.min(12.5 * u, w / n.length * 1.5); if (f < (medidas ? 4.5 : 7) * u) return ''; const dos = o.t === 'armario' || medidas && !op(o).suelto; return `<text x="${H.x}" y="${H.z - (dos ? f * .6 : 0)}" font-size="${f}">${esc(n)}</text>${dos ? `<text x="${H.x}" y="${H.z + f * .7}" font-size="${f * .85}">${num(o.w)} × ${num(o.d)}</text>` : ''}`; };
  out.push(`<rect class="muro" x="${-GR}" y="${-GR}" width="${S + 2 * GR}" height="${F + 2 * GR}"/><rect data-id="suelo" x="0" y="0" width="${S}" height="${F}" fill="#fff"/>`); let r = ''; for (let x = 500; x < S; x += 500) r += `M${x} 0V${F}`; for (let z = 500; z < F; z += 500) r += `M0 ${z}H${S}`; out.push(`<path d="${r}" stroke="#eee" stroke-width="${u}" fill="none" pointer-events="none"/>`);
  const orden = o => (op(o).suelto ? 0 : op(o).alta ? 3 : op(o).encima ? 2 : 1);
  for (const o of A.objs.filter(q => !q.p).sort((a, b) => orden(a) - orden(b))) {
    const H = huella(o, A), e = esquinas(H), x = -H.w, y = -H.d; let d = `<polygon class="${cl(o, op(o).alta ? 'viga' : op(o).obra ? 'obra' : o.t === 'armario' ? 'armario' : op(o).suelto ? 'suelto' : 'mueble')}" points="${pts(e)}"${op(o).alta ? ' pointer-events="all"' : ''}/>`;
    if (o.t === 'armario') { const R = resDe(o), ab = [], ya = new Set(); for (const p of R.piezas) if (p.bisagra) { const k = [p.pos[0], p.bisagra].join(); if (ya.has(k)) continue; ya.add(k); const w = p.dim[0], a = x + p.pos[0], i = p.bisagra === 'izquierda'; ab.push(i ? `M${a} ${H.d}V${H.d + w}A${w} ${w} 0 0 0 ${a + w} ${H.d}` : `M${a + w} ${H.d}V${H.d + w}A${w} ${w} 0 0 1 ${a} ${H.d}`); } d += rot(H, `<path class="fino" pointer-events="none" d="${ab.join('')}"/><path d="M${x} ${H.d}H${-x}" stroke="#8a6500" stroke-width="${3.5 * u}" pointer-events="none"/>`); }
    else if (o.t === 'cama') d += rot(H, `<path d="M${x} ${y + 520}H${-x}" stroke="#7b8a96" fill="none" pointer-events="none"/>`); else if (/^(sofa|butaca|silla)$/.test(o.t)) d += rot(H, `<path d="M${x} ${y + o.d * .2}H${-x}" stroke="#7b8a96" fill="none" pointer-events="none"/>`);
    out.push(g(o, d)); if (!op(o).alta) rot2.push(rotulo(o, H)); else if (medidas) rot2.push(`<text x="${H.x}" y="${H.z}" font-size="${9 * u}"${Math.abs(Math.sin(H.a)) > .7 ? ` transform="rotate(-90 ${H.x} ${H.z})"` : ''}>${esc(N[o.id])}: descuelga ${num(o.h)}</text>`);
  }
  for (const c of conjuntos(A)) if (c.e) for (const p of c.res.piezas) if (/^conj-(izq|der)/.test(p.id)) { const q = { x: c.x, z: c.z, a: c.giro * Math.PI / 180 }; out.push(`<g data-id="${c.o.id}" stroke-width="${t}">${rot(q, `<rect class="armario rem" x="${p.pos[0] - c.res.W / 2}" y="${p.pos[2] - c.res.D / 2}" width="${p.dim[0]}" height="${p.dim[2]}"/>`)}</g>`); }
  out.push(...rot2);
  for (const o of A.objs.filter(q => q.p)) {
    const h = op(o).hueco, H = huella(o, A, h ? GR : Math.max(o.d, 60)); if (h) { const n = huella(o, A, -GR); H.x = n.x; H.z = n.z; } let d = `<polygon class="${cl(o, h ? (o.t === 'ventana' ? 'ven' : 'hue') : 'mueble')}" points="${pts(esquinas(H))}"/>`; const q = huella(o, A, 0), w = o.w;
    if (o.t === 'ventana') { const [a, b] = [aPlanta(H, -H.w, 0), aPlanta(H, H.w, 0)]; d += `<path d="M${a}L${b}" stroke="#1976d2" fill="none"/>`; }
    if (o.t === 'puerta') { const i = o.mano === 'izq' ? 1 : -1, f = o.fuera ? -1 : 1, z = o.fuera ? -GR : 0; d += rot(q, `<path class="arco" pointer-events="none" d="M${-i * w / 2} ${z}V${z + f * w}A${w} ${w} 0 0 ${i * f > 0 ? 0 : 1} ${i * w / 2} ${z}"/>`); }
    d += `<polygon points="${pts(esquinas({ ...H, w: Math.max(H.w, 14 * u), d: Math.max(H.d + 30, 14 * u) }))}" fill="transparent" stroke="none"/>`; const b = aPlanta(q, 0, h ? 230 : o.t === 'radiador' ? 230 + (medidas ? 27 : 14) * u : o.d + 90), b2 = aPlanta(q, 0, 230 + 13 * u), alt = `<text x="${b2[0]}" y="${b2[1]}" font-size="${9 * u}"${GIRO[o.p] % 180 ? ` transform="rotate(-90 ${b2[0]} ${b2[1]})"` : ''}>alto ${num(o.h)}${o.y ? `, a ${num(o.y)} del suelo` : ''}</text>`; out.push(g(o, `${d}${w > 500 ? `<text x="${b[0]}" y="${b[1]}" font-size="${10 * u}"${GIRO[o.p] % 180 ? ` transform="rotate(-90 ${b[0]} ${b[1]})"` : ''}>${esc(N[o.id])}${medidas ? ` ${num(o.w)}` : ''}</text>${medidas && h ? alt : ''}` : ''}`));
  }
  if (cotas.length) out.push(`<path pointer-events="none" d="${cotas.map(c => `M${c.p[0]}L${c.p[1]}`).join('')}" stroke="#1769d2" stroke-width="${1.6 * u}" fill="none"/>`);
  if (carriles) {
    const trazo = [], textos = [], f = 10.5 * u, t2 = 4 * u, texto = (x, z, v, gira) => textos.push(`<text class="cad" x="${x}" y="${z}" font-size="${f}"${gira ? ` transform="rotate(-90 ${x} ${z})"` : ''}>${num(v)}</text>`);
    for (const p in MUROS) cadenas(A, p).forEach((l, i) => {
      const enX = p === 'fondo' || p === 'frente', fuera = p === 'fondo' || p === 'izq' ? -1 : 1, base = fuera < 0 ? 0 : p === 'frente' ? F : S, q = base + fuera * (GR + PASO * (i + .8) * u), xy = (s, d = 0) => (enX ? [s, q + d] : [q + d, s]); trazo.push(`M${xy(0)}L${xy(largo(A, p))}`); let alto = 0;
      for (const s of [0, ...l.map(k => k.b)]) trazo.push(`M${xy(s, -t2)}L${xy(s, t2)}`);
      for (const k of l) { const v = Math.round((k.b - k.a) * 10) / 10, cabe = num(v).length * f * .66 < k.b - k.a; alto = cabe ? 0 : (alto + 1) % 2; texto(...xy((k.a + k.b) / 2, cabe || alto ? -8 * u : 8 * u), v, !enX); }
    });
    for (const k of sueltos(A)) if (k.id !== sel) { const [a, b] = k.p, h = a[1] === b[1]; trazo.push(`M${a}L${b}`); texto((a[0] + b[0]) / 2 - (h ? 0 : 8 * u), (a[1] + b[1]) / 2 - (h ? 8 * u : 0), k.v, !h); }
    out.push(`<path pointer-events="none" d="${trazo.join('')}" stroke="#777" stroke-width="${u}" fill="none"/>${textos.join('')}`);
  }
  out.push(`<path d="M0 ${-c}H${S}M0 ${-c - 60}V${-c + 60}M${S} ${-c - 60}V${-c + 60}M${-c} 0V${F}M${-c - 60} 0H${-c + 60}M${-c - 60} ${F}H${-c + 60}" stroke="#666" stroke-width="${1.2 * u}" fill="none"/>`);
  if (medidas) out.push(`<text x="${S / 2}" y="${-c - 10 * u}" font-size="${14 * u}">${num(S)}</text><text x="${-c - 10 * u}" y="${F / 2}" font-size="${14 * u}" transform="rotate(-90 ${-c - 10 * u} ${F / 2})">${num(F)}</text><text x="${S / 2}" y="${F + MG - 12 * u}" font-size="${12 * u}">Techo ${num(A.techo)} mm · suelo de ${esc(SUELOS[A.suelo].toLowerCase())}</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" role="img" aria-label="Plano en planta de la estancia"><style>${ESTILO}</style>${out.join('')}</svg>`;
}

export class Plano {
  /** `api`: datos() → { A, N, sel, malos, cotas } · elegir · agarrar(id, punto) · llevar(punto) · soltar */
  constructor(el, api) {
    this.el = el; this.api = api; let ini = null; const pt = e => this.aMm(e.clientX, e.clientY), fijo = id => !id || Object.hasOwn(MUROS, id) || id === 'suelo';
    const debajo = e => [...new Set(document.elementsFromPoint(e.clientX, e.clientY).map(q => el.contains(q) && q.closest('[data-id]')?.dataset.id).filter(Boolean))];
    const fin = () => { const m = ini?.m; ini = null; if (m) api.soltar(); };
    const baja = (e, cifra) => {
      if (e.button !== 0 || !e.isPrimary) return; fin();                                   // si se perdió el final del gesto anterior, se cierra aquí: nunca se queda bloqueado
      const l = debajo(e), s = api.datos().sel; ini = { id: l.find(id => id === s && !fijo(s)) || (cifra ? l.find(id => !fijo(id)) || s : l[0] || null), cifra, x: e.clientX, y: e.clientY, p: pt(e), k: e.pointerId, m: false }; if (!cifra) { const id = l[0] || null; if (id !== s && !(l.includes(s) && !fijo(s))) api.elegir(id, null); else ini.toca = id; coge(e); }
    };
    const coge = e => { try { el.setPointerCapture(e.pointerId); } catch { /* el puntero ya no está: los eventos llegan igual por la ventana */ } };
    el.addEventListener('pointerdown', e => baja(e, false));
    // Las cifras quedan encima de los objetos: pulsarlas las edita, pero arrastrar desde ellas mueve lo que hay debajo
    api.cifras?.addEventListener('pointerdown', e => { if (!el.hidden && e.target.closest('button')) baja(e, true); });
    addEventListener('pointermove', e => {
      if (!ini || e.pointerId !== ini.k) return; if (e.pointerType === 'mouse' && !(e.buttons & 1)) return fin(); if (fijo(ini.id)) return;
      if (!ini.m) { if (Math.hypot(e.clientX - ini.x, e.clientY - ini.y) < 5) return; ini.m = true; coge(e); if (api.datos().sel !== ini.id) api.elegir(ini.id, null); api.agarrar(ini.id, ini.p); } api.llevar(pt(e));
    });
    addEventListener('pointerup', e => { if (!ini || e.pointerId !== ini.k) return; const { m, toca } = ini; fin(); if (!m && toca !== undefined && toca !== api.datos().sel) api.elegir(toca, null); });
    addEventListener('pointercancel', e => { if (ini && e.pointerId === ini.k) fin(); }); addEventListener('blur', fin);
  }
  /** En pantallas estrechas no hay sitio para las cadenas: solo salen en la descarga. Al arrastrar no cambia la escala. */
  pinta() { const d = this.api.datos(), w = this.el.clientWidth || 800, h = this.el.clientHeight || 600; if (!d.quieto || this.carriles == null) this.carriles = w < 560 ? 0 : carrilesDe(d.A); this.u = escalaPara(d.A, w, h, this.carriles); this.total = margenes(this.u, this.carriles).total; this.el.innerHTML = svgPlano(d.A, d.N, { ...d, u: this.u, carriles: this.carriles }); }
  aMm(x, y) { const m = this.el.firstElementChild.getScreenCTM().inverse(); return { x: x * m.a + y * m.c + m.e, z: x * m.b + y * m.d + m.f }; }
  aPx(x, z) { const m = this.el.firstElementChild.getScreenCTM(), c = this.el.parentElement.getBoundingClientRect(); return [x * m.a + z * m.c + m.e - c.left, x * m.b + z * m.d + m.f - c.top]; }
}
