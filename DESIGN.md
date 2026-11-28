---
name: "Fratelli's Restaurante"
description: "La Puerta del Turno — el login como artefacto del negocio (comanda colgada sobre el fuego de la cocina), construido sobre los tokens v3 (Poppins/Inter, rojo #E8262C, tinta #15151A)."
# Alcance: este archivo carboniza el mundo visual del LOGIN tal como se construyó
# (fuente: src/app/features/login/login.page.{html,css,ts}; tokens v3 en src/styles/tokens.css).
# Los tokens v3 siguen siendo la base del app completo; los literales del login están marcados.
colors:
  brand: "#e8262c"
  brand-soft: "#fdebea"
  brand-text: "#c41e23"
  ink: "#15151a"
  white: "#ffffff"
  bg: "#f4f4f6"
  border: "#e7e7ec"
  text-2: "#7c7c88"
  text-3: "#a3a3ad"
  danger: "#c41e23"
  danger-soft: "#fdebea"
  warning: "#b45309"
  warning-soft: "#fef3e2"
  barra-slate: "#1d1d24"
  perno-black: "#0a0a0d"
  dash-hairline: "#c9c7c4"
typography:
  display:
    fontFamily: "Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "min(138px, 15.5cqw)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.043em"
  headline:
    fontFamily: "Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.3px"
  title:
    fontFamily: "Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.45
  overline:
    fontFamily: "Poppins, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "14px"
    fontWeight: 700
    letterSpacing: "0.04em"
  label:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "10px"
    fontWeight: 700
    letterSpacing: "0.12em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.45
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "20px"
  pill: "999px"
spacing:
  page-gap: "18px"
  login-gap: "24px"
  login-pad: "56px 72px 44px"
  marca-gap: "34px"
  field-gap: "14px"
components:
  marca-tile:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.white}"
    typography: "Poppins 700 / 21px"
    rounded: "14px"
    height: "48px"
    width: "48px"
  comanda:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "0 0 12px 12px"
    padding: "32px 30px 20px"
    width: "360px"
  btn-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "Poppins 700 / 13px / 0.06em"
    rounded: "10px"
    height: "44px"
  campo:
    textColor: "{colors.ink}"
    typography: "Inter 500 / 13px"
    height: "38px"
    padding: "0 2px"
  sello:
    backgroundColor: "rgba(255, 255, 255, 0.72)"
    textColor: "{colors.brand}"
    rounded: "50%"
    height: "84px"
    width: "84px"
  chip-demo:
    backgroundColor: "{colors.white}"
    textColor: "{colors.text-2}"
    rounded: "{rounded.pill}"
    padding: "5px 10px"
  aviso-error:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
  aviso-lento:
    backgroundColor: "{colors.warning-soft}"
    textColor: "{colors.warning}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
---

# Design System: Fratelli's Restaurante — Login

## Overview

**Creative North Star: "La Puerta del Turno"**

El login de Fratelli's no es una caja genérica centrada: es **un artefacto del negocio colgado sobre el fuego de la cocina**. Quien entra entiende que está abriendo un turno real de la pollería — escribe su credencial en una comanda perforada que cuelga de una rueda de cocina, sobre una hoguera que nunca se apaga. El sistema niega deliberadamente el split con panel degradado que este rubro siempre copia: la marca vive a la izquierda a sangre sobre el fuego lavado, y el formulario vive dentro del ticket, a la derecha.

La composición es asimétrica y de una sola toma: escenario `1fr / 440px` (padding 56/72/44 px) donde la izquierda (56%) carga identidad — marca, wordmark FRATELLI'S que cae letra a letra, tagline, dirección — y la derecha carga el artefacto colgado (barra de rueda + comanda blanca con sello). El fondo fotográfico aporta el calor y la profundidad; el lavado de luz asimétrico (degradado 112°, opacidad 95%→34%) garantiza que el texto de la izquierda se lea siempre. Todo lo demás es tinta y papel: #15151A sobre blanco, con el rojo reservado a acentos pequeños.

**Key Characteristics:**
- Artefacto colgado como forma dominante: comanda troquelada (borde superior dentado, cuadrado) que se balancea ±0.9° cada 7 s sobre una barra de rueda.
- Fondo de hoguera real a sangre con Ken Burns de 34 s + lavado de luz asimétrico 95%→34%.
- Wordmark en tinta sólida #15151A (Poppins 800) con caída-rebote letra a letra; solo el apóstrofe es rojo (con brasa).
- El rojo de marca aparece en ≤4 puntos por pantalla: apóstrofe, correlativo COMANDA, sello TURNO y línea de focus.
- Motion con carácter físico (caída, flotación, giro ocasional, balanceo) y apagado completo bajo `prefers-reduced-motion`.
- Escala base tokens v3: Poppins (display) / Inter (UI), radios 8–20 px, sombras que venden el colgado.

## Colors

Paleta de dos voces: tinta y papel sobre fondo gris-perla, con un rojo de marca que se usa como pluma, no como brochazo. El fuego es atmósfera (foto), no color de interfaz.

### Primary
- **Rojo Fratelli's** (`--c-brand`, #E8262C): acento de marca. Aparece en el tile del logo (48 px), el apóstrofe del wordmark (con `drop-shadow` de brasa), el correlativo "COMANDA · N° 000231", el sello TURNO ACTIVO, la línea inferior de los inputs al hacer focus y el hover de los accesos demo. Nunca rellena áreas grandes.
- **Rosa Fratelli's** (`--c-brand-soft`, #FDEBEA): tinte del rojo para hover de chips demo y `::selection`.
- **Rojo profundo** (`--c-brand-text` / `--c-danger`, #C41E23): texto rojo legible sobre blanco (correlativo del ticket, texto del error, texto de chips en hover).

### Neutral
- **Tinta** (`--c-ink` / `--c-text`, #15151A): el color estructural del login. Wordmark, botón INGRESAR, cabecera del ticket, texto de campos.
- **Papel** (`--c-white`, #FFFFFF): la comanda, el sello translúcido (rgba 255 255 255 / 0.72), texto sobre tinta.
- **Fondo perla** (`--c-bg`, #F4F4F6): color del escenario bajo el lavado; también rellena los dientes de la perforación del ticket.
- **Borde** (`--c-border`, #E7E7EC): contorno 1 px de la comanda y de los chips demo.
- **Gris medio** (`--c-text-2`, #7C7C88): token global del sistema; **en el login se overridea localmente** por contraste (ver overrides abajo).
- **Gris claro** (`--c-text-3`, #A3A3AD): token global; **ya no se usa en el ticket**.
- **Overrides locales de contraste (≥4.5:1 sobre blanco, commit `87b5e01`):** etiquetas de campos y meta de marca `#4D4D58` (~8.3:1); sub-línea del ticket, pie "SOLO PERSONAL AUTORIZADO" y etiqueta demo `#565660` (~7.3:1); placeholders `#5A5A66` (~6.8:1); dirección sobre el lavado `#3D3D48` Inter 500 (~9.8:1).

### Semánticos (en esta pantalla)
- **Rojo de peligro** (`--c-danger-soft` #FDEBEA + `--c-danger` #C41E23): banner de error (`role="alert"`, radius 8 px).
- **Ámbar de aviso** (`--c-warning-soft` #FEF3E2 + `--c-warning` #B45309): aviso "El servidor está despertando…" (`role="status"`).

### Literales del artefacto (solo la rueda, no reutilizables)
- **Pizarra de la barra** (#3A3A44 → #1D1D24, degradado 180°): la barra de la rueda de cocina; #1D1D24 es el token `barra-slate`.
- **Perno negro** (#0A0A0D, `perno-black`): los dos tornillos de 8 px de la barra.
- **Guion punteado** (#C9C7C4, `dash-hairline`): bordes inferiores punteados de los inputs y separador del ticket (línea de un ticket impreso).

### Named Rules
**La Regla del Apóstrofe.** El rojo de marca vive en ≤4 lugares por pantalla: apóstrofe, correlativo, sello y focus. Su rareza es el punto — si un nuevo elemento quiere rojo, debe justificarlo como marca, no como decoración.

**La Regla del Fuego Lavado.** Todo fondo fotográfico lleva el lavado asimétrico (linear-gradient 112°, rgba(244,244,246,.95) 0% → .9 32% → .6 68% → .34 100%). El fuego da la atmósfera; el lavado da el contraste. El lado del artefacto (derecha) es donde la foto respira (opacidad baja); el lado del texto nunca baja de ~90%.

## Typography

**Display Font:** Poppins (fallback system-ui, -apple-system, 'Segoe UI', sans-serif)
**Body Font:** Inter (mismo fallback)
**Label/Mono Font:** no hay mono; las etiquetas impresas usan Inter 700 en mayúsculas con tracking.

**Character:** Poppins aporta el peso físico del negocio (títulos, botón, wordmark); Inter hace el trabajo fino de ticket (etiquetas, datos, meta). La pareja lee como un ticket real impreso: titular gordo, letra menuda precisa.

### Hierarchy
- **Display** (Poppins 800, min(138px, 15.5cqw), line-height 0.95, letter-spacing −0.043em): el wordmark FRATELLI'S, una sola vez por pantalla. Escala con **container queries**: la columna de marca es un contenedor de tamaño (`container-type: inline-size`) y el nombre nunca se parte en líneas (`flex-wrap: nowrap` + `white-space: nowrap`) — en ventanas estrechas baja de tamaño, no de fila. En ≤980px toma 16cqw del mismo contenedor.
- **Headline** (Poppins 600, 22px, letter-spacing −0.3px): la tagline "El pulso del turno, en una sola pantalla." (18px en móvil).
- **Title** (Poppins 600, 19px): "Ingresa al sistema" dentro del ticket y el nombre de marca en la fila superior.
- **Overline** (Poppins 700, 14px, letter-spacing 0.04em): cabecera del ticket "FRATELLI'S"; el logo del tile es Poppins 700 21px.
- **Label** (Inter 700, 10px, letter-spacing 0.12em, mayúsculas): etiquetas de campos "USUARIO O CORREO" / "CONTRASEÑA". Variantes impresas: correlativo Inter 700 10.5px / 0.1em en rojo; meta de marca Inter 600 10px / 0.14em; pie del ticket Inter 9.5px / 0.08em.
- **Body** (Inter 500, 13px, line-height 1.45): texto de los inputs. Placeholders Inter 400 en gris claro.

### Named Rules
**La Regla del Peso 800.** El wordmark es el único texto en 800. Nada más en el sistema supera 700 — el peso gordo es propiedad del nombre.

**La Regla de la Etiqueta Impresa.** Los campos se etiquetan como en un ticket: Inter 700, 10px, +0.12em, mayúsculas. No se "hablan", se imprimen.

## Layout

Escenario de una sola pantalla, sin scroll. Rejilla `grid-template-columns: 1fr 440px` con padding 56px 72px 44px y gap 24px (target first-view 1440×900). La columna izquierda (`lado-marca`) es flex en columna con `justify-content: center` y `user-select: none`: fila de marca (tile 48px + nombre + meta, gap 14px, margen inferior 34px), wordmark, tagline a 30px del nombre, y la dirección empujada al fondo con `margin-top: auto`. La columna derecha (`lado-form`) centra el artefacto (barra + comanda +, en modo memoria, los accesos demo debajo con gap 18px).

Ritmo interno del ticket: padding 32px 30px 20px; cabecera con borde inferior de 2px sólido en tinta; título a 15px del borde; campos con gap 5px etiqueta-input y margen inferior de 14px; separador punteado con margen 15px 0 9px.

**Responsive (≤980px):** la rejilla apila a `1fr` (padding 40px 24px 32px, gap 8px). La izquierda justifica arriba (`flex-start`): marca a 20px del borde, nombre a 16cqw de su contenedor (sigue en una sola línea), tagline 18px, dirección a 14px. El artefacto baja a 18px de la marca y se adapta: barra `min(330px, 88vw)`, comanda `min(360px, 92vw)`.

## Elevation & Depth

Sistema híbrido: la profundidad del escenario la da la **fotografía** (el fuego se aleja detrás del lavado), y la del artefacto la dan **sombras físicas** que venden que la comanda cuelga sobre el fuego. Las superficies del app (fuera del login) siguen planas con `--sh-panel`.

### Shadow Vocabulary
- **Sombra del colgado** (`0 34px 74px rgba(21,21,26,0.3), 0 2px 8px rgba(21,21,26,0.14)`): la comanda. Una caída larga y ambiente + un borde de contacto — es la pareja que hace creíble el colgado.
- **Sombra de la barra** (`0 6px 16px rgba(21,21,26,0.3), inset 0 1px 0 rgba(255,255,255,0.14)`): la rueda, con brillo superior de metal.
- **Sombra del tile de marca** (`0 8px 22px rgba(232,38,44,0.3)`): halo rojo del logo.
- **Sombra del sello** (`0 10px 26px rgba(232,38,44,0.25)`): el sello flota sobre el borde del papel.
- **Sombra de panel (token app)** (`--sh-panel`: `0 1px 2px rgba(21,21,26,0.04), 0 10px 30px rgba(21,21,26,0.05)`): vocabulario plano del resto del sistema; no se usa en el login.

### Named Rules
**La Regla del Artefacto Colgado.** Las sombras del login cuentan una historia física (algo pesa y cuelga); no son decoración. Un elemento nuevo sobre el fuego necesita su sombra de caída + contacto o no cuelga.

## Shapes

Lenguaje de troquel: la forma dominante es un ticket real. La comanda tiene **borde superior cuadrado** (cuelga de la barra, nunca se redondea arriba), borde inferior redondeado a 12px, contorno de 1px #E7E7EC (sin borde superior), rotación de −1° y una **perforación troquelada** en el borde superior: dientes del color del fondo (degradado repetido 5px cada 14px, alto 8px). La barra es una pieza de 330×12px con radio 6px y dos pernos circulares de 8px a 74px de cada extremo.

El resto es redondeado contenido: tile de marca 14px, botón 10px, banners de error/aviso 8px (token `--r-sm`), chips demo píldora (`--r-pill`, 999px), inputs **sin caja**: solo borde inferior punteado de 2px que se vuelve sólido rojo al enfocar. El sello es un círculo perfecto de 84px con borde de 3px, rotado −12° y montado a caballo del borde derecho del papel (`right: −24px`).

### Named Rules
**La Regla del Troquel.** La comanda cuelga: su borde superior es cuadrado y dentado, y no se separa de la barra. Un ticket que se redondee arriba o flote solo deja de ser un ticket.

## Components

### Fondo de fuego (backdrop)
- **Composición:** `position: fixed; inset: 0` detrás de todo (z-index 0). `<img>` a `object-fit: cover`, `object-position: center 62%`, filtro `saturate(1.25) brightness(1.04)`, animado 34 s (Ken Burns). El lavado vive en `::after` (ver Regla del Fuego Lavado).
- **Accesibilidad:** la imagen es decorativa (`alt=""` y `aria-hidden="true"`); el contenido nunca depende del fuego.

### Marca (fila superior)
- **Tile:** 48×48px, radio 14px, fondo `--c-brand`, letra "F" blanca Poppins 700 21px, sombra roja de halo.
- **Texto:** "Fratelli's" Poppins 600 19px en tinta; meta "RESTAURANTE · EL TAMBO, HUANCAYO" Inter 600 10px, +0.14em, `--c-text-2`.

### Nombre FRATELLI'S (wordmark)
- **Construcción:** contenedor con `aria-label="FRATELLI'S"`; cada letra es un `<span>` con índice `--i`, tinta sólida `--c-ink`, Poppins 800, `transform-origin: bottom center`. El apóstrofe lleva la clase de acento: rojo `--c-brand` + `drop-shadow(0 0 22px rgba(232,38,44,0.5))`.
- **Motion:** caída con rebote al montar, flotación y giro ocasional (ver Motion).
- **Decisión aprobada:** letras **sólidas en tinta** — no rellenas con la textura de fuego (`background-clip: text` era la variante candidata del mock y fue descartada).

### La comanda colgada (componente firma)
- **Anatomía:** barra de rueda (330×12px) → comanda de 360px colgada (margen superior −4px, rotación −1°) con: cabecera "FRATELLI'S" (Poppins 700 14px) + correlativo "COMANDA · N° 000231" (Inter 700 10.5px rojo, borde inferior 2px tinta), título 19px, sub-línea 10.5px gris claro, dos campos punteados, botón INGRESAR, separador punteado, pie 9.5px y sello TURNO ACTIVO.
- **Estado:** todo el conjunto se balancea ±0.9° cada 7 s (origin `top center`).
- **Contenido real:** el formulario dentro del ticket es el form de Angular real (reactive forms, `autocomplete="username"` / `"current-password"`); el correlativo es decorativo fijo (N° 000231).

### Campos (inputs)
- **Estilo:** sin borde de caja; altura 38px, texto Inter 500 13px, borde inferior 2px punteado #C9C7C4, placeholder gris claro 400.
- **Focus:** borde inferior se vuelve **sólido** `--c-brand` (la tinta del ticket se marca); `:focus-visible` añade anillo de accesibilidad **2px sólido** `--c-ink` (inputs) / `--c-brand-text` #C41E23 (botón), offset 2px — ≥3:1 (commit `87b5e01`).

### Botón INGRESAR
- **Forma:** 44px de alto, radio 10px, fondo tinta `--c-ink`, texto blanco Poppins 700 13px +0.06em, ancho completo.
- **Hover/Active:** `filter: brightness(1.15)` / `translateY(1px)`. `:focus-visible` con el mismo anillo rojo de los campos.
- **Disabled/cargando:** `opacity: 0.65` + `cursor: wait`, y el texto cambia a "INGRESANDO…". Nunca hay fallback silencioso.

### Sello TURNO
- **Forma:** círculo 84px, borde 3px `--c-brand`, texto rojo, fondo blanco translúcido (rgba 255 255 255 / 0.72), rotación −12°, montado en el borde derecho inferior del ticket (`right: −24px; bottom: 34px`). Texto "TURNO" (Poppins 700 12.5px +0.1em) sobre "ACTIVO" (Inter 700 8px +0.2em). Decorativo (`aria-hidden`); en el mock aprobado decía NOCTURNO, el build dice ACTIVO.

### Accesos demo
- **Visible solo cuando `USE_API=false`** (modo memoria/demo): etiqueta "Accesos de prueba" (10.5px, +0.06em, mayúsculas, `--c-text-3`) + chips píldora (borde `--c-border`, blanco, Inter 500 11px `--c-text-2`).
- **Hover:** borde y texto rojo (`--c-brand` / `--c-brand-text`) y fondo `--c-brand-soft`. En producción no se pre-rellenan credenciales.

### Estados de la pantalla
- **Error:** banner `role="alert"` con fondo `--c-danger-soft`, texto `--c-danger` Inter 600 11px, radius 8px, padding 8px 10px.
- **Aviso de servidor lento:** a los 5 s de carga (AVISO_LENTO_MS=5000) aparece `role="status"` con fondo `--c-warning-soft`, texto `--c-warning` 11px, radius 8px: "El servidor está despertando… puede tardar hasta un minuto."
- **Disabled:** el botón queda bloqueado durante la carga (`[disabled]="cargando()"`).
- **Focus:** anillo de accesibilidad **2px sólido** en inputs y botón: tinta (`--c-ink`) en campos, `--c-brand-text` #C41E23 en el botón, offset 2px (commit `87b5e01`).

### Motion del mundo (keyframes exactos)
Nombres y timing tal como están en `login.page.css`:

| Keyframe | Animation | Delay por letra (`--i`) | Qué hace |
|---|---|---|---|
| `nombre-cae` | `1s cubic-bezier(0.2, 0.7, 0.3, 1.25) both` | `calc(var(--i) * 85ms)` | Caída de −150px con giro −10° y rebote (squash 74%: scaleY 1.12 / scaleX 0.94), de arriba hacia su sitio. |
| `nombre-flota` | `5.4s ease-in-out infinite` | `calc(var(--i) * -0.2s + 1.1s)` | Flotación en reposo de ±5px, desfasada por letra. |
| `nombre-gira` | `44s cubic-bezier(0.4, 0, 0.2, 1) infinite` | `calc(var(--i) * 3.2s + 4s)` | Giro ocasional: en 1.2% del ciclo sube 8px y gira rotateX(360°); el resto del tiempo está quieto. |
| `fondo-vivo` | `34s ease-in-out infinite alternate` (sobre el `<img>`) | — | Ken Burns del fuego: `scale(1)` → `scale(1.09) translate(14px, -10px)`. |
| `rueda-balanza` | `7s ease-in-out infinite` (sobre `.rueda`) | — | Balanceo del artefacto: rotate −0.9° → +0.9°, origin `top center`. |

Transiciones de estado usan los tokens globales `--dur` (160ms) y `--ease` (`cubic-bezier(0.2, 0.7, 0.3, 1)`): borde de inputs y color de chips demo.

### Accesibilidad de movimiento
`@media (prefers-reduced-motion: reduce)` apaga **todo** el motion del mundo: `.fondo img`, `.nombre__letra` y `.rueda` reciben `animation: none !important`, y las letras aterrizan en su estado final (`opacity: 1; transform: none`). Toda animación nueva debe incluir su interruptor en esta media query.

## Do's and Don'ts

### Do:
- **Do** consumir solo los tokens v3 (`--c-brand`, `--c-ink`, `--c-white`, `--c-bg`, `--c-border`, `--c-text-2/3`, `--font-display/body`, `--dur`, `--ease`); los literales del artefacto (barra #3A3A44→#1D1D24, perno #0A0A0D, guion #C9C7C4) viven únicamente en la rueda/comanda.
- **Do** mantener el lavado de luz en cualquier fondo fotográfico (112°, 95%→34%) — sin él, el texto sobre el fuego no es legible.
- **Do** respetar la composición de primera vista: identidad a la izquierda (columna fluida), artefacto colgado a la derecha (440px fija), target 1440×900, stack en ≤980px.
- **Do** comunicar la carga con el swap de texto del botón (INGRESAR → INGRESANDO…) + aviso ámbar a los 5 s; y el error con banner rojo `role="alert"`.
- **Do** apagar todo motion bajo `prefers-reduced-motion` y dejar las letras en su estado final.

### Don't:
- **Don't** rellenar las letras del wordmark con la textura del fuego (`background-clip: text`): la decisión aprobada es tinta sólida #15151A; solo el apóstrofe lleva rojo.
- **Don't** redondear el borde superior de la comanda ni despegarla de la barra — cuelga, y el troquelado es parte del concepto.
- **Don't** usar el rojo de marca como relleno de áreas grandes (el botón es tinta); el rojo es acento de ≤4 puntos por pantalla.
- **Don't** centrar el formulario como tarjeta genérica flotante: el artefacto vive colgado, descentrado a la derecha, sobre el fuego.
- **Don't** animar nada nuevo sin su interruptor en la media query de movimiento reducido.

## Provenance de rasters

### `public/fuego.jpg` — fondo de la hoguera
- **Qué es:** recorte (crop) de **"Midsummer bonfire closeup.jpg"**, imagen destacada (**Featured Picture**) de Wikimedia Commons; también Picture of the Day (30 de abril de 2007).
- **Fuente:** <https://commons.wikimedia.org/wiki/File:Midsummer_bonfire_closeup.jpg>
- **Autoría:** Janne Karaste — fotografía propia del 20 de junio de 2003, hoguera de sanjuan en Mäntsälä, Finlandia (Canon PowerShot G3).
- **Licencia (según la página del archivo, revisada 2026-11-27):** doble licencia **GFDL 1.2 o posterior** y **Creative Commons Attribution-Share Alike 3.0 Unported (CC BY-SA 3.0)**.
- **Modificaciones aplicadas en este proyecto:** recorte, ajuste de saturación/brillo en CSS (`saturate(1.25) brightness(1.04)`) y lavado de luz superpuesto (degradado 112°). Bajo CC BY-SA 3.0 esto exige: **acreditar al autor, enlazar la licencia e indicar los cambios**; las derivadas comparten la misma licencia (share-alike).
- **Estado del crédito:** **publicado y visible** en el propio login (línea `.credito`, 9px, commit `87b5e01`) y fichado en este documento. Recomendación vigente: re-verificar la página del archivo periódicamente (las licencias pueden cambiar) y replicar el crédito en el aviso legal de la app si se redistribuye.
- **Nota de alcance:** el mock aprobado (`.impeccable/mocks/decision/a11-fondo.html`) también usaba `fuego.jpg` para rellenar las letras; esa variante fue descartada. En el build, `fuego.jpg` se usa **solo** como imagen del fondo (`.fondo img`).
