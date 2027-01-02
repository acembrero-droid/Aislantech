# Serie «Presupuestador de cajón túnel» · 10 vídeos de menos de 30 s

Un vídeo por apartado, grabado sobre la web publicada (aislantech.es/presupuestador-cajon), en formato 4:5 (1080 × 1350), 30 fps, sin audio, con rótulos en castellano. Mismo escenario visual que el vídeo de LinkedIn (`../escenario_cajon.html`), con portada «n/10» y cierre «Siguiente: …».

| # | Vídeo | Qué enseña |
|---|-------|-----------|
| 1 | Medidas del hueco | ancho, alto, apoyos → longitud total; el 3D se actualiza |
| 2 | Sección del cajón | catálogo (alto = profundidad, L, Ø cámara), gran formato 280–380 mm, salida de la persiana por fuera / por dentro con apoyos de OSB |
| 3 | Material y comportamiento térmico | EPS, placa de yeso, cálculo U / fRsi con Aislantherm v2, campo de temperaturas, informe |
| 4 | Persiana y viento | sistema de lama y eje (cabe el rollo), clase de viento UNE-EN 13659 con acción CTE, persiana en el 3D |
| 5 | Fijación a la obra y flecha | marco, revoco, cartelas; sin cartelas no cumple, con las necesarias sí; detalle 3D de la cartela montada y despiezada |
| 6 | Atenuación acústica | Dn,e,A estimado; lámina 5 mm; placa de yeso acústica |
| 7 | Modelo 3D | girar, corte de sección, simulación de viento y peso |
| 8 | Presupuesto por líneas | cantidad y referencia, varias ventanas, columna Acústica · CO₂, imprimir / guardar / abrir |
| 9 | Montaje, DXF, BIM y CO₂ | guía de montaje de 8 pasos (imprimible), documentos DXF e IFC4, huella A1-A3 en la Calculadora de CO₂ |
| 10 | Pedido online | entrega (envío gratis prov. Barcelona ≥ 2.000 €, taller, consultar), datos, condiciones; **no se paga** |

Aparte de la serie, el vídeo 11 («Nota técnica · Flecha, inercia y viento», ~60 s) ilustra un post técnico: luz, marco de la ventana, presión de viento, cartelas y deformada 3D. Se monta con `python3 serie/montar_serie.py fotogramas/v11 v11.mp4 60`.

## Cómo se generan

```bash
# wdev: fichero con la URL *.workers.dev del Worker (pagos.aislantech.es se redirige ahí)
node serie/grabar_serie.cjs wdev fotogramas/v3 3      # graba el vídeo 3 (fotogramas + tiempos.json)
python3 serie/montar_serie.py fotogramas/v3 v3.mp4    # monta: quita la espera del cálculo térmico y ajusta a ≤ 29 s
```

- El montaje deja portada y cierre a velocidad real y, si hace falta, acelera solo la parte central (máx. × 1,6).
- `escenario.html` es el escenario del vídeo de LinkedIn con estilos extra para la portada de serie (`.serie`, `.num`, `.sig`).
- En el vídeo 10 se rellenan datos ficticios («Construcciones Ejemplo», obra@ejemplo.com) y el cursor solo se posa sobre «Pagar con tarjeta»: nunca se pulsa.
- El screencast solo emite fotogramas cuando cambia la imagen: el montaje conserva el último fotograma de cada tramo cortado.
- Lección aprendida: no usar `frame.click()` de Playwright antes de grabar; desplaza el contenedor del escenario (overflow hidden) y descuadra cámara y clics. Usar `evaluate` y poner los scroll a cero.
