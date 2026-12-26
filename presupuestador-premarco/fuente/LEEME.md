# Presupuestador · funda de EPS para premarco metálico

Misma arquitectura que `presupuestador-cajon/`. Los módulos ES están en `src/` y se empaquetan con esbuild en `../js/app.js`. Los precios están en `../config/tarifas.js`, que se edita sin recompilar.

```
npm install
npm run build          # ../js/app.js + ?v=hash en index.html
npm test               # geometría, accesorios (STL cerrados)
npm run test:termico   # con y sin funda con el núcleo Aislantherm v2
node pruebas/e2e.cjs [perfil.dxf]   # Playwright; antes: python3 -m http.server 8765 en la raíz del repo
```

## Qué hace
- **Perfil.** Se elige del catálogo (COR-1710, del documento Onshape «easyframe») o se sube un DXF. El lector entiende LWPOLYLINE con bulges, POLYLINE, LINE, ARC, CIRCLE, ELLIPSE y SPLINE, y encadena los tramos abiertos. El cliente indica qué cara del dibujo da al interior y cuál a la carpintería. Los perfiles subidos se guardan en el navegador y viajan dentro del presupuesto `.json`. El enlace con `#hash` no los lleva.
- **Funda.** Es el rectángulo [0, P] × [0, H + e] menos el perfil engordado con la holgura. Queda abierta por la cara interior y por la de la carpintería. Los huecos abiertos del perfil (bajo la aleta) salen como rellenos sueltos y son opcionales.
- **Remate superior.** Por defecto, el dintel lleva funda. Con «Cajón túnel sobre el premarco» no hay dintel de funda:
  - Las jambas suben con corte recto hasta la cara superior del premarco.
  - Solo hay escuadras abajo.
  - El cajón se presupuesta en `presupuestador-cajon/` con «Apoyo sobre premarco metálico». Allí la base de la pared interior aloja el dintel del premarco.
- **Venta por barras.** Se vende la barra de funda de 2 m, sin cortar (el corte a inglete se hace en obra). Cada línea del presupuesto es una sección × número de barras. Escuadras y fijaciones se piden por unidades: fijaciones sugeridas = una cada 500 mm de barra (4 por barra); escuadras, una por esquina a inglete.
- **Precio: mismos criterios que el presupuestador de EPS grafitado** (`presupuesto-eps-grafitado.html`), con los mismos precios del panel `/admin` (se leen de `/api/precios` al cargar; si no responde, se usa la copia de `config/tarifas.js`):
  - barra = volumen de la sección × 2 m × precioFigura + (rectángulo P × S con 5 mm de margen por lado − sección) × 2 m × precioRetal + metros de contorno cortado × corteMetro;
  - línea = (barra × nº de barras + accesorios + manipulacionLinea) ÷ divisor;
  - pedido = líneas + preparacionPedido + portes (2 m, 1 m o recogida en taller), más IVA.
- **Ranura de fijación en cola de milano.** Corre a lo largo de toda la barra. La corta el hilo en la misma pasada que la sección, así que no cuesta más.
  - Va en la cara **exterior** (u = P) o en la de **obra** (v = S). En «Automática» va a la exterior si el recubrimiento deja ≥ 6 mm de EPS bajo la llave; si no, a la de obra.
  - Su eje se coloca solo sobre la chapa del perfil, a ser posible con la cámara del tubo detrás. También se puede fijar a mano.
  - Medidas por defecto: boca 8,6 mm, fondo 11,6 mm y profundidad 5 mm (llave de 8 → 11 × 5 mm, con 0,3 mm de holgura por lado). Si `colaFondo` = `llaveAncho`, la ranura es recta.
  - Las fijaciones entran deslizando por el extremo de la pieza antes de colocarla en el premarco. La cola de milano retiene el EPS a tracción aunque se afloje el tornillo.
  - **Esquinas:** en un cerco cerrado, la cuarta esquina no se puede cerrar deslizando dos colas de milano. Por eso la escuadra tiene un brazo en cola de milano y otro liso (de la anchura de la boca).
    - El brazo en cola de milano entra por el inglete de su pieza.
    - La pieza siguiente se coloca de frente sobre el brazo liso.
    - La retención a tracción la dan las fijaciones de cada pieza.
- **Accesorios impresos: llave en cola de milano + tornillo autotaladrante.**
  - La llave queda enrasada en la ranura y **no llega al acero**.
  - El tornillo (Ø 4,2) atraviesa la llave y el EPS y entra en la pared del tubo. Al apretarlo, la llave comprime el EPS contra el premarco con su superficie de apoyo: fondo de la cola × largo, menos el taladro.
  - **A tracción**: la cola de milano retiene el EPS y el tornillo retiene la llave.
  - **A compresión**: el EPS apoya directamente en el acero.
  - **Apriete**: no hay tope, así que el límite lo pone el par. La app da la fuerza que admite cada llave antes de deformar el EPS un 10 % (σ10, `sigma10` en la tarifa, 100 kPa por defecto). Con σ10 = 100 kPa y 11 × 60 mm son ≈ 64 N por fijación y por brazo de escuadra. Un autotaladrante apretado a fondo da bastante más: hay que usar atornillador con limitador de par y apretar solo hasta asentar la llave.
  - En dirección longitudinal la sujeción es geométrica: es un cerco cerrado a inglete. Se recomienda adhesivo en los ingletes.
  - Escuadra: dos brazos de llave a inglete de 60 mm, con dos tornillos por brazo (a 15 mm de la esquina y a 10 mm del extremo; 4 por escuadra). Una por esquina a inglete; se piden por unidades.
    - Ranura exterior: la escuadra es una L plana que se mete desde fuera con el cerco ya montado.
    - Ranura en obra: la escuadra es un ángulo que dobla la arista de obra y se monta antes de colocar el premarco.
  - Fijación: una llave de 60 mm con dos tornillos, a 15 mm de cada extremo. Va a 150 mm de los extremos y cada ≤ 500 mm.
  - Largo del tornillo = llave + EPS + chapa + 6 mm. Sale en la sección, en el presupuesto y en el DXF (capa EJE_TORNILLO).
  - Se descargan como STL binario en su orientación de impresión. La escuadra de la ranura en obra se imprime de canto.
  - **El diseño es una propuesta y hay que validarlo con producción**: el arranque del tornillo en chapa de 1 mm y el par de apriete que asienta la llave sin aplastar el EPS.
- **Placa de yeso y relleno interior.** La placa puede ir pegada al muro o separada (cámara de trasdosado, aire no ventilado: λeq en el cálculo y R de la UNE-EN ISO 6946 en el U del muro). Si el premarco queda retranqueado respecto a la cara acabada, la funda rellena de EPS el hueco hasta esa cara (cota «relleno» en la sección): u de −relleno a P. Si el premarco sobresale, no hay relleno.
  - El borde de la placa se puede subir o bajar (eje v, «pylBorde»): si baja por delante de la funda, la funda se recorta y queda detrás de la placa; si se queda corta, la funda sube a rellenar el hueco bajo la placa. La placa no puede atravesar el premarco.
  - Botones de ajuste (0,5 mm, mantener para repetir) para el premarco (←→ posición, ↑↓ grosor e) y la placa (←→ separación, ↑↓ borde). Los arrastres van a 0,1 mm. Si la configuración no es válida (por ejemplo, la placa atraviesa el acero), la sección se sigue dibujando con el aviso en rojo y se puede seguir moviendo; no se puede presupuestar hasta corregirla.
  - Por defecto la ranura de las llaves va en la cara de obra.
  - La placa puede ocupar cualquier espacio que no sea acero (se comprueba con el contorno real del perfil, no con su rectángulo) y puede bajar por delante del premarco más allá de la cara de la carpintería (hasta 100 mm).
- **Una sola pieza y huecos de aire.** La funda es siempre una sola pieza (la mayor). Los huecos más estrechos que «Espacio mínimo para rellenar de EPS» (eMin, 5 mm por defecto; apertura morfológica que no redondea las esquinas) y los que quedarían separados de la pieza (por ejemplo, bajo la aleta del COR-1710) quedan de aire: se dibujan en azul y en el cálculo térmico son aire no ventilado (λeq). Sustituye a la antigua casilla «rellenar los huecos abiertos del perfil».
  - COR-1710, P 56, e 20, ranura en obra, sin placa: EPS 1.427 mm² + 153 mm² de aire bajo la aleta → Ψ 0,089, fRsi 0,655.
  - Placa 1×12,5 a 2 mm del premarco hasta la carpintería: la franja de 2 mm queda de aire → EPS 1.465 mm², aire 190 mm², Ψ 0,084, fRsi 0,786.
  - COR-1710, P 56, e 20, muro 250 mm λ 0,15 (res 450): posición +30 y placa 1×15 → relleno 45 mm, Ψ 0,050, fRsi 0,726 (sin relleno era Ψ 0,071, fRsi 0,594). Con la placa a 40 mm del muro → relleno 85 mm, Ψ 0,042, fRsi 0,712.
- **Sección 2D editable.** En la sección se puede arrastrar:
  - el premarco, o el muro: cambia la posición del premarco respecto al muro;
  - la placa de yeso: cambia su separación al muro (cámara del trasdosado);
  - el tirador azul de la cara exterior: cambia P. Salta a 0 o a ≥ 10 mm de recubrimiento;
  - el tirador de la cara de obra: cambia e (10–80 mm);
  - la llave: mueve la ranura.
  La funda se redibuja al momento y los campos del formulario se actualizan.
- **Cola de milano a medida** (por línea): boca 5–20 mm, profundidad 3–10 mm y fondo ≥ boca, con un flanco de 30° como máximo para que el labio de EPS no quede demasiado fino. Vacío = valores de la tarifa (8 / 11 / 5). Cambia la ranura, la sección, los STL, el peso y el tornillo.
- **Posición y acabado interior** (tarjeta 4, común a todas las líneas).
  - Posición de la cara interior del premarco respecto a la cara interior del muro en bruto: positiva hacia el exterior (deja mocheta) y negativa si sobresale hacia el interior.
  - Placa de yeso delante: 1 o 2 placas de 12,5 o 15 mm, con λ 0,25. Va sobre la cara interior del muro y entra en el térmico, en U_muro y en el 3D.
  - Con posición = −(espesor de placas), el premarco queda enrasado con la cara acabada.
- **Térmica.** Usa el mismo núcleo y el mismo Worker que el cajón: `import` de `presupuestador-cajon/fuente/src/termico.js`, así que el núcleo verificado es uno solo.
  - Modelo: premarco + funda + muro homogéneo de referencia de 250 mm, con una franja de 300 mm y corte adiabático.
  - La carpintería no se modela: su plano de apoyo es adiabático.
  - Ψ = L2D − U_muro · l (psiRefs del núcleo). Es un valor **comparativo** con y sin funda, no el Ψ de instalación de la norma.
  - fRsi con Rsi 0,25 en todas las caras interiores.
- **Presupuesto.** Multilínea, con IVA, impresión, JSON, DXF de las secciones y envío a Aislantherm v2 (con y sin funda, con la referencia Ψ cargada). Herramienta interna: sin pago en línea, con el desglose de costes siempre visible y la página fuera de los buscadores (noindex).

- **Muro con encaje.** El muro llega hasta la cara de la carpintería, enrasado con el premarco, y tiene el encaje del
  premarco con la funda (en el cálculo «sin funda», solo del premarco). Si la cara interior del muro queda por dentro
  del premarco (posición ≥ 0), el muro cierra la funda por el interior y no hay relleno; el relleno de EPS solo aparece
  si el premarco sobresale del muro. El borde de la placa se mide desde el hueco (o desde la cara de obra de la funda
  si el premarco sobresale). En el modelo térmico, la mocheta exterior del muro va a Rse y los huecos del perfil que
  cierra el muro son aire.
- **Poner a la venta.** Publica la línea en edición en la tienda `aislantech.es/fundas-premarco/` con su referencia,
  nombre y descripción, cuatro imágenes PNG (sección, vista 3D, vista 3D desde la cara de obra con los accesorios,
  campo de temperaturas), datos técnicos (incluido Ψ y fRsi, que se calculan antes si faltan), las medidas de la
  sección para el precio y el DXF para producción. Pide la contraseña del panel de precios. La lista de abajo permite
  retirar referencias. El precio lo calcula el Worker con el panel vigente (ver `worker/README.md`).

## Malla
El acero mide 1 mm y la comprobación de malla del núcleo (res/2, celda > 1 mm) rompe su continuidad: da diferencias falsas del 27 %, así que está desactivada. Estudio con el COR-1710: entre res 400 y 1200, L2D varía ±1 % y fRsi ±0,01. Se usa res 450 (≈ 6 s por caso).

## Resultados de referencia (COR-1710, EPS-G λ 0,031, muro λ 0,15)
| Caso | Ψ W/(m·K) | fRsi |
|---|---|---|
| sin funda | 0,256 | 0,29 |
| P 56, e 20 | 0,088 | 0,637 |
| P 56, e 40 | 0,088 | 0,633 |
| P 76, e 20 | 0,058 | 0,742 |
| P 56, e 20, con ranura exterior (res 600) | 0,090 | 0,623 |
| P 56, e 20, cola de milano 8/11 × 5 (res 450) | 0,091 | 0,613 |
| … + 1 PYL 12,5, enrasado con el muro | 0,089 | 0,615 |
| … + 2 PYL 12,5, premarco enrasado con la placa (−25) | 0,111 | 0,611 |
| … + 1 PYL 15, premarco retranqueado 30 | 0,071 | 0,594 |

La ranura exterior abierta empeora fRsi en 0,01, porque quita recubrimiento cerca de la esquina. Las llaves sueltas no se modelan en 2D.

El punto crítico es la esquina entre la aleta del premarco y la cara interior del muro. Más grosor en la cara de obra no lo mejora; **más recubrimiento exterior sí**.

## Pendiente
- Endpoint de precios en el Worker (`servidorPrecios` vacío).
- IFC/BIM, que el cajón sí tiene.
- Validar con producción las escuadras y las fijaciones.
- Confirmar la orientación de montaje del COR-1710.

## Material del premarco (acero al carbono / aluminio)

Selector «Material del premarco» en el paso 1 (`config/tarifas.js` → `materialesPremarco`). Cambia:
- el cálculo térmico: λ del metal (acero 50, aluminio 160 W/(m·K), valores de diseño de EN ISO 10456);
- el peso por metro del perfil (densidad 7850 / 2700 kg/m³) y la Calculadora de CO₂ (perfil de acero o de aluminio 6063);
- la fila «Premarco» de los datos, la insignia de la tienda y el subtítulo de la ficha técnica (`materialPremarco` de la funda).
Cada perfil de catálogo puede traer su material por defecto (`materialPremarco` en `perfil.js`); el COR-1710 es de acero.
