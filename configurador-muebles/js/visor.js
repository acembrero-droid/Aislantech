// Visor 3D. 1 unidad = 1 mm; ejes del modelo: X ancho, Y alto, Z hacia el frente.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EJES } from './modelo.js';

const TEX_S = 600, TEX_T = 1200;                       // mm que cubre la textura a través y a lo largo de la veta
const AX = ['x', 'y', 'z'];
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
  constructor(el, alElegir) {
    this.el = el; this.alElegir = alElegir; this.op = { abrir: 0, explotar: 0, frentes: true, mecanizado: false, cotas: true };
    this.r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.r.setPixelRatio(Math.min(devicePixelRatio, 2)); this.r.setClearColor(0xf1f2f4); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(this.r.domElement);
    this.esc = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(35, 1, 10, 60000);
    this.ctl = new OrbitControls(this.cam, this.r.domElement); this.ctl.addEventListener('change', () => this.pintar()); this.ctl.maxPolarAngle = Math.PI * 0.55;
    this.esc.add(new THREE.HemisphereLight(0xffffff, 0xb9b2a8, 1.9));
    this.sol = new THREE.DirectionalLight(0xffffff, 1.7); this.sol.castShadow = true; this.sol.shadow.mapSize.set(2048, 2048); this.sol.shadow.bias = -0.0004; this.sol.shadow.normalBias = 3; this.esc.add(this.sol, this.sol.target);
    this.suelo = new THREE.Mesh(new THREE.PlaneGeometry(40000, 40000), new THREE.ShadowMaterial({ opacity: 0.16 })); this.suelo.rotation.x = -Math.PI / 2; this.suelo.receiveShadow = true; this.esc.add(this.suelo);
    this.g = new THREE.Group(); this.esc.add(this.g); this.mats = new Map();
    this.linea = new THREE.LineBasicMaterial({ color: 0x2b2b2b, transparent: true, opacity: 0.35 });
    this.agujero = new THREE.MeshBasicMaterial({ color: 0x151515, side: THREE.DoubleSide }); this.ranura = new THREE.MeshBasicMaterial({ color: 0x4a3a2a, side: THREE.DoubleSide });
    this.metal = new THREE.MeshStandardMaterial({ color: 0x9aa0a6, metalness: 0.6, roughness: 0.35 }); this.negro = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.6 });
    this.selMat = new THREE.LineBasicMaterial({ color: 0x1976d2 });
    let p0 = null; const dom = this.r.domElement;
    dom.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; });
    dom.addEventListener('pointerup', e => { if (p0 && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) < 5) this.tocar(e); p0 = null; });
    new ResizeObserver(() => this.medir()).observe(el); this.medir();
  }
  medir() { const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return; this.r.setSize(w, h); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.pintar(); }
  pintar() { if (this.pend) return; this.pend = requestAnimationFrame(() => { this.pend = 0; this.r.render(this.esc, this.cam); }); }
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
    for (const q of p.ranuras) { const di = [0, 0, 0]; di[a.g] = 0.6; di[a.u] = q.a === 'u' ? p.U : q.ancho; di[a.v] = q.a === 'u' ? q.ancho : p.V; const b = new THREE.Mesh(new THREE.BoxGeometry(...di), this.ranura); b.position.set(...(q.a === 'u' ? local(p.U / 2, q.pos + q.ancho / 2, q.cara * p.grueso / 2) : local(q.pos + q.ancho / 2, p.V / 2, q.cara * p.grueso / 2))); mec.add(b); }
    return me;
  }
  cargar(res, cat, encuadrar) {
    this.g.traverse(o => { if (o.geometry && o.geometry !== this.circ) o.geometry.dispose(); if (o.isSprite) { o.material.map.dispose(); o.material.dispose(); } }); this.g.clear(); this.res = res; this.mallas = new Map(); this.grupos = new Map();
    for (const p of res.piezas) {
      const me = this.malla(p, cat.find(d => d.id === p.dec)), c = p.pos.map((v, i) => v + p.dim[i] / 2); let padre = this.g;
      if (p.bisagra) { padre = new THREE.Group(); padre.position.set(p.bisagra === 'izquierda' ? p.pos[0] : p.pos[0] + p.U, 0, p.pos[2]); this.g.add(padre); padre.userData = { bisagra: p.bisagra }; this.grupos.set(p.id, padre); } else if (p.movil) {
        padre = this.grupos.get(p.movil); if (!padre) { padre = new THREE.Group(); padre.userData = { cajon: true, puerta: false }; this.g.add(padre); this.grupos.set(p.movil, padre); }
      }
      me.position.set(c[0] - padre.position.x, c[1], c[2] - padre.position.z); me.userData.base = me.position.clone(); me.userData.c = c; padre.add(me); this.mallas.set(p.id, me);
    }
    for (const a of res.accesorios) {
      let m;
      if (a.t === 'barra') { m = new THREE.Mesh(new THREE.CylinderGeometry(12.5, 12.5, a.x[1] - a.x[0], 20), this.metal); m.rotation.z = Math.PI / 2; m.position.set((a.x[0] + a.x[1]) / 2, a.y, a.z); this.g.add(m); }
      if (a.t === 'pata') { m = new THREE.Mesh(new THREE.CylinderGeometry(16, 24, a.alto, 16), this.negro); m.position.set(a.x, a.alto / 2, a.z); this.g.add(m); }
      if (a.t === 'tirador') { const [A, B = A] = a.pts, l = Math.hypot(B[0] - A[0], B[1] - A[1]) + 24, v = A[0] === B[0] && A !== B; m = new THREE.Mesh(new THREE.BoxGeometry(v ? 10 : l, v ? l : 10, 10), this.negro); const pa = this.grupos.get(a.movil || a.puerta) || this.g; m.position.set((A[0] + B[0]) / 2 - pa.position.x, (A[1] + B[1]) / 2, a.z + 25 - pa.position.z); m.userData.tirador = this.mallas.get(a.puerta); pa.add(m); }
      if (m) m.castShadow = true;
    }
    this.cotas = new THREE.Group(); this.g.add(this.cotas);
    const { W, H, D } = res; this.cota([0, 0, D + 140], [W, 0, D + 140], `${Math.round(W * 10) / 10}`); this.cota([-140, 0, D], [-140, H, D], `${Math.round(H * 10) / 10}`); this.cota([W + 140, 0, 0], [W + 140, 0, D], `${Math.round(D * 10) / 10}`);
    this.sol.position.set(-W * 0.4 - 900, H * 1.6 + 800, D + 2600); this.sol.target.position.set(W / 2, H / 2, D / 2); const L = Math.max(W, H) * 1.1 + 500; Object.assign(this.sol.shadow.camera, { left: -L, right: L, top: L, bottom: -L, near: 10, far: 12000 }); this.sol.shadow.camera.updateProjectionMatrix();
    if (encuadrar) this.encuadrar(); this.elegir(this.sel); this.aplicar();
  }
  cota(a, b, t) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); this.cotas.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([A, B]), this.selMat));
    const c = document.createElement('canvas'); c.width = 256; c.height = 80; const g = c.getContext('2d'); g.fillStyle = 'rgba(255,255,255,.92)'; g.fillRect(0, 0, 256, 80); g.font = '700 54px Montserrat,system-ui,sans-serif'; g.fillStyle = '#1565c0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 128, 43);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: Object.assign(new THREE.CanvasTexture(c), { colorSpace: THREE.SRGBColorSpace }), depthTest: false })); const k = Math.max(this.res.W, this.res.H) * 0.1; s.scale.set(k, k * 80 / 256, 1); s.position.copy(A.add(B).multiplyScalar(0.5)); s.renderOrder = 5; this.cotas.add(s);
  }
  aplicar(o = {}) {
    Object.assign(this.op, o); if (!this.res) return; const { abrir, explotar, frentes, mecanizado, cotas } = this.op, { W, H, D } = this.res;
    let n = 0; for (const gr of this.grupos.values()) {
      if (gr.userData.bisagra) gr.rotation.y = (gr.userData.bisagra === 'izquierda' ? -1 : 1) * abrir * 1.85;
      else gr.position.z = Math.max(0, abrir - 0.35) / 0.65 * Math.max(120, 380 - (n++ % 5) * 60);     // primero la puerta, luego el cajón
    }
    for (const m of this.mallas.values()) {
      const { base, c, p } = m.userData, k = explotar * 0.7; m.position.set(base.x + (c[0] - W / 2) * k, base.y + c[1] * k * 0.6, base.z + (c[2] - D / 2) * k * 2.2);
      m.visible = frentes || !(p.grupo === 'puerta' || p.grupo === 'frente'); m.getObjectByName('mec').visible = mecanizado;
    }
    this.g.traverse(o2 => { if (o2.userData.tirador) o2.visible = frentes && explotar === 0; }); for (const o2 of this.g.children) if (o2.geometry?.type === 'CylinderGeometry') o2.visible = explotar === 0;
    // los tiradores de cajón también se ocultan con los frentes
    for (const gr of this.grupos.values()) for (const h of gr.children) if (h.material === this.negro) h.visible = frentes && explotar === 0;
    this.cotas.visible = cotas && explotar === 0; this.pintar();
  }
  encuadrar() { const { W, H, D } = this.res, dist = Math.max(H * 1.25, W * 1.25 / Math.max(0.6, this.cam.aspect)) / (2 * Math.tan(this.cam.fov * Math.PI / 360)) + D; this.ctl.target.set(W / 2, H * 0.48, D / 2); this.cam.position.set(W / 2 - dist * 0.42, H * 0.48 + dist * 0.2, D / 2 + dist * 0.92); this.ctl.update(); this.pintar(); }
  tocar(e) {
    const b = this.r.domElement.getBoundingClientRect(), rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), this.cam);
    const h = rc.intersectObjects([...this.mallas.values()].filter(m => m.visible), false)[0]; this.alElegir(h ? h.object.userData.p.id : null);
  }
  elegir(id) {
    this.sel = id; this.marca?.removeFromParent(); this.marca?.geometry.dispose(); this.marca = null; const m = this.mallas?.get(id);
    if (m) { const g = new THREE.EdgesGeometry(m.geometry); const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1976d2, depthTest: false })); l.renderOrder = 9; l.scale.setScalar(1.002); this.marca = l; m.add(l); } this.pintar();
  }
  foto() { this.r.render(this.esc, this.cam); return this.r.domElement.toDataURL('image/png'); }
}
