# Tienda · fundas de EPS para premarco

Página pública `aislantech.es/fundas-premarco/`. Lee el catálogo de `GET /api/fundas` del Worker de pagos, que lo
publica la herramienta interna `presupuestador-premarco/` (botón **Poner a la venta**). El carrito se guarda en el
navegador; el pago va por `POST /api/order-fundas` (Redsys), que recalcula el importe con el bloque de precio de
`js/precio.js` (idéntico al del Worker; lo comprueba `node worker/test-fundas.mjs`).
