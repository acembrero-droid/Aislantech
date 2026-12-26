# Tienda · fundas de EPS para premarco

Página pública `aislantech.es/fundas-premarco/`. Lee el catálogo de `GET /api/fundas` del Worker de pagos, que lo
publica la herramienta interna `presupuestador-premarco/` (botón **Poner a la venta**). El carrito se guarda en el
navegador; el pago va por `POST /api/order-fundas` (Redsys), que recalcula el importe con el bloque de precio de
`js/precio.js` (idéntico al del Worker; lo comprueba `node worker/test-fundas.mjs`).

## Ficha técnica (PDF)

Botón «Ficha técnica (PDF)» en cada referencia. `js/ficha.js` la genera en el navegador con jsPDF 2.5.1 (`js/vendor/`, licencia MIT)
y DejaVu Sans Condensed recortada a latín y griego (`fuentes/`, licencia libre de DejaVu) para Ψ, λ, θ y ≥. Página 1: datos,
sección, vista 3D y accesorios. Página 2: campo de temperaturas y resultados térmicos con y sin funda (campo `termico`).
