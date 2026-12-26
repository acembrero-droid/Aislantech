// Empaqueta el cálculo del cajón para el Worker (worker/cajon-precio.mjs). Ejecutar tras cambiar
// presupuestador-cajon/fuente/src/{geometria,precio,dxf}.js o config/tarifas.js.
import { build } from '../../presupuestador-cajon/fuente/node_modules/esbuild/lib/main.js';
import { fileURLToPath } from 'node:url';
const aqui = (p) => fileURLToPath(new URL(p, import.meta.url));
await build({ entryPoints: [aqui('./entrada.mjs')], bundle: true, format: 'esm', platform: 'neutral', target: 'es2022', outfile: aqui('../cajon-precio.mjs'),
  mainFields: ['module', 'main'], banner: { js: '// GENERADO por worker/cajon/empaquetar.mjs: no editar a mano.' }, legalComments: 'none' });
console.log('worker/cajon-precio.mjs generado');
