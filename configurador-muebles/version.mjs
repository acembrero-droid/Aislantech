// Ejecutar antes de publicar: node version.mjs
// Cloudflare y los navegadores guardan JS y CSS durante horas; con ?v=<huella> nunca se mezclan versiones.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const dir = new URL('./', import.meta.url), leer = f => readFileSync(new URL(f, dir), 'utf8');
const MOD = [...readdirSync(new URL('js/', dir)).filter(f => f.endsWith('.js')).sort().map(f => 'js/' + f), 'config/tarifas.js'], ENTRADAS = ['js/app.js', 'js/ambiente.js', 'js/pagina-presupuesto.js', 'js/pagina-etiquetas.js', 'js/pagina-almacen.js'];
export const PAGINAS = ['index.html', 'ambiente.html', 'presupuesto.html', 'etiquetas.html', 'almacen.html'];
export function conVersion(pagina) {
  const v = createHash('sha256').update([...MOD, 'css/app.css'].map(leer).join('\0')).digest('hex').slice(0, 10);
  const imports = { three: './vendor/three/three.module.js', 'three/addons/': './vendor/three/addons/', pathtracer: './vendor/pathtracer.module.js', ...Object.fromEntries(MOD.filter(f => !ENTRADAS.includes(f)).map(f => [`./${f}`, `./${f}?v=${v}`])) };
  return leer(pagina).replace(/<script type="importmap">.*?<\/script>/s, `<script type="importmap">${JSON.stringify({ imports })}</script>`).replace(/css\/app\.css(\?v=\w+)?/, `css/app.css?v=${v}`).replace(/js\/(app|ambiente|pagina-presupuesto|pagina-etiquetas|pagina-almacen)\.js(\?v=\w+)?"><\/script>/, `js/$1.js?v=${v}"></script>`);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) for (const p of PAGINAS) { writeFileSync(new URL(p, dir), conVersion(p)); console.log(p, 'actualizado'); }
