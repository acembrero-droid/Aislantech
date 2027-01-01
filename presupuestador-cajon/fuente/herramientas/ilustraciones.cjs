// Genera las ilustraciones de la guía de montaje a partir del modelo 3D de la página.
// Uso: node herramientas/ilustraciones.cjs http://localhost:8123/presupuestador-cajon/index.html <carpeta>   (PNG de 1800 × 1280; luego se pasan a WebP)
const { chromium } = require('playwright');
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 760 }, deviceScaleFactor: 2 });
  await p.goto(url); await p.waitForFunction(() => window.PRESUPUESTADOR && PRESUPUESTADOR.estado()); await p.waitForTimeout(6000);   // espera a los cálculos en segundo plano, que redibujan el visor
  await p.addStyleTag({ content: '.ilus{position:fixed!important;left:0;top:0;width:900px!important;height:640px!important;z-index:99999;border:0!important;border-radius:0!important}.etq3d{display:none!important}' });
  for (let n = 1; n <= 8; n++) {
    const id = await p.evaluate(n => {
      const A = PRESUPUESTADOR, det = n === 4 || n === 5, v = det ? A.visorCartela : A.visor, el = document.getElementById(det ? 'visorCartela' : 'visor');
      document.querySelectorAll('.ilus').forEach(e => e.classList.remove('ilus')); el.classList.add('ilus'); v.visible = true; v.redimensionar();
      const cfg = { ...A.estado().cfg, ancho: 1400, alto: 1200, apoyoIzq: 80, apoyoDer: 80, P: 250, L: 45, H: 250, testero: 15, lamina: 0, recSup: 0, recInt: 0, recExt: 0, premarco: '', salida: 'ext' }, sec = A.seccion(cfg);
      const mira = (dx, dy, dz, cx, cy, cz, dist) => { const l = Math.hypot(dx, dy, dz); v.camera.position.set(cx + dx / l * dist, cy + dy / l * dist, cz + dz / l * dist); v.camera.near = dist / 100; v.camera.far = dist * 20; v.camera.updateProjectionMatrix(); v.controls.target.set(cx, cy, cz); v.controls.enableDamping = false; v.controls.update(); };
      if (det) {
        v.detalle(sec, { hueco: 35 });
        const quita = n === 4 ? /carpinter|regulable|M8/i : /^Forjado|^Anclaje/i;
        for (const m of v.grupo.children) { const i = (m.userData.arista || m).userData.info || ''; if (quita.test(i)) m.visible = false; }
        if (n === 4) mira(-1, -0.05, -0.55, 30, 225, 0, 1050); else mira(-1, 0.3, -0.6, 30, 45, 0, 560);
        return 'visorCartela';
      }
      const fj = { cartelas: n >= 3 ? [772.5] : [], cintas: n >= 2 ? [372.5, 1172.5] : [], cintasExt: n >= 2 ? [372.5, 1172.5] : [], fondo: 40, tapa: 5, espesor: 4 };
      v.construir(sec, cfg, { placa: n === 6 ? { capas: 1, espesor: 12.5, espesorTotal: 12.5, tipo: 'estandar' } : null, muro: true, tapa: n === 8, fijaciones: fj, obra: { muro: 300, holgura: 30, canto: 160 }, ventana: { ...A.ventanaDe(cfg), on: n >= 6, alto: 1200, cierre: 0 }, corte: false, posCorte: 0.5 });
      for (const m of v.grupo.children) if (m.material === v.matCota) m.visible = false;
      v.mats.MURO.opacity = 0.95; v.mats.MURO.transparent = false; v.mats.MURO.depthWrite = true; v.mats.FORJADO.opacity = 0.35; v.mats.EPS.opacity = 1;
      const z = 780, zc = 0, yF = 280, cin = m => /Cartela ·|Anclaje M10|regulable|M8|5,5 mm|Taco en T/.test((m.userData.arista || m).userData.info || '');
      if (n === 3) { for (const m of v.grupo.children) if (cin(m)) m.visible = false; for (const [a, c] of [[-z, zc - 70], [zc + 70, z]]) v.caja(0, 250, a, 250, yF, c, 'ESPUMA', 'Espuma'); v.caja(45, 250, zc - 70, 250, yF, zc + 70, 'ESPUMA', 'Espuma'); }
      if (n === 6) { v.mats.PYL.opacity = 0.92; const q = v.grupo.children.find(m => m.isMesh && m.userData.mat === 'PYL'); q.visible = false; v.caja(-12.5, 0, zc + 120, 0, 250, z, 'PYL', 'Placa'); v.mats.TACO.opacity = 0.9; v.mats.TACO.transparent = true; v.caja(0, 250, -z, 250, yF, z, 'ESPUMA', 'Espuma'); }
      if (n === 7) { v.mats.ACERO.metalness = 0.2; v.caja(0, 250, -z, 250, yF, z, 'ESPUMA', 'Espuma'); v.caja(250, 0, -z, 262, yF, -40, 'REVOCO', 'Revoco'); v.grupo.children.forEach(m => { if (/^Forjado/.test((m.userData.info || ''))) m.visible = true; }); }
      if (n === 7) mira(1, 0.28, -0.75, 150, 130, -60, 2500);
      else if (n === 8) mira(1, -0.75, -0.5, 110, 0, -150, 2100);
      else if (n === 3) mira(-1, 0.35, -0.6, 60, 190, 0, 1900);
      else if (n === 2) mira(-1, 0.25, -0.75, 60, 170, 0, 2400);
      else if (n === 6) mira(-1, 0.1, -0.5, 60, 130, 0, 2300);
      else mira(-1, 0.3, -0.75, 100, 60, 0, 3000);
      return 'visor';
    }, n);
    await p.waitForTimeout(700); await p.locator('#' + id).screenshot({ path: `${out}/paso-${n}.png` });
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
