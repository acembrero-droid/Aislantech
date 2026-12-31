// Exportación BIM: IFC4 (ISO 16739-1:2018), texto STEP (ISO 10303-21). Unidades: mm.
// Cada línea del presupuesto es un IfcElementAssembly («cajón túnel») que agrega sus piezas como
// IfcBuildingElementPart (EPS, OSB, acero, lámina) con su material, λ (Pset_MaterialThermal), color y
// las propiedades del cajón (Pset_AislantechCajonTunel), resultados térmicos y cantidades.
// Ejes: X = sección (0 interior -> P exterior), Y = longitud del cajón, Z = altura.
import { teselar, ANG, ENTRE_TESTEROS } from './geometria.js';
import { APOYO, SALIDAS, salidaDe, apoyo } from './apoyos.js';

// ---------- utilidades STEP ----------
const B64 = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$';
export function guid() {                                  // GlobalId IFC: 128 bits en 22 caracteres
  const b = new Uint8Array(16);
  globalThis.crypto.getRandomValues(b);
  b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;  // UUID v4
  let n = 0n; for (const x of b) n = (n << 8n) | BigInt(x);
  let s = ''; for (let i = 0; i < 22; i++) { s = B64[Number(n & 63n)] + s; n >>= 6n; }
  return s;
}
// Cadena IFC: apóstrofo y barra invertida duplicados; fuera de ASCII imprimible -> \X2\hhhh\X0\
export function txt(v) {
  if (v === null || v === undefined) return '$';
  let s = '';
  for (const ch of String(v)) {
    const c = ch.codePointAt(0);
    if (ch === "'") s += "''"; else if (ch === '\\') s += '\\\\';
    else if (c >= 32 && c <= 126) s += ch;
    else if (c <= 0xffff) s += '\\X2\\' + c.toString(16).toUpperCase().padStart(4, '0') + '\\X0\\';
    else s += '\\X4\\' + c.toString(16).toUpperCase().padStart(8, '0') + '\\X0\\';
  }
  return `'${s}'`;
}
export function real(v) {
  if (!Number.isFinite(v)) throw new Error('IFC: número no válido');
  let s = (Math.abs(v) < 1e-9 ? 0 : v).toPrecision(12).replace(/0+$/, '').replace(/\.$/, '.');
  if (!s.includes('.') && !s.includes('e')) s += '.';
  return s.replace('e', 'E').replace(/\.E/, '.E');
}
const lista = a => `(${a.join(',')})`;

class Ifc {
  constructor() { this.l = []; }
  add(s) { this.l.push(s); return `#${this.l.length}`; }
  texto(cab) { return ['ISO-10303-21;', 'HEADER;', ...cab, 'ENDSEC;', 'DATA;', ...this.l.map((s, i) => `#${i + 1}=${s};`), 'ENDSEC;', 'END-ISO-10303-21;', ''].join('\n'); }
}

// Colores y descripción de los materiales del cajón
const COLOR = { EPS: [0.894, 0.906, 0.918], OSB: [0.788, 0.635, 0.153], ACERO: [0.663, 0.702, 0.741], ACUSTICA: [0.365, 0.251, 0.216], NEOPOR: [0.655, 0.678, 0.706] };
const TIPO_PARTE = { EPS: '.INSULATION.', OSB: '.USERDEFINED.', ACERO: '.USERDEFINED.', ACUSTICA: '.USERDEFINED.', NEOPOR: '.INSULATION.' };
const OBJ_PARTE = { EPS: '$', OSB: "'Tablero OSB'", ACERO: "'Pieza de acero galvanizado'", ACUSTICA: "'Lámina acústica'", NEOPOR: "'Recrecido'" };

/**
 * items: [{ sec, cfg, pre, termico, titulo, matEPS: { nombre, lambda, densidad }, matRec: { nombre, lambda, densidad } (recrecidos), lamina: { nombre, lambda } }]
 * opciones: { fecha (Date), lambdaFijos: { OSB, ACERO, ACERO_T }, nucleo (versión), condiciones: { ti, te, fRsiMin } }
 */
export function ifcCajones(items, opciones = {}) {
  const w = new Ifc(), F = opciones.lambdaFijos || { OSB: 0.13, ACERO: 50 };
  const fecha = opciones.fecha || new Date(), ts = Math.floor(fecha.getTime() / 1000);
  const P3 = (x, y, z) => w.add(`IFCCARTESIANPOINT((${real(x)},${real(y)},${real(z)}))`);
  const P2 = (x, y) => w.add(`IFCCARTESIANPOINT((${real(x)},${real(y)}))`);
  const D3 = (x, y, z) => w.add(`IFCDIRECTION((${real(x)},${real(y)},${real(z)}))`);
  const origen = P3(0, 0, 0), ejeZ = D3(0, 0, 1), ejeX = D3(1, 0, 0), ejeMenosY = D3(0, -1, 0);
  const A3 = (o = origen, ax = '$', rd = '$') => w.add(`IFCAXIS2PLACEMENT3D(${o},${ax},${rd})`);

  // --- propietario, aplicación, unidades, contextos ---
  const org = w.add(`IFCORGANIZATION($,'AISLANTECH',$,$,$)`);
  const per = w.add(`IFCPERSON($,${txt('Presupuestador web')},$,$,$,$,$,$)`);
  const po = w.add(`IFCPERSONANDORGANIZATION(${per},${org},$)`);
  const app = w.add(`IFCAPPLICATION(${org},'2',${txt('Presupuestador cajón túnel AISLANTECH')},'aislantech-cajon')`);
  const oh = w.add(`IFCOWNERHISTORY(${po},${app},$,.ADDED.,${ts},$,$,${ts})`);
  const mm = w.add(`IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.)`);
  const m2 = w.add(`IFCSIUNIT(*,.AREAUNIT.,$,.SQUARE_METRE.)`);
  const m3 = w.add(`IFCSIUNIT(*,.VOLUMEUNIT.,$,.CUBIC_METRE.)`);
  const rad = w.add(`IFCSIUNIT(*,.PLANEANGLEUNIT.,$,.RADIAN.)`);
  const kg = w.add(`IFCSIUNIT(*,.MASSUNIT.,.KILO.,.GRAM.)`);
  const gc = w.add(`IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.DEGREE_CELSIUS.)`);
  const W = w.add(`IFCSIUNIT(*,.POWERUNIT.,$,.WATT.)`), M = w.add(`IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.)`), K = w.add(`IFCSIUNIT(*,.THERMODYNAMICTEMPERATUREUNIT.,$,.KELVIN.)`);
  const de = (u, e) => w.add(`IFCDERIVEDUNITELEMENT(${u},${e})`);
  const uLambda = w.add(`IFCDERIVEDUNIT((${de(W, 1)},${de(M, -1)},${de(K, -1)}),.THERMALCONDUCTANCEUNIT.,$)`);
  const uU = w.add(`IFCDERIVEDUNIT((${de(W, 1)},${de(M, -2)},${de(K, -1)}),.THERMALTRANSMITTANCEUNIT.,$)`);
  const Pa = w.add(`IFCSIUNIT(*,.PRESSUREUNIT.,$,.PASCAL.)`), seg = w.add(`IFCSIUNIT(*,.TIMEUNIT.,$,.SECOND.)`);
  const uV = w.add(`IFCDERIVEDUNIT((${de(M, 1)},${de(seg, -1)}),.LINEARVELOCITYUNIT.,$)`);
  const eur = w.add(`IFCMONETARYUNIT('EUR')`);
  const unidades = w.add(`IFCUNITASSIGNMENT((${[mm, m2, m3, rad, kg, gc, uLambda, uU, Pa, seg, uV, eur].join(',')}))`);
  const ctx = w.add(`IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,${A3()},$)`);
  const body = w.add(`IFCGEOMETRICREPRESENTATIONSUBCONTEXT('Body','Model',*,*,*,*,${ctx},$,.MODEL_VIEW.,$)`);

  const proyecto = w.add(`IFCPROJECT('${guid()}',${oh},${txt(opciones.nombreProyecto || 'Presupuesto cajón túnel')},${txt('Generado por el presupuestador de cajón túnel a medida de AISLANTECH')},$,$,$,(${ctx}),${unidades})`);
  const plSite = w.add(`IFCLOCALPLACEMENT($,${A3()})`), site = w.add(`IFCSITE('${guid()}',${oh},'Emplazamiento',$,$,${plSite},$,$,.ELEMENT.,$,$,$,$,$)`);
  const plEd = w.add(`IFCLOCALPLACEMENT(${plSite},${A3()})`), edif = w.add(`IFCBUILDING('${guid()}',${oh},'Edificio',$,$,${plEd},$,$,.ELEMENT.,$,$,$)`);
  const plPl = w.add(`IFCLOCALPLACEMENT(${plEd},${A3()})`), planta = w.add(`IFCBUILDINGSTOREY('${guid()}',${oh},'Planta',$,$,${plPl},$,$,.ELEMENT.,0.)`);
  w.add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${proyecto},(${site}))`);
  w.add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${site},(${edif}))`);
  w.add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${edif},(${planta}))`);

  // --- materiales (compartidos entre cajones con el mismo nombre y λ) ---
  const mats = new Map(), estilos = new Map();
  const material = (clave, nombre, lambda, categoria, densidad) => {
    const k = `${clave}|${nombre}|${lambda}`;
    if (mats.has(k)) return mats.get(k);
    const m = w.add(`IFCMATERIAL(${txt(nombre)},$,${txt(categoria)})`);
    const props = [`IFCPROPERTYSINGLEVALUE('ThermalConductivity',$,IFCTHERMALCONDUCTIVITYMEASURE(${real(lambda)}),$)`].map(p => w.add(p));
    w.add(`IFCMATERIALPROPERTIES('Pset_MaterialThermal',$,(${props.join(',')}),${m})`);
    if (densidad) w.add(`IFCMATERIALPROPERTIES('Pset_MaterialCommon',$,(${w.add(`IFCPROPERTYSINGLEVALUE('MassDensity',$,IFCMASSDENSITYMEASURE(${real(densidad)}),$)`)}),${m})`);
    const ent = { m, piezas: [], clave }; mats.set(k, ent); return ent;
  };
  const estilo = clave => {
    if (estilos.has(clave)) return estilos.get(clave);
    const [r, g, b] = COLOR[clave] || [0.7, 0.7, 0.7];
    const s = w.add(`IFCSURFACESTYLE(${txt(clave)},.BOTH.,(${w.add(`IFCSURFACESTYLESHADING(${w.add(`IFCCOLOURRGB($,${real(r)},${real(g)},${real(b)})`)},0.)`)}))`);
    estilos.set(clave, s); return s;
  };
  const polilinea = segs => {
    const pts = teselar(segs, 0.5);
    const ids = pts.map(([x, y]) => P2(x, y)); ids.push(ids[0]);
    return w.add(`IFCPOLYLINE((${ids.join(',')}))`);
  };
  const poliApoyo = pts => w.add(`IFCPOLYLINE((${[...pts, pts[0]].map(([x, y]) => P2(x, y)).join(',')}))`);
  const rectangulo = (x0, y0, x1, y1) => w.add(`IFCPOLYLINE((${[P2(x0, y0), P2(x1, y0), P2(x1, y1), P2(x0, y1), P2(x0, y0)].join(',')}))`);
  // Extrusión de una sección (x, y) a lo largo del cajón: Y global de y0 a y1, Z global = y de la sección
  const extrusionSeccion = (perfil, y0, y1) => w.add(`IFCEXTRUDEDAREASOLID(${perfil},${A3(P3(0, y1, 0), ejeMenosY, ejeX)},${D3(0, 0, 1)},${real(y1 - y0)})`);
  const perfilDe = (contorno, islas, nombre) => islas && islas.length
    ? w.add(`IFCARBITRARYPROFILEDEFWITHVOIDS(.AREA.,${txt(nombre)},${polilinea(contorno)},(${islas.map(polilinea).join(',')}))`)
    : w.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,${txt(nombre)},${polilinea(contorno)})`);
  const forma = (solidos, clave) => {
    for (const s of solidos) w.add(`IFCSTYLEDITEM(${s},(${estilo(clave)}),$)`);
    return w.add(`IFCPRODUCTDEFINITIONSHAPE($,$,(${w.add(`IFCSHAPEREPRESENTATION(${body},'Body','SweptSolid',(${solidos.join(',')}))`)}))`);
  };
  const pv = (nombre, valor, desc) => w.add(`IFCPROPERTYSINGLEVALUE(${txt(nombre)},${desc ? txt(desc) : '$'},${valor},$)`);
  const pset = (nombre, objetos, props) => {
    const ps = w.add(`IFCPROPERTYSET('${guid()}',${oh},${txt(nombre)},$,(${props.join(',')}))`);
    w.add(`IFCRELDEFINESBYPROPERTIES('${guid()}',${oh},$,$,(${objetos.join(',')}),${ps})`);
  };

  const ensamblajes = [];
  let xOff = 0;
  items.forEach((it, i) => {
    const { sec, cfg, pre, termico: s } = it;
    const lt = cfg.ancho + cfg.apoyoIzq + cfg.apoyoDer, t = cfg.testero, z0 = 0, z1 = lt;
    const nombre = ['Cajón túnel', it.titulo, cfg.referencia].filter(Boolean).join(' · ');
    const plC = w.add(`IFCLOCALPLACEMENT(${plPl},${A3(P3(xOff, 0, 0))})`);
    const E = sec.envolvente || { x0: 0, x1: sec.P, y1: sec.H }, rec = sec.rec || {}, hayRec = !!(rec.sup || rec.int || rec.ext);
    xOff += E.x1 - E.x0 + 600;
    const desc = `P ${sec.P} × H ${sec.H} × L ${lt} mm · pared interior ${sec.L} mm · Ø cámara ${+sec.rollo.D.toFixed(1)} mm${hayRec ? ` · recrecidos sup. ${rec.sup || 0} / int. ${rec.int || 0} / ext. ${rec.ext || 0} mm (total ${E.x1 - E.x0} × ${E.y1})` : ''}`;
    const cajon = w.add(`IFCELEMENTASSEMBLY('${guid()}',${oh},${txt(nombre)},${txt(desc)},${txt('Cajón túnel de persiana')},${plC},$,${txt(cfg.referencia || null)},.FACTORY.,.USERDEFINED.)`);
    ensamblajes.push(cajon);
    const partes = [];
    const parte = (nombreP, clave, matEnt, solidos, descP = null) => {
      const plP = w.add(`IFCLOCALPLACEMENT(${plC},${A3()})`);
      const id = w.add(`IFCBUILDINGELEMENTPART('${guid()}',${oh},${txt(nombreP)},${txt(descP)},${OBJ_PARTE[clave]},${plP},${forma(solidos, clave)},$,${TIPO_PARTE[clave]})`);
      partes.push(id); matEnt.piezas.push(id); return id;
    };
    const lam = it.lamina || {};
    for (const p of sec.piezas) {
      const entre = ENTRE_TESTEROS.includes(p.id);
      const solidos = [extrusionSeccion(perfilDe(p.contorno, p.islas, p.nombre), entre ? z0 + t : z0, entre ? z1 - t : z1)];
      let me;
      if (p.material === 'EPS') me = material('EPS', it.matEPS.nombre, it.matEPS.lambda, 'Aislamiento', it.matEPS.densidad);
      else if (p.material === 'NEOPOR') { const mr = it.matRec || it.matEPS; me = material('NEOPOR', mr.nombre, mr.lambda, 'Aislamiento', mr.densidad); }
      else if (p.material === 'OSB') me = material('OSB', 'Tablero OSB', F.OSB, 'Madera');
      else if (p.material === 'ACUSTICA') me = material('ACUSTICA', `${lam.nombre || 'Lámina acústica de alta densidad'} (λ provisional)`, lam.lambda ?? 0.25, 'Acústico');
      else me = material('ACERO', 'Acero galvanizado', F.ACERO, 'Acero', 7850);
      if (p.id === 'angulo') {               // alas verticales del ángulo en las dos aristas exteriores
        const { lado, e } = ANG, P = sec.P, H = sec.H, vert = (x0, y0, x1, y1) => w.add(`IFCEXTRUDEDAREASOLID(${w.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,$,${rectangulo(x0, y0, x1, y1)})`)},${A3()},${ejeZ},${real(H)})`);
        solidos.push(vert(P, z0, P + e, z0 + lado), vert(P - lado, z0 - e, P + e, z0), vert(P, z1 - lado, P + e, z1), vert(P - lado, z1, P + e, z1 + e));
      }
      parte(p.nombre, p.material, me, solidos, p.alojamiento ? 'Geometría del alojamiento del perfil; la chapa de 0,5 mm va plegada dentro' : null);
    }
    const mOSB = material('OSB', 'Tablero OSB', F.OSB, 'Madera');
    const perfT = () => w.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Testero',${polilinea(sec.testero)})`);
    parte(`Testero izquierdo OSB ${t} mm`, 'OSB', mOSB, [extrusionSeccion(perfT(), z0, z0 + t)]);
    parte(`Testero derecho OSB ${t} mm`, 'OSB', mOSB, [extrusionSeccion(perfT(), z1 - t, z1)]);
    const mMad = material('MADERA', 'Madera (apoyos laterales)', F.OSB, 'Madera');
    [['izquierdo', z0 + cfg.apoyoIzq, 1, cfg.apoyoIzq - t], ['derecho', z1 - cfg.apoyoDer, -1, cfg.apoyoDer - t]].forEach(([lado, zj, s, fondo]) => {
      const pts = apoyo(sec, fondo).pts.map(([x, z]) => [x, zj + s * z]); if (s < 0) pts.reverse();
      parte(`Apoyo de madera ${lado} ${APOYO.e} mm`, 'OSB', mMad, [w.add(`IFCEXTRUDEDAREASOLID(${w.add(`IFCARBITRARYCLOSEDPROFILEDEF(.AREA.,'Apoyo',${poliApoyo(pts)})`)},${A3()},${ejeZ},${real(APOYO.e)})`)]);
    });
    w.add(`IFCRELAGGREGATES('${guid()}',${oh},$,$,${cajon},(${partes.join(',')}))`);

    // --- propiedades del cajón ---
    const L_ = v => `IFCPOSITIVELENGTHMEASURE(${real(v)})`, LB = v => `IFCLABEL(${txt(v)})`, TX = v => `IFCTEXT(${txt(v)})`;
    const props = [
      pv('Fabricante', LB('AISLANTECH')), pv('Producto', LB('Cajón túnel a medida')),
      pv('Referencia', LB(cfg.referencia || '—')), pv('TipoSeccion', LB(sec.catalogo ? 'Catálogo' : `${sec.grande ? 'Gran formato' : 'Personalizada'} (requiere revisión técnica)`)),
      pv('Profundidad', L_(sec.P)), pv('Altura', L_(sec.H)), pv('ParedInterior', L_(sec.L), 'Espesor mínimo de la pared interior frente al rollo'),
      pv('ParedExterior', L_(sec.ext ?? 15), 'Espesor mínimo de la pared exterior frente al rollo'),
      pv('Serie', LB(sec.grande ? 'Gran formato (pared exterior × 1,8 y tapa × 1,5)' : 'Estándar')), pv('EspesorTapa', L_(sec.formato ? sec.formato.tapa : 40)),
      pv('Longitud', L_(lt)), pv('AnchoHueco', L_(cfg.ancho)), pv('ApoyoIzquierdo', L_(cfg.apoyoIzq)), pv('ApoyoDerecho', L_(cfg.apoyoDer)),
      pv('DiametroCamaraRollo', L_(sec.rollo.D)), pv('AberturaInferior', L_(sec.b - sec.a)),
      pv('Testeros', LB(`2 × OSB ${t} mm`)), pv('MaterialAislante', LB(it.matEPS.nombre)),
      pv('LambdaAislante', `IFCTHERMALCONDUCTIVITYMEASURE(${real(it.matEPS.lambda)})`),
      pv('ApoyosLaterales', LB(`2 × madera ${APOYO.e} mm con saliente de ${APOYO.saliente} mm`)), pv('SalidaPersiana', LB(SALIDAS[salidaDe(cfg)])),
      pv('PerfilesT', LB('2 × perfil T de acero galvanizado plegado 0,5 mm')),
      pv('AnguloRefuerzo', LB(`${ANG.lado} × ${ANG.lado} mm acero galvanizado ${ANG.e} mm con pliegues de ${ANG.pliegue} mm`)),
      pv('LaminaAcustica', LB(sec.lamina && sec.lamina.espesor ? `${lam.nombre || 'Lámina acústica de alta densidad'} ${sec.lamina.espesor} mm (cara del rollo, pared interior)` : 'Sin lámina')),
      pv('Recrecidos', LB(hayRec ? `${(it.matRec || it.matEPS).nombre}: superior ${rec.sup || 0} · interior ${rec.int || 0} · exterior ${rec.ext || 0} mm` : 'Sin recrecidos'), 'Tacos pegados al cajón en toda su longitud'),
      ...(hayRec ? [pv('AnchoTotalSeccion', L_(E.x1 - E.x0), 'Profundidad con recrecidos'), pv('AltoTotalSeccion', L_(E.y1), 'Altura con recrecido superior')] : []),
      pv('PlacaYesoEnCalculo', `IFCBOOLEAN(${it.placa ? '.T.' : '.F.'})`, 'Placa de yeso de obra considerada solo en el cálculo; no se suministra'),
      ...(it.placa ? [pv('PlacaYeso', LB(`${it.placa.texto} · ${it.placa.masa} kg/m² · λ ${it.placa.lambda}`), 'Obra; no forma parte del suministro')] : []),
      pv('Cantidad', `IFCCOUNTMEASURE(${Math.max(1, Math.floor(cfg.cantidad || 1))})`),
    ];
    if (pre) props.push(pv('PrecioUnitarioSinIVA', `IFCMONETARYMEASURE(${real(pre.unidad)})`, 'Orientativo, sujeto a revisión técnica'));
    pset('Pset_AislantechCajonTunel', [cajon], props);
    const c = opciones.condiciones || {};
    const pt = s ? [
      pv('ThermalTransmittance', `IFCTHERMALTRANSMITTANCEMEASURE(${real(+s.U.toFixed(3))})`, 'Usb del cajón aislado (EN ISO 10077-2)'),
      pv('L2D', `IFCREAL(${real(+s.L2D.toFixed(4))})`, 'Coeficiente de acoplamiento térmico 2D, W/(m·K)'),
      pv('fRsi', `IFCPOSITIVERATIOMEASURE(${real(+s.fRsi.toFixed(3))})`, `EN ISO 13788 · Rsi 0,25 · criterio ≥ ${s.fRsiMin ?? c.fRsiMin ?? 0.7}`),
      pv('CumpleFRsi', `IFCBOOLEAN(${s.cumpleFRsi ? '.T.' : '.F.'})`),
      pv('TsiMin', `IFCTHERMODYNAMICTEMPERATUREMEASURE(${real(+s.tsiMin.toFixed(2))})`, `θi ${s.ti} °C / θe ${s.te} °C`),
      pv('Metodo', TX(`Diferencias finitas 2D, núcleo Aislantherm ${s.version || opciones.nucleo || ''}; cajón aislado, base y coronación adiabáticas`)),
    ] : [pv('Estado', LB('Sin calcular'), 'Calcula la térmica en el presupuestador antes de exportar')];
    pset('Pset_AislantechCajonTermico', [cajon], pt);
    const r = it.persiana;
    if (r) {                                   // persiana de referencia: rollo en la cámara y, si se pidió, viento
      const BO = b => `IFCBOOLEAN(${b ? '.T.' : '.F.'})`, v = r.viento;
      const pp = [
        pv('AltoHueco', L_(r.alto)), pv('SistemaLama', LB(r.sistema)), pv('DiametroEje', L_(r.eje)),
        pv('DiametroRollo', L_(+r.D.toFixed(1)), 'Persiana subida, √(eje² + k · alto); estimación'), pv('RolloCabeEnCamara', BO(r.cabe)),
        pv('Estado', LB({ ok: 'Cumple', panos: `Necesita ${v && v.panos} paños`, consultar: 'Fuera de la tabla ensayada: consultar', 'no-cabe': 'El rollo no cabe en la cámara' }[r.estado])),
      ];
      if (v) pp.push(
        pv('ZonaEolica', LB(v.zona), 'CTE DB-SE-AE, Anejo D, Figura D.1'), pv('VelocidadBasica', `IFCLINEARVELOCITYMEASURE(${real(v.vb)})`),
        pv('GradoAspereza', LB(v.entorno)), pv('AlturaReferencia', L_(v.altura * 1000), 'Altura del hueco más alto de la obra'),
        pv('PresionViento', `IFCPRESSUREMEASURE(${real(Math.round(v.pa))})`, `p = ½·1,25·vb²·ce·Cp, Cp ${it.cp ?? 0.18}`),
        pv('ClaseVientoRequerida', LB(v.clase || '< V2'), 'UNE-EN 13659'),
        ...(v.fuera ? [] : [pv('AnchoMaximoPano', L_(Math.round(v.anchoMax))), pv('NumeroPanos', `IFCCOUNTMEASURE(${v.panos})`)]),
      );
      if (r.estado !== 'ok' && r.alternativa) pp.push(pv('SistemaAlternativo', LB(`${r.alternativa.sistema} · eje Ø ${r.alternativa.eje}`)));
      pset('Pset_AislantechPersiana', [cajon], pp);
    }
    const m = pre && pre.medidas;
    if (m) {
      const q = [
        w.add(`IFCQUANTITYLENGTH('Longitud',$,$,${real(lt)},$)`),
        w.add(`IFCQUANTITYVOLUME('VolumenAislante',$,$,${real(m.volEPS)},$)`),
        w.add(`IFCQUANTITYAREA('SuperficieTesteros',$,$,${real(m.m2Testeros)},$)`),
        w.add(`IFCQUANTITYLENGTH('LongitudPerfilesT',$,$,${real(m.mlPerfiles * 1000)},$)`),
        w.add(`IFCQUANTITYLENGTH('LongitudAngulo',$,$,${real(m.mlAngulo * 1000)},$)`),
      ];
      if (m.m2Lamina > 0) q.push(w.add(`IFCQUANTITYAREA('SuperficieLaminaAcustica',$,$,${real(m.m2Lamina)},$)`));
      if (m.volRecrecido > 0) q.push(w.add(`IFCQUANTITYVOLUME('VolumenRecrecidos',$,$,${real(m.volRecrecido)},$)`));
      const eq = w.add(`IFCELEMENTQUANTITY('${guid()}',${oh},'Qto_AislantechCajonTunel',$,$,(${q.join(',')}))`);
      w.add(`IFCRELDEFINESBYPROPERTIES('${guid()}',${oh},$,$,(${cajon}),${eq})`);
    }
  });
  w.add(`IFCRELCONTAINEDINSPATIALSTRUCTURE('${guid()}',${oh},$,$,(${ensamblajes.join(',')}),${planta})`);
  for (const { m, piezas } of mats.values()) if (piezas.length) w.add(`IFCRELASSOCIATESMATERIAL('${guid()}',${oh},$,$,(${piezas.join(',')}),${m})`);

  const iso = fecha.toISOString().slice(0, 19);
  return w.texto([
    "FILE_DESCRIPTION(('ViewDefinition [ReferenceView_V1.2]'),'2;1');",
    `FILE_NAME(${txt(opciones.nombreArchivo || 'cajon_tunel.ifc')},'${iso}',(''),('AISLANTECH'),'Presupuestador cajon tunel','Presupuestador cajon tunel AISLANTECH','');`,
    "FILE_SCHEMA(('IFC4'));",
  ]);
}
