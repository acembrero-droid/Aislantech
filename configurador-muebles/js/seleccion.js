// Selección en la escena: se pulsa (sin arrastrar) y se resalta. El resalte va en una escena aparte: no sale en el render ni en la descarga.
import * as THREE from 'three';

export class Seleccion {
  constructor(lienzo, cam, escena, alElegir) {
    this.cam = cam; this.sobre = new THREE.Scene(); let ini = null, dedos = 0; const rayo = new THREE.Raycaster();
    this.velo = new THREE.MeshBasicMaterial({ color: 0x1769d2, transparent: true, opacity: .28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide, toneMapped: false }); this.linea = new THREE.LineBasicMaterial({ color: 0x1769d2, depthTest: false, transparent: true, toneMapped: false });
    lienzo.addEventListener('pointerdown', e => { dedos++; ini = dedos === 1 && e.button === 0 ? [e.clientX, e.clientY] : null; });
    addEventListener('pointercancel', () => { dedos = 0; ini = null; });
    addEventListener('pointerup', e => {
      dedos = Math.max(0, dedos - 1); const i = ini, s = escena(); ini = null; if (!i || !s || Math.hypot(e.clientX - i[0], e.clientY - i[1]) > 6) return;
      const c = lienzo.getBoundingClientRect(); rayo.setFromCamera(new THREE.Vector2((e.clientX - c.left) / c.width * 2 - 1, 1 - (e.clientY - c.top) / c.height * 2), cam);
      const q = rayo.intersectObjects(s.children, true).find(x => x.object.isMesh && x.object.userData.sel !== 'ropa'); alElegir(q?.object.userData.sel || null);      // la ropa no estorba para elegir lo de detrás
    });
  }
  marcar(esc, k) {
    for (const o of [...this.sobre.children]) { if (o.isLineSegments) o.geometry.dispose(); this.sobre.remove(o); } if (!esc || !k) return; esc.updateMatrixWorld(true); const caja = new Map();
    esc.traverse(m => {
      if (!m.isMesh || m.userData.sel !== k) return; const v = new THREE.Mesh(m.geometry, this.velo); v.matrixAutoUpdate = false; v.matrix.copy(m.matrixWorld); this.sobre.add(v);
      if (k.startsWith('pieza:')) { m.geometry.computeBoundingBox(); const id = m.matrixWorld.elements.map(x => x.toFixed(4)).join(), c = caja.get(id) || { b: new THREE.Box3(), m: m.matrixWorld }; c.b.union(m.geometry.boundingBox); caja.set(id, c); }
    });
    for (const { b, m } of caja.values()) { const t = b.getSize(new THREE.Vector3()), g = new THREE.BoxGeometry(t.x, t.y, t.z), l = new THREE.LineSegments(new THREE.EdgesGeometry(g), this.linea); g.dispose(); l.geometry.translate(...b.getCenter(new THREE.Vector3()).toArray()); l.matrixAutoUpdate = false; l.matrix.copy(m); this.sobre.add(l); }
  }
  /** Encima de lo ya dibujado, con su profundidad. */
  pinta(r) { if (!this.sobre.children.length) return; const a = r.autoClear; r.autoClear = false; r.render(this.sobre, this.cam); r.autoClear = a; }
}
