# Configurador de distanciadores

Web app para que el cliente:

1. Suba el **DXF de la sección** de su perfil. La app descarta lo superfluo (vidrio, juntas, cotas, auxiliares…) y propone el **marco**.
2. Configure el **distanciador paramétrico** (Ø y grosor de base, Ø y altura de cuerpo, cabeza regulable y carrera, tornillo, holguras, taladro de acceso).
3. Lo **coloque y gire** en la sección. Lo ve en 2D y en 3D con el **corte booleano** real sobre un tramo de perfil.
4. Descargue el **plano de mecanizado** (DXF R12 + SVG): sección con taladros, alzado de las dos caras de la barra con las posiciones, y tabla de taladros.
5. Añada piezas al **carrito** y pague con tarjeta por **Redsys**, con el mismo Worker que el presupuestador de EPS (`aislantech-payment`).

## Dónde vive

En la web: `https://www.aislantech.es/configurador-distanciadores/` (carpeta `configurador-distanciadores/` del repositorio Aislantech, servida por GitHub Pages). Para probarlo en local basta un servidor estático:

```bash
python3 -m http.server 8000
```

En local (o dentro de Claude) el Worker no responde por CORS: se ven precios orientativos y el botón de pago queda desactivado. El ejemplo COR-60 no se publica (es un dibujo de catálogo de Cortizo): si falta `examples/cor60-ejemplo.txt`, el botón «Cargar perfil de ejemplo» no aparece.

## Pago (Redsys)

1. La web lee la tarifa de `GET /api/precios-distanciadores`. Se edita en `/admin/distanciadores` del Worker (contraseña `ADMIN_PASSWORD_DISTANCIADORES`, o `ADMIN_PASSWORD` si no existe).
2. Al pagar envía a `POST /api/order-distanciadores`: líneas (parámetros, reparto en barra, colocación), datos del cliente, entrega (`envio` o `taller`), totales y **un plano DXF por línea** (el que se fabricará).
3. El Worker **recalcula** cantidades e importes solo con los parámetros y la tarifa guardada, rechaza con 409 cualquier diferencia de más de medio céntimo, guarda el pedido en KV y los planos en R2 (`pendientes/`) y devuelve el formulario firmado de Redsys, que la web envía.
4. Redsys avisa a `/api/notify`: el pedido pasa a pagado, los planos van a `pedidos/` y salen los dos emails (cliente con condiciones en PDF; taller con los planos adjuntos y todos los parámetros).

La fórmula está en `js/precio.js` entre las marcas `BLOQUE DISTANCIADORES` y copiada tal cual en `worker/worker.js`. `node worker/test-distanciadores.mjs` comprueba que las dos copias son idénticas y prueba el pedido completo.

## Archivos

| Archivo | Qué hace |
|---|---|
| `js/dxf.js` | Lector DXF: LINE, ARC, CIRCLE, ELLIPSE, LWPOLYLINE, POLYLINE con arcos, SPLINE y bloques (INSERT). Ignora textos, cotas y rayados. |
| `js/geom.js` | Limpieza: filtra capas, une extremos, parte líneas en uniones en T, quita tramos abiertos, reconstruye las zonas cerradas, decide qué es material y agrupa piezas. |
| `js/spacer.js` | Parámetros del distanciador, cálculo de mecanizado (paredes cortadas por cada tramo y avisos de roce o choque) y apoyo en cara. |
| `js/export.js` | Plano DXF y SVG. |
| `js/view3d.js` | Vista 3D con three.js y booleanos con three-bvh-csg (incluidos en `vendor/`). |
| `js/precio.js` | Fórmula del precio (idéntica en el Worker) y totales con IVA. |
| `js/config.js` | URL del Worker, versión de las condiciones y tarifa orientativa (solo para mostrar si no se puede leer la real). |

## Criterios del mecanizado

- El eje del distanciador está en el plano de la sección. `s = 0` es la cara de apoyo de la base. `s > 0` va hacia la obra.
- Tramos que cortan el perfil: taladro de acceso (`s < 0`), base, cuerpo y cabeza en toda su carrera. Cada uno lleva la holgura indicada.
- Para cada tramo se recorren 13 líneas paralelas al eje dentro de su diámetro. Así se detectan también los nervios que el eje no toca, que salen como «roce» y generan aviso.
- Las cotas del plano se dan respecto a la caja del perfil activo (lado A y lado B de la cara de entrada) y en distancia sobre el eje.

## Limitaciones conocidas

- **DXF con piezas abiertas.** Si una pieza no está dibujada como contorno cerrado, la app no puede saber sola que es material. Pasa con las poliamidas del ejemplo COR-60: solo están sus dos líneas largas, en la capa 0. El cliente las marca con un clic en el modo «Marcar marco».
- **Elegir el marco.** Si el DXF no tiene capa de vidrio, se propone la pieza más grande. El cliente puede corregirlo con clics.
- **Precisión.** Los arcos se discretizan con un error de cuerda de 0,004 mm, y los extremos de líneas a menos de 0,02 mm se consideran unidos.
- **Pieza simplificada.** El distanciador se modela como sólido de revolución, sin rosca ni hexágono. Para el corte no influye; para la imagen, sí.
- El plano es 1:1 en mm. Revísalo antes de mecanizar.
- **El plano lo genera el navegador.** El Worker comprueba el precio (parámetros + reparto), pero no puede comprobar que el DXF enviado corresponda a esos parámetros. El email del taller incluye todos los parámetros y la colocación para cotejarlo.
- **Volumen aproximado.** El precio usa un volumen de cilindros (base, cuerpo, husillo, cabeza) sin rosca ni avellanado.
