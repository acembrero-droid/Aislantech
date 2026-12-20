// Visor 3D (three.js). Ejes: X = sección (0 interior -> P exterior), Y = altura, Z = longitud.
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, MeshBasicMaterial,
  LineBasicMaterial, DoubleSide, Raycaster, Vector2, Vector3, Shape, Path, ExtrudeGeometry, ShapeGeometry, Mesh, LineSegments, EdgesGeometry,
  BoxGeometry, BufferGeometry, Line, LineLoop, Box3, MathUtils, Plane, Color,
} from 'three';
const THREE = { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, MeshBasicMaterial,
  LineBasicMaterial, DoubleSide, Raycaster, Vector2, Vector3, Shape, Path, ExtrudeGeometry, ShapeGeometry, Mesh, LineSegments, EdgesGeometry,
  BoxGeometry, BufferGeometry, Line, LineLoop, Box3, MathUtils, Plane, Color };
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { teselar, ANG } from './geometria.js';

const MAT = {
  EPS: { color: 0xe4e7ea, roughness: 0.92, metalness: 0 },
  OSB: { color: 0xc9a227, roughness: 0.8, metalness: 0 },
  ACERO: { color: 0xa9b3bd, roughness: 0.35, metalness: 0.6 },
  PYL: { color: 0xffffff, roughness: 0.95, metalness: 0, transparent: true, opacity: 0.55 },
  MURO: { color: 0xb59f86, roughness: 1, metalness: 0, transparent: true, opacity: 0.3, depthWrite: false },
  FORJADO: { color: 0x9aa0a6, roughness: 1, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false },
};
export const NOMBRE_MATERIAL = { EPS: 'EPS', OSB: 'Tablero OSB', ACERO: 'Acero galvanizado 0,5 mm', PYL: 'Placa de yeso laminado (obra)', MURO: 'Muro (referencia, solo 3D)', FORJADO: 'Forjado (referencia, solo 3D)' };

export class Visor3D {
  constructor(contenedor, tooltip) {
    this.el = contenedor; this.tip = tooltip;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0xf7f8fa);
    this.renderer.localClippingEnabled = true;
    this.plano = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);   // conserva z >= zCorte
    contenedor.appendChild(this.renderer.domElement);
    this.etq = new CSS2DRenderer();
    this.etq.domElement.className = 'etiquetas3d';
    contenedor.appendChild(this.etq.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 1, 100000);
    this.controls = new OrbitControls(this.camera, this.etq.domElement);
    this.controls.enableDamping = true; this.controls.dampingFactor = 0.12;
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8f96, 1.6));
    const sol = new THREE.DirectionalLight(0xffffff, 1.6); sol.position.set(-1500, 2500, 1800); this.scene.add(sol);
    const rel = new THREE.DirectionalLight(0xffffff, 0.5); rel.position.set(1500, 800, -2000); this.scene.add(rel);
    this.grupo = new THREE.Group(); this.scene.add(this.grupo);
    this.mats = Object.fromEntries(Object.entries(MAT).map(([k, v]) => [k, new THREE.MeshStandardMaterial({ ...v, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })]));
    this.matArista = new THREE.LineBasicMaterial({ color: 0x3e3e3e, transparent: true, opacity: 0.55 });
    this.matCorteBorde = new THREE.LineBasicMaterial({ color: 0x111111 });
    this.matsCorte = Object.fromEntries(Object.entries(MAT).map(([k, v]) => [k, new THREE.MeshBasicMaterial({ color: new THREE.Color(v.color).multiplyScalar(k === 'EPS' ? 0.86 : 0.9), side: THREE.DoubleSide, transparent: !!v.transparent, opacity: v.opacity ?? 1 })]));
    this.matCota = new THREE.LineBasicMaterial({ color: 0x1976d2 });

    this.ray = new THREE.Raycaster(); this.ptr = new THREE.Vector2();
    this.etq.domElement.addEventListener('pointermove', e => this.hover(e));
    this.etq.domElement.addEventListener('pointerleave', () => { if (this.tip) this.tip.style.display = 'none'; });
    new ResizeObserver(() => this.redimensionar()).observe(contenedor);
    this.redimensionar();
    const bucle = () => { this.controls.update(); this.renderer.render(this.scene, this.camera); this.etq.render(this.scene, this.camera); this._raf = requestAnimationFrame(bucle); };
    bucle();
  }

  redimensionar() {
    const w = this.el.clientWidth, h = this.el.clientHeight || 400;
    this.renderer.setSize(w, h); this.etq.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  limpiar() {
    this.grupo.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.element) o.element.remove(); });
    this.grupo.clear();
  }

  extruir(contorno, z0, z1, mat, info) {
    const pts = teselar(contorno, 0.6);
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, curveSegments: 1 });
    geo.translate(0, 0, z0);
    const m = new THREE.Mesh(geo, this.mats[mat]); m.userData = { info, mat, cajon: true };
    this.grupo.add(m);
    if (!['MURO', 'FORJADO', 'PYL'].includes(mat)) this.grupo.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), this.matArista));
    return m;
  }

  // Cara de corte: la sección real dibujada en el plano z (tapa el interior hueco del sólido recortado).
  caraCorte(contorno, z, mat, info, islas = []) {
    const pts = teselar(contorno, 0.4).map(([x, y]) => new THREE.Vector2(x, y));
    const shape = new THREE.Shape(pts);
    const geo = new THREE.ShapeGeometry(shape); geo.translate(0, 0, z);
    const m = new THREE.Mesh(geo, this.matsCorte[mat]); m.userData = { info: 'Sección · ' + info, mat }; this.grupo.add(m);
    const borde = new THREE.BufferGeometry().setFromPoints(pts.map(p => new THREE.Vector3(p.x, p.y, z - 0.2)));
    this.grupo.add(new THREE.LineLoop(borde, this.matCorteBorde));
    for (const isla of islas) {
      const b = new THREE.BufferGeometry().setFromPoints(teselar(isla, 0.4).map(([x, y]) => new THREE.Vector3(x, y, z - 0.2)));
      this.grupo.add(new THREE.LineLoop(b, this.matCorteBorde));
    }
  }

  caja(x0, y0, z0, x1, y1, z1, mat, info) {
    const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); geo.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const m = new THREE.Mesh(geo, this.mats[mat]); m.userData = { info, mat, cajon: mat === 'PYL' }; this.grupo.add(m); return m;
  }

  etiqueta(texto, x, y, z, clase = '') {
    const d = document.createElement('div'); d.className = 'etq3d ' + clase; d.textContent = texto;
    const o = new CSS2DObject(d); o.position.set(x, y, z); this.grupo.add(o); return o;
  }

  cota(p0, p1, texto, desplLabel = [0, 0, 0]) {
    const g = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...p0), new THREE.Vector3(...p1)]);
    this.grupo.add(new THREE.Line(g, this.matCota));
    // marcas en los extremos (perpendiculares en Y)
    for (const p of [p0, p1]) {
      const t = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(p[0] - 12, p[1], p[2]), new THREE.Vector3(p[0] + 12, p[1], p[2])]);
      this.grupo.add(new THREE.Line(t, this.matCota));
    }
    const c = p0.map((v, i) => (v + p1[i]) / 2 + desplLabel[i]);
    this.etiqueta(texto, ...c, 'cota');
  }

  construir(sec, cfg, opciones) {
    this.limpiar();
    const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer, t = cfg.testero;
    const z0 = -lt / 2, z1 = lt / 2;
    // Corte: posición relativa a lo largo del cajón (0..1), limitada al cuerpo entre testeros.
    const corte = !!opciones.corte;
    const zc = corte ? Math.min(z1 - t - 1, Math.max(z0 + t + 1, z0 + lt * opciones.posCorte)) : z0 - 1;
    this.plano.constant = -zc; this.zc = corte ? zc : -Infinity;
    const planos = corte ? [this.plano] : [];
    for (const m of [...Object.values(this.mats), this.matArista]) { m.clippingPlanes = planos; m.needsUpdate = true; }

    for (const p of sec.piezas) {
      const entre = ['paredInt', 'tapa', 'perfilTInt'].includes(p.id);
      this.extruir(p.contorno, entre ? z0 + t : z0, entre ? z1 - t : z1, p.material, `${p.nombre} · ${NOMBRE_MATERIAL[p.material]}`);
      if (corte) this.caraCorte(p.contorno, zc, p.material, p.nombre, p.islas);
    }
    // Ángulo de refuerzo: también baja por las dos aristas verticales exteriores (cara exterior ∩ testero)
    const { lado, e } = ANG, P = sec.P, nA = `Ángulo de refuerzo ${lado} × ${lado} · Acero galvanizado ${e} mm (arista vertical)`;
    this.caja(P, 0, z0, P + e, sec.H, z0 + lado, 'ACERO', nA);          // ala sobre la cara exterior
    this.caja(P - lado, 0, z0 - e, P + e, sec.H, z0, 'ACERO', nA);      // ala sobre el testero
    this.caja(P, 0, z1 - lado, P + e, sec.H, z1, 'ACERO', nA);
    this.caja(P - lado, 0, z1, P + e, sec.H, z1 + e, 'ACERO', nA);
    this.extruir(sec.testero, z0, z0 + t, 'OSB', `Testero izquierdo · OSB ${t} mm`);
    this.extruir(sec.testero, z1 - t, z1, 'OSB', `Testero derecho · OSB ${t} mm`);
    if (opciones.pyl) this.caja(-12.5, 0, z0, 0, sec.H, z1, 'PYL', 'Placa de yeso laminado 12,5 mm (obra, cara interior)');
    // Obra de referencia (solo 3D; no entra en el cálculo térmico ni en el presupuesto).
    // Muro alineado con la cara interior acabada (placa de yeso); forjado sobre el cajón con una holgura.
    const o = opciones.obra || {}, muro = !!opciones.muro;
    const eM = o.muro > 0 ? o.muro : 300, g = o.holgura >= 0 ? o.holgura : 20, cF = o.canto > 0 ? o.canto : 250;
    const yF = sec.H + g;
    if (muro) {
      const hm = 320, ext = 220, x0 = -12.5, x1 = x0 + eM, nM = `Muro ${eM} mm`;
      this.caja(x0, -hm, z0 - ext, x1, 0, z0 + cfg.apoyoIzq, 'MURO', `Jamba izquierda · ${nM}`);
      this.caja(x0, -hm, z1 - cfg.apoyoDer, x1, 0, z1 + ext, 'MURO', `Jamba derecha · ${nM}`);
      this.caja(x0, 0, z0 - ext, x1, yF, z0, 'MURO', `${nM} · lateral izquierdo`);
      this.caja(x0, 0, z1, x1, yF, z1 + ext, 'MURO', `${nM} · lateral derecho`);
      this.caja(x0 - 350, yF, z0 - ext, x1, yF + cF, z1 + ext, 'FORJADO', `Forjado · canto ${cF} mm, a ${g} mm sobre el cajón`);
    }
    // Cotas sobre la arista superior interior (por encima del forjado si se dibuja)
    const xc = -30, yC = (muro ? yF + cF : sec.H) + 45;
    this.cota([xc, yC, z0 + cfg.apoyoIzq], [xc, yC, z1 - cfg.apoyoDer], `Hueco ${cfg.ancho}`);
    this.cota([xc, yC + 70, z0], [xc, yC + 70, z1], `Longitud ${lt}`);
    if (cfg.apoyoIzq > 0) this.cota([xc, yC, z0], [xc, yC, z0 + cfg.apoyoIzq], `Apoyo izq. ${cfg.apoyoIzq}`, [0, 28, 0]);
    if (cfg.apoyoDer > 0) this.cota([xc, yC, z1 - cfg.apoyoDer], [xc, yC, z1], `Apoyo der. ${cfg.apoyoDer}`, [0, 28, 0]);
    const zl = corte ? (zc + z1) / 2 : 0;
    this.etiqueta('INTERIOR', -40, sec.H / 2, zl, 'lado int');
    this.etiqueta('EXTERIOR', sec.P + 40, sec.H / 2, zl, 'lado ext');
    if (corte) this.etiqueta(`Sección · Ø cámara ${sec.rollo.D} mm`, sec.rollo.cx, sec.rollo.cy, zc - 1, 'diam');
    this.lt = lt; this.sec = sec;
    if (!this._encuadrado || opciones.reencuadrar) { this.encuadrar(); this._encuadrado = true; }
  }

  encuadrar() {
    const caja = new THREE.Box3();
    this.grupo.children.forEach(o => { if (o.isMesh && o.userData.cajon) caja.expandByObject(o); });
    const c = caja.getCenter(new THREE.Vector3()), r = caja.getSize(new THREE.Vector3()).length() / 2;
    const dist = r / Math.sin(THREE.MathUtils.degToRad(this.camera.fov / 2)) * 0.78;
    const dir = new THREE.Vector3(-0.9, 0.62, -1.05).normalize();      // vista desde el interior, extremo izquierdo
    this.camera.position.copy(c).addScaledVector(dir, dist);
    this.camera.near = dist / 100; this.camera.far = dist * 20; this.camera.updateProjectionMatrix();
    this.controls.target.copy(c); this.controls.update();
  }

  // Vista frontal-oblicua sobre la cara de corte
  encuadrarCorte() {
    if (!this.sec || !Number.isFinite(this.zc)) return this.encuadrar();
    const c = new THREE.Vector3(this.sec.P / 2, this.sec.H / 2, this.zc);
    const dist = Math.max(this.sec.P, this.sec.H) * 5.2;
    this.camera.position.copy(c).addScaledVector(new THREE.Vector3(-0.42, 0.32, -1).normalize(), dist);
    this.camera.near = dist / 100; this.camera.far = dist * 40; this.camera.updateProjectionMatrix();
    this.controls.target.copy(c); this.controls.update();
  }

  hover(e) {
    if (!this.tip) return;
    const r = this.etq.domElement.getBoundingClientRect();
    this.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ptr, this.camera);
    const hit = this.ray.intersectObjects(this.grupo.children.filter(o => o.isMesh), false)
      .find(h => h.point.z >= this.zc - 0.5);                       // ignora lo recortado
    if (hit && hit.object.userData.info) {
      this.tip.textContent = hit.object.userData.info; this.tip.style.display = 'block';
      this.tip.style.left = e.clientX + 14 + 'px'; this.tip.style.top = e.clientY + 12 + 'px';
    } else this.tip.style.display = 'none';
  }

  captura() { this.renderer.render(this.scene, this.camera); return this.renderer.domElement.toDataURL('image/png'); }
}
