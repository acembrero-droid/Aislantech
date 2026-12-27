# Tienda · fundas de EPS para premarco

Página pública `aislantech.es/fundas-premarco/`. Lee el catálogo de `GET /api/fundas` del Worker de pagos, que lo
publica la herramienta interna `presupuestador-premarco/` (botón **Poner a la venta**). El carrito se guarda en el
navegador; el pago va por `POST /api/order-fundas` (Redsys), que recalcula el importe con el bloque de precio de
`js/precio.js` (idéntico al del Worker; lo comprueba `node worker/test-fundas.mjs`).

## Ficha técnica (PDF)

Botón «Ficha técnica (PDF)» en cada referencia. `js/ficha.js` la genera en el navegador con jsPDF 2.5.1 (`js/vendor/`, licencia MIT)
y DejaVu Sans Condensed recortada a latín y griego (`fuentes/`, licencia libre de DejaVu) para Ψ, λ, θ y ≥. Página 1: datos,
sección, vista 3D y accesorios. Página 2: campo de temperaturas y resultados térmicos con y sin funda (campo `termico`).

## Huella de CO₂

Botón «Huella de CO₂ (sin y con funda)» en cada referencia (y «Huella de CO₂» en la herramienta interna). `js/co2.js` prepara
dos sistemas por metro lineal (premarco de acero sin funda, y con funda de EPS + fijaciones y escuadras de PETG), los deja en
`localStorage['aislantech.co2.importar']` y abre `../Calculadora de CO2.html?importar=1`, que los importa y los calcula.
- Acero: área del perfil × 7850 kg/m³. EPS: sección × densidad del material de la herramienta. PETG: gramos de cada pieza.
- Escuadras: 2 (premarco de 3 lados, el tipo por defecto de la calculadora). Tornillos no incluidos (< 1 % del acero).
- Factor del PETG en la calculadora: 5,85 kgCO₂e/kg (ACV de Prusa Research para filamento PETG virgen; límites del sistema no
  detallados por el fabricante). Sustituir por la DAP del proveedor de filamento cuando exista.
- Necesita el campo `co2` de la funda, que la herramienta guarda al ponerla a la venta: las publicadas antes no muestran el botón.

## Multiplicador (panel /admin/fundas)

`multiplicador` (por defecto 1) multiplica el precio de la barra, de los tornillos y de la manipulación, que ya llevan el
divisor del EPS: precio = coste ÷ divisor × multiplicador. Las escuadras y fijaciones (plástico, precio por gramo del panel de
distanciadores), la preparación del pedido y los portes no cambian. Lo aplican el Worker (tienda y pedidos) y la herramienta.
