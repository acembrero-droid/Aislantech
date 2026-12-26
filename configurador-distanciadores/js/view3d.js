// Vista 3D: tramo de perfil extruido, distanciador y corte booleano (three-bvh-csg).
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Brush, Evaluator, SUBTRACTION } from 'three-bvh-csg';
import { cutSegments, AVANCE } from './spacer.js?v=20261226b';
import { casquilloGeo, husilloGeo, enVista } from './stl.js?v=20261226b';

// Normales suavizadas solo entre caras que forman menos de 35° (la rosca y los cilindros se ven lisos;
// las aristas de la placa, del hexágono y de los chaflanes siguen vivas)
function normalesSuaves(g, grados = 35) {
  const pos = g.attributes.position.array, n = pos.length / 9, lim = Math.cos((grados * Math.PI) / 180);
  const fn = new Float32Array(n * 3);
  for (let t = 0; t < n; t++) {
    const i = t * 9;
    const ux = pos[i + 3] - pos[i], uy = pos[i + 4] - pos[i + 1], uz = pos[i + 5] - pos[i + 2];
    const vx = pos[i + 6] - pos[i], vy = pos[i + 7] - pos[i + 1], vz = pos[i + 8] - pos[i + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1;
    fn[t * 3] = x / l; fn[t * 3 + 1] = y / l; fn[t * 3 + 2] = z / l;
  }
  // vértices iguales por posición (redondeada a 0,01 mm, clave numérica exacta) y sus triángulos
  const nv = n * 3, id = new Int32Array(nv), mapa = new Map();
  for (let v = 0; v < nv; v++) {
    const i = v * 3;
    const k = (Math.round(pos[i] * 100) + 50000) + 1e5 * ((Math.round(pos[i + 1] * 100) + 50000) + 1e5 * (Math.round(pos[i + 2] * 100) + 50000));
    let j = mapa.get(k);
    if (j === undefined) { j = mapa.size; mapa.set(k, j); }
    id[v] = j;
  }
  const cuenta = new Int32Array(mapa.size + 1);
  for (let v = 0; v < nv; v++) cuenta[id[v] + 1]++;
  for (let j = 0; j < mapa.size; j++) cuenta[j + 1] += cuenta[j];
  const lleno = cuenta.slice(0, mapa.size), tris = new Int32Array(nv);
  for (let v = 0; v < nv; v++) tris[lleno[id[v]]++] = (v / 3) | 0;
  const nor = new Float32Array(n * 9);
  for (let v = 0; v < nv; v++) {
    const t = (v / 3) | 0, j = id[v]; let x = 0, y = 0, z = 0;
    for (let q = cuenta[j]; q < cuenta[j + 1]; q++) {
      const u = tris[q];
      if (fn[t * 3] * fn[u * 3] + fn[t * 3 + 1] * fn[u * 3 + 1] + fn[t * 3 + 2] * fn[u * 3 + 2] >= lim) { x += fn[u * 3]; y += fn[u * 3 + 1]; z += fn[u * 3 + 2]; }
    }
    const l = Math.hypot(x, y, z) || 1;
    nor[v * 3] = x / l; nor[v * 3 + 1] = y / l; nor[v * 3 + 2] = z / l;
  }
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return g;
}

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
  // Simulación de la regulación: el husillo gira y avanza AVANCE mm por vuelta (rosca a derechas: visto desde
  // el lado interior, por donde entra la llave, gira en sentido horario al salir hacia la obra).
  // De 0 a la carrera máxima y vuelta.
  const sim = { on: false, t0: 0, regMax: 0, reg: 0, onTick: null };
  const husGroup = new THREE.Group();
  husGroup.matrixAutoUpdate = false;
  let husBase = new THREE.Matrix4();
  const placeHus = (reg) => {
    // la geometría del husillo está hecha con regulación 0; aquí se desplaza y se gira
    const giro = (reg / AVANCE) * Math.PI * 2; // positivo alrededor de +s (hacia la obra) = a derechas
    husGroup.matrix.copy(husBase)
      .multiply(new THREE.Matrix4().makeTranslation(0, reg, 0))
      .multiply(new THREE.Matrix4().makeRotationY(giro));
    husGroup.matrixWorldNeedsUpdate = true;
  };
  renderer.setAnimationLoop((now) => {
    if (sim.on) {
      const T = Math.max(4000, sim.regMax * 400); // ida y vuelta
      const ph = ((now - sim.t0) % T) / T;
      const reg = (sim.regMax * (1 - Math.cos(ph * Math.PI * 2))) / 2;
      placeHus(reg);
      sim.onTick?.(reg, reg / AVANCE);
    }
    ctl.update();
    renderer.render(scene, cam);
  });

  const clear = (g) => { while (g.children.length) { const c = g.children[g.children.length - 1]; g.remove(c); if (c !== husGroup && !c.userData.cache) c.geometry?.dispose(); } };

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
  // Mallas de las piezas, guardadas por parámetros: al mover el distanciador no se recalculan
  let cachePiezas = { clave: '', cas: null, hus: null };
  const piezas = (p) => {
    const clave = JSON.stringify(p, Object.keys(p).sort());
    if (clave !== cachePiezas.clave) {
      cachePiezas.cas?.dispose(); cachePiezas.hus?.dispose();
      cachePiezas = enVista(() => ({ clave, cas: normalesSuaves(casquilloGeo(p)), hus: normalesSuaves(husilloGeo(p)) }));
    }
    return cachePiezas;
  };
  const setCenter = (bounds) => { if (bounds) center = [(bounds[0] + bounds[2]) / 2, (bounds[1] + bounds[3]) / 2]; };

  function updateSpacer(place, p, bounds) {
    setCenter(bounds);
    clear(spacerGroup);
    if (!place) return;
    const M = axisMatrix(place, LEN / 2);
    // Piezas reales (las mismas mallas que el STL del pedido: rosca, hexágono, avellanados, chaflanes).
    // El STL tiene la cara de la obra en z = 0 y el eje en z; aquí el eje es Y local con s = plateT − z,
    // así que (x, y, z) del STL → (y, plateT − z, −x): un giro (no una simetría), la rosca sigue a derechas.
    const P = piezas(p);
    const T = p.plateT;
    const aLocal = new THREE.Matrix4().set(0, 1, 0, 0, 0, 0, -1, T, -1, 0, 0, 0, 0, 0, 0, 1);
    const cas = new THREE.Mesh(P.cas, spMat);
    cas.userData.cache = true;
    cas.applyMatrix4(new THREE.Matrix4().multiplyMatrices(M, aLocal));
    spacerGroup.add(cas);
    // husillo con regulación 0 en coordenadas locales; placeHus lo gira y lo desplaza
    clear(husGroup);
    const hus = new THREE.Mesh(P.hus, spMat2);
    hus.userData.cache = true;
    hus.applyMatrix4(aLocal);
    husGroup.add(hus);
    husBase = M.clone();
    placeHus(sim.on ? 0 : p.reg);
    sim.regMax = p.regMax;
    spacerGroup.add(husGroup);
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
    toggleFrame() {
      profileGroup.visible = !profileGroup.visible;
      if (!profileGroup.visible) {
        // encuadrar el distanciador solo, visto desde el lado interior (por donde entra la llave)
        const box = new THREE.Box3().setFromObject(spacerGroup);
        if (!box.isEmpty()) {
          const c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length();
          const dir = cam.position.clone().sub(ctl.target).normalize();
          ctl.target.copy(c);
          cam.position.copy(c).add(dir.multiplyScalar(r * 2.2));
          ctl.update();
        }
      }
      return !profileGroup.visible;
    },
    // on: arranca/para la simulación; onTick(reg, vueltas) en cada fotograma; al parar vuelve a regFinal
    simulate(on, onTick, regFinal) {
      sim.on = on; sim.onTick = onTick; sim.t0 = performance.now();
      if (!on) placeHus(regFinal || 0);
      return on;
    },
  };
}
