---
name: SiFood
description: Oyster bar in Limassol, set as a working mid-century Cyprus travel poster.
colors:
  sea: "#1d36a8"
  sea-deep: "#15287f"
  sun: "#f6a91c"
  sun-hi: "#ffd04d"
  coral: "#e8664f"
  blush: "#f4a593"
  plum: "#4a2346"
  night: "#15163a"
  night-floor: "#0e0f2a"
  paper: "#f7f1e6"
  paper-pressed: "#efe5d4"
  ink-muted: "#45405c"
  sea-text: "#dfe3f7"
  sky-1: "#d44c4a"
  sky-2: "#e8664f"
  sky-3: "#f0843f"
  sky-4: "#f59b32"
typography:
  display:
    fontFamily: "Unbounded, Jost, system-ui, sans-serif"
    fontSize: "clamp(2.9rem, 7vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Unbounded, Jost, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.4vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Unbounded, Jost, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 2vw, 1.7rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  numeral:
    fontFamily: "Unbounded, Jost, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 2.8vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  body:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  pill: "99px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  grid-gap: "24px"
  block: "48px"
  section: "clamp(80px, 12vw, 160px)"
components:
  button-primary:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.night}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.night}"
  button-ink:
    backgroundColor: "{colors.night}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.sea}"
  button-outline-night:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 18px"
    height: "48px"
  button-outline-night-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.night}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "48px"
  input-field-hover:
    backgroundColor: "{colors.paper-pressed}"
  placeholder-tag:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.38em 0.6em 0.32em"
  printed-slip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
    rounded: "{rounded.none}"
    padding: "22px clamp(18px, 2.4vw, 32px) 20px"
---

# Design System: SiFood

## Overview

**Creative North Star: "The Working Travel Poster"**

SiFood is drawn as a 1960s Cyprus tourism poster that does a job: flat silkscreen planes of spot ink, overprinted with multiply, under a fixed paper grain. Every section is one solid ink field (sea, sun, plum, night), and the page reads top to bottom as an evening: a banded coral sunset over an ultramarine bay, then saffron, then plum, then night with a moon and stars. Paper appears only where something is printed on the poster: the booking slip, the menu card, the skip link.

Density is poster-like: few elements, huge wide-geometric lettering, generous section padding, and information set as ruled lists rather than cards. Illustration is code-drawn vector (oysters, sun, lemon, ice, mignonette, glass) built from the same inks with a deliberate offset layer for misregistration. There are no photographs, no gradients as surfaces, no glass, no rounded cards.

The one signature motion is the sunset: as the poster scrolls away, a single progress value (`--p`, 0 to 1) sinks the sun into the bay, mixes the four sky bands toward night inks, darkens the coast and fades the sea glints. Reduced motion pins it at 0.

**Key Characteristics:**
- Four spot inks plus paper, each section a single flat ink field.
- Overprint: multiply-blended offset layers and a coral misregistration shadow on key headlines.
- Paper grain (SVG fractal noise, multiply, 0.42 opacity) fixed over the whole page.
- Square corners everywhere except the placeholder pill and circular celestial bodies.
- Perforated top edges on printed paper pieces (slip, menu card).
- Unbounded at heavy weights for everything that shouts; Jost for everything read.

## Colors

A screenprinter's limited palette: saturated spot inks on cream stock, mixed only by overprinting.

### Primary
- **Ultramarine Bay** (sea): the ground of the poster's water and the oysters section; also the hover ink for dark buttons, the focus ring inside forms, and the accent span in the ritual line.
- **Deep Bay** (sea-deep): swells on the water and the ice bed under the hero oyster. Never a surface on its own.

### Secondary
- **Saffron Sun** (sun): the ritual section's ground, the hover state for every coral button, labels in the night section, the selection highlight.
- **Sun Highlight** (sun-hi): the sun disc, sea glints, stars, prices on the sea, today's row in hours, the global focus ring.

### Tertiary
- **Harbour Coral** (coral): the primary action ink (booking buttons), the placeholder pill, the misregistration offset, the footer wordmark, theme-color.
- **Oyster Blush** (blush): oyster flesh and origin labels on sea.
- **Coast Plum** (plum): the menu section's ground, oyster shells, the near coastline.
- **Sunset Bands** (sky-1 to sky-4): the four horizontal sky stripes of the poster, from brick red at the top to amber at the horizon. Used only in the sky; they shift toward night via `color-mix` as `--p` rises.

### Neutral
- **Night Ink** (night): the default text color on paper and light inks, the body background, the night section ground, field borders.
- **Night Floor** (night-floor): the footer band below the night section.
- **Sun-Bleached Paper** (paper): printed slips, the menu card, text on sea, plum and night.
- **Pressed Paper** (paper-pressed): hover fill for fields and stepper buttons on paper.
- **Faded Ink** (ink-muted): secondary text and field labels on paper.
- **Sea Mist** (sea-text): body text on the sea ground.

### Named Rules
**The One Ink Per Field Rule.** A section is one flat spot ink edge to edge. Depth and variety come from what is printed on it, never from a gradient or a second background.

**The Paper Is Printed Matter Rule.** Paper is a surface only for things printed onto the poster (a slip, a menu card). It is not a page background.

**The Overprint Rule.** When two inks meet, they multiply. Offset layers (sun ghost, coral shell misregistration, mignonette) use `mix-blend-mode: multiply`; sea glints use `screen`.

## Typography

**Display Font:** Unbounded (with Jost, system-ui), self-hosted, variable 200–900
**Body Font:** Jost (with system-ui), self-hosted, variable 300–700 plus italic 400

**Character:** Unbounded is the wide geometric poster face, set heavy and tight; Jost is the quiet geometric text face that lets it shout. Both carry Cyrillic and Latin subsets.

### Hierarchy
- **Display** (800, clamp(2.9rem, 7vw, 6rem), 0.94): the poster title and the night title (5.2rem cap). Tight negative tracking.
- **Headline** (700, clamp(2rem, 4.4vw, 3.6rem), 1.04): section titles, balanced wrap; the ritual line runs the same voice up to 4rem with a 20ch measure.
- **Title** (700, 1.1–1.7rem, 1.05–1.1): oyster names, slip title, ritual step names, menu column heads, night block labels.
- **Numeral** (800, clamp(1.8rem, 2.8vw, 2.4rem), tabular): oyster prices. Menu prices use Unbounded 700 at 1.05rem, tabular, with the euro sign appended in Jost.
- **Body** (400, 1.0625rem, 1.55): running text, measures held at 30–42ch.
- **Label** (600, 0.72–0.8rem, 0.14em, uppercase): field labels, oyster origins, the wordmark's place line (0.2em).

### Named Rules
**The Shout And Read Rule.** Unbounded is only for names, titles, prices and buttons. Anything longer than a line is Jost.

**The Tabular Price Rule.** Every price, time and count is set with tabular numerals.

## Layout

Full-bleed bands stacked vertically, each padded by a fluid section rhythm (about 80–180px vertical) and the shared side gutter (16px on phones, up to 56px). Inside bands, a 12-column grid with 24px column gaps carries asymmetric splits: the oysters section pins its intro left (columns 1–5, sticky) and lists the tray right (columns 7–12). Three-column grids (ritual steps, menu columns, night blocks) use 48px row gaps and fluid 24–64px column gaps; the ritual steps descend in a 48px staircase.

The first viewport is the poster: height max(660px, min(100svh, 1000px)), horizon at 61%, booking slip pinned to the bottom gutter. Breakpoints: at 1180px the slip stacks its title above the fields; at 900px all three-column grids and the oysters split collapse to one column and the menu card stops rotating; at 760px the poster becomes content-height with a fixed 336px horizon, nav links hide, the sun moves left, and the slip drops below the poster as a 2-column field grid.

## Elevation & Depth

Flat. There are no box shadows anywhere. Depth is conveyed the way a screenprint conveys it: layered planes in stacking order (sky, sun, coast, sea, oyster, slip), overprinted offset layers, and the paper grain on top of everything. Hierarchy between surfaces comes from ink change, not lift.

### Shadow Vocabulary
- **Misregistration** (`text-shadow: .045em -.03em 0 rgb(232 102 79 / .55)`): the coral second pass under the menu headline and the night title. It is a print offset, not a shadow; keep it translucent and small.
- **Inset key line** (`box-shadow: inset 0 0 0 2px var(--night)`): the 2px ink border on the booking button. Structural, not elevation.

### Named Rules
**The No-Lift Rule.** Nothing floats. A surface earns separation by being a different ink or a printed paper piece.

## Shapes

Square-cornered, cut-paper geometry. Buttons, fields, the stepper, slips and the menu card all have 0 radius; borders are 2px night ink on paper and 2px translucent paper on dark inks. Only three shapes curve: the pill placeholder tag (99px), the sun and moon (circles), and the hand-drawn oyster silhouettes. Printed paper pieces get a perforated top edge (5px circles on an 18px repeat, via mask). The menu card is set at a -0.6deg rotation, like a card laid on the table. Stars are a clipped eight-point burst, not a glyph.

## Components

### Buttons
Blunt printed blocks of ink.
- **Shape:** square (0), 48px tall (52px for the night CTA).
- **Primary:** coral ink, night text, Unbounded 700 at about 1rem, 24px side padding, 2px inset night key line on the booking button; trailing arrow icon.
- **Hover / Focus:** ink swaps to saffron over 0.3s on the house ease; the arrow slides 4px right; active nudges 1px down. Focus is a 3px sun-highlight outline at 3px offset.
- **Ink (dark):** night ground, paper text, hover to sea.
- **Outline on night:** 2px paper border at 55%, paper text; hover fills paper with night text.
- **Text action:** underlined Jost, 0.22em underline offset.

### Inputs / Fields
- **Style:** transparent on paper, 2px night border, 0 radius, 48px tall, Jost 500 at 1.02rem with tabular numerals, coral caret; label above in the uppercase label style in faded ink. Selects carry a drawn chevron.
- **Hover:** fills pressed paper.
- **Focus:** 3px sea outline, no offset.
- **Error:** border turns red (#b4232c) with a 0.8rem message below (#a3202a).
- **Stepper:** 40px minus and plus cells either side of a centered count inside one 2px border; disabled cell drops to 30% opacity.

### Navigation
Wordmark left (Unbounded 800, 1.5rem, with one letter knocked out in paper) beside an uppercase place line; three Jost 500 links right. Hover draws a 2px underline from the left over 0.5s. Hidden below 760px.

### Ruled Lists
The system's stand-in for cards. Oyster rows: 104px vector oyster, name, uppercase origin in blush, tasting note, price column right; 2px paper rules at 28% between rows; the oyster tilts -6deg on hover over 0.7s. Menu lists: dish and price on a baseline with a 1px night rule at 35%, under a 3px column-head rule. Hours: a table with 1px paper rules at 16%, today highlighted in sun-highlight.

### Placeholder Tag
A coral pill with night uppercase label text (sun on night) marking content that is placeholder data. It exists only to label unconfirmed content honestly and must be removed when real data arrives.

### Printed Slip (signature)
The booking form printed into the poster's footer band: a paper strip with a perforated top edge, title and note left, five-field grid right (day, time, guests, phone, send). On success it swaps for a confirmation line, an ink button, and a text action to start over.

## Do's and Don'ts

### Do:
- **Do** give each section exactly one flat spot ink as its ground.
- **Do** draw illustration as flat vector planes from the palette, with an offset multiply layer for misregistration.
- **Do** keep corners square on every control and printed piece; reserve curves for the sun, moon, oysters and the placeholder pill.
- **Do** set prices, times and counts in tabular numerals.
- **Do** route new scroll-driven atmosphere through the single `--p` progress value and pin it at 0 under reduced motion.
- **Do** keep the paper grain overlay above all content and non-interactive.

### Don't:
- **Don't** use photographs, gradient surfaces, glass or blur.
- **Don't** add box shadows or lifted cards; separate with ink, rules and paper.
- **Don't** use paper as a page background; it is only for printed pieces.
- **Don't** set paragraphs in Unbounded.
- **Don't** use the placeholder tag as a decorative label or section kicker.
