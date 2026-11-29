# Worker de pedidos y pago (`aislantech-payment`)

`worker.js` es el Worker completo, en un solo archivo. Sustituye al código actual del Worker en Cloudflare.

## Despliegue

1. **Publica primero la web** (rama `main`). El Worker nuevo usa campos que solo envía la versión actual del presupuestador (`tolerancia`, `baseImponible`, `iva`).
2. En Cloudflare → Workers → `aislantech-payment` → *Edit code*: sustituye todo el código por el contenido de `worker.js` y pulsa *Deploy*.
3. Comprueba que siguen configurados los mismos bindings y variables que ya tenías: `BUCKET` (R2), `ORDERS` (KV), `REDSYS_MERCHANT_CODE`, `REDSYS_SECRET_KEY`, `REDSYS_TERMINAL`, `REDSYS_URL`, `WORKER_URL`, `FRONTEND_URL`, `EMAIL_TO` y `RESEND_API_KEY`. Además, la opción de compatibilidad **`nodejs_compat`** debe seguir activada, como ahora.
4. Recomendado: añade un secreto `DOWNLOAD_SECRET` (una cadena aleatoria larga) para firmar los enlaces de descarga de los DXF. Si no existe, se usa una derivación de `REDSYS_SECRET_KEY`.
5. En R2 → bucket → *Settings* → *Object lifecycle rules*: crea una regla con el prefijo **`pendientes/`** que borre los objetos a los **7 días**. Así se eliminan los DXF de pedidos abandonados sin pagar, como indica la política de privacidad. No apliques la regla a `pedidos/`.
6. Haz un pedido de prueba con el entorno de pruebas de Redsys (`sis-t`) y comprueba:
   - que el importe en Redsys es igual al total con IVA mostrado;
   - que llegan dos emails: la confirmación al cliente (con el PDF de condiciones adjunto) y el aviso interno (con los enlaces a los DXF).

## Notas

- **Precios.** El bloque «CÁLCULO DE PRECIOS» es una copia del código de `presupuesto-eps-grafitado.html`. Si cambias precios o el algoritmo en la web, cámbialo también aquí. Si no, el Worker rechazará los pedidos con el mensaje «El precio ha cambiado».
- **Margen de precio.** Se admite un margen del 0,5 % (mínimo 0,10 €) entre el precio de la web y el recalculado, porque navegador y servidor pueden diferir en el último decimal de los cálculos con arcos. Siempre se cobra el importe mostrado al cliente.
- **Enlaces antiguos.** Los enlaces de descarga de los emails internos enviados antes de este cambio dejan de funcionar, porque no llevan token. Esos archivos siguen en R2 y se pueden descargar desde el panel de Cloudflare.
- **Conservación.** Los DXF de pedidos pagados se guardan en `pedidos/`. Según la política de privacidad, se conservan 3 años desde la entrega; después hay que borrarlos.
- **Condiciones.** Si cambias las condiciones, regenera `condiciones-contratacion.pdf` y sube `CONDICIONES_VERSION` en el presupuestador. Conserva los PDF de versiones anteriores.
