// Enlace con la Calculadora de CO₂ de la web (../Calculadora de CO2.html): prepara dos sistemas de premarco por metro
// lineal, sin funda y con funda, y abre la calculadora, que los importa desde localStorage (?importar=1).
// Lo usan la tienda de fundas y la herramienta interna (presupuestador-premarco, empaquetado con esbuild).
//
// c: { ref, nombre, perfil, aceroKgM, epsKgM, escuadraG, fijacionG, fijacionesPorM }
//   metal: 'acero' | 'aluminio' (material del premarco; sin él, acero)
//   aceroKgM: kg/m del premarco metálico (área del perfil × densidad del metal); el nombre se mantiene por compatibilidad
//   epsKgM: kg/m de EPS de la funda (sección × densidad del EPS)
//   escuadraG / fijacionG: gramos de cada pieza impresa en PETG; fijacionesPorM: fijaciones por metro de funda
// Los tornillos autotaladrantes no se cuentan (unos gramos de acero por metro: menos del 1 % del tubo).
export const CLAVE_CO2 = 'aislantech.co2.importar';
export const ESCUADRAS_3_LADOS = 2;   // premarco de 3 lados: las dos esquinas superiores

const r4 = (v) => Math.round(v * 10000) / 10000;
export function sistemasCO2(c) {
  const base = String((c.ref || c.perfil || 'funda') + (c.metal === 'aluminio' ? '_alu' : '')).replace(/[^A-Za-z0-9_-]+/g, '_').slice(0, 40);
  const alu = c.metal === 'aluminio', metal = alu ? 'aluminio' : 'acero';
  const acero = { materialId: alu ? 'aluminio_6063_perfil' : 'acero_perfil', pesoML_Vertical: r4(c.aceroKgM), pesoML_Horizontal: r4(c.aceroKgM), pesoFijo: 0 };
  const petgML = r4((c.fijacionesPorM || 0) * (c.fijacionG || 0) / 1000);
  const sin = { id: `aislantech_${base}_sin`, nombre: `${c.perfil} (${metal}) · sin funda`, descripcion: `Premarco de ${metal} sin funda (importado de Aislantech).`, imagenVertical: '', imagenHorizontal: '', materiales: [acero] };
  const con = {
    id: `aislantech_${base}_con`, nombre: `${c.perfil} (${metal}) + ${c.nombre || 'funda de EPS'}`,
    descripcion: `Premarco de ${metal} con funda de EPS grafitado${c.ref ? ` (ref. ${c.ref})` : ''}, fijaciones impresas en PETG (${c.fijacionesPorM} por metro) y ${ESCUADRAS_3_LADOS} escuadras (premarco de 3 lados; con 4 lados, poner el doble de peso fijo de PETG). Tornillos no incluidos.`,
    imagenVertical: '', imagenHorizontal: '',
    materiales: [
      acero,
      { materialId: 'eps_grafitado_35', pesoML_Vertical: r4(c.epsKgM), pesoML_Horizontal: r4(c.epsKgM), pesoFijo: 0 },
      { materialId: 'petg_impresion_3d', pesoML_Vertical: petgML, pesoML_Horizontal: petgML, pesoFijo: r4(ESCUADRAS_3_LADOS * (c.escuadraG || 0) / 1000) },
    ],
  };
  return { sistemas: [sin, con], seleccionar: con.id, producto: { tipo: 'premarco', marco: '3lados' }, origen: 'Aislantech · fundas de EPS para premarco', fecha: new Date().toISOString() };
}

// Guarda los sistemas y abre la calculadora en otra pestaña. urlCalculadora: ruta relativa a la página que llama.
export function abrirCalculadoraCO2(c, urlCalculadora) {
  try { localStorage.setItem(CLAVE_CO2, JSON.stringify(sistemasCO2(c))); }
  catch { alert('No se ha podido preparar el cálculo: el navegador no deja guardar datos (modo privado).'); return; }
  window.open(`${urlCalculadora}?importar=1`, '_blank', 'noopener');
}
