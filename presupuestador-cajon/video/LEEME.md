# Vídeo de LinkedIn del presupuestador de cajón túnel

Guiones con los que se grabó `cajon_tunel_linkedin.mp4`: 64 s, 1080 × 1350 (4:5), sin audio, 9 pasos.
Graban la web real (aislantech.es/presupuestador-cajon) con Playwright y la montan con ffmpeg.

## Archivos

| Archivo | Qué hace |
|---|---|
| `escenario_cajon.html` | Plantilla del vídeo: rótulo (paso, título, subtítulo), ventana de navegador, pie con logo, cursor y tarjetas de portada y cierre. |
| `grabar_cajon.cjs` | Graba la web dentro del escenario: escribe medidas, elige sección, lámina y placa acústica, calcula el térmico, viento, 3D, añade la línea y rellena el pedido (sin pagar). Guarda fotogramas y marcas de tiempo. |
| `descargar.cjs` | Descarga de la web el DXF y el IFC de la misma configuración del vídeo y muestra U, fRsi, atenuación y precio. |
| `extraer_datos.py` | Convierte ese DXF e IFC en los datos del visor (`bim/dxf.json`, `bim/ifc_mallas.json`) e imprime las propiedades del IFC. |
| `visor.html`, `visor.js` | Escena 8/9 «Plano DXF y modelo BIM»: el DXF por capas y el IFC en 3D con árbol y propiedades. |
| `visor_grabar.cjs` | Renderiza la escena del visor fotograma a fotograma a 30 fps. |
| `montar.py` | Monta el MP4: quita la espera del cálculo térmico, acelera la parte central, inserta la escena DXF/BIM y mantiene el cierre. |
| `bim/` | DXF e IFC usados en la versión actual y sus datos convertidos. |

## Cómo regenerarlo

Los comandos se ejecutan desde esta carpeta (`presupuestador-cajon/video`). Se necesitan Node con Playwright y Chromium, Python 3 con `ezdxf`, `ifcopenshell` y `Pillow`, y `ffmpeg`.
`wdev` es un archivo de texto con la URL workers.dev del Worker de pagos: el grabador la usa en lugar de pagos.aislantech.es.

```bash
node descargar.cjs ruta/a/wdev "$PWD/bim"
```

```bash
python3 extraer_datos.py
```

```bash
node grabar_cajon.cjs ruta/a/wdev "$PWD/fc"
```

```bash
node visor_grabar.cjs "$PWD/vz" 1.5
```

```bash
python3 montar.py 2.8
```

## Qué revisar si cambia algo

- **Propiedades del visor:** las cifras del panel IFC (U, fRsi, precio, lámina y placa) están escritas a mano en `visor.js`, en `PROPS` y `TREE`. Si cambian la tarifa, el λ de la lámina o la configuración, actualízalas con lo que imprime `extraer_datos.py`.
- **three.js:** `visor_grabar.cjs` usa el three.js de `../fuente/node_modules`, así que antes hay que ejecutar `npm install` en `presupuestador-cajon/fuente`.
- **Tramos acelerados:** en `montar.py`, `TRAMOS` son instantes del vídeo final medidos sobre la grabación actual (3D ×2, presupuesto y pedido ×1,3). Si cambia la grabación, hay que medirlos de nuevo.
- **Datos de ejemplo:** el cliente que se teclea es ficticio («Construcciones Ejemplo», obra@ejemplo.com). El grabador nunca pulsa «Pagar con tarjeta».
