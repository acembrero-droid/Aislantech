// Huella de CO₂ del cajón: masas de referencia y factores idénticos a los de la Calculadora de CO₂ de la web.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
import { seccion } from '../src/geometria.js';
import { masasCajon, huellaCajon, sistemaCO2, FACTORES_CO2, MATERIAL_CO2 } from '../src/co2.js';
const aqui = path.dirname(fileURLToPath(import.meta.url));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(aqui, '../../config/tarifas.js'), 'utf8'), ctx); const TAR = ctx.window.AISLANTECH_TARIFAS;
let fallos = 0; const ok = (c, m) => { console.log((c ? 'OK  ' : 'FALLO ') + m); if (!c) fallos++; };
const cerca = (a, b, t) => Math.abs(a - b) <= t;

// 1) Cajón del vídeo: 270 × 230, pared int. 35, hueco 1400 + 80/80, lámina 5 mm
const cfg = { ...TAR.porDefecto, ancho: 1400, alto: 1500, P: 270, L: 35, H: 230, lamina: 5, testero: 15, apoyoIzq: 80, apoyoDer: 80 };
const sec = seccion(cfg), ms = masasCajon(sec, cfg, TAR), kg = id => ms.filas.filter(f => f.materialId === id).reduce((s, f) => s + f.kg, 0);
ok(cerca(kg(MATERIAL_CO2.epsGrafitado), 0.940, 0.005), `EPS grafitado ${kg(MATERIAL_CO2.epsGrafitado).toFixed(3)} kg ≈ 0,940`);
ok(cerca(kg(MATERIAL_CO2.osb), 1.709, 0.005), `OSB ${kg(MATERIAL_CO2.osb).toFixed(3)} kg ≈ 1,709 (con los apoyos laterales)`);
ok(cerca(kg(MATERIAL_CO2.acero), 1.892, 0.005), `acero (chapa de los perfiles T, no el alojamiento) ${kg(MATERIAL_CO2.acero).toFixed(3)} kg ≈ 1,892`);
ok(cerca(kg(MATERIAL_CO2.lamina), 2.396, 0.005), `lámina 5 mm ${kg(MATERIAL_CO2.lamina).toFixed(3)} kg ≈ 2,396`);
const h = huellaCajon(sec, cfg, TAR);
ok(cerca(h.co2, 12.734, 0.02), `huella ${h.co2.toFixed(2)} kg CO₂e ≈ 12,73 (12,59 de la calculadora de la web + 0,345 kg de OSB de los apoyos × 0,418)`);
// La suma de kg/m × longitud + fijo reproduce la masa
const d = sistemaCO2(sec, cfg, TAR), L = d.producto.anchoCajon;
const masaCalc = d.sistemas[0].materiales.reduce((s, m) => s + m.pesoML_Horizontal * L + m.pesoFijo, 0);
ok(cerca(masaCalc, ms.total, 0.002), `sistema para la calculadora: ${masaCalc.toFixed(3)} kg con L = ${L} m = masa ${ms.total.toFixed(3)} kg`);

// 2) Sin lámina: menos huella y sin fila de lámina
const cfg2 = { ...cfg, lamina: 0 };
const h2 = huellaCajon(seccion(cfg2), cfg2, TAR);
ok(!h2.filas.some(f => f.materialId === MATERIAL_CO2.lamina) && h2.co2 < h.co2, `sin lámina: ${h2.co2.toFixed(2)} kg CO₂e, sin fila de lámina`);

// 3) Factores idénticos a MATERIALES_DB de la calculadora
const html = fs.readFileSync(path.join(aqui, '../../../Calculadora de CO2.html'), 'utf8');
for (const [id, f] of Object.entries(FACTORES_CO2)) {
  const m = html.match(new RegExp(`id: '${id}'[^}]*?factor: ([0-9.]+)`));
  ok(m && Number(m[1]) === f, `factor ${id}: presupuestador ${f} · calculadora ${m ? m[1] : 'NO ESTÁ'}`);
}
ok(Object.values(MATERIAL_CO2).every(id => id in FACTORES_CO2), 'todos los materiales del cajón tienen factor');
if (fallos) { console.log(`\n${fallos} fallos`); process.exit(1); } else console.log('\nco2: todo OK');
