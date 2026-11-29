# Email de confirmación de pedido (Worker `aislantech-payment`)

El código del Worker de Cloudflare no está en este repositorio. Este módulo se copia junto a él.

## Pasos

1. Copia `email-confirmacion.js` en la carpeta del Worker.
2. Guarda la clave de Resend como secreto, nunca en el código:
   ```bash
   npx wrangler secret put RESEND_API_KEY
   ```
3. Verifica el dominio `aislantech.es` en Resend (registros SPF/DKIM) para poder enviar desde `pedidos@aislantech.es`.
4. En el handler de `POST /api/order`, cuando generes el número de pedido:
   ```js
   import { pedidoDesdeFormData, enviarConfirmacionPedido } from './email-confirmacion.js';
   const pedido = pedidoDesdeFormData(formData, numeroPedido);
   await env.PEDIDOS.put(numeroPedido, JSON.stringify(pedido)); // KV, D1 o lo que ya uses
   ```
5. En el handler de la notificación de Redsys (URL de notificación, `Ds_MerchantURL`), **después de verificar la firma** y solo si `Ds_Response` está entre `0000` y `0099`:
   ```js
   const pedido = JSON.parse(await env.PEDIDOS.get(params.Ds_Order));
   await enviarConfirmacionPedido(env, pedido, { autorizacion: params.Ds_AuthorisationCode });
   ```
   Envía el email desde la notificación servidor-a-servidor, no desde la página `success.html`: el cliente puede cerrar el navegador antes de volver.

## Importante

- **El importe que se cobra debe recalcularlo el Worker** a partir de los DXF, con el IVA del 21 % incluido. No se debe fiar del `total` que manda el navegador, porque se puede manipular.
- El email adjunta `https://www.aislantech.es/condiciones-contratacion.pdf`. Si cambias las condiciones, regenera el PDF y sube `CONDICIONES_VERSION` en `presupuesto-eps-grafitado.html`. Conserva los PDF de versiones anteriores: son lo que aceptaron los clientes de entonces.
- Si ya envías un email con Resend, sustitúyelo por este. No mandes dos emails.
