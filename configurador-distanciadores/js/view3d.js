// Vista 3D: tramo de perfil extruido, distanciador y corte booleano (three-bvh-csg).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Brush, Evaluator, SUBTRACTION } from 'three-bvh-csg';
import { spacerParts, cutSegments } from './spacer.js';

export function create3D(host, onInfo) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(35, 1, 0.5, 5000);
  const ctl = new OrbitControls(cam, renderer.domElement);
  ctl.enableDamping = true;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 2.2));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(1, 2, 3);
  scene.add(sun);
  const alu = new THREE.MeshStandardMaterial({ color: 0xb9bec4, metalness: 0.35, roughness: 0.45, side: THREE.DoubleSide });
  const cutMat = new THREE.MeshStandardMaterial({ color: 0xEDD00E, metalness: 0.1, roughness: 0.6, side: THREE.DoubleSide });
  const spMat = new THREE.MeshStandardMaterial({ color: 0x4a4a4a, metalness: 0.2, roughness: 0.4, side: THREE.DoubleSide });
  const spMat2 = new THREE.MeshStandardMaterial({ color: 0x8a8a8a, metalness: 0.3, roughness: 0.4, side: THREE.DoubleSide });
  const profileGroup = new THREE.Group();
  const spacerGroup = new THREE.Group();
  scene.add(profileGroup, spacerGroup);
  const evaluator = new Evaluator();
  evaluator.attributes = ['position', 'normal'];
  evaluator.useGroups = true;

  let center = [0, 0];
  let LEN = 160;
  let ghost = true;
  let fitted = false;

  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px';
    renderer.domElement.style.height = h + 'px';
    cam.aspect = w / Math.max(1, h);
    cam.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  renderer.setAnimationLoop(() => { ctl.update(); renderer.render(scene, cam); });

  const clear = (g) => { while (g.children.length) { const c = g.children.pop(); c.geometry?.dispose(); } };

  function shapeOf(f) {
    const toV = (P) => P.map(([x, y]) => new THREE.Vector2(x - center[0], y - center[1]));
    const s = new THREE.Shape(toV(f.P));
    for (const h of f.holes) s.holes.push(new THREE.Path(toV(h)));
    return s;
  }

  function axisMatrix(place, z) {
    const th = (place.ang * Math.PI) / 180;
    const d = new THREE.Vector3(Math.cos(th), Math.sin(th), 0);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    return new THREE.Matrix4().compose(new THREE.Vector3(place.x - center[0], place.y - center[1], z), q, new THREE.Vector3(1, 1, 1));
  }

  function fit(bounds) {
    const w = bounds[2] - bounds[0], h = bounds[3] - bounds[1];
    const r = Math.max(w, h) * 1.2 + LEN * 0.35;
    cam.position.set(r * 0.85, r * 0.55, LEN + r * 0.9);
    ctl.target.set(0, 0, LEN * 0.55);
    ctl.update();
  }

  // El centro (origen de la vista) sale de los límites del perfil: hay que fijarlo antes de colocar nada.
  const setCenter = (bounds) => { if (bounds) center = [(bounds[0] + bounds[2]) / 2, (bounds[1] + bounds[3]) / 2]; };

  function updateSpacer(place, p, bounds) {
    setCenter(bounds);
    clear(spacerGroup);
    if (!place) return;
    const k = spacerParts(p);
    const M = axisMatrix(place, LEN / 2);
    const lathe = (pts, m) => {
      // anillo (r interior → exterior) entre s0 y s1; el eje local Y es el del distanciador
      const g = new THREE.LatheGeometry(pts.map(([r, s]) => new THREE.Vector2(Math.max(0.01, r), s)), 64);
      const mesh = new THREE.Mesh(g, m);
      mesh.applyMatrix4(M);
      spacerGroup.add(mesh);
    };
    const ring = (ri, ro, s0, s1) => [[ri, s0], [ro, s0], [ro, s1], [ri, s1], [ri, s0]];
    // casquillo (agujero = Ø husillo)
    lathe(ring(k.screw.r, k.tube.r, k.tube.s0, k.tube.s1), spMat);
    // placa: ancho en la sección, largo a lo largo de la barra (eje Z de la vista)
    const pg = new THREE.BoxGeometry(2 * k.plate.w, k.plate.s1 - k.plate.s0, k.plate.l);
    pg.translate(0, (k.plate.s0 + k.plate.s1) / 2, 0);
    const pm = new THREE.Mesh(pg, spMat);
    pm.applyMatrix4(M);
    spacerGroup.add(pm);
    // husillo con el paso del tornillo
    lathe(ring(k.bore, k.screw.r, k.screw.s0, k.screw.s1), spMat2);
  }

  let job = 0;
  function updateProfile(faces, place, p, bounds) {
    const my = ++job;
    const on = faces.filter((f) => f.on);
    setCenter(bounds);
    clear(profileGroup);
    if (!on.length) { onInfo('Sin caras de marco activas.'); return; }
    const t0 = performance.now();
    const cutters = [];
    if (place) {
      const reach = Math.hypot(bounds[2] - bounds[0], bounds[3] - bounds[1]) + 10;
      for (const sg of cutSegments(p, reach)) {
        const len = sg.s1 - sg.s0;
        if (len <= 0) continue;
        const g = new THREE.CylinderGeometry(sg.r, sg.r, len, 48, 1);
        g.translate(0, sg.s0 + len / 2, 0);
        const b = new Brush(g, cutMat);
        b.applyMatrix4(axisMatrix(place, LEN / 2));
        b.updateMatrixWorld();
        cutters.push(b);
      }
    }
    let ok = 0, fail = 0;
    for (const f of on) {
      const geo = new THREE.ExtrudeGeometry(shapeOf(f), { depth: LEN, bevelEnabled: false, curveSegments: 1 });
      geo.clearGroups();
      let res = new Brush(geo, alu);
      res.updateMatrixWorld();
      try {
        for (const c of cutters) {
          res = evaluator.evaluate(res, c, SUBTRACTION);
        }
        ok++;
      } catch (e) {
        fail++;
        res = new Brush(geo, alu);
      }
      if (my !== job) return;
      res.material = Array.isArray(res.material) ? res.material.map((m) => (m === alu ? aluFor() : m)) : aluFor();
      profileGroup.add(res);
    }
    const ms = Math.round(performance.now() - t0);
    onInfo(`Tramo de ${LEN} mm con corte booleano (${on.length} piezas${fail ? `, ${fail} sin corte por geometría no cerrada` : ''}) · ${ms} ms. Amarillo = material eliminado.`);
    if (!fitted) { fit(bounds); fitted = true; }
  }

  function aluFor() {
    alu.transparent = ghost;
    alu.opacity = ghost ? 0.35 : 1;
    alu.depthWrite = !ghost;
    return alu;
  }

  return {
    updateProfile,
    updateSpacer,
    refit: (bounds) => fit(bounds),
    resetFit: () => (fitted = false),
    toggleGhost() { ghost = !ghost; aluFor(); alu.needsUpdate = true; return ghost; },
  };
}
