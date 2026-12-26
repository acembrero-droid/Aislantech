// Genera IFC de prueba (uso: node pruebas/ifc.test.mjs <carpeta>) para validarlos con ifcopenshell (pruebas/ifc_validar.py).
import { writeFileSync, mkdirSync } from 'node:fs';
import { seccion } from '../src/geometria.js';
import { presupuesto } from '../src/precio.js';
import { ifcCajones } from '../src/ifc.js';
import { placaDe } from '../src/placa.js';
import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const datosV = ['../datos/persianas-viento.js', '../../../datos/persianas-viento.js'].map(p => fileURLToPath(new URL(p, import.meta.url))).find(existsSync);
vm.runInThisContext(readFileSync(datosV, 'utf8'));
const { comprobarPersiana } = await import('../src/viento.js');
// Línea 1: persiana con viento (cumple); línea 2: rollo que no cabe; línea 3: sin alto (sin Pset de persiana), P 280 × H 280 con recrecidos
const persianas = [{ alto: 1850, op: { on: true, zona: 'C', entorno: 'IV', altura: 10, sistema: 'CONF-39-A', eje: 60 } }, { alto: 2200, op: { on: false, zona: 'C', entorno: 'IV', altura: 10, sistema: 'EXTR-73-E', eje: 80 } }, null];
const dir = process.argv[2] || 'pruebas/salida'; mkdirSync(dir, { recursive: true });
const tar = { materiales: [{ id: 'eps_g', nombre: 'EPS grafitado', lambda: 0.031, precio_m3: 110 }], osbInserto_ml: 1.2, perfilT_ml: 2.5, angulo_ml: 3, testero_m2: { 15: 18, 9: 12 },
  manoObra_ml: 14, fijoUnidad: 25, coeficienteVenta: 1.6, recargoPersonalizada: 0, iva: 0.21, laminaAcustica: { nombre: 'Lámina acústica de alta densidad', lambda: 0.25, precio_m2: { 3: 9, 4: 11, 5: 13 } } };
const base = { ancho: 1000, apoyoIzq: 80, apoyoDer: 80, testero: 15, material: 'eps_g', cantidad: 2, pyl: true, lamina: 0, referencia: 'V-01 salón' };
const cfgs = [{ ...base, P: 250, L: 45, H: 230 }, { ...base, P: 270, L: 25, H: 230, lamina: 5, testero: 9, pylCapas: 2, pylEspesor: 15, pylTipo: 'acustica', referencia: 'Dormitorio «niños»' }, { ...base, P: 280, L: 60, H: 280, lamina: 3, personalizada: true, recSup: 50, recInt: 30, recExt: 20, referencia: "O'Donnell \\ 3" }, { ...base, P: 340, L: 45, H: 340, personalizada: true, grande: true, referencia: 'Gran formato' }];
const items = cfgs.map((c, i) => { const sec = seccion(c); return { sec, cfg: c, pre: presupuesto(sec, c, tar), titulo: `Línea ${i + 1}`, matEPS: { nombre: 'EPS grafitado', lambda: 0.031, densidad: 32 }, matRec: { nombre: 'EPS grafitado', lambda: 0.031, densidad: 32 }, lamina: tar.laminaAcustica, placa: placaDe(c),
  persiana: persianas[i] && comprobarPersiana({ ancho: c.ancho, alto: persianas[i].alto }, sec.rollo.D, persianas[i].op), cp: 0.18,
  termico: i === 0 ? { U: 0.531, L2D: 0.1221, fRsi: 0.83, fRsiMin: 0.7, cumpleFRsi: true, tsiMin: 16.6, ti: 20, te: 0, version: 'test' } : null }; });
writeFileSync(`${dir}/prueba_4_lineas.ifc`, ifcCajones(items, { fecha: new Date('2026-12-20T10:00:00Z') }));
writeFileSync(`${dir}/prueba_1_linea.ifc`, ifcCajones(items.slice(0, 1), { fecha: new Date('2026-12-20T10:00:00Z') }));
console.log('IFC generados en', dir);
