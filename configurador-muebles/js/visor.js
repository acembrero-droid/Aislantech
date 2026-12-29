// Visor 3D. 1 unidad = 1 mm; ejes del modelo: X ancho, Y alto, Z hacia el frente.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EJES, rectRanura } from './modelo.js';

const TEX_S = 600, TEX_T = 1200;                       // mm que cubre la textura a través y a lo largo de la veta
const AX = ['x', 'y', 'z'];
const etiqueta = v => String(Math.round(v * 10) / 10).replace('.', ',');
function semilla(t) { let h = 2166136261; for (const c of t) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9 | 0) >>> 0) / 4294967296; }

function vetaDibujada(dec) {                              // veta vertical, repetible en los dos sentidos
  const c = document.createElement('canvas'); c.width = 512; c.height = 1024; const g = c.getContext('2d'), r = semilla(dec.id);
  g.fillStyle = dec.color; g.fillRect(0, 0, 512, 1024);
  const claro = new THREE.Color(dec.color).getHSL({}).l < 0.25;
  for (let i = 0; i < 170; i++) {
    const x = r() * 512, a = 2 + r() * 9, f = r() * 6.28, n = 1 + Math.floor(r() * 2);
    g.strokeStyle = claro ? '#8a8078' : dec.color2 || '#6b4a2b'; g.globalAlpha = 0.05 + r() * 0.22; g.lineWidth = 0.6 + r() * r() * 7;
    for (const d of [-512, 0, 512]) { g.beginPath(); for (let y = 0; y <= 1024; y += 32) { const px = x + d + Math.sin(y / 1024 * 6.2832 * n + f) * a; y ? g.lineTo(px, y) : g.moveTo(px, y); } g.stroke(); }
  }
  return new THREE.CanvasTexture(c);
}

export class Visor {
  constructor(el, alElegir, alEditar) {
    this.el = el; this.alElegir = alElegir; this.alEditar = alEditar; this.op = { abrir: 0, explotar: 0, frentes: true, mecanizado: false, cotas: 3 };
    this.r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.r.setPixelRatio(Math.min(devicePixelRatio, 2)); this.r.setClearColor(0xf1f2f4); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(this.r.domElement); this.capa = document.createElement('div'); this.capa.className = 'cotas3'; el.appendChild(this.capa);
    this.esc = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(35, 1, 10, 60000);
    this.ctl = new OrbitControls(this.cam, this.r.domElement); this.ctl.addEventListener('change', () => this.pintar()); this.ctl.maxPolarAngle = Math.PI * 0.55;
    this.esc.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a8, 1.9));
    this.sol = new THREE.DirectionalLight(0xffffff, 1.7); this.sol.castShadow = true; this.sol.shadow.mapSize.set(2048, 2048); this.sol.shadow.bias = -0.0004; this.sol.shadow.normalBias = 3; this.esc.add(this.sol, this.sol.target);
    this.suelo = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.ShadowMaterial({ opacity: 0.16 })); this.suelo.rotation.x = -Math.PI / 2; this.suelo.receiveShadow = true; this.esc.add(this.suelo);
    this.g = new THREE.Group(); this.esc.add(this.g); this.mats = new Map();
    this.linea = new THREE.LineBasicMaterial({ color: 0x2b2b2b, transparent: true, opacity: 0.35 });
    this.agujero = new THREE.MeshBasicMaterial({ color: 0x151515, side: THREE.DoubleSide }); this.ranura = new THREE.MeshBasicMaterial({ color: 0x4a3a2a, side: THREE.DoubleSide });
    this.metal = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.6, roughness: 0.35 }); this.luz = new THREE.MeshBasicMaterial({ color: 0xfff1c9 }); this.negro = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6 });
    this.cota2 = new THREE.LineBasicMaterial({ color: 0x00796b, depthTest: false, transparent: true }); this.cota3 = new THREE.LineBasicMaterial({ color: 0x7b4fa3, depthTest: false, transparent: true });
    this.selMat = new THREE.LineBasicMaterial({ color: 0x1976d2 });
    let p0 = null; const dom = this.r.domElement;
    dom.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; });
    dom.addEventListener('pointerup', e => { if (p0 && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) < 5) this.tocar(e); p0 = null; });
    new ResizeObserver(() => this.medir()).observe(el); this.medir();
  }
  medir() { const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return; this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pintar(); }
  pintar() { if (this.pend) return; this.pend = requestAnimationFrame(() => { this.pend = 0; this.r.render(this.esc, this.cam); this.colocar(); }); }
  material(dec) {
    if (this.mats.has(dec.id)) return this.mats.get(dec.id);
    const m = new THREE.MeshStandardMaterial({ roughness: 0.75 });
    const prep = t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m.map = t; m.color.set(0xffffff); m.needsUpdate = true; this.pintar(); };
    m.color.set(dec.color);
    if (dec.textura) new THREE.TextureLoader().load(dec.textura, prep, undefined, () => { if (dec.veta) prep(vetaDibujada(dec)); }); else if (dec.veta) prep(vetaDibujada(dec));
    const o = { cara: m, crudo: new THREE.MeshStandardMaterial({ color: /MDF/.test(dec.nombre) ? 0xa9855c : /ontrachapado|listonado/.test(dec.nombre) ? 0xd2b48c : 0xb18a5c, roughness: 1 }) };
    this.mats.set(dec.id, o); return o;
  }
  malla(p, dec) {
    const geo = new THREE.BoxGeometry(...p.dim), a = EJES[p.eje], m = this.material(dec), pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, r = semilla(p.id), d1 = r(), d2 = r();
    const gv = a[p.veta];
    for (let i = 0; i < pos.count; i++) {
      const c = [pos.getX(i), pos.getY(i), pos.getZ(i)], n = [nor.getX(i), nor.getY(i), nor.getZ(i)].findIndex(v => Math.abs(v) > 0.5);
      const ejes = [0, 1, 2].filter(k => k !== n), t = ejes.includes(gv) ? gv : ejes[0], s = ejes.find(k => k !== t);
      uv.setXY(i, c[s] / TEX_S + d1, c[t] / TEX_T + d2);
    }
    // grupos de BoxGeometry: +x −x +y −y +z −z. Canto sin cantear = se ve el tablero crudo.
    const lista = Array.from({ length: 6 }, (_, k) => { const ax = k >> 1, signo = k % 2 ? '0' : '1'; if (ax === a.g) return m.cara; return p.cantos.includes((ax === a.u ? 'u' : 'v') + signo) ? m.cara : m.crudo; });
    const me = new THREE.Mesh(geo, lista); me.castShadow = me.receiveShadow = true; me.userData.p = p;
    me.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), this.linea));
    const mec = new THREE.Group(); mec.name = 'mec'; me.add(mec);
    const disco = (w, n, d) => { const q = new THREE.Mesh(this.circ ||= new THREE.CircleGeometry(0.5, 20), this.agujero); q.scale.set(d, d, 1); q.position.set(...w); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n); mec.add(q); };
    const local = (u, v, g) => { const w = [0, 0, 0]; w[a.u] = u - p.U / 2; w[a.v] = v - p.V / 2; w[a.g] = g; return w; };
    const eje = (k, s) => { const v = new THREE.Vector3(); v[AX[k]] = s; return v; };
    for (const h of p.taladros) for (const c of h.pasante ? [1, -1] : [h.cara]) disco(local(h.u, h.v, c * (p.grueso / 2 + 0.4)), eje(a.g, c), h.d);
    for (const h of p.cantosTal) { const s = h.lado[1] === '1' ? 1 : -1, enU = h.lado[0] === 'u'; disco(enU ? local(s > 0 ? p.U + .4 : -.4, h.s, 0) : local(h.s, s > 0 ? p.V + .4 : -.4, 0), eje(enU ? a.u : a.v, s), h.d); }
    for (const q of p.ranuras) { const di = [0, 0, 0], [ru, rv, rw, rh] = rectRanura(p, q); di[a.g] = 0.6; di[a.u] = rw; di[a.v] = rh; const b = new THREE.Mesh(new THREE.BoxGeometry(...di), this.ranura); b.position.set(...local(ru + rw / 2, rv + rh / 2, q.cara * p.grueso / 2)); mec.add(b); }
    return me;
  }
  cargar(res, cat, encuadrar) {
    this.g.traverse(o => { if (o.geometry && o.geometry !== this.circ) o.geometry.dispose(); }); this.g.clear(); this.res = res; this.mallas = new Map(); this.grupos = new Map();
    for (const p of res.piezas) {
      const me = this.malla(p, cat.find(d => d.id === p.dec)), c = p.pos.map((v, i) => v + p.dim[i] / 2); let padre = this.g;
      if (p.bisagra) { padre = new THREE.Group(); padre.position.set(p.bisagra === 'izquierda' ? p.pos[0] : p.pos[0] + p.U, 0, p.pos[2]); this.g.add(padre); padre.userData = { bisagra: p.bisagra }; this.grupos.set(p.id, padre); } else if (p.corre) { padre = new THREE.Group(); this.g.add(padre); padre.userData = { corre: p.corre.todas ? p.corre.dx : 0 }; this.grupos.set(p.id, padre); } else if (p.movil) {
        padre = this.grupos.get(p.movil); if (!padre) { padre = new THREE.Group(); padre.userData = { cajon: true, puerta: false, tapado: res.tapados?.includes(p.movil) }; this.g.add(padre); this.grupos.set(p.movil, padre); }
      }
      me.position.set(c[0] - padre.position.x, c[1], c[2] - padre.position.z); me.userData.base = me.position.clone(); me.userData.c = c; padre.add(me); this.mallas.set(p.id, me);
    }
    for (const a of res.accesorios) {
      let m;
      if (a.t === 'barra') { m = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.5, a.x[1] - a.x[0], 20), this.metal); m.rotation.z = Math.PI / 2; m.position.set((a.x[0] + a.x[1]) / 2, a.y, a.z); this.g.add(m); }
      if (a.t === 'pata') { m = new THREE.Mesh(new THREE.CylinderGeometry(16, 24, a.alto, 16), this.negro); m.position.set(a.x, a.alto / 2, a.z); this.g.add(m); }
      if (a.t === 'tirador') { const [A, B = A] = a.pts, l = Math.hypot(B[0] - A[0], B[1] - A[1]) + 24, v = A[0] === B[0] && A !== B; m = new THREE.Mesh(new THREE.BoxGeometry(v ? 10 : l, v ? l : 10, 10), this.negro); const pa = this.grupos.get(a.movil || a.puerta) || this.g; m.position.set((A[0] + B[0]) / 2 - pa.position.x, (A[1] + B[1]) / 2, a.z + 25 - pa.position.z); m.userData.tirador = this.mallas.get(a.puerta); pa.add(m); }
      if (a.t === 'led') { m = new THREE.Mesh(new THREE.BoxGeometry(1.2, a.y[1] - a.y[0], 17), this.luz); m.position.set(a.x + a.cara * .6, (a.y[0] + a.y[1]) / 2, a.z); m.userData.suelto = true; this.g.add(m); }
      if (a.t === 'carril') { m = new THREE.Mesh(new THREE.BoxGeometry(a.x[1] - a.x[0], a.alto, a.z[1] - a.z[0]), this.metal); m.position.set((a.x[0] + a.x[1]) / 2, a.y + a.alto / 2, (a.z[0] + a.z[1]) / 2); m.userData.suelto = true; this.g.add(m); }
      if (a.t === 'unero') { m = new THREE.Mesh(new THREE.CylinderGeometry(a.d / 2, a.d / 2, 1.2, 28), this.negro); m.rotation.x = Math.PI / 2; m.position.set(a.x, a.y, a.z + .4); m.userData.tirador = this.mallas.get(a.puerta); this.grupos.get(a.puerta).add(m); }
      if (m) m.castShadow = a.t !== 'led';
    }
    const { W, H, D } = res; this.ponerCotas();
    this.sol.position.set(-W * 0.4 - 900, H * 1.6 + 800, D + 2600); this.sol.target.position.set(W / 2, H / 2, D / 2); const L = Math.max(W, H) * 1.1 + 500; Object.assign(this.sol.shadow.camera, { left: -L, right: L, top: L, bottom: -L, near: 10, far: 12000 }); this.sol.shadow.camera.updateProjectionMatrix();
    if (encuadrar) this.encuadrar(); this.elegir(this.sel); this.aplicar();
  }
  // Cotas: líneas en 3D y etiquetas HTML encima, que son botones (se editan con ratón, dedo o teclado).
  ponerCotas() {
    this.cotas = new THREE.Group(); this.g.add(this.cotas); this.capa.replaceChildren();
    this.lista = [...this.res.cotas].sort((p, q) => p.n - q.n).map(c => {
      const A = new THREE.Vector3(...c.a), B = new THREE.Vector3(...c.b), h = Math.abs(c.a[1] - c.b[1]) > 0.01, t = c.n === 1 ? 28 : 14, u = h ? [t, 0, 0] : c.a[2] !== c.b[2] ? [t, 0, 0] : [0, t, 0], U = new THREE.Vector3(...u);
      const pts = [A, B, ...[A, B].flatMap(p => [p.clone().sub(U), p.clone().add(U)])], l = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), c.n === 1 ? this.selMat : c.n === 2 ? this.cota2 : this.cota3);
      l.renderOrder = 8; this.cotas.add(l);
      const b = document.createElement('button'); b.type = 'button'; b.className = `cota3 n${c.n}${c.n > 1 && c.fija && /^(col|sec|int)/.test(c.k) ? ' fija' : ''}`; b.dataset.k = c.k; b.textContent = etiqueta(c.v); b.title = `${c.nombre}: ${etiqueta(c.v)} mm. Pulsa para cambiarlo.`; b.setAttribute('aria-label', b.title);
      b.onclick = () => this.editar(c, b); this.capa.append(b);
      return { c, l, b, p: A.clone().add(B).multiplyScalar(0.5), w: 14 + b.textContent.length * (c.n === 3 ? 7 : 8), h: c.n === 3 ? 20 : 22 };
    });
  }
  editar(c, b) {
    const i = document.createElement('input'), auto = /^(col|sec|int)/.test(c.k); i.type = 'text'; i.inputMode = 'decimal'; i.className = 'cota3 edita'; i.value = etiqueta(c.v); i.setAttribute('aria-label', `${c.nombre} en mm${auto ? '; vacío para automático' : ''}`); if (auto) i.placeholder = 'auto'; i.title = auto ? 'Intro para aplicar. Vacío = automático.' : 'Intro para aplicar.';
    i.style.transform = b.style.transform; b.style.visibility = 'hidden'; this.editando = c.k; this.capa.append(i); i.focus(); i.select();
    let fin = false; const cerrar = (guardar, foco) => {
      if (fin) return; fin = true; const t = i.value.trim(); this.editando = null; i.remove(); b.style.visibility = ''; this.pintar();
      if (guardar && t !== etiqueta(c.v)) this.alEditar(c, t); if (foco) this.capa.querySelector(`[data-k="${c.k}"]`)?.focus({ preventScroll: true });
    };
    i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); cerrar(e.key === 'Enter', true); } }; i.onblur = () => cerrar(true, false); this.colocar();
  }
  colocar() {                                                  // si dos etiquetas se pisan, la más particular se aparta al hueco libre más cercano
    if (!this.lista) return; const w = this.el.clientWidth, h = this.el.clientHeight, puestas = [], v = new THREE.Vector3(), detras = this.cam.position.z < this.res.D;
    for (const q of this.lista) {
      v.copy(q.p).project(this.cam); let x = (v.x + 1) / 2 * w, y = (1 - v.y) / 2 * h;
      const ve = this.cotas.visible && q.l.visible && v.z < 1 && !(detras && q.c.n > 1) && x > 0 && x < w && y > 0 && y < h;
      const libre = (a, b) => a > q.w / 2 && a < w - q.w / 2 && b > q.h / 2 && b < h - q.h / 2 && !puestas.some(r => Math.abs(r.x - a) < (r.w + q.w) / 2 + 1 && Math.abs(r.y - b) < (r.h + q.h) / 2 + 1);
      if (ve) { const X = q.w / 2 + 6, Y = q.h; const s = [[0, 0], [0, -Y * .6], [0, Y * .6], [X, 0], [-X, 0], [0, -Y], [0, Y], [2 * X, 0], [-2 * X, 0], [X, Y], [-X, Y], [X, -Y], [-X, -Y], [3 * X, 0], [-3 * X, 0], [0, 2 * Y], [0, -2 * Y]].find(([a, b]) => libre(x + a, y + b)); if (s) { x += s[0]; y += s[1]; } }
      q.ve = ve; q.b.hidden = !ve; if (!ve) continue; puestas.push({ x, y, w: q.w, h: q.h }); q.x = x; q.y = y; const t = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; q.b.style.transform = t; if (this.editando === q.c.k) { const i = this.capa.querySelector('.edita'); if (i) i.style.transform = t; }
    }
  }
  aplicar(o = {}) {
    Object.assign(this.op, o); if (!this.res) return; const { abrir, explotar, frentes, mecanizado, cotas } = this.op, { W, H, D } = this.res;
    let n = 0; for (const gr of this.grupos.values()) {
      if (gr.userData.bisagra) gr.rotation.y = (gr.userData.bisagra === 'izquierda' ? -1 : 1) * abrir * 1.85;
      else if (gr.userData.corre != null) gr.position.x = gr.userData.corre * abrir; else if (gr.userData.tapado) gr.position.z = 0;      // detrás de una hoja no se puede sacar
      else gr.position.z = Math.max(0, abrir - 0.35) / 0.65 * Math.max(120, 380 - (n++ % 5) * 60);     // primero la puerta, luego el cajón
    }
    for (const m of this.mallas.values()) {
      const { base, c, p } = m.userData, k = explotar * 0.7; m.position.set(base.x + (c[0] - W / 2) * k, base.y + c[1] * k * 0.6, base.z + (c[2] - D / 2) * k * 2.2);
      m.visible = frentes || !(p.grupo === 'puerta' || p.grupo === 'frente'); m.getObjectByName('mec').visible = mecanizado;
    }
    this.g.traverse(o2 => { if (o2.userData.tirador) o2.visible = frentes && explotar === 0; }); for (const o2 of this.g.children) if (o2.geometry?.type === 'CylinderGeometry' || o2.userData.suelto) o2.visible = explotar === 0;
    // los tiradores de cajón también se ocultan con los frentes
    for (const gr of this.grupos.values()) for (const h of gr.children) if (h.material === this.negro) h.visible = frentes && explotar === 0;
    this.cotas.visible = cotas > 0 && explotar === 0; for (const q of this.lista) q.l.visible = q.c.n <= cotas && !(q.c.n > 1 && q.c.v < 0.05 && q.c.k !== 'zocalo'); this.pintar();
  }
  encuadrar() { const { W, H, D } = this.res, dist = Math.max(H * 1.08, W * 1.08 / Math.max(0.6, this.cam.aspect)) / (2 * Math.tan(this.cam.fov * Math.PI / 360)) + D; this.ctl.target.set(W / 2, H * 0.48, D / 2); this.cam.position.set(W / 2 - dist * 0.42, H * 0.48 + dist * 0.2, D / 2 + dist * 0.92); this.ctl.update(); this.pintar(); }
  tocar(e) {
    const b = this.r.domElement.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), this.cam);
    const h = rc.intersectObjects([...this.mallas.values()].filter(m => m.visible), false)[0]; this.alElegir(h ? h.object.userData.p.id : null);
  }
  elegir(id) {
    this.sel = id; this.marca?.removeFromParent(); this.marca?.geometry.dispose(); this.marca = null; const m = this.mallas?.get(id);
    if (m) { const g = new THREE.EdgesGeometry(m.geometry); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1976d2, depthTest: false })); l.renderOrder = 9; l.scale.setScalar(1.002); this.marca = l; m.add(l); } this.pintar();
  }
  foto() {                                                     // las etiquetas son HTML: se dibujan aparte sobre la imagen
    this.r.render(this.esc, this.cam); this.colocar(); const o = this.r.domElement, c = document.createElement('canvas'); c.width = o.width; c.height = o.height; const g = c.getContext('2d'), k = o.width / this.el.clientWidth;
    g.drawImage(o, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const q of this.lista) if (q.ve) { g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect((q.x - q.w / 2) * k, (q.y - q.h / 2) * k, q.w * k, q.h * k); g.font = `700 ${(q.c.n === 3 ? 11 : 13) * k}px Montserrat,system-ui,sans-serif`; g.fillStyle = ['#1565c0', '#00695c', '#6a3d94'][q.c.n - 1]; g.fillText(etiqueta(q.c.v), q.x * k, q.y * k); }
    return c.toDataURL('image/png');
  }
}
