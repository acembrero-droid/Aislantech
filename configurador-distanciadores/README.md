# Configurador de distanciadores

Web app para que el cliente:

1. Suba el **DXF de la sección** de su perfil. La app descarta lo superfluo (vidrio, juntas, cotas, auxiliares…) y propone el **marco**.
2. Configure el **distanciador paramétrico**: casquillo (Ø y altura), placa (largo, ancho y grosor), husillo (Ø, largo, regulación y carrera), tornillo a obra, holgura y taladro de acceso.
3. Lo **coloque y gire** en la sección. Lo ve en 2D y en 3D con el **corte booleano** real sobre un tramo de perfil. En 3D puede **ocultar el marco** y **simular la regulación**: el husillo gira con la llave a derechas y avanza 4 mm por vuelta hasta la carrera máxima.
4. Descargue el **plano de mecanizado** (DXF R12 + SVG): sección con taladros, detalle de las dos caras del perfil con un distanciador, y tabla de taladros.
5. Elija **pack** (ventana 8 uds, balconera 12, 25, 50, 100 o 200) y número de packs, añada al **carrito** y pague con tarjeta por **Redsys**, con el mismo Worker que el presupuestador de EPS (`aislantech-payment`).

## Dónde vive

En la web: `https://www.aislantech.es/configurador-distanciadores/` (carpeta `configurador-distanciadores/` del repositorio Aislantech, servida por GitHub Pages). Para probarlo en local basta un servidor estático:

```bash
python3 -m http.server 8000
```

En local (o dentro de Claude) el Worker no responde por CORS: se ven precios orientativos y el botón de pago queda desactivado. El ejemplo COR-60 no se publica (es un dibujo de catálogo de Cortizo): si falta `examples/cor60-ejemplo.txt`, el botón «Cargar perfil de ejemplo» no aparece.

## Publicar una versión nueva

aislantech.es deja que el navegador guarde los archivos hasta 4 horas. Para que nadie se quede con código viejo mezclado con el nuevo, todos los `.js` y el `.css` se piden con `?v=AAAAMMDDx`: en `index.html` y en cada `import` de `js/`. **Al publicar cambios, sube ese número en todos los sitios a la vez** (un buscar y reemplazar de `?v=` vale).

## Pago (Redsys)

1. La web lee la tarifa de `GET /api/precios-distanciadores`. Se edita en `/admin/distanciadores` del Worker (contraseña `ADMIN_PASSWORD_DISTANCIADORES`, o `ADMIN_PASSWORD` si no existe).
   Precio: gramos = volumen × densidad (1,30 g/cm³, PETG con fibra de carbono impreso macizo); por pieza = gramos × 0,12 €/g + 8,50 € de manipulación y envío por cada configuración (línea del carrito), repartidos entre las piezas de esa línea; IVA 21 % encima. El cliente no ve los 8,50 € aparte (ve «Envío: incluido»). El precio de una línea no cambia al añadir o quitar otras: un pedido con 2 configuraciones paga 2 × 8,50 €.
2. Al pagar envía a `POST /api/order-distanciadores`: líneas (parámetros, pack, colocación), datos del cliente, entrega (siempre `envio`), totales y **un plano DXF por línea** (el que se fabricará).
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
| `js/stl.js` | STL binario de las dos piezas para imprimir, con la rosca real (a derechas, 2 entradas, avance 4 mm), el hexágono, el avellanado y los agujeros de la placa. Mallas cerradas, sin booleanas. Se genera al pagar y va al pedido, para el taller: el cliente no lo descarga. |
| `js/view3d.js` | Vista 3D con three.js y booleanos con three-bvh-csg (incluidos en `vendor/`). |
| `js/precio.js` | Fórmula del precio (idéntica en el Worker) y totales con IVA. |
| `js/config.js` | URL del Worker, versión de las condiciones y tarifa orientativa (solo para mostrar si no se puede leer la real). |

## Criterios del mecanizado

## El distanciador

Sale del modelo de Onshape (STEP «Part Studio 2»). Son dos piezas roscadas:

- **Casquillo:** Ø21,8 × 19,5 mm con rosca interior. Lleva en un extremo una **placa** de 40 × 15,4 × 7,5 mm que va a lo largo de la barra y apoya en la cara exterior del marco (lado de la obra). Se fija con 2 autorroscantes Ø4,8 a 29 mm entre ejes, que **no se mecanizan**.
- **Husillo:** Ø16,3 (rosca métrica a derechas de 2 entradas: 2 mm entre crestas y 4 mm de avance por vuelta, medida en el STEP), con hexágono interior de 5 mm de fondo por el lado interior para la llave Allen. La llave la calcula la app: es la mayor de la serie (…8, 10, 12…) que deja 1 mm de pared hasta el fondo de la rosca. Con Ø16,3 sale la 10 y con Ø18,5 la 12. Lo atraviesa el tornillo a obra de Ø5,5, con taladro de Ø6 y avellanado de hasta el tamaño de la llave, porque la cabeza tiene que pasar por el hexágono. Al regular sale hacia la obra.

Los valores de arriba son los de por defecto, y se pueden cambiar todos salvo dos, que calcula la app:

- **Largo del husillo:** el máximo que cabe en el perfil donde está colocado. Va desde la cara de la placa hasta la cara interior del perfil, menos 0,5 mm. La profundidad se mide en el eje y a ±0,45·Ø del husillo, y se toma la menor.
- **Carrera máxima:** el largo del husillo menos 4 mm, que es la rosca que siempre queda dentro del casquillo (2 crestas de cada entrada).

El precio cambia con el perfil, porque el husillo es más o menos largo. El Worker sólo limita la carrera a `largo del husillo − 4`.

## Criterios del mecanizado

- El eje del distanciador está en el plano de la sección. `s = 0` es la cara de apoyo de la placa (cara exterior del marco); `s > 0` va hacia la obra y el perfil queda en `s < 0`.
- Tramos que cortan el perfil: el **casquillo** (Ø casquillo + holgura, en los `altura − grosor de placa` mm que entra en el perfil), el **husillo** si sobresale del casquillo hacia dentro con regulación 0, y el **acceso** para la llave Allen y el tornillo, desde el lado interior. Cada uno lleva la holgura indicada.
- La placa no se mecaniza: se comprueba que apoye en la cara (hueco < 0,3 mm) y que no tenga perfil delante en todo su ancho; si no, sale un aviso.
- Para cada tramo se recorren 13 líneas paralelas al eje dentro de su diámetro. Así se detectan también los nervios que el eje no toca, que salen como «roce» y generan aviso.
- Las cotas del plano se dan respecto a la caja del perfil activo (lado A y lado B de la cara de entrada) y en distancia sobre el eje.

## Limitaciones conocidas

- **DXF con piezas abiertas.** Si una pieza no está dibujada como contorno cerrado, la app no puede saber sola que es material. Pasa con las poliamidas del ejemplo COR-60: solo están sus dos líneas largas, en la capa 0. El cliente las marca con un clic en el modo «Marcar marco».
- **Elegir el marco.** Si el DXF no tiene capa de vidrio, se propone la pieza más grande. El cliente puede corregirlo con clics.
- **Precisión.** Los arcos se discretizan con un error de cuerda de 0,004 mm, y los extremos de líneas a menos de 0,02 mm se consideran unidos.
- **Vista 3D:** muestra las mismas piezas que el STL del pedido (rosca, hexágono, avellanados, chaflanes), con una malla más ligera para que vaya fluido en el móvil. No lleva el texto grabado del modelo de Onshape. El corte del perfil se hace con cilindros de los diámetros de mecanizado, no con la rosca.
- **Rosca del STL:** perfil trapecial de 60° con las medidas del STEP (macho Ø16,3 a Ø13,94; hembra Ø15,2 a Ø17,44). Queda ~0,35 mm de holgura radial y ±0,2 mm de juego axial, como en Onshape. Si con tu impresora queda floja o dura, hay que ajustar `F_HEMBRA_CRESTA`/`FONDO_HEMBRA` en `js/stl.js` y `js/spacer.js`.
- El plano es 1:1 en mm. Revísalo antes de mecanizar.
- **El plano lo genera el navegador.** El Worker comprueba el precio (parámetros + pack), pero no puede comprobar que el DXF enviado corresponda a esos parámetros. El email del taller incluye todos los parámetros y la colocación para cotejarlo.
- **Volumen aproximado.** El precio usa el volumen de casquillo + placa + husillo sin roscas, chaflanes ni taladros de la placa. Con las medidas del STEP da 8,62 cm³, frente a 8,30 cm³ reales (+4 %). El peso se calcula como pieza maciza: si se imprime con relleno parcial, la pieza real pesa menos que lo que se cobra; se ajusta bajando la densidad en el panel.
