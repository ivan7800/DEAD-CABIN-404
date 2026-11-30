# QA — Arte premium 3.3 (29-11-2026)

- Inicio: `e9ebf4ec33b45e60840e02d420cb5333b0d1edb4` en `main`.
- Cuatro atlas WebP originales, 16 composiciones de sala, ocho de capítulo, ocho personajes/criaturas y tres retratos. Las 25 casillas comparten composición cuando tienen el mismo tipo; el nombre, posición y estados siguen siendo propios. El atlas de criaturas se conserva como fuente; ocho recortes individuales de 160 × 320 se usan en ejecución.
- HTML autónomo incrusta tres atlas y los ocho sprites; PWA los precarga. No cambió `js/engine.js` ni el guardado v4.
- Las 24 cartas de acontecimiento conservan sus ilustraciones vectoriales originales y texto accesible.
- Chromium local no arranca por el binario `/usr/lib/chromium/chromium` ausente. En Pages se detectó una casilla sin imagen por un recorte SVG con coordenadas negativas; se corrigió con ventanas SVG positivas. Las capturas siguientes mostraron que las fichas mezclaban siluetas por reglas CSS antiguas. Se sustituyó ese recorte por ocho sprites individuales. En Pages, con `premium-atlases-33g.js`, se capturaron el prólogo, el tablero con Entrada y la ficha de Alex: la ficha muestra una sola silueta. También se observó el retrato y la carta en espera. Pendientes: prueba física de móvil y recorrido completo de la campaña.

---

# QA — Arte 3.2 (29-11-2026)

- SHA inicial de `main`: `5a0ee7290ed1925629e48b61e0aef374c0b50155`.
- Los 25 mosaicos se renderizaron en una lámina SVG reproducible mediante Node e Inkscape y se inspeccionaron a 180 píxeles por casilla.
- Chromium local no arranca: el lanzador `/usr/bin/chromium` apunta a `/usr/lib/chromium/chromium`, inexistente. La página publicada sí se inspeccionó en Chromium de escritorio: prólogo, tablero, retrato, sala ampliada y carta inicial. Se confirmó la carga de `pixel-art-32a.js` tras la segunda publicación.
- Quedan pendientes capturas de móvil, cartas reveladas, encuentros, finales, Safari físico y lector de pantalla.
- Los 24 motivos originales de carta y los componentes de texto siguen siendo vectoriales para conservar su lectura.
- Motor y formato de guardado v4 sin cambios.

---

# QA — Pulido visual 3.1 (29-11-2026)

## Comprobaciones de este cambio

- Página publicada inspeccionada en Chromium de escritorio a 1363 × 1023 px: pantalla de introducción y tablero inicial. Se observaron el encabezado, el marco del tablero, casillas desconocidas, panel del superviviente y jerarquía de acciones.
- `npm test`: 112/112 pruebas superadas.
- `npm run build:single`: HTML autónomo regenerado.
- `python3 tests/test_launcher.py`: servidor local responde correctamente.
- `git diff --check`: limpio.
- No se modificaron `js/engine.js`, la versión de partida ni su esquema; se conserva el guardado v4.

## Límites de revisión visual

- La revisión humana automatizada se realizó en Chromium de escritorio. No se comprobó iPhone Safari, Steam Deck, lector de pantalla ni hardware físico.
- No se pudo ejecutar `tests/browser_smoke.py` en este entorno de shell porque falta el binario Chromium (`/usr/lib/chromium/chromium`). La inspección del sitio publicado se hizo en el navegador separado.
- La campaña no se completó manualmente de principio a fin; CI cubre pruebas automatizadas, no una partida humana completa.

---

# QA v2.8 — Balance y campañas encadenadas

## Evidencia reproducible

- `npm test`: 83/83 pruebas Node superadas.
- `python3 tests/test_launcher.py`: correcto en el entorno disponible.
- `python3 tests/browser_smoke.py` y `python3 tests/edition23_browser.py`: correctos en Chromium emulado (escritorio y 320/390px), sin excepciones observadas.
- `node scripts/audit-chain.js --write`: 108 campañas simuladas con 505 episodios, 27 campañas completas, 0 acciones inválidas. Historia: 22/36, Normal: 5/36, Pesadilla: 0/36.
- Comparación con v2.7, mismas semillas: también 27/108 completas. El ajuste de defensa es táctico y verificable, pero **no mejora el porcentaje global de victorias del agente de prueba**.
- `npm run build:single`: correcto.

## Cambios de jugabilidad

- Defender evita la pérdida de una unidad de oscuridad asociada al pulso del Corazón y reduce la pérdida de cordura.
- En dificultad Pesadilla, al invocar al Corazón, se obtiene un talismán de emergencia exactamente una vez.
- No se cambia `VERSION` de las partidas; se conserva el guardado v4.

## Reservas

La simulación es heurística: no son jugadores reales ni demuestra que la campaña sea divertida o justa. Pesadilla continúa sin victorias en 36 campañas encadenadas; se necesita rediseñar decisiones y playtests humanos. No se ha probado físicamente en iPhone, Steam Deck ni con tecnologías asistivas reales.

---

### QA v2.5
- Prueba de ocho decisiones especiales y sus alternativas prudentes.
- Protección de tormenta de un solo uso.
- Compatibilidad con guardados JSON v4.
- Comprobación de interfaz, precarga offline y HTML independiente.

## v2.4 · Verificación local (29-10-2026)

- `npm test`: 65/65 superadas.
- `python tests/browser_smoke.py`: Chromium escritorio, móvil 390/320px, sin errores JS observados.
- `npm run build:single`: HTML independiente generado.
- Ocho informes tácticos de capítulo, recompensas episódicas en capítulos 1/6/7.
- Partidas: VERSION=4, sin alteración del esquema de persistencia.
- Pendientes: partidas humanas completas, Safari real, Steam Deck, validación de balance v2.4.

# QA de DEAD CABIN 404 v2.3 (29-10-2026)

**Alcance:** pruebas automatizadas reproducibles en el entorno, sin afirmar experiencia humana certificada.

| Prueba | Resultado |
|---|---|
| `npm test` | 60/60 correctas |
| Casos corruptos de estado v4 | 100/100 rechazados; compatibilidad del v4 antiguo preservada |
| `python3 tests/browser_smoke.py` | Aprobado Chromium con rutas existentes |
| `python3 tests/edition23_browser.py` | Aprobado Chromium 390/320 px, panel móvil, importación corrupta sin reemplazo, importación válida y persistencia |
| `python3 tests/test_launcher.py` | Aprobado; rutas de servidor local |
| `npm run build:single` | Generado HTML independiente |
| `node scripts/audit-balance-1152.js` | 1.152 simulaciones, 761 victorias, 0 acciones rechazadas |

La comparación base auditada v2.2 dio 735/1.152 con la misma estrategia y semillas. No es una tasa de victoria humana: requiere pruebas de balance con varios niveles de habilidad. El capítulo 8 continúa siendo exigente (19/48 Supervivencia y 7/48 Pesadilla con esta estrategia).

**Limitaciones:** no se han ejecutado partidas humanas de los ocho capítulos, pruebas de lector de pantalla, WCAG AA formal, iPhone Safari real, Steam Deck, dispositivos Linux/Windows físicos ni pruebas PWA offline de extremo a extremo sobre HTTPS.

---

## QA v2.2 archivada

# QA — DEAD CABIN 404 v2.2 · Evidencia reproducible

## Comprobaciones ejecutadas

| Área | Prueba | Resultado |
|---|---|---|
| Motor, reglas y UI estática | `npm test` | **55/55** |
| Regresión motor | 100 simulaciones de secuencias aleatorias, ocho rutas sintéticas de victoria, validación de estado | Aprobado |
| Dos jefes y fases | Tests sobre barrido, radio de pulso, Defensa, fase II, exposición, compatibilidad de guardados | Aprobado |
| Capítulo 5 | Dos salas de objetivo malditas y purificación comprobada | Aprobado |
| Cartas | 24 SVG específicos, efectos/categorías y filtro Chromium | Aprobado |
| Chromium escritorio | `python3 tests/browser_smoke.py`: acciones, cartas, capítulo, tutorial, combate, final, jefes y exportar/importar JSON | Aprobado |
| Chromium móvil emulado | Pantalla táctil 390 px y 320 px, sin desbordamiento horizontal; acciones rápidas | Aprobado |
| Consola JS | `pageerror` de Playwright en rutas probadas | 0 errores observados |
| Lanzadores | `python3 tests/test_launcher.py` | Servidor local HTTP correcto |
| HTML autónomo | `npm run build:single` | Generado y comprobada presencia de recursos |
| Galería | `python3 tests/test_gallery.py` | 24 cartas y filtros correctos |
| 192 partidas heurísticas | `node scripts/balance-sim.js`: 8 capítulos × 3 dificultades × 8 semillas; acciones despachadas al motor sin forzar victoria | 192 estados finales válidos, **0 acciones rechazadas** |
| PWA | `sw.js` con caché `dead-cabin-404-v2-2-0`, network-first de navegación, caché offline, test estático | Aprobado estáticamente |

## Resultado orientativo de las 192 simulaciones

La estrategia programada explora y prioriza objetivos, cura heridas, usa recursos y combate según una regla sencilla, **sin conocimiento futuro del RNG**. No representa cómo jugaría una persona experta.

| Capítulo | Historia | Supervivencia | Pesadilla |
|---|---:|---:|---:|
| 1 · El libro | 8/8 | 8/8 | 3/8 |
| 2 · Tormenta | 8/8 | 6/8 | 2/8 |
| 3 · Cazadores | 7/8 | 3/8 | 0/8 |
| 4 · Guardián | 7/8 | 5/8 | 3/8 |
| 5 · Casa imposible | 8/8 | 5/8 | 0/8 |
| 6 · Silencio | 7/8 | 4/8 | 2/8 |
| 7 · Cuatro nombres | 7/8 | 4/8 | 1/8 |
| 8 · Corazón | 7/8 | 2/8 | 0/8 |

**Interpretación:** los capítulos 3 y 8 y la dificultad Pesadilla siguen siendo especialmente duros para esta estrategia. Se necesitan muestras más amplias, varios perfiles de juego y datos de jugadores para medir el balance real. No se ha declarado el juego 9,5/10 ni «totalmente terminado».

## Pendientes antes de certificar experiencia completa

- Sesiones jugadas humanas completas de los ocho capítulos, incluyendo muerte y carga, sin instrumentos de QA.
- Safari en iPhone real, Steam Deck, Linux Mint y Windows reales; Chromium emulado no certifica estos dispositivos.
- WCAG y lector de pantalla: test formal de contraste, tabulación en modales, lectura de cartas y teclado asistivo.
- Rendimiento y consumo sostenido en móviles modestos y PWA instalada con conectividad variable.
- Equilibrio con jugadores reales en las tres dificultades; revisar especialmente capítulo 8 y Pesadilla.
- Auditoría de seguridad, restauración de datos y pruebas de regresión tras cada cambio.

**Veredicto técnico:** candidato estable para publicación y pruebas externas, sin garantía de experiencia perfecta ni certificación de accesibilidad.

## Validación v2.6 (29 octubre 2026)

- `npm test`: 76/76 superadas. Se verificaron 16 variantes de final (8 capítulos × 2 decisiones), las restricciones de ESCAPAR, legados para siete capítulos y compatibilidad con partidas v4 sin el nuevo campo opcional.
- `npm run build:single`: genera el HTML independiente correctamente.
- `python tests/browser_smoke.py`: PASS escritorio y emulación táctil 390/320 px; final del capítulo 1, campaña, movimiento, d6, cartas, guardados, jefe, importación y ausencia de errores JavaScript observados.
- **No se han probado en dispositivo físico** Safari iPhone, Steam Deck ni sesiones humanas completas de ocho capítulos. Tampoco se acredita una puntuación de 9,5/10.
- Entrega local candidata; no se modifica `main` ni GitHub Pages.
