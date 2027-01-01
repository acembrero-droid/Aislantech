// Visor 3D (three.js). Ejes: X = sección (0 interior -> P exterior), Y = altura, Z = longitud.
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, MeshBasicMaterial,
  LineBasicMaterial, DoubleSide, Raycaster, Vector2, Vector3, Shape, Path, ExtrudeGeometry, ShapeGeometry, Mesh, LineSegments, EdgesGeometry,
  BoxGeometry, BufferGeometry, Line, LineLoop, Box3, MathUtils, Plane, Color, CylinderGeometry, ConeGeometry, BufferAttribute,
} from 'three';
const THREE = { WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, DirectionalLight, Group, MeshStandardMaterial, MeshBasicMaterial,
  LineBasicMaterial, DoubleSide, Raycaster, Vector2, Vector3, Shape, Path, ExtrudeGeometry, ShapeGeometry, Mesh, LineSegments, EdgesGeometry,
  BoxGeometry, BufferGeometry, Line, LineLoop, Box3, MathUtils, Plane, Color, CylinderGeometry, ConeGeometry, BufferAttribute };
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';
import { teselar, ANG, ENTRE_TESTEROS } from './geometria.js';
import { enrollado } from './ventana.js';
import { APOYO, apoyo, rolloMaximo, ejePersiana, salidaDe } from './apoyos.js';
import { color } from './graficos.js';
import { piezasCartela } from './cartela3d.js';

const MAT = {
  EPS: { color: 0xe4e7ea, roughness: 0.92, metalness: 0 },
  OSB: { color: 0xc9a227, roughness: 0.8, metalness: 0 },
  ACERO: { color: 0xa9b3bd, roughness: 0.35, metalness: 0.6 },
  ACUSTICA: { color: 0x5d4037, roughness: 0.7, metalness: 0 },
  NEOPOR: { color: 0xa7adb4, roughness: 0.95, metalness: 0 },
  PYL: { color: 0xffffff, roughness: 0.95, metalness: 0, transparent: true, opacity: 0.55 },
  MURO: { color: 0xb59f86, roughness: 1, metalness: 0, transparent: true, opacity: 0.3, depthWrite: false },
  FORJADO: { color: 0x9aa0a6, roughness: 1, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false },
  MARCO: { color: 0x5b6168, roughness: 0.5, metalness: 0.2 },
  VIDRIO: { color: 0x9fd3ef, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.28, depthWrite: false },
  LAMA: { color: 0xd5d9dd, roughness: 0.5, metalness: 0.25 },
  LAMA_KO: { color: 0xe57373, roughness: 0.5, metalness: 0.1 },
  CARTELA: { color: 0xd9622b, roughness: 0.55, metalness: 0.1 },
  ESPUMA: { color: 0xe6c35c, roughness: 1, metalness: 0 },
  REVOCO: { color: 0xd3c8b4, roughness: 1, metalness: 0 },
  PLASTICO: { color: 0x2f6db3, roughness: 0.6, metalness: 0 },
  CINTA: { color: 0x1976d2, roughness: 0.4, metalness: 0.4 },
  TACO: { color: 0x7d858d, roughness: 0.95, metalness: 0, transparent: true, opacity: 0.22, depthWrite: false },
  GUIA: { color: 0x8a9097, roughness: 0.4, metalness: 0.5 },
  MADERA: { color: 0xc98f4e, roughness: 0.8, metalness: 0 },
  TAPA: { color: 0x4db6ac, roughness: 0.8, metalness: 0, transparent: true, opacity: 0.45, depthWrite: false },
};
export const NOMBRE_MATERIAL = { EPS: 'EPS', OSB: 'Tablero OSB', ACERO: 'Acero galvanizado 0,5 mm', ACUSTICA: 'Lámina acústica de alta densidad', NEOPOR: 'EPS grafitado (recrecido)', PYL: 'Placa de yeso laminado (obra, solo cálculo)', PLASTICO: 'Plástico rígido', MURO: 'Muro (referencia, solo 3D)', FORJADO: 'Forjado (referencia, solo 3D)', MARCO: 'Carpintería', VIDRIO: 'Vidrio', LAMA: 'Persiana', LAMA_KO: 'Persiana', GUIA: 'Guía', MADERA: 'Tablero OSB', TAPA: 'Tapa de registro' };

// Parte del polígono con x ≥ x0
// Escuadra de OSB a cada lado de la cartela: tramo vertical en la pared interior, rincón que sigue el rollo y brazo hasta la cara exterior
const ESC = { e: 15, canto: 40 };
// Con recrecido superior sube hasta la coronación de este.
export function escuadra(sec, tapa) {
  const { cx, cy, r } = sec.rollo, { P, L, H } = sec, Ht = H + ((sec.rec && sec.rec.sup) || 0), yb = Math.min(H - ESC.canto, cy + r - 2), a1 = Math.asin(Math.max(0, Math.min(1, (yb - cy) / r))), pts = [[tapa, 0], [L, 0]];
  for (let i = 0; i <= 40; i++) { const a = Math.PI + (a1 - Math.PI) * i / 40; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
  return { yb, pts: [...pts, [P - 1, yb], ...(Ht > H ? [[P - 1, Ht], [tapa, Ht]] : [[P - 1, H - 1], [P - 26, H - 1], [P - 26, H], [tapa, H]])] };
}
const bajoDe = (pts, y) => recortar(pts.map(([x, v]) => [-v, x]), -y).map(([a, b]) => [b, -a]);   // parte de la pieza por debajo de y
function recortar(pts, x0) {
  const o = [];
  pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], a = p[0] >= x0, b = q[0] >= x0; if (a) o.push(p); if (a !== b) o.push([x0, p[1] + (q[1] - p[1]) * (x0 - p[0]) / (q[0] - p[0])]); });
  return o;
}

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
    this.matsCorte = Object.fromEntries(Object.entries(MAT).map(([k, v]) => [k, new THREE.MeshBasicMaterial({ color: new THREE.Color(v.color).multiplyScalar(k === 'EPS' || k === 'NEOPOR' ? 0.86 : 0.9), side: THREE.DoubleSide, transparent: !!v.transparent, opacity: v.opacity ?? 1 })]));
    this.matCota = new THREE.LineBasicMaterial({ color: 0x1976d2 });

    this.ray = new THREE.Raycaster(); this.ptr = new THREE.Vector2();
    this.etq.domElement.addEventListener('pointermove', e => this.hover(e));
    this.etq.domElement.addEventListener('pointerleave', () => { if (this.tip) this.tip.style.display = 'none'; });
    new ResizeObserver(() => this.redimensionar()).observe(contenedor);
    this.redimensionar();
    this.visible = true; if (window.IntersectionObserver) new IntersectionObserver(v => { this.visible = v[v.length - 1].isIntersecting; }).observe(contenedor);   // fuera de la vista no se dibuja
    const bucle = t => { this._raf = requestAnimationFrame(bucle); if (!this.visible) return; this.animar(t); this.controls.update(); this.renderer.render(this.scene, this.camera); this.etq.render(this.scene, this.camera); };
    bucle(0);
  }

  redimensionar() {
    const w = this.el.clientWidth, h = this.el.clientHeight || 400;
    this.renderer.setSize(w, h); this.etq.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  limpiar() {
    this.sim = null;
    this.grupo.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.element) o.element.remove(); });
    this.grupo.clear();
  }

  extruir(contorno, z0, z1, mat, info, yaPuntos) {
    const pts = yaPuntos ? contorno : teselar(contorno, 0.6);
    const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, curveSegments: 1 });
    geo.translate(0, 0, z0);
    const m = new THREE.Mesh(geo, this.mats[mat]); m.userData = { info, mat, cajon: true };
    this.grupo.add(m);
    if (!['MURO', 'FORJADO', 'PYL', 'TACO'].includes(mat)) { const a = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), this.matArista); a.userData = { arista: m }; this.grupo.add(a); }
    return m;
  }

  // Cara de corte: la sección real dibujada en el plano z (tapa el interior hueco del sólido recortado).
  caraCorte(contorno, z, mat, info, islas = [], yaPuntos) {
    const pts = (yaPuntos ? contorno : teselar(contorno, 0.4)).map(([x, y]) => new THREE.Vector2(x, y));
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

    // Sitio de cada cartela: la pared interior, su T y el inserto se interrumpen; la tapa se recorta
    this.mats.PYL.opacity = opciones.fijaciones ? 0.2 : MAT.PYL.opacity;
    this.mats.NEOPOR.transparent = !!opciones.fijaciones; this.mats.NEOPOR.opacity = opciones.fijaciones ? 0.3 : 1; this.mats.NEOPOR.depthWrite = !opciones.fijaciones;   // deja ver las cartelas y cintas que tapa
    const fj = opciones.fijaciones, zf = z => z0 + t / 2 + z, huecos = fj ? fj.cartelas.map(z => [zf(z) - 70, zf(z) + 70]) : [];
    const osb = fj ? escuadra(sec, fj.tapa) : null;
    for (const p of sec.piezas) {
      const entre = ENTRE_TESTEROS.includes(p.id), a = entre ? z0 + t : z0, b = entre ? z1 - t : z1, info = `${p.nombre} · ${NOMBRE_MATERIAL[p.material]}`, pts = teselar(p.contorno, 0.6);
      const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const fuera = p.recrecido && p.recrecido !== 'sup';   // los tacos interior y exterior pasan por delante
      const toca = huecos.length && !fuera && x0 < sec.L - 1, arriba = huecos.length && !fuera && x1 > sec.L + 15 && y1 > osb.yb && p.material !== 'ACERO';
      const pinta = (c, za, zb, yaPuntos) => { this.extruir(c, za, zb, p.material, info, yaPuntos).userData.sim = true; };
      if (!toca && !arriba) pinta(p.contorno, a, b);
      else {
        // Entre escuadras queda lo que no ocupa la cartela; en el grueso de cada escuadra, solo lo que pasa bajo el brazo
        const medio = !toca ? pts : x1 > sec.L + 15 ? recortar(pts, sec.L) : null, bajo = arriba && !toca && y0 < osb.yb - 1 ? bajoDe(pts, osb.yb) : toca || arriba ? null : pts, E1 = ESC.e;
        const tramos = []; let i = a; for (const [h0, h1] of huecos) { tramos.push([p.contorno, i, h0, false], [bajo, h0, h0 + E1, true], [medio, h0 + E1, h1 - E1, true], [bajo, h1 - E1, h1, true]); i = h1; }
        tramos.push([p.contorno, i, b, false]);
        for (const [c, za, zb, ya] of tramos) {
          if (!c || zb <= za) continue;
          pinta(c, za, zb, ya);
          if (corte && zc >= za && zc < zb) this.caraCorte(c, zc, p.material, p.nombre, ya ? [] : p.islas, ya);
        }
        continue;
      }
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
    this.apoyos(sec, cfg, z0, z1, t, corte ? zc : null, !!opciones.tapa);
    // Placa(s) de yeso de obra (solo cálculo; no se suministra). La cara interior acabada queda en x = −tPyl.
    // Con recrecido interior, la placa va sobre él; con recrecido superior, sube hasta su coronación.
    const E = sec.envolvente || { x0: 0, x1: sec.P, y1: sec.H }, Ht = E.y1;
    const pl = opciones.placa, tPyl = pl ? pl.espesorTotal : 0;
    if (pl) for (let i = 0; i < pl.capas; i++)
      this.caja(E.x0 - (i + 1) * pl.espesor, 0, z0, E.x0 - i * pl.espesor, Ht, z1, 'PYL', `Placa de yeso ${i + 1}/${pl.capas}: ${pl.espesor} mm ${pl.tipo === 'acustica' ? 'acústica alta densidad' : 'estándar'} (obra, solo cálculo)`);
    this.tPyl = tPyl - E.x0;               // de la cara interior del cajón (x = 0) a la cara acabada
    // Obra de referencia (solo 3D; no entra en el cálculo térmico ni en el presupuesto).
    // Muro alineado con la cara interior acabada (placa de yeso); forjado sobre el cajón con una holgura.
    const o = opciones.obra || {}, muro = !!opciones.muro;
    const eM = o.muro > 0 ? o.muro : 300, g = o.holgura >= 0 ? o.holgura : 20, cF = o.canto > 0 ? o.canto : 250;
    const yF = Ht + g;
    if (muro) {
      const v = opciones.ventana, hm = v && v.on ? v.alto : 320, ext = 220, x0 = -this.tPyl || 0, x1 = x0 + eM, nM = `Muro ${eM} mm`;
      this.caja(x0, -hm, z0 - ext, x1, 0, z0 + cfg.apoyoIzq, 'MURO', `Jamba izquierda · ${nM}`);
      this.caja(x0, -hm, z1 - cfg.apoyoDer, x1, 0, z1 + ext, 'MURO', `Jamba derecha · ${nM}`);
      this.caja(x0, 0, z0 - ext, x1, yF, z0, 'MURO', `${nM} · lateral izquierdo`);
      this.caja(x0, 0, z1, x1, yF, z1 + ext, 'MURO', `${nM} · lateral derecho`);
      this.caja(x0 - 350, yF, z0 - ext, x1, yF + cF, z1 + ext, 'FORJADO', `Forjado · canto ${cF} mm, a ${g} mm sobre el cajón`);
      if (v && v.on) this.caja(x0, -hm - 150, z0 - ext, x1, -hm, z1 + ext, 'MURO', `Antepecho · ${nM}`);
    }
    if (fj) this.fijaciones(sec, fj, zf, yF, corte ? zc : null, eM - this.tPyl);
    this.infoVentana = opciones.ventana && opciones.ventana.on ? this.ventana(sec, cfg, opciones.ventana, z0, z1, t) : null;
    // Cotas sobre la arista superior interior (por encima del forjado si se dibuja)
    const xc = E.x0 - 30, yC = (muro ? yF + cF : Ht) + 45;
    this.cota([xc, yC, z0 + cfg.apoyoIzq], [xc, yC, z1 - cfg.apoyoDer], `Hueco ${cfg.ancho}`);
    this.cota([xc, yC + 70, z0], [xc, yC + 70, z1], `Longitud ${lt}`);
    if (cfg.apoyoIzq > 0) this.cota([xc, yC, z0], [xc, yC, z0 + cfg.apoyoIzq], `Apoyo izq. ${cfg.apoyoIzq}`, [0, 28, 0]);
    if (cfg.apoyoDer > 0) this.cota([xc, yC, z1 - cfg.apoyoDer], [xc, yC, z1], `Apoyo der. ${cfg.apoyoDer}`, [0, 28, 0]);
    const zl = corte ? (zc + z1) / 2 : 0;
    this.etiqueta('INTERIOR', E.x0 - 40, Ht / 2, zl, 'lado int');
    this.etiqueta('EXTERIOR', E.x1 + 40, Ht / 2, zl, 'lado ext');
    if (corte) this.etiqueta(`Sección · Ø cámara ${sec.rollo.D} mm`, sec.rollo.cx, sec.rollo.cy, zc - 1, 'diam');
    this.lt = lt; this.sec = sec;
    if (!this._encuadrado || opciones.reencuadrar) { this.encuadrar(); this._encuadrado = true; }
  }

  // Cartelas (acero, escuadras de OSB y taco en T de EPS) y cintas de las dos T al forjado (xF: canto del forjado hacia la calle). Medidas del cálculo.
  fijaciones(sec, fj, zf, yF, zc, xF) {
    const L = sec.L, H = sec.H + ((sec.rec && sec.rec.sup) || 0), x0 = fj.tapa, y1 = yF, c = (...a) => { const m = this.caja(...a); m.userData.fija = true; return m; };
    for (const zr of fj.cartelas) {
      const z = zf(zr), { piezas, y0 } = piezasCartela({ L, tapa: x0, y1, alto: H + 20, baja: Math.max(0, yF - H - 20) });
      for (const p of piezas) {
        p.geo.translate(0, 0, z); const m = new THREE.Mesh(p.geo, this.mats[p.mat]); m.userData = { info: p.info, mat: p.mat, fija: true }; this.grupo.add(m);
        if (zc !== null && p.grupo !== 'anclaje' && p.grupo !== 'm8' && p.grupo !== 'marco') { p.geo.computeBoundingBox(); const b = p.geo.boundingBox; if (zc > b.min.z && zc < b.max.z) this.caraCorte([[b.min.x, b.min.y], [b.max.x, b.min.y], [b.max.x, b.max.y], [b.min.x, b.max.y]], zc, p.mat, p.info, [], true); }
      }
      for (const p of [[x0, y0 + 80, z - 51, L - fj.espesor, y1 - 2 * fj.espesor, z + 51, 'TACO', 'Taco en T de EPS grafitado · relleno'], [0, 0, z - 70, x0, H, z + 70, 'TACO', `Taco en T de EPS grafitado · cabeza de ${x0} mm`]]) { c(...p); if (zc !== null && zc > p[2] && zc < p[5]) this.caraCorte([[p[0], p[1]], [p[3], p[1]], [p[3], p[4]], [p[0], p[4]]], zc, p[6], p[7], [], true); }
      const nO = 'Escuadra de OSB 15 mm, atornillada a la cartela · su brazo va calzado contra el forjado', pO = escuadra(sec, x0).pts;
      for (const za of [z - 70, z + 55]) { this.extruir(pO, za, za + ESC.e, 'OSB', nO, true).userData.fija = true; if (zc !== null && zc > za && zc < za + ESC.e) this.caraCorte(pO, zc, 'OSB', nO, [], true); }
    }
    const nT = 'Cinta metálica de la T al forjado · sujeta el peso', P = sec.P, v = xF - P >= 30;   // v: el forjado vuela lo bastante para doblar la cinta bajo él
    const tuerca = (x, y, z, canto) => { const g = new THREE.CylinderGeometry(6, 6, 4, 6); if (canto) g.rotateZ(Math.PI / 2); g.translate(x, y, z); const m = new THREE.Mesh(g, this.mats.ACERO); m.userData = { info: 'Fijación de la cinta al forjado', mat: 'ACERO', fija: true }; this.grupo.add(m); };
    for (const zr of fj.cintas) {
      const z = zf(zr), a = z - 12, b = z + 12;
      c(-1.5, -1.5, a, 24, 0, b, 'CINTA', nT); c(-1.5, 0, a, 0, yF, b, 'CINTA', nT); c(-55, yF - 1.5, a, 0, yF, b, 'CINTA', nT); tuerca(-32, yF - 3.5, z);
    }
    for (const zr of fj.cintasExt || []) {
      const z = zf(zr), a = z - 12, b = z + 12, w = Math.min(55, xF - P);
      c(P - 24, -1.5, a, P + 1.5, 0, b, 'CINTA', nT); c(P, 0, a, P + 1.5, yF, b, 'CINTA', nT);
      if (v) { c(P, yF - 1.5, a, P + w, yF, b, 'CINTA', nT); tuerca(P + w - 15, yF - 3.5, z); }
      else { c(Math.min(P, xF), yF - 1.5, a, Math.max(P, xF) + 1.5, yF, b, 'CINTA', nT); c(xF, yF, a, xF + 1.5, yF + 70, b, 'CINTA', nT); tuerca(xF + 3.5, yF + 45, z, true); }
    }
  }

  // Cajón deformado y animado. o: { campo, caso: 'viento' | 'peso', sin, testero } o null para volver al modelo normal
  simular(o) {
    if (this.sim) { for (const m of this.sim.propios) { this.grupo.remove(m); m.geometry.dispose(); } this.sim = null; }
    for (const m of this.grupo.children) { const d = m.userData.arista ? m.userData.arista.userData : m.userData; if (d.oculto) { m.visible = true; if (!m.userData.arista) d.quitar = true; } }
    for (const m of this.grupo.children) if (m.userData.quitar) { delete m.userData.quitar; delete m.userData.oculto; }
    if (!o) return null;
    for (const m of this.grupo.children) {
      const d = m.userData.arista ? m.userData.arista.userData : m.userData;
      const fuera = d.sim || ['PYL', 'MARCO', 'VIDRIO', 'LAMA', 'LAMA_KO', 'GUIA', 'TACO', 'TAPA'].includes(d.mat) || (d.mat === 'ACERO' && !d.fija) || (o.sin && d.fija && /cinta/i.test(d.info) === (o.caso === 'peso'));
      if (fuera) { m.visible = false; if (!m.userData.arista) d.oculto = true; }
    }
    const f = o.campo, n = f.X.length, u = f.u[o.sin ? o.caso + 'Sin' : o.caso], base = new Float32Array(3 * n * (f.nz + 1)), col = new Float32Array(base.length), idx = [], z0 = -this.lt / 2 + o.testero / 2;
    let max = 0; for (let i = 0; i < n * (f.nz + 1); i++) max = Math.max(max, Math.hypot(u[2 * i], u[2 * i + 1]));
    for (let t = 0; t <= f.nz; t++) for (let i = 0; i < n; i++) {
      const k = t * n + i, c = new THREE.Color().setRGB(...color(max ? Math.hypot(u[2 * k], u[2 * k + 1]) / max : 0), 'srgb');
      base.set([f.X[i], f.Y[i], z0 + f.luz * t / f.nz], 3 * k); col.set([c.r, c.g, c.b], 3 * k);
    }
    for (let t = 0; t < f.nz; t++) for (const [a, b] of f.seg) { const p = t * n + a, q = t * n + b; idx.push(p, q, q + n, p, q + n, p + n); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setIndex(idx);
    if (!this.matSim) this.matSim = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0, side: THREE.DoubleSide, flatShading: true });
    const malla = new THREE.Mesh(geo, this.matSim); malla.userData = { info: 'Cajón deformado', mat: 'EPS' }; malla.frustumCulled = false;
    // Flechas de la carga
    const flechas = [], cuerpo = new THREE.CylinderGeometry(3.5, 3.5, 60, 10), punta = new THREE.ConeGeometry(10, 24, 14); cuerpo.translate(0, 54, 0); punta.translate(0, 12, 0);
    const mf = this.matFlecha || (this.matFlecha = new THREE.MeshStandardMaterial({ color: 0x3e3e3e, roughness: 0.6 })), E = this.sec.envolvente, P = E ? E.x1 : this.sec.P, H = E ? E.y1 : this.sec.H, nf = Math.max(3, Math.round(f.luz / 450));
    for (let j = 0; j < nf; j++) for (const h of o.caso === 'viento' ? [0.25, 0.75] : [0]) for (const g of [cuerpo, punta]) {
      const m = new THREE.Mesh(g.clone(), mf); m.userData = { info: o.caso === 'viento' ? 'Viento' : 'Peso', mat: 'EPS' };
      const z = z0 + f.luz * (j + 0.5) / nf; if (o.caso === 'viento') { m.rotation.z = -Math.PI / 2; m.position.set(P + 45, H * h, z); } else m.position.set(P / 2, -115, z);
      m.userData.x = m.position.x; m.userData.y = m.position.y; flechas.push(m);
    }
    const propios = [malla, ...flechas]; for (const m of propios) this.grupo.add(m);
    const escala = [1, 2, 5, 10, 20, 50, 100, 200, 500].filter(e => e * max <= 60).pop() || 1;
    this.sim = { propios, flechas, malla, base, u, escala, caso: o.caso, quieto: window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, pintado: false };
    return { max, escala };
  }
  animar(t) {
    const s = this.sim; if (!s || (s.quieto && s.pintado)) return;
    const f = s.quieto ? 1 : 0.5 - 0.5 * Math.cos((t || 0) / 1000 * (s.caso === 'viento' ? 2.4 : 1.6)), p = s.malla.geometry.attributes.position, k = f * s.escala;
    for (let i = 0; i < p.count; i++) { p.array[3 * i] = s.base[3 * i] + k * s.u[2 * i]; p.array[3 * i + 1] = s.base[3 * i + 1] + k * s.u[2 * i + 1]; }
    p.needsUpdate = true; s.pintado = true;
    for (const m of s.flechas) { if (s.caso === 'viento') m.position.x = m.userData.x + 30 * (1 - f); else m.position.y = m.userData.y + 30 * (1 - f); }
  }

  // Apoyos laterales de madera (src/apoyos.js) y, si se pide, la tapa de registro atornillada a sus salientes.
  apoyos(sec, cfg, z0, z1, t, zc, tapa) {
    const e = APOYO.e, n = `Apoyo lateral · tablero OSB ${e} mm · saliente de ${APOYO.saliente} mm para atornillar la tapa de registro, con dos pasos para la persiana`;
    const zh0 = z0 + cfg.apoyoIzq, zh1 = z1 - cfg.apoyoDer;
    for (const [zj, s, fondo] of [[zh0, 1, cfg.apoyoIzq], [zh1, -1, cfg.apoyoDer]]) {
      const ap = apoyo(sec, fondo), geo = new THREE.ExtrudeGeometry(new THREE.Shape(ap.pts.map(([x, z]) => new THREE.Vector2(x, zj + s * z))), { depth: e, bevelEnabled: false });
      geo.rotateX(Math.PI / 2); geo.translate(0, e, 0);
      const m = new THREE.Mesh(geo, this.mats.MADERA); m.userData = { info: n, mat: 'MADERA', cajon: true }; this.grupo.add(m);
      const a = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), this.matArista); a.userData = { arista: m }; this.grupo.add(a);
      if (zc !== null) {
        const d = s * (zc - zj), [xa, xb] = d < 0 ? [sec.a, sec.b] : [ap.x0, ap.x1];
        if (d > -fondo && d < (ap.cabe ? APOYO.saliente : 0)) this.caraCorte([[xa, 0], [xb, 0], [xb, e], [xa, e]], zc, 'MADERA', n, [], true);
      }
    }
    if (!tapa || !apoyo(sec, 0).cabe) return;
    const [x0, x1] = salidaDe(cfg) === 'int' ? [sec.a + APOYO.rebaje, sec.b] : [sec.a, sec.b - APOYO.rebaje];
    this.caja(x0, -10, zh0 + 1, x1, 0, zh1 - 1, 'TAPA', 'Tapa de registro, atornillada a los apoyos de madera (referencia: no se suministra)');
  }

  // Ventana de referencia con persiana: carpintería bajo la pared interior del cajón (cara exterior en x = a),
  // guías bajo la abertura, por fuera o junto a la ventana según la salida elegida, paño de lamas bajado según «cierre» y rollo en la cámara.
  ventana(sec, cfg, v, z0, z1, t) {
    const hV = v.alto, zh0 = z0 + cfg.apoyoIzq, zh1 = z1 - cfg.apoyoDer, f = 60;
    const xm1 = sec.a, xm0 = sec.a - Math.min(70, sec.a + (this.tPyl || 0)), xv = (xm0 + xm1) / 2;
    const marco = [
      [xm0, -f, zh0, xm1, 0, zh1, 'Carpintería · travesaño superior'],
      [xm0, -hV, zh0, xm1, -hV + f, zh1, 'Carpintería · travesaño inferior'],
      [xm0, -hV + f, zh0, xm1, -f, zh0 + f, 'Carpintería · montante'],
      [xm0, -hV + f, zh1 - f, xm1, -f, zh1, 'Carpintería · montante'],
    ];
    const dos = zh1 - zh0 > 1300, zm = (zh0 + zh1) / 2;
    if (dos) marco.push([xm0, -hV + f, zm - 40, xm1, -f, zm + 40, 'Carpintería · montante central']);
    for (const [a0, b0, c0, a1, b1, c1, n] of marco) this.caja(a0, b0, c0, a1, b1, c1, 'MARCO', `${n} (referencia, solo 3D)`).userData.cajon = true;
    const vidrios = dos ? [[zh0 + f, zm - 40], [zm + 40, zh1 - f]] : [[zh0 + f, zh1 - f]];
    for (const [c0, c1] of vidrios) this.caja(xv - 12, -hV + f, c0, xv + 12, -f, c1, 'VIDRIO', 'Acristalamiento (referencia, solo 3D)');
    // Guías de la persiana
    const { D, lama } = enrollado(v), e = lama.espesor, xg = ejePersiana(sec, salidaDe(cfg)), dentro = salidaDe(cfg) === 'int';
    this.caja(xg - 11, -hV, zh0, xg + 11, 0, zh0 + 30, 'GUIA', 'Guía de persiana (referencia)');
    this.caja(xg - 11, -hV, zh1 - 30, xg + 11, 0, zh1, 'GUIA', 'Guía de persiana (referencia)');
    // Paño bajado (lama a lama)
    const Lb = hV * v.cierre, pz0 = zh0 + 12, pz1 = zh1 - 12;
    for (let y = 0; y > -Lb + 0.5; y -= lama.alto) {
      const y1 = Math.max(-Lb, y - lama.alto + 1.5);
      this.caja(xg - e / 2, y1, pz0, xg + e / 2, y, pz1, 'LAMA', `Persiana · lama ${lama.nombre} (referencia)`);
    }
    // Rollo en la cámara (no cabe -> rojo) y paño libre desde el rollo hasta la guía
    const { cx, cy, r } = sec.rollo, R = D / 2, rMax = rolloMaximo(sec) / 2, cabe = R <= rMax, lr = pz1 - pz0;
    const geo = new THREE.CylinderGeometry(Math.min(R, r + 15), Math.min(R, r + 15), lr, 48); geo.rotateX(Math.PI / 2); geo.translate(cx, cy, (pz0 + pz1) / 2);
    const eje = new THREE.CylinderGeometry(v.eje / 2 || 30, v.eje / 2 || 30, (z1 - z0) - 2 * t - 10, 32); eje.rotateX(Math.PI / 2); eje.translate(cx, cy, (z0 + z1) / 2);
    const me = new THREE.Mesh(eje, this.mats.GUIA); me.userData = { info: `Eje de la persiana Ø ${v.eje || 60} mm (referencia)`, mat: 'GUIA' }; this.grupo.add(me);
    const m = new THREE.Mesh(geo, this.mats[cabe ? 'LAMA' : 'LAMA_KO']);
    m.userData = { info: `Persiana enrollada · Ø estimado ${Math.round(D)} mm${cabe ? '' : ` · NO CABE: máximo Ø ${Math.round(2 * rMax)} mm`}`, mat: 'LAMA' };
    this.grupo.add(m);
    const Rt = Math.min(R, r), dx = xg - cx, dy = -cy, d = Math.hypot(dx, dy), phi = Math.atan2(dy, dx), al = Math.acos(Math.min(1, Rt / d));
    const cand = [phi + al, phi - al].map(th => [cx + Rt * Math.cos(th), cy + Rt * Math.sin(th)]).sort((p, q) => (dentro ? p[0] - q[0] : q[0] - p[0]))[0];
    const len = Math.hypot(cand[0] - xg, cand[1]), ang = Math.atan2(cand[1], cand[0] - xg);
    const gp = new THREE.BoxGeometry(len, e, pz1 - pz0); gp.rotateZ(ang); gp.translate((xg + cand[0]) / 2, cand[1] / 2, (pz0 + pz1) / 2);
    const mp = new THREE.Mesh(gp, this.mats.LAMA); mp.userData = { info: 'Persiana · paño hasta el rollo (referencia)', mat: 'LAMA' }; this.grupo.add(mp);
    return { D, cabe };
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
    const E = this.sec.envolvente || { x0: 0, x1: this.sec.P, y1: this.sec.H };
    const c = new THREE.Vector3((E.x0 + E.x1) / 2, E.y1 / 2, this.zc);
    const dist = Math.max(E.x1 - E.x0, E.y1) * 5.2;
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
      .find(h => h.object.visible && h.point.z >= this.zc - 0.5);                       // ignora lo recortado
    if (hit && hit.object.userData.info) {
      this.tip.textContent = hit.object.userData.info; this.tip.style.display = 'block';
      this.tip.style.left = e.clientX + 14 + 'px'; this.tip.style.top = e.clientY + 12 + 'px';
    } else this.tip.style.display = 'none';
  }

  captura() { this.renderer.render(this.scene, this.camera); return this.renderer.domElement.toDataURL('image/png'); }
}
