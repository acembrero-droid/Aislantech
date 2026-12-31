// Enlace con la Calculadora de CO₂ de la web (../Calculadora de CO2.html): convierte el cajón en edición en un
// «sistema» de la calculadora (kg de cada material) y la abre; la calculadora lo importa desde localStorage (?importar=1),
// igual que hacen la tienda de fundas y el presupuestador de premarcos (fundas-premarco/js/co2.js).
//
// Las masas salen de la misma geometría que el presupuesto (medir): áreas de sección × longitudes × densidad.
// En la calculadora, el tipo de producto «Cajón de persiana» multiplica los kg/m por el «ancho del cajón»; aquí ese
// ancho es la longitud total del cajón (hueco + apoyos), y lo que no crece con la longitud (testeros y las dos
// aristas verticales del ángulo) va como peso fijo. Con la longitud importada, la suma es la masa exacta del cajón.
//
// No se cuentan: la placa de yeso (es de obra, solo entra en el cálculo térmico y acústico), la cola, los tornillos
// ni el embalaje.
import { medir, material, materialRecrecido } from './precio.js';
import { area, teselar, ANG } from './geometria.js';
import { APOYO } from './apoyos.js';

export const CLAVE_CO2 = 'aislantech.co2.importar';
export const DENSIDAD_ACERO = 7850;      // kg/m³, acero de los perfiles T y del ángulo (chapa galvanizada 0,5 mm)

// Material de la calculadora para cada material del cajón (ids de MATERIALES_DB en «Calculadora de CO2.html»)
export const MATERIAL_CO2 = {
  epsGrafitado: 'eps_grafitado', epsBlanco: 'eps_blanco', osb: 'osb_panel',
  acero: 'acero_galvanizado_chapa', lamina: 'lamina_acustica_alta_densidad',
};
const idEPS = mat => (/grafit/i.test(mat.nombre || '') || mat.id === 'eps_g' ? MATERIAL_CO2.epsGrafitado : MATERIAL_CO2.epsBlanco);
const r4 = v => Math.round(v * 10000) / 10000;
// Perfil T: la geometría guarda el ALOJAMIENTO del boceto (≈ 1 mm de grueso, cabeza hueca = «islas»), y la chapa de
// 0,5 mm va plegada dentro (ver termico.js). Sección de acero ≈ (alojamiento − hueco) × 0,5 mm / 1 mm.
export const ALOJAMIENTO_T_MM = 1;
export function areaChapaT(p) {
  if (!p) return 0;
  const aloj = Math.abs(area(teselar(p.contorno, 0.2))) - (p.islas || []).reduce((s, i) => s + Math.abs(area(teselar(i, 0.2))), 0);
  return aloj * ANG.e / ALOJAMIENTO_T_MM;
}

// Masas (kg) del cajón por material, separadas en parte proporcional a la longitud (kg/m) y parte fija (kg).
export function masasCajon(sec, cfg, tar) {
  const m = medir(sec, cfg), A = m.areaSeccion;
  const lt = m.longitud / 1000, lInt = (m.longitud - 2 * cfg.testero) / 1000, H = sec.H / 1000;
  const ac = tar.acustica || {};
  const dEPS = mat => (mat && mat.densidad > 0 ? mat.densidad : ac.densidadEPS || 20);
  const dOSB = ac.densidadOSB || 600, dLam = (tar.laminaAcustica || {}).densidad || 1600;
  const mat = material(tar, cfg.material), rec = materialRecrecido(tar), pieza = id => sec.piezas.find(p => p.id === id);
  const filas = [];
  const add = (materialId, nombre, kgM, kgFijo, densidad) => { if (kgM > 0 || kgFijo > 0) filas.push({ materialId, nombre, kgM, kgFijo, kg: kgM * lt + kgFijo, densidad }); };
  add(idEPS(mat), `${mat.nombre} (paredes y tapa)`, m.volEPS * dEPS(mat) / lt, 0, dEPS(mat));
  add(idEPS(rec), `${rec.nombre} (recrecidos)`, m.volRecrecido * dEPS(rec) / lt, 0, dEPS(rec));
  add(MATERIAL_CO2.osb, 'OSB (inserto, testeros y apoyos)', (A.inserto || 0) / 1e6 * dOSB, (m.m2Testeros * cfg.testero + m.m2Apoyos * APOYO.e) / 1000 * dOSB, dOSB);
  add(MATERIAL_CO2.acero, 'Acero galvanizado (perfiles T y ángulo)',
    (areaChapaT(pieza('perfilTInt')) * lInt + areaChapaT(pieza('perfilTExt')) * lt + (A.angulo || 0) * lt) / 1e6 * DENSIDAD_ACERO / lt,
    (A.angulo || 0) * 2 * H / 1e6 * DENSIDAD_ACERO, DENSIDAD_ACERO);
  add(MATERIAL_CO2.lamina, `Lámina acústica ${cfg.lamina || 0} mm`, m.m2Lamina * (cfg.lamina || 0) / 1000 * dLam / lt, 0, dLam);
  // Mismo material dos veces (EPS del cuerpo y de los recrecidos): la calculadora admite filas repetidas
  return { longitud: m.longitud, filas, total: filas.reduce((s, f) => s + f.kg, 0) };
}

export function sistemaCO2(sec, cfg, tar) {
  const ms = masasCajon(sec, cfg, tar);
  const medidas = `P${sec.P}_L${sec.L}_H${sec.H}_${ms.longitud}mm`;
  const ref = String(cfg.referencia || '').trim();
  const id = `aislantech_cajon_${medidas}${cfg.lamina ? `_lam${cfg.lamina}` : ''}${ref ? '_' + ref : ''}`.replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 80);
  const nombre = `Cajón túnel ${sec.P} × ${sec.H} × ${ms.longitud} mm${cfg.lamina ? ` · lámina ${cfg.lamina} mm` : ''}${ref ? ` · ${ref}` : ''}`;
  const descripcion = `Cajón túnel de Aislantech (pared interior ${sec.L} mm, longitud ${ms.longitud} mm con apoyos). `
    + `Masas de la geometría del presupuestador: EPS ${ms.filas[0].densidad} kg/m³, OSB ${ms.filas.find(f => f.materialId === MATERIAL_CO2.osb).densidad} kg/m³, acero ${DENSIDAD_ACERO} kg/m³`
    + `${cfg.lamina ? `, lámina ${ms.filas.find(f => f.materialId === MATERIAL_CO2.lamina).densidad} kg/m³ (orientativa)` : ''}. Sin placa de yeso (de obra), cola, tornillos ni embalaje.`;
  const sistema = {
    id, nombre, descripcion: descripcion.slice(0, 400), imagenVertical: '', imagenHorizontal: '',
    materiales: ms.filas.map(f => ({ materialId: f.materialId, pesoML_Vertical: 0, pesoML_Horizontal: r4(f.kgM), pesoFijo: r4(f.kgFijo) })),
  };
  return { sistemas: [sistema], seleccionar: id, producto: { tipo: 'cajon', anchoCajon: ms.longitud / 1000 }, origen: 'Aislantech · presupuestador de cajón túnel', fecha: new Date().toISOString() };
}

// Guarda el sistema y abre la calculadora en otra pestaña. urlCalculadora: ruta relativa a la página que llama.
export function abrirCalculadoraCO2(datos, urlCalculadora) {
  try { localStorage.setItem(CLAVE_CO2, JSON.stringify(datos)); }
  catch { alert('No se ha podido preparar el cálculo: el navegador no deja guardar datos (modo privado).'); return; }
  window.open(`${urlCalculadora}?importar=1`, '_blank', 'noopener');
}

// Factores A1-A3 (kg CO₂e/kg) para calcular la huella aquí mismo, sin abrir la calculadora. Son los MISMOS valores que
// MATERIALES_DB de «Calculadora de CO2.html» (lo comprueba pruebas/co2.test.mjs): si cambia uno, cambia el otro.
export const FACTORES_CO2 = {
  eps_grafitado: 3.50, eps_blanco: 3.50, osb_panel: 0.418, acero_galvanizado_chapa: 2.70, lamina_acustica_alta_densidad: 1.51,
};
// Huella de producción (A1-A3) de UN cajón: { kg (masa), co2 (kg CO₂e), filas }
export function huellaCajon(sec, cfg, tar) {
  const ms = masasCajon(sec, cfg, tar);
  const filas = ms.filas.map(f => ({ ...f, co2: f.kg * (FACTORES_CO2[f.materialId] ?? NaN) }));
  return { kg: ms.total, co2: filas.reduce((s, f) => s + f.co2, 0), filas };
}
