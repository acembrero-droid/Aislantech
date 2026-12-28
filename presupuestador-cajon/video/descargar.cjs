const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const WDEV = fs.readFileSync(process.argv[2], 'utf8').trim(), OUT = process.argv[3];
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 1400 }, acceptDownloads: true });
  await ctx.route(/cloudflareinsights/, r => r.abort());
  await ctx.route(/pagos\.aislantech\.es/, async r => { const u = r.request().url().replace(/https:\/\/pagos\.aislantech\.es/, WDEV);
    const res = await r.fetch({ url: u, headers: { ...r.request().headers(), origin: 'https://aislantech.es' } }); await r.fulfill({ response: res }); });
  const p = await ctx.newPage(); await p.goto('https://aislantech.es/presupuestador-cajon/', { waitUntil: 'networkidle' });
  await p.fill('#ancho', '1400'); await p.fill('#alto', '1500');
  await p.click('#optP .opt:has(input[value="270"])'); await p.click('#optL .opt:has(input[value="35"])');
  console.log('pyl', await p.isChecked('#pyl')); await p.selectOption('#lamina', '5'); await p.selectOption('#pylTipo', 'acustica'); await p.waitForTimeout(300);
  console.log('acustica', (await p.textContent('#acustica .kpi')).replace(/\s+/g, ' '));
  await p.fill('#cantidad', '18'); await p.fill('#referencia', 'Vivienda 2A'); await p.waitForTimeout(500);
  await p.click('#btnTermico'); await p.waitForFunction(() => !document.getElementById('btnTermico').disabled && document.querySelector('#termKpis .kpi'), null, { timeout: 180000 });
  for (const id of ['#btnDxf', '#btnIfc']) { const [d] = await Promise.all([p.waitForEvent('download'), p.click(id)]); const f = path.join(OUT, d.suggestedFilename()); await d.saveAs(f); console.log(f); }
  console.log('termico', (await p.textContent('#termKpis')).replace(/\s+/g, ' ')); console.log('precio', (await p.textContent('#precioLinea')).replace(/\s+/g, ' '));
  await b.close(); })();
