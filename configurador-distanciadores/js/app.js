import { parseDXF } from './dxf.js?v=20261226c';
import { buildSection, LAYER_DROP, inPoly } from './geom.js?v=20261226c';
import { PARAMS, defaults, clampParams, machining, snapToFace, sectionOutlines, autoPlace, ajustePerfil } from './spacer.js?v=20261226c';
import { buildPlan, toDXF, toSVG } from './export.js?v=20261226c';
import { saveFiles } from './files.js?v=20261226c';
import { CONFIG, cargarTarifa } from './config.js?v=20261226d';
import { pedidoDist, totalesDist, limitarPackDist, PACKS_DIST } from './precio.js?v=20261226c';

{
  const $ = (id) => document.getElementById(id);
  const SVGNS = 'http://www.w3.org/2000/svg';
  const fmt = (v, d = 1) => (isFinite(v) ? v.toLocaleString('es-ES', { minimumFractionDigits: d, maximumFractionDigits: d }) : '–');
  const eur = (v) => v.toLocaleString('es-ES', { style: 'currency', currency: CONFIG.moneda });
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const KEY = 'distanciadores.v1';

  // ---------------- estado ----------------
  const S = {
    dxfText: '', fileName: '', units: 1,
    layerOff: null, // capas descartadas (null = automático)
    faceOn: null, // puntos interiores de caras activas (null = propuesta automática)
    params: defaults(),
    place: null,
    pedido: { pack: 'ventana', packs: 1 },
    cart: [],
    cliente: { nombre: '', email: '', telefono: '', direccion: '', cp: '', facturacion: '' },
  };
  let parsed = null, section = null, mech = null;
  let view = null; // viewBox actual
  let three = null;

  const persist = () => {
    const snap = { ...S, dxfText: S.dxfText.length < 1.5e6 ? S.dxfText : '' };
    try { localStorage.setItem(KEY, JSON.stringify(snap)); } catch {}
  };
  window.claude?.hot?.snapshot?.(() => ({ ...S, dxfText: S.dxfText.length < 1.5e6 ? S.dxfText : '' }));

  // ---------------- 3D (carga diferida: la página funciona aunque falle WebGL) ----------------
  import('./view3d.js?v=20261226c')
    .then((m) => {
      three = m.create3D($('three'), (t) => ($('csgInfo').textContent = t));
      refresh3D(true);
    })
    .catch((e) => ($('csgInfo').textContent = 'Vista 3D no disponible en este navegador: ' + e.message));

  // ---------------- parámetros ----------------
  function renderParams() {
    let g = '', html = '';
    for (const p of PARAMS) {
      if (p.group !== g) { g = p.group; html += `<div class="pgroup">${esc(g)}</div>`; }
      const dis = p.auto ? ' disabled' : '';
      html += `<div class="param${p.auto ? ' auto' : ''}"><label for="p_${p.id}"><span>${esc(p.label)}</span><span>${esc(p.unit)}</span></label>
        <input type="range" id="r_${p.id}" min="${p.min}" max="${p.max}" step="${p.step}" aria-label="${esc(p.label)}"${dis}>
        <input type="number" id="p_${p.id}" min="${p.min}" max="${p.max}" step="${p.step}"${dis}></div>`;
    }
    $('params').innerHTML = html;
    for (const p of PARAMS) {
      const set = (v) => { S.params[p.id] = +v; S.params = clampParams(S.params); syncParams(); update(); };
      $('r_' + p.id).addEventListener('input', (e) => set(e.target.value));
      $('p_' + p.id).addEventListener('change', (e) => set(e.target.value));
    }
    syncParams();
  }
  function syncParams() {
    for (const p of PARAMS) {
      $('r_' + p.id).value = S.params[p.id];
      if (document.activeElement !== $('p_' + p.id)) $('p_' + p.id).value = S.params[p.id];
    }
    $('r_reg').max = S.params.regMax;
  }

  // ---------------- carga de DXF ----------------
  function loadText(text, name) {
    S.dxfText = text; S.fileName = name; S.layerOff = null; S.faceOn = null; S.place = null;
    rebuild(true);
  }
  function rebuild(fresh) {
    if (!S.dxfText) return;
    try {
      parsed = parseDXF(S.dxfText);
    } catch (e) {
      $('fileInfo').textContent = 'No se pudo leer el DXF: ' + e.message;
      return;
    }
    if (fresh && parsed.header.insunits) {
      const u = { 1: 25.4, 2: 304.8, 4: 1, 5: 10, 6: 1000 }[parsed.header.insunits];
      if (u) S.units = u;
    }
    $('units').value = String(S.units);
    const off = S.layerOff ? new Set(S.layerOff) : new Set(parsed.layers.filter((l) => LAYER_DROP.test(l)));
    S.layerOff = [...off];
    const re = off.size ? new RegExp('^(' + [...off].map((l) => l.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')$') : null;
    section = buildSection(parsed, { scale: S.units, dropRe: re });
    if (S.faceOn) {
      for (const f of section.faces) f.on = S.faceOn.some(([x, y]) => Math.hypot(x - f.ip[0], y - f.ip[1]) < 0.02);
    }
    saveFaces();
    renderLayers();
    const nb = section.bodies.length, act = section.faces.filter((f) => f.on).length;
    const [x0, y0, x1, y1] = section.bounds;
    $('fileInfo').textContent = `${S.fileName}: ${parsed.items.length} entidades, ${parsed.layers.length} capas, ${nb} piezas cerradas. Marco propuesto: ${act} zona(s). Tamaño ${fmt(x1 - x0)} × ${fmt(y1 - y0)} mm.` + (section.removedLayers.length ? ` Descartadas: ${section.removedLayers.join(', ')}.` : '');
    view = null;
    if (!S.place) S.place = initialPlace();
    three?.resetFit();
    update(true);
  }
  // Hacia fuera = del centro de lo descartado/no seleccionado (hoja, vidrio) al centro del marco
  function initialPlace() {
    const on = section.faces.filter((f) => f.on);
    if (!on.length) return null;
    const cen = (P) => { let x = 0, y = 0; for (const p of P) { x += p[0]; y += p[1]; } return [x / P.length, y / P.length]; };
    const fc = cen(on.flatMap((f) => f.P));
    const rest = section.faces.filter((f) => !f.on && f.material).flatMap((f) => f.P);
    const dropped = parsed.items.filter((i) => S.layerOff.includes(i.layer) && /vidrio|glass|cristal|glaz/i.test(i.layer)).flatMap((i) => i.pts.map((p) => [p[0] * S.units, p[1] * S.units]));
    const ref = dropped.length ? dropped : rest;
    const out = ref.length ? [fc[0] - cen(ref)[0], fc[1] - cen(ref)[1]] : [0, 1];
    return autoPlace(section.faces, out, S.params) || { x: fc[0], y: fc[1], ang: 90 };
  }
  function saveFaces() { S.faceOn = section.faces.filter((f) => f.on).map((f) => [Math.round(f.ip[0] * 1000) / 1000, Math.round(f.ip[1] * 1000) / 1000]); }

  function renderLayers() {
    $('layerCount').textContent = parsed.layers.length;
    $('layers').innerHTML = parsed.layers
      .map((l, i) => {
        const off = S.layerOff.includes(l);
        return `<label class="${off ? 'off' : ''}"><input type="checkbox" data-i="${i}" ${off ? '' : 'checked'}><span>${esc(l)}</span></label>`;
      })
      .join('');
  }
  $('layers').addEventListener('change', (e) => {
    const l = parsed.layers[+e.target.dataset.i];
    const set = new Set(S.layerOff);
    e.target.checked ? set.delete(l) : set.add(l);
    S.layerOff = [...set]; S.faceOn = null;
    rebuild(false);
  });
  $('units').addEventListener('change', (e) => { S.units = +e.target.value; S.faceOn = null; S.place = null; rebuild(false); });

  const fileIn = $('file');
  fileIn.addEventListener('change', () => { const f = fileIn.files[0]; if (f) f.text().then((t) => loadText(t, f.name)); });
  const drop = $('drop');
  ['dragenter', 'dragover'].forEach((t) => drop.addEventListener(t, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((t) => drop.addEventListener(t, () => drop.classList.remove('over')));
  drop.addEventListener('drop', (e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) f.text().then((t) => loadText(t, f.name)); });
  $('demo').addEventListener('click', async () => {
    $('fileInfo').textContent = 'Cargando ejemplo…';
    try { const r = await fetch('examples/cor60-ejemplo.txt'); loadText(await r.text(), 'cor60 (ejemplo).dxf'); } catch (e) { $('fileInfo').textContent = 'No se pudo cargar el ejemplo.'; }
  });
  // El ejemplo (un dibujo de catálogo) no se publica en la web: sin él, el botón no aparece.
  $('demo').hidden = true;
  fetch('examples/cor60-ejemplo.txt', { method: 'HEAD' }).then((r) => { $('demo').hidden = !r.ok; }).catch(() => {});

  // ---------------- cantidad (packs) ----------------
  $('pack').addEventListener('change', (e) => { S.pedido = limitarPackDist({ ...S.pedido, pack: e.target.value }); syncPedido(); renderPrice(); persist(); });
  $('packs').addEventListener('input', (e) => { S.pedido = limitarPackDist({ ...S.pedido, packs: +e.target.value }); syncPedido(); renderPrice(); persist(); });
  function syncPedido() {
    $('pack').value = S.pedido.pack;
    if (document.activeElement !== $('packs')) $('packs').value = S.pedido.packs;
  }

  // ---------------- colocación ----------------
  const setPlace = (p) => { S.place = { x: +p.x.toFixed(3), y: +p.y.toFixed(3), ang: ((((+p.ang + 180) % 360) + 360) % 360) - 180 }; update(); };
  $('px').addEventListener('change', (e) => S.place && setPlace({ ...S.place, x: +e.target.value }));
  $('py').addEventListener('change', (e) => S.place && setPlace({ ...S.place, y: +e.target.value }));
  $('pang').addEventListener('change', (e) => S.place && setPlace({ ...S.place, ang: +e.target.value }));
  $('pangR').addEventListener('input', (e) => S.place && setPlace({ ...S.place, ang: +e.target.value }));
  $('flip').addEventListener('click', () => S.place && setPlace({ ...S.place, ang: S.place.ang + 180 }));
  $('rotL').addEventListener('click', () => S.place && setPlace({ ...S.place, ang: S.place.ang - 90 }));
  $('rotR').addEventListener('click', () => S.place && setPlace({ ...S.place, ang: S.place.ang + 90 }));
  const nudge = (k) => {
    if (!S.place) return;
    const t = (S.place.ang * Math.PI) / 180;
    setPlace({ ...S.place, x: S.place.x - Math.sin(t) * 0.5 * k, y: S.place.y + Math.cos(t) * 0.5 * k });
  };
  $('nudgeM').addEventListener('click', () => nudge(-1));
  $('nudgeP').addEventListener('click', () => nudge(1));
  $('snap').addEventListener('click', () => {
    if (!S.place || !section) return;
    const s = snapToFace([S.place.x, S.place.y], section.faces);
    if (s) setPlace(s);
  });
  $('resetParams').addEventListener('click', () => { S.params = defaults(); syncParams(); update(); });

  let mode = 'place';
  $('modePlace').addEventListener('click', () => setMode('place'));
  $('modeFrame').addEventListener('click', () => setMode('frame'));
  function setMode(m) {
    mode = m;
    $('modePlace').classList.toggle('on', m === 'place');
    $('modeFrame').classList.toggle('on', m === 'frame');
    hint();
  }
  function hint() {
    if (!section) return ($('secHint').textContent = 'Carga un perfil para empezar.');
    $('secHint').textContent = mode === 'frame'
      ? 'Clic en una zona para añadirla o quitarla del marco (p. ej. poliamidas que el DXF no cierra). Gris = descartado.'
      : 'Clic: apoyar la placa en la cara exterior más cercana (el casquillo entra en el perfil) · arrastra el distanciador para moverlo · rueda: zoom · arrastra el fondo: desplazar · doble clic: encuadrar.';
  }

  // ---------------- sección 2D ----------------
  const svg = $('sec');
  function fitView() {
    const [x0, y0, x1, y1] = section.bounds;
    const m = Math.max(x1 - x0, y1 - y0) * 0.08 + 4;
    view = { x: x0 - m, y: -y1 - m, w: x1 - x0 + 2 * m, h: y1 - y0 + 2 * m };
  }
  function toWorld(ev) {
    const r = svg.getBoundingClientRect();
    const sx = view.w / r.width, sy = view.h / r.height, s = Math.max(sx, sy);
    const ox = view.x + (view.w - r.width * s) / 2, oy = view.y + (view.h - r.height * s) / 2;
    return [ox + (ev.clientX - r.left) * s, -(oy + (ev.clientY - r.top) * s)];
  }
  const pathOf = (R) => 'M' + R.map((q) => `${q[0].toFixed(3)},${(-q[1]).toFixed(3)}`).join('L') + 'Z';

  function draw2D() {
    if (!section) { svg.innerHTML = ''; return; }
    if (!view) fitView();
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    let h = '<g fill="none" stroke="#9a948f" stroke-opacity=".45" vector-effect="non-scaling-stroke">';
    for (const it of parsed.items) {
      if (!S.layerOff.includes(it.layer)) continue;
      h += `<polyline vector-effect="non-scaling-stroke" points="${it.pts.map((q) => `${(q[0] * S.units).toFixed(3)},${(-q[1] * S.units).toFixed(3)}`).join(' ')}"/>`;
    }
    h += '</g><g fill-rule="evenodd">';
    section.faces.forEach((f, i) => {
      const d = [f.P, ...f.holes].map(pathOf).join('');
      const on = f.on;
      h += `<path data-f="${i}" d="${d}" fill="${on ? '#b9bec4' : f.material ? '#d9d4cf' : 'transparent'}" fill-opacity="${on ? 1 : 0.5}" stroke="${on ? '#222' : '#aaa'}" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
    });
    h += '</g>';
    if (S.place && mech) {
      const { d, n, o } = mech;
      const P = (s, t) => `${(o[0] + d[0] * s + n[0] * t).toFixed(3)},${(-(o[1] + d[1] * s + n[1] * t)).toFixed(3)}`;
      for (const w of mech.drills) {
        const r = w.d / 2;
        h += `<path d="M${P(w.s0, -r)}L${P(w.s1, -r)}L${P(w.s1, r)}L${P(w.s0, r)}Z" fill="#EDD00E" fill-opacity="${w.centro ? 0.75 : 0.35}" stroke="#B8860B" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
      }
      h += '<g id="spacer" style="cursor:move">';
      for (const part of sectionOutlines(S.params)) {
        const op = part.part === 'husillo' ? '.4' : '.22';
        h += `<path d="M${part.pts.map(([s, t]) => P(s, t)).join('L')}Z" fill="#3e3e3e" fill-opacity="${op}" stroke="#3e3e3e" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`;
      }
      const sA = mech.ref.entrada - 6, sB = Math.max(mech.ref.salida, S.params.plateT + S.params.regMax) + 6;
      h += `<path d="M${P(sA, 0)}L${P(sB, 0)}" stroke="#1976d2" stroke-width="1" stroke-dasharray="8 3 2 3" vector-effect="non-scaling-stroke"/>`;
      h += `<circle cx="${o[0]}" cy="${-o[1]}" r="${Math.max(0.5, view.w / 160)}" fill="#EDD00E" stroke="#3e3e3e" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
      h += '</g>';
    }
    svg.innerHTML = h;
  }

  let drag = null;
  svg.addEventListener('pointerdown', (e) => {
    if (!section) return;
    svg.setPointerCapture(e.pointerId);
    const onSpacer = !!e.target.closest('#spacer');
    drag = { sx: e.clientX, sy: e.clientY, w0: toWorld(e), v0: { ...view }, onSpacer, moved: false, p0: S.place && { ...S.place } };
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 4) drag.moved = true;
    if (!drag.moved) return;
    if (drag.onSpacer && drag.p0 && mode === 'place') {
      const w = toWorld(e);
      setPlace({ ...drag.p0, x: drag.p0.x + w[0] - drag.w0[0], y: drag.p0.y + w[1] - drag.w0[1] });
    } else {
      const r = svg.getBoundingClientRect();
      const s = Math.max(view.w / r.width, view.h / r.height);
      view.x = drag.v0.x - (e.clientX - drag.sx) * s;
      view.y = drag.v0.y - (e.clientY - drag.sy) * s;
      svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    }
  });
  svg.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.moved) return;
    const w = toWorld(e);
    if (mode === 'frame') {
      // la zona más pequeña que contiene el punto
      const f = section.faces.find((g) => inPoly(w, g.P) && !g.holes.some((h) => inPoly(w, h))); // caras ordenadas de menor a mayor
      if (f) { f.on = !f.on; saveFaces(); three?.resetFit(); update(true); }
    } else {
      const s = snapToFace(w, section.faces);
      if (s) setPlace(s);
    }
  });
  svg.addEventListener('wheel', (e) => {
    if (!view) return;
    e.preventDefault();
    const k = Math.exp(e.deltaY * 0.0015);
    const [wx, wyN] = toWorld(e), wy = -wyN;
    view.x = wx - (wx - view.x) * k; view.y = wy - (wy - view.y) * k; view.w *= k; view.h *= k;
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
  }, { passive: false });
  svg.addEventListener('dblclick', () => { if (section) { fitView(); draw2D(); } });

  // ---------------- cálculo + render ----------------
  let t3 = 0;
  function refresh3D(profileToo) {
    if (!three || !section) return;
    three.updateSpacer(S.place, S.params, section.bounds);
    clearTimeout(t3);
    t3 = setTimeout(() => three.updateProfile(section.faces, S.place, S.params, section.bounds), profileToo ? 0 : 250);
  }

  function update(profileToo) {
    // husillo y carrera: siempre los máximos que permite el perfil donde está colocado
    if (section && S.place) {
      const a = ajustePerfil(S.place, S.params, section.faces);
      if (a && (a.husL !== S.params.husL || a.regMax !== S.params.regMax)) {
        S.params = clampParams({ ...S.params, husL: a.husL, regMax: a.regMax });
        syncParams();
      }
    }
    if (section && S.place) mech = machining(S.place, S.params, section.faces, section.bounds);
    else mech = null;
    if (S.place) {
      for (const [id, v] of [['px', S.place.x], ['py', S.place.y], ['pang', S.place.ang]]) if (document.activeElement !== $(id)) $(id).value = +v.toFixed(2);
      $('pangR').value = S.place.ang;
    }
    draw2D();
    hint();
    renderMech();
    renderPrice();
    refresh3D(profileToo);
    persist();
  }

  function renderMech() {
    const tb = $('drills').tBodies[0];
    const ready = !!mech;
    ['dlDXF', 'dlSVG', 'dlProfile', 'addCart'].forEach((id) => ($(id).disabled = !ready));
    if (!mech) { tb.innerHTML = ''; $('warn').hidden = true; $('refs').textContent = ''; return; }
    tb.innerHTML = mech.drills
      .map((w, i) => `<tr class="${w.centro ? '' : 'roce'}"><td>T${i + 1}</td><td>${esc(w.tramo)}${w.centro ? '' : ' (roce)'}</td><td class="num">Ø ${fmt(w.d)}</td><td class="num">${fmt(w.s0)}</td><td class="num">${fmt(w.s1)}</td><td class="num">${fmt(w.grosor)} mm</td></tr>`)
      .join('') || '<tr><td colspan="6">El distanciador no cruza ninguna pared.</td></tr>';
    $('warn').hidden = !mech.warnings.length;
    $('warn').innerHTML = mech.warnings.map((w) => `<p>${esc(w)}</p>`).join('');
    const r = mech.ref;
    $('refs').textContent = `Eje a ${fmt(r.desdeLadoA)} mm del lado A y ${fmt(r.desdeLadoB)} mm del lado B (cara de ${fmt(r.anchoCara)} mm). s = distancia sobre el eje desde la cara de apoyo de la placa (+ hacia la obra, − dentro del perfil). Entre el marco y la obra quedan ${fmt(r.sobresale)} mm (placa + regulación actual).`;
  }

  // ---------------- precio y carrito ----------------
  // La tarifa se lee del Worker; mientras no se lea (o fuera de aislantech.es) se muestra la
  // orientativa y no se puede pagar.
  let tarifa = CONFIG.tarifaOrientativa, tarifaReal = false;
  cargarTarifa()
    .then((t) => { tarifa = t; tarifaReal = true; $('tarifaMsg').hidden = true; renderPrice(); })
    .catch((e) => {
      console.warn('Tarifa no disponible:', e);
      $('tarifaMsg').hidden = false;
      $('tarifaMsg').innerHTML = '<b>Precios orientativos.</b> No se ha podido leer la tarifa actual, así que el pago está desactivado. Recarga la página; si sigue igual, escríbenos a info@aislantech.es.';
      renderCart();
    });
  const itemsCarrito = () => S.cart.map((c) => ({ params: c.config.params, pack: c.config.pedido }));

  // Precio de la configuración actual tal como quedaría al añadirla al carrito (la manipulación y el
  // envío del pedido se reparten entre todas las piezas, así que depende de lo que ya haya en él).
  function renderPrice() {
    // el precio de una línea no depende de las demás: se calcula sola
    const r = pedidoDist([{ params: S.params, pack: S.pedido }], tarifa);
    const l = r.error ? r : r.lineas[0];
    $('unitPrice').textContent = l.error ? '–' : eur(l.precioUnitario);
    $('unitInfo').innerHTML = l.error ? 'por distanciador' : `por distanciador <span class="nocaps">(${fmt(l.gramos)} g)</span>`;
    $('qty').textContent = l.error ? '–' : l.cantidad;
    $('linePrice').textContent = l.error ? '–' : eur(l.subtotal);
    renderCart();
  }
  const lineasCarrito = () => {
    const r = pedidoDist(itemsCarrito(), tarifa);
    return S.cart.map((c, i) => ({ c, l: r.error ? { error: r.error } : r.lineas[i] }));
  };
  function renderCart() {
    const ls = lineasCarrito();
    const tb = $('cart').tBodies[0];
    tb.innerHTML = ls
      .map(({ c, l }, i) => `<tr><td>${esc(c.label)}</td><td class="num">${l.error ? '–' : l.cantidad}</td><td class="num">${l.error ? '–' : eur(l.subtotal)}</td><td><button type="button" data-del="${i}" aria-label="Quitar">Quitar</button></td></tr>`)
      .join('') || '<tr><td colspan="4" class="muted">El carrito está vacío.</td></tr>';
    const t = totalesDist(ls.map(({ l }) => (l.error ? 0 : l.subtotal)));
    $('tBase').textContent = eur(t.baseImponible);
    $('tIva').textContent = eur(t.iva);
    $('cartTotal').textContent = eur(t.total);
    $('pay').disabled = !S.cart.length || !tarifaReal;
  }
  $('cart').addEventListener('click', (e) => {
    const i = e.target.dataset?.del;
    if (i !== undefined) { S.cart.splice(+i, 1); renderCart(); persist(); }
  });
  $('addCart').addEventListener('click', () => {
    if (!mech) return;
    const p = S.params;
    const plan = buildPlan({ ...S, faces: section.faces }, mech);
    const id = 'L' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
    S.cart.push({
      id,
      label: `Casquillo Ø${fmt(p.tubeD)}×${fmt(p.tubeL)} · placa ${fmt(p.plateL, 0)}×${fmt(p.plateW)}×${fmt(p.plateT)} · ${S.fileName || 'perfil'} · ${PACKS_DIST[S.pedido.pack].texto} × ${S.pedido.packs}`,
      config: { params: { ...p }, place: { ...S.place }, pedido: { ...S.pedido }, perfil: S.fileName, units: S.units },
      plano: plan.rows,
      dxf: toDXF(plan), // el plano que se fabrica: se envía con el pedido
    });
    renderCart(); persist();
    $('payMsg').textContent = 'Añadido. El plano de mecanizado queda guardado con la línea del pedido.';
  });

  // datos del cliente
  const CAMPOS = ['nombre', 'email', 'telefono', 'direccion', 'cp', 'facturacion'];
  for (const k of CAMPOS) $('c_' + k).addEventListener('input', (e) => { S.cliente[k] = e.target.value; persist(); });
  $('condLink').href = CONFIG.condicionesUrl;

  const esCPPeninsular = (cp) => /^\d{5}$/.test(cp) && +cp.slice(0, 2) >= 1 && +cp.slice(0, 2) <= 50 && ![7, 35, 38].includes(+cp.slice(0, 2));
  let enviando = false;
  $('pay').addEventListener('click', async () => {
    if (enviando) return;
    const msg = (t) => ($('payMsg').textContent = t);
    if (!tarifaReal) return msg('No se ha podido leer la tarifa: recarga la página.');
    const c = Object.fromEntries(CAMPOS.map((k) => [k, String(S.cliente[k] || '').trim()]));
    if (!c.nombre || !c.telefono || !c.direccion) return msg('Completa nombre, email, teléfono y dirección de entrega.');
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return msg('El email no es válido.');
    if (!esCPPeninsular(c.cp)) return msg('Solo enviamos a España peninsular: revisa el código postal (no Baleares, Canarias, Ceuta ni Melilla).');
    if (!$('acepto').checked) return msg('Debes aceptar las condiciones de contratación.');
    const ls = lineasCarrito();
    if (ls.some(({ c: x }) => !x.dxf || !x.id)) return msg('Hay líneas añadidas con una versión anterior sin plano: quítalas y vuelve a añadirlas.');
    if (ls.some(({ l }) => l.error)) return msg('Hay una línea con una cantidad de piezas no válida: revísala.');

    const t = totalesDist(ls.map(({ l }) => l.subtotal));
    const fd = new FormData();
    fd.append('items', JSON.stringify(ls.map(({ c: x, l }) => ({
      id: x.id, descripcion: x.label, perfil: x.config.perfil || '', params: x.config.params, pack: x.config.pedido, place: x.config.place,
      cantidad: l.cantidad, subtotal: l.subtotal.toFixed(2),
    }))));
    fd.append('cliente', JSON.stringify({
      nombre: c.nombre, email: c.email, telefono: c.telefono,
      direccion: `${c.direccion}, ${c.cp}`, codigoPostal: c.cp,
      facturacion: c.facturacion, aceptaCondiciones: true,
      versionCondiciones: CONFIG.condicionesVersion, fechaAceptacion: new Date().toISOString(),
    }));
    fd.append('entrega', 'envio'); // siempre envío, incluido en el precio de las piezas
    for (const k of ['subtotal', 'portes', 'baseImponible', 'iva', 'total']) fd.append(k, t[k].toFixed(2));
    enviando = true; $('pay').disabled = true;
    msg('Preparando las piezas y el pago seguro…');
    try {
      // plano de mecanizado (DXF) y piezas para imprimir con la rosca (STL) de cada línea, para el taller
      const { piezasSTL } = await import('./stl.js?v=20261226c');
      for (const { c: x } of ls) {
        const base = String(x.config.perfil || 'perfil').replace(/\.dxf$/i, '').replace(/[^\w\-]+/g, '_').slice(0, 60);
        fd.append('plano', new Blob([x.dxf], { type: 'application/dxf' }), `${x.id}_mecanizado_${base}.dxf`);
        const { stl } = piezasSTL(clampParams({ ...defaults(), ...x.config.params }), `Aislantech distanciador ${x.id}`);
        fd.append('stl', new Blob([stl], { type: 'model/stl' }), `${x.id}_piezas_${base}.stl`);
      }
      const r = await fetch(CONFIG.worker + '/api/order-distanciadores', { method: 'POST', body: fd });
      const html = await r.text();
      if (!r.ok) throw new Error(html || `Error del servidor (${r.status})`);
      const box = document.createElement('div');
      box.hidden = true;
      box.innerHTML = html; // formulario firmado de Redsys (los <script> de innerHTML no se ejecutan)
      document.body.appendChild(box);
      const form = box.querySelector('form');
      if (!form) { box.remove(); throw new Error('respuesta sin formulario de pago'); }
      msg('Redirigiendo a la pasarela de pago…');
      form.submit();
    } catch (e) {
      msg('No se ha podido iniciar el pago: ' + e.message + ' Si el problema continúa, escríbenos a info@aislantech.es.');
      enviando = false; $('pay').disabled = false;
    }
  });

  // ---------------- descargas ----------------
  const base = () => (S.fileName || 'perfil').replace(/\.dxf$/i, '').replace(/[^\w\-]+/g, '_');
  async function doSave(files, zipName) {
    $('dlMsg').textContent = 'Generando…';
    try { const n = await saveFiles(files, zipName); $('dlMsg').textContent = 'Descargado: ' + n; } catch (e) { $('dlMsg').textContent = e.message; }
  }
  $('dlDXF').addEventListener('click', () => {
    const plan = buildPlan({ ...S, faces: section.faces }, mech);
    // Fuera de Claude se descarga el .dxf; dentro, un ZIP con DXF + SVG.
    const files = [{ name: `mecanizado_${base()}.dxf`, data: toDXF(plan), mime: 'application/dxf' }];
    if (window.claude?.use) files.push({ name: `mecanizado_${base()}.svg`, data: toSVG(plan) });
    doSave(files, `mecanizado_${base()}.zip`);
  });
  $('dlSVG').addEventListener('click', () => {
    const plan = buildPlan({ ...S, faces: section.faces }, mech);
    doSave([{ name: `mecanizado_${base()}.svg`, data: toSVG(plan), mime: 'image/svg+xml' }], `mecanizado_${base()}.zip`);
  });
  $('dlProfile').addEventListener('click', () => {
    const prims = section.faces.filter((f) => f.on).flatMap((f) => [f.P, ...f.holes].map((R) => ({ layer: 'PERFIL', type: 'poly', pts: R, closed: true })));
    doSave([{ name: `perfil_limpio_${base()}.dxf`, data: toDXF({ prims }), mime: 'application/dxf' }], `perfil_limpio_${base()}.zip`);
  });

  $('toggleGhost').addEventListener('click', (e) => { if (three) e.target.classList.toggle('on', three.toggleGhost()); });
  $('fit3d').addEventListener('click', () => section && three?.refit(section.bounds));
  // Sin perfil cargado (o sin 3D) los botones de la vista 3D no tienen nada que hacer: se avisa
  const aviso3D = () => {
    const t = !three ? 'La vista 3D no está disponible en este navegador.' : 'Carga primero el DXF de tu perfil (arriba, «Perfil de marco») para ver el distanciador en 3D.';
    $('simInfo').hidden = false; $('simInfo').textContent = t;
  };
  $('toggleFrame').addEventListener('click', (e) => {
    if (!three || !section || !S.place) return aviso3D();
    const oculto = three.toggleFrame();
    e.target.classList.toggle('on', oculto);
    e.target.textContent = oculto ? 'Mostrar marco' : 'Ocultar marco';
  });
  // Simulación: gira el husillo (paso 2 mm por vuelta) de 0 a la carrera máxima y vuelve
  $('simReg').addEventListener('click', (e) => {
    if (!three || !section || !S.place) return aviso3D();
    const on = !e.target.classList.contains('on');
    e.target.classList.toggle('on', on);
    e.target.textContent = on ? 'Parar simulación' : 'Simular regulación';
    $('simInfo').hidden = !on;
    three.simulate(on, (reg, v) => { $('simInfo').textContent = `Regulación ${fmt(reg)} de ${fmt(S.params.regMax)} mm · ${fmt(v)} vueltas de llave Allen ${fmt(S.params.hexAF)}`; }, S.params.reg);
  });

  // ---------------- arranque ----------------
  function start(data) {
    let saved = data && Object.keys(data).length ? data : null;
    if (!saved) try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch {}
    if (saved) {
      Object.assign(S, saved);
      S.params = clampParams({ ...defaults(), ...saved.params });
      S.pedido = limitarPackDist(saved.pedido);
      // las líneas guardadas con el modelo anterior (base redonda + cabeza) ya no valen
      S.cart = Array.isArray(saved.cart) ? saved.cart.filter((c) => c?.config?.params && 'tubeD' in c.config.params && c.config.pedido) : [];
      S.cliente = { ...{ nombre: '', email: '', telefono: '', direccion: '', cp: '', facturacion: '' }, ...(saved.cliente || {}) };
      if (saved.email && !S.cliente.email) S.cliente.email = saved.email; // versión anterior
      delete S.email;
    }
    renderParams();
    syncPedido();
    for (const k of CAMPOS) $('c_' + k).value = S.cliente[k] || '';
    setMode('place');
    if (S.dxfText) rebuild(false);
    else update();
  }
  const hot = window.claude?.hot;
  hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
}
