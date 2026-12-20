// Añade ?v=<hash del contenido> a css/estilo.css, config/tarifas.js, js/app.js y ../datos/persianas-viento.js en index.html.
// Cloudflare deja que el navegador guarde JS y CSS 4 h y el HTML solo 10 min. Sin la versión,
// un navegador puede juntar un index.html nuevo con un app.js o un tarifas.js antiguos, y la página falla.
// Uso: node herramientas/version.mjs <carpeta de la web>   (se ejecuta solo con npm run build)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const dir = process.argv[2] || 'web';
const html = join(dir, 'index.html');
let s = readFileSync(html, 'utf8');
for (const f of ['css/estilo.css', 'config/tarifas.js', 'js/app.js', '../datos/persianas-viento.js']) {
  const v = createHash('sha256').update(readFileSync(join(dir, f))).digest('hex').slice(0, 10);
  const re = new RegExp(`(["'])${f.replace(/[./]/g, '\\$&')}(\\?v=[^"']*)?\\1`, 'g');
  const n = (s.match(re) || []).length;
  if (n !== 1) throw new Error(`${f}: se esperaba 1 referencia en index.html y hay ${n}`);
  s = s.replace(re, `$1${f}?v=${v}$1`);
  console.log(`${f}?v=${v}`);
}
writeFileSync(html, s);
// La página de viento (carpeta padre de la web en el repositorio) carga el mismo archivo de datos.
const viento = join(dir, '../Análisis viento persianas.html');
if (existsSync(viento)) {
  const v = createHash('sha256').update(readFileSync(join(dir, '../datos/persianas-viento.js'))).digest('hex').slice(0, 10);
  let h = readFileSync(viento, 'utf8');
  const re = /(["'])datos\/persianas-viento\.js(\?v=[^"']*)?\1/g;
  const n = (h.match(re) || []).length;
  if (n !== 1) throw new Error(`Análisis viento persianas.html: se esperaba 1 referencia a datos/persianas-viento.js y hay ${n}`);
  writeFileSync(viento, h.replace(re, `$1datos/persianas-viento.js?v=${v}$1`));
  console.log(`Análisis viento persianas.html → datos/persianas-viento.js?v=${v}`);
}
