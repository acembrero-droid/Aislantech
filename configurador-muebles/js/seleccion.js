// Selección y arrastre en la escena 3D. El resalte va en una escena aparte: no sale en el render ni en la descarga.
import * as THREE from 'three';

export class Seleccion {
  /** `api`: escena() → THREE.Scene o null · elegido() → id · elegir(id, pieza) · agarrar(id) · llevar(punto, rayo) · soltar() */
  constructor(caja, lienzo, cam, ctl, api) {
    this.cam = cam; this.sobre = new THREE.Scene(); let ini = null, lleva = null; const dedos = new Set(), rayo = new THREE.Raycaster();
    this.velo = new THREE.MeshBasicMaterial({ color: 0x1769d2, transparent: true, opacity: .28, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide, toneMapped: false }); this.linea = new THREE.LineBasicMaterial({ color: 0x1769d2, depthTest: false, transparent: true, toneMapped: false }); this.cotas = new THREE.LineSegments(new THREE.BufferGeometry(), this.linea); this.cotas.frustumCulled = false;
    const apunta = e => { const c = lienzo.getBoundingClientRect(); rayo.setFromCamera(new THREE.Vector2((e.clientX - c.left) / c.width * 2 - 1, 1 - (e.clientY - c.top) / c.height * 2), cam); return rayo.ray; }, seVe = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    const da = e => { const s = api.escena(); if (!s) return null; apunta(e); return rayo.intersectObjects(s.children, true).find(x => x.object.isMesh && !x.object.userData.ropa && x.object.userData.obj && seVe(x.object)); };      // la ropa no estorba para elegir lo de detrás
    const fin = () => { if (!lleva) return; const m = lleva.movido; lleva = null; ctl.enabled = !!api.escena(); if (m) api.soltar(); };
    caja.addEventListener('pointerdown', e => {                 // antes que los controles de cámara
      if (e.target !== lienzo) return; dedos.add(e.pointerId); if (dedos.size > 1) { ini = null; return fin(); } if (e.button !== 0) return; ini = [e.clientX, e.clientY]; const q = api.elegido() && da(e); if (!q || q.object.userData.obj !== api.elegido() || /^(pared|suelo|techo)$/.test(api.elegido())) return;
      lleva = { plano: new THREE.Plane(new THREE.Vector3(0, 1, 0), -q.point.y), movido: false, punto: q.point.clone(), id: e.pointerId }; ctl.enabled = false; lienzo.setPointerCapture(e.pointerId);
    }, true);
    addEventListener('pointermove', e => { if (!lleva || e.pointerId !== lleva.id) return; if (!lleva.movido) { if (Math.hypot(e.clientX - ini[0], e.clientY - ini[1]) <= 6) return; lleva.movido = true; api.agarrar(api.elegido(), lleva.punto); } const r = apunta(e); api.llevar(r.intersectPlane(lleva.plano, new THREE.Vector3()), r); });
    addEventListener('pointercancel', e => { dedos.delete(e.pointerId); ini = null; fin(); });
    addEventListener('pointerup', e => {
      dedos.delete(e.pointerId); const i = ini; ini = null; const movido = lleva?.movido; fin(); if (movido || !i || !api.escena() || Math.hypot(e.clientX - i[0], e.clientY - i[1]) > 6) return; const u = da(e)?.object.userData; api.elegir(u?.obj === 'techo' ? null : u?.obj || null, u?.pz || null);
    });
  }
  marcar(esc, id, pz) {
    for (const o of [...this.sobre.children]) { if (o.isLineSegments && o !== this.cotas) o.geometry.dispose(); this.sobre.remove(o); } if (!esc || !id) return; this.sobre.add(this.cotas); esc.updateMatrixWorld(true); const caja = new Map();
    esc.traverse(m => {
      const u = m.userData; if (!m.isMesh || u.obj !== id || u.ropa || pz && u.pz !== pz) return; const v = new THREE.Mesh(m.geometry, this.velo); v.matrixAutoUpdate = false; v.matrix.copy(m.matrixWorld); v.userData.de = m; this.sobre.add(v);
      if (pz) { m.geometry.computeBoundingBox(); const k = m.matrixWorld.elements.map(x => x.toFixed(4)).join(), c = caja.get(k) || { b: new THREE.Box3(), m: m.matrixWorld }; c.b.union(m.geometry.boundingBox); caja.set(k, c); }
    });
    for (const { b, m } of caja.values()) { const t = b.getSize(new THREE.Vector3()), g = new THREE.BoxGeometry(t.x, t.y, t.z), l = new THREE.LineSegments(new THREE.EdgesGeometry(g), this.linea); g.dispose(); l.geometry.translate(...b.getCenter(new THREE.Vector3()).toArray()); l.matrixAutoUpdate = false; l.matrix.copy(m); this.sobre.add(l); }
  }
  lineas(ps) { this.cotas.geometry.dispose(); this.cotas.geometry = new THREE.BufferGeometry().setFromPoints(ps); }
  /** Encima de lo ya dibujado, con su profundidad. */
  pinta(r) { if (!this.sobre.children.length) return; const a = r.autoClear; r.autoClear = false; r.render(this.sobre, this.cam); r.autoClear = a; }
}
