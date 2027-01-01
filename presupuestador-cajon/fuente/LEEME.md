# Presupuestador 3D · Cajón túnel a medida (AISLANTECH)

App web estática. El cliente monta un **presupuesto de varias líneas** (una por ventana o tipo de cajón). Cada línea puede ser de catálogo o tener **medidas personalizadas**. Para cada una la app genera el modelo 3D, la sección DXF y el **informe térmico** con el núcleo de cálculo de Aislantherm v2. La sección también se puede abrir en Aislantherm v2 para seguir trabajando.

## Qué se sube a la web

En este repositorio la app ya está en `presupuestador-cajon/` (se publica en `aislantech.es/presupuestador-cajon/`). El código fuente está en `presupuestador-cajon/fuente/`.

```
presupuestador-cajon/
  index.html
  css/estilo.css
  config/tarifas.js   <- TARIFA Y LÍMITES (editable sin recompilar). Hoy: VALORES DE EJEMPLO
  js/app.js           <- aplicación compilada (incluye three.js)
```

También funciona abriendo `presupuestador-cajon/index.html` con doble clic, sin servidor. El único botón que necesita la web publicada es «Abrir en Aislantherm v2»: busca `../Aislantherm v2.html`, es decir, en la carpeta padre, como en aislantech.es. El botón «Proyecto Aislantherm (.json)» funciona siempre.

**Caché.** Cloudflare deja que el navegador guarde JS y CSS 4 horas y el HTML 10 minutos. Por eso `index.html` carga `estilo.css`, `tarifas.js` y `app.js` con `?v=<huella del contenido>`, que `npm run build` actualiza sola. **Si editas `config/tarifas.js` a mano, ejecuta después `npm run version`.** Si no, los navegadores que ya tengan la tarifa anterior la seguirán usando hasta 4 horas.

## Funciones

- **Documentación y montaje** (`src/montaje.js`): guía de 8 pasos, imprimible, y accesos a los documentos de la línea. Las ilustraciones son archivos sueltos en `images/montaje/paso-N.webp` (900 × 640): para cambiar una, sustituye el archivo. `herramientas/ilustraciones.cjs` las vuelve a generar desde el modelo 3D.
- **Altura a medida**: editable dentro de los límites de la serie. Mientras no se escribe otra, es la recomendada (`alturaMedida`), que aprovecha todo el rollo.
- **Presupuesto multilínea**: las líneas se pueden añadir, editar, duplicar y eliminar. Cada línea lleva su referencia, cantidad, precio por unidad e importe, y el presupuesto suma la base, el IVA y el total. Las líneas se guardan en el navegador (`localStorage`) y se pueden exportar o importar como `.json`. Hay impresión A4 del presupuesto, con la sección de cada línea y su U y fRsi.
- **Sección de catálogo**: profundidad 210/250/270, pared interior 25/35/45 y altura igual a la profundidad (210 × 210, 250 × 250, 270 × 270).
- **Sección personalizada**: profundidad 180–280, pared interior 20–100 y altura 200–280 mm (máximo 280 mm de profundidad y de altura; para más, recrecidos o gran formato), con las mismas reglas del boceto de Onshape. Se rechaza cualquier medida que dé una geometría imposible: Ø de cámara menor de 100, la cara inferior sin tangencia o una abertura que invade el arranque. Estas líneas aparecen marcadas como **PERSONALIZADA** en la tabla, el DXF y el informe, y llevan el recargo `recargoPersonalizada` de la tarifa.
- **Variables**: material del cajón, con λ y €/m³ según la tarifa; estado de la cámara del rollo; lámina acústica; placa de yeso; testeros OSB de 15 o 9 mm; hueco y apoyos.
- **Placa de yeso**: es de obra. **No se suministra ni se cobra nunca**; solo entra en el cálculo térmico, la estimación acústica y el dibujo (3D, sección, DXF; en el IFC como propiedad). Se elige 1 o 2 placas, de 12,5 o 15 mm, estándar (tipo A) o acústica de alta densidad (`src/placa.js`, `tarifas.js` → `placasYeso`). Valores orientativos de fichas técnicas: estándar λ 0,25, 8,6 kg/m² (12,5 mm) y 10,5 kg/m² (15 mm); acústica de alta densidad (≈ 1000 kg/m³, ficha de Knauf Diamant) λ 0,27, 12,8 y 15,5 kg/m². Efecto con EPS 0,031: en P250/L45, 1 × 12,5 estándar da U 0,531 y fRsi 0,830; 2 × 15 acústica da U 0,515 y fRsi 0,859, con D<sub>n,e,A</sub> de ≈ 38 a ≈ 46 dB. En P270/L25 con lámina de 5 mm, 2 × 15 acústica sube fRsi de 0,699 a 0,758, y vuelve a cumplir.
- **Lámina acústica de alta densidad** de 3, 4 o 5 mm (o ninguna). Va pegada a la cara de la pared interior que da al rollo, desde la base hasta 4 mm por encima de la cara inferior de la tapa (`LAMINA_SOLAPE`): esos 4 mm quedan detrás del canto de la tapa, que la sujeta contra el EPS, y por debajo del arranque de la ranura de cola de milano (queda 4,1 mm de EPS entre ambos). El EPS se rebaja ese espesor para que la cámara conserve su Ø; el área de la pared interior más la lámina es igual a la de la pared sin lámina. Se cobra por m²: desarrollo de la cara × longitud entre testeros, con el precio de su espesor (`laminaAcustica.precio_m2` o el panel). Con pared interior < 15 + e + 2 mm no queda EPS junto al pie del perfil T y se rechaza. **λ provisional 0,25** (`laminaAcustica.lambda`): hay que sustituirlo por el de la ficha técnica.
- **Efecto térmico de la lámina**: sustituye EPS por un material mucho más conductor, así que empeora el resultado (EPS 0,031 + PYL). En P250/L45, U pasa de 0,531 a 0,556 (3 mm) y 0,574 (5 mm), y fRsi de 0,830 a 0,822 y 0,816. En P270/L25, U pasa de 0,803 a 0,866 y 0,913, y fRsi de 0,737 a 0,715 y **0,699, que no cumple ≥ 0,70**. Con λ 0,5 en vez de 0,25 apenas cambia (U 0,578): manda el EPS que se quita, no el λ de la lámina.
- **BIM (IFC4)**: «Descargar BIM (IFC)» saca la línea en edición; también se puede sacar cada línea o «BIM (IFC) de todas». Cada cajón es un `IfcElementAssembly` con sus piezas como `IfcBuildingElementPart` (extrusiones reales: paredes, tapa, inserto, perfiles T, ángulo con alas verticales, lámina y testeros). Cada material lleva λ (`Pset_MaterialThermal`) y color. El cajón lleva `Pset_AislantechCajonTunel` (medidas, hueco, apoyos, Ø cámara, materiales, lámina, cantidad y PVP orientativo), `Pset_AislantechCajonTermico` (U, L2D, fRsi y θsi,min si se ha calculado la térmica) y `Qto_AislantechCajonTunel`. Ejes: X sección (0 = cara interior), Y longitud, Z altura; unidades en mm. Se ha validado con ifcopenshell 0.9 (`pruebas/ifc.test.mjs` + `pruebas/ifc_validar.py`): esquema y reglas EXPRESS sin incidencias, geometría de todas las piezas, y volumen de EPS de la geometría igual al del presupuesto.
- **Gran formato** (tercera opción de «Sección del cajón»): el mismo cajón con la **pared exterior 1,8 veces y la tapa 1,5 veces más gruesas** (`FORMATOS` en `src/geometria.js`; copia en `src/flecha/nucleo.txt`): pared exterior mínima frente al rollo 27 mm (estándar 15), tapa de 60 mm (40) con 33 mm como mínimo sobre el rollo (22) y la cola de milano en su eje. Ø de la cámara = P − L − 27; cara interior de la pared exterior en P − 36 (la base de la pared que queda fuera del perfil T exterior baja hasta y = 0). No cambian la cola de milano, el inserto OSB 9 × 40, los perfiles T, el ángulo ni su rebaje (que en gran formato mide 37,5 × 1 mm, porque arranca 6 mm dentro de la tapa como en el boceto). Siempre a medida: profundidad y altura de **280 a 380 mm** (`LIMITES_GRANDE`), con revisión técnica y el recargo de las personalizadas. Se marca en la línea, el DXF (`GRAN FORMATO`, archivo `cajon_tunel_GF_…`), el informe y el BIM (`Serie`, `EspesorTapa`, `ParedExterior`). Térmica (λ 0,031, PYL): P280/L45/H280 estándar U 0,529 → gran formato 0,512; P340/L45/H340 0,510. Engrosar tapa y pared exterior apenas mejora U (con la pared exterior × 1,8 los valores no cambian a tres decimales): el flujo va por la pared interior a la cámara ventilada. Desde 300 mm la resolución del cálculo sube para conservar el tamaño de celda. Comprobado con shapely en 3.146 secciones (280–380, L 20–100, con y sin lámina y recrecidos): sin solapes ni huecos; con la pared exterior de 27 mm, de nuevo en 2.244 secciones sin solapes.
- **Recrecidos** (opcionales, por línea): tacos de EPS grafitado tipo Neopor pegados al cajón, en toda su longitud, para llegar a más profundidad o altura sin pasar de 280 mm en el cajón. Por este orden: **1) superior**, sobre la coronación y con el ancho del cajón (P); **2) interior y exterior**, de la base a la coronación del superior. Espesor de 10 a 200 mm cada uno (`limites.recrecidoMin/Max`; vacío o 0 = sin recrecido). Material `recrecido.material` (por defecto `eps_g`), cobrado a su €/m³; además, corte y pegado a `recrecido_ml` € por metro de cada taco (editable en el panel). Entran en el 3D, la sección, el DXF (capa `EPS_RECRECIDO`, cotas totales), el BIM (piezas, `Recrecidos`, `AnchoTotalSeccion`/`AltoTotalSeccion`, `VolumenRecrecidos`), la acústica (el interior suma su masa a la pared interior) y el cálculo térmico. En el térmico, la placa de yeso pasa a la cara del recrecido interior y sube hasta la coronación del superior, U se refiere a esa altura total, y la resolución se escala con la sección para conservar el tamaño de celda. Las caras de contacto de los recrecidos (y de la placa) pasan por todos los vértices del cajón: así no quedan aristas sueltas, que el núcleo tomaría como contornos adiabáticos interiores. Resultados (P250/L45, λ 0,031, PYL): interior 40 mm → U 0,531 → 0,312 (1D: 0,315), fRsi 0,829 → 0,922; **exterior 40 mm → U sin cambio (0,529)**, porque con cámara bien ventilada queda al otro lado del aire exterior; 60/40/30 → U 0,287 (sobre 290 mm de altura).
- **Persiana y viento** (`src/viento.js`, tablas en `datos/persianas-viento.js`). Cada línea tiene **alto del hueco** (opcional). El sistema de lama, el eje y los datos de viento son **comunes a todo el presupuesto** (tarjeta 4), se guardan en el navegador y en el `.json`. Con el alto se comprueba siempre que el **rollo cabe** en la cámara: Ø = √(eje² + k · alto), con la k del sistema. Si se marca «Comprobar resistencia al viento», con zona eólica (A/B/C), entorno (I a V) y altura del hueco más alto: p = ½ · 1,25 · vb² · c<sub>e</sub> · C<sub>p</sub> (CTE DB-SE-AE, Anejo D; C<sub>p</sub> 0,18), clase requerida (V2 a V6) y ancho máximo por paño según la tabla del sistema → número de paños. Estados: cumple, necesita N paños (guía intermedia), alto fuera de la tabla ensayada (consultar) o el rollo no cabe; si no cumple, propone el sistema y eje que cumple con el menor rollo. Sale en la línea, los datos técnicos, el presupuesto impreso y el BIM (`Pset_AislantechPersiana`); **no cambia el precio**. La simulación 3D usa el alto de la línea y el sistema elegido. El enlace «Localizar la obra e informe de viento completo» abre `Análisis viento persianas.html` con los huecos del presupuesto cargados. Las dos páginas leen las mismas tablas (`datos/persianas-viento.js`); `pruebas/viento.test.mjs` comprueba que calculan igual (presión, clase, ancho y Ø: 798 casos). Diferencias a propósito: la altura z es la misma para todas las líneas (la del hueco más alto, del lado de la seguridad), y un alto por encima del ensayado no se extrapola. **Pendiente de contrastar** con el texto de la UNE-EN 13659 y el manual de ASEFAVE: C<sub>p</sub> 0,18 y las presiones de cada clase (100/150/250/400/600 Pa).
- **Flecha del cajón y cartelas al forjado** (`src/flecha.js`; núcleo en `src/flecha/nucleo.txt`, copia de `solver.js` + `cartela.js` del repositorio `flecha-maxima-de-cajones-multimaterial`). Es una **estimación sin ensayo**. Se calcula sola en un Web Worker: flecha hacia la vivienda por viento, flecha hacia abajo a largo plazo y número de cartelas. Las **cintas** de las dos T (interior y exterior) al forjado (`CINTAS` en `src/flecha.js`, cada 800 mm, de serie y sin coste aparte) sujetan el peso y solo trabajan a tracción; hay que fijarlas todas. La cartela solo interrumpe la T interior: ahí la cinta que coincide se desplaza. `src/graficos.js` dibuja la flecha a lo largo del cajón, los aprovechamientos y las secciones; `vista3d.js` coloca cartelas y cintas y anima la deformada. Cada línea guarda su resumen y se recalcula si cambia el viento de la obra. Si no cumple, la línea queda «pendiente de revisión técnica», pero se puede pagar. No se calcula con recrecidos, premarco, lámina acústica ni EPS blanco. Hipótesis en `tarifas.js` → `flecha` (Cp 0,8, reparto 50/50, ancho/200 por viento y ancho/500 hacia abajo, rigidez estimada de los marcos). `cartela_ud` es el PVP por cartela sin IVA (34,50 €), sin coeficiente de venta; `null` = sin precio: se avisa y no se suma. Si cambia, hay que volver a empaquetar y desplegar el Worker **antes** que la web, o rechazará los pedidos con cartelas. Cartela (`CARTELA` en `src/flecha.js`): 4 mm en U con doble pliegue solo arriba, dos M10 separados 70 mm y con 100 mm de empotramiento (forjado ≥ 150 mm), fondo igual a la pared interior menos 5 mm (pared mínima, 35 mm) y taco en T de EPS que rellena su hueco y la tapa, dos escuadras de OSB de 15 mm calzadas contra el forjado y hueco relleno de espuma de poliuretano; con 0 cartelas no se cuenta la espuma. Rigidez, tiro por anclaje y empuje máximo salen de un cálculo con contacto para P250/L45/H230; para otras medidas se escalan. Empuje admisible: 950 N por cartela. `src/cartelaTermica.js`: puente térmico puntual χ y fRsi en la cartela, de una tabla calculada en 3D; se suma a U como N·χ/(ancho × H). Con el taco en T y una placa de 12,5 mm el fRsi queda en 0,71–0,73; sin placa, en 0,54–0,56, por debajo de 0,70, y la web lo avisa. Pruebas: `npm run test:flecha` y `pruebas/e2e_flecha.cjs`.
  - **Inercia del marco.** «Introducir su inercia» (`marco=propio`, `inercia` en cm⁴, `inerciaMat`): rigidez = E × I, solo frente al viento. Vacía o fuera de 1–500 cm⁴, el marco no se cuenta. El dato va en la línea, el enlace y el pedido, porque puede quitar cartelas. No se suma la hoja.
  - **Placa de yeso.** Cuenta con su peso y como capa resistente de grosor capas × espesor, pegada a toda la cara interior y continua (`flecha.placa` en `tarifas.js`: E, resistencia a tracción por tipo y fluencia, ESTIMADOS). Su tracción se comprueba: si se fisuraría, se añaden cartelas. Puede quitar cartelas respecto al mismo cajón sin placa (con las opciones de serie, en huecos de unos 2 a 2,2 m).
  - **Pieza regulable.** La cartela no tiene pliegue inferior: se une a la carpintería con una pieza de plástico rígido (`PIEZA` en `src/flecha.js`; propuesta de diseño, sin ensayo) que apoya en el alma y regula 30 mm con dos M8 en colisos. `src/cartela3d.js` genera las piezas para el modelo general y para el detalle montado o despiezado de «Fijación a la obra» (`src/detalle3d.js`). Cálculo: `validacion/cartela-doble-pliegue/run13.py` del repositorio de la flecha.
  - **Lámina y recrecidos.** La lámina quita EPS a la pared y suma peso; su rigidez no se cuenta. Se interrumpe 140 mm en cada cartela. Los recrecidos entran como EPS pegado y nunca quitan cartelas respecto al cajón sin ellos. Con recrecido superior, la cartela sube hasta el forjado (H + recrecido + 20) y su tope de empuje baja con la altura (`altoMax`). Solo queda sin calcular el premarco y los materiales distintos de `eps_g`. Una cartela de más de 300 mm de alto se cobra a `cartelaAlta_ud`.
- **Atenuación acústica a ruido aéreo (solo referencia)** (`src/acustica.js`). Es una estimación por inferencia, no un ensayo, y se muestra con su aviso. Supone que la cámara está abierta al exterior por la ranura de las lamas, así que la barrera es la pared interior: franja inferior con EPS, lámina y placa de yeso; franja superior (de los 4 mm de solape de la lámina hasta arriba) con EPS, inserto OSB y placa de yeso, sin lámina. R<sub>A</sub> sale de la ley de masa empírica del DB-HR (R<sub>A</sub> = 16,6·log m + 5 hasta 150 kg/m²), compuesta por áreas, y D<sub>n,e,A</sub> = R<sub>A</sub> + 10·log(10 m² / S), con S = H × longitud. Densidad del EPS por material (`materiales[].densidad`: grafitado 32 kg/m³); el resto de masas son orientativas y están en `tarifas.js` (`acustica`, `laminaAcustica.densidad`). Si la franja inferior pesa menos de 5 kg/m² (sin placa ni lámina) da «no estimable». Ejemplos con hueco de 1000 mm: P250/L45 con placa de yeso ≈ 38 dB; con lámina de 5 mm ≈ 41 dB. La franja superior sin lámina limita la mejora. No sustituye al D<sub>n,e,w</sub> (C; C<sub>tr</sub>) de ensayo (UNE-EN ISO 10140-2 / 717-1) ni vale para el DB-HR. Va en la web y en los datos técnicos; no va en el IFC ni en el presupuesto impreso, para que nadie lo tome como dato de producto.
- **Ventana y persiana en el 3D** (casilla «Ventana»). Dibuja la carpintería bajo la pared interior del cajón, el vidrio, las guías bajo la abertura, el paño de lamas bajado según el deslizador y el rollo en la cámara. Se elige el alto de la ventana y la lama (aluminio 37 × 9 o PVC 45 × 14, valores orientativos). Estima el Ø de enrollado, D = √(d_eje² + 4 · L · e / π), y avisa en rojo si la persiana subida no cabe en la cámara. Es una estimación geométrica: hay que confirmarla con la tabla del fabricante. **Solo se dibuja**: no entra en el cálculo térmico, el precio, el DXF ni el IFC.
- **3D** (three.js): con corte, jambas, cotas y el nombre de cada pieza al pasar el ratón.
- **DXF**: AutoCAD R12 con arcos verdaderos y una capa por pieza. Se puede descargar por línea o **todas las líneas en un solo DXF**, colocadas una al lado de otra con su título.
- **Térmica** (`src/termico.js`): usa el mismo núcleo que Aislantherm v2 (`src/termico/aislantherm-core.txt`, copiado de `<script id="at-core">`) dentro de un Web Worker. Da U<sub>sb</sub> y L2D (ISO 10077-2, Rsi 0,13 / Rse 0,04), fRsi y θsi,min (ISO 13788, Rsi 0,25), comprueba la independencia de malla y dibuja el campo de temperaturas. La cara interior es la de la pared gruesa, con la placa de yeso si se marca; la base y la coronación son adiabáticas.
- **Informe térmico** imprimible por línea: campo, sección, materiales y λ, condiciones, método, convergencia, malla, versión del núcleo y alcance.
- **Aislantherm v2**: «Abrir en Aislantherm v2» pasa la sección por `localStorage` (`aislantech.aislantherm.importar`) y abre `Aislantherm v2.html?importar=presupuestador`. «Todas a Aislantherm» abre una pestaña por línea. Ya llegan los contornos asignados, los materiales y la anchura b = H. Se ha comprobado que Aislantherm, al calcular la sección importada, da **la misma U, L2D y fRsi** que el presupuestador (P300/L60/H280: U 0,412, L2D 0,1155, fRsi 0,895).
- **Enlace compartible**: la línea que se está editando queda en la URL (`#ancho=...`). Con `?modo=interno` se ve el desglose de costes.

- **Precios desde el panel** https://pagos.aislantech.es/admin/cajon (Worker `aislantech-payment`, con el mismo secreto que el panel de EPS). Al cargar, la página lee `/api/precios-cajon`. Si el panel tiene una tarifa guardada, sustituye a los precios de `config/tarifas.js` y se oculta el aviso de tarifa de ejemplo. Si el Worker no responde, se usan los de `tarifas.js`. Los detalles están en `worker/README.md`.
- **Obra de referencia en el 3D** (casilla «Muro y forjado»). El muro tiene un grosor configurable, 300 mm por defecto, y va alineado con la cara interior acabada. El forjado se dibuja a 20 mm sobre el cajón, con un canto de 250 mm por defecto. Todo es semitransparente y **solo se dibuja**: no entra en el cálculo térmico, en Aislantherm, en el DXF ni en el precio. Los valores se guardan en el navegador y los iniciales están en `tarifas.js` → `obra`.

### Altura de los cajones a medida

En «Medidas personalizadas» y «Gran formato» la altura es igual a la profundidad (`alturaMedida`, mínimo 200 y 280 mm) y no se edita.
Con pared interior de 20 o 21 mm sube 1 o 2 mm más para que el apoyo de madera no limite el rollo, sin pasar del máximo de la serie.
Las líneas guardadas antes con otra altura siguen valiendo; al cambiar su profundidad pasan a la regla nueva.
El DXF lleva, a la derecha de la sección, el testero (`CORTE_TESTERO`) y los apoyos (`CORTE_APOYO`) a escala 1:1.

### Apoyos laterales de madera y salida de la persiana (`src/apoyos.js`)

Un tablero OSB de 15 mm en cada extremo, entre las dos paredes y a ras de la base, del extremo del cajón a la jamba (el testero se
recorta encima). La parte central sobresale 30 mm
hacia el hueco (para atornillar la tapa de registro) y deja dos rebajes de 35 mm: la persiana baja por el interior, junto a la ventana,
o por el exterior (`salida`: `int` / `ext`, por línea; la pieza es la misma). El rebaje es una propuesta a confirmar.
El saliente queda debajo del rollo: el Ø máximo es el menor entre la cámara y `2 · (cy − 15)`. Se cobran por el rectángulo completo
(abertura × (apoyo + 30)), al €/m² de los testeros de 15 mm, y cuentan en la huella de CO₂. No cuentan en el cálculo térmico ni en la flecha. La tapa de registro del 3D es solo de referencia.

### Cajón sobre premarco metálico (opcional, por línea)

«Apoyo sobre premarco metálico» (tarjeta de variables). El cajón apoya en el dintel de un premarco metálico. La funda de EPS del resto del premarco se presupuesta en `presupuestador-premarco/`, con el remate superior «Cajón túnel sobre el premarco».

- **Geometría.** La base de la pared interior lleva un alojamiento enrasado con la cara interior. Mide (fondo del perfil + 0,5) × (altura del perfil + 0,5) mm. El testero lleva el mismo rebaje.
- **Perfil T interior.** El premarco sustituye al perfil T interior, que no se suministra (el presupuesto pasa a 1 perfil T). El premarco es de obra: se dibuja (3D, sección, DXF capa `PREMARCO`, IFC) pero no se cobra.
- **Validación.** Entre el alojamiento y la cámara del rollo tienen que quedar ≥ 6 mm de EPS: L + 9 − lámina − (fondo + 0,5) ≥ 6.
  - Con el COR-1710 (35,7 mm): pared interior ≥ 34 mm sin lámina.
  - Por eso el catálogo L 25 no vale, y L 35 no admite lámina de 5 mm.
- **Perfiles.** El catálogo sale de `presupuestador-premarco/fuente/src/perfil.js`. Los DXF que el cliente subió en el presupuestador de fundas se leen del mismo navegador (`localStorage` `aislantech.presupuestador.premarco.perfiles`). La orientación es la del catálogo, o interior a la izquierda y carpintería abajo.
- **Compilación.** `src/geometria.js` importa módulos de `presupuestador-premarco/fuente/src/` (y `polygon-clipping`). Antes de compilar el cajón hay que hacer `npm install` también en `presupuestador-premarco/fuente/`.
- **Térmica.** El premarco entra en el modelo con λ 50 y sus cámaras como aire. El alojamiento es una holgura de aire. Las aristas del premarco no son contorno (`sinBorde`).
  - Resultado (res 600, EPS 0,031, PYL 12,5):

    | Caso | U sin premarco | U con COR-1710 | fRsi sin premarco | fRsi con COR-1710 |
    |---|---|---|---|---|
    | P250/L45 | 0,531 | 0,589 | 0,830 | 0,787 |
    | P250/L35 | 0,638 | 0,739 | 0,795 | 0,719 |

  - El acero del premarco hace puente desde la cara interior hasta muy cerca de la cámara ventilada. **Con premarco conviene L 45 o más.**
  - Sigue siendo el cajón aislado: la carpintería y las jambas no se modelan.

### Límites del cálculo térmico (léelos antes de usar los valores)

- Es el **cajón aislado**, no el encuentro en obra. No incluye el muro, el dintel, la carpintería ni la guía. Para Ψ y el fRsi reales de la instalación hay que modelar el encuentro completo en Aislantherm v2, y para eso sirve el botón de exportar.
- Los λ de `config/tarifas.js` son **de ejemplo**: 0,031 para el EPS grafitado y 0,036 para el EPS blanco. Los de OSB (0,13), acero (50) y PYL (0,25) son valores tabulados estándar (EN ISO 10456). Para documentación oficial hay que usar el λD declarado (DoP).
- Las holguras de las juntas (0,5 mm) se tratan como cavidades no ventiladas. La cámara del rollo se trata por defecto como **bien ventilada**, porque la ranura de lama mide unos 25 mm.
- Resolución: 600 celdas en el lado mayor, la misma opción «Alta» de Aislantherm, para que los dos den la misma cifra. Entre 500 y 600 celdas, fRsi varía unas 5 milésimas (0,890 → 0,895). La comprobación de malla de la norma solo vigila L2D.

## Geometría: de dónde sale y qué está comprobado

`src/geometria.js` reproduce las reglas del Boceto 1 de Onshape («Cajón a medida»):

- Altura H = 230 en el boceto; en catálogo es igual a la profundidad (`alturaCatalogo`), las líneas anteriores se ponen al día al abrirlas. El círculo del rollo queda a 22 mm de la coronación, a L mm de la cara interior y a 15 mm de la exterior, así que **Ø = P − L − 15**.
- Las caras internas de las paredes están en x = L + 9 y x = P − 24, simétricas respecto al eje del rollo.
- La tapa encaja con colas de milano con 0,5 mm de holgura.
- **Perfiles T inferiores de acero galvanizado plegado de 0,5 mm**, centrados a 12 mm de cada cara. El contorno que se dibuja es el alojamiento del boceto: base 24 × 1, alma 2,6 y cabeza 7,3 × 11,4 hueca. El plegado de la chapa no está en el CAD. En el cálculo térmico, el alojamiento lleva un λ equivalente de 25 W/(m·K), que conserva la conductancia de la chapa (50 × 0,5 = 25 × 1). Con el alojamiento macizo de acero (λ 50), U y fRsi varían menos de 0,001, así que el resultado no depende del detalle del plegado.
- **Ángulo de refuerzo exterior 25 × 25 de acero galvanizado de 0,5 mm**, con un pliegue de 5 mm doblado hacia dentro en cada extremo. Va en el rebaje de 30 × 30 × 1 mm que el boceto deja en la esquina superior exterior y baja por las dos aristas verticales exteriores de los extremos. La medición es longitud + 2 × H. **Esta geometría es una interpretación: hay que confirmarla.** No influye en U ni en fRsi, porque está en el lado frío del aislamiento.
- **Efecto térmico de la T de acero** frente a la versión anterior, que la modelaba en PVC. En P250/L45 con EPS 0,031 y PYL, U pasa de 0,517 a 0,531 y fRsi de 0,870 a 0,829. En P270/L25, U pasa de 0,768 a 0,803 y fRsi de 0,808 a 0,736. La base de 24 mm de la T interior va pegada a la cara interior y cortocircuita esa franja de la pared interior por abajo.
- Con P = 210, las paredes de 35 y 45 mm están bloqueadas porque Onshape no genera esas combinaciones.

Comprobación (`npm test`; la lámina, además, con shapely en 1.162 combinaciones de 3 y 5 mm: sin polígonos inválidos, solapes ni huecos):
- **P250/L45 frente a la sección real exportada de Onshape**: desviación máxima de 0,013 mm y diferencia de área menor del 0,012 % en todas las piezas.
- **Resto de combinaciones**: solo se comprueba que la geometría sea coherente (contornos cerrados y el Ø que da la fórmula). **No están contrastadas con Onshape**, porque la API no devuelve geometría por configuración. Para darlas por buenas hacen falta sus DXF.

## Lo que NO está modelado (no hay datos suficientes)

- La chapa o registro inferior (las piezas de chapa de Onshape), los rebajes de los testeros (Boceto 5), el agujero de eje y la junta transversal de la tapa.
- La forma de los testeros es una aproximación: todo el contorno menos la pared exterior y el inserto. Se ha deducido de las vistas de Onshape, no del boceto.

## Desarrollo

```bash
npm install
npm run build      # fuente/src/*.js -> ../js/app.js
npm test           # geometría frente a Onshape, límites de 280 mm, gran formato (× 1,5, 280–380 mm) y recrecidos (áreas, aristas compartidas, precio, validación), acústica, persiana y viento (paridad con la página de viento) + DXF de las 7 combinaciones válidas
npm run test:termico   # batería de verificación del núcleo (9 casos) + 11 casos de referencia del cajón (con lámina, 2 placas, recrecidos y gran formato)
node pruebas/ifc.test.mjs pruebas/salida && python3 pruebas/ifc_validar.py pruebas/salida/*.ifc   # IFC (pip install ifcopenshell)
```

`pruebas/e2e_v2.cjs` es la prueba en navegador con Playwright. Cubre: 3 líneas (2 de catálogo y 1 personalizada), validación, térmica de una línea y de todas, edición, duplicar, borrar, DXF por línea y de todas, lámina acústica y placa de yeso sin cobrar, límite de 280 mm, gran formato (límites, Ø, tapa, DXF, térmica, línea) y recrecidos (precio, validación, DXF, térmica con malla < 1 %), persiana y viento (rollo que no cabe, paños, fuera de tabla, alternativa, enlace a la página de viento con los huecos, guardado en el .json), ventana 3D, BIM (IFC) de todas y de una línea, proyecto Aislantherm, apertura en Aislantherm v2, informe, impresión, persistencia, exportar e importar, y móvil. Necesita servidor HTTP con `Aislantherm v2.html`, `Análisis viento persianas.html` y `datos/persianas-viento.js` en la carpeta padre:

```bash
node pruebas/e2e_v2.cjs http://localhost:8765/presupuestador-cajon/index.html /tmp/salida
```

Además, `pruebas/volcar.mjs P L H` vuelca la geometría a JSON. Las piezas y las regiones de aire cubren exactamente el rectángulo P × H: se ha comprobado con shapely en 614 combinaciones personalizadas, sin solapes ni huecos. Con recrecidos cubren la envolvente (−recInt … P + recExt) × (H + recSup): 378 secciones comprobadas.

## Pago con tarjeta (Redsys)

- La tarjeta «Hacer el pedido» envía al Worker (`/api/order-cajon`) la configuración de cada línea, su importe, la entrega
  y los datos del cliente. Entrega sin portes: **envío gratuito a la provincia de Barcelona** (CP 08xxx) en pedidos de cajones
  desde 2.000 € sin IVA (`envioBarcelonaMinimo`, editable en el panel), o **recogida en taller**. Para otras provincias o
  pedidos menores, **consultar transporte**: no se paga online; se abre un email a info@aislantech.es con el resumen del pedido.
  Plazo de entrega del cajón: **2 semanas** desde la confirmación del pago (página del pedido, emails del Worker
  `PLAZO_CAJON` y condiciones de contratación, apartado 12).
- **El precio lo calcula el servidor** con este mismo código (`src/geometria.js`, `src/precio.js`, `src/dxf.js` y
  `config/tarifas.js`, empaquetados en `worker/cajon-precio.mjs`). Si el importe de la web no coincide, el pedido se rechaza.
  Tras cambiar el cálculo, la geometría o `config/tarifas.js` hay que ejecutar `node worker/cajon/empaquetar.mjs` y desplegar el Worker.
- El botón de pago solo se activa con todas las líneas válidas y los precios cargados del servidor.
- La firma Redsys va solo en el servidor; el pedido se confirma con la notificación de Redsys. Ver `worker/README.md`.
- Las líneas con **medidas personalizadas** se cobran igual que las de catálogo (con el recargo del panel): su geometría no está
  contrastada con el CAD, así que conviene revisarlas al recibir el pedido.
