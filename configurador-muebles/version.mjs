// Ejecutar antes de publicar: node version.mjs
// Cloudflare y los navegadores guardan JS y CSS durante horas; con ?v=<huella> nunca se mezclan versiones.
import { readFileSync, writeFileSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const dir = new URL('./', import.meta.url), leer = f => readFileSync(new URL(f, dir), 'utf8');
const MOD = ['js/app.js', 'js/ajustes.js', 'js/modelo.js', 'js/despiece.js', 'js/dxf.js', 'js/ficha.js', 'js/visor.js', 'config/tarifas.js'];
export function conVersion() {
  const v = createHash('sha256').update([...MOD, 'css/app.css'].map(leer).join('\0')).digest('hex').slice(0, 10);
  const imports = { three: './vendor/three/three.module.js', 'three/addons/': './vendor/three/addons/', ...Object.fromEntries(MOD.slice(1).map(f => [`./${f}`, `./${f}?v=${v}`])) };
  return leer('index.html').replace(/<script type="importmap">.*?<\/script>/s, `<script type="importmap">${JSON.stringify({ imports })}</script>`).replace(/css\/app\.css(\?v=\w+)?/, `css/app.css?v=${v}`).replace(/js\/app\.js(\?v=\w+)?"><\/script>/, `js/app.js?v=${v}"></script>`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { writeFileSync(new URL('index.html', dir), conVersion()); console.log('index.html actualizado'); }
