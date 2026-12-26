// Visor 3D (three.js). Ejes: X, Y = plano de la ventana visto desde el EXTERIOR (izquierda/derecha según ese punto de vista),
// Z = profundidad u (interior → exterior): la cámara mira desde z > 0.
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, Mesh, Box3, Vector3, Vector2,
  DoubleSide, Raycaster, BoxGeometry, GridHelper, EdgesGeometry, LineSegments, LineBasicMaterial,
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { barrer, escuadra, fijacion, escuadraImpresion, fijacionImpresion } from './accesorios.js';
import { fijacionesPieza, piezaPrincipal } from './geometria.js';

const MAT = {
  ACERO: { color: 0x8d99a6, roughness: 0.4, metalness: 0.55 },
  EPS: { color: 0xe4e7ea, roughness: 0.95, metalness: 0 },
  EPS_G: { color: 0x6b7077, roughness: 0.95, metalness: 0 },
  ACC: { color: 0xc98a55, roughness: 0.55, metalness: 0 },
  MURO: { color: 0xb59f86, roughness: 1, metalness: 0, transparent: true, opacity: 0.18, depthWrite: false },
  PYL: { color: 0xf1ece0, roughness: 1, metalness: 0, transparent: true, opacity: 0.55, depthWrite: false },
};

// Lados del cerco. Esquina inferior izquierda exterior (lado obra) del premarco en (0, 0); W × Hh medidas exteriores.
// Cada lado: origen A (en v = 0, cara de la carpintería), dirección t, normal hacia la obra o, longitud interior L.
export function ladosCerco(W, Hh, H, lados = 4, remate = 'funda') {
  const mk = (id, nombre, A, t, o, L, ini = true, fin = true) => ({ id, nombre, L, ini, fin, map: (u, v, w) => [A[0] + w * t[0] + v * o[0], A[1] + w * t[1] + v * o[1], u] });
  const tres = Number(lados) === 3;
  const ls = tres ? [
    mk('jambaIzq', 'Jamba izquierda', [H, 0], [0, 1], [-1, 0], Hh - H, false, true),
    mk('dintel', 'Dintel', [H, Hh - H], [1, 0], [0, 1], W - 2 * H),
    mk('jambaDer', 'Jamba derecha', [W - H, Hh - H], [0, -1], [1, 0], Hh - H, true, false),
  ] : [
    mk('jambaIzq', 'Jamba izquierda', [H, H], [0, 1], [-1, 0], Hh - 2 * H),
    mk('dintel', 'Dintel', [H, Hh - H], [1, 0], [0, 1], W - 2 * H),
    mk('jambaDer', 'Jamba derecha', [W - H, Hh - H], [0, -1], [1, 0], Hh - 2 * H),
    mk('alfeizar', 'Alféizar', [W - H, H], [-1, 0], [0, -1], W - 2 * H),
  ];
  // Funda de cada lado (por defecto, igual que el acero). Con remate «cajon» el dintel no lleva funda y las jambas
  // suben con corte recto hasta la cara superior del premarco (y = Hh).
  for (const l of ls) l.funda = { L: l.L, ini: l.ini, fin: l.fin, map: l.map };
  if (remate === 'cajon') {
    const jI = ls[0], jD = ls[2], d = ls[1];
    d.funda = null;
    jI.funda = { L: jI.L + H, ini: jI.ini, fin: false, map: jI.map };
    const yIni = tres ? 0 : H;
    jD.funda = { L: Hh - yIni, ini: false, fin: jD.fin, map: (u, v, w) => [W - H + v, Hh - w, u] };
  }
  return ls;
}

export class Visor3D {
  constructor(contenedor, tooltip) {
    this.el = contenedor; this.tip = tooltip;
    this.renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0xf7f8fa);
    contenedor.appendChild(this.renderer.domElement);
    this.scene = new Scene();
    this.camera = new PerspectiveCamera(32, 1, 1, 100000);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.12;
    this.scene.add(new HemisphereLight(0xffffff, 0x8a8f96, 1.6));
    const sol = new DirectionalLight(0xffffff, 1.5); sol.position.set(-1500, 2500, -1800); this.scene.add(sol);
    const rel = new DirectionalLight(0xffffff, 0.6); rel.position.set(1500, 800, 2000); this.scene.add(rel);
    this.grupo = new Group(); this.scene.add(this.grupo);
    this.mats = Object.fromEntries(Object.entries(MAT).map(([k, v]) => [k, new MeshStandardMaterial({ ...v, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })]));
    this.matArista = new LineBasicMaterial({ color: 0x3e3e3e, transparent: true, opacity: 0.35 });
    this.ray = new Raycaster(); this.ptr = new Vector2();
    this.renderer.domElement.addEventListener('pointermove', e => this.hover(e));
    this.renderer.domElement.addEventListener('pointerleave', () => { if (this.tip) this.tip.style.display = 'none'; });
    new ResizeObserver(() => this.redimensionar()).observe(contenedor);
    this.redimensionar();
    const bucle = () => { this.controls.update(); this.renderer.render(this.scene, this.camera); requestAnimationFrame(bucle); };
    bucle();
  }
  redimensionar() {
    const w = this.el.clientWidth, h = this.el.clientHeight || 400;
    this.renderer.setSize(w, h); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  limpiar() { this.grupo.traverse(o => { if (o.geometry) o.geometry.dispose(); }); this.grupo.clear(); }
  malla(geo, mat, info, aristas = false) {
    const m = new Mesh(geo, this.mats[mat]); m.userData.info = info; this.grupo.add(m);
    if (aristas) { const l = new LineSegments(new EdgesGeometry(geo, 30), this.matArista); l.raycast = () => {}; this.grupo.add(l); }
    return m;
  }

  // sec: seccion(); cfg: línea; opciones: { vista: 'esquina' | 'hueco' | 'escuadra' | 'fijacion', ac, muro, verMuro, transparente, grafitado, reencuadrar }
  construir(sec, cfg, { vista = 'esquina', ac, muro, verMuro = true, transparente = false, grafitado = true, accesorios = true, reencuadrar = false }) {
    this.limpiar();
    const po = sec.perfil, H = sec.H, matEPS = grafitado ? 'EPS_G' : 'EPS';
    this.mats.EPS.transparent = this.mats.EPS_G.transparent = transparente;
    this.mats.EPS.opacity = this.mats.EPS_G.opacity = transparente ? 0.45 : 1;
    this.mats.EPS.depthWrite = this.mats.EPS_G.depthWrite = !transparente;
    const funda = sec.funda.map(p => p.map(r => r.slice(0, -1)));
    const perfil = [[po.exterior, ...po.huecos]];
    if (vista === 'escuadra' || vista === 'fijacion') {
      const geos = vista === 'escuadra' ? escuadraImpresion(sec, ac) : fijacionImpresion(sec, ac);
      for (const g of geos) this.malla(g, 'ACC', vista === 'escuadra' ? 'Escuadra · orientación de impresión' : 'Fijación lateral · orientación de impresión', true);
      const b = new Box3().setFromObject(this.grupo), c = b.getCenter(new Vector3()), sz = b.getSize(new Vector3());
      const rej = new GridHelper(Math.ceil(Math.max(sz.x, sz.y) * 1.6 / 10) * 10, Math.ceil(Math.max(sz.x, sz.y) * 1.6 / 10), 0x999999, 0xdddddd);
      rej.rotation.x = Math.PI / 2; rej.position.set(c.x, c.y, -0.05); this.grupo.add(rej);
      this.camera.up.set(0, 0, 1);
      this.vista = vista; if (reencuadrar || this.vistaPrev !== vista) this.encuadrar(new Vector3(0.9, -1.2, 0.9));
      this.vistaPrev = vista; return;
    }
    this.camera.up.set(0, 1, 0);
    const W = cfg.ancho, Hh = cfg.alto, lados = ladosCerco(W, Hh, H, cfg.lados, cfg.remate);
    // En la vista de esquina se recorta el cerco a la esquina superior izquierda (brazos de ~4 veces la sección)
    const brazo = Math.max(220, sec.S * 4);
    // En la vista de esquina, cada tramo (acero o funda) se recorta a la esquina superior izquierda
    const recorte = (l, t) => {
      if (vista !== 'esquina') return t;
      if (l.id === 'jambaIzq') { const w0 = Math.max(0, l.L - brazo); return { L: t.L - w0, ini: false, fin: t.fin, map: (u, v, w) => t.map(u, v, w + w0), w0 }; }
      if (l.id === 'dintel') return { ...t, L: Math.min(t.L, brazo), fin: false };
      return null;
    };
    for (const l of lados) {
      const ac1 = recorte(l, l), f = l.funda && recorte(l, l.funda);
      if (ac1) this.malla(barrer(perfil, ac1.L, { ingleteIni: ac1.ini, ingleteFin: ac1.fin }, ac1.map), 'ACERO', `Premarco · ${l.nombre}`);
      if (f) this.malla(barrer(funda, f.L, { ingleteIni: f.ini, ingleteFin: f.fin }, f.map), matEPS,
        `Funda de EPS · ${l.nombre} · ${Math.round(l.funda.L + (l.funda.ini ? sec.S : 0) + (l.funda.fin ? sec.S : 0))} mm (arista de obra)`, !transparente);
    }
    if (accesorios && sec.ranura) {
      // escuadras en las esquinas entre fundas consecutivas con inglete
      for (let i = 0; i < lados.length; i++) {
        const a = lados[i].funda, b = lados[(i + 1) % lados.length].funda;
        if (!a || !b || !a.fin || !b.ini) continue;
        if (vista === 'esquina' && !(lados[i].id === 'jambaIzq' && lados[(i + 1) % lados.length].id === 'dintel')) continue;
        for (const g of escuadra(sec, ac, { a: b.map, b: (u, v, w) => a.map(u, v, a.L - w) })) this.malla(g, 'ACC', 'Escuadra impresa en 3D', true);
      }
      // fijaciones laterales repartidas por cada funda (posición medida en la arista de obra del premarco)
      for (const l of lados) {
        const t = l.funda; if (!t) continue;
        if (vista === 'esquina' && l.id !== 'jambaIzq' && l.id !== 'dintel') continue;
        const lado = t.L + (t.ini ? H : 0) + (t.fin ? H : 0), n = fijacionesPieza(lado, ac), w00 = t.ini ? -H : 0;
        const pos = n === 1 ? [lado / 2] : Array.from({ length: n }, (_, k) => ac.aExtremo + k * (lado - 2 * ac.aExtremo) / (n - 1));
        for (const p of pos) {
          const w0 = w00 + p - ac.ancho / 2;
          if (vista === 'esquina') { const vis = l.id === 'dintel' ? w0 < Math.min(t.L, brazo) - ac.ancho : w0 > t.L - brazo; if (!vis) continue; }
          for (const g of fijacion(sec, ac, (u, v, w) => t.map(u, v, w + w0))) this.malla(g, 'ACC', 'Fijación lateral impresa en 3D', true);
        }
      }
    }
    if (verMuro && muro) {
      // Muro alrededor del hueco de obra (premarco + funda), con la cara interior en z = −retranqueo
      const e = sec.e, off = muro.retranqueo || 0, Wt = muro.espesor, m = 250;
      const x0 = -e, x1 = W + e, y0 = Number(cfg.lados) === 3 ? 0 : -e, y1 = Hh + e;
      const tp = (Number(muro.pylCapas) || 0) * (Number(muro.pylEspesor) || 0), cam = tp > 0 ? Math.max(0, Number(muro.pylSeparacion) || 0) : 0;
      // borde de la placa: d > 0 entra en el hueco por delante de la funda (baja hacia la carpintería), d < 0 se queda corta
      const dB = tp > 0 ? (off >= 0 ? sec.S : 0) - (Number(muro.pylBorde) || 0) : 0;   // con encaje, referido al hueco
      const caja = (a, b, c, d, info, lado) => {
        const g = new BoxGeometry(c - a, d - b, Wt); g.translate((a + c) / 2, (b + d) / 2, Wt / 2 - off); this.malla(g, 'MURO', info);
        if (lado === 'arriba') b -= dB; else if (lado === 'izq') c += dB; else if (lado === 'der') a -= dB; else if (lado === 'abajo') d += dB;
        // placa de yeso delante de la cara interior del muro, separada «cam» (cámara del trasdosado)
        if (tp > 0) { const p = new BoxGeometry(c - a, d - b, tp); p.translate((a + c) / 2, (b + d) / 2, -off - cam - tp / 2); this.malla(p, 'PYL', `Placa de yeso ${muro.pylCapas} × ${muro.pylEspesor} mm`); }
      };
      const vb = vista === 'esquina' ? [x0 - m, Math.max(y0, y1 - brazo - 60), Math.min(x1, x0 + brazo + 60), y1 + m] : [x0 - m, y0 - m, x1 + m, y1 + m];
      // Encaje: el muro baja hasta la cara de la carpintería (borde interior del premarco); en esa franja deja libre
      // el premarco con la funda (z de uInt a P) y queda muro por el interior (z < uInt) y por el exterior (z > P).
      const zw = -off, ze = Wt - off, zi = Number(sec.uInt) || 0, zp = sec.P;
      const labio = (a, b, c, d) => {
        if (!(c - a > 1e-6 && d - b > 1e-6)) return;
        for (const [z0, z1] of [[zw, Math.min(zi, ze)], [Math.max(zp, zw), ze]]) if (z1 - z0 > 1e-6) {
          const g = new BoxGeometry(c - a, d - b, z1 - z0); g.translate((a + c) / 2, (b + d) / 2, (z0 + z1) / 2); this.malla(g, 'MURO', 'Muro · encaje del premarco');
        }
      };
      const Hp = sec.H, tres = Number(cfg.lados) === 3, yb = tres ? vb[1] : Hp;
      labio(Math.max(x0, vb[0]), Hh - Hp, Math.min(x1, vb[2]), y1);                 // dintel
      labio(x0, yb, Hp, Hh - Hp);                                                     // jamba izquierda
      if (vista !== 'esquina') { labio(W - Hp, yb, x1, Hh - Hp); if (!tres) labio(x0, y0, x1, Hp); }
      caja(vb[0], y1, vb[2], vb[3], `Muro de referencia · ${Wt} mm (solo visual)`, 'arriba');
      caja(vb[0], vb[1], x0, y1, `Muro de referencia · ${Wt} mm (solo visual)`, 'izq');
      if (vista !== 'esquina') { caja(x1, vb[1], vb[2], y1, 'Muro de referencia', 'der'); if (Number(cfg.lados) !== 3) caja(x0, vb[1], x1, y0, 'Muro de referencia', 'abajo'); }
    }
    if (reencuadrar || this.vistaPrev !== vista) this.encuadrar(vista === 'esquina' ? new Vector3(0.55, -0.35, 1) : new Vector3(0.35, -0.25, 1));
    this.vistaPrev = vista;
  }
  encuadrar(dir) {
    this.dir = dir || this.dir || new Vector3(0.55, -0.35, 1);
    const b = new Box3(); this.grupo.children.forEach(o => { if (!o.isGridHelper && o.material !== this.mats.MURO) b.expandByObject(o); });
    if (b.isEmpty()) return;
    const c = b.getCenter(new Vector3()), r = b.getSize(new Vector3()).length() / 2;
    const d = r / Math.sin(this.camera.fov * Math.PI / 360) * 1.05;
    this.camera.position.copy(c).add(this.dir.clone().normalize().multiplyScalar(d));
    this.camera.near = Math.max(0.1, d / 100); this.camera.far = d * 50; this.camera.updateProjectionMatrix();
    this.controls.target.copy(c); this.controls.update();
  }
  hover(e) {
    if (!this.tip) return;
    const r = this.renderer.domElement.getBoundingClientRect();
    this.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ptr, this.camera);
    const hit = this.ray.intersectObjects(this.grupo.children.filter(o => o.isMesh), false)[0];
    if (!hit || !hit.object.userData.info) { this.tip.style.display = 'none'; return; }
    this.tip.textContent = hit.object.userData.info; this.tip.style.display = 'block';
    this.tip.style.left = e.clientX + 14 + 'px'; this.tip.style.top = e.clientY + 12 + 'px';
  }
}
