# Worker de pedidos y pago (`aislantech-payment`)

`worker.js` es el Worker completo, en un solo archivo. Sustituye al código actual del Worker en Cloudflare.

## Despliegue

1. **Orden:** despliega primero el Worker y después publica la web (rama `main`). La web lee los precios del Worker (`/api/precios`); si se publica antes, no podrá mostrar precios.
2. El Worker son **dos módulos**: `worker.js` (principal) y `cajon-precio.mjs` (cálculo del cajón túnel, generado con
   `node worker/cajon/empaquetar.mjs` a partir de `presupuestador-cajon/fuente/src`). Hay que subir los dos. Con la API de
   Cloudflare: `PUT …/workers/scripts/aislantech-payment/content` con `metadata={"main_module":"worker.js"}` y los dos archivos
   como `application/javascript+module` (conserva bindings y secretos). En el editor del panel: crea también el archivo
   `cajon-precio.mjs` con su contenido.
3. Comprueba que siguen configurados los mismos bindings y variables que ya tenías: `BUCKET` (R2), `ORDERS` (KV), `REDSYS_MERCHANT_CODE`, `REDSYS_SECRET_KEY`, `REDSYS_TERMINAL`, `REDSYS_URL`, `WORKER_URL`, `FRONTEND_URL`, `EMAIL_TO` y `RESEND_API_KEY`. Además, la opción de compatibilidad **`nodejs_compat`** debe seguir activada, como ahora.
4. Añade el secreto `ADMIN_PASSWORD` (contraseña del panel de precios, mínimo 12 caracteres). Sin él, el panel `/admin` está desactivado.
5. Recomendado: añade un secreto `DOWNLOAD_SECRET` (una cadena aleatoria larga) para firmar los enlaces de descarga de los DXF. Si no existe, se usa una derivación de `REDSYS_SECRET_KEY`.
6. En R2 → bucket → *Settings* → *Object lifecycle rules*: crea una regla con el prefijo **`pendientes/`** que borre los objetos a los **7 días**. Así se eliminan los DXF de pedidos abandonados sin pagar, como indica la política de privacidad. No apliques la regla a `pedidos/`.
7. Haz un pedido de prueba con el entorno de pruebas de Redsys (`sis-t`) y comprueba:
   - que el importe en Redsys es igual al total con IVA mostrado;
   - que llegan dos emails: la confirmación al cliente (con el PDF de condiciones adjunto) y el aviso interno (con los DXF adjuntos).

## Si no llegan los emails: diagnóstico

1. Abre en el navegador `https://aislantech-payment.a-cembrero.workers.dev/api/estado`.
   - Si responde `Not Found`, **sigue desplegado el Worker antiguo**.
   - Si responde con `"version": "2026-12-25a"`, está el nuevo. Comprueba que todo lo que debe estar configurado ponga `sí`.
2. Para un pedido concreto: `.../api/estado?pedido=NUMERO` (el número aparece en la página de pedido confirmado y en Redsys).
   - `encontrado: false` o `estado: pending`: la notificación de Redsys no llegó al Worker. Revisa en el panel de Redsys (TPV Virtual) que la notificación online esté activada (tipo HTTP).
   - `emails.cliente` o `emails.interno` con `ERROR: Resend 4xx…`: el mensaje dice el motivo. El más habitual es `domain is not verified` (verifica `aislantech.es` en Resend) o que la cuenta de Resend esté en modo de pruebas, que solo deja enviar a tu propio email.
3. Cloudflare → Workers → `aislantech-payment` → *Logs*: busca las líneas con `Pedido`, `Resend` o `Firma`.

## Panel de precios

- Dirección: **https://pagos.aislantech.es/admin**. Se entra con el secreto `ADMIN_PASSWORD` del Worker (mínimo 12 caracteres). Tras 10 contraseñas incorrectas, esa conexión queda bloqueada 15 minutos.
- Se guardan en KV (`ORDERS`, clave `config:precios`) y los usan **a la vez** la web y el Worker. Ya no hay que tocar código para cambiar precios.
- El historial guarda los últimos 50 cambios (botón «Ver historial de cambios»).
- Si no se ha guardado nada en el panel, se usan los precios iniciales (600 €/m³ pieza, 250 €/m³ retal, 4 €/m corte, 11 € manipulación por línea, divisor 0,7, 11 € preparación, portes 75 € / 19 €).
- Tras guardar, los cambios tardan hasta un minuto en verse en todas partes. Un cliente que tenga el presupuesto abierto en ese momento verá «El precio ha cambiado» y tendrá que recargar.

## Panel de precios del cajón túnel

- Dirección: **https://pagos.aislantech.es/admin/cajon**. Desde un panel se pasa al otro con el enlace de arriba.
- Contraseña: la misma que el panel de EPS (`ADMIN_PASSWORD`). Si se prefiere una distinta, crea el secreto **`ADMIN_PASSWORD_CAJON`** (mínimo 12 caracteres). Mientras exista, el panel del cajón solo acepta esa y el de EPS sigue con `ADMIN_PASSWORD`. El bloqueo tras 10 fallos es común a los dos paneles.
- Se guarda en KV (`ORDERS`, clave `config:precios-cajon`, historial en `config:precios-cajon:historial`). La web lo lee de **`/api/precios-cajon`** al cargar la página.
- Campos: €/m³ del EPS grafitado y del blanco; €/m del inserto OSB, el perfil T, el ángulo de refuerzo y el corte y montaje; €/m² de los testeros de 15 y 9 mm y de la lámina acústica de 3, 4 y 5 mm; fijo por cajón; coeficiente de venta y recargo por medidas personalizadas. Los λ, los límites de fabricación y el IVA siguen en `presupuestador-cajon/config/tarifas.js`.
- La placa de yeso **no se cobra nunca** (solo entra en el cálculo térmico); su campo se quitó del panel.
- Si se añade un campo nuevo, una tarifa guardada antes sigue valiendo: los campos que le falten toman el valor por defecto hasta que se guarde de nuevo en el panel.
- Mientras no se guarde nada en el panel, la web usa los precios de `config/tarifas.js` y muestra el aviso «Tarifa de ejemplo». En cuanto se guarda, el aviso desaparece y el pie del presupuesto dice «Tarifa vigente (actualizada el …)».
- Si el Worker no responde (caído o sin desplegar), la web usa `config/tarifas.js`. No hace falta desplegar en un orden concreto.
- El ejemplo del panel (cajón 250 × 250 de 1,16 m) usa las mediciones de `presupuestador-cajon/fuente/src/precio.js` y da el mismo PVP que la web. Si cambia la fórmula o la geometría, hay que actualizar las mediciones del ejemplo en `CONJUNTOS.cajon.ejemplo`.
- **Entrega** (sin portes en ningún caso): `barcelona`, envío gratuito a la provincia de Barcelona (CP 08xxx) en pedidos de
  cajones desde el **mínimo del panel** (campo «Envío gratuito a la provincia de Barcelona: pedido mínimo», 2.000 € sin IVA por
  defecto); `taller`, recogida en taller; `consultar`, otras provincias o pedidos por debajo del mínimo: **no se paga online**,
  la web abre un email a info@aislantech.es con el resumen del pedido y el Worker rechaza (400) un pedido con esa entrega.
  El Worker comprueba el código postal y el mínimo con el subtotal que él mismo recalcula. La antigua entrega `envio`
  (España peninsular con portes por pedido) ya no se admite.
- **Pedidos con pago** (`POST /api/order-cajon`): la página envía la configuración de cada línea, su importe y el total; el
  Worker recalcula cada línea con el mismo código de la web (`cajon-precio.mjs`: `geometria.js`, `precio.js`, `dxf.js` y
  `config/tarifas.js` empaquetados) y rechaza el pedido (409) si no coincide. Genera el DXF de la sección de cada línea para
  producción. Los premarcos subidos por el cliente viajan con el pedido (máx. 200 KB). Tras cambiar el cálculo, la geometría o
  `config/tarifas.js` del cajón hay que volver a empaquetar (`node worker/cajon/empaquetar.mjs`) y desplegar el Worker.
- Pruebas: `node worker/test-cajon.mjs` (pedido, entregas, gran formato, rechazos, DXF, notificación y emails) y `node worker/test-precios.mjs` (los dos paneles, contraseñas, rangos, historial, bloqueo y conjuntos independientes).

## Distanciadores (configurador-distanciadores)

- Web: `aislantech.es/configurador-distanciadores/`. Pago por Redsys con este mismo Worker, misma notificación (`/api/notify`), mismas páginas `success`/`error` y mismos emails (con textos de distanciadores).
- **Pedido:** `POST /api/order-distanciadores`. El Worker recalcula cantidad (uds del pack × packs) e importes **solo** con los parámetros y la tarifa guardada; si la web envía otra cosa responde 409. Se cobra el importe recalculado. El pedido se guarda en KV con `tipo: 'distanciadores'`, los parámetros, el pack y la colocación de cada línea.
- **Planos y piezas:** por línea, un DXF de mecanizado (máximo 1 MB) y un STL binario de las dos piezas con la rosca (campo `stl`, máximo 20 MB; ~3 MB el normal), los dos generados en el navegador. El Worker comprueba que el STL sea binario (84 + 50 × triángulos bytes). El STL es opcional para no rechazar páginas antiguas en caché, pero si viene tiene que venir el de todas las líneas. Van a `pendientes/` y, al pagar, a `pedidos/`; el email interno los adjunta hasta 30 MB en total (lo que pase va solo con enlace firmado). El cliente no recibe los STL. La regla de ciclo de vida de `pendientes/` también los limpia.
- **Tarifa:** panel **https://pagos.aislantech.es/admin/distanciadores** (secreto `ADMIN_PASSWORD_DISTANCIADORES`, o `ADMIN_PASSWORD` si no existe), clave KV `config:precios-distanciadores`, lectura pública en `/api/precios-distanciadores`. Campos: €/g, densidad (g/cm³) y manipulación y envío por configuración (línea; la clave sigue llamándose `gestionPedido`). Valores iniciales: 0,12 €/g, 1,30 g/cm³ (PETG con fibra de carbono impreso macizo) y 8,50 €, todo sin IVA.
- Precio: gramos = cm³ × densidad; unitario = gramos × €/g + (manipulación y envío) / piezas de la línea, redondeado a céntimos (así el precio de una línea no depende de las demás); línea = unitario × uds del pack × packs; IVA 21 %. La manipulación y el envío no se enseñan al cliente: van dentro del precio unitario, y los emails al cliente dicen «Envío: incluido». El email interno sí indica el importe (8,50 € × líneas). Por el redondeo a céntimos se recupera ese importe ± medio céntimo por pieza. La fórmula está repetida en `configurador-distanciadores/js/precio.js` y en `worker.js` entre las marcas `INICIO/FIN BLOQUE DISTANCIADORES`.
- Packs: ventana (8 uds), balconera (12), 25, 50, 100 y 200; de 1 a 999 packs por línea.
- Entrega: solo `envio` (España peninsular), incluido en el precio.
- **Condiciones:** variante propia, `condiciones-distanciadores.html` y `.pdf` (versión `D-2026-12a`, en `configurador-distanciadores/js/config.js`). El email al cliente de un pedido de distanciadores enlaza y adjunta esa variante; el resto de pedidos, las condiciones de EPS.
- Prueba: `node worker/test-distanciadores.mjs` (bloque idéntico, rangos, pedido, manipulaciones, notificación firmada, paso a `pedidos/` y emails).

## Fundas de EPS para premarco (tienda `fundas-premarco/`)

La herramienta interna `presupuestador-premarco/` publica referencias con el botón **Poner a la venta**
(contraseña `ADMIN_PASSWORD`, la del panel de precios del EPS).

- `POST /api/admin/fundas` (multipart: `password`, `funda` JSON, `imagen` PNG/JPEG ×1–6, `dxf`): publica o actualiza una
  referencia. Catálogo en KV (`fundas:catalogo`); imágenes y DXF de la sección en R2 (`catalogo-fundas/<ref>/…`).
- `POST /api/admin/fundas/retirar` (`{ password, ref }`): la quita de la tienda y borra sus archivos.
- `GET /api/fundas`: catálogo público, con los precios calculados con el panel vigente (sin costes ni medidas internas).
- `GET /fundas/img/<ref>/<archivo>`: imágenes del catálogo.
- `POST /api/order-fundas`: pedido; el servidor recalcula cada línea y los totales (409 si no coinciden) y copia el DXF
  de la sección de cada referencia al pedido, que llega adjunto en el email interno.

Ficha técnica en PDF: la genera la tienda en el navegador (`fundas-premarco/js/ficha.js`, jsPDF en `js/vendor` y
tipografía DejaVu recortada en `fuentes/`) con los datos, las imágenes y el campo `termico` (Ψ, fRsi, θsi,min y L2D con y sin
funda, condiciones y muro de referencia) que guarda la herramienta al poner la funda a la venta. Las fundas publicadas antes de
que existiera `termico` sacan solo los datos térmicos de la tabla: hay que volver a ponerlas a la venta.

Panel propio `/admin/fundas` (secreto `ADMIN_PASSWORD_FUNDAS`, si no existe usa `ADMIN_PASSWORD`): coste fijo por
barra y coste del tornillo.

Precio (bloque `INICIO/FIN BLOQUE FUNDAS`, idéntico en `fundas-premarco/js/precio.js`): barra = (pieza × precioFigura +
retal × precioRetal + contorno × corteMetro + coste fijo por barra) ÷ divisor; escuadra (con 4 tornillos), fijación (con 2) y manipulación de
la referencia ÷ divisor; preparación de pedido y portes como el EPS a medida. Escuadra y fijación: gramos de la pieza
(volumen guardado al publicar × densidad) × €/g del panel de distanciadores, como precio de venta, más sus tornillos
(coste del panel de fundas ÷ divisor). Prueba: `node worker/test-fundas.mjs`.

## Modos de entrega

- **Envío – piezas enteras de 2 m** (portes «piezas de 2 m» del panel).
- **Envío – cortado en trozos de 1 m** (portes «cortado a 1 m»): cada pieza de 2 m se sirve en 2 trozos de 1 m. El email interno lleva «CORTAR A 1 m» en el asunto.
- **Recogida en taller**: sin portes y sin pedir dirección. El email interno lleva «RECOGIDA EN TALLER» en el asunto.
- La web envía el campo `entrega` (`envio2m`, `envio1m`, `taller`) y el Worker comprueba que los portes cuadran.

## Importación de DXF

- Solo se acepta **un único contorno cerrado sin nada dentro**: se rechazan agujeros, figuras interiores o separadas, líneas sueltas o interiores, contornos abiertos, contornos que se cruzan y bloques (INSERT). Textos, cotas, rayados y puntos se ignoran.
- Se admiten LINE, ARC, CIRCLE, LWPOLYLINE, POLYLINE, ELLIPSE y SPLINE, también dibujadas en espejo (extrusión -Z).
- El código de importación está **repetido** en `presupuesto-eps-grafitado.html` y en `worker.js`, entre las marcas `INICIO/FIN BLOQUE IMPORTACIÓN DXF`. Si se cambia, hay que copiarlo en los dos sitios y ejecutar `node worker/test-dxf.mjs` (comprueba que son idénticos y prueba 26 casos).

## Notas

- **Fórmula de precios.** Los *valores* se cambian en el panel, pero la *fórmula* (cómo se combinan) está en el código de la web y del Worker. Si se cambia la fórmula, hay que cambiarla en los dos sitios.
- **Margen de precio.** Se admite un margen del 0,5 % (mínimo 0,10 €) entre el precio de la web y el recalculado, porque navegador y servidor pueden diferir en el último decimal de los cálculos con arcos. Siempre se cobra el importe mostrado al cliente.
- **Enlaces antiguos.** Los enlaces de descarga de los emails internos enviados antes de este cambio dejan de funcionar, porque no llevan token. Esos archivos siguen en R2 y se pueden descargar desde el panel de Cloudflare.
- **Conservación.** Los DXF de pedidos pagados se guardan en `pedidos/`. Según la política de privacidad, se conservan 3 años desde la entrega; después hay que borrarlos.
- **Condiciones.** Si cambias las condiciones, regenera `condiciones-contratacion.pdf` y sube `CONDICIONES_VERSION` en el presupuestador. Conserva los PDF de versiones anteriores.

## API pública de consulta (`/api/v1`, para integradores y asistentes de IA)

- **Solo lectura** (GET/HEAD; POST → 405), **CORS abierto** (`*`) y `Cache-Control: public, max-age=300`. No hay pedidos ni pagos: eso solo desde la web. Las rutas de la web conservan su CORS restringido.
- `GET /api/v1`: índice · `GET /api/v1/openapi.json`: OpenAPI 3.1.
- `GET /api/v1/cajon/opciones`: parámetros admitidos, límites y valores por defecto.
- `GET /api/v1/cajon/cotizar?ancho=…&P=…&L=…`: precio (unidad, base, IVA, total), plazo y entrega, acústica (Dn,e,A), huella de CO₂ por material, enlace a la web configurada (`#…`) y al DXF. `ancho` es obligatorio; el resto, por defecto como la web. Sin térmica (2D, se calcula en la web).
- `GET /api/v1/cajon/dxf?…`: DXF de la sección (mismos parámetros).
- `GET /api/v1/cajon/presupuesto?lineas=ancho:1400,P:270,L:35,cantidad:4;ancho:1800,…&zona=C&entorno=IV&altura=10`: presupuesto de varias líneas (máximo 50) con el precio de cada una, totales y entrega, y `enlaces.presupuesto_web`, que abre la web con `#lineas=…` y carga todas las líneas (si ya había líneas, pide confirmación). El formato lo leen y escriben la web y el Worker con el mismo código: `presupuestador-cajon/fuente/src/enlace.js`. `cotizar` devuelve también `enlaces.anadir_al_presupuesto` (una línea).
- `GET /catalogo/cajon`: series de catálogo con precio por ancho de hueco (una unidad, opciones por defecto), en HTML con schema.org Product / AggregateOffer.
- `GET /api/v1/distanciadores/opciones` y `GET /api/v1/distanciadores/cotizar?tubeD=…&pack=…&packs=…`: medidas, peso y precio con el BLOQUE DISTANCIADORES (el mismo que el configurador y los pedidos). Las etiquetas y valores por defecto (`PARAMS_DIST_API`) copian `configurador-distanciadores/js/spacer.js`; `test-api.mjs` avisa si dejan de coincidir.
- `POST /mcp`: servidor MCP (Streamable HTTP, JSON-RPC 2.0, sin estado ni autenticación) con seis herramientas de solo lectura: opciones_cajon, cotizar_cajon, presupuesto_cajon, catalogo_fundas, opciones_distanciadores y cotizar_distanciador. Ninguna hace pedidos. GET → 405; en workers.dev, 308 a pagos.aislantech.es.
- `GET /sitemap.xml` del Worker: catálogos y API (el robots.txt del Worker lo enlaza).
- `GET /api/v1/fundas` y `GET /catalogo/fundas` (HTML con schema.org Product): catálogo de fundas con precios sin IVA.
- Usa el **mismo código** que la web: `cajon-precio.mjs` (geometría, precio, DXF y `src/ficha.js` para acústica y CO₂) con la tarifa del panel. Tras cambiar el cálculo, vuelve a empaquetar (`node worker/cajon/empaquetar.mjs`) y prueba con `node worker/test-api.mjs`.
- **Límite de peticiones** (Cloudflare, zona aislantech.es → Security → WAF → Rate limiting rules): «API de consulta /api/v1 y catálogo», 15 peticiones / 10 s por IP en `pagos.aislantech.es` (`/api/v1`, `/catalogo/`, `/mcp`), bloqueo 10 s (429). El plan gratuito admite una sola regla, con ventana y bloqueo de 10 s.
- En `*.workers.dev`, `/api/v1` y `/catalogo/` **redirigen (301) a `pagos.aislantech.es`**: las reglas de la zona no se aplican a workers.dev. El resto de rutas (precios y pedidos de la web) siguen respondiendo en workers.dev.
- `GET /robots.txt` del Worker: IA para consulta sí, entrenamiento no (igual que aislantech.es/robots.txt).
- Descripción para asistentes en `https://aislantech.es/llms.txt`.
