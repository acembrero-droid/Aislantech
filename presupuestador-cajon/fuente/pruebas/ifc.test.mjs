// Genera IFC de prueba (uso: node pruebas/ifc.test.mjs <carpeta>) para validarlos con ifcopenshell (pruebas/ifc_validar.py).
import { writeFileSync, mkdirSync } from 'node:fs';
import { seccion } from '../src/geometria.js';
import { presupuesto } from '../src/precio.js';
import { ifcCajones } from '../src/ifc.js';
import { placaDe } from '../src/placa.js';
const dir = process.argv[2] || 'pruebas/salida'; mkdirSync(dir, { recursive: true });
const tar = { materiales: [{ id: 'eps_g', nombre: 'EPS grafitado', lambda: 0.031, precio_m3: 110 }], osbInserto_ml: 1.2, perfilT_ml: 2.5, angulo_ml: 3, testero_m2: { 15: 18, 9: 12 },
  manoObra_ml: 14, fijoUnidad: 25, coeficienteVenta: 1.6, recargoPersonalizada: 0, iva: 0.21, laminaAcustica: { nombre: 'Lámina acústica de alta densidad', lambda: 0.25, precio_m2: { 3: 9, 4: 11, 5: 13 } } };
const base = { ancho: 1000, apoyoIzq: 80, apoyoDer: 80, testero: 15, material: 'eps_g', cantidad: 2, pyl: true, lamina: 0, referencia: 'V-01 salón' };
const cfgs = [{ ...base, P: 250, L: 45, H: 230 }, { ...base, P: 270, L: 25, H: 230, lamina: 5, testero: 9, pylCapas: 2, pylEspesor: 15, pylTipo: 'acustica', referencia: 'Dormitorio «niños»' }, { ...base, P: 300, L: 60, H: 280, lamina: 3, personalizada: true, referencia: "O'Donnell \\ 3" }];
const items = cfgs.map((c, i) => { const sec = seccion(c); return { sec, cfg: c, pre: presupuesto(sec, c, tar), titulo: `Línea ${i + 1}`, matEPS: { nombre: 'EPS grafitado', lambda: 0.031, densidad: 32 }, lamina: tar.laminaAcustica, placa: placaDe(c),
  termico: i === 0 ? { U: 0.531, L2D: 0.1221, fRsi: 0.83, fRsiMin: 0.7, cumpleFRsi: true, tsiMin: 16.6, ti: 20, te: 0, version: 'test' } : null }; });
writeFileSync(`${dir}/prueba_3_lineas.ifc`, ifcCajones(items, { fecha: new Date('2026-12-20T10:00:00Z') }));
writeFileSync(`${dir}/prueba_1_linea.ifc`, ifcCajones(items.slice(0, 1), { fecha: new Date('2026-12-20T10:00:00Z') }));
console.log('IFC generados en', dir);
