// Detalle ampliado de la cartela: cómo se fija al forjado, al cajón y a la carpintería. Visor propio, montado o despiezado.
import { Shape, ExtrudeGeometry, CylinderGeometry, Mesh, LineSegments, EdgesGeometry, Vector2, Vector3, Box3, MathUtils } from 'three';
import { Visor3D, escuadra } from './vista3d.js';
import { piezasCartela } from './cartela3d.js';
import { CARTELA, PIEZA } from './flecha.js';

// Cuánto se separa cada grupo en la vista despiezada
const SEPARA = { anclaje: [0, -75, 0], cartela: [0, 0, 0], pieza: [-95, -30, 0], m8: [-165, -30, 0], marco: [-95, 75, 0], escuadra: [0, 0, 75], forjado: [0, 75, 0], carpinteria: [0, -75, 0] };

export class VisorCartela extends Visor3D {
  // sec: sección del cajón; hueco: del cajón al forjado; despiece: 0 montada, 1 separada
  detalle(sec, { hueco = 30, despiece = false } = {}) {
    this.limpiar(); this.zc = -Infinity; for (const m of [...Object.values(this.mats), this.matArista]) m.clippingPlanes = [];
    this.mats.FORJADO.opacity = 0.35; this.mats.EPS.transparent = true; this.mats.EPS.opacity = 0.3; this.mats.EPS.depthWrite = false;
    const H = sec.H + ((sec.rec && sec.rec.sup) || 0), y1 = H + hueco, alto = H + CARTELA.saliente, tapa = CARTELA.tapa, L = sec.L, c = piezasCartela({ L, tapa, y1, alto, baja: hueco - CARTELA.saliente });
    const d = g => (despiece ? SEPARA[g] : [0, 0, 0]), pon = (geo, mat, info, dx, arista = true) => { geo.translate(...dx); const m = new Mesh(geo, this.mats[mat]); m.userData = { info, mat }; this.grupo.add(m); if (arista) { const a = new LineSegments(new EdgesGeometry(geo, 25), this.matArista); a.userData = { arista: m }; this.grupo.add(a); } };
    for (const p of c.piezas) pon(p.geo, p.mat, p.info, d(p.grupo));
    for (const s of [-1, 1]) { const pts = escuadra(sec, tapa).pts, g = new ExtrudeGeometry(new Shape(pts.map(q => new Vector2(...q))), { depth: 15, bevelEnabled: false }); g.translate(0, 0, s > 0 ? CARTELA.ancho / 2 : -CARTELA.ancho / 2 - 15); const k = d('escuadra'); pon(g, 'OSB', 'Escuadra de OSB 15 mm, atornillada a la cartela por los colisos laterales', [k[0], k[1], s * k[2]]);
      for (const f of [0.305, 0.765]) { const t = new CylinderGeometry(6, 6, 4, 6); t.rotateX(Math.PI / 2); t.translate(c.xe, c.y0 + f * alto, s * (CARTELA.ancho / 2 - CARTELA.espesor - 2)); pon(t, 'ACERO', 'Tornillo M6 a la escuadra de OSB', [0, 0, 0]); } }
    const caja = (x0, a0, z0, x1, a1, z1, mat, info, g) => this.cajaEn(x0, a0, z0, x1, a1, z1, mat, info, d(g));
    caja(-40, y1, -115, L + 75, y1 + 150, 115, 'FORJADO', 'Forjado de hormigón macizo, 150 mm o más', 'forjado');
    const xm = Math.max(-20, c.xe - 35); caja(xm, c.yB - 60, -115, xm + 70, c.yB, 115, 'MARCO', 'Carpintería · travesaño superior', 'carpinteria');
    if (!despiece) for (const [a, b] of [[-115, -CARTELA.ancho / 2 - 15], [CARTELA.ancho / 2 + 15, 115]]) caja(0, 0, a, L, H, b, 'EPS', 'Pared interior del cajón', 'cartela');
    const et = (n, t, x, y, z, g) => { const k = d(g); const o = this.etiqueta(n, x + k[0], y + k[1], z + k[2], 'num'); o.element.title = t; return o; };
    et('1', 'Anclajes M10', c.xe, y1 + 60, CARTELA.sep / 2, 'anclaje'); et('2', 'Cartela', tapa, c.y0 + 0.6 * alto, -CARTELA.ancho / 2, 'cartela'); et('3', 'Escuadra de OSB', sec.P * 0.55, H - 20, -CARTELA.ancho / 2 - 15, 'escuadra').position.z = -CARTELA.ancho / 2 - 15 - d('escuadra')[2];
    et('4', 'Pieza regulable', tapa, c.yB + 8, -PIEZA.ancho / 2 + 10, 'pieza'); et('5', 'Tornillos M8', L - 22, c.yM + 4, PIEZA.sepAlma / 2, 'm8'); et('6', 'Carpintería', xm, c.yB - 30, -80, 'carpinteria');
    this.sec = sec; this.encuadrarDetalle(despiece);
  }
  cajaEn(x0, y0, z0, x1, y1, z1, mat, info, k) { const m = this.caja(x0 + k[0], y0 + k[1], z0 + k[2], x1 + k[0], y1 + k[1], z1 + k[2], mat, info); m.userData.cajon = false; return m; }
  encuadrarDetalle(despiece) {
    const b = new Box3(); this.grupo.children.forEach(o => { if (o.isMesh) b.expandByObject(o); });
    const c = b.getCenter(new Vector3()), r = b.getSize(new Vector3()).length() / 2, dist = r / Math.sin(MathUtils.degToRad(this.camera.fov / 2)) * (despiece ? 0.8 : 0.74) * Math.max(1, 1.1 / (this.camera.aspect || 1));
    this.camera.position.copy(c).addScaledVector(new Vector3(-1, despiece ? 0.3 : 0.1, -0.7).normalize(), dist); this.camera.near = dist / 100; this.camera.far = dist * 20; this.camera.updateProjectionMatrix(); this.controls.target.copy(c); this.controls.update();
  }
}
