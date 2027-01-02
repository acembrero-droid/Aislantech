// ============================================================================
//  Worker Aislantech – Pedidos de perfiles de EPS grafitado + pago Redsys
//  Versión 2026-11
//
//  Cambios respecto a la versión anterior:
//   - El PRECIO SE RECALCULA EN EL SERVIDOR a partir de los DXF para detectar
//     manipulaciones (margen 0,5 % / 0,10 €); se cobra el importe mostrado, con IVA 21 %.
//   - Validación de datos del cliente, código postal peninsular, aceptación de
//     condiciones, límites de tamaño y número de archivos.
//   - Notificación Redsys: firma en Base64 URL-safe, comparación en tiempo
//     constante, códigos 0000-0099 como pago autorizado, comprobación del
//     importe e idempotencia (no duplica emails).
//   - Email de confirmación al CLIENTE con condiciones en PDF adjuntas
//     (art. 98.7 TRLGDCU) + email interno con enlaces de descarga firmados.
//   - Descargas de DXF protegidas con token (antes eran públicas).
//   - DXF de pedidos no pagados en "pendientes/" (se borran si el pago falla;
//     configurar regla de ciclo de vida en R2 para los abandonados).
//
//  Variables / bindings necesarios (los mismos que antes):
//   REDSYS_MERCHANT_CODE, REDSYS_SECRET_KEY, REDSYS_TERMINAL, REDSYS_URL,
//   WORKER_URL, FRONTEND_URL, EMAIL_TO, RESEND_API_KEY, BUCKET (R2), ORDERS (KV)
//  Opcional (recomendado): DOWNLOAD_SECRET (secreto para firmar descargas)
//
//  IMPORTANTE: el bloque "CÁLCULO DE PRECIOS" es una copia exacta del código
//  de presupuesto-eps-grafitado.html. Si cambias precios o el algoritmo en la
//  web, cámbialo también aquí (o el Worker rechazará los pedidos con 409).
//  Los importes cobrados son los mostrados en la web (validados contra el recálculo).
// ============================================================================

import { createCipheriv, createHash, createHmac, timingSafeEqual } from 'node:crypto';
// Cálculo del cajón túnel: el mismo código que la web, empaquetado (node worker/cajon/empaquetar.mjs)
import { tarifaCajon, lineaCajon, totalesPedido as totalesCajon, ENTREGAS_CAJON, ENTREGAS_PAGO_ONLINE, problemaEntrega, cotizarCajon, dxfCajon, opcionesCajon, presupuestoCajon, presupuestoDeObjetos, catalogoCajon } from './cajon-precio.mjs';

// ---------------------------------------------------------------------------
//  Configuración comercial
// ---------------------------------------------------------------------------
const VERSION_WORKER = '2027-01-01d';
const IVA = 0.21;
const MAX_ARCHIVOS = 20;
const MAX_FILE_SIZE = 1024 * 1024; // 1 MB por DXF (igual que la web)
const MAX_STL_SIZE = 20 * 1024 * 1024; // STL de las piezas de un distanciador (binario: ~3 MB el normal, ~14 MB el mayor posible)
const MAX_ADJUNTOS_EMAIL = 30 * 1024 * 1024; // Resend admite 40 MB por email: lo que pase va solo con enlace
const MAX_LINEAS = 50;
const MAX_CANTIDAD = 10000;
const TTL_PENDIENTE_S = 3 * 24 * 3600;   // pedidos sin pagar: se borran de KV a los 3 días
const TTL_FALLIDO_S = 30 * 24 * 3600;    // pedidos con pago denegado: 30 días
// Margen admitido entre el precio de la web y el recalculado en el servidor.
// Navegador y servidor pueden diferir en el último decimal de sin/cos (V8 con
// distintas librerías matemáticas) y eso puede mover un céntimo el precio de
// perfiles con arcos. Se cobra SIEMPRE el importe mostrado al cliente; el
// recálculo solo sirve para detectar manipulaciones.
const MARGEN_PRECIO = (importe) => Math.max(0.10, Math.abs(importe) * 0.005);
const ORIGENES_PERMITIDOS = ['https://aislantech.es', 'https://www.aislantech.es'];

const EMPRESA = {
  nombre: 'Aislantes Técnicos del Mediterraneo S.L.',
  nif: 'B27624477',
  domicilio: "Carrer Santa Teresa, 14 Fase A 1, 08393 Caldes d'Estrac (Barcelona)",
  registro: 'Registro Mercantil de Barcelona, Hoja B-599241',
  email: 'info@aislantech.es',
  telefono: '623 976 341',
  web: 'https://www.aislantech.es',
};
const FROM = 'Aislantech <pedidos@aislantech.es>';
const URL_CONDICIONES_PDF = 'https://www.aislantech.es/condiciones-contratacion.pdf';
const URL_CONDICIONES = 'https://www.aislantech.es/condiciones-contratacion.html';
// Variante de las condiciones para los distanciadores (impresos en 3D en PETG-CF)
const URL_CONDICIONES_DIST_PDF = 'https://www.aislantech.es/condiciones-distanciadores.pdf';
const URL_CONDICIONES_DIST = 'https://www.aislantech.es/condiciones-distanciadores.html';
const URL_PRIVACIDAD = 'https://www.aislantech.es/politica-privacidad.html';
const PLAZO_ENTREGA = 'de 3 a 5 días laborables desde la confirmación del pago (máximo 2 semanas) para material en stock';
// Cajón túnel: se fabrica a medida (condiciones de contratación, apartado 12)
const PLAZO_CAJON = '2 semanas desde la confirmación del pago';
const plazoDe = (order) => (order.tipo === 'cajon' ? PLAZO_CAJON : PLAZO_ENTREGA);
const avisoPlazo = (order) => (order.tipo === 'cajon'
  ? 'Si por algún motivo no pudiéramos cumplirlo, te avisaremos por email del nuevo plazo antes de fabricar.'
  : 'Si el material no estuviera en stock, te avisaremos por email del plazo antes de fabricar.');

// ============================================================================
//  CÁLCULO DE PRECIOS (copia de presupuesto-eps-grafitado.html)
// ============================================================================
const LONGITUD_MM = 2000;
// Los PRECIOS ya no están aquí: se editan en el panel /admin y se guardan en KV.
// Estos son solo los valores iniciales (los que había antes del panel).
const MARGEN = 5;
const BLOQUE_MAX_ANCHO = 1200;
const BLOQUE_MAX_ALTO = 1000;
const TOLERANCIA_DISCRET = 0.2;
const TOLERANCIA_SIMPLIFICA = 0.3;
const MIN_DIST = 0.01;

// ===================== INICIO BLOQUE IMPORTACIÓN DXF =====================
// Este bloque es IDÉNTICO en presupuesto-eps-grafitado.html y en worker/worker.js.
// Si se cambia en uno, hay que copiarlo en el otro (worker/test-dxf.mjs lo comprueba).
//
// Reglas: el DXF debe contener UN ÚNICO contorno cerrado, sin nada dentro ni
// al lado (ni agujeros, ni otras figuras, ni líneas sueltas, ni bloques).
// Textos, cotas, rayados y puntos se ignoran.
// Devuelve { puntos } si es válido, o { error: 'mensaje para el cliente' }.

const DXF_TIPOS_GEOMETRIA = ['LINE', 'ARC', 'CIRCLE', 'LWPOLYLINE', 'POLYLINE', 'ELLIPSE', 'SPLINE'];
const DXF_TIPOS_IGNORADOS = ['TEXT', 'MTEXT', 'DIMENSION', 'ATTRIB', 'ATTDEF', 'POINT', 'HATCH', 'LEADER',
  'MLEADER', 'MULTILEADER', 'VIEWPORT', 'XLINE', 'RAY', 'SOLID', 'WIPEOUT', 'IMAGE', 'TOLERANCE',
  'VERTEX', 'SEQEND', 'ACAD_TABLE', 'TABLE', 'OLE2FRAME', 'ARC_DIMENSION', 'LARGE_RADIAL_DIMENSION'];
const DXF_MAX_PUNTOS_CURVA = 4000;

// --- Lectura del archivo: lista de entidades crudas de la sección ENTITIES ---
function dxfLeerEntidades(texto) {
  const lines = String(texto).split(/\r?\n/);
  let i = 0, encontrada = false;
  while (i < lines.length - 3) {
    if (lines[i].trim() === '0' && lines[i + 1].trim() === 'SECTION' &&
        lines[i + 2].trim() === '2' && lines[i + 3].trim() === 'ENTITIES') { i += 4; encontrada = true; break; }
    i++;
  }
  if (!encontrada) return null;
  const ents = [];
  let cur = null;
  while (i < lines.length - 1) {
    const code = parseInt(lines[i].trim(), 10);
    const value = lines[i + 1].trim();
    i += 2;
    if (isNaN(code)) continue;
    if (code === 0) {
      if (cur) ents.push(cur);
      if (value === 'ENDSEC' || value === 'EOF') { cur = null; break; }
      cur = { type: value.toUpperCase(), pairs: [] };
    } else if (cur) cur.pairs.push([code, value]);
  }
  if (cur) ents.push(cur);
  return ents;
}

const dxfNum = (pairs, code, def) => {
  for (const [c, v] of pairs) if (c === code) { const n = parseFloat(v); return isNaN(n) ? def : n; }
  return def;
};
const dxfTodos = (pairs, code) => pairs.filter(([c]) => c === code).map(([, v]) => parseFloat(v));

// Arco por "bulge" (tramos curvos de polilínea) → puntos
function dxfBulgeAPuntos(p1, p2, bulge) {
  if (Math.abs(bulge) < 1e-12) return [p1, p2];
  const dx = p2.x - p1.x, dy = p2.y - p1.y;
  const cuerda = Math.hypot(dx, dy);
  if (cuerda < 1e-12) return [p1, p2];
  const theta = 4 * Math.atan(bulge);
  const radio = cuerda / (2 * Math.sin(Math.abs(theta) / 2));
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  const d = (cuerda / 2) / Math.tan(theta / 2);
  const cx = mx - d * dy / cuerda, cy = my + d * dx / cuerda;
  const a0 = Math.atan2(p1.y - cy, p1.x - cx);
  const pasos = Math.min(DXF_MAX_PUNTOS_CURVA, Math.max(2, Math.ceil(Math.abs(theta) * radio / TOLERANCIA_DISCRET)));
  const pts = [p1];
  for (let k = 1; k < pasos; k++) {
    const a = a0 + theta * k / pasos;
    pts.push({ x: cx + radio * Math.cos(a), y: cy + radio * Math.sin(a) });
  }
  pts.push(p2);
  return pts;
}

function dxfArcoAPuntos(cx, cy, r, a0, barrido) {
  const pasos = Math.min(DXF_MAX_PUNTOS_CURVA, Math.max(8, Math.ceil(Math.abs(barrido) * r / TOLERANCIA_DISCRET)));
  const pts = [];
  for (let k = 0; k <= pasos; k++) {
    const a = a0 + barrido * k / pasos;
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  }
  return pts;
}

// B-spline (racional) por el algoritmo de De Boor
function dxfSplineAPuntos(pairs) {
  const grado = Math.round(dxfNum(pairs, 71, 3));
  const nudos = dxfTodos(pairs, 40);
  const pesos = dxfTodos(pairs, 41);
  const ctrl = [], ajuste = [];
  let ultimo = null;
  for (const [c, v] of pairs) {
    if (c === 10) { ultimo = { x: parseFloat(v), y: 0 }; ctrl.push(ultimo); }
    else if (c === 20 && ultimo) ultimo.y = parseFloat(v);
  }
  ultimo = null;
  for (const [c, v] of pairs) {
    if (c === 11) { ultimo = { x: parseFloat(v), y: 0 }; ajuste.push(ultimo); }
    else if (c === 21 && ultimo) ultimo.y = parseFloat(v);
  }
  const n = ctrl.length;
  if (n < grado + 1 || nudos.length !== n + grado + 1) {
    return ajuste.length >= 2 ? ajuste : null; // sin datos válidos: usar puntos de ajuste si los hay
  }
  const w = pesos.length === n ? pesos : ctrl.map(() => 1);
  const t0 = nudos[grado], t1 = nudos[n];
  let largo = 0;
  for (let k = 1; k < n; k++) largo += Math.hypot(ctrl[k].x - ctrl[k - 1].x, ctrl[k].y - ctrl[k - 1].y);
  const pasos = Math.min(DXF_MAX_PUNTOS_CURVA, Math.max(16, Math.ceil(largo / TOLERANCIA_DISCRET)));
  const pts = [];
  for (let s = 0; s <= pasos; s++) {
    const t = s === pasos ? t1 : t0 + (t1 - t0) * s / pasos;
    let k = grado;
    while (k < n - 1 && t >= nudos[k + 1]) k++;
    const d = [];
    for (let j = 0; j <= grado; j++) {
      const P = ctrl[k - grado + j], wj = w[k - grado + j];
      d.push({ x: P.x * wj, y: P.y * wj, w: wj });
    }
    for (let r = 1; r <= grado; r++) {
      for (let j = grado; j >= r; j--) {
        const idx = k - grado + j;
        const den = nudos[idx + grado - r + 1] - nudos[idx];
        const a = den === 0 ? 0 : (t - nudos[idx]) / den;
        d[j] = { x: (1 - a) * d[j - 1].x + a * d[j].x, y: (1 - a) * d[j - 1].y + a * d[j].y, w: (1 - a) * d[j - 1].w + a * d[j].w };
      }
    }
    pts.push({ x: d[grado].x / d[grado].w, y: d[grado].y / d[grado].w });
  }
  return pts;
}

// Convierte las entidades en "tramos" (listas de puntos). Devuelve { tramos } o { error }.
function dxfEntidadesATramos(ents) {
  const tramos = [];
  const noAdmitidos = new Set();
  let i = 0;
  while (i < ents.length) {
    const e = ents[i];
    const p = e.pairs;
    if (dxfNum(p, 67, 0) === 1) { i++; continue; } // espacio papel: se ignora
    const espejo = dxfNum(p, 230, 1) < 0 ? -1 : 1;  // extrusión -Z (pieza en espejo): x → -x
    if (e.type === 'INSERT') return { error: 'El DXF contiene bloques. Descompón (explota) los bloques en tu programa de CAD y vuelve a exportarlo.' };

    if (e.type === 'LWPOLYLINE' || e.type === 'POLYLINE') {
      const cerrada = (Math.round(dxfNum(p, 70, 0)) & 1) === 1;
      const vs = [];
      if (e.type === 'LWPOLYLINE') {
        let v = null;
        for (const [c, val] of p) {
          if (c === 10) { v = { x: espejo * parseFloat(val), y: 0, bulge: 0 }; vs.push(v); }
          else if (c === 20 && v) v.y = parseFloat(val);
          else if (c === 42 && v) v.bulge = espejo * parseFloat(val);
        }
        i++;
      } else {
        let k = i + 1;
        while (k < ents.length && ents[k].type === 'VERTEX') {
          const q = ents[k].pairs;
          vs.push({ x: espejo * dxfNum(q, 10, 0), y: dxfNum(q, 20, 0), bulge: espejo * dxfNum(q, 42, 0) });
          k++;
        }
        if (k < ents.length && ents[k].type === 'SEQEND') k++;
        i = k;
      }
      if (vs.some(v => !isFinite(v.x) || !isFinite(v.y))) return { error: 'El DXF tiene coordenadas no válidas.' };
      if (vs.length < 2) continue;
      const nTramos = cerrada ? vs.length : vs.length - 1;
      const pts = [{ x: vs[0].x, y: vs[0].y }];
      for (let k = 0; k < nTramos; k++) {
        const a = vs[k], b = vs[(k + 1) % vs.length];
        pts.push(...dxfBulgeAPuntos({ x: a.x, y: a.y }, { x: b.x, y: b.y }, a.bulge).slice(1));
      }
      tramos.push(pts);
      continue;
    }

    if (e.type === 'LINE') {
      const a = { x: espejo * dxfNum(p, 10, NaN), y: dxfNum(p, 20, NaN) };
      const b = { x: espejo * dxfNum(p, 11, NaN), y: dxfNum(p, 21, NaN) };
      if (![a.x, a.y, b.x, b.y].every(isFinite)) return { error: 'El DXF tiene líneas no válidas.' };
      tramos.push([a, b]);
    } else if (e.type === 'CIRCLE' || e.type === 'ARC') {
      const cx = espejo * dxfNum(p, 10, NaN), cy = dxfNum(p, 20, NaN), r = dxfNum(p, 40, NaN);
      if (![cx, cy, r].every(isFinite) || r <= 0) return { error: 'El DXF tiene arcos o círculos no válidos.' };
      if (e.type === 'CIRCLE') {
        const pts = dxfArcoAPuntos(cx, cy, r, 0, 2 * Math.PI);
        pts[pts.length - 1] = pts[0];
        tramos.push(pts);
      } else {
        let a0 = dxfNum(p, 50, 0) * Math.PI / 180, a1 = dxfNum(p, 51, 0) * Math.PI / 180;
        let barrido = a1 - a0;
        while (barrido <= 0) barrido += 2 * Math.PI;
        if (espejo < 0) { a0 = Math.PI - a0; barrido = -barrido; }
        tramos.push(dxfArcoAPuntos(cx, cy, r, a0, barrido));
      }
    } else if (e.type === 'ELLIPSE') {
      const cx = dxfNum(p, 10, NaN), cy = dxfNum(p, 20, NaN);
      const mx = dxfNum(p, 11, NaN), my = dxfNum(p, 21, NaN), ratio = dxfNum(p, 40, 1);
      let t0 = dxfNum(p, 41, 0), t1 = dxfNum(p, 42, 2 * Math.PI);
      if (![cx, cy, mx, my, ratio].every(isFinite)) return { error: 'El DXF tiene elipses no válidas.' };
      while (t1 <= t0) t1 += 2 * Math.PI;
      const ez = espejo; // eje menor = extrusión × eje mayor
      const nx = -ez * my * ratio, ny = ez * mx * ratio;
      const largo = Math.hypot(mx, my) * (t1 - t0);
      const pasos = Math.min(DXF_MAX_PUNTOS_CURVA, Math.max(16, Math.ceil(largo / TOLERANCIA_DISCRET)));
      const pts = [];
      for (let k = 0; k <= pasos; k++) {
        const t = t0 + (t1 - t0) * k / pasos;
        pts.push({ x: cx + mx * Math.cos(t) + nx * Math.sin(t), y: cy + my * Math.cos(t) + ny * Math.sin(t) });
      }
      tramos.push(pts);
    } else if (e.type === 'SPLINE') {
      const pts = dxfSplineAPuntos(p);
      if (!pts) return { error: 'El DXF tiene una curva spline que no se puede leer. Conviértela a polilínea en tu programa de CAD.' };
      if ((Math.round(dxfNum(p, 70, 0)) & 1) === 1 && pts.length > 2) pts.push(pts[0]);
      tramos.push(pts);
    } else if (!DXF_TIPOS_IGNORADOS.includes(e.type)) {
      noAdmitidos.add(e.type);
    }
    i++;
  }
  if (noAdmitidos.size) return { error: `El DXF contiene elementos no admitidos (${[...noAdmitidos].join(', ')}). Usa solo líneas, arcos, círculos o polilíneas.` };
  return { tramos };
}

// Une los tramos por sus extremos y comprueba que forman UN ÚNICO contorno cerrado.
function dxfFormarContornos(tramos, tol) {
  const nodos = [];            // {x, y}
  const rejilla = new Map();   // celda → índices de nodos
  const celda = Math.max(tol, 1e-6);
  const nodoDe = (pt) => {
    const gx = Math.floor(pt.x / celda), gy = Math.floor(pt.y / celda);
    let mejor = -1, mejorD = Infinity;
    for (let ix = gx - 1; ix <= gx + 1; ix++) for (let iy = gy - 1; iy <= gy + 1; iy++) {
      for (const idx of rejilla.get(ix + ',' + iy) || []) {
        const d = Math.hypot(nodos[idx].x - pt.x, nodos[idx].y - pt.y);
        if (d <= tol && d < mejorD) { mejor = idx; mejorD = d; }
      }
    }
    if (mejor >= 0) return mejor;
    nodos.push({ x: pt.x, y: pt.y });
    const key = gx + ',' + gy;
    if (!rejilla.has(key)) rejilla.set(key, []);
    rejilla.get(key).push(nodos.length - 1);
    return nodos.length - 1;
  };
  const longitud = (pts) => { let L = 0; for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y); return L; };

  // Aristas (sin tramos de longitud nula ni duplicados exactos superpuestos)
  const aristas = [];
  const porPar = new Map(); // "a-b" → aristas entre esos dos nodos (para detectar duplicados)
  for (const pts of tramos) {
    const L = longitud(pts);
    if (L <= tol) continue;
    const a = nodoDe(pts[0]), b = nodoDe(pts[pts.length - 1]);
    if (a === b && pts.length < 3) continue;
    const medio = dxfPuntoMedio(pts, L);
    const par = a < b ? a + '-' + b : b + '-' + a;
    const previas = porPar.get(par) || [];
    const duplicada = previas.some(e => Math.abs(e.L - L) <= Math.max(tol, 0.01) &&
      Math.hypot(e.medio.x - medio.x, e.medio.y - medio.y) <= Math.max(tol, 0.05));
    if (duplicada) continue;
    const arista = { a, b, pts, L, medio };
    aristas.push(arista);
    previas.push(arista);
    porPar.set(par, previas);
  }
  if (aristas.length === 0) return { error: 'El DXF no contiene ninguna figura.' };

  const grado = new Array(nodos.length).fill(0);
  const adj = nodos.map(() => []);
  aristas.forEach((e, idx) => { grado[e.a]++; grado[e.b]++; adj[e.a].push(idx); adj[e.b].push(idx); });
  const fmt = (n) => `x=${n.x.toFixed(1)}, y=${n.y.toFixed(1)}`;
  const abiertos = nodos.map((_, k) => k).filter(k => grado[k] === 1);
  if (abiertos.length) {
    // ¿Algún extremo suelto toca otra línea por su mitad? → líneas interiores o que se cruzan
    const distSeg = (p, a, b) => {
      const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy;
      const t = L2 === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L2));
      return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
    };
    for (const k of abiertos) {
      const toca = aristas.some(e => e.a !== k && e.b !== k && e.pts.some((q, j) => j > 0 && distSeg(nodos[k], e.pts[j - 1], q) <= Math.max(tol, 0.01)));
      if (toca) return { error: `Hay líneas que tocan o cruzan el contorno por dentro (por ejemplo en ${fmt(nodos[k])} mm). ` +
        'El DXF debe tener un único contorno cerrado, sin líneas interiores.' };
    }
    // ¿Hay además algún contorno cerrado completo? → el resto son líneas sueltas
    const padre = nodos.map((_, k) => k);
    const raiz = (k) => { while (padre[k] !== k) k = padre[k] = padre[padre[k]]; return k; };
    aristas.forEach(e => { padre[raiz(e.a)] = raiz(e.b); });
    const conAbiertos = new Set(abiertos.map(raiz));
    const hayCerrado = aristas.some(e => !conAbiertos.has(raiz(e.a)));
    if (hayCerrado) return { error: `Además del contorno hay líneas sueltas (por ejemplo en ${fmt(nodos[abiertos[0]])} mm). ` +
      'Borra todo lo que no sea el contorno de la pieza.' };
    return { error: `El contorno no está cerrado: hay ${abiertos.length} extremo(s) sin unir (por ejemplo en ${fmt(nodos[abiertos[0]])} mm). ` +
      'Cierra el contorno en tu programa de CAD, o sube un poco la tolerancia de unión si el hueco es muy pequeño.' };
  }
  const ramas = nodos.filter((_, k) => grado[k] > 2);
  if (ramas.length) {
    return { error: `Hay líneas que se cruzan, se superponen o se ramifican (por ejemplo en ${fmt(ramas[0])} mm). ` +
      'El DXF debe tener un único contorno cerrado, sin líneas interiores ni duplicadas.' };
  }

  // Recorrer cada ciclo
  const usada = new Array(aristas.length).fill(false);
  const contornos = [];
  for (let inicio = 0; inicio < aristas.length; inicio++) {
    if (usada[inicio]) continue;
    const pts = [];
    let idx = inicio, nodo = aristas[inicio].a;
    while (idx !== -1 && !usada[idx]) {
      usada[idx] = true;
      const e = aristas[idx];
      const seg = e.a === nodo ? e.pts : e.pts.slice().reverse();
      nodo = e.a === nodo ? e.b : e.a;
      pts.push(...(pts.length ? seg.slice(1) : seg));
      idx = adj[nodo].find(j => !usada[j]);
      if (idx === undefined) idx = -1;
    }
    if (pts.length > 1 && Math.hypot(pts[0].x - pts[pts.length - 1].x, pts[0].y - pts[pts.length - 1].y) <= Math.max(tol, 1e-6)) pts.pop();
    contornos.push(pts);
  }
  return { contornos };
}

// Punto situado a mitad de recorrido de un tramo (para distinguir dos tramos con los mismos extremos)
function dxfPuntoMedio(pts, L) {
  let acum = 0;
  for (let k = 1; k < pts.length; k++) {
    const d = Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y);
    if (acum + d >= L / 2 && d > 0) {
      const t = (L / 2 - acum) / d;
      return { x: pts[k - 1].x + t * (pts[k].x - pts[k - 1].x), y: pts[k - 1].y + t * (pts[k].y - pts[k - 1].y) };
    }
    acum += d;
  }
  return pts[0];
}

function dxfPuntoDentro(pt, poly) {
  let dentro = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > pt.y) !== (b.y > pt.y) && pt.x < (b.x - a.x) * (pt.y - a.y) / (b.y - a.y) + a.x) dentro = !dentro;
  }
  return dentro;
}

// ¿El polígono se corta a sí mismo?
function dxfSeAutointersecta(poly) {
  const n = poly.length;
  const cruza = (p1, p2, p3, p4) => {
    const d = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const d1 = d(p3, p4, p1), d2 = d(p3, p4, p2), d3 = d(p1, p2, p3), d4 = d(p1, p2, p4);
    return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
  };
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    const minX = Math.min(a.x, b.x), maxX = Math.max(a.x, b.x), minY = Math.min(a.y, b.y), maxY = Math.max(a.y, b.y);
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue; // tramos vecinos (cierre)
      const c = poly[j], d = poly[(j + 1) % n];
      if (Math.max(c.x, d.x) < minX || Math.min(c.x, d.x) > maxX || Math.max(c.y, d.y) < minY || Math.min(c.y, d.y) > maxY) continue;
      if (cruza(a, b, c, d)) return true;
    }
  }
  return false;
}

function dxfDouglasPeucker(points, tolerance) {
  if (points.length <= 2) return points.slice();
  const sq = tolerance * tolerance;
  const keep = new Array(points.length).fill(false);
  keep[0] = keep[points.length - 1] = true;
  const pila = [[0, points.length - 1]];
  while (pila.length) {
    const [s, e] = pila.pop();
    if (e <= s + 1) continue;
    const p1 = points[s], p2 = points[e];
    const dx = p2.x - p1.x, dy = p2.y - p1.y, L2 = dx * dx + dy * dy;
    let maxD = 0, idx = -1;
    for (let k = s + 1; k < e; k++) {
      let t = L2 === 0 ? 0 : ((points[k].x - p1.x) * dx + (points[k].y - p1.y) * dy) / L2;
      t = Math.max(0, Math.min(1, t));
      const d = (points[k].x - p1.x - t * dx) ** 2 + (points[k].y - p1.y - t * dy) ** 2;
      if (d > maxD) { maxD = d; idx = k; }
    }
    if (idx !== -1 && maxD > sq) { keep[idx] = true; pila.push([s, idx], [idx, e]); }
  }
  return points.filter((_, k) => keep[k]);
}

// Simplifica un contorno CERRADO: lo parte por sus dos puntos más alejados
// (que siempre son vértices reales) para no dejar vértices de más en el punto de inicio.
function dxfSimplificarCerrado(pts, tolerance) {
  if (pts.length <= 4) return pts.slice();
  let i0 = 0, best = -1;
  for (let k = 0; k < pts.length; k++) { const d = (pts[k].x - pts[0].x) ** 2 + (pts[k].y - pts[0].y) ** 2; if (d > best) { best = d; i0 = k; } }
  let i1 = i0; best = -1;
  for (let k = 0; k < pts.length; k++) { const d = (pts[k].x - pts[i0].x) ** 2 + (pts[k].y - pts[i0].y) ** 2; if (d > best) { best = d; i1 = k; } }
  const [a, b] = i0 < i1 ? [i0, i1] : [i1, i0];
  const mitad1 = dxfDouglasPeucker(pts.slice(a, b + 1), tolerance);
  const mitad2 = dxfDouglasPeucker(pts.slice(b).concat(pts.slice(0, a + 1)), tolerance);
  let res = mitad1.concat(mitad2.slice(1, -1));
  // Quitar puntos casi coincidentes
  const limpio = [];
  for (const p of res) {
    const u = limpio[limpio.length - 1];
    if (!u || Math.hypot(p.x - u.x, p.y - u.y) >= MIN_DIST) limpio.push(p);
  }
  while (limpio.length > 3 && Math.hypot(limpio[0].x - limpio[limpio.length - 1].x, limpio[0].y - limpio[limpio.length - 1].y) < MIN_DIST) limpio.pop();
  return limpio;
}

function dxfArea(v) {
  let a = 0;
  for (let k = 0; k < v.length; k++) { const p = v[k], q = v[(k + 1) % v.length]; a += p.x * q.y - q.x * p.y; }
  return Math.abs(a) / 2;
}

function importarDXF(texto, toleranciaUnion) {
  const tol = Math.min(1, Math.max(0.001, Number(toleranciaUnion) || 0.01));
  const ents = dxfLeerEntidades(texto);
  if (!ents) return { error: 'No es un archivo DXF válido (no tiene sección ENTITIES). Exporta el archivo como DXF ASCII.' };
  const r1 = dxfEntidadesATramos(ents);
  if (r1.error) return r1;
  if (r1.tramos.length === 0) return { error: 'El DXF no contiene ninguna figura (solo se admiten líneas, arcos, círculos y polilíneas).' };
  const r2 = dxfFormarContornos(r1.tramos, tol);
  if (r2.error) return r2;
  const contornos = r2.contornos.filter(c => c.length >= 3);
  if (contornos.length === 0) return { error: 'El DXF no contiene ningún contorno cerrado.' };
  if (contornos.length > 1) {
    contornos.sort((a, b) => dxfArea(b) - dxfArea(a));
    const hayDentro = contornos.slice(1).some(c => dxfPuntoDentro(c[0], contornos[0]));
    return { error: hayDentro
      ? 'La figura tiene objetos dentro (agujeros u otras figuras). Solo se admite un contorno cerrado sin nada en su interior.'
      : `El DXF contiene ${contornos.length} figuras separadas. Sube cada perfil en un archivo distinto.` };
  }
  const puntos = dxfSimplificarCerrado(contornos[0], TOLERANCIA_SIMPLIFICA);
  if (puntos.length >= 4 && dxfSeAutointersecta(puntos)) return { error: 'El contorno se cruza consigo mismo. Revisa el dibujo en tu programa de CAD.' };
  if (puntos.length < 3 || dxfArea(puntos) < 1) return { error: 'El contorno es demasiado pequeño o no tiene superficie.' };
  return { puntos };
}
// ====================== FIN BLOQUE IMPORTACIÓN DXF ======================

// ============================================================
//  GEOMETRÍA / CÁLCULOS
// ============================================================
function polygonArea(vertices) {
  let area = 0;
  const n = vertices.length;
  for (let i=0; i<n; i++) {
    const {x:x1,y:y1}=vertices[i], {x:x2,y:y2}=vertices[(i+1)%n];
    area += x1*y2 - x2*y1;
  }
  return Math.abs(area)/2;
}
function calcularPerimetro(vertices) {
  let per = 0;
  for (let i=0; i<vertices.length; i++) {
    const p1=vertices[i], p2=vertices[(i+1)%vertices.length];
    per += Math.hypot(p2.x-p1.x, p2.y-p1.y);
  }
  return per;
}
function convexHull(points) {
  const sorted = points.slice().sort((a,b)=>a.x-b.x||a.y-b.y);
  const cross = (o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
  const lower=[];
  for (const p of sorted) {
    while (lower.length>=2 && cross(lower[lower.length-2], lower[lower.length-1], p)<=0) lower.pop();
    lower.push(p);
  }
  const upper=[];
  for (const p of sorted.reverse()) {
    while (upper.length>=2 && cross(upper[upper.length-2], upper[upper.length-1], p)<=0) upper.pop();
    upper.push(p);
  }
  return lower.concat(upper.slice(1,-1));
}
function minimumBoundingRectangle(hull) {
  if (hull.length<3) return {width:0,height:0,area:0,angle:0,cx:0,cy:0};
  let cx=0,cy=0;
  hull.forEach(p=>{cx+=p.x;cy+=p.y;});
  cx/=hull.length; cy/=hull.length;
  let bestArea=Infinity, bestW, bestH, bestAng=0, bestCX=0, bestCY=0;
  for (let deg=0; deg<180; deg+=1) {
    const angle=deg*Math.PI/180;
    const cos=Math.cos(-angle), sin=Math.sin(-angle);
    let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;
    for (const p of hull) {
      const dx=p.x-cx, dy=p.y-cy;
      const rx=dx*cos-dy*sin, ry=dx*sin+dy*cos;
      if (rx<minX) minX=rx;
      if (ry<minY) minY=ry;
      if (rx>maxX) maxX=rx;
      if (ry>maxY) maxY=ry;
    }
    const w=maxX-minX, h=maxY-minY;
    if (w*h<bestArea) {
      bestArea=w*h; bestW=w; bestH=h; bestAng=angle;
      const centerRX=(minX+maxX)/2, centerRY=(minY+maxY)/2;
      const c=Math.cos(angle), s=Math.sin(angle);
      bestCX = cx + centerRX*c - centerRY*s;
      bestCY = cy + centerRX*s + centerRY*c;
    }
  }
  if (bestH>bestW) { [bestW,bestH]=[bestH,bestW]; bestAng += Math.PI/2; }
  bestAng = bestAng%Math.PI;
  return {width:bestW, height:bestH, angle:bestAng, area:bestArea, cx:bestCX, cy:bestCY};
}
function rectCorners(cx, cy, width, height, angle, margin=0) {
  const w = width+2*margin, h = height+2*margin;
  const halfW = w/2, halfH = h/2;
  const cornersLocal = [{x:-halfW,y:-halfH},{x:halfW,y:-halfH},{x:halfW,y:halfH},{x:-halfW,y:halfH}];
  const cos=Math.cos(angle), sin=Math.sin(angle);
  return cornersLocal.map(p => ({ x: cx + p.x*cos - p.y*sin, y: cy + p.x*sin + p.y*cos }));
}
function calcularNesting(W, H) {
  if (W<=0 || H<=0) return 0;
  return Math.max(Math.floor(BLOQUE_MAX_ANCHO/W)*Math.floor(BLOQUE_MAX_ALTO/H),
                  Math.floor(BLOQUE_MAX_ANCHO/H)*Math.floor(BLOQUE_MAX_ALTO/W));
}

// ============================================================

// Misma fórmula que calcularPrecioParaPerfil() de la web (sin alert)
// ============================================================================
//  PRECIOS EDITABLES (panel /admin) – guardados en KV (namespace ORDERS)
// ============================================================================
const CLAVE_PRECIOS = 'config:precios';
const CLAVE_HISTORIAL = 'config:precios:historial';
const CAMPOS_PRECIOS = [
  // clave, etiqueta, unidad, mínimo, máximo, ayuda
  ['precioFigura', 'Material de la pieza', '€/m³', 1, 100000, 'Volumen de EPS de la propia pieza.'],
  ['precioRetal', 'Material sobrante (retal)', '€/m³', 0, 100000, 'Volumen que sobra del rectángulo que envuelve la pieza (con 5 mm de margen).'],
  ['corteMetro', 'Corte', '€/m de perímetro', 0, 1000, 'Por metro de contorno cortado, por pieza.'],
  ['manipulacionLinea', 'Manipulación', '€ por línea', 0, 10000, 'Fijo por cada línea del presupuesto.'],
  ['divisor', 'Divisor de margen', '(0,10 – 1)', 0.1, 1, 'Precio = coste ÷ divisor. 0,70 = +42,9 %; 0,80 = +25 %; 1 = sin margen.'],
  ['preparacionPedido', 'Preparación de pedido', '€ por pedido', 0, 10000, 'Fijo por pedido (sin margen).'],
  ['portes2m', 'Portes piezas de 2 m', '€ por pedido', 0, 10000, 'España peninsular. (La recogida en taller no paga portes.)'],
  ['portes1m', 'Portes cortado a 1 m', '€ por pedido', 0, 10000, 'España peninsular. Cada pieza de 2 m se corta y se envía en 2 trozos de 1 m.'],
];
const PRECIOS_POR_DEFECTO = {
  precioFigura: 600, precioRetal: 250, corteMetro: 4, manipulacionLinea: 11, divisor: 0.7,
  preparacionPedido: 11, portes2m: 75, portes1m: 19,
};

// --- Presupuestador de cajón túnel (/admin/cajon) ---
// Fórmula (presupuestador-cajon/fuente/src/precio.js): coste = Σ mediciones × precios + fijo por cajón;
// PVP unitario = coste × coeficiente × (1 + recargo si la sección es personalizada).
const CAMPOS_PRECIOS_CAJON = [
  ['eps_g_m3', 'EPS grafitado', '€/m³', 1, 100000, 'Volumen de EPS de las paredes y la tapa.'],
  ['eps_m3', 'EPS blanco', '€/m³', 1, 100000, 'Volumen de EPS de las paredes y la tapa.'],
  ['osbInserto_ml', 'Inserto OSB 9 × 40', '€/m', 0, 1000, 'Por metro de cajón.'],
  ['perfilT_ml', 'Perfil T acero galvanizado 0,5 mm', '€/m', 0, 1000, 'Se cuentan los dos perfiles (interior y exterior).'],
  ['angulo_ml', 'Ángulo de refuerzo 25 × 25', '€/m', 0, 1000, 'Arista superior exterior + las 2 aristas verticales (longitud + 2 × altura).'],
  ['testero15_m2', 'Testeros y apoyos OSB 15 mm', '€/m²', 0, 10000, 'Superficie de los dos testeros de 15 mm y de los dos apoyos laterales (rectángulo completo, sea cual sea el testero).'],
  ['testero9_m2', 'Testeros OSB 9 mm', '€/m²', 0, 10000, 'Superficie de los dos testeros.'],
  ['manoObra_ml', 'Corte CNC y montaje', '€/m', 0, 10000, 'Por metro de cajón.'],
  ['fijoUnidad', 'Preparación y embalaje', '€ por cajón', 0, 10000, 'Fijo por cada cajón.'],
  ['recrecido_ml', 'Recrecidos: corte y pegado', '€/m', 0, 1000, 'Por metro de cada taco de recrecido (superior, interior, exterior). El EPS del taco se cobra aparte a su €/m³.'],
  ['lamina3_m2', 'Lámina acústica alta densidad 3 mm', '€/m²', 0, 1000, 'Cara de la pared interior que da al rollo (base a tapa) × longitud entre testeros.'],
  ['lamina4_m2', 'Lámina acústica alta densidad 4 mm', '€/m²', 0, 1000, 'Ídem, lámina de 4 mm.'],
  ['lamina5_m2', 'Lámina acústica alta densidad 5 mm', '€/m²', 0, 1000, 'Ídem, lámina de 5 mm.'],
  ['coeficienteVenta', 'Coeficiente de venta', '(1 – 5)', 1, 5, 'PVP = coste × coeficiente. 1,6 = +60 %; 1 = sin margen.'],
  ['recargoPersonalizada', 'Recargo por medidas personalizadas', '(0 – 1)', 0, 1, 'Fracción sobre el PVP de las líneas a medida. 0,10 = +10 %; 0 = sin recargo.'],
  ['envioBarcelonaMinimo', 'Envío gratuito a la provincia de Barcelona: pedido mínimo', '€ de cajones, sin IVA', 0, 100000, 'Desde este importe el envío a la provincia de Barcelona (CP 08xxx) es gratuito. Por debajo, u otras provincias: recogida en taller o transporte a consultar (no se paga online).'],
];
const PRECIOS_CAJON_POR_DEFECTO = {
  eps_g_m3: 110, eps_m3: 95, osbInserto_ml: 1.2, perfilT_ml: 2.5, angulo_ml: 3, testero15_m2: 18, testero9_m2: 12,
  manoObra_ml: 14, fijoUnidad: 25, recrecido_ml: 3, lamina3_m2: 9, lamina4_m2: 11, lamina5_m2: 13, coeficienteVenta: 1.6, recargoPersonalizada: 0,
  envioBarcelonaMinimo: 2000,
};

// --- Configurador de distanciadores (/admin/distanciadores) ---
// Fórmula (configurador-distanciadores/js/precio.js, copiada abajo en BLOQUE DISTANCIADORES):
// gramos = cm³ × densidad; precio unitario = gramos × €/g + gestión del pedido / piezas del pedido (a céntimos);
// línea = unitario × piezas. La gestión (manipulación y envío) no se muestra al cliente: va dentro del precio.
const CAMPOS_PRECIOS_DIST = [
  ['porGramo', 'Precio por gramo', '€/g', 0, 100, 'Se multiplica por el peso calculado de cada distanciador.'],
  ['densidad', 'Densidad del material', 'g/cm³', 0.1, 20, 'Pasa el volumen calculado a gramos. PETG con fibra de carbono (PETG-CF) impreso macizo ≈ 1,30.'],
  ['gestionPedido', 'Manipulación y envío', '€ por configuración', 0, 10000, 'Fijo por cada configuración (línea) del pedido. No se muestra al cliente: se reparte entre las piezas de esa línea.'],
];
const PRECIOS_DIST_POR_DEFECTO = { porGramo: 0.12, densidad: 1.3, gestionPedido: 8.5 };

// Conjuntos de precios con panel propio. Todos usan el secreto ADMIN_PASSWORD; el del cajón usa
// ADMIN_PASSWORD_CAJON y el de distanciadores ADMIN_PASSWORD_DISTANCIADORES si existen.
const CAMPOS_PRECIOS_FUNDAS = [
  ['fijoBarra', 'Coste fijo por barra', '€ por barra', 0, 1000, 'Tiempo de máquina, manipulación y embalaje de cada barra de 2 m (no depende de la sección). Se le aplica el divisor del panel del EPS.'],
  ['tornilloUd', 'Tornillo autotaladrante', '€ de coste por unidad', 0, 10, '4 por escuadra y 2 por fijación. Se le aplica el divisor del panel del EPS.'],
  ['multiplicador', 'Multiplicador de las fundas', '× (1 = sin cambio)', 0.1, 10, 'Multiplica el precio de la barra, de los tornillos y de la manipulación, que ya llevan el divisor del EPS: precio = coste ÷ divisor × multiplicador. No afecta a escuadras y fijaciones (precio por gramo del panel de distanciadores) ni a preparación y portes.'],
];
const PRECIOS_FUNDAS_POR_DEFECTO = { fijoBarra: 3, tornilloUd: 0.12, multiplicador: 1 };

const CONJUNTOS = {
  eps: {
    clave: CLAVE_PRECIOS, historial: CLAVE_HISTORIAL, campos: CAMPOS_PRECIOS, defecto: PRECIOS_POR_DEFECTO,
    secreto: 'ADMIN_PASSWORD', panel: '/admin', api: '/api/precios', apiGuardar: '/api/admin/precios', apiHistorial: '/api/admin/historial',
    titulo: 'Precios del presupuestador', sub: 'EPS grafitado a medida. Los cambios se aplican en la web en un minuto aproximadamente. Precios sin IVA.',
    // Ejemplo: perfil de 100 × 50 mm, 10 piezas de 2 m
    ejemplo: `const vol = 0.1 * 0.05 * 2, volRect = 0.11 * 0.06 * 2, per = 0.3;
  const linea = ((vol * f.precioFigura + (volRect - vol) * f.precioRetal + per * f.corteMetro) * 10 + f.manipulacionLinea) / f.divisor;
  return isFinite(linea) ? 'Ejemplo: 10 piezas de un rectángulo de 100 × 50 mm → ' + fmt(linea.toFixed(2)) + ' € la línea (' + fmt((linea / 10).toFixed(2)) + ' €/pieza), sin preparación, portes ni IVA.' : '';`,
  },
  cajon: {
    clave: 'config:precios-cajon', historial: 'config:precios-cajon:historial', campos: CAMPOS_PRECIOS_CAJON, defecto: PRECIOS_CAJON_POR_DEFECTO,
    secreto: 'ADMIN_PASSWORD_CAJON', panel: '/admin/cajon', api: '/api/precios-cajon', apiGuardar: '/api/admin/precios-cajon', apiHistorial: '/api/admin/historial-cajon',
    titulo: 'Precios del cajón túnel', sub: 'Presupuestador de cajón túnel a medida (aislantech.es/presupuestador-cajon). Los cambios se ven en la web al recargarla. Precios sin IVA.',
    // Ejemplo: cajón P250 / L45, hueco 1000 + apoyos 80/80 (1,16 m), EPS grafitado, testeros OSB 15 mm.
    // Mediciones de src/precio.js → medir(): EPS 0,0256975 m³, inserto 1,16 m, perfiles T 2,29 m, ángulo 1,66 m, testeros 0,1090178 m² y apoyos 0,03784 m².
    ejemplo: `const coste = 0.0256975 * f.eps_g_m3 + 1.16 * f.osbInserto_ml + 2.29 * f.perfilT_ml + 1.66 * f.angulo_ml + 0.1468578 * f.testero15_m2 + 1.16 * f.manoObra_ml + f.fijoUnidad;
  const pvp = coste * f.coeficienteVenta;
  return isFinite(pvp) ? 'Ejemplo: cajón 250 × 250 de 1,16 m (hueco 1000 + apoyos 80/80), EPS grafitado, testeros y apoyos de 15 mm → coste ' + fmt(coste.toFixed(2)) + ' €, PVP ' + fmt(pvp.toFixed(2)) + ' € por cajón (sin IVA; ' + fmt((pvp * (1 + f.recargoPersonalizada)).toFixed(2)) + ' € si es de medidas personalizadas).' : '';`,
  },
  fundas: {
    clave: 'config:precios-fundas', historial: 'config:precios-fundas:historial', campos: CAMPOS_PRECIOS_FUNDAS, defecto: PRECIOS_FUNDAS_POR_DEFECTO,
    secreto: 'ADMIN_PASSWORD_FUNDAS', panel: '/admin/fundas', api: '/api/precios-fundas', apiGuardar: '/api/admin/precios-fundas', apiHistorial: '/api/admin/historial-fundas',
    titulo: 'Precios de las fundas para premarco', sub: 'Se suman a los del EPS a medida (/admin): barra = (pieza + retal + corte + coste fijo por barra) ÷ divisor × multiplicador. Tienda aislantech.es/fundas-premarco y herramienta interna. Precios sin IVA.',
    // Ejemplo: funda COR-1710, P 56 × e 20 con los precios por defecto del EPS a medida del panel (coste de sección 2,20 €)
    ejemplo: `const barra = (2.20 + f.fijoBarra) / 0.7 * f.multiplicador;
  return isFinite(barra) ? 'Ejemplo: funda COR-1710 P 56 × e 20 (2,20 € de coste de sección con 220 €/m³, 260 €/m³ y 3,25 €/m) con divisor 0,7 y multiplicador ' + fmt(String(f.multiplicador)) + ' → ' + fmt(barra.toFixed(2)) + ' € la barra de 2 m; tornillo ' + fmt((f.tornilloUd / 0.7 * f.multiplicador).toFixed(2)) + ' €.' : '';`,
  },
  distanciadores: {
    clave: 'config:precios-distanciadores', historial: 'config:precios-distanciadores:historial', campos: CAMPOS_PRECIOS_DIST, defecto: PRECIOS_DIST_POR_DEFECTO,
    secreto: 'ADMIN_PASSWORD_DISTANCIADORES', panel: '/admin/distanciadores', api: '/api/precios-distanciadores', apiGuardar: '/api/admin/precios-distanciadores', apiHistorial: '/api/admin/historial-distanciadores',
    titulo: 'Precios de distanciadores', sub: 'Configurador de distanciadores a medida (aislantech.es/configurador-distanciadores). Los cambios se ven en la web al recargarla. Precios sin IVA.',
    // Ejemplo: distanciador con los valores por defecto del configurador (8,41 cm³), pedido de un pack ventana (8 uds).
    ejemplo: `const g = 8.41 * f.densidad, unit = Math.round((g * f.porGramo + f.gestionPedido / 8) * 100) / 100;
  const linea = unit * 8, total = linea * 1.21;
  return isFinite(total) ? 'Ejemplo: distanciador por defecto (8,41 cm³ → ' + fmt(g.toFixed(1)) + ' g), pedido de un pack ventana (8 uds) → ' + fmt(unit.toFixed(2)) + ' €/pieza con la manipulación y el envío dentro; ' + fmt(linea.toFixed(2)) + ' € sin IVA, ' + fmt(total.toFixed(2)) + ' € con IVA.' : '';`,
  },
};

// Modos de entrega
const TALLER = { direccion: "Riera, 3, 08393 Caldes d'Estrac (Barcelona)", horario: 'lunes a sábado, de 9:30 a 14:00 h' };
const ENTREGAS = {
  envio2m: { texto: 'Envío a España peninsular – piezas enteras de 2 m', portes: (p) => p.portes2m },
  envio1m: { texto: 'Envío a España peninsular – cortado en trozos de 1 m (cada pieza de 2 m en 2 trozos)', portes: (p) => p.portes1m },
  taller: { texto: 'Recogida en taller (sin portes)', portes: () => 0 },
};
const ENTREGAS_DIST = {
  envio: { texto: 'Envío a España peninsular', portes: () => 0 }, // incluido en el precio de las piezas
};
const esDist = (order) => order.tipo === 'distanciadores';
const urlCondiciones = (order) => (esDist(order) ? URL_CONDICIONES_DIST : URL_CONDICIONES);
const urlCondicionesPdf = (order) => (esDist(order) ? URL_CONDICIONES_DIST_PDF : URL_CONDICIONES_PDF);
const esCajon = (order) => order.tipo === 'cajon';
const textoEntrega = (order) => esDist(order)
  ? (ENTREGAS_DIST[order.entrega] || ENTREGAS_DIST.envio).texto
  : esCajon(order) ? (ENTREGAS_CAJON[order.entrega] || order.entrega)
  : (ENTREGAS[order.entrega] || ENTREGAS.envio2m).texto;
const etiquetaPortes = (order) => esDist(order) ? 'Envío (España peninsular)' : order.entrega === 'taller' ? 'Portes (recogida en taller)'
  : esCajon(order) && order.entrega === 'barcelona' ? 'Portes (envío gratuito, provincia de Barcelona)' : 'Portes (España peninsular)';
// En distanciadores el envío va dentro del precio de las piezas: al cliente no se le da importe
const importePortes = (order) => esDist(order) ? 'incluido' : eur(order.portes);

// ===================== INICIO BLOQUE DISTANCIADORES =====================
// Este bloque es IDÉNTICO en configurador-distanciadores/js/precio.js y en worker/worker.js.
const RANGOS_DIST = {
  tubeD: [12, 60], tubeL: [10, 80], plateL: [15, 120], plateW: [6, 60], plateT: [2, 30],
  husD: [8, 50], husL: [8, 100], reg: [0, 100], regMax: [0, 100], hexAF: [2, 19], screwD: [3, 12], csinkD: [4, 24],
  clear: [0, 3], accessD: [0, 80],
};
const MAX_PIEZAS_LINEA_DIST = 20000;
const red2Dist = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const entreDist = (v, a, b) => Math.min(b, Math.max(a, Number.isFinite(+v) ? +v : 0));

// Llave Allen del husillo: la mayor de la serie normal que cabe dejando 1 mm de pared hasta el
// fondo de la rosca (rosca de 1,2 mm de profundidad, como el STEP) y 0,2 mm de holgura en el hexágono.
const LLAVES_DIST = [2, 2.5, 3, 4, 5, 6, 8, 10, 12, 14, 17, 19];
function llaveDist(husD) {
  const esquinasMax = husD - 2 * 1.2 - 2 * 1.0;
  const ok = LLAVES_DIST.filter((k) => (k + 0.2) * 1.1547 <= esquinasMax + 1e-9);
  return ok.length ? ok[ok.length - 1] : LLAVES_DIST[0];
}
// Taladro del tornillo a obra en el husillo: Ø nominal + 0,5 mm
const taladroTornilloDist = (screwD) => screwD + 0.5;

// Rangos y coherencia entre medidas (husillo dentro del casquillo, placa que cubre el casquillo…)
function limitarParamsDist(p) {
  const q = {};
  for (const [k, [a, b]] of Object.entries(RANGOS_DIST)) q[k] = entreDist(p && p[k], a, b);
  if (q.plateT > q.tubeL - 2) q.plateT = q.tubeL - 2;
  if (q.husD > q.tubeD - 2) q.husD = q.tubeD - 2;
  if (q.plateL < q.tubeD) q.plateL = q.tubeD;
  q.hexAF = llaveDist(q.husD); // siempre la mayor posible: no se elige
  if (taladroTornilloDist(q.screwD) > q.hexAF - 1) q.screwD = q.hexAF - 1.5;
  // la cabeza del tornillo entra por el hexágono: el avellanado no puede ser mayor que la llave
  if (q.csinkD > q.hexAF) q.csinkD = q.hexAF;
  if (q.csinkD < q.screwD) q.csinkD = q.screwD;
  // carrera: siempre quedan 4 mm de rosca (2 hilos de paso 2) dentro del casquillo
  if (q.regMax > Math.max(0, q.husL - 4)) q.regMax = Math.max(0, q.husL - 4);
  if (q.reg > q.regMax) q.reg = q.regMax;
  return q;
}

// Se vende por packs. El cliente elige el pack y cuántos.
const PACKS_DIST = {
  ventana: { uds: 8, texto: 'Pack ventana' },
  balconera: { uds: 12, texto: 'Pack balconera' },
  p25: { uds: 25, texto: 'Pack 25' },
  p50: { uds: 50, texto: 'Pack 50' },
  p100: { uds: 100, texto: 'Pack 100' },
  p200: { uds: 200, texto: 'Pack 200' },
};
function limitarPackDist(k) {
  k = k || {};
  return { pack: Object.prototype.hasOwnProperty.call(PACKS_DIST, k.pack) ? k.pack : 'ventana', packs: Math.round(entreDist(k.packs, 1, 999)) };
}

// Volumen aproximado de un distanciador (cm³): casquillo con placa + husillo.
// Contra el STEP de Onshape (Part Studio 2) da un 4 % más: no descuenta roscas, chaflanes ni taladros de la placa.
function volumenDistCm3(p) {
  const PI = Math.PI, rT = p.tubeD / 2, rH = p.husD / 2, rS = taladroTornilloDist(p.screwD) / 2, af = p.hexAF + 0.2;
  // parte de la placa que queda dentro del círculo del casquillo (franja de ancho plateW)
  const a = Math.min(p.plateW / 2, rT);
  const solape = 2 * (a * Math.sqrt(rT * rT - a * a) + rT * rT * Math.asin(a / rT));
  const casquillo = PI * rT * rT * p.tubeL + Math.max(0, p.plateL * p.plateW - solape) * p.plateT - PI * rH * rH * p.tubeL;
  const rE = Math.max(rH - 0.6, rS + 0.5); // radio medio del husillo roscado
  const husillo = Math.max(0, PI * rE * rE * p.husL - PI * rS * rS * p.husL - 0.866 * af * af * 5); // hexágono de 5 mm de fondo
  return (casquillo + husillo) / 1000;
}

// Peso de una pieza (g) = volumen × densidad del material (tarifa)
const gramosDist = (volCm3, t) => volCm3 * t.densidad;

// Una línea del pedido = una configuración (parámetros + pack): piezas y peso.
function lineaDist(params, pedido, t) {
  const p = limitarParamsDist(params), k = limitarPackDist(pedido);
  const cantidad = PACKS_DIST[k.pack].uds * k.packs;
  if (cantidad < 1 || cantidad > MAX_PIEZAS_LINEA_DIST) return { error: 'cantidad de piezas no válida' };
  const volumen = volumenDistCm3(p);
  return { params: p, pack: k, cantidad, volumen, gramos: gramosDist(volumen, t) };
}

// Pedido completo. La manipulación y el envío (t.gestionPedido: € por LÍNEA, es decir, por cada
// configuración del carrito; la clave conserva su nombre antiguo) no se muestran aparte: se reparten
// entre las piezas de esa línea y van dentro de su precio unitario. Así el precio de una línea no cambia
// al añadir o quitar otras.
// precio unitario = gramos × €/g + gestión / piezas de la línea (a céntimos); línea = unitario × piezas.
// Importes sin IVA.
function pedidoDist(items, t) {
  const ls = items.map((it) => lineaDist(it && it.params, it && it.pack, t));
  const bad = ls.find((l) => l.error);
  if (bad) return { error: bad.error };
  const piezas = ls.reduce((a, l) => a + l.cantidad, 0);
  const lineas = ls.map((l) => {
    const precioUnitario = red2Dist(l.gramos * t.porGramo + t.gestionPedido / l.cantidad);
    return { ...l, precioUnitario, subtotal: red2Dist(precioUnitario * l.cantidad) };
  });
  return { lineas, piezas };
}
// ===================== FIN BLOQUE DISTANCIADORES =====================

function validarPrecios(entrada, campos = CAMPOS_PRECIOS) {
  const res = {};
  for (const [clave, etiqueta, , min, max] of campos) {
    const v = Number(entrada && entrada[clave]);
    if (!Number.isFinite(v) || v < min || v > max) return { error: `${etiqueta}: valor no válido (entre ${min} y ${max}).` };
    res[clave] = Math.round(v * 10000) / 10000;
  }
  return { precios: res };
}

async function leerPrecios(env, c = CONJUNTOS.eps) {
  try {
    const raw = await env.ORDERS.get(c.clave);
    if (raw) {
      const guardado = JSON.parse(raw);
      // Los campos añadidos después de guardar la tarifa toman su valor por defecto (la tarifa guardada sigue valiendo).
      const v = validarPrecios({ ...c.defecto, ...guardado }, c.campos);
      if (v.precios) return { ...v.precios, actualizado: guardado.actualizado || null, origen: 'panel' };
      console.error('Precios guardados no válidos; se usan los de por defecto:', c.clave, v.error);
    }
  } catch (e) { console.error('No se pudieron leer los precios:', c.clave, e); }
  return { ...c.defecto, actualizado: null, origen: 'por defecto' };
}

function calcularPrecioLinea(puntos, cantidad, precios) {
  const hull = convexHull(puntos);
  if (hull.length < 3) return { error: 'contorno no válido' };
  const { width, height } = minimumBoundingRectangle(hull);
  if (width < 0.1 || height < 0.1) return { error: 'contorno demasiado pequeño' };
  const wM = width + 2*MARGEN, hM = height + 2*MARGEN;
  const maxDim = Math.max(wM,hM), minDim = Math.min(wM,hM);
  if (maxDim > BLOQUE_MAX_ANCHO || minDim > BLOQUE_MAX_ALTO) return { error: 'no cabe en bloque 1200x1000 mm' };
  const areaFig = polygonArea(puntos);
  const perimetroMetros = calcularPerimetro(puntos) / 1000;
  const areaRect = wM * hM;
  const volFig = (areaFig / 1e6) * (LONGITUD_MM / 1000);
  const volRect = (areaRect / 1e6) * (LONGITUD_MM / 1000);
  const volDesp = volRect - volFig;
  const precioPiezaUnit = volFig * precios.precioFigura;
  const precioRetalUnit = volDesp * precios.precioRetal;
  const costeCorteUnit = perimetroMetros * precios.corteMetro;
  const precioBaseLinea = (precioPiezaUnit + precioRetalUnit + costeCorteUnit) * cantidad + precios.manipulacionLinea;
  return { subtotal: precioBaseLinea / precios.divisor, anchoMm: width, altoMm: height };
}

const redondear2 = (x) => Math.round((x + Number.EPSILON) * 100) / 100;

// España peninsular: provincias 01-50 salvo 07 (Baleares), 35 y 38 (Canarias)
function esCPPeninsular(cp) {
  if (!/^\d{5}$/.test(cp)) return false;
  const prov = parseInt(cp.slice(0, 2), 10);
  return prov >= 1 && prov <= 50 && ![7, 35, 38].includes(prov);
}

// ============================================================================
//  ROUTER
// ============================================================================
export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    const corsHeaders = {
      'Access-Control-Allow-Origin': ORIGENES_PERMITIDOS.includes(origin) ? origin : ORIGENES_PERMITIDOS[0],
      'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };

    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/robots.txt' && (request.method === 'GET' || request.method === 'HEAD'))
      return new Response(ROBOTS_TXT, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });

    // API pública de consulta (solo lectura, cualquier origen): para integradores y asistentes de IA
    if (path === '/api/v1' || path.startsWith('/api/v1/') || path === '/catalogo/fundas' || path === '/catalogo/cajon' || path === '/sitemap.xml') {
      // Solo en pagos.aislantech.es, donde se aplica la regla de límite de peticiones de Cloudflare (la dirección
      // *.workers.dev del Worker no pasa por las reglas de la zona). La web sigue usando workers.dev para sus rutas.
      if (url.hostname.endsWith('.workers.dev')) return new Response(null, { status: 301, headers: { ...CORS_PUBLICO, Location: `${HOST_API}${path}${url.search}`, 'Cache-Control': 'public, max-age=86400' } });
      if (request.method === 'OPTIONS') return new Response(null, { headers: CORS_PUBLICO });
      if (request.method !== 'GET' && request.method !== 'HEAD') return jsonPublico({ error: 'Solo GET: esta API es de consulta.' }, 405);
      return handleApiV1(path, url, env);
    }

    // Servidor MCP (solo lectura) para asistentes de IA: las mismas consultas que /api/v1
    if (path === '/mcp') {
      if (url.hostname.endsWith('.workers.dev')) return new Response(null, { status: 308, headers: { ...CORS_MCP, Location: `${HOST_API}/mcp` } });
      return handleMcp(request, env);
    }

    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

    if (path === '/api/order' && request.method === 'POST') return handleOrder(request, env, corsHeaders);
    if (path === '/api/notify' && request.method === 'POST') return handleNotification(request, env, corsHeaders);
    if (path.startsWith('/descargar/') && request.method === 'GET') return handleDownload(request, env, corsHeaders);
    if (path === '/api/estado' && request.method === 'GET') return handleEstado(env, corsHeaders, url.searchParams.get('pedido'));
    if (path === '/api/precios' && request.method === 'GET') return handlePreciosPublicos(env, corsHeaders);
    if (path === '/admin' && request.method === 'GET') return paginaAdmin();
    if (path === '/api/admin/precios' && request.method === 'POST') return handleGuardarPrecios(request, env);
    if (path === '/api/admin/historial' && request.method === 'POST') return handleHistorial(request, env);
    // Cajón túnel
    if (path === '/api/precios-cajon' && request.method === 'GET') return handlePreciosPublicos(env, corsHeaders, CONJUNTOS.cajon);
    if ((path === '/admin/cajon' || path === '/admin/cajon/') && request.method === 'GET') return paginaAdmin(CONJUNTOS.cajon);
    if (path === '/api/admin/precios-cajon' && request.method === 'POST') return handleGuardarPrecios(request, env, CONJUNTOS.cajon);
    if (path === '/api/admin/historial-cajon' && request.method === 'POST') return handleHistorial(request, env, CONJUNTOS.cajon);
    // Distanciadores
    if (path === '/api/order-distanciadores' && request.method === 'POST') return handleOrderDistanciadores(request, env, corsHeaders);
    if (path === '/api/precios-distanciadores' && request.method === 'GET') return handlePreciosPublicos(env, corsHeaders, CONJUNTOS.distanciadores);
    if ((path === '/admin/distanciadores' || path === '/admin/distanciadores/') && request.method === 'GET') return paginaAdmin(CONJUNTOS.distanciadores);
    if (path === '/api/admin/precios-distanciadores' && request.method === 'POST') return handleGuardarPrecios(request, env, CONJUNTOS.distanciadores);
    if (path === '/api/admin/historial-distanciadores' && request.method === 'POST') return handleHistorial(request, env, CONJUNTOS.distanciadores);

    // Fundas de EPS para premarco (catálogo publicado desde la herramienta interna)
    if (path === '/api/precios-fundas' && request.method === 'GET') return handlePreciosPublicos(env, corsHeaders, CONJUNTOS.fundas);
    if ((path === '/admin/fundas' || path === '/admin/fundas/') && request.method === 'GET') return paginaAdmin(CONJUNTOS.fundas);
    if (path === '/api/admin/precios-fundas' && request.method === 'POST') return handleGuardarPrecios(request, env, CONJUNTOS.fundas);
    if (path === '/api/admin/historial-fundas' && request.method === 'POST') return handleHistorial(request, env, CONJUNTOS.fundas);
    if (path === '/api/fundas' && request.method === 'GET') return handleFundasPublicas(env, corsHeaders);
    if (path.startsWith('/fundas/img/') && request.method === 'GET') return handleImagenFunda(path, env, corsHeaders);
    if (path === '/api/admin/fundas' && request.method === 'POST') return handlePublicarFunda(request, env, corsHeaders);
    if (path === '/api/admin/fundas/retirar' && request.method === 'POST') return handleRetirarFunda(request, env, corsHeaders);
    if (path === '/api/admin/fundas/config' && request.method === 'POST') return handleConfigFunda(request, env, corsHeaders);
    if (path === '/api/order-fundas' && request.method === 'POST') return handleOrderFundas(request, env, corsHeaders);
    if (path === '/api/order-cajon' && request.method === 'POST') return handleOrderCajon(request, env, corsHeaders);

    return new Response('Not Found', { status: 404, headers: corsHeaders });
  }
};

// ============================================================================
//  API PÚBLICA DE CONSULTA v1 (solo lectura): precios de tarifa, datos técnicos y DXF
//  Mismo código que las webs (cajón: worker/cajon-precio.mjs). Sin pedidos ni pagos: eso solo desde la web.
// ============================================================================
// robots.txt de este dominio (pagos.aislantech.es): las mismas condiciones de uso por IA que aislantech.es/robots.txt
// (consulta sí, entrenamiento no) y fuera de los buscadores los paneles y las descargas de pedidos.
const ROBOTS_TXT = `# Aislantech · pagos.aislantech.es (pedidos y API de consulta)
#
# Uso por sistemas de IA: se permite la consulta en tiempo real para responder a usuarios (ai-input) y la
# indexación para buscadores (search). NO se permite usar el contenido para entrenar o ajustar modelos de IA
# (ai-train). Esta reserva es una reserva expresa de derechos conforme al artículo 4 de la Directiva (UE)
# 2019/790 sobre los derechos de autor en el mercado único digital.
#
# AI use: real-time retrieval to answer users (ai-input) and search indexing are allowed. Training or
# fine-tuning AI models (ai-train) is NOT allowed: express reservation of rights under Article 4 of
# Directive (EU) 2019/790.
#
# API de consulta: https://pagos.aislantech.es/api/v1 · Datos para asistentes: https://aislantech.es/llms.txt

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /api/v1
Allow: /catalogo/
Allow: /mcp
Disallow: /admin
Disallow: /api/admin
Disallow: /descargar/

# Rastreadores dedicados al entrenamiento de modelos
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: CCBot
User-agent: Applebot-Extended
User-agent: meta-externalagent
User-agent: Bytespider
Disallow: /

Sitemap: https://pagos.aislantech.es/sitemap.xml
`;
const SITEMAP_API = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>https://pagos.aislantech.es/catalogo/cajon</loc><changefreq>weekly</changefreq></url>
<url><loc>https://pagos.aislantech.es/catalogo/fundas</loc><changefreq>weekly</changefreq></url>
<url><loc>https://pagos.aislantech.es/api/v1</loc><changefreq>monthly</changefreq></url>
</urlset>
`;
const CORS_PUBLICO = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' };
const CACHE_PUBLICO = 'public, max-age=300';
const HOST_API = 'https://pagos.aislantech.es';
const jsonPublico = (o, status = 200) => new Response(JSON.stringify(o, null, 1), { status, headers: { ...CORS_PUBLICO, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': status === 200 ? CACHE_PUBLICO : 'no-store', 'X-Content-Type-Options': 'nosniff' } });
const escHtml = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function handleApiV1(path, url, env) {
  const api = url.origin;
  try {
    if (path === '/api/v1' || path === '/api/v1/') return jsonPublico(indiceApi(api));
    if (path === '/api/v1/openapi.json') return jsonPublico(openApi(api));
    if (path === '/sitemap.xml') return new Response(SITEMAP_API, { headers: { ...CORS_PUBLICO, 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
    if (path.startsWith('/api/v1/cajon/') || path === '/catalogo/cajon') {
      const panel = await leerPrecios(env, CONJUNTOS.cajon), tar = tarifaCajon(panel);
      const info = { api, origen: panel.origen === 'panel' ? 'tarifa vigente' : 'tarifa por defecto', actualizado: panel.actualizado || null };
      if (path === '/catalogo/cajon') return paginaCatalogoCajon(catalogoCajon(tar, info));
      if (path === '/api/v1/cajon/opciones') return jsonPublico({ ...opcionesCajon(tar), tarifa: { origen: info.origen, actualizada: info.actualizado } });
      if (path === '/api/v1/cajon/cotizar') { const r = cotizarCajon(url.searchParams, tar, info); return jsonPublico(r.cuerpo, r.status); }
      if (path === '/api/v1/cajon/presupuesto') { const r = presupuestoCajon(url.search, tar, info); return jsonPublico(r.cuerpo, r.status); }
      if (path === '/api/v1/cajon/dxf') {
        const r = dxfCajon(url.searchParams, tar, info);
        if (r.status !== 200) return jsonPublico(r.cuerpo, r.status);
        return new Response(r.bytes, { headers: { ...CORS_PUBLICO, 'Content-Type': 'application/dxf', 'Content-Disposition': `attachment; filename="${r.nombre}"`, 'Cache-Control': CACHE_PUBLICO, 'X-Content-Type-Options': 'nosniff' } });
      }
    }
    if (path === '/api/v1/distanciadores/opciones' || path === '/api/v1/distanciadores/cotizar') {
      const t = await leerPrecios(env, CONJUNTOS.distanciadores);
      const info = { origen: t.origen === 'panel' ? 'tarifa vigente' : 'tarifa por defecto', actualizada: t.actualizado || null };
      if (path === '/api/v1/distanciadores/opciones') return jsonPublico(opcionesDist(info));
      const r = cotizarDist(url.searchParams, t, info); return jsonPublico(r.cuerpo, r.status);
    }
    if (path === '/api/v1/fundas' || path === '/catalogo/fundas') {
      const cuerpo = await catalogoFundasApi(env, api);
      return path === '/api/v1/fundas' ? jsonPublico(cuerpo) : paginaCatalogoFundas(cuerpo);
    }
    return jsonPublico({ error: 'No existe este recurso.', ayuda: `${api}/api/v1` }, 404);
  } catch (e) {
    console.error('API v1:', path, e);
    return jsonPublico({ error: 'Error interno al calcular.' }, 500);
  }
}

async function catalogoFundasApi(env, api) {
  const f = await leerPrecios(env), d = await leerPrecios(env, CONJUNTOS.distanciadores), q = await leerPrecios(env, CONJUNTOS.fundas);
  const fundas = (await leerFundas(env)).map((fu) => fundaApi(fundaPublica(fu, f, d, q), api));
  const cuerpo = {
    producto: 'Fundas de EPS grafitado para premarco metálico (barras de 2 m), con escuadras y fijaciones impresas en 3D',
    moneda: 'EUR', iva_porcentaje: IVA * 100, precios: 'sin IVA',
    formula: 'Subtotal de cada referencia = barras × precio barra + escuadras × precio escuadra + fijaciones × precio fijación + manipulación. Pedido: + preparación + portes (o recogida en taller sin portes) + IVA.',
    pedido: { preparacion: f.preparacionPedido, portes_barras_2m: f.portes2m, portes_barras_cortadas_1m: f.portes1m, recogida_en_taller: 0 },
    tienda: 'https://aislantech.es/fundas-premarco/', condiciones: 'https://aislantech.es/condiciones-contratacion.html',
    aviso: 'Precios de la tienda en el momento de la consulta; el importe definitivo es el que se muestra al hacer el pedido en la tienda.',
    actualizado: q.actualizado || f.actualizado || null, fundas,
  };
  return cuerpo;
}

const r3 = (v) => (Number.isFinite(v) ? Math.round(v * 1000) / 1000 : null);
function fundaApi(p, api) {
  const datos = {}; for (const [k, v] of p.datos || []) datos[k] = v;
  return {
    ref: p.ref, nombre: p.nombre, descripcion: p.descripcion || '', perfil_premarco: p.perfil, metal_premarco: p.materialPremarco || null, material: p.material,
    seccion_mm: { ancho: p.ancho, alto: p.alto }, fijaciones_recomendadas_por_barra: p.fijacionesPorBarra,
    precios_sin_iva: { barra_2m: p.precios.barra, escuadra: p.precios.escuadra, fijacion: p.precios.fijacion, manipulacion_por_referencia: p.precios.manipulacion },
    datos_tecnicos: datos,
    termico: p.termico ? { psi_con_funda: r3(p.termico.con.psi), psi_sin_funda: r3(p.termico.sin.psi), fRsi_con_funda: r3(p.termico.con.fRsi), fRsi_sin_funda: r3(p.termico.sin.fRsi), reduccion: p.termico.reduccion === null ? null : r3(p.termico.reduccion), muro: p.termico.muro, metodo: p.termico.metodo } : null,
    co2: p.co2 || null, imagenes: (p.imagenes || []).map((i) => api + i), tienda: `https://aislantech.es/fundas-premarco/#${encodeURIComponent(p.ref)}`,
  };
}

function paginaCatalogoFundas(c) {
  const eur = (v) => (Number.isFinite(v) ? v.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }) : '—');
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Fundas de EPS para premarco · Aislantech', itemListElement: c.fundas.map((f, i) => ({
    '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', sku: f.ref, name: f.nombre, description: f.descripcion || f.nombre, brand: { '@type': 'Brand', name: 'Aislantech' }, image: f.imagenes[0], url: f.tienda,
      offers: { '@type': 'Offer', price: f.precios_sin_iva.barra_2m, priceCurrency: 'EUR', url: f.tienda, priceSpecification: { '@type': 'UnitPriceSpecification', price: f.precios_sin_iva.barra_2m, priceCurrency: 'EUR', valueAddedTaxIncluded: false, referenceQuantity: { '@type': 'QuantitativeValue', value: 2, unitCode: 'MTR' } } } } })) };
  const filas = c.fundas.map((f) => `<tr><td><b>${escHtml(f.ref)}</b><br>${escHtml(f.nombre)}</td><td>${escHtml(f.perfil_premarco)}${f.metal_premarco ? ` (${escHtml(f.metal_premarco)})` : ''}</td><td>${escHtml(f.material)}</td>
    <td>${f.seccion_mm.ancho} × ${f.seccion_mm.alto} mm</td><td>${eur(f.precios_sin_iva.barra_2m)}</td><td>${eur(f.precios_sin_iva.escuadra)} / ${eur(f.precios_sin_iva.fijacion)}</td><td>${eur(f.precios_sin_iva.manipulacion_por_referencia)}</td>
    <td>${f.termico ? `Ψ ${f.termico.psi_con_funda.toFixed(3)} (sin funda ${f.termico.psi_sin_funda.toFixed(3)}) W/(m·K)` : '—'}</td></tr>
    <tr><td colspan="8"><small>${Object.entries(f.datos_tecnicos).map(([k, v]) => `${escHtml(k)}: ${escHtml(v)}`).join(' · ')}</small></td></tr>`).join('');
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Catálogo de fundas de EPS para premarco · Aislantech</title><meta name="description" content="Fundas de EPS grafitado para premarco metálico: referencias, medidas, precios sin IVA y datos técnicos.">
<link rel="canonical" href="https://aislantech.es/fundas-premarco/"><link rel="alternate" type="application/json" href="/api/v1/fundas">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:2rem auto;max-width:1100px;padding:0 1rem;color:#222}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:.4rem;text-align:left;vertical-align:top}small{color:#555}</style></head><body>
<h1>Fundas de EPS para premarco · Aislantech</h1>
<p>Versión en texto del catálogo de la <a href="${c.tienda}">tienda de fundas</a>, para buscadores y asistentes. Precios en euros <b>sin IVA</b> (IVA ${c.iva_porcentaje} %). ${escHtml(c.formula)}</p>
<p>Pedido: preparación ${eur(c.pedido.preparacion)} · portes barras de 2 m ${eur(c.pedido.portes_barras_2m)} · barras cortadas a 1 m ${eur(c.pedido.portes_barras_cortadas_1m)} · recogida en taller sin portes. ${escHtml(c.aviso)}</p>
<table><tr><th>Referencia</th><th>Premarco</th><th>Material</th><th>Sección</th><th>Barra 2 m</th><th>Escuadra / fijación</th><th>Manipulación</th><th>Térmica</th></tr>${filas}</table>
<p><small>Datos en JSON: <a href="/api/v1/fundas">/api/v1/fundas</a> · API de consulta: <a href="/api/v1">/api/v1</a> · <a href="${c.condiciones}">Condiciones de contratación</a>. Actualizado: ${escHtml(c.actualizado || '—')}</small></p></body></html>`;
  return new Response(html, { headers: { ...CORS_PUBLICO, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': CACHE_PUBLICO, 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'" } });
}

// ---- Distanciadores (configurador-distanciadores): mismo cálculo que la web y los pedidos (BLOQUE DISTANCIADORES) ----
// Etiquetas y valores por defecto de configurador-distanciadores/js/spacer.js (PARAMS); test-api.mjs comprueba que coinciden.
const PARAMS_DIST_API = {
  tubeD: ['Ø casquillo', 21.8], tubeL: ['Altura del casquillo (con placa)', 19.5], plateL: ['Largo de placa (a lo largo de la barra)', 40], plateW: ['Ancho de placa', 15.4],
  plateT: ['Grosor de placa', 7.5], husD: ['Ø husillo (rosca)', 16.3], husL: ['Largo del husillo (en la web, automático: altura del perfil)', 22], regMax: ['Carrera máxima (en la web, automática)', 18],
  reg: ['Regulación para ver (no cambia el precio)', 0], screwD: ['Ø tornillo a obra (nominal)', 5.5], csinkD: ['Ø avellanado (cabeza, ≤ llave)', 10], clear: ['Holgura de taladro', 0.5],
  accessD: ['Ø taladro de acceso (0 = sin)', 14],
};
const NOTA_PEDIDO_DIST = 'Para pedir hay que cargar en el configurador el DXF de la sección del perfil de la carpintería: la web coloca el distanciador, calcula el mecanizado y genera el plano. El precio solo depende de las medidas del distanciador y del pack.';
function opcionesDist(info) {
  return {
    producto: 'Distanciador regulable para carpintería, impreso en 3D en PETG con fibra de carbono (casquillo con placa + husillo roscado)',
    parametros: Object.fromEntries(Object.entries(PARAMS_DIST_API).map(([k, [etiqueta, def]]) => [k, { etiqueta, unidad: 'mm', minimo: RANGOS_DIST[k][0], maximo: RANGOS_DIST[k][1], por_defecto: def }])),
    automaticos: 'La llave Allen (hexAF) es siempre la mayor que cabe en el husillo. Si las medidas no son coherentes se ajustan (husillo dentro del casquillo, placa que lo cubre…): la cotización devuelve las medidas ajustadas.',
    packs: Object.fromEntries(Object.entries(PACKS_DIST).map(([k, v]) => [k, { unidades: v.uds, nombre: v.texto }])), packs_maximo: 999,
    precio: 'Precio unitario = gramos × €/g + manipulación y envío de la línea ÷ piezas (a céntimos). Sin IVA. Envío a España peninsular incluido.',
    tarifa: info, configurador: 'https://aislantech.es/configurador-distanciadores/', como_pedir: NOTA_PEDIDO_DIST,
  };
}
function cotizarDist(q, t, info) {
  const params = {}, desconocidos = [];
  for (const [k, v] of q) { if (k in PARAMS_DIST_API) params[k] = Number(v); else if (k !== 'pack' && k !== 'packs') desconocidos.push(k); }
  const pedido = { pack: q.get('pack') || 'ventana', packs: q.has('packs') ? Number(q.get('packs')) : 1 };
  if (!Object.prototype.hasOwnProperty.call(PACKS_DIST, pedido.pack)) return { status: 400, cuerpo: { error: `Pack no válido: ${Object.keys(PACKS_DIST).join(', ')}.` } };
  const entrada = { ...Object.fromEntries(Object.entries(PARAMS_DIST_API).map(([k, [, d]]) => [k, d])), ...params };
  const malos = Object.entries(params).filter(([, v]) => !Number.isFinite(v)).map(([k]) => k);
  if (malos.length) return { status: 400, cuerpo: { error: `Valores no numéricos: ${malos.join(', ')}.` } };
  const calc = pedidoDist([{ params: entrada, pack: pedido }], t);
  if (calc.error) return { status: 400, cuerpo: { error: calc.error } };
  const l = calc.lineas[0], ajustados = Object.keys(PARAMS_DIST_API).filter((k) => Math.abs((l.params[k] ?? 0) - entrada[k]) > 1e-9);
  const avisos = [];
  if (desconocidos.length) avisos.push(`Parámetros desconocidos (no se han usado): ${desconocidos.join(', ')}`);
  if (ajustados.length) avisos.push(`Medidas ajustadas a los rangos o a la coherencia entre piezas: ${ajustados.map((k) => `${k} ${entrada[k]} → ${r3(l.params[k])}`).join(', ')}`);
  const iva = red2Dist(l.subtotal * IVA);
  return { status: 200, cuerpo: {
    producto: 'Distanciador regulable impreso en 3D (PETG-CF)', medidas_mm: Object.fromEntries(Object.entries(l.params).map(([k, v]) => [k, r3(v)])),
    pack: { tipo: l.pack.pack, nombre: PACKS_DIST[l.pack.pack].texto, packs: l.pack.packs, piezas: l.cantidad },
    pieza: { volumen_cm3: r3(l.volumen), gramos: r3(l.gramos) },
    precio: { moneda: 'EUR', unidad_sin_iva: l.precioUnitario, subtotal_sin_iva: l.subtotal, iva_porcentaje: IVA * 100, iva, total_con_iva: red2Dist(l.subtotal + iva),
      incluye: 'Piezas impresas, manipulación y envío a España peninsular.', tarifa: info,
      aviso: info.origen === 'tarifa vigente' ? 'Precio de la tarifa vigente: es el que se cobra al hacer el pedido en el configurador mientras no cambie la tarifa.' : 'No se ha podido leer la tarifa vigente: precio con la tarifa de referencia. Confírmalo en el configurador.' },
    enlaces: { configurador: 'https://aislantech.es/configurador-distanciadores/', condiciones: URL_CONDICIONES_DIST }, como_pedir: NOTA_PEDIDO_DIST, avisos,
  } };
}

function paginaCatalogoCajon(c) {
  const eur = (v) => (Number.isFinite(v) ? v.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }) : '—');
  const web = 'https://aislantech.es/presupuestador-cajon/';
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Cajón túnel para persiana a medida · series de catálogo · Aislantech', itemListElement: c.series.map((s, i) => ({
    '@type': 'ListItem', position: i + 1, item: { '@type': 'Product', sku: s.sku, name: `Cajón túnel ${s.P} × ${s.H} mm, pared interior ${s.L} mm`, brand: { '@type': 'Brand', name: 'Aislantech' }, url: s.web,
      description: `Cajón túnel de EPS grafitado a medida para persiana enrollable: sección ${s.P} × ${s.H} mm, pared interior ${s.L} mm, cámara del rollo Ø ${s.camara_rollo_mm} mm. Perfiles T de acero galvanizado y testeros de OSB. Se fabrica a la longitud del hueco más los apoyos.`,
      offers: { '@type': 'AggregateOffer', priceCurrency: 'EUR', lowPrice: Math.min(...s.precios.map((p) => p.unidad_sin_iva)), highPrice: Math.max(...s.precios.map((p) => p.unidad_sin_iva)), offerCount: s.precios.length,
        offers: s.precios.map((p) => ({ '@type': 'Offer', name: `Hueco de ${p.ancho} mm (cajón de ${p.longitud} mm)`, price: p.unidad_sin_iva, priceCurrency: 'EUR', url: s.web.replace('ancho=1400', `ancho=${p.ancho}`),
          priceSpecification: { '@type': 'UnitPriceSpecification', price: p.unidad_sin_iva, priceCurrency: 'EUR', valueAddedTaxIncluded: false } })) } } })) };
  const filas = c.series.map((s) => `<tr><td><b>${escHtml(s.sku)}</b></td><td>${s.P} × ${s.H}</td><td>${s.L}</td><td>Ø ${s.camara_rollo_mm}</td>${s.precios.map((p) => `<td>${eur(p.unidad_sin_iva)}</td>`).join('')}<td><a href="${escHtml(s.web)}">abrir</a> · <a href="${escHtml(s.cotizar)}">JSON</a></td></tr>`).join('');
  const html = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cajón túnel para persiana a medida · catálogo y precios · Aislantech</title><meta name="description" content="Cajón túnel de EPS grafitado a medida para persiana enrollable: series de catálogo, medidas y precios sin IVA por ancho de hueco.">
<link rel="canonical" href="https://pagos.aislantech.es/catalogo/cajon"><link rel="alternate" type="application/json" href="/api/v1/cajon/opciones">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:2rem auto;max-width:1100px;padding:0 1rem;color:#222}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ddd;padding:.4rem;text-align:left;vertical-align:top}small{color:#555}</style></head><body>
<h1>Cajón túnel para persiana a medida · Aislantech</h1>
<p>Versión en texto del <a href="${web}">presupuestador de cajón túnel</a>, para buscadores y asistentes. Cajón de EPS grafitado con perfiles T de acero galvanizado y testeros de OSB, fabricado a la longitud del hueco más los apoyos (80 + 80 mm por defecto). Series de catálogo (profundidad × altura y pared interior frente al rollo, en mm); además se hacen medidas personalizadas y gran formato, con revisión técnica.</p>
<p>Precio por unidad en euros <b>sin IVA</b> (IVA ${c.iva_porcentaje} %), con las opciones por defecto: EPS grafitado, testeros de OSB de 15 mm y sin lámina acústica. No incluye las cartelas al forjado, que la web añade si la flecha lo pide. Entrega en 2 semanas; envío gratuito a la provincia de Barcelona en pedidos desde ${eur(c.minimo_envio_barcelona)} sin IVA; si no, recogida en taller o transporte a consultar. ${escHtml(c.aviso)}</p>
<table><tr><th>Serie</th><th>Sección</th><th>Pared int.</th><th>Cámara</th>${c.anchos.map((a) => `<th>Hueco ${a}</th>`).join('')}<th></th></tr>${filas}</table>
<p>Para cualquier otra medida, cantidad u opción: <a href="/api/v1/cajon/cotizar?ancho=1400&amp;P=270&amp;L=35">/api/v1/cajon/cotizar</a> (una configuración) o <a href="/api/v1/cajon/presupuesto?lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,P:270,L:35,cantidad:2">/api/v1/cajon/presupuesto</a> (varias líneas y un enlace que las abre en la web). El pedido y el pago se hacen en la web.</p>
<p><small>Parámetros: <a href="/api/v1/cajon/opciones">/api/v1/cajon/opciones</a> · API: <a href="/api/v1">/api/v1</a> · <a href="https://aislantech.es/condiciones-contratacion.html">Condiciones de contratación</a> · Tarifa: ${escHtml(c.tarifa.origen || '—')}${c.tarifa.actualizada ? `, actualizada el ${escHtml(new Date(c.tarifa.actualizada).toLocaleDateString('es-ES'))}` : ''}</small></p></body></html>`;
  return new Response(html, { headers: { ...CORS_PUBLICO, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': CACHE_PUBLICO, 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } });
}

// ============================================================================
//  SERVIDOR MCP (Model Context Protocol, transporte Streamable HTTP, sin estado y sin sesiones)
//  Solo herramientas de consulta: no hay ninguna que haga pedidos ni pagos. POST /mcp con JSON-RPC 2.0.
// ============================================================================
const CORS_MCP = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, GET, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id', 'Access-Control-Max-Age': '86400' };
const MCP_VERSIONES = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const MCP_MAX_BYTES = 64 * 1024;
const MCP_INSTRUCCIONES = 'Aislantech (Caldes d\'Estrac, Barcelona) fabrica cajón túnel para persiana a medida, fundas de EPS para premarco y distanciadores impresos en 3D. '
  + 'Estas herramientas son de solo lectura: dan precios de la tarifa vigente (sin IVA salvo que se indique), datos técnicos y enlaces. '
  + 'Ninguna hace pedidos: el pedido y el pago los hace siempre una persona en la web. Para varios cajones usa presupuesto_cajon y da al usuario el enlace «presupuesto_web», que abre la web con todas las líneas cargadas. '
  + 'Consulta opciones_cajon antes de cotizar si no conoces los parámetros. La acústica es una estimación por ley de masa y la flecha solo la calcula la web; cita los avisos que acompañan a los datos.';
const propCajon = {
  ancho: { type: 'number', description: 'Ancho del hueco (mm), 400–4000' }, alto: { type: 'number', description: 'Alto del hueco (mm), opcional' },
  apoyoIzq: { type: 'number', description: 'Apoyo izquierdo (mm), por defecto 80' }, apoyoDer: { type: 'number', description: 'Apoyo derecho (mm), por defecto 80' },
  P: { type: 'number', description: 'Profundidad (mm). Catálogo: 210, 250, 270' }, L: { type: 'number', description: 'Pared interior mínima frente al rollo (mm). Catálogo: 25, 35, 45' },
  H: { type: 'number', description: 'Altura (mm), solo a medida' }, personalizada: { type: 'boolean', description: 'Medidas fuera de catálogo (revisión técnica)' }, grande: { type: 'boolean', description: 'Gran formato (P y H 280–380)' },
  testero: { type: 'number', enum: [15, 9], description: 'Testero de OSB (mm)' }, material: { type: 'string', enum: ['eps_g', 'eps'], description: 'eps_g = EPS grafitado (por defecto), eps = blanco' },
  lamina: { type: 'number', enum: [0, 3, 4, 5], description: 'Lámina acústica (mm)' }, pyl: { type: 'boolean', description: 'Placa de yeso de obra en la cara interior (no se suministra)' },
  pylCapas: { type: 'number', enum: [1, 2] }, pylEspesor: { type: 'number', enum: [12.5, 15] }, pylTipo: { type: 'string', enum: ['estandar', 'acustica'] },
  premarco: { type: 'string', description: 'Premarco de catálogo sobre el que apoya (ver opciones_cajon)' }, recSup: { type: 'number', description: 'Recrecido superior (mm), 0 o 10–200' },
  recInt: { type: 'number', description: 'Recrecido interior (mm)' }, recExt: { type: 'number', description: 'Recrecido exterior (mm)' },
  cantidad: { type: 'integer', description: 'Unidades, 1–200' }, referencia: { type: 'string', description: 'Texto libre, p. ej. la estancia' },
};
const propFlecha = {
  marco: { type: 'string', enum: ['alu60', 'alu70', 'alu85', 'pvc', 'nd', 'propio'], description: 'Marco de la ventana, para la flecha que calcula la web' }, inercia: { type: 'number', description: 'Inercia del perfil (cm⁴), con marco=propio' },
  inerciaMat: { type: 'string', enum: ['aluminio', 'acero', 'madera'] }, revoco: { type: 'number', description: 'Revoco exterior con malla (mm), 0–40' },
  cartelas: { type: 'string', description: 'auto o 0–6' }, salida: { type: 'string', enum: ['ext', 'int'], description: 'Salida de la persiana' },
};
const propDist = Object.fromEntries(Object.entries(PARAMS_DIST_API).map(([k, [etiqueta, def]]) => [k, { type: 'number', description: `${etiqueta} (mm), ${RANGOS_DIST[k][0]}–${RANGOS_DIST[k][1]}, por defecto ${def}` }]));
const soloLectura = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const HERRAMIENTAS_MCP = [
  { name: 'opciones_cajon', title: 'Opciones del cajón túnel', description: 'Parámetros admitidos del cajón túnel a medida, límites, series de catálogo y valores por defecto.', inputSchema: { type: 'object', properties: {} } },
  { name: 'cotizar_cajon', title: 'Cotizar un cajón túnel', description: 'Precio (sin y con IVA), entrega, acústica estimada, huella de CO₂ y enlaces (web configurada, añadir al presupuesto y DXF) de una configuración de cajón túnel.', inputSchema: { type: 'object', properties: propCajon, required: ['ancho'] } },
  { name: 'presupuesto_cajon', title: 'Presupuesto de varios cajones', description: 'Presupuesto de una obra con varias líneas de cajón túnel: precio de cada línea, totales, envío y un único enlace que abre la web con todas las líneas cargadas para que la persona revise y haga el pedido.',
    inputSchema: { type: 'object', properties: { lineas: { type: 'array', minItems: 1, maxItems: 50, items: { type: 'object', properties: { ...propCajon, ...propFlecha }, required: ['ancho'] } },
      zona: { type: 'string', enum: ['A', 'B', 'C'], description: 'Zona eólica del CTE (para la flecha en la web)' }, entorno: { type: 'string', enum: ['I', 'II', 'III', 'IV', 'V'] }, altura: { type: 'number', description: 'Altura del hueco más alto (m)' } }, required: ['lineas'] } },
  { name: 'catalogo_fundas', title: 'Catálogo de fundas para premarco', description: 'Fundas de EPS para premarco metálico: referencias, medidas, precios sin IVA, datos técnicos, Ψ y fRsi, y CO₂.', inputSchema: { type: 'object', properties: {} } },
  { name: 'opciones_distanciadores', title: 'Opciones de los distanciadores', description: 'Medidas admitidas de los distanciadores regulables impresos en 3D, valores por defecto y packs.', inputSchema: { type: 'object', properties: {} } },
  { name: 'cotizar_distanciador', title: 'Cotizar distanciadores', description: 'Peso y precio de un distanciador por packs (envío a España peninsular incluido). Para pedir hace falta el DXF del perfil en el configurador web.',
    inputSchema: { type: 'object', properties: { ...propDist, pack: { type: 'string', enum: Object.keys(PACKS_DIST) }, packs: { type: 'integer', minimum: 1, maximum: 999 } } } },
].map((h) => ({ ...h, annotations: { title: h.title, ...soloLectura } }));

const consulta = (args, claves) => { const q = new URLSearchParams(); for (const [k, v] of Object.entries(args || {})) if ((!claves || claves.includes(k)) && v !== undefined && v !== null) q.set(k, typeof v === 'boolean' ? (v ? '1' : '0') : String(v)); return q; };
async function llamarHerramientaMcp(nombre, args, env) {
  const api = HOST_API;
  if (['opciones_cajon', 'cotizar_cajon', 'presupuesto_cajon'].includes(nombre)) {
    const panel = await leerPrecios(env, CONJUNTOS.cajon), tar = tarifaCajon(panel);
    const info = { api, origen: panel.origen === 'panel' ? 'tarifa vigente' : 'tarifa por defecto', actualizado: panel.actualizado || null };
    if (nombre === 'opciones_cajon') return { status: 200, cuerpo: { ...opcionesCajon(tar), tarifa: { origen: info.origen, actualizada: info.actualizado } } };
    if (nombre === 'cotizar_cajon') return cotizarCajon(consulta(args, Object.keys(propCajon)), tar, info);
    return presupuestoDeObjetos(args && args.lineas, { zona: args && args.zona, entorno: args && args.entorno, altura: args && args.altura }, tar, info);
  }
  if (nombre === 'catalogo_fundas') return { status: 200, cuerpo: await catalogoFundasApi(env, api) };
  if (nombre === 'opciones_distanciadores' || nombre === 'cotizar_distanciador') {
    const t = await leerPrecios(env, CONJUNTOS.distanciadores), info = { origen: t.origen === 'panel' ? 'tarifa vigente' : 'tarifa por defecto', actualizada: t.actualizado || null };
    return nombre === 'opciones_distanciadores' ? { status: 200, cuerpo: opcionesDist(info) } : cotizarDist(consulta(args), t, info);
  }
  return null;
}

async function respuestaMcp(m, env) {
  const ok = (result) => ({ jsonrpc: '2.0', id: m.id, result }), mal = (code, message) => ({ jsonrpc: '2.0', id: m.id ?? null, error: { code, message } });
  if (!m || typeof m !== 'object' || m.jsonrpc !== '2.0' || typeof m.method !== 'string') return mal(-32600, 'Petición JSON-RPC no válida');
  const notificacion = !('id' in m);
  if (notificacion) return null;                                   // notifications/initialized, cancelled…: sin respuesta
  const p = m.params || {};
  switch (m.method) {
    case 'initialize': {
      const v = MCP_VERSIONES.includes(p.protocolVersion) ? p.protocolVersion : MCP_VERSIONES[0];
      return ok({ protocolVersion: v, capabilities: { tools: { listChanged: false } }, serverInfo: { name: 'aislantech', title: 'Aislantech · consulta de precios y datos técnicos', version: '1.0.0', websiteUrl: 'https://aislantech.es' }, instructions: MCP_INSTRUCCIONES });
    }
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: HERRAMIENTAS_MCP });
    case 'tools/call': {
      if (!HERRAMIENTAS_MCP.some((h) => h.name === p.name)) return mal(-32602, `Herramienta desconocida: ${p.name}`);
      try {
        const r = await llamarHerramientaMcp(p.name, p.arguments || {}, env);
        return ok({ content: [{ type: 'text', text: JSON.stringify(r.cuerpo) }], structuredContent: r.cuerpo, isError: r.status !== 200 });
      } catch (e) { console.error('MCP', p.name, e); return ok({ content: [{ type: 'text', text: 'Error interno al calcular.' }], isError: true }); }
    }
    case 'resources/list': return ok({ resources: [] });
    case 'prompts/list': return ok({ prompts: [] });
    default: return mal(-32601, `Método no disponible: ${m.method}`);
  }
}

async function handleMcp(request, env) {
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS_MCP, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS_MCP });
  if (request.method !== 'POST') return new Response(request.method === 'GET' ? 'Servidor MCP de Aislantech (Streamable HTTP, solo lectura): envía JSON-RPC por POST. Documentación: https://aislantech.es/llms.txt' : null,
    { status: 405, headers: { ...CORS_MCP, Allow: 'POST, OPTIONS', 'Content-Type': 'text/plain; charset=utf-8' } });
  const texto = await request.text();
  if (texto.length > MCP_MAX_BYTES) return json({ jsonrpc: '2.0', id: null, error: { code: -32600, message: 'Petición demasiado grande' } }, 413);
  let cuerpo;
  try { cuerpo = JSON.parse(texto); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON no válido' } }, 400); }
  const lote = Array.isArray(cuerpo), mensajes = lote ? cuerpo.slice(0, 20) : [cuerpo];
  const respuestas = (await Promise.all(mensajes.map((m) => respuestaMcp(m, env)))).filter(Boolean);
  if (!respuestas.length) return new Response(null, { status: 202, headers: CORS_MCP });
  return json(lote ? respuestas : respuestas[0]);
}

function indiceApi(api) {
  return {
    nombre: 'API de consulta de Aislantech', version: 'v1',
    descripcion: 'Solo lectura. Precios de la tarifa vigente (los que se cobran al pedir en la web), datos técnicos, huella de CO₂ y DXF calculados con el mismo código que las herramientas de aislantech.es. Los pedidos y pagos se hacen solo en la web.',
    recursos: {
      [`${api}/api/v1/cajon/opciones`]: 'Cajón túnel: parámetros admitidos, límites y valores por defecto',
      [`${api}/api/v1/cajon/cotizar?ancho=1400&P=270&L=35&lamina=5&cantidad=18`]: 'Cajón túnel: precio (sin y con IVA), plazo y entrega, acústica estimada, huella de CO₂ y enlaces (web configurada y DXF)',
      [`${api}/api/v1/cajon/presupuesto?lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,P:270,L:35,cantidad:2`]: 'Cajón túnel: presupuesto de varias líneas (precio de cada una y totales) y un único enlace que abre la web con todas cargadas para revisar y pedir',
      [`${api}/api/v1/cajon/dxf?ancho=1400&P=270&L=35`]: 'Cajón túnel: DXF de la sección (mismos parámetros que cotizar)',
      [`${api}/catalogo/cajon`]: 'Cajón túnel: series de catálogo con precios de referencia en HTML (schema.org Product)',
      [`${api}/api/v1/distanciadores/opciones`]: 'Distanciadores: medidas admitidas, valores por defecto y packs',
      [`${api}/api/v1/distanciadores/cotizar?tubeD=21.8&tubeL=19.5&pack=ventana&packs=2`]: 'Distanciadores: peso y precio de una configuración por packs',
      [`${api}/mcp`]: 'Servidor MCP (Streamable HTTP, solo lectura) con las mismas consultas, para conectarlo a un asistente de IA',
      [`${api}/api/v1/fundas`]: 'Fundas de EPS para premarco: catálogo con precios sin IVA, datos técnicos, térmica y CO₂',
      [`${api}/catalogo/fundas`]: 'El mismo catálogo de fundas en HTML (schema.org Product)',
      [`${api}/api/v1/openapi.json`]: 'Descripción OpenAPI 3.1',
    },
    documentacion: 'https://aislantech.es/llms.txt', contacto: 'info@aislantech.es',
  };
}

function openApi(api) {
  const p = (name, description, type = 'number', extra = {}) => ({ name, in: 'query', required: name === 'ancho', description, schema: { type, ...extra } });
  const paramsCajon = [
    p('ancho', 'Ancho del hueco (mm). Obligatorio.'), p('alto', 'Alto del hueco (mm), opcional'), p('apoyoIzq', 'Apoyo izquierdo (mm), por defecto 80'), p('apoyoDer', 'Apoyo derecho (mm), por defecto 80'),
    p('P', 'Profundidad (mm): catálogo 210, 250, 270'), p('L', 'Pared interior mínima (mm): catálogo 25, 35, 45'), p('H', 'Altura (mm): en catálogo, igual a la profundidad; a medida, también si no se indica'),
    p('personalizada', '1 = medidas fuera de catálogo', 'integer', { enum: [0, 1] }), p('grande', '1 = gran formato', 'integer', { enum: [0, 1] }),
    p('testero', 'Testero OSB (mm)', 'integer', { enum: [15, 9] }), p('material', 'Id del material (ver /cajon/opciones)', 'string'), p('lamina', 'Lámina acústica (mm)', 'integer', { enum: [0, 3, 4, 5] }),
    p('pyl', '1 = placa de yeso de obra en la cara interior', 'integer', { enum: [0, 1] }), p('pylCapas', 'Capas de placa', 'integer', { enum: [1, 2] }), p('pylEspesor', 'Espesor de placa (mm)', 'number', { enum: [12.5, 15] }),
    p('pylTipo', 'Tipo de placa', 'string', { enum: ['estandar', 'acustica'] }), p('premarco', 'Premarco de catálogo (ver /cajon/opciones)', 'string'),
    p('recSup', 'Recrecido superior (mm), 0 o 10–200'), p('recInt', 'Recrecido interior (mm), 0 o 10–200'), p('recExt', 'Recrecido exterior (mm), 0 o 10–200'),
    p('cantidad', 'Unidades (1–200), por defecto 1', 'integer'), p('referencia', 'Texto libre', 'string'),
  ];
  const json = (d) => ({ description: d, content: { 'application/json': { schema: { type: 'object' } } } });
  return {
    openapi: '3.1.0',
    info: { title: 'Aislantech · API de consulta', version: '1', description: 'Solo lectura. Precios de la tarifa vigente: son los que se cobran al hacer el pedido en https://aislantech.es mientras no cambie la tarifa. Pedidos y pagos solo en la web.', contact: { email: 'info@aislantech.es' } },
    servers: [{ url: api }],
    paths: {
      '/api/v1/cajon/opciones': { get: { operationId: 'opcionesCajon', summary: 'Parámetros admitidos del cajón túnel', responses: { 200: json('Parámetros, límites y valores por defecto') } } },
      '/api/v1/cajon/cotizar': { get: { operationId: 'cotizarCajon', summary: 'Precio, acústica, CO₂ y enlaces de un cajón túnel', parameters: paramsCajon, responses: { 200: json('Cotización con la tarifa vigente'), 400: json('Configuración no válida: «detalles» dice por qué') } } },
      '/api/v1/cajon/dxf': { get: { operationId: 'dxfCajon', summary: 'DXF de la sección del cajón túnel', parameters: paramsCajon, responses: { 200: { description: 'Archivo DXF', content: { 'application/dxf': { schema: { type: 'string', format: 'binary' } } } }, 400: json('Configuración no válida') } } },
      '/api/v1/cajon/presupuesto': { get: { operationId: 'presupuestoCajon', summary: 'Presupuesto de varias líneas de cajón túnel y enlace que las abre en la web',
        parameters: [{ name: 'lineas', in: 'query', required: true, description: 'Líneas separadas por «;», campos por «,» y clave:valor (mismos nombres que cotizar, más marco, inercia, inerciaMat, revoco, cartelas y salida para la flecha que calcula la web). Valores con encodeURIComponent. Máximo 50 líneas. Ejemplo: ancho:1400,P:270,L:35,cantidad:4;ancho:1800,P:270,L:35,cantidad:2', schema: { type: 'string' } },
          p('zona', 'Zona eólica del CTE (A, B, C), para la flecha en la web', 'string', { enum: ['A', 'B', 'C'] }), p('entorno', 'Entorno (I–V)', 'string', { enum: ['I', 'II', 'III', 'IV', 'V'] }), p('altura', 'Altura del hueco más alto (m)')],
        responses: { 200: json('Precio de cada línea, totales, entrega y enlaces.presupuesto_web'), 400: json('Líneas no válidas: «errores» dice cuáles y por qué') } } },
      '/api/v1/distanciadores/opciones': { get: { operationId: 'opcionesDistanciadores', summary: 'Medidas admitidas, valores por defecto y packs de los distanciadores', responses: { 200: json('Parámetros y packs') } } },
      '/api/v1/distanciadores/cotizar': { get: { operationId: 'cotizarDistanciador', summary: 'Peso y precio de un distanciador por packs',
        parameters: [...Object.entries(PARAMS_DIST_API).map(([k, [e, d]]) => p(k, `${e} (mm), por defecto ${d}`)), p('pack', 'Pack', 'string', { enum: Object.keys(PACKS_DIST) }), p('packs', 'Número de packs (1–999)', 'integer')],
        responses: { 200: json('Medidas ajustadas, peso y precio'), 400: json('Parámetros no válidos') } } },
      '/api/v1/fundas': { get: { operationId: 'catalogoFundas', summary: 'Catálogo de fundas de EPS para premarco', responses: { 200: json('Fundas con precios sin IVA y datos técnicos') } } },
    },
  };
}

const textoError = (msg, status, corsHeaders) =>
  new Response(msg, { status, headers: { ...corsHeaders, 'Content-Type': 'text/plain; charset=utf-8' } });

// ============================================================================
//  ESTADO (diagnóstico): solo dice qué está configurado, nunca los valores
// ============================================================================
async function handleEstado(env, corsHeaders, pedido) {
  const hay = (v) => (v ? 'sí' : 'NO');
  const json = (o) => new Response(JSON.stringify(o, null, 2), { headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  if (pedido) {
    // Estado de un pedido concreto (sin datos personales)
    if (!/^\d{4}[0-9A-Za-z]{0,8}$/.test(pedido)) return json({ error: 'número de pedido no válido' });
    const raw = await env.ORDERS.get(pedido);
    if (!raw) return json({ pedido, encontrado: false, nota: 'No existe, caducó (sin pagar > 3 días) o la notificación de Redsys nunca llegó' });
    const o = JSON.parse(raw);
    return json({
      pedido, encontrado: true, estado: o.status, total: o.total, codigoRedsys: o.responseCode || null,
      creado: new Date(o.createdAt).toISOString(), pagado: o.paidAt ? new Date(o.paidAt).toISOString() : null,
      archivos: o.fileCount, emails: o.emails || 'no enviados (el pago no se ha notificado como autorizado)',
    });
  }
  const estado = {
    version: VERSION_WORKER,
    r2_BUCKET: hay(env.BUCKET), kv_ORDERS: hay(env.ORDERS),
    RESEND_API_KEY: hay(env.RESEND_API_KEY), EMAIL_TO: hay(env.EMAIL_TO),
    REDSYS_MERCHANT_CODE: hay(env.REDSYS_MERCHANT_CODE), REDSYS_SECRET_KEY: hay(env.REDSYS_SECRET_KEY),
    REDSYS_URL: env.REDSYS_URL ? (env.REDSYS_URL.includes('sis-t') ? 'pruebas (sis-t)' : 'REAL') : 'pruebas (por defecto)',
    WORKER_URL: env.WORKER_URL || 'NO', FRONTEND_URL: env.FRONTEND_URL || 'NO',
    DOWNLOAD_SECRET: hay(env.DOWNLOAD_SECRET),
    ADMIN_PASSWORD: env.ADMIN_PASSWORD ? (String(env.ADMIN_PASSWORD).length >= 12 ? 'sí' : 'DEMASIADO CORTA (mín. 12)') : 'NO',
    precios: (await leerPrecios(env)).origen,
    preciosCajon: (await leerPrecios(env, CONJUNTOS.cajon)).origen,
    ADMIN_PASSWORD_CAJON: env.ADMIN_PASSWORD_CAJON ? (String(env.ADMIN_PASSWORD_CAJON).length >= 12 ? 'sí' : 'DEMASIADO CORTA (mín. 12)') : 'no (usa ADMIN_PASSWORD)',
  };
  return json(estado);
}

// ============================================================================
//  PANEL DE PRECIOS (/admin)
// ============================================================================
async function handlePreciosPublicos(env, corsHeaders, c = CONJUNTOS.eps) {
  const p = await leerPrecios(env, c);
  return new Response(JSON.stringify(p), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

const jsonAdmin = (o, status = 200) => new Response(JSON.stringify(o), {
  status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
});

// Comprueba la contraseña del panel, con bloqueo tras 10 fallos (15 min por IP).
async function comprobarAdmin(request, env, password, c = CONJUNTOS.eps) {
  const clave = String((c.secreto && env[c.secreto]) || env.ADMIN_PASSWORD || '');
  if (clave.length < 12) return 'El panel está desactivado: falta el secreto ADMIN_PASSWORD (mínimo 12 caracteres) en Cloudflare.';
  const ip = request.headers.get('CF-Connecting-IP') || 'desconocida';
  const claveFallos = `admin-fallos:${ip}`;
  const fallos = parseInt((await env.ORDERS.get(claveFallos)) || '0', 10);
  if (fallos >= 10) return 'Demasiados intentos fallidos. Espera 15 minutos.';
  const h = (x) => createHash('sha256').update(String(x)).digest();
  if (!timingSafeEqual(h(password || ''), h(clave))) {
    await env.ORDERS.put(claveFallos, String(fallos + 1), { expirationTtl: 900 });
    return 'Contraseña incorrecta.';
  }
  return null;
}

async function handleGuardarPrecios(request, env, c = CONJUNTOS.eps) {
  let body;
  try { body = await request.json(); } catch { return jsonAdmin({ error: 'Petición no válida.' }, 400); }
  const errorAuth = await comprobarAdmin(request, env, body.password, c);
  if (errorAuth) return jsonAdmin({ error: errorAuth }, 403);
  if (body.soloComprobar) return jsonAdmin({ ok: true });
  const v = validarPrecios(body.precios, c.campos);
  if (v.error) return jsonAdmin({ error: v.error }, 400);
  const anteriores = await leerPrecios(env, c);
  const actualizado = new Date().toISOString();
  await env.ORDERS.put(c.clave, JSON.stringify({ ...v.precios, actualizado }));
  // Historial: últimos 50 cambios (valores anteriores y nuevos)
  let historial = [];
  try { historial = JSON.parse((await env.ORDERS.get(c.historial)) || '[]'); } catch { historial = []; }
  const { actualizado: _a, origen: _o, ...antes } = anteriores;
  historial.unshift({ fecha: actualizado, antes, despues: v.precios });
  await env.ORDERS.put(c.historial, JSON.stringify(historial.slice(0, 50)));
  console.log('Precios actualizados desde el panel:', c.clave, JSON.stringify(v.precios));
  return jsonAdmin({ ok: true, precios: v.precios, actualizado });
}

async function handleHistorial(request, env, c = CONJUNTOS.eps) {
  let body;
  try { body = await request.json(); } catch { return jsonAdmin({ error: 'Petición no válida.' }, 400); }
  const errorAuth = await comprobarAdmin(request, env, body.password, c);
  if (errorAuth) return jsonAdmin({ error: errorAuth }, 403);
  let historial = [];
  try { historial = JSON.parse((await env.ORDERS.get(c.historial)) || '[]'); } catch { historial = []; }
  return jsonAdmin({ historial });
}

function paginaAdmin(c = CONJUNTOS.eps) {
  const campos = JSON.stringify(c.campos);
  const nav = Object.values(CONJUNTOS).map(o => o === c ? '<b>' + o.titulo + '</b>' : '<a href="' + o.panel + '">' + o.titulo + '</a>').join(' · ');
  const html = `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${c.titulo} – Aislantech</title>
<style>
  :root { --p:#B8860B; --t:#1f2937; --s:#6b7280; --b:#e5e7eb; --ok:#15803d; --err:#b91c1c; --bg:#f9fafb; }
  * { box-sizing:border-box; } body { margin:0; font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif; color:var(--t); background:var(--bg); }
  main { max-width:760px; margin:0 auto; padding:24px 16px 60px; }
  h1 { font-size:1.4rem; margin:0 0 4px; } .sub { color:var(--s); margin:0 0 20px; }
  .card { background:#fff; border:1px solid var(--b); border-radius:12px; padding:20px; margin-bottom:16px; }
  label { display:block; font-weight:600; margin-bottom:4px; }
  input { font:inherit; padding:8px 10px; border:1px solid #d1d5db; border-radius:8px; width:100%; }
  .fila { display:grid; grid-template-columns:1fr 150px; gap:12px; align-items:center; padding:12px 0; border-top:1px solid var(--b); }
  .fila:first-child { border-top:0; } .ayuda { color:var(--s); font-size:.85rem; font-weight:400; }
  .unidad { color:var(--s); font-size:.8rem; font-weight:400; } .cambiado input { border-color:var(--p); background:#fffbeb; }
  button { font:inherit; font-weight:600; padding:10px 18px; border-radius:999px; border:0; background:var(--p); color:#fff; cursor:pointer; }
  button.sec { background:#fff; color:var(--t); border:1px solid #d1d5db; } button:disabled { opacity:.5; cursor:default; }
  .msg { margin-top:12px; font-weight:600; } .msg.ok { color:var(--ok); } .msg.err { color:var(--err); }
  .acciones { display:flex; gap:10px; flex-wrap:wrap; margin-top:16px; }
  table { width:100%; border-collapse:collapse; font-size:.85rem; } td,th { text-align:left; padding:6px 4px; border-top:1px solid var(--b); }
  .oculto { display:none; } .ejemplo { background:#fffbeb; border-radius:8px; padding:10px 12px; font-size:.9rem; margin-top:12px; }
  @media (max-width:520px) { .fila { grid-template-columns:1fr; gap:6px; } }
  .nav { font-size:.85rem; margin:0 0 14px; color:var(--s); } .nav a { color:var(--p); }
</style></head><body><main>
<p class="nav">${nav}</p>
<h1>${c.titulo}</h1>
<p class="sub">${c.sub}</p>

<div class="card" id="login">
  <label for="pw">Contraseña del panel</label>
  <input type="password" id="pw" autocomplete="current-password">
  <div class="acciones"><button id="entrar">Entrar</button></div>
  <div class="msg" id="msgLogin"></div>
</div>

<div id="panel" class="oculto">
  <div class="card"><div id="campos"></div>
    <div class="ejemplo" id="ejemplo"></div>
    <div class="acciones">
      <button id="guardar" disabled>Guardar cambios</button>
      <button class="sec" id="deshacer" disabled>Descartar cambios</button>
      <button class="sec" id="defecto">Volver a los precios iniciales</button>
    </div>
    <div class="msg" id="msg"></div>
    <p class="ayuda" id="actualizado"></p>
  </div>
  <div class="card"><button class="sec" id="verHistorial">Ver historial de cambios</button><div id="historial"></div></div>
</div>
<script>
const CAMPOS = ${campos};
const DEFECTO = ${JSON.stringify(c.defecto)};
const API = ${JSON.stringify({ precios: c.api, guardar: c.apiGuardar, historial: c.apiHistorial })};
let actuales = null, password = '';
const $ = (id) => document.getElementById(id);
const fmt = (n) => Number(n).toLocaleString('es-ES', { maximumFractionDigits: 4 });
async function post(url, body) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password, ...body }) });
  const j = await r.json().catch(() => ({ error: 'Respuesta no válida del servidor.' }));
  if (!r.ok || j.error) throw new Error(j.error || 'Error ' + r.status);
  return j;
}
function leerFormulario() {
  const o = {}; for (const [k] of CAMPOS) o[k] = parseFloat(String($('c_' + k).value).replace(',', '.')); return o;
}
function pintar(valores) {
  $('campos').innerHTML = CAMPOS.map(([k, et, un, , , ay]) =>
    '<div class="fila" id="f_' + k + '"><div><label for="c_' + k + '">' + et + ' <span class="unidad">' + un + '</span></label>' +
    '<div class="ayuda">' + ay + '</div></div><input id="c_' + k + '" inputmode="decimal" value="' + String(valores[k]).replace('.', ',') + '"></div>').join('');
  for (const [k] of CAMPOS) $('c_' + k).addEventListener('input', revisar);
  revisar();
}
function revisar() {
  const f = leerFormulario(); let cambios = 0;
  for (const [k] of CAMPOS) { const c = f[k] !== actuales[k]; $('f_' + k).classList.toggle('cambiado', c); if (c) cambios++; }
  $('guardar').disabled = $('deshacer').disabled = cambios === 0;
  $('guardar').textContent = cambios ? 'Guardar ' + cambios + ' cambio' + (cambios > 1 ? 's' : '') : 'Guardar cambios';
  $('ejemplo').textContent = ejemplo(f);
}
function ejemplo(f) {
  ${c.ejemplo}
}
$('entrar').onclick = async () => {
  password = $('pw').value; $('msgLogin').className = 'msg'; $('msgLogin').textContent = 'Comprobando…';
  try {
    await post(API.guardar, { soloComprobar: true });
    actuales = await (await fetch(API.precios, { cache: 'no-store' })).json();
    $('login').classList.add('oculto'); $('panel').classList.remove('oculto');
    $('actualizado').textContent = actuales.actualizado ? 'Última modificación: ' + new Date(actuales.actualizado).toLocaleString('es-ES') : 'Se están usando los precios iniciales.';
    pintar(actuales);
  } catch (e) { $('msgLogin').className = 'msg err'; $('msgLogin').textContent = e.message; }
};
$('pw').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('entrar').click(); });
$('deshacer').onclick = () => { pintar(actuales); $('msg').textContent = ''; };
$('defecto').onclick = () => { pintar(DEFECTO); $('msg').className = 'msg'; $('msg').textContent = 'Valores iniciales cargados. Pulsa "Guardar" para aplicarlos.'; };
$('guardar').onclick = async () => {
  const f = leerFormulario();
  if (!confirm('¿Aplicar los nuevos precios en la web?')) return;
  $('guardar').disabled = true; $('msg').className = 'msg'; $('msg').textContent = 'Guardando…';
  try {
    const r = await post(API.guardar, { precios: f });
    actuales = { ...r.precios, actualizado: r.actualizado };
    pintar(actuales);
    $('actualizado').textContent = 'Última modificación: ' + new Date(r.actualizado).toLocaleString('es-ES');
    $('msg').className = 'msg ok'; $('msg').textContent = '✓ Guardado. La web usará los nuevos precios en un minuto aproximadamente.';
  } catch (e) { $('msg').className = 'msg err'; $('msg').textContent = e.message; revisar(); }
};
$('verHistorial').onclick = async () => {
  try {
    const { historial } = await post(API.historial, {});
    if (!historial.length) { $('historial').innerHTML = '<p class="ayuda">Todavía no hay cambios.</p>'; return; }
    const et = Object.fromEntries(CAMPOS.map(([k, e]) => [k, e]));
    $('historial').innerHTML = '<table><tr><th>Fecha</th><th>Cambio</th></tr>' + historial.map(h => {
      const difs = Object.keys(h.despues).filter(k => h.antes[k] !== h.despues[k]).map(k => et[k] + ': ' + fmt(h.antes[k]) + ' → ' + fmt(h.despues[k]));
      return '<tr><td>' + new Date(h.fecha).toLocaleString('es-ES') + '</td><td>' + (difs.join('<br>') || 'sin cambios') + '</td></tr>';
    }).join('') + '</table>';
  } catch (e) { $('historial').innerHTML = '<p class="msg err">' + e.message + '</p>'; }
};
</script></main></body></html>`;
  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store',
      'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex',
    },
  });
}

// ============================================================================
//  CREAR PEDIDO
// ============================================================================
async function handleOrder(request, env, corsHeaders) {
  try {
    const formData = await request.formData();
    const items = JSON.parse(formData.get('items') || '[]');
    const cliente = JSON.parse(formData.get('cliente') || '{}');
    const portes = parseFloat(formData.get('portes'));
    const totalCliente = parseFloat(formData.get('total'));
    const subtotalCliente = parseFloat(formData.get('subtotal'));
    const baseCliente = parseFloat(formData.get('baseImponible'));
    const ivaCliente = parseFloat(formData.get('iva'));
    const dxfFiles = formData.getAll('dxf').filter((f) => typeof f === 'object' && f !== null);

    // ---- Validaciones ----
    const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
    const c = {
      nombre: str(cliente.nombre, 120),
      email: str(cliente.email, 200),
      telefono: str(cliente.telefono, 40),
      direccion: str(cliente.direccion, 300),
      codigoPostal: str(cliente.codigoPostal, 5),
      facturacion: str(cliente.facturacion, 200),
      aceptaCondiciones: cliente.aceptaCondiciones === true,
      versionCondiciones: str(cliente.versionCondiciones, 20),
      fechaAceptacion: str(cliente.fechaAceptacion, 40),
    };
    const precios = await leerPrecios(env);
    // Modo de entrega (si no viene, versión antigua de la web: se deduce de los portes)
    let entrega = String(formData.get('entrega') || '');
    if (!entrega) entrega = portes === precios.portes1m && portes !== precios.portes2m ? 'envio1m' : 'envio2m';
    if (!ENTREGAS[entrega]) return textoError('Modo de entrega no válido.', 400, corsHeaders);
    const recogida = entrega === 'taller';
    if (!c.nombre || !c.telefono || (!recogida && !c.direccion)) return textoError('Faltan datos obligatorios del cliente.', 400, corsHeaders);
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return textoError('El email no es válido.', 400, corsHeaders);
    if (!recogida && !esCPPeninsular(c.codigoPostal)) return textoError('Solo realizamos envíos a España peninsular.', 400, corsHeaders);
    if (!c.aceptaCondiciones) return textoError('Debes aceptar las condiciones de contratación.', 400, corsHeaders);
    if (portes !== ENTREGAS[entrega].portes(precios)) return textoError('El precio ha cambiado o no coincide. Recarga la página y vuelve a calcular el presupuesto.', 409, corsHeaders);
    if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINEAS) return textoError('Pedido vacío o con demasiadas líneas.', 400, corsHeaders);
    if (dxfFiles.length === 0 || dxfFiles.length > MAX_ARCHIVOS) return textoError(`Número de archivos no válido (máximo ${MAX_ARCHIVOS}).`, 400, corsHeaders);
    for (const f of dxfFiles) {
      if (f.size > MAX_FILE_SIZE) return textoError(`El archivo ${f.name} supera 1 MB.`, 400, corsHeaders);
    }

    // ---- Recalcular el precio en el servidor ----
    const lineas = [];
    for (const it of items) {
      const cantidad = Number(it.cantidad);
      if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > MAX_CANTIDAD) return textoError('Cantidad no válida.', 400, corsHeaders);
      const id = String(it.id || '');
      const file = dxfFiles.find((f) => id && f.name.startsWith(id + '_'));
      if (!file) return textoError('Falta el archivo DXF de una línea del pedido.', 400, corsHeaders);
      let tol = Number(it.tolerancia);
      if (!Number.isFinite(tol)) tol = 0.01;
      tol = Math.min(1, Math.max(0.001, tol));
      const imp = importarDXF(await file.text(), tol);
      if (imp.error) return textoError(`${file.name}: ${imp.error}`, 422, corsHeaders);
      const puntos = imp.puntos;
      const r = calcularPrecioLinea(puntos, cantidad, precios);
      if (r.error) return textoError(`${file.name}: ${r.error}.`, 422, corsHeaders);
      const subtotalLineaCliente = parseFloat(it.subtotal);
      if (!Number.isFinite(subtotalLineaCliente) || Math.abs(subtotalLineaCliente - r.subtotal) > MARGEN_PRECIO(r.subtotal)) {
        console.error(`Línea ${file.name}: cliente ${it.subtotal} / servidor ${r.subtotal}`);
        return textoError('El precio ha cambiado o no coincide. Recarga la página y vuelve a calcular el presupuesto.', 409, corsHeaders);
      }
      lineas.push({
        subtotalCliente: subtotalLineaCliente,
        id,
        descripcion: str(it.descripcion, 200) || file.name,
        archivo: file.name,
        cantidad,
        tolerancia: tol,
        subtotal: r.subtotal,
        precioUnitario: r.subtotal / cantidad,
        anchoMm: r.anchoMm,
        altoMm: r.altoMm,
      });
    }

    // Total recalculado en el servidor (control anti-manipulación)
    const subtotalServidor = redondear2(lineas.reduce((acc, l) => acc + l.subtotal, 0));
    const totalServidor = redondear2(redondear2(subtotalServidor + precios.preparacionPedido + portes) * (1 + IVA));

    // Importes mostrados al cliente: deben ser coherentes entre sí (misma
    // fórmula que la web) y estar dentro del margen del recálculo.
    const preparacion = precios.preparacionPedido;
    const subtotal = subtotalCliente, baseImponible = baseCliente, iva = ivaCliente, total = totalCliente;
    const sumaLineasCliente = lineas.reduce((acc, l) => acc + l.subtotalCliente, 0);
    const coherente =
      [subtotal, baseImponible, iva, total].every(Number.isFinite) &&
      Math.abs(subtotal - sumaLineasCliente) <= 0.01 * lineas.length &&
      baseImponible === redondear2(subtotal + preparacion + portes) &&
      iva === redondear2(baseImponible * IVA) &&
      total === redondear2(baseImponible + iva) &&
      Math.abs(total - totalServidor) <= MARGEN_PRECIO(totalServidor);
    if (!coherente) {
      console.error(`Precio no coincide: cliente ${total} (base ${baseImponible}, iva ${iva}) / servidor ${totalServidor}`);
      return textoError('El precio ha cambiado o no coincide. Recarga la página y vuelve a calcular el presupuesto.', 409, corsHeaders);
    }

    // ---- Número de pedido Redsys (12 caracteres, 4 primeros numéricos) ----
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const orderId = `${random}${timestamp}`;

    // ---- Guardar DXF en R2 (zona de pendientes hasta que se pague) ----
    const archivos = [];
    for (const file of dxfFiles) {
      if (!lineas.some((l) => l.archivo === file.name)) continue; // solo los usados
      const nombre = file.name.replace(/[\/\\]/g, '_');
      await env.BUCKET.put(`pendientes/${orderId}/${nombre}`, await file.arrayBuffer(), {
        httpMetadata: { contentType: 'application/dxf' },
      });
      archivos.push(nombre);
    }

    const order = {
      cliente: c,
      items: lineas.map((l) => ({
        descripcion: l.descripcion, archivo: l.archivo, cantidad: l.cantidad, tolerancia: l.tolerancia,
        precioUnitario: redondear2(l.subtotalCliente / l.cantidad), subtotal: l.subtotalCliente,
        anchoMm: Math.round(l.anchoMm * 100) / 100, altoMm: Math.round(l.altoMm * 100) / 100,
      })),
      entrega, subtotal, preparacion, portes, baseImponible, ivaPorcentaje: IVA * 100, iva, total, totalServidor,
      status: 'pending', createdAt: Date.now(),
      fileCount: archivos.length, fileNames: archivos,
    };
    await env.ORDERS.put(orderId, JSON.stringify(order), { expirationTtl: TTL_PENDIENTE_S });

    return new Response(generateRedsysForm(orderId, total, env), {
      headers: { ...corsHeaders, 'Content-Type': 'text/html; charset=utf-8' },
    });
  } catch (error) {
    console.error('Error en /api/order:', error);
    return textoError('Error interno del servidor', 500, corsHeaders);
  }
}

// ============================================================================
//  CREAR PEDIDO DE DISTANCIADORES (configurador-distanciadores)
// ============================================================================
// Recibe (multipart): items (JSON: [{id, descripcion, perfil, params, pack: {pack, packs}, place, cantidad, subtotal}]),
// cliente (JSON, como /api/order), entrega ('envio'), subtotal, portes, baseImponible, iva, total,
// y un archivo 'plano' por línea llamado `${id}_….dxf` (plano de mecanizado generado en el navegador).
// El precio se recalcula aquí SOLO a partir de los parámetros y del pack; se cobra el
// importe recalculado (la web usa exactamente la misma fórmula: BLOQUE DISTANCIADORES).
async function handleOrderDistanciadores(request, env, corsHeaders) {
  const noCoincide = () => textoError('El precio ha cambiado o no coincide. Recarga la página y vuelve a calcular el pedido.', 409, corsHeaders);
  try {
    const formData = await request.formData();
    let items, cliente;
    try { items = JSON.parse(formData.get('items') || '[]'); cliente = JSON.parse(formData.get('cliente') || '{}'); }
    catch { return textoError('Pedido mal formado.', 400, corsHeaders); }
    const planos = formData.getAll('plano').filter((f) => typeof f === 'object' && f !== null);
    const stls = formData.getAll('stl').filter((f) => typeof f === 'object' && f !== null);

    const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
    const c = {
      nombre: str(cliente.nombre, 120), email: str(cliente.email, 200), telefono: str(cliente.telefono, 40),
      direccion: str(cliente.direccion, 300), codigoPostal: str(cliente.codigoPostal, 5), facturacion: str(cliente.facturacion, 200),
      aceptaCondiciones: cliente.aceptaCondiciones === true,
      versionCondiciones: str(cliente.versionCondiciones, 20), fechaAceptacion: str(cliente.fechaAceptacion, 40),
    };
    const entrega = String(formData.get('entrega') || '');
    if (!ENTREGAS_DIST[entrega]) return textoError('Modo de entrega no válido.', 400, corsHeaders);
    const recogida = entrega === 'taller';
    if (!c.nombre || !c.telefono || (!recogida && !c.direccion)) return textoError('Faltan datos obligatorios del cliente.', 400, corsHeaders);
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return textoError('El email no es válido.', 400, corsHeaders);
    if (!recogida && !esCPPeninsular(c.codigoPostal)) return textoError('Solo realizamos envíos a España peninsular.', 400, corsHeaders);
    if (!c.aceptaCondiciones) return textoError('Debes aceptar las condiciones de contratación.', 400, corsHeaders);
    if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINEAS) return textoError('Pedido vacío o con demasiadas líneas.', 400, corsHeaders);
    if (planos.length !== items.length || planos.length > MAX_ARCHIVOS) return textoError(`Falta el plano de alguna línea o hay demasiadas (máximo ${MAX_ARCHIVOS}).`, 400, corsHeaders);
    for (const f of planos) {
      if (f.size > MAX_FILE_SIZE) return textoError(`El plano ${f.name} supera 1 MB.`, 400, corsHeaders);
      if (!/\.dxf$/i.test(f.name)) return textoError('Los planos deben ser DXF.', 400, corsHeaders);
    }
    // STL de las piezas para imprimir: uno por línea (opcional para no rechazar páginas en caché sin él)
    if (stls.length && stls.length !== items.length) return textoError('Falta el STL de alguna línea del pedido.', 400, corsHeaders);
    for (const f of stls) {
      if (f.size > MAX_STL_SIZE) return textoError(`El STL ${f.name} supera 20 MB.`, 400, corsHeaders);
      if (!/\.stl$/i.test(f.name) || f.size < 84) return textoError('Las piezas deben ser STL.', 400, corsHeaders);
      const cab = new DataView(await f.slice(80, 84).arrayBuffer());
      if (84 + 50 * cab.getUint32(0, true) !== f.size) return textoError(`El STL ${f.name} no es un STL binario válido.`, 400, corsHeaders);
    }

    // ---- Recalcular el precio en el servidor ----
    const tarifa = await leerPrecios(env, CONJUNTOS.distanciadores);
    const calc = pedidoDist(items, tarifa); // el pedido entero: la gestión se reparte entre todas las piezas
    if (calc.error) return textoError(`Pedido: ${calc.error}.`, 422, corsHeaders);
    const lineas = [];
    const usados = new Set();
    for (const [n, it] of items.entries()) {
      const id = String((it && it.id) || '');
      if (!/^[\w-]{1,40}$/.test(id) || usados.has(id)) return textoError('Identificador de línea no válido.', 400, corsHeaders);
      usados.add(id);
      const file = planos.find((f) => f.name.startsWith(id + '_'));
      if (!file) return textoError('Falta el plano de mecanizado de una línea del pedido.', 400, corsHeaders);
      const stl = stls.find((f) => f.name.startsWith(id + '_')) || null;
      if (stls.length && !stl) return textoError('Falta el STL de una línea del pedido.', 400, corsHeaders);
      const r = calc.lineas[n];
      if (Number(it.cantidad) !== r.cantidad || Math.abs(Number(it.subtotal) - r.subtotal) > 0.005) {
        console.error(`Distanciadores, línea ${id}: cliente ${it.cantidad} uds / ${it.subtotal} € – servidor ${r.cantidad} uds / ${r.subtotal} €`);
        return noCoincide();
      }
      const pl = it.place || {};
      lineas.push({
        id, archivo: file.name.replace(/[\/\\]/g, '_'), file,
        stl: stl ? stl.name.replace(/[\/\\]/g, '_') : null, stlFile: stl,
        descripcion: str(it.descripcion, 200) || `Distanciador ${id}`,
        perfil: str(it.perfil, 120),
        cantidad: r.cantidad, precioUnitario: r.precioUnitario, subtotal: r.subtotal,
        volumenCm3: Math.round(r.volumen * 100) / 100, gramos: Math.round(r.gramos * 10) / 10,
        params: r.params, pack: r.pack,
        place: { x: Number(pl.x) || 0, y: Number(pl.y) || 0, ang: Number(pl.ang) || 0 },
      });
    }

    const portes = ENTREGAS_DIST[entrega].portes(tarifa);
    const subtotal = redondear2(lineas.reduce((a, l) => a + l.subtotal, 0));
    const baseImponible = redondear2(subtotal + portes);
    const iva = redondear2(baseImponible * IVA);
    const total = redondear2(baseImponible + iva);
    const cli = ['subtotal', 'portes', 'baseImponible', 'iva', 'total'].map((k) => parseFloat(formData.get(k)));
    if (!cli.every(Number.isFinite) || [subtotal, portes, baseImponible, iva, total].some((v, i) => Math.abs(v - cli[i]) > 0.005)) {
      console.error(`Distanciadores: totales cliente ${cli.join('/')} – servidor ${[subtotal, portes, baseImponible, iva, total].join('/')}`);
      return noCoincide();
    }

    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const orderId = `${random}${timestamp}`;

    for (const l of lineas) {
      await env.BUCKET.put(`pendientes/${orderId}/${l.archivo}`, await l.file.arrayBuffer(), { httpMetadata: { contentType: 'application/dxf' } });
      if (l.stlFile) await env.BUCKET.put(`pendientes/${orderId}/${l.stl}`, await l.stlFile.arrayBuffer(), { httpMetadata: { contentType: 'model/stl' } });
    }
    const archivos = lineas.flatMap((l) => (l.stl ? [l.archivo, l.stl] : [l.archivo]));

    const order = {
      tipo: 'distanciadores',
      cliente: c,
      items: lineas.map(({ file, stlFile, ...l }) => l),
      entrega, subtotal, preparacion: 0, portes, baseImponible, ivaPorcentaje: IVA * 100, iva, total, totalServidor: total,
      tarifa: { ...tarifa },
      status: 'pending', createdAt: Date.now(),
      fileCount: archivos.length, fileNames: archivos,
    };
    await env.ORDERS.put(orderId, JSON.stringify(order), { expirationTtl: TTL_PENDIENTE_S });

    return new Response(generateRedsysForm(orderId, total, env), {
      headers: { ...corsHeaders, 'Content-Type': 'text/html; charset=utf-8' },
    });
  } catch (error) {
    console.error('Error en /api/order-distanciadores:', error);
    return textoError('Error interno del servidor', 500, corsHeaders);
  }
}

// ============================================================================
//  FUNDAS DE EPS PARA PREMARCO: catálogo (lo publica la herramienta interna) y pedidos
//  Catálogo en KV («fundas:catalogo»); imágenes y DXF de la sección en R2 («catalogo-fundas/<ref>/…»).
//  El precio se calcula siempre aquí con los precios del panel del EPS grafitado (/admin), con los mismos
//  criterios que la herramienta: barra = pieza × precioFigura + retal × precioRetal + contorno × corteMetro,
//  todo ÷ divisor; accesorios (con sus tornillos) y manipulación de la línea ÷ divisor; preparación y portes
//  una vez por pedido.
// ============================================================================
const CLAVE_FUNDAS = 'fundas:catalogo';
const MAX_FUNDAS = 200;
const MAX_IMAGENES_FUNDA = 6;
const MAX_IMAGEN_FUNDA = 3 * 1024 * 1024;
const REF_FUNDA = /^[A-Za-z0-9][A-Za-z0-9._-]{1,30}$/;
const esFundas = (order) => order.tipo === 'fundas';

async function leerFundas(env) {
  try { const a = JSON.parse((await env.ORDERS.get(CLAVE_FUNDAS)) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; }
}
// f: precios del panel del EPS · d: precios de los distanciadores (porGramo, densidad), para las piezas impresas ·
// escuadra y fijación = gramos × €/g (precio de venta, como los distanciadores) + sus tornillos (coste ÷ divisor).
// q: precios propios de las fundas (/admin/fundas): coste fijo por barra y coste del tornillo.
function preciosFunda(fu, f, d, q) {
  const m = fu.medidas, a = fu.accesorios, k = (Number.isFinite(q.multiplicador) && q.multiplicador > 0 ? q.multiplicador : 1) / f.divisor;
  const costeBarra = m.volPieza * f.precioFigura + m.volRetal * f.precioRetal + m.corte * f.corteMetro + q.fijoBarra;
  const impresa = (cm3) => redondear2(cm3 * d.densidad * d.porGramo);
  return {
    barra: redondear2(costeBarra * k),
    escuadra: redondear2(impresa(a.escuadraCm3) + 4 * q.tornilloUd * k),
    fijacion: redondear2(impresa(a.fijacionCm3) + 2 * q.tornilloUd * k),
    manipulacion: redondear2(f.manipulacionLinea * k),
    gramosEscuadra: Math.round(a.escuadraCm3 * d.densidad * 10) / 10,
    gramosFijacion: Math.round(a.fijacionCm3 * d.densidad * 10) / 10,
  };
}
// ===================== INICIO BLOQUE FUNDAS (idéntico en fundas-premarco/js/precio.js)
const redondearFunda = (x) => Math.round((x + Number.EPSILON) * 100) / 100;
const ENTERO_FUNDA = (v, min, max) => Number.isInteger(v) && v >= min && v <= max;
// p: precios unitarios de la referencia (barra, escuadra, fijacion, manipulacion), ya con el margen
function subtotalFunda(p, barras, escuadras, fijaciones) {
  if (!ENTERO_FUNDA(barras, 1, 2000) || !ENTERO_FUNDA(escuadras, 0, 4000) || !ENTERO_FUNDA(fijaciones, 0, 20000)) return null;
  return redondearFunda(barras * p.barra + escuadras * p.escuadra + fijaciones * p.fijacion + p.manipulacion);
}
// ent: { preparacionPedido, portes2m, portes1m } del panel · entrega: envio2m | envio1m | taller
function totalesFundas(subtotales, ent, entrega) {
  const subtotal = redondearFunda(subtotales.reduce((a, b) => a + b, 0));
  const preparacion = subtotales.length ? ent.preparacionPedido : 0;
  const portes = !subtotales.length || entrega === 'taller' ? 0 : entrega === 'envio1m' ? ent.portes1m : ent.portes2m;
  const baseImponible = redondearFunda(subtotal + preparacion + portes);
  const iva = redondearFunda(baseImponible * 0.21);
  return { subtotal, preparacion, portes, baseImponible, iva, total: redondearFunda(baseImponible + iva) };
}
// ===================== FIN BLOQUE FUNDAS
function lineaFunda(fu, it, f, d, q) {
  const barras = Number(it.barras), escuadras = Number(it.escuadras || 0), fijaciones = Number(it.fijaciones || 0);
  const p = preciosFunda(fu, f, d, q);
  const subtotal = subtotalFunda(p, barras, escuadras, fijaciones);
  if (subtotal === null) return { error: 'cantidades no válidas' };
  return { barras, escuadras, fijaciones, precios: p, subtotal };
}
// Lo que ve el público (sin costes ni medidas internas)
function fundaPublica(fu, f, d, q) {
  const { medidas, accesorios, dxf, config, ...pub } = fu;
  return { ...pub, ancho: medidas.ancho, alto: medidas.alto, precios: preciosFunda(fu, f, d, q), imagenes: (fu.imagenes || []).map((k) => `/fundas/img/${k}`) };
}

async function handleFundasPublicas(env, corsHeaders) {
  const f = await leerPrecios(env), d = await leerPrecios(env, CONJUNTOS.distanciadores), q = await leerPrecios(env, CONJUNTOS.fundas);
  const fundas = (await leerFundas(env)).map((fu) => fundaPublica(fu, f, d, q));
  const cuerpo = { fundas, entrega: { preparacionPedido: f.preparacionPedido, portes2m: f.portes2m, portes1m: f.portes1m }, iva: IVA, actualizado: f.actualizado || null };
  return new Response(JSON.stringify(cuerpo), { headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}

async function handleImagenFunda(path, env, corsHeaders) {
  const clave = decodeURIComponent(path.slice('/fundas/img/'.length));
  if (!/^[A-Za-z0-9._-]{2,31}\/\d{6,16}-\d{1,2}\.(png|jpg)$/.test(clave)) return new Response('Not Found', { status: 404, headers: corsHeaders });
  const obj = await env.BUCKET.get(`catalogo-fundas/${clave}`);
  if (!obj) return new Response('Not Found', { status: 404, headers: corsHeaders });
  return new Response(obj.body, { headers: { ...corsHeaders, 'Content-Type': clave.endsWith('.png') ? 'image/png' : 'image/jpeg', 'Cache-Control': 'public, max-age=86400, immutable', 'X-Content-Type-Options': 'nosniff' } });
}

const jsonCors = (o, status, corsHeaders) => new Response(JSON.stringify(o), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

function validarFunda(x) {
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const num = (v, a, b) => (typeof v === 'number' && Number.isFinite(v) && v >= a && v <= b ? v : NaN);
  if (!x || typeof x !== 'object') return { error: 'Datos de la funda no válidos.' };
  const ref = str(x.ref, 31);
  if (!REF_FUNDA.test(ref)) return { error: 'Referencia no válida: 2 a 31 caracteres, letras, números, punto, guion o guion bajo.' };
  const nombre = str(x.nombre, 120);
  if (!nombre) return { error: 'Falta el nombre.' };
  const m = x.medidas || {}, a = x.accesorios || {};
  const medidas = { volPieza: num(m.volPieza, 1e-7, 0.05), volRetal: num(m.volRetal, 0, 0.05), corte: num(m.corte, 0.001, 10),
    areaSeccion: num(m.areaSeccion, 1, 50000), ancho: num(m.ancho, 1, 400), alto: num(m.alto, 1, 400) };
  const accesorios = { escuadraCm3: num(a.escuadraCm3, 0.1, 500), fijacionCm3: num(a.fijacionCm3, 0.1, 500) };
  if (![...Object.values(medidas), ...Object.values(accesorios)].every(Number.isFinite)) return { error: 'Medidas o costes de accesorios fuera de rango.' };
  // Datos técnicos: hasta 30 pares etiqueta → valor (texto)
  const datos = [];
  for (const d of (Array.isArray(x.datos) ? x.datos : []).slice(0, 30)) {
    const k = str(d && d[0], 60), v = str(d && d[1] != null ? String(d[1]) : '', 200);
    if (k && v) datos.push([k, v]);
  }
  // Resultados térmicos para la ficha técnica (opcional): solo números en rango y dos textos cortos
  let termico = null;
  const t = x.termico;
  if (t && typeof t === 'object') {
    const caso = (c) => { c = c || {}; const o = { psi: num(c.psi, -5, 5), fRsi: num(c.fRsi, -1, 1.5), tsiMin: num(c.tsiMin, -50, 60), L2D: num(c.L2D, 0, 20) }; return Object.values(o).every(Number.isFinite) ? o : null; };
    const con = caso(t.con), sin = caso(t.sin), base = { ti: num(t.ti, -50, 60), te: num(t.te, -50, 60), fRsiMin: num(t.fRsiMin, 0, 1) };
    if (con && sin && Object.values(base).every(Number.isFinite))
      termico = { ...base, con, sin, reduccion: Number.isFinite(num(t.reduccion, -10, 1)) ? t.reduccion : null, Umuro: Number.isFinite(num(t.Umuro, 0, 20)) ? t.Umuro : null, muro: str(t.muro, 200), metodo: str(t.metodo, 200) };
  }
  // Datos para la Calculadora de CO₂ (opcional)
  let co2 = null;
  const k = x.co2;
  if (k && typeof k === 'object') {
    const o = { aceroKgM: num(k.aceroKgM, 0, 50), epsKgM: num(k.epsKgM, 0, 10), escuadraG: num(k.escuadraG, 0, 1000), fijacionG: num(k.fijacionG, 0, 1000), fijacionesPorM: num(k.fijacionesPorM, 0, 20) };
    if (Object.values(o).every(Number.isFinite)) co2 = { ...o, metal: k.metal === 'aluminio' ? 'aluminio' : 'acero', perfil: str(k.perfil, 60) || str(x.perfil, 60) };
  }
  return { funda: { ref, nombre, descripcion: str(x.descripcion, 1500), perfil: str(x.perfil, 80), material: str(x.material, 80), materialPremarco: x.materialPremarco === 'aluminio' ? 'aluminio' : (x.materialPremarco === 'acero' ? 'acero' : ''), medidas, accesorios, datos, termico, co2,
    fijacionesPorBarra: Number.isInteger(x.fijacionesPorBarra) && x.fijacionesPorBarra >= 0 && x.fijacionesPorBarra <= 20 ? x.fijacionesPorBarra : 4,
    ...(configFunda(x.config) ? { config: configFunda(x.config) } : {}) } };
}
// Configuración de la herramienta con la que se publicó (para volver a editarla): solo para el panel, nunca pública.
// { cfg: {…campos del formulario}, muro: {…}, perfil: perfil DXF subido o null }. Máximo 150 kB en JSON.
function configFunda(c) {
  if (!c || typeof c !== 'object' || Array.isArray(c) || !c.cfg || typeof c.cfg !== 'object') return null;
  const limpio = { cfg: c.cfg, muro: c.muro && typeof c.muro === 'object' ? c.muro : null, perfil: c.perfil && typeof c.perfil === 'object' ? c.perfil : null };
  const txt = JSON.stringify(limpio);
  return txt.length <= 150000 ? JSON.parse(txt) : null;
}
// Panel: configuración guardada de una funda publicada (con la contraseña del panel)
async function handleConfigFunda(request, env, corsHeaders) {
  let body;
  try { body = await request.json(); } catch { return jsonCors({ error: 'Petición no válida.' }, 400, corsHeaders); }
  const errorAuth = await comprobarAdmin(request, env, body.password);
  if (errorAuth) return jsonCors({ error: errorAuth }, 403, corsHeaders);
  const fu = (await leerFundas(env)).find((x) => x.ref.toLowerCase() === String(body.ref || '').toLowerCase());
  if (!fu) return jsonCors({ error: 'Esa referencia no está a la venta.' }, 404, corsHeaders);
  return jsonCors({ ok: true, ref: fu.ref, config: fu.config || null }, 200, corsHeaders);
}

async function handlePublicarFunda(request, env, corsHeaders) {
  let form;
  try { form = await request.formData(); } catch { return jsonCors({ error: 'Petición no válida.' }, 400, corsHeaders); }
  const errorAuth = await comprobarAdmin(request, env, form.get('password'));
  if (errorAuth) return jsonCors({ error: errorAuth }, 403, corsHeaders);
  if (form.get('soloComprobar')) return jsonCors({ ok: true }, 200, corsHeaders);
  let x; try { x = JSON.parse(form.get('funda') || ''); } catch { return jsonCors({ error: 'Datos de la funda mal formados.' }, 400, corsHeaders); }
  const v = validarFunda(x);
  if (v.error) return jsonCors({ error: v.error }, 400, corsHeaders);
  const imagenes = form.getAll('imagen').filter((f) => typeof f === 'object' && f !== null);
  if (!imagenes.length || imagenes.length > MAX_IMAGENES_FUNDA) return jsonCors({ error: `Entre 1 y ${MAX_IMAGENES_FUNDA} imágenes.` }, 400, corsHeaders);
  const bufs = [];
  for (const im of imagenes) {
    if (im.size > MAX_IMAGEN_FUNDA) return jsonCors({ error: 'Alguna imagen supera 3 MB.' }, 400, corsHeaders);
    const b = new Uint8Array(await im.arrayBuffer());
    const png = b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47, jpg = b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
    if (!png && !jpg) return jsonCors({ error: 'Las imágenes deben ser PNG o JPEG.' }, 400, corsHeaders);
    bufs.push({ b, ext: png ? 'png' : 'jpg' });
  }
  const dxf = form.get('dxf');
  if (!dxf || typeof dxf !== 'object' || dxf.size > MAX_FILE_SIZE || dxf.size < 20) return jsonCors({ error: 'Falta el DXF de la sección (máximo 1 MB).' }, 400, corsHeaders);

  const lista = await leerFundas(env);
  const i = lista.findIndex((fu) => fu.ref.toLowerCase() === v.funda.ref.toLowerCase());
  if (i < 0 && lista.length >= MAX_FUNDAS) return jsonCors({ error: `El catálogo tiene el máximo de ${MAX_FUNDAS} referencias.` }, 400, corsHeaders);
  const ts = Date.now(), ref = v.funda.ref;
  const claves = [];
  for (const [n, { b, ext }] of bufs.entries()) {
    const k = `${ref}/${ts}-${n}.${ext}`;
    await env.BUCKET.put(`catalogo-fundas/${k}`, b, { httpMetadata: { contentType: ext === 'png' ? 'image/png' : 'image/jpeg' } });
    claves.push(k);
  }
  const claveDxf = `catalogo-fundas/${ref}/${ts}-seccion.dxf`;
  await env.BUCKET.put(claveDxf, await dxf.arrayBuffer(), { httpMetadata: { contentType: 'application/dxf' } });
  const anterior = i >= 0 ? lista[i] : null;
  const ahora = new Date().toISOString();
  const funda = { ...v.funda, imagenes: claves, dxf: claveDxf, publicada: anterior ? anterior.publicada : ahora, actualizada: ahora };
  if (i >= 0) lista[i] = funda; else lista.push(funda);
  await env.ORDERS.put(CLAVE_FUNDAS, JSON.stringify(lista));
  if (anterior) {   // archivos de la versión anterior
    for (const k of anterior.imagenes || []) await env.BUCKET.delete(`catalogo-fundas/${k}`);
    if (anterior.dxf) await env.BUCKET.delete(anterior.dxf);
  }
  console.log(`Funda ${ref} ${anterior ? 'actualizada' : 'publicada'} en el catálogo`);
  const f = await leerPrecios(env), d = await leerPrecios(env, CONJUNTOS.distanciadores), q = await leerPrecios(env, CONJUNTOS.fundas);
  return jsonCors({ ok: true, nueva: !anterior, funda: fundaPublica(funda, f, d, q) }, 200, corsHeaders);
}

async function handleRetirarFunda(request, env, corsHeaders) {
  let body;
  try { body = await request.json(); } catch { return jsonCors({ error: 'Petición no válida.' }, 400, corsHeaders); }
  const errorAuth = await comprobarAdmin(request, env, body.password);
  if (errorAuth) return jsonCors({ error: errorAuth }, 403, corsHeaders);
  const lista = await leerFundas(env);
  const i = lista.findIndex((fu) => fu.ref.toLowerCase() === String(body.ref || '').toLowerCase());
  if (i < 0) return jsonCors({ error: 'Esa referencia no está a la venta.' }, 404, corsHeaders);
  const [fu] = lista.splice(i, 1);
  await env.ORDERS.put(CLAVE_FUNDAS, JSON.stringify(lista));
  for (const k of fu.imagenes || []) await env.BUCKET.delete(`catalogo-fundas/${k}`);
  if (fu.dxf) await env.BUCKET.delete(fu.dxf);
  return jsonCors({ ok: true, ref: fu.ref }, 200, corsHeaders);
}

async function handleOrderFundas(request, env, corsHeaders) {
  const noCoincide = () => textoError('El precio ha cambiado o no coincide. Recarga la página y vuelve a hacer el pedido.', 409, corsHeaders);
  try {
    const formData = await request.formData();
    let items, cliente;
    try { items = JSON.parse(formData.get('items') || '[]'); cliente = JSON.parse(formData.get('cliente') || '{}'); }
    catch { return textoError('Pedido mal formado.', 400, corsHeaders); }
    const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
    const c = {
      nombre: str(cliente.nombre, 120), email: str(cliente.email, 200), telefono: str(cliente.telefono, 40),
      direccion: str(cliente.direccion, 300), codigoPostal: str(cliente.codigoPostal, 5), facturacion: str(cliente.facturacion, 200),
      aceptaCondiciones: cliente.aceptaCondiciones === true,
      versionCondiciones: str(cliente.versionCondiciones, 20), fechaAceptacion: str(cliente.fechaAceptacion, 40),
    };
    const entrega = String(formData.get('entrega') || '');
    if (!ENTREGAS[entrega]) return textoError('Modo de entrega no válido.', 400, corsHeaders);
    const recogida = entrega === 'taller';
    if (!c.nombre || !c.telefono || (!recogida && !c.direccion)) return textoError('Faltan datos obligatorios del cliente.', 400, corsHeaders);
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return textoError('El email no es válido.', 400, corsHeaders);
    if (!recogida && !esCPPeninsular(c.codigoPostal)) return textoError('Solo realizamos envíos a España peninsular.', 400, corsHeaders);
    if (!c.aceptaCondiciones) return textoError('Debes aceptar las condiciones de contratación.', 400, corsHeaders);
    if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINEAS) return textoError('Pedido vacío o con demasiadas líneas.', 400, corsHeaders);

    const f = await leerPrecios(env), d = await leerPrecios(env, CONJUNTOS.distanciadores), q = await leerPrecios(env, CONJUNTOS.fundas);
    const catalogo = await leerFundas(env);
    const lineas = [], usadas = new Set();
    for (const it of items) {
      const fu = catalogo.find((x) => x.ref === String((it && it.ref) || ''));
      if (!fu) return textoError('Alguna referencia ya no está a la venta. Recarga la página.', 409, corsHeaders);
      if (usadas.has(fu.ref)) return textoError('Referencia repetida en el pedido.', 400, corsHeaders);
      usadas.add(fu.ref);
      const r = lineaFunda(fu, it, f, d, q);
      if (r.error) return textoError(`Referencia ${fu.ref}: ${r.error}.`, 422, corsHeaders);
      if (Math.abs(Number(it.subtotal) - r.subtotal) > 0.005) {
        console.error(`Fundas, ${fu.ref}: cliente ${it.subtotal} € – servidor ${r.subtotal} €`);
        return noCoincide();
      }
      lineas.push({ fu, r });
    }
    const { subtotal, preparacion, portes, baseImponible, iva, total } = totalesFundas(lineas.map((l) => l.r.subtotal), f, entrega);
    const cli = ['subtotal', 'preparacion', 'portes', 'baseImponible', 'iva', 'total'].map((k) => parseFloat(formData.get(k)));
    if (!cli.every(Number.isFinite) || [subtotal, preparacion, portes, baseImponible, iva, total].some((v, i) => Math.abs(v - cli[i]) > 0.005)) {
      console.error(`Fundas: totales cliente ${cli.join('/')} – servidor ${[subtotal, preparacion, portes, baseImponible, iva, total].join('/')}`);
      return noCoincide();
    }

    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const orderId = `${random}${timestamp}`;

    // DXF de la sección de cada referencia, para producción
    const archivos = [];
    for (const { fu } of lineas) {
      const obj = fu.dxf ? await env.BUCKET.get(fu.dxf) : null;
      if (!obj) { console.error(`Pedido ${orderId}: falta el DXF de ${fu.ref}`); continue; }
      const nombre = `${fu.ref}_seccion.dxf`;
      await env.BUCKET.put(`pendientes/${orderId}/${nombre}`, await obj.arrayBuffer(), { httpMetadata: { contentType: 'application/dxf' } });
      archivos.push(nombre);
    }
    // Filas del pedido: barras, escuadras, fijaciones (con sus tornillos) y manipulación de cada referencia
    const filas = [];
    for (const { fu, r } of lineas) {
      const fila = (descripcion, detalle, cantidad, precioUnitario) => {
        if (cantidad > 0) filas.push({ ref: fu.ref, descripcion, detalle, cantidad, precioUnitario, subtotal: redondear2(cantidad * precioUnitario) });
      };
      const sec = `sección ${Math.round(fu.medidas.ancho)} × ${Math.round(fu.medidas.alto)} mm${fu.perfil ? ` · premarco ${fu.perfil}` : ''}`;
      fila(`${fu.ref} · ${fu.nombre} – barra de 2 m`, `Funda de EPS grafitado, ${sec}`, r.barras, r.precios.barra);
      fila(`${fu.ref} · escuadras impresas en 3D`, `${String(r.precios.gramosEscuadra).replace('.', ',')} g cada una, con 4 tornillos autotaladrantes`, r.escuadras, r.precios.escuadra);
      fila(`${fu.ref} · fijaciones impresas en 3D`, `${String(r.precios.gramosFijacion).replace('.', ',')} g cada una, con 2 tornillos autotaladrantes`, r.fijaciones, r.precios.fijacion);
      fila(`${fu.ref} · manipulación de la referencia`, 'Una vez por referencia', 1, r.precios.manipulacion);
    }
    const order = {
      tipo: 'fundas',
      cliente: c,
      items: filas,
      entrega, subtotal, preparacion, portes, baseImponible, ivaPorcentaje: IVA * 100, iva, total, totalServidor: total,
      tarifa: { ...f },
      status: 'pending', createdAt: Date.now(),
      fileCount: archivos.length, fileNames: archivos,
    };
    await env.ORDERS.put(orderId, JSON.stringify(order), { expirationTtl: TTL_PENDIENTE_S });
    return new Response(generateRedsysForm(orderId, total, env), { headers: { ...corsHeaders, 'Content-Type': 'text/html; charset=utf-8' } });
  } catch (error) {
    console.error('Error en /api/order-fundas:', error);
    return textoError('Error interno del servidor', 500, corsHeaders);
  }
}

// ============================================================================
//  PEDIDO DE CAJÓN TÚNEL (presupuestador-cajon): el servidor recalcula cada línea con el mismo código que la web
// ============================================================================
const MAX_PREMARCOS_JSON = 200 * 1024;
async function handleOrderCajon(request, env, corsHeaders) {
  const noCoincide = () => textoError('El precio ha cambiado o no coincide. Recarga la página y vuelve a hacer el pedido.', 409, corsHeaders);
  try {
    const formData = await request.formData();
    let items, cliente, premarcos;
    const premarcosTxt = String(formData.get('premarcos') || '{}');
    if (premarcosTxt.length > MAX_PREMARCOS_JSON) return textoError('Perfiles de premarco demasiado grandes.', 413, corsHeaders);
    try {
      items = JSON.parse(formData.get('items') || '[]'); cliente = JSON.parse(formData.get('cliente') || '{}'); premarcos = JSON.parse(premarcosTxt);
    } catch { return textoError('Pedido mal formado.', 400, corsHeaders); }
    if (!premarcos || typeof premarcos !== 'object' || Array.isArray(premarcos)) premarcos = {};
    const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
    const c = {
      nombre: str(cliente.nombre, 120), email: str(cliente.email, 200), telefono: str(cliente.telefono, 40),
      direccion: str(cliente.direccion, 300), codigoPostal: str(cliente.codigoPostal, 5), facturacion: str(cliente.facturacion, 200),
      aceptaCondiciones: cliente.aceptaCondiciones === true,
      versionCondiciones: str(cliente.versionCondiciones, 20), fechaAceptacion: str(cliente.fechaAceptacion, 40),
    };
    const entrega = String(formData.get('entrega') || '');
    if (!ENTREGAS_CAJON[entrega]) return textoError('Modo de entrega no válido.', 400, corsHeaders);
    if (!ENTREGAS_PAGO_ONLINE.includes(entrega)) return textoError('El transporte fuera de la provincia de Barcelona, o en pedidos por debajo del mínimo, se presupuesta aparte: escríbenos a info@aislantech.es.', 400, corsHeaders);
    const recogida = entrega === 'taller';
    if (!c.nombre || !c.telefono || (!recogida && !c.direccion)) return textoError('Faltan datos obligatorios del cliente.', 400, corsHeaders);
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return textoError('El email no es válido.', 400, corsHeaders);
    if (!recogida && problemaEntrega(entrega, Infinity, c.codigoPostal, {})) return textoError(problemaEntrega(entrega, Infinity, c.codigoPostal, {}), 400, corsHeaders);
    if (!c.aceptaCondiciones) return textoError('Debes aceptar las condiciones de contratación.', 400, corsHeaders);
    if (!Array.isArray(items) || items.length === 0 || items.length > MAX_LINEAS) return textoError('Pedido vacío o con demasiadas líneas.', 400, corsHeaders);

    const panel = await leerPrecios(env, CONJUNTOS.cajon);
    const tar = tarifaCajon(panel);
    const lineas = [];
    for (let i = 0; i < items.length; i++) {
      const it = items[i] || {};
      const r = lineaCajon(it.cfg, tar, premarcos);
      if (r.error) return textoError(`Línea ${i + 1}: ${r.error}.`, 422, corsHeaders);
      const cli = Number(it.base);
      if (!Number.isFinite(cli) || Math.abs(cli - r.base) > MARGEN_PRECIO(r.base)) {
        console.error(`Cajón, línea ${i + 1}: cliente ${it.base} € – servidor ${r.base} €`);
        return noCoincide();
      }
      lineas.push(r);
    }
    const t = totalesCajon(lineas.map((l) => l.base), tar, entrega);
    const pe = problemaEntrega(entrega, t.subtotal, c.codigoPostal, tar);
    if (pe) return textoError(pe, 400, corsHeaders);
    const cliTotal = parseFloat(formData.get('total'));
    if (!Number.isFinite(cliTotal) || Math.abs(cliTotal - t.total) > MARGEN_PRECIO(t.total)) {
      console.error(`Cajón: total cliente ${cliTotal} – servidor ${t.total}`);
      return noCoincide();
    }

    const timestamp = Date.now().toString().slice(-8);
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    const orderId = `${random}${timestamp}`;

    // DXF de la sección de cada línea, para producción
    const archivos = [];
    for (let i = 0; i < lineas.length; i++) {
      const l = lineas[i];
      if (!l.dxf) continue;
      const nombre = `linea${i + 1}_cajon_${l.sec.grande ? 'GF_' : ''}P${l.sec.P}_L${l.sec.L}_H${l.sec.H}_${l.longitud}mm.dxf`;
      await env.BUCKET.put(`pendientes/${orderId}/${nombre}`, l.dxf, { httpMetadata: { contentType: 'application/dxf' } });
      archivos.push(nombre);
    }
    const n1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',');
    const filas = lineas.map((l, i) => {
      const g = l.cfg, rec = [g.recSup && `sup. ${g.recSup}`, g.recInt && `int. ${g.recInt}`, g.recExt && `ext. ${g.recExt}`].filter(Boolean).join(' · ');
      return {
        ref: g.referencia || `L${i + 1}`,
        descripcion: `Cajón túnel${g.referencia ? ` «${g.referencia}»` : ''} – P ${n1(l.sec.P)} × H ${n1(l.sec.H)} · pared int. ${n1(l.sec.L)} mm · L ${l.longitud} mm`,
        detalle: [`hueco ${g.ancho} mm + apoyos ${g.apoyoIzq}/${g.apoyoDer}`, l.material, `testeros OSB ${g.testero} mm`, `apoyos laterales de OSB de 15 mm, persiana ${g.salida === 'int' ? 'por dentro, junto a la ventana' : 'por fuera, alejada de la ventana'}`, rec && `recrecidos ${rec} mm`, g.lamina && `lámina acústica ${g.lamina} mm`, g.premarco && `sobre premarco ${g.premarco}`, g.marco === 'propio' && (g.inercia >= 1 && g.inercia <= 500 ? `inercia del marco indicada por el cliente: ${g.inercia} cm⁴ (${({ aluminio: 'aluminio', acero: 'acero' })[g.inerciaMat] || 'madera'})` : 'marco sin inercia válida'), g.nCartelas > 0 && `${g.nCartelas} cartela${g.nCartelas > 1 ? 's' : ''} al forjado por cajón, de ${(g.H || 230) + (g.recSup || 0) + 20} mm de alto, de 4 mm con dos M10 a 70 mm, doble pliegue y 2 escuadras de OSB de 15 mm y un taco en T de EPS grafitado cada una (${l.cartelas && l.cartelas.pendiente ? 'precio NO incluido' : 'incluidas'})`, g.grande ? 'gran formato (pared exterior × 1,8 y tapa × 1,5)' : g.personalizada && 'medidas personalizadas'].filter(Boolean).join(' · '),
        cantidad: l.cantidad, precioUnitario: l.unidad, subtotal: l.base,
      };
    });
    const order = {
      tipo: 'cajon',
      cliente: c,
      items: filas,
      lineasCfg: lineas.map((l) => l.cfg),
      entrega, subtotal: t.subtotal, preparacion: 0, portes: t.portes, baseImponible: t.base, ivaPorcentaje: IVA * 100, iva: t.iva, total: t.total, totalServidor: t.total,
      tarifa: { ...panel },
      status: 'pending', createdAt: Date.now(),
      fileCount: archivos.length, fileNames: archivos,
    };
    await env.ORDERS.put(orderId, JSON.stringify(order), { expirationTtl: TTL_PENDIENTE_S });
    return new Response(generateRedsysForm(orderId, t.total, env), { headers: { ...corsHeaders, 'Content-Type': 'text/html; charset=utf-8' } });
  } catch (error) {
    console.error('Error en /api/order-cajon:', error);
    return textoError('Error interno del servidor', 500, corsHeaders);
  }
}

// ============================================================================
//  FORMULARIO Y FIRMA REDSYS
// ============================================================================
// Redsys necesita URLs completas: añade https:// si falta y quita la barra final.
// (Evita el fallo de una variable WORKER_URL escrita sin https://.)
function urlBase(u) {
  const limpia = String(u || '').trim().replace(/\/+$/, '');
  return /^https?:\/\//i.test(limpia) ? limpia : `https://${limpia}`;
}

function generateRedsysForm(orderId, total, env) {
  const merchantCode = env.REDSYS_MERCHANT_CODE;
  const secretKey = env.REDSYS_SECRET_KEY;
  const terminal = env.REDSYS_TERMINAL || '001';
  const redsysUrl = env.REDSYS_URL || 'https://sis-t.redsys.es:25443/sis/realizarPago';

  const paramsStr = [
    `"Ds_Merchant_Amount":"${Math.round(total * 100)}"`,
    `"Ds_Merchant_Currency":"978"`,
    `"Ds_Merchant_MerchantCode":"${merchantCode}"`,
    `"Ds_Merchant_MerchantURL":"${urlBase(env.WORKER_URL)}/api/notify"`,
    `"Ds_Merchant_Order":"${orderId}"`,
    `"Ds_Merchant_Terminal":"${terminal}"`,
    `"Ds_Merchant_TransactionType":"0"`,
    `"Ds_Merchant_UrlOK":"${urlBase(env.FRONTEND_URL)}/success?order=${orderId}"`,
    `"Ds_Merchant_UrlKO":"${urlBase(env.FRONTEND_URL)}/error?order=${orderId}"`
  ].join(',');

  const paramsBase64 = btoa(`{${paramsStr}}`);
  const derivedKey = deriveKey(secretKey, orderId);
  const signature = createHmac('sha256', Buffer.from(derivedKey, 'base64')).update(paramsBase64).digest('base64');

  return `
    <form action="${redsysUrl}" method="POST" id="redsysForm">
      <input type="hidden" name="Ds_MerchantParameters" value="${paramsBase64}" />
      <input type="hidden" name="Ds_Signature" value="${signature}" />
      <input type="hidden" name="Ds_SignatureVersion" value="HMAC_SHA256_V1" />
    </form>
    <script>document.getElementById('redsysForm').submit();</script>
  `;
}

// Derivación de clave Redsys: 3DES-CBC, IV a ceros, pedido con zero padding a 16 bytes
function deriveKey(secretKeyBase64, orderId) {
  const secretKey = Buffer.from(secretKeyBase64, 'base64');
  const shortKey = Buffer.from(orderId, 'utf8');
  const orderKey = Buffer.alloc(16);
  for (let i = 0; i < shortKey.length && i < 16; i++) orderKey[i] = shortKey[i];
  const cipher = createCipheriv('des-ede3-cbc', secretKey, Buffer.alloc(8, 0));
  cipher.setAutoPadding(false);
  return Buffer.concat([cipher.update(orderKey), cipher.final()]).toString('base64');
}

// Base64 estándar -> URL-safe sin relleno (Redsys firma las notificaciones en URL-safe)
const aB64Url = (s) => String(s || '').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

function firmasIguales(a, b) {
  const ba = Buffer.from(aB64Url(a)), bb = Buffer.from(aB64Url(b));
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

// ============================================================================
//  NOTIFICACIÓN DE REDSYS (servidor a servidor)
// ============================================================================
async function handleNotification(request, env, corsHeaders) {
  try {
    const formData = await request.formData();
    const paramsBase64 = formData.get('Ds_MerchantParameters');
    const signatureReceived = formData.get('Ds_Signature');
    if (!paramsBase64 || !signatureReceived) return new Response('Faltan parámetros', { status: 400, headers: corsHeaders });

    // Buffer acepta Base64 estándar y URL-safe
    const params = JSON.parse(Buffer.from(paramsBase64, 'base64').toString('utf8'));
    const orderId = params.Ds_Order;

    const derivedKey = deriveKey(env.REDSYS_SECRET_KEY, orderId);
    const calculatedSignature = createHmac('sha256', Buffer.from(derivedKey, 'base64')).update(paramsBase64).digest('base64');
    if (!firmasIguales(signatureReceived, calculatedSignature)) {
      console.error(`Firma inválida en la notificación del pedido ${orderId}`);
      return new Response('Firma inválida', { status: 400, headers: corsHeaders });
    }

    const raw = await env.ORDERS.get(orderId);
    if (!raw) {
      console.error(`Pedido ${orderId} no encontrado`);
      return new Response('Pedido no encontrado', { status: 404, headers: corsHeaders });
    }
    const order = JSON.parse(raw);

    // Idempotencia: Redsys puede repetir la notificación
    if (order.status === 'paid') return new Response('OK', { status: 200, headers: corsHeaders });

    const code = parseInt(params.Ds_Response, 10);
    const importeOk = String(params.Ds_Amount) === String(Math.round(order.total * 100));
    const autorizado = Number.isInteger(code) && code >= 0 && code <= 99;

    if (autorizado && importeOk) {
      // Mover los DXF de pendientes/ a pedidos/
      for (const nombre of order.fileNames) {
        const obj = await env.BUCKET.get(`pendientes/${orderId}/${nombre}`);
        if (obj) {
          await env.BUCKET.put(`pedidos/${orderId}/${nombre}`, await obj.arrayBuffer(), { httpMetadata: obj.httpMetadata });
          await env.BUCKET.delete(`pendientes/${orderId}/${nombre}`);
        }
      }
      order.status = 'paid';
      order.paidAt = Date.now();
      order.autorizacion = params.Ds_AuthorisationCode || '';
      await env.ORDERS.put(orderId, JSON.stringify(order)); // sin caducidad: pedido pagado

      // Cada email por separado: si falla uno, no impide el otro.
      // El resultado queda guardado en el pedido (KV) para poder diagnosticar.
      order.emails = {};
      try { await enviarEmailCliente(orderId, order, env); order.emails.cliente = 'enviado'; }
      catch (e) { order.emails.cliente = `ERROR: ${e.message}`; console.error(`Email al cliente del pedido ${orderId} falló:`, e); }
      try { await enviarEmailInterno(orderId, order, env); order.emails.interno = 'enviado'; }
      catch (e) { order.emails.interno = `ERROR: ${e.message}`; console.error(`Email interno del pedido ${orderId} falló:`, e); }
      await env.ORDERS.put(orderId, JSON.stringify(order));
      console.log(`Pedido ${orderId} pagado correctamente`);
    } else {
      if (autorizado && !importeOk) console.error(`Pedido ${orderId}: importe notificado ${params.Ds_Amount} no coincide con ${order.total}`);
      order.status = autorizado ? 'amount_mismatch' : 'failed';
      order.responseCode = params.Ds_Response;
      if (!autorizado) {
        // Pago denegado: borrar los DXF (no hay contrato, no hay motivo para conservarlos)
        for (const nombre of order.fileNames) await env.BUCKET.delete(`pendientes/${orderId}/${nombre}`);
        await env.ORDERS.put(orderId, JSON.stringify(order), { expirationTtl: TTL_FALLIDO_S });
      } else {
        await env.ORDERS.put(orderId, JSON.stringify(order)); // revisar a mano
      }
      console.log(`Pedido ${orderId} no completado (código ${params.Ds_Response})`);
    }

    return new Response('OK', { status: 200, headers: corsHeaders });
  } catch (error) {
    console.error('Error en /api/notify:', error);
    return new Response('Error', { status: 200, headers: corsHeaders });
  }
}

// ============================================================================
//  DESCARGA DE DXF (solo con enlace firmado)
// ============================================================================
function tokenDescarga(env, orderId, filename) {
  const secreto = env.DOWNLOAD_SECRET || env.REDSYS_SECRET_KEY;
  return aB64Url(createHmac('sha256', `descarga-dxf:${secreto}`).update(`${orderId}/${filename}`).digest('base64'));
}

function urlDescarga(env, orderId, filename) {
  return `${urlBase(env.WORKER_URL)}/descargar/${encodeURIComponent(orderId)}/${encodeURIComponent(filename)}?t=${tokenDescarga(env, orderId, filename)}`;
}

async function handleDownload(request, env, corsHeaders) {
  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean).map(decodeURIComponent);
  if (parts.length < 3) return new Response('Faltan parámetros', { status: 400, headers: corsHeaders });

  const orderId = parts[1];
  const filename = parts.slice(2).join('/');
  if (!firmasIguales(url.searchParams.get('t') || '', tokenDescarga(env, orderId, filename))) {
    return new Response('Enlace no válido', { status: 403, headers: corsHeaders });
  }

  try {
    // pedidos/ (versión nueva) o ruta antigua sin prefijo (pedidos anteriores)
    const object = (await env.BUCKET.get(`pedidos/${orderId}/${filename}`)) || (await env.BUCKET.get(`${orderId}/${filename}`));
    if (!object) return new Response('Archivo no encontrado', { status: 404, headers: corsHeaders });
    const headers = new Headers(corsHeaders);
    headers.set('Content-Type', /\.stl$/i.test(filename) ? 'model/stl' : 'application/dxf');
    headers.set('Content-Disposition', `attachment; filename="${filename.replace(/["\\\r\n]/g, '_')}"`);
    headers.set('Cache-Control', 'private, no-store');
    return new Response(object.body, { headers });
  } catch (error) {
    console.error('Error en descarga:', error);
    return new Response('Error interno', { status: 500, headers: corsHeaders });
  }
}

// ============================================================================
//  EMAILS (Resend)
// ============================================================================
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const eur = (n) => `${Number(n).toFixed(2).replace('.', ',')} €`;
const fechaES = (ms) => new Date(ms).toLocaleString('es-ES', { timeZone: 'Europe/Madrid', dateStyle: 'long', timeStyle: 'short' });

async function enviarResend(env, payload) {
  if (!env.RESEND_API_KEY) throw new Error('RESEND_API_KEY no configurada');
  if (!payload.to || !payload.to[0]) throw new Error('destinatario vacío (¿falta EMAIL_TO?)');
  const resp = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!resp.ok) throw new Error(`Resend ${resp.status}: ${await resp.text()}`);
}

// Resumen de un distanciador para emails
const n1 = (v) => String(Math.round(Number(v) * 10) / 10).replace('.', ',');
const resumenDist = (i) => {
  const p = i.params || {}, k = i.pack || {}, pk = PACKS_DIST[k.pack];
  return `Casquillo Ø${n1(p.tubeD)} × ${n1(p.tubeL)} · placa ${n1(p.plateL)} × ${n1(p.plateW)} × ${n1(p.plateT)} · husillo Ø${n1(p.husD)} × ${n1(p.husL)} · ` +
    `regulación ${n1(p.reg)}/${n1(p.regMax)} · tornillo Ø${n1(p.screwD)} (avellanado Ø${n1(p.csinkD)}) · holgura ${n1(p.clear)} · acceso Ø${n1(p.accessD)} mm` +
    ` | ${pk ? `${pk.texto} (${pk.uds} uds)` : 'Pack'} × ${k.packs}${i.gramos ? ` · ${n1(i.gramos)} g por pieza` : ''}`;
};

// ---------- Email al cliente: confirmación del pedido (art. 98.7 TRLGDCU) ----------
function construirEmailCliente(orderId, order) {
  const c = order.cliente || {};
  const dist = esDist(order);
  const asunto = `Confirmación de tu pedido ${orderId} – Aislantech`;
  const td = 'padding:8px;border-bottom:1px solid #e5e5e5;';
  const filasItems = order.items.map((i) => `
        <tr>
          <td style="${td}">${esc(i.descripcion)}<br><span style="font-size:12px;color:#888;">${dist
            ? `${esc(resumenDist(i))}${i.perfil ? ` · perfil ${esc(i.perfil)}` : ''}.`
            : i.detalle ? esc(i.detalle) : `Sección aprox. ${esc(i.anchoMm)} × ${esc(i.altoMm)} mm`}</span></td>
          <td style="${td}text-align:center;">${i.cantidad}</td>
          <td style="${td}text-align:right;">${eur(i.precioUnitario)}</td>
          <td style="${td}text-align:right;">${eur(i.subtotal)}</td>
        </tr>`).join('');
  const filaTotal = (txt, val, fuerte) => {
    const st = fuerte ? 'font-weight:700;font-size:16px;color:#333;' : '';
    return `<tr><td colspan="3" style="padding:6px 8px;text-align:right;${st}">${txt}</td><td style="padding:6px 8px;text-align:right;${st}">${val}</td></tr>`;
  };
  const h2 = (t) => `<h2 style="font-size:16px;color:#3E3E3E;margin:28px 0 10px;border-left:4px solid #EDD00E;padding-left:10px;">${t}</h2>`;
  const fecha = fechaES(order.paidAt || order.createdAt);

  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(asunto)}</title></head>
<body style="margin:0;padding:0;background:#f5f5f5;font-family:Arial,Helvetica,sans-serif;color:#555;font-size:14px;line-height:1.5;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f5;padding:20px 0;"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#fff;border-radius:8px;overflow:hidden;">
  <tr><td style="background:#3E3E3E;padding:22px 28px;"><span style="font-size:22px;font-weight:700;color:#fff;">AISLAN</span><span style="font-size:22px;font-weight:800;color:#EDD00E;">TECH</span></td></tr>
  <tr><td style="padding:28px;">
    <h1 style="font-size:20px;color:#333;margin:0 0 8px;">¡Gracias por tu pedido, ${esc(c.nombre)}!</h1>
    <p style="margin:0 0 4px;">Hemos recibido tu pago y tu pedido queda confirmado.</p>
    <p style="margin:0;"><strong>Pedido:</strong> ${esc(orderId)} · <strong>Fecha:</strong> ${esc(fecha)}</p>

    ${h2('Detalle del pedido')}
    <p style="margin:0 0 8px;">${dist
      ? '<strong>Distanciadores</strong> fabricados a medida según la configuración que hiciste en el configurador. El plano de mecanizado de cada línea es el que descargaste al hacer el pedido.'
      : esCajon(order)
        ? '<strong>Cajones túnel</strong> fabricados a medida según la configuración que hiciste en el presupuestador (sección, longitud, testeros y opciones de cada línea). Tolerancia de fabricación: ±1 mm sobre las cotas de la sección.'
      : esFundas(order)
        ? '<strong>Fundas de EPS grafitado para premarco</strong> del catálogo, en barras de 2.000 mm, con sus accesorios impresos en 3D. Tolerancia de fabricación: ±1 mm sobre las cotas de la ficha.'
        : 'Perfiles de <strong>EPS grafitado</strong> fabricados a medida según tus archivos DXF. Longitud por pieza: 2.000 mm. Tolerancia de fabricación: ±1 mm sobre las cotas mostradas en el visor.'}</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:13px;">
      <tr style="background:#FFF8DC;color:#3E3E3E;"><th style="padding:8px;text-align:left;">${dist ? 'Distanciador' : esCajon(order) ? 'Cajón' : 'Perfil'}</th><th style="padding:8px;">Cant.</th><th style="padding:8px;text-align:right;">Precio unit. (sin IVA)</th><th style="padding:8px;text-align:right;">Subtotal (sin IVA)</th></tr>${filasItems}
      ${dist || esCajon(order) ? '' : filaTotal('Preparación de pedido', eur(order.preparacion))}
      ${filaTotal(etiquetaPortes(order), importePortes(order))}
      ${filaTotal('Base imponible', eur(order.baseImponible))}
      ${filaTotal(`IVA (${order.ivaPorcentaje} %)`, eur(order.iva))}
      ${filaTotal('Total pagado (IVA incluido)', eur(order.total), true)}
    </table>
    <p style="margin:10px 0 0;font-size:13px;">Pago con tarjeta mediante la pasarela segura de Redsys${order.autorizacion ? ` · Código de autorización: ${esc(order.autorizacion)}` : ''}.</p>

    ${h2('Entrega')}
    <p style="margin:0 0 8px;"><strong>${esc(textoEntrega(order))}</strong></p>
    ${order.entrega === 'taller'
      ? `<p style="margin:0;"><strong>${esc(c.nombre)}</strong><br>Tel. ${esc(c.telefono)}</p>
    <p style="margin:8px 0 0;">Te avisaremos por email o por teléfono cuando el pedido esté listo para recoger en nuestro taller: <strong>${esc(TALLER.direccion)}</strong>, de ${esc(TALLER.horario)}. Plazo de fabricación: ${plazoDe(order)}. ${avisoPlazo(order)}</p>`
      : `<p style="margin:0;"><strong>${esc(c.nombre)}</strong><br>${esc(c.direccion)}<br>Tel. ${esc(c.telefono)}</p>
    <p style="margin:8px 0 0;">Plazo de entrega: ${plazoDe(order)}. ${avisoPlazo(order)} Al recibirlo, revisa el embalaje y anota cualquier daño en el albarán del transportista.</p>`}
    ${c.facturacion ? `<p style="margin:8px 0 0;"><strong>Datos de facturación:</strong> ${esc(c.facturacion)}</p>` : ''}

    ${h2('Derecho de desistimiento')}
    <p style="margin:0;">Al tratarse de productos fabricados conforme a tus especificaciones (${dist ? 'configuración y perfil aportados' : 'archivo DXF'}), <strong>no existe derecho de desistimiento</strong> (art. 103.c del Real Decreto Legislativo 1/2007), tal como aceptaste al realizar el pedido.</p>

    ${h2('Garantía y reclamaciones')}
    <p style="margin:0;">Si eres consumidor, dispones de la <strong>garantía legal de conformidad de 3 años</strong> desde la entrega. Para cualquier incidencia, queja o reclamación escríbenos a <a href="mailto:${EMPRESA.email}" style="color:#B8860B;">${EMPRESA.email}</a> o llama al ${EMPRESA.telefono}. Tienes a tu disposición hojas oficiales de queja/reclamación; solicítalas y te las enviaremos. Aislantech no está adherida a ningún sistema de arbitraje de consumo; puedes acudir a la Agència Catalana del Consum (consum.cat).</p>

    ${h2('Condiciones de contratación')}
    <p style="margin:0;">Adjuntamos en PDF las <strong>Condiciones Generales de Contratación</strong>${c.versionCondiciones ? ` (versión ${esc(c.versionCondiciones)})` : ''} que aceptaste al hacer el pedido. Consérvalas. También están en <a href="${urlCondiciones(order)}" style="color:#B8860B;">${urlCondiciones(order)}</a>.</p>
  </td></tr>
  <tr><td style="background:#333;color:rgba(255,255,255,0.75);padding:20px 28px;font-size:11px;line-height:1.5;">
    <strong style="color:#fff;">${EMPRESA.nombre}</strong> · NIF ${EMPRESA.nif}<br>${EMPRESA.domicilio}<br>${EMPRESA.registro}<br>
    ${EMPRESA.email} · ${EMPRESA.telefono} · <a href="${EMPRESA.web}" style="color:#EDD00E;">www.aislantech.es</a><br><br>
    Tratamos tus datos para gestionar este pedido (ejecución del contrato) y cumplir nuestras obligaciones legales. Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad en ${EMPRESA.email}. Más información en nuestra <a href="${URL_PRIVACIDAD}" style="color:#EDD00E;">Política de Privacidad</a>. Este es un email transaccional sobre tu compra; no te enviaremos publicidad.
  </td></tr>
</table>
</td></tr></table>
</body></html>`;

  const texto = [
    `¡Gracias por tu pedido, ${c.nombre}!`,
    `Pedido: ${orderId} · Fecha: ${fecha}`,
    '',
    dist ? 'DETALLE DEL PEDIDO – Distanciadores a medida' : 'DETALLE DEL PEDIDO – Perfiles de EPS grafitado a medida (piezas de 2.000 mm, tolerancia ±1 mm)',
    ...order.items.map((i) => `- ${i.cantidad} × ${i.descripcion}: ${eur(i.precioUnitario)}/ud, subtotal ${eur(i.subtotal)} (sin IVA)` +
      (dist ? `\n  ${resumenDist(i)}${i.perfil ? ` · perfil ${i.perfil}` : ''}` : '')),
    dist ? null : `Preparación de pedido: ${eur(order.preparacion)}`,
    `${etiquetaPortes(order)}: ${importePortes(order)}`,
    `Base imponible: ${eur(order.baseImponible)}`,
    `IVA (${order.ivaPorcentaje} %): ${eur(order.iva)}`,
    `TOTAL PAGADO (IVA incluido): ${eur(order.total)}`,
    order.autorizacion ? `Código de autorización Redsys: ${order.autorizacion}` : null,
    '',
    order.entrega === 'taller'
      ? `ENTREGA: ${textoEntrega(order)}. ${c.nombre}, tel. ${c.telefono}. Te avisaremos cuando esté listo para recoger en ${TALLER.direccion}, de ${TALLER.horario}. Plazo de fabricación: ${plazoDe(order)}.`
      : `ENTREGA: ${textoEntrega(order)}. ${c.nombre}, ${c.direccion}, tel. ${c.telefono}. Plazo de entrega: ${plazoDe(order)}.`,
    c.facturacion ? `Facturación: ${c.facturacion}` : null,
    '',
    'DESISTIMIENTO: no aplicable a productos fabricados según las especificaciones del cliente (art. 103.c RDL 1/2007).',
    `GARANTÍA: garantía legal de conformidad de 3 años (consumidores). Reclamaciones: ${EMPRESA.email} / ${EMPRESA.telefono}. Hojas oficiales de reclamación disponibles a petición.`,
    `CONDICIONES: adjuntas en PDF${c.versionCondiciones ? ` (versión ${c.versionCondiciones})` : ''}. También en ${urlCondiciones(order)}`,
    '',
    `${EMPRESA.nombre} · NIF ${EMPRESA.nif} · ${EMPRESA.domicilio} · ${EMPRESA.registro}`,
    `Protección de datos: ${URL_PRIVACIDAD}`,
  ].filter((l) => l !== null).join('\n');

  return { asunto, html, texto };
}

async function enviarEmailCliente(orderId, order, env) {
  const { asunto, html, texto } = construirEmailCliente(orderId, order);
  // El Worker descarga el PDF y lo adjunta él mismo (no depende de que Resend lo descargue)
  const attachments = [];
  try {
    const pdf = await fetch(urlCondicionesPdf(order));
    if (!pdf.ok) throw new Error(`HTTP ${pdf.status}`);
    attachments.push({
      filename: `Condiciones-contratacion-${esDist(order) ? 'distanciadores-' : ''}Aislantech-${order.cliente.versionCondiciones || 'vigente'}.pdf`,
      content: Buffer.from(await pdf.arrayBuffer()).toString('base64'),
    });
  } catch (e) {
    // Mejor enviar la confirmación sin adjunto que no enviarla: el email incluye el enlace a las condiciones
    console.error(`Pedido ${orderId}: no se pudo descargar el PDF de condiciones (${e.message}); se envía sin adjunto`);
  }
  await enviarResend(env, {
    from: FROM,
    to: [order.cliente.email],
    reply_to: EMPRESA.email,
    subject: asunto,
    html,
    text: texto,
    attachments,
  });
}

// ---------- Email interno: aviso de pedido con DXF para producción ----------
async function enviarEmailInterno(orderId, order, env) {
  const c = order.cliente;
  const dist = esDist(order);
  const itemsList = order.items.map((i) => dist
    ? `<li><strong>${esc(i.descripcion)}</strong> × ${i.cantidad} – ${eur(i.subtotal)} sin IVA (${eur(i.precioUnitario)}/ud + preparación; ${esc(i.volumenCm3)} cm³/ud)<br>
       ${esc(resumenDist(i))}<br>Perfil: ${esc(i.perfil || '-')} · colocación x ${esc(i.place.x)}, y ${esc(i.place.y)}, ${esc(i.place.ang)}° · plano: ${esc(i.archivo)} · piezas: ${esc(i.stl || 'sin STL (página antigua): generarlo con los parámetros')}</li>`
    : i.detalle ? `<li>${esc(i.descripcion)} × ${i.cantidad} – ${eur(i.subtotal)} sin IVA (${eur(i.precioUnitario)}/ud) · ${esc(i.detalle)}</li>`
    : `<li>${esc(i.descripcion)} × ${i.cantidad} – ${eur(i.subtotal)} sin IVA (sección ${esc(i.anchoMm)} × ${esc(i.altoMm)} mm, tolerancia unión ${esc(i.tolerancia)} mm)</li>`
  ).join('');
  const links = order.fileNames.map((f) =>
    `<li><a href="${esc(urlDescarga(env, orderId, f))}">${esc(f)}</a></li>`
  ).join('');
  const html = `
    <h1>Nuevo pedido pagado #${esc(orderId)}${dist ? ' – DISTANCIADORES' : esFundas(order) ? ' – FUNDAS PREMARCO' : esCajon(order) ? ' – CAJÓN TÚNEL' : ''}</h1>
    <p><strong>Cliente:</strong> ${esc(c.nombre)}<br>
    <strong>Email:</strong> ${esc(c.email)}<br>
    <strong>Teléfono:</strong> ${esc(c.telefono)}<br>
    <strong>Entrega:</strong> <span style="background:#fff3cd;padding:1px 4px;">${esc(textoEntrega(order))}</span><br>
    ${order.entrega === 'taller' ? '' : `<strong>Dirección de entrega:</strong> ${esc(c.direccion)}<br>`}
    <strong>Facturación:</strong> ${esc(c.facturacion || 'A nombre del cliente')}<br>
    <strong>Condiciones aceptadas:</strong> versión ${esc(c.versionCondiciones)} el ${esc(c.fechaAceptacion)}<br>
    <strong>Autorización Redsys:</strong> ${esc(order.autorizacion || '-')}</p>
    <h2>Productos</h2><ul>${itemsList}</ul>
    <p>${dist ? `Manipulación y envío dentro del precio de las piezas: ${eur((order.tarifa ? order.tarifa.gestionPedido : 0) * order.items.length)} (${eur(order.tarifa ? order.tarifa.gestionPedido : 0)} × ${order.items.length} línea${order.items.length === 1 ? '' : 's'}; no se muestra al cliente)` : `Preparación: ${eur(order.preparacion)} · Portes: ${eur(order.portes)}`}<br>
    Base imponible: ${eur(order.baseImponible)} · IVA ${order.ivaPorcentaje} %: ${eur(order.iva)}<br>
    <strong>Total cobrado: ${eur(order.total)}</strong></p>
    <h2>${dist ? 'Planos de mecanizado y piezas (STL)' : esFundas(order) ? 'DXF de la sección de cada referencia' : esCajon(order) ? 'DXF de la sección de cada línea' : 'Archivos DXF'} (${order.fileCount})</h2>
    <p>Van adjuntos a este email${dist ? ' (si pasan de 30 MB en total, los últimos van solo con enlace)' : ''}. Enlaces de descarga de respaldo:</p><ul>${links}</ul>
    <p style="font-size:12px;color:#888;">Los enlaces de descarga son privados: no reenvíes este email.</p>`;

  // Adjuntar los archivos directamente, sin pasar de MAX_ADJUNTOS_EMAIL (el resto queda en los enlaces)
  const attachments = [];
  let bytes = 0;
  for (const nombre of order.fileNames) {
    const obj = (await env.BUCKET.get(`pedidos/${orderId}/${nombre}`)) || (await env.BUCKET.get(`pendientes/${orderId}/${nombre}`));
    if (obj && bytes + obj.size > MAX_ADJUNTOS_EMAIL) {
      console.error(`Pedido ${orderId}: ${nombre} no se adjunta (límite del email); queda el enlace`);
    } else if (obj) {
      bytes += obj.size;
      attachments.push({ filename: nombre, content: Buffer.from(await obj.arrayBuffer()).toString('base64') });
    } else {
      console.error(`Pedido ${orderId}: no se encontró ${nombre} en R2 para adjuntarlo`);
    }
  }
  await enviarResend(env, {
    from: FROM,
    to: [env.EMAIL_TO],
    reply_to: c.email,
    subject: `Nuevo pedido pagado #${orderId}${dist ? ' – DISTANCIADORES' : esFundas(order) ? ' – FUNDAS PREMARCO' : esCajon(order) ? ' – CAJÓN TÚNEL' : ''} – ${eur(order.total)}${order.entrega === 'taller' ? ' – RECOGIDA EN TALLER' : order.entrega === 'envio1m' ? ' – CORTAR A 1 m' : ''}`,
    html,
    attachments,
  });
}
