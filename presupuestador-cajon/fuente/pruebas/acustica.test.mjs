// Regresión de la estimación acústica de referencia (ley de masa del DB-HR + normalización a 10 m²).
import { seccion } from '../src/geometria.js';
import { atenuacion, raLeyMasa } from '../src/acustica.js';
let fallos = 0;
const ok = (c, t) => { console.log((c ? 'OK  ' : 'FALLO ') + t); if (!c) fallos++; };
ok(Math.abs(raLeyMasa(100) - 38.2) < 0.01 && Math.abs(raLeyMasa(200) - 45.5) < 0.05, 'ley de masa DB-HR: 100 kg/m² → 38,2 dBA; 200 kg/m² → 45,5 dBA');
const b = { ancho: 1000, apoyoIzq: 80, apoyoDer: 80 };
const casos = [[{ P: 250, L: 45, lamina: 0, pyl: true }, 37.8], [{ P: 250, L: 45, lamina: 5, pyl: true }, 41.4], [{ P: 270, L: 25, lamina: 3, pyl: false }, 33.3],
  [{ P: 250, L: 45, lamina: 0, pyl: true, masaPlaca: 31 }, 46.0]];   // 2 × 15 mm acústica alta densidad
for (const [c, ref] of casos) {
  const a = atenuacion(seccion({ H: 230, ...c }), { ...b, pyl: c.pyl }, { densidadEPS: 32, ...(c.masaPlaca ? { masaPlaca: c.masaPlaca } : {}) });
  ok(Math.abs(a.Dne - ref) < 0.1 && a.fiable, `P${c.P}/L${c.L} lámina ${c.lamina} PYL ${c.pyl ? 'sí' : 'no'}: Dn,e,A ${a.Dne.toFixed(1)} (ref ${ref})`);
}
ok(!atenuacion(seccion({ P: 250, L: 45 }), { ...b, pyl: false }).fiable, 'sin placa ni lámina: no estimable');
const a1 = atenuacion(seccion({ P: 250, L: 45 }), { ...b, pyl: true }), a2 = atenuacion(seccion({ P: 250, L: 45 }), { ...b, ancho: 2000, pyl: true });
ok(Math.abs((a1.Dne - a2.Dne) - 10 * Math.log10(a2.S / a1.S)) < 1e-9, 'Dn,e baja con la superficie: −10·log(S2/S1)');
if (fallos) process.exit(1);
