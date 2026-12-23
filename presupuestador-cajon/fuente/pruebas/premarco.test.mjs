// Cajón sobre premarco: alojamiento en la base de la pared interior y validación. node pruebas/premarco.test.mjs
import { seccion, validarPremarco, areaPieza } from '../src/geometria.js';
import { presupuesto } from '../src/precio.js';
const ok = (c, m) => { if (!c) { console.error('✘ ' + m); process.exitCode = 1; } else console.log('✔ ' + m); };
const s0 = seccion({ P: 250, L: 35 }), s = seccion({ P: 250, L: 35, premarco: 'cor1710' });
ok(s.premarco && Math.abs(s.premarco.D - 35.7) < 0.05, `premarco COR-1710 alojado (${s.premarco.xP.toFixed(1)} × ${s.premarco.yP.toFixed(1)} mm)`);
ok(!s.piezas.some(p => p.id === 'perfilTInt') && s.piezas.some(p => p.id === 'premarco'), 'sustituye al perfil T interior');
const A0 = areaPieza(s0.piezas.find(p => p.id === 'paredInt')), A1 = areaPieza(s.piezas.find(p => p.id === 'paredInt'));
ok(A1 < A0, `la pared interior pierde el rebaje (${A0.toFixed(0)} → ${A1.toFixed(0)} mm²)`);
ok(validarPremarco({ premarco: 'cor1710', L: 25 }).length === 1, 'pared interior 25 rechazada (no deja 6 mm de EPS)');
ok(validarPremarco({ premarco: 'cor1710', L: 35, lamina: 5 }).length === 1, 'pared 35 + lámina 5 rechazada');
ok(validarPremarco({ premarco: 'no-existe', L: 45 }).length === 1, 'premarco desconocido rechazado');
let lanza = false; try { seccion({ P: 250, L: 25, premarco: 'cor1710' }); } catch { lanza = true; }
ok(lanza, 'seccion() no construye una geometría no válida');
const cfg = { ancho: 1200, apoyoIzq: 50, apoyoDer: 50, testero: 15, material: 'eps_g', cantidad: 1 };
const tar = { materiales: [{ id: 'eps_g', nombre: 'EPS', precio_m3: 100 }], testero_m2: { 15: 10 }, coeficienteVenta: 1, iva: 0.21 };
const p0 = presupuesto(s0, cfg, tar), p1 = presupuesto(s, cfg, tar);
ok(p1.medidas.nPerfiles === 1 && p1.medidas.mlPerfiles < p0.medidas.mlPerfiles, `un solo perfil T (${p0.medidas.mlPerfiles.toFixed(2)} → ${p1.medidas.mlPerfiles.toFixed(2)} m)`);
