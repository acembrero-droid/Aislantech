# Presupuestador 3D · Cajón túnel a medida (AISLANTECH)

App web estática. El cliente introduce las medidas del hueco y las variables del cajón. La app genera el modelo 3D, calcula el presupuesto y descarga la sección transversal en DXF.

## Qué se sube a la web

En este repositorio la app ya está en `presupuestador-cajon/` (se publica en `aislantech.es/presupuestador-cajon/`). El código fuente está en `presupuestador-cajon/fuente/`.

```
presupuestador-cajon/
  index.html
  css/estilo.css
  config/tarifas.js   <- TARIFA Y LÍMITES (editable sin recompilar). Hoy: VALORES DE EJEMPLO
  js/app.js           <- aplicación compilada (incluye three.js)
```

También funciona abriendo `presupuestador-cajon/index.html` con doble clic, sin servidor.

## Funciones

- **Entradas**: ancho del hueco, apoyo izquierdo y derecho, profundidad (210/250/270), pared interior (25/35/45), testeros OSB (15/9), cantidad, referencia de obra y placa de yeso de obra (sí/no).
- **3D** (three.js): paredes, tapa, inserto OSB, perfiles PVC, testeros, placa de yeso y jambas de referencia, con cotas de hueco, apoyos y longitud. Pasando el ratón por encima se ve el nombre de cada pieza. Opción **Corte**, con un deslizador para elegir dónde cortar.
- **Sección DXF**: AutoCAD R12, con arcos verdaderos, una capa por pieza (EPS interior/exterior/tapa, OSB, PVC, PYL, eje del rollo, cotas, texto), cotas y un cajetín de texto. Unidades en mm.
- **Presupuesto**: se calcula con volúmenes reales (área de cada pieza × longitud) y la tarifa de `config/tarifas.js`. Con `index.html?modo=interno` se ve el desglose de costes.
- **Ficha técnica**: botón de impresión que genera una A4 con la vista 3D, la sección, los datos técnicos y el precio.
- **Enlace compartible**: la configuración completa queda en la URL (`#ancho=...`).

## Geometría: de dónde sale y qué está comprobado

`src/geometria.js` reproduce las reglas del Boceto 1 de Onshape («Cajón a medida»):

- Altura H = 230. El círculo del rollo queda a 22 mm de la coronación, a L mm de la cara interior y a 15 mm de la exterior, así que **Ø = P − L − 15**.
- Las caras internas de las paredes están en x = L + 9 y x = P − 24, simétricas respecto al eje del rollo.
- La tapa encaja con colas de milano con 0,5 mm de holgura. Los clips de PVC están a 12 mm de cada cara.
- Con P = 210, las paredes de 35 y 45 mm están bloqueadas porque Onshape no genera esas combinaciones.

Comprobación (`npm test`):
- **P250/L45 frente a la sección real exportada de Onshape**: desviación máxima de 0,013 mm y diferencia de área menor del 0,012 % en todas las piezas.
- **Resto de combinaciones**: solo se comprueba que la geometría sea coherente (contornos cerrados y el Ø que da la fórmula). **No están contrastadas con Onshape**, porque la API no devuelve geometría por configuración. Para darlas por buenas hacen falta sus DXF.

## Lo que NO está modelado (no hay datos suficientes)

- La chapa o registro inferior (las piezas de chapa de Onshape), los rebajes de los testeros (Boceto 5), el agujero de eje y la junta transversal de la tapa.
- La forma de los testeros es una aproximación: todo el contorno menos la pared exterior y el inserto. Se ha deducido de las vistas de Onshape, no del boceto.
- Las prestaciones térmicas, que se calculan aparte con Aislantherm v2 o el configurador térmico.

## Desarrollo

```bash
npm install
npm run build      # fuente/src/*.js -> ../js/app.js
npm test           # geometría frente a Onshape + DXF de las 7 combinaciones válidas
```

`pruebas/e2e_navegador.cjs` es la prueba en navegador con Playwright: medidas, opciones, corte, error de validación, DXF, enlace, modo interno, ficha y móvil.

## Antes de cobrar con Redsys

1. **El precio lo calcula el servidor.** El servidor tiene que recalcular el importe con `src/precio.js` (es una función pura que se puede reutilizar en Node) a partir de la configuración, y ese importe es el que se firma para Redsys. El precio que muestra el navegador es solo informativo.
2. La tarifa de `config/tarifas.js` es pública: cualquiera puede leerla. El `modo=interno` solo cambia la vista y **no protege nada**. Si los costes y el coeficiente deben ser privados, el servidor tiene que devolver solo el PVP.
3. La firma HMAC-SHA256 y la clave del comercio van únicamente en el servidor. El pedido se confirma con la notificación online de Redsys, no con la página de retorno.

## Integración con el Worker de pagos que ya existe (`worker/`)

Este repositorio ya tiene un Worker de Cloudflare (`aislantech-payment`) que hace tres cosas para los perfiles de EPS grafitado: recalcula el precio en el servidor, paga con Redsys y guarda la tarifa en un panel `/admin` (KV). Para cobrar el cajón túnel, lo coherente es reutilizarlo:
1. Añadir al panel/KV la tarifa del cajón y quitar `config/tarifas.js` del navegador: la página la leerá de `/api/precios`.
2. Añadir en el Worker un tipo de pedido «cajón túnel» que recalcule el importe con `fuente/src/geometria.js` + `fuente/src/precio.js` y genere el DXF de la sección con `fuente/src/dxf.js` para el email interno.
3. Activar el botón de pago de la página.

Pendiente: no está hecho en esta versión.
