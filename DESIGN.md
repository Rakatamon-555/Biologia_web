# Guía de diseño — YAGUARÍ

Documento breve para futuras ediciones. Resume las decisiones de marca que deben conservarse y las reglas anti-slop que ya se aplicaron. Si un detector automático (p. ej. Impeccable) marca algo de la sección «Decisiones de marca intencionales», es esperado: no lo "corrijas" sin pedirlo.

## Paleta oficial

| Token | Hex | Uso |
| --- | --- | --- |
| `--jungle` | `#183D2B` | Verde selva: fondos oscuros, texto principal sobre claro |
| `--forest` | `#315B3B` | Verde bosque: gradientes y estados hover |
| `--beige` | `#E8DCC3` | Beige: superficies, marcos y paneles claros |
| `--gold` | `#C99A45` | Dorado: acentos, íconos y detalles decorativos |
| `--earth` | `#795438` | Marrón tierra: texto secundario sobre crema/beige |
| `--cream` | `#F7F3E9` | Crema: fondo principal claro y texto sobre oscuro |

Tokens de contraste añadidos (no cambiar por el dorado base en texto):

- `--gold-ink: #7F5A1B` — texto dorado sobre fondos claros (≥ 4.5:1).
- `--gold-display: #866018` — texto dorado grande tipo display sobre claro/beige (≥ 3:1; ≥ 4.5:1 sobre crema).
- `--gold-bright: #F0D19A` — texto e íconos dorados sobre fondos oscuros (≥ 4.5:1).

## Decisiones de marca intencionales

- **Display serif itálica** (`italic-serif-display`): los `<em>` dentro de `.display` usan Fraunces en itálica. Es la voz tipográfica de la marca.
- **Kickers numerados** (`kicker-above-heading`): número en monoespaciada + etiqueta en versalitas sobre cada titular de sección (`01`, `02`, …).
- **Paleta crema/selva** (`cream-palette`): alternancia de secciones claras (crema/beige) y oscuras (selva/bosque). No sustituir por blanco puro ni por paletas ajenas.
- **Chip del hero** (`hero-eyebrow-chip`): la etiqueta superior de la portada mantiene su forma de píldora.
- **Resplandor radial** (`radial-spotlight-glow`): el halo dorado detrás de la sección `#explora` es deliberado.
- **Ilustraciones ensambladas** (`shape-assembled-illustration`): los mapas/ilustraciones SVG construidos con piezas geométricas son parte del estilo editorial.
- **Franja rayada** (`repeating-stripes-gradient`): la textura de rayas repetidas se usa como detalle decorativo puntual.
- **Titulares asimétricos** (`unbalanced-heading`): algunos titulares ocupan menos ancho en su última línea; es intencional en el ritmo editorial.

## Reglas anti-slop vigentes

- **Piso tipográfico**: ningún `font-size` en CSS por debajo de `0.75rem` (12 px).
- **Contraste**: texto atenuado sobre oscuro usa al menos ~0.64–0.68 de alfa con crema; texto sobre claro/beige usa `--earth` o `--jungle` con alfa ≥ 0.8. No volver a alfas de 0.2–0.5 para texto legible.
- **Sin puntos ni anillos pulsantes**: los indicadores de estado y los marcadores de mapa son estáticos (sin `pulseDot` ni `markerPulse`). Los anillos activos se muestran con opacidad, no con animación.
- **Bordes completos, no pestañas laterales**: avisos, feedback de quiz/trivia, consecuencias de misión y notas de riesgo usan borde completo redondeado y tinte de fondo (oro, verde o rojo según el caso), no `border-left` ni `border-top` gruesos.
- **Sin tarjetas anidadas**: las notas dentro de paneles (`.callout--dark` en Privacidad, Sonidos y Peligros) son texto plano con una línea superior sutil, sin borde, fondo ni radio propios.
- **Longitud de línea**: párrafos de paneles con `max-width` en `ch` (≈ 56–58ch) para no superar ~80 caracteres por línea.
- **Marcadores estáticos del mapa**: los puntos de parada del mapa de expedición y del mapa de monitoreo no cambian de tamaño ni se desplazan al pasar el cursor; solo cambian color/relleno.

## Módulos eliminados (no reintroducir)

- "Mis logros", "Nuestra misión", etiquetas de carrusel en el hero.
- En monitoreo: "Distribución", "Historial", "Movimientos", "Integración", tarjetas de tecnología (Cámaras trampa, Bioacústica, Telemetría, Satélites), pasos "Sensor en campo" en Privacidad, pie "Fuentes simuladas · Cámaras · bioacústica · satélite" y el módulo "Actividad".
- En la expedición: pistas doradas interactivas ("pistas de oro").
- Peligros se mantiene como lista maestra–detalle: 6 escenarios seleccionables + una ficha única.

## Juegos e información

- **No cambiar la lógica de los juegos** (niveles, puntajes, insignias ni flujo) al tocar estilos.
- **Privacidad**: nunca mostrar coordenadas exactas ni ubicaciones precisas de jaguares silvestres; los datos de monitoreo son simulados y deben etiquetarse como demostrativos/demo.

## Otros

- CSS activo en `src/styles/` (`base.css`, `explore.css`, `extras.css`, `games.css`, `monitoring-extra.css`, `yagui.css`). Los archivos `styles.css` y `js/app.js` de la raíz son legado y no alimentan la app React.
- Verificación recomendada tras cambios visuales: `node "node_modules/vite/bin/vite.js" build --logLevel error`, revisar en 1440×900 y 390×844 que `scrollWidth === innerWidth` y que no haya imágenes rotas ni errores de consola.
