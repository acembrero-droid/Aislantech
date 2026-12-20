// Datos compartidos de viento en persianas. Los usan «Análisis viento persianas.html» y el presupuestador
// del cajón túnel (presupuestador-cajon/), para que las dos páginas calculen con las mismas tablas.
// Script clásico: define globalThis.AISLANTECH_VIENTO. Cambia aquí cualquier valor y valdrá para las dos.
//
// · CTE DB-SE-AE, Anejo D: parámetros k, L, Z del coeficiente de exposición por grado de aspereza (tabla D.2)
//   y velocidad básica por zona (Figura D.1: A 26 m/s, B 27 m/s, C 29 m/s).
// · Cp = 0,18: coeficiente de presión neta para persianas a ≤ 0,5 m de la ventana (UNE-EN 13659 + Manual ASEFAVE,
//   según la página de viento; pendiente de contrastar con el texto de la norma).
// · CLASES: presión mínima (Pa) de cada clase de viento, tal como las usa la página de viento (pendiente de contrastar).
// · ZONA_PROVINCIA: zona por provincia según su capital o ciudad de referencia (buscador por municipio de
//   normatia.com, dic. 2026). No es el mapa oficial: cerca de un límite entre zonas hay que comprobar la Figura D.1.
// · SISTEMAS: lamas con su cobertura (mm), k del enrollamiento (Ø = √(eje² + k · alto)) y ancho máximo por paño
//   (mm) para cada clase de viento a los altos de persiana ensayados (1450 y 2250 mm).
(function (g) {
  g.AISLANTECH_VIENTO = {
    version: '2026-12-20',
    CTE_PARAMS: {
      "I": { k: 0.156, L: 0.003, Z: 1.0 },
      "II": { k: 0.17,  L: 0.01,  Z: 1.0 },
      "III": { k: 0.19, L: 0.05,  Z: 2.0 },
      "IV": { k: 0.22, L: 0.3,   Z: 5.0 },
      "V": { k: 0.24, L: 1.0,   Z: 10.0 }
    },
    CP_PERSIANA: 0.18,
    ALTURA_PLANTA: 3,
    VB_ZONA: { A: 26, B: 27, C: 29 },
    CLASES: [['V6', 600], ['V5', 400], ['V4', 250], ['V3', 150], ['V2', 100]],
    EJES: [40, 60, 80],
    ZONA_PROVINCIA: {   // código ISO 3166-2:ES → [zona, provincia, ciudad de referencia]
      'ES-C':  ['C', 'A Coruña', 'A Coruña'],            'ES-O':  ['C', 'Asturias', 'Oviedo y Gijón'],
      'ES-S':  ['C', 'Cantabria', 'Santander'],          'ES-BI': ['C', 'Bizkaia', 'Bilbao'],
      'ES-SS': ['C', 'Gipuzkoa', 'Donostia/San Sebastián'], 'ES-VI': ['C', 'Araba/Álava', 'Vitoria-Gasteiz'],
      'ES-NA': ['C', 'Navarra', 'Pamplona'],             'ES-B':  ['C', 'Barcelona', 'Barcelona y L\'Hospitalet'],
      'ES-T':  ['C', 'Tarragona', 'Tarragona'],          'ES-L':  ['C', 'Lleida', 'Lleida'],
      'ES-PM': ['C', 'Illes Balears', 'Palma'],          'ES-GC': ['C', 'Las Palmas', 'Las Palmas de Gran Canaria'],
      'ES-TF': ['C', 'Santa Cruz de Tenerife', 'Santa Cruz de Tenerife'],
      'ES-PO': ['B', 'Pontevedra', 'Vigo'],              'ES-Z':  ['B', 'Zaragoza', 'Zaragoza'],
      'ES-LO': ['B', 'La Rioja', 'Logroño'],             'ES-BU': ['B', 'Burgos', 'Burgos'],
      'ES-MU': ['B', 'Murcia', 'Murcia'],                'ES-A':  ['B', 'Alicante', 'Alicante'],
      'ES-H':  ['B', 'Huelva', 'Huelva'],
      'ES-M':  ['A', 'Madrid', 'Madrid'],                'ES-V':  ['A', 'Valencia', 'València'],
      'ES-CS': ['A', 'Castellón', 'Castellón de la Plana'], 'ES-SE': ['A', 'Sevilla', 'Sevilla'],
      'ES-CO': ['A', 'Córdoba', 'Córdoba'],              'ES-MA': ['A', 'Málaga', 'Málaga'],
      'ES-AL': ['A', 'Almería', 'Almería'],              'ES-GR': ['A', 'Granada', 'Granada'],
      'ES-VA': ['A', 'Valladolid', 'Valladolid'],
    },
    UNIPROVINCIAL: { 'ES-MD': 'ES-M', 'ES-AS': 'ES-O', 'ES-CB': 'ES-S', 'ES-NC': 'ES-NA', 'ES-RI': 'ES-LO', 'ES-MC': 'ES-MU', 'ES-IB': 'ES-PM' },
    PROVINCIA_POR_NOMBRE: {
      'a coruna': 'ES-C', 'la coruna': 'ES-C', 'asturias': 'ES-O', 'cantabria': 'ES-S', 'bizkaia': 'ES-BI', 'vizcaya': 'ES-BI',
      'gipuzkoa': 'ES-SS', 'guipuzcoa': 'ES-SS', 'araba/alava': 'ES-VI', 'alava': 'ES-VI', 'araba': 'ES-VI', 'navarra': 'ES-NA', 'nafarroa': 'ES-NA',
      'barcelona': 'ES-B', 'tarragona': 'ES-T', 'lleida': 'ES-L', 'lerida': 'ES-L', 'illes balears': 'ES-PM', 'islas baleares': 'ES-PM',
      'las palmas': 'ES-GC', 'santa cruz de tenerife': 'ES-TF', 'pontevedra': 'ES-PO', 'zaragoza': 'ES-Z', 'la rioja': 'ES-LO', 'burgos': 'ES-BU',
      'murcia': 'ES-MU', 'alicante': 'ES-A', 'alacant': 'ES-A', 'alicante/alacant': 'ES-A', 'huelva': 'ES-H', 'madrid': 'ES-M',
      'valencia': 'ES-V', 'valencia/valencia': 'ES-V', 'castellon': 'ES-CS', 'castello': 'ES-CS', 'castellon/castello': 'ES-CS', 'sevilla': 'ES-SE',
      'cordoba': 'ES-CO', 'malaga': 'ES-MA', 'almeria': 'ES-AL', 'granada': 'ES-GR', 'valladolid': 'ES-VA',
    },
    SISTEMAS: {
      "CONF-39-A": { tipo: 'PUR', cobertura: 39, k: 10.0, densidad: "DN",
          viento: { 2250: { V2: 2600, V3: 2200, V4: 1850, V5: 1500, V6: 1300 },
                    1450: { V2: 3500, V3: 2900, V4: 2300, V5: 1850, V6: 1550 } } },
      "CONF-43-B-DN": { tipo: 'PUR', cobertura: 43, k: 10.0, densidad: "DN",
          viento: { 2250: { V2: 3250, V3: 2700, V4: 2200, V5: 1800, V6: 1500 },
                    1450: { V2: 3750, V3: 3100, V4: 2400, V5: 1950, V6: 1600 } } },
      "CONF-43-B-AD": { tipo: 'PUR', cobertura: 43, k: 10.0, densidad: "AD",
          viento: { 2250: { V2: 3330, V3: 2700, V4: 2220, V5: 1860, V6: 1600 } } },
      "CONF-45-C-DN": { tipo: 'PUR', cobertura: 45, k: 10.0, densidad: "DN",
          viento: { 2250: { V2: 2650, V3: 2200, V4: 1800, V5: 1500, V6: 1250 },
                    1450: { V2: 2750, V3: 2300, V4: 1850, V5: 1500, V6: 1250 } } },
      "CONF-45-C-AD": { tipo: 'PUR', cobertura: 45, k: 10.0, densidad: "AD",
          viento: { 2250: { V2: 2750, V3: 2310, V4: 1850, V5: 1510, V6: 1270 } } },
      "CONF-45-D": { tipo: 'PUR', cobertura: 45, k: 17.0, densidad: "DN",
          viento: { 2250: { V2: 3800, V3: 3100, V4: 2400, V5: 1900, V6: 1550 },
                    1450: { V2: 4600, V3: 3700, V4: 2750, V5: 2100, V6: 1700 } } },
      "CONF-45-E-DN": { tipo: 'PUR', cobertura: 45, k: 13.0, densidad: "DN",
          viento: { 2250: { V2: 3100, V3: 2600, V4: 2050, V5: 1650, V6: 1350 },
                    1450: { V2: 3700, V3: 3000, V4: 2300, V5: 1800, V6: 1450 } } },
      "CONF-45-E-AD": { tipo: 'PUR', cobertura: 45, k: 13.0, densidad: "AD",
          viento: { 2250: { V2: 3270, V3: 2710, V4: 2110, V5: 1670, V6: 1360 } } },
      "CONF-50-F-DN": { tipo: 'PUR', cobertura: 50, k: 14.0, densidad: "DN",
          viento: { 2250: { V2: 3840, V3: 3270, V4: 2670, V5: 2210, V6: 1880 },
                    1450: { V2: 3880, V3: 3320, V4: 2730, V5: 2270, V6: 1950 } } },
      "CONF-50-F-AD": { tipo: 'PUR', cobertura: 50, k: 14.0, densidad: "AD",
          viento: { 2250: { V2: 4070, V3: 3410, V4: 2720, V5: 2210, V6: 1880 } } },
      "CONF-55-G": { tipo: 'PUR', cobertura: 55, k: 19.0, densidad: "DN",
          viento: { 2250: { V2: 5500, V3: 4500, V4: 3500, V5: 2800, V6: 2300 },
                    1450: { V2: 6000, V3: 4900, V4: 3800, V5: 3000, V6: 2400 } } },

      "EXTR-40-A": { tipo: 'EX', cobertura: 40, k: 12.0, densidad: "EX",
          viento: { 2250: { V2: 5200, V3: 4500, V4: 3800, V5: 3300, V6: 2900 },
                    1450: { V2: 6000, V3: 5200, V4: 4400, V5: 3800, V6: 3400 } } },
      "EXTR-60-B": { tipo: 'EX', cobertura: 60, k: 22.0, densidad: "EX",
          viento: { 2250: { V2: 6500, V3: 5600, V4: 4800, V5: 4300, V6: 4000 },
                    1450: { V2: 7500, V3: 6500, V4: 5500, V5: 5000, V6: 4600 } } },
      "EXTR-39-C": { tipo: 'EX', cobertura: 41, k: 12.0, densidad: "EX",
          viento: { 2250: { V2: 5000, V3: 4300, V4: 3700, V5: 3200, V6: 2900 },
                    1450: { V2: 5800, V3: 5000, V4: 4300, V5: 3700, V6: 3400 } } },
      "EXTR-45-D": { tipo: 'EX', cobertura: 46, k: 15.0, densidad: "EX",
          viento: { 2250: { V2: 5400, V3: 4600, V4: 3900, V5: 3300, V6: 2860 },
                    1450: { V2: 6200, V3: 5300, V4: 4500, V5: 3900, V6: 3300 } } },
      "EXTR-73-E": { tipo: 'EX', cobertura: 73, k: 28.0, densidad: "EX",
          viento: { 2250: { V2: 7000, V3: 6000, V4: 5200, V5: 4700, V6: 4300 },
                    1450: { V2: 8000, V3: 6900, V4: 6000, V5: 5400, V6: 5000 } } },
      "EXTR-43-F": { tipo: 'EX', cobertura: 43, k: 14.0, densidad: "EX",
          viento: { 2250: { V2: 5200, V3: 4500, V4: 3800, V5: 3300, V6: 3000 },
                    1450: { V2: 6000, V3: 5200, V4: 4400, V5: 3800, V6: 3400 } } }
    },
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
