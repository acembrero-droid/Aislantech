# Presupuestador · funda de EPS para premarco metálico

Misma arquitectura que `presupuestador-cajon/`. Los módulos ES están en `src/` y se empaquetan con esbuild en `../js/app.js`. Los precios están en `../config/tarifas.js`, que se edita sin recompilar.

```
npm install
npm run build          # ../js/app.js + ?v=hash en index.html
npm test               # geometría, plan de corte, accesorios (STL cerrados)
npm run test:termico   # con y sin funda con el núcleo Aislantherm v2
node pruebas/e2e.cjs [perfil.dxf]   # Playwright; antes: python3 -m http.server 8765 en la raíz del repo
```

## Qué hace
- **Perfil.** Se elige del catálogo (COR-1710, del documento Onshape «easyframe») o se sube un DXF. El lector entiende LWPOLYLINE con bulges, POLYLINE, LINE, ARC, CIRCLE, ELLIPSE y SPLINE, y encadena los tramos abiertos. El cliente indica qué cara del dibujo da al interior y cuál a la carpintería. Los perfiles subidos se guardan en el navegador y viajan dentro del presupuesto `.json`. El enlace con `#hash` no los lleva.
- **Funda.** Es el rectángulo [0, P] × [0, H + e] menos el perfil engordado con la holgura. Queda abierta por la cara interior y por la de la carpintería. Los huecos abiertos del perfil (bajo la aleta) salen como rellenos sueltos y son opcionales.
- **Barras.** Las barras son de 2 m. Las piezas van a inglete y su longitud se mide en la arista de obra (lado + 2e). El plan de corte usa First Fit Decreasing con 3 mm de corte. Las piezas más largas que la barra se dividen en empalmes.
- **Accesorios impresos.** Todos usan una banda en L que abraza las caras de obra y exterior.
  - Escuadra: 4 por hueco, o 2 si tiene 3 lados.
  - Fijación lateral: lleva una pestaña sobre la cara interior del muro, a 150 mm de los extremos y cada ≤ 500 mm.
  - Se descargan como STL binario en su orientación de impresión.
  - **La geometría de los accesorios es una propuesta y hay que validarla con producción.**
- **Térmica.** Usa el mismo núcleo y el mismo Worker que el cajón: `import` de `presupuestador-cajon/fuente/src/termico.js`, así que el núcleo verificado es uno solo.
  - Modelo: premarco + funda + muro homogéneo de referencia de 250 mm, con una franja de 300 mm y corte adiabático.
  - La carpintería no se modela: su plano de apoyo es adiabático.
  - Ψ = L2D − U_muro · l (psiRefs del núcleo). Es un valor **comparativo** con y sin funda, no el Ψ de instalación de la norma.
  - fRsi con Rsi 0,25 en todas las caras interiores.
- **Presupuesto.** Multilínea, con IVA, impresión, JSON, DXF de las secciones y envío a Aislantherm v2 (con y sin funda, con la referencia Ψ cargada). `?modo=interno` muestra el desglose de costes.

## Malla
El acero mide 1 mm y la comprobación de malla del núcleo (res/2, celda > 1 mm) rompe su continuidad: da diferencias falsas del 27 %, así que está desactivada. Estudio con el COR-1710: entre res 400 y 1200, L2D varía ±1 % y fRsi ±0,01. Se usa res 450 (≈ 6 s por caso).

## Resultados de referencia (COR-1710, EPS-G λ 0,031, muro λ 0,15)
| Caso | Ψ W/(m·K) | fRsi |
|---|---|---|
| sin funda | 0,256 | 0,29 |
| P 56, e 20 | 0,088 | 0,637 |
| P 56, e 40 | 0,088 | 0,633 |
| P 76, e 20 | 0,058 | 0,742 |

El punto crítico es la esquina entre la aleta del premarco y la cara interior del muro. Más grosor en la cara de obra no lo mejora; **más recubrimiento exterior sí**.

## Pendiente
- Endpoint de precios en el Worker (`servidorPrecios` vacío).
- IFC/BIM, que el cajón sí tiene.
- Validar con producción las escuadras y las fijaciones.
- Confirmar la orientación de montaje del COR-1710.
