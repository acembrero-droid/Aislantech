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

import { createCipheriv, createHmac, timingSafeEqual } from 'node:crypto';

// ---------------------------------------------------------------------------
//  Configuración comercial
// ---------------------------------------------------------------------------
const VERSION_WORKER = '2026-12-08';
const IVA = 0.21;
const PORTES_VALIDOS = [75, 19];
const MAX_ARCHIVOS = 20;
const MAX_FILE_SIZE = 1024 * 1024; // 1 MB por DXF (igual que la web)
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
const URL_PRIVACIDAD = 'https://www.aislantech.es/politica-privacidad.html';
const PLAZO_ENTREGA = 'de 3 a 5 días laborables desde la confirmación del pago (máximo 2 semanas) para material en stock';

// ============================================================================
//  CÁLCULO DE PRECIOS (copia de presupuesto-eps-grafitado.html)
// ============================================================================
const LONGITUD_MM = 2000;
const PRECIO_FIG = 600;
const PRECIO_DESP = 250;
const DIVISOR = 0.7;
const COSTE_MANEJO = 11;
const COSTE_PREPARACION = 11;
const COSTE_CORTE_POR_M = 4;
const MARGEN = 5;
const BLOQUE_MAX_ANCHO = 1200;
const BLOQUE_MAX_ALTO = 1000;
const TOLERANCIA_DISCRET = 0.2;
const TOLERANCIA_SIMPLIFICA = 0.3;
const MIN_DIST = 0.01;

function parseDXF(texto) {
  const lines = texto.split(/\r?\n/);
  let i = 0;

  // Buscar la sección ENTITIES de forma robusta
  let foundEntities = false;
  while (i < lines.length - 1) {
    const code = parseInt((lines[i] || '').trim(), 10);
    const value = (lines[i + 1] || '').trim();
    if (code === 0 && value === 'SECTION') {
      const nc = parseInt((lines[i + 2] || '').trim(), 10);
      const nv = (lines[i + 3] || '').trim();
      if (nc === 2 && nv === 'ENTITIES') { i += 4; foundEntities = true; break; }
    }
    i += 2;
  }
  if (!foundEntities) return [];

  // Parsear preservando el ORDEN de códigos repetidos (10/20/42...)
  const rawEntities = [];
  let current = null;
  while (i < lines.length) {
    const codeStr = (lines[i] || '').trim();
    const valueStr = (lines[i + 1] || '').trim();
    i += 2;
    if (codeStr === '') continue;
    const code = parseInt(codeStr, 10);
    if (isNaN(code)) continue;

    if (code === 0) {
      if (valueStr === 'ENDSEC') break;
      if (current) rawEntities.push(current);
      current = { type: valueStr, pairs: [] };
    } else if (current) {
      current.pairs.push([code, valueStr]);
    }
  }
  if (current) rawEntities.push(current);

  return interpretarEntidades(rawEntities);
}

function interpretarEntidades(rawEntities) {
  const result = [];
  let i = 0;
  while (i < rawEntities.length) {
    const ent = rawEntities[i];

    if (ent.type === 'LWPOLYLINE') {
      // Polilínea ligera: pares 10/20 consecutivos, bulge opcional 42
      const vertices = [];
      let closed = false;
      let curV = null;
      for (const [code, value] of ent.pairs) {
        if (code === 70) {
          closed = (parseInt(value, 10) & 1) === 1;
        } else if (code === 10) {
          if (curV) vertices.push(curV);
          curV = { x: parseFloat(value), y: 0, bulge: 0 };
        } else if (code === 20) {
          if (curV) curV.y = parseFloat(value);
        } else if (code === 42) {
          if (curV) curV.bulge = parseFloat(value);
        }
      }
      if (curV) vertices.push(curV);
      if (vertices.length >= 2) result.push({ type: 'POLYLINE_JOINED', vertices, closed });
      i++;

    } else if (ent.type === 'POLYLINE') {
      // Polilínea clásica: seguida de N VERTEX y un SEQEND
      let closed = false;
      for (const [code, value] of ent.pairs) {
        if (code === 70) closed = (parseInt(value, 10) & 1) === 1;
      }
      const vertices = [];
      let k = i + 1;
      while (k < rawEntities.length && rawEntities[k].type === 'VERTEX') {
        const v = { x: 0, y: 0, bulge: 0 };
        for (const [code, value] of rawEntities[k].pairs) {
          if (code === 10) v.x = parseFloat(value);
          else if (code === 20) v.y = parseFloat(value);
          else if (code === 42) v.bulge = parseFloat(value);
        }
        vertices.push(v);
        k++;
      }
      if (k < rawEntities.length && rawEntities[k].type === 'SEQEND') k++;
      if (vertices.length >= 2) result.push({ type: 'POLYLINE_JOINED', vertices, closed });
      i = k;

    } else if (ent.type === 'LINE' || ent.type === 'ARC' || ent.type === 'CIRCLE') {
      const d = {};
      for (const [code, value] of ent.pairs) d[code] = parseFloat(value);
      result.push({ type: ent.type, data: d });
      i++;

    } else {
      i++;
    }
  }
  return result;
}

// Convierte un tramo con "bulge" (arco) en una lista de puntos
function bulgeToPoints(p1, p2, bulge, tolerance) {
  if (Math.abs(bulge) < 1e-12) return [p1, p2];
  const dx = p2.x - p1.x, dy = p2.y - p1.y;
  const chord = Math.hypot(dx, dy);
  if (chord < 1e-12) return [p1, p2];

  const theta = 4 * Math.atan(bulge); // ángulo incluido firmado
  const radius = chord / (2 * Math.sin(Math.abs(theta) / 2));

  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  const lx = -dy / chord, ly = dx / chord;
  const dSigned = (chord / 2) / Math.tan(theta / 2);
  const cx = mx + dSigned * lx;
  const cy = my + dSigned * ly;

  const startAngle = Math.atan2(p1.y - cy, p1.x - cx);
  const sweep = theta;
  const arcLen = Math.abs(sweep) * radius;
  const steps = Math.max(2, Math.ceil(arcLen / tolerance));

  const pts = [];
  for (let k = 0; k <= steps; k++) {
    const a = startAngle + (sweep * k) / steps;
    pts.push({ x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a) });
  }
  return pts;
}

// Convierte los vértices de una polilínea (con bulges) en segmentos
function polylineToSegments(vertices, closed) {
  if (vertices.length < 2) return [];
  const segments = [];
  const n = vertices.length;
  const numSeg = closed ? n : n - 1;
  for (let k = 0; k < numSeg; k++) {
    const v1 = vertices[k];
    const v2 = vertices[(k + 1) % n];
    const pts = bulgeToPoints(v1, v2, v1.bulge || 0, TOLERANCIA_DISCRET);
    if (pts.length >= 2) segments.push(pts);
  }
  return segments;
}

// Devuelve SIEMPRE un array de segmentos (o null)
function entityToSegment(ent) {
  if (ent.type === 'POLYLINE_JOINED') {
    return polylineToSegments(ent.vertices, ent.closed);
  }
  const d = ent.data;
  switch (ent.type) {
    case 'LINE': {
      const x1 = d[10], y1 = d[20], x2 = d[11], y2 = d[21];
      if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) return null;
      return [[{ x: x1, y: y1 }, { x: x2, y: y2 }]];
    }
    case 'CIRCLE': {
      const cx = d[10], cy = d[20], r = d[40];
      if (isNaN(cx) || isNaN(cy) || isNaN(r)) return null;
      const steps = Math.max(24, Math.ceil((2 * Math.PI * r) / TOLERANCIA_DISCRET));
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * 2 * Math.PI;
        pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
      }
      return [pts];
    }
    case 'ARC': {
      const cx = d[10], cy = d[20], r = d[40];
      let sa = (d[50] || 0) * Math.PI / 180;
      let ea = (d[51] || 0) * Math.PI / 180;
      if (ea < sa) ea += 2 * Math.PI;
      const delta = ea - sa;
      const steps = Math.max(2, Math.ceil((r * delta) / TOLERANCIA_DISCRET));
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const a = sa + (delta * i) / steps;
        pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
      }
      return [pts];
    }
    default: return null;
  }
}

function buildSegments(entities) {
  const segments = [];
  entities.forEach(ent => {
    const segs = entityToSegment(ent);
    if (!segs) return;
    for (const s of segs) {
      if (s && s.length >= 2) segments.push(s);
    }
  });
  return segments;
}

// ============================================================
//  EXTRACCIÓN DE CONTORNO / SIMPLIFICACIÓN
// ============================================================
function extraerContornoPorGrafo(segments, tolerance) {
  if (segments.length === 0) return null;
  const puntoClave = (p) => `${Math.round(p.x/tolerance)*tolerance},${Math.round(p.y/tolerance)*tolerance}`;
  const aristas = segments.map((pts, idx) => ({ start: pts[0], end: pts[pts.length-1], points: pts, idx }));
  const adj = new Map();
  aristas.forEach((arista, idx) => {
    const sk = puntoClave(arista.start), ek = puntoClave(arista.end);
    if (!adj.has(sk)) adj.set(sk, []);
    if (!adj.has(ek)) adj.set(ek, []);
    adj.get(sk).push({ aristaIdx: idx, extremo: 'start' });
    adj.get(ek).push({ aristaIdx: idx, extremo: 'end' });
  });
  let inicioKey = null;
  for (const [key, vecinos] of adj) {
    if (vecinos.length === 2) { inicioKey = key; break; }
  }
  if (!inicioKey) return null;
  const usados = new Array(aristas.length).fill(false);
  const camino = [];
  let currentKey = inicioKey, firstKey = inicioKey;
  do {
    const vecinos = adj.get(currentKey);
    let encontrado = false;
    for (const vec of vecinos) {
      if (!usados[vec.aristaIdx]) {
        usados[vec.aristaIdx] = true;
        const arista = aristas[vec.aristaIdx];
        let direccion;
        if (vec.extremo === 'start') {
          currentKey = puntoClave(arista.end); direccion = 'forward';
        } else {
          currentKey = puntoClave(arista.start); direccion = 'backward';
        }
        camino.push({ aristaIdx: vec.aristaIdx, direccion });
        encontrado = true;
        break;
      }
    }
    if (!encontrado) return null;
  } while (currentKey !== firstKey && camino.length < aristas.length);
  if (currentKey !== firstKey) return null;
  const puntos = [];
  camino.forEach(({aristaIdx, direccion}) => {
    const pts = aristas[aristaIdx].points.slice();
    if (direccion === 'backward') pts.reverse();
    if (puntos.length === 0) puntos.push(...pts);
    else puntos.push(...pts.slice(1));
  });
  if (puntos.length > 1 && Math.hypot(puntos[0].x - puntos[puntos.length-1].x, puntos[0].y - puntos[puntos.length-1].y) < 0.01) puntos.pop();
  return puntos;
}

function concatenarSecuencial(segments, tolerance) {
  if (segments.length === 0) return null;
  const puntos = [];
  segments.forEach(seg => {
    if (puntos.length === 0) puntos.push(...seg);
    else {
      const last = puntos[puntos.length-1], first = seg[0];
      if (Math.hypot(last.x-first.x, last.y-first.y) <= tolerance) puntos.push(...seg.slice(1));
      else puntos.push(...seg);
    }
  });
  return puntos;
}

function douglasPeucker(points, tolerance) {
  if (points.length <= 2) return points;
  const sqTolerance = tolerance * tolerance;
  const keep = new Array(points.length).fill(false);
  keep[0] = true; keep[points.length-1] = true;
  function simplify(start, end) {
    if (end <= start+1) return;
    let maxDistSq = 0, index = -1;
    const p1 = points[start], p2 = points[end];
    const dx = p2.x-p1.x, dy = p2.y-p1.y;
    const lengthSq = dx*dx + dy*dy;
    for (let i=start+1; i<end; i++) {
      let distSq;
      if (lengthSq === 0) distSq = (points[i].x-p1.x)**2 + (points[i].y-p1.y)**2;
      else {
        let t = ((points[i].x-p1.x)*dx + (points[i].y-p1.y)*dy) / lengthSq;
        t = Math.max(0, Math.min(1, t));
        const projX = p1.x + t*dx, projY = p1.y + t*dy;
        distSq = (points[i].x-projX)**2 + (points[i].y-projY)**2;
      }
      if (distSq > maxDistSq) { maxDistSq = distSq; index = i; }
    }
    if (index !== -1 && maxDistSq > sqTolerance) {
      keep[index] = true;
      simplify(start, index);
      simplify(index, end);
    }
  }
  simplify(0, points.length-1);
  return points.filter((_,i) => keep[i]);
}

function removeClosePoints(points, minDist) {
  if (points.length < 2) return points;
  const result = [points[0]];
  for (let i=1; i<points.length; i++) {
    const last = result[result.length-1];
    if (Math.hypot(points[i].x-last.x, points[i].y-last.y) >= minDist) result.push(points[i]);
  }
  return result;
}

function importarDXF(texto, toleranciaUnion) {
  const entities = parseDXF(texto);
  if (entities.length === 0) return null;
  const segments = buildSegments(entities);
  if (segments.length === 0) return null;
  let contorno = extraerContornoPorGrafo(segments, toleranciaUnion);
  if (!contorno || contorno.length < 3) contorno = concatenarSecuencial(segments, toleranciaUnion);
  if (!contorno || contorno.length < 3) return null;
  const simplificado = douglasPeucker(contorno, TOLERANCIA_SIMPLIFICA);
  const final = removeClosePoints(simplificado, MIN_DIST);
  return final;
}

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
function calcularPrecioLinea(puntos, cantidad) {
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
  const precioPiezaUnit = volFig * PRECIO_FIG;
  const precioRetalUnit = volDesp * PRECIO_DESP;
  const costeCorteUnit = perimetroMetros * COSTE_CORTE_POR_M;
  const precioBaseLinea = (precioPiezaUnit + precioRetalUnit + costeCorteUnit) * cantidad + COSTE_MANEJO;
  return { subtotal: precioBaseLinea / DIVISOR, anchoMm: width, altoMm: height };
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

    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

    const url = new URL(request.url);
    const path = url.pathname;

    if (path === '/api/order' && request.method === 'POST') return handleOrder(request, env, corsHeaders);
    if (path === '/api/notify' && request.method === 'POST') return handleNotification(request, env, corsHeaders);
    if (path.startsWith('/descargar/') && request.method === 'GET') return handleDownload(request, env, corsHeaders);
    if (path === '/api/estado' && request.method === 'GET') return handleEstado(env, corsHeaders, url.searchParams.get('pedido'));

    return new Response('Not Found', { status: 404, headers: corsHeaders });
  }
};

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
  };
  return json(estado);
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
    if (!c.nombre || !c.telefono || !c.direccion) return textoError('Faltan datos obligatorios del cliente.', 400, corsHeaders);
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(c.email)) return textoError('El email no es válido.', 400, corsHeaders);
    if (!esCPPeninsular(c.codigoPostal)) return textoError('Solo realizamos envíos a España peninsular.', 400, corsHeaders);
    if (!c.aceptaCondiciones) return textoError('Debes aceptar las condiciones de contratación.', 400, corsHeaders);
    if (!PORTES_VALIDOS.includes(portes)) return textoError('Opción de portes no válida.', 400, corsHeaders);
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
      const puntos = importarDXF(await file.text(), tol);
      if (!puntos) return textoError(`No se pudo extraer el contorno de ${file.name}.`, 422, corsHeaders);
      const r = calcularPrecioLinea(puntos, cantidad);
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
    const totalServidor = redondear2(redondear2(subtotalServidor + COSTE_PREPARACION + portes) * (1 + IVA));

    // Importes mostrados al cliente: deben ser coherentes entre sí (misma
    // fórmula que la web) y estar dentro del margen del recálculo.
    const preparacion = COSTE_PREPARACION;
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
      subtotal, preparacion, portes, baseImponible, ivaPorcentaje: IVA * 100, iva, total, totalServidor,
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
    headers.set('Content-Type', 'application/dxf');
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

// ---------- Email al cliente: confirmación del pedido (art. 98.7 TRLGDCU) ----------
function construirEmailCliente(orderId, order) {
  const c = order.cliente || {};
  const asunto = `Confirmación de tu pedido ${orderId} – Aislantech`;
  const td = 'padding:8px;border-bottom:1px solid #e5e5e5;';
  const filasItems = order.items.map((i) => `
        <tr>
          <td style="${td}">${esc(i.descripcion)}<br><span style="font-size:12px;color:#888;">Sección aprox. ${esc(i.anchoMm)} × ${esc(i.altoMm)} mm</span></td>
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
    <p style="margin:0 0 8px;">Perfiles de <strong>EPS grafitado</strong> fabricados a medida según tus archivos DXF. Longitud por pieza: 2.000 mm. Tolerancia de fabricación: ±1 mm sobre las cotas mostradas en el visor.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:13px;">
      <tr style="background:#FFF8DC;color:#3E3E3E;"><th style="padding:8px;text-align:left;">Perfil</th><th style="padding:8px;">Cant.</th><th style="padding:8px;text-align:right;">Precio unit. (sin IVA)</th><th style="padding:8px;text-align:right;">Subtotal (sin IVA)</th></tr>${filasItems}
      ${filaTotal('Preparación de pedido', eur(order.preparacion))}
      ${filaTotal('Portes (España peninsular)', eur(order.portes))}
      ${filaTotal('Base imponible', eur(order.baseImponible))}
      ${filaTotal(`IVA (${order.ivaPorcentaje} %)`, eur(order.iva))}
      ${filaTotal('Total pagado (IVA incluido)', eur(order.total), true)}
    </table>
    <p style="margin:10px 0 0;font-size:13px;">Pago con tarjeta mediante la pasarela segura de Redsys${order.autorizacion ? ` · Código de autorización: ${esc(order.autorizacion)}` : ''}.</p>

    ${h2('Entrega')}
    <p style="margin:0;"><strong>${esc(c.nombre)}</strong><br>${esc(c.direccion)}<br>Tel. ${esc(c.telefono)}</p>
    <p style="margin:8px 0 0;">Plazo de entrega: ${PLAZO_ENTREGA}. Si el material no estuviera en stock, te avisaremos por email del plazo antes de fabricar. Al recibirlo, revisa el embalaje y anota cualquier daño en el albarán del transportista.</p>
    ${c.facturacion ? `<p style="margin:8px 0 0;"><strong>Datos de facturación:</strong> ${esc(c.facturacion)}</p>` : ''}

    ${h2('Derecho de desistimiento')}
    <p style="margin:0;">Al tratarse de productos fabricados conforme a tus especificaciones (archivo DXF), <strong>no existe derecho de desistimiento</strong> (art. 103.c del Real Decreto Legislativo 1/2007), tal como aceptaste al realizar el pedido.</p>

    ${h2('Garantía y reclamaciones')}
    <p style="margin:0;">Si eres consumidor, dispones de la <strong>garantía legal de conformidad de 3 años</strong> desde la entrega. Para cualquier incidencia, queja o reclamación escríbenos a <a href="mailto:${EMPRESA.email}" style="color:#B8860B;">${EMPRESA.email}</a> o llama al ${EMPRESA.telefono}. Tienes a tu disposición hojas oficiales de queja/reclamación; solicítalas y te las enviaremos. Aislantech no está adherida a ningún sistema de arbitraje de consumo; puedes acudir a la Agència Catalana del Consum (consum.cat).</p>

    ${h2('Condiciones de contratación')}
    <p style="margin:0;">Adjuntamos en PDF las <strong>Condiciones Generales de Contratación</strong>${c.versionCondiciones ? ` (versión ${esc(c.versionCondiciones)})` : ''} que aceptaste al hacer el pedido. Consérvalas. También están en <a href="${URL_CONDICIONES}" style="color:#B8860B;">${URL_CONDICIONES}</a>.</p>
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
    'DETALLE DEL PEDIDO – Perfiles de EPS grafitado a medida (piezas de 2.000 mm, tolerancia ±1 mm)',
    ...order.items.map((i) => `- ${i.cantidad} × ${i.descripcion}: ${eur(i.precioUnitario)}/ud, subtotal ${eur(i.subtotal)} (sin IVA)`),
    `Preparación de pedido: ${eur(order.preparacion)}`,
    `Portes (España peninsular): ${eur(order.portes)}`,
    `Base imponible: ${eur(order.baseImponible)}`,
    `IVA (${order.ivaPorcentaje} %): ${eur(order.iva)}`,
    `TOTAL PAGADO (IVA incluido): ${eur(order.total)}`,
    order.autorizacion ? `Código de autorización Redsys: ${order.autorizacion}` : null,
    '',
    `ENTREGA: ${c.nombre}, ${c.direccion}, tel. ${c.telefono}. Plazo de entrega: ${PLAZO_ENTREGA}.`,
    c.facturacion ? `Facturación: ${c.facturacion}` : null,
    '',
    'DESISTIMIENTO: no aplicable a productos fabricados según las especificaciones del cliente (art. 103.c RDL 1/2007).',
    `GARANTÍA: garantía legal de conformidad de 3 años (consumidores). Reclamaciones: ${EMPRESA.email} / ${EMPRESA.telefono}. Hojas oficiales de reclamación disponibles a petición.`,
    `CONDICIONES: adjuntas en PDF${c.versionCondiciones ? ` (versión ${c.versionCondiciones})` : ''}. También en ${URL_CONDICIONES}`,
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
    const pdf = await fetch(URL_CONDICIONES_PDF);
    if (!pdf.ok) throw new Error(`HTTP ${pdf.status}`);
    attachments.push({
      filename: `Condiciones-contratacion-Aislantech-${order.cliente.versionCondiciones || 'vigente'}.pdf`,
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
  const itemsList = order.items.map((i) =>
    `<li>${esc(i.descripcion)} × ${i.cantidad} – ${eur(i.subtotal)} sin IVA (sección ${esc(i.anchoMm)} × ${esc(i.altoMm)} mm, tolerancia unión ${esc(i.tolerancia)} mm)</li>`
  ).join('');
  const links = order.fileNames.map((f) =>
    `<li><a href="${esc(urlDescarga(env, orderId, f))}">${esc(f)}</a></li>`
  ).join('');
  const html = `
    <h1>Nuevo pedido pagado #${esc(orderId)}</h1>
    <p><strong>Cliente:</strong> ${esc(c.nombre)}<br>
    <strong>Email:</strong> ${esc(c.email)}<br>
    <strong>Teléfono:</strong> ${esc(c.telefono)}<br>
    <strong>Dirección de entrega:</strong> ${esc(c.direccion)}<br>
    <strong>Facturación:</strong> ${esc(c.facturacion || 'A nombre del cliente')}<br>
    <strong>Condiciones aceptadas:</strong> versión ${esc(c.versionCondiciones)} el ${esc(c.fechaAceptacion)}<br>
    <strong>Autorización Redsys:</strong> ${esc(order.autorizacion || '-')}</p>
    <h2>Productos</h2><ul>${itemsList}</ul>
    <p>Preparación: ${eur(order.preparacion)} · Portes: ${eur(order.portes)}<br>
    Base imponible: ${eur(order.baseImponible)} · IVA ${order.ivaPorcentaje} %: ${eur(order.iva)}<br>
    <strong>Total cobrado: ${eur(order.total)}</strong></p>
    <h2>Archivos DXF (${order.fileCount})</h2>
    <p>Van adjuntos a este email. Enlaces de descarga de respaldo:</p><ul>${links}</ul>
    <p style="font-size:12px;color:#888;">Los enlaces de descarga son privados: no reenvíes este email.</p>`;

  // Adjuntar los DXF directamente (máx. 20 archivos de 1 MB: dentro del límite de Resend)
  const attachments = [];
  for (const nombre of order.fileNames) {
    const obj = (await env.BUCKET.get(`pedidos/${orderId}/${nombre}`)) || (await env.BUCKET.get(`pendientes/${orderId}/${nombre}`));
    if (obj) {
      attachments.push({ filename: nombre, content: Buffer.from(await obj.arrayBuffer()).toString('base64') });
    } else {
      console.error(`Pedido ${orderId}: no se encontró ${nombre} en R2 para adjuntarlo`);
    }
  }
  await enviarResend(env, {
    from: FROM,
    to: [env.EMAIL_TO],
    reply_to: c.email,
    subject: `Nuevo pedido pagado #${orderId} – ${eur(order.total)}`,
    html,
    attachments,
  });
}
