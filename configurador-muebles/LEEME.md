# Configurador de muebles (armarios)

https://aislantech.es/configurador-muebles/ · Página estática, sin compilación y sin servidor.

- `config/tarifas.js`: catálogo, precios de referencia sin IVA y parámetros de taller (sierra, refilo, canto). Es público.
- `js/modelo.js`: geometría, uniones, taladros y avisos. Sin DOM.
- `js/despiece.js`: medidas de corte, optimización de planchas y coste.
- `js/dxf.js`, `js/ficha.js`, `js/visor.js`, `js/app.js`: DXF, planos SVG, 3D e interfaz.

Pensado para talleres y almacenes. En «Ajustes del taller» cada uno pone su tarifa, sierra, medidas de herraje y catálogo (CSV);
`js/ajustes.js` los valida y se guardan en el navegador (localStorage), nunca en el enlace del diseño.

Fotos de acabado: guárdalas en `images/acabados/` y añade `textura: 'images/acabados/nombre.jpg'` al acabado en `tarifas.js`
(veta en vertical). Sin foto se dibuja una veta con el color del acabado.

Cotas del 3D: `res.cotas` y `editarCota()` en `js/modelo.js`. Todas se editan; las que quedan vacías vuelven a automático.

Correderas, LED y remates (`corredera`, `led`, `remates` del diseño): todo en `armar()` de `js/modelo.js`. Los remates van dentro de las medidas totales: el cuerpo se calcula con lo que queda y `construir()` lo desplaza.
Las medidas `CORR_*` son orientativas, no de una ficha de fabricante: se cambian en «Ajustes del taller». `led.lado` (ambos, izq, der) elige el lado de cada hueco. La ranura LED (17,1 × 7) sí coincide con perfiles comerciales. Una ranura puede ser parcial (`desde`/`hasta`); usa `rectRanura()`.

Render: la luz se traza a la mitad de resolución que la imagen y `js/limpieza.js` la reconstruye con vetas y contornos a resolución completa. Los puntos por calidad están en `PUNTOS` (`js/ambiente.js`). `js/muestreo.js` cambia, al crear el trazador,
cómo elige las luces: menos grano con la misma iluminación. Al actualizar `vendor/pathtracer.module.js`, pasar las pruebas: avisan si el ajuste ya no encaja.

Remates de un conjunto (`js/remates.js`): los piden los armarios pegados y con los frentes a ras, en la estancia. `conjuntoDe()` de `js/estancia.js` mide el hueco hasta pared, columna, techo o viga y crea un diseño `tipo: 'remates'`,
que `sanear()` y `construir()` tratan como uno más: línea de presupuesto, corte, DXF y etiquetas. Sobremedida para obra (`SOBRA`, 10 mm, en «Ajustes del taller»): alarga solo `U`/`V`, lo que se corta, en los cantos de pared y techo; `pos`/`dim` son el remate ya ajustado.
La línea enlazada (`rem.lin`) se actualiza al cambiar la estancia.

Presupuesto (`presupuesto.html`): `js/presupuesto.js` guarda las líneas, corta todas juntas y reparte el coste; `js/pagina-presupuesto.js` es la página y `js/vistas.js` lo común con el configurador.
Se guarda en el navegador (localStorage). `?linea=ID` abre el configurador editando esa línea.

Almacén compartido: `servidor/` es un Worker de Cloudflare aparte (`aislantech-retales`, base D1 del mismo nombre) en `aislantech.es/api/retales`. Solo guarda retales y la huella de la clave. Desplegar: `npx wrangler deploy` dentro de `servidor/`. `js/compartido.js` aplica cada cambio sobre la última versión y lo repite si otro equipo se adelantó. Prueba: `wrangler dev` y `node pruebas/compartido.cjs http://127.0.0.1:8787`.

Almacén de retales (`almacen.html`, `js/almacen.js`): `optimizar(…, { retales })` los usa solo si abaratan el pedido. Al marcar un presupuesto como cortado se guarda la foto del almacén para que el plano no cambie. Solo se usan en el presupuesto, no en el armario suelto.

Etiquetas (`etiquetas.html`, o `?suelto#c=…` para un solo armario): formatos y dibujo en `js/etiquetas.js`. Cada plancha lleva un número corrido (`num`), igual en plano, DXF y etiqueta.

Vista en ambiente (`ambiente.html`): `js/escena.js` monta la sala y el mueble, `js/limpieza.js` quita el grano y `js/ambiente.js` es la página.
Trazado de rayos con three-gpu-pathtracer 0.0.28 + three-mesh-bvh 0.9.17 (MIT), empaquetados con esbuild en `vendor/pathtracer.module.js`.
Es la última rama con WebGL (las siguientes exigen WebGPU): no actualizar three sin volver a pasar `pruebas/ambiente.cjs`. Admite un solo material por malla.
Las texturas son propias: `python3 images/ambiente/generar.py`.

Antes de publicar cualquier cambio (también en la tarifa): `node version.mjs`. Sin eso Cloudflare sirve hasta 4 horas archivos viejos mezclados.

Pruebas: `node --test pruebas/modelo.test.mjs` y `node pruebas/e2e.cjs [carpeta de capturas]`, `node pruebas/ambiente.cjs [carpeta]` y `node pruebas/presupuesto.cjs [carpeta]` (necesitan Playwright).

Convenciones: el LARGO sigue la veta. L1/L2 son los cantos a lo largo (L1 delantero o derecho), A1/A2 a lo ancho.
Código alternativo (`codCantos: 'corto'` en los ajustes): Ts, 1L, 2L, 1c, 2c, 4c y sumas como 1L+1c. Ahí largo y corto van por medida, no por veta.
La cara A mira a la derecha, hacia arriba o al frente. El DXF va en medidas acabadas, con el canto ya pegado.
La página lleva `noindex` y no está enlazada desde la portada: quítalo cuando la tarifa esté revisada.

## Piezas borradas
`piezas[id].quita = true` quita la pieza (un cajón entero, con el id del cajón) sin mover las demás: `construir` no la añade a `res.piezas`, salta sus taladros, ranuras y herrajes, la apunta en `res.borradas` y avisa de lo que se apoyaba en ella. Los ids van por posición, así que al añadir, quitar o mover columnas y secciones hay que pasar por `orden` y `reasignar`.
