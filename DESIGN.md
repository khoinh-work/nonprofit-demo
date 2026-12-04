---
version: alpha
name: Lantern Bridge Community Fund
description: Demo site for a fictional neighborhood nonprofit. A night scene of paper lanterns over a lit bridge that turns to a warm dawn as the visitor scrolls — hopeful, calm, hand-made.

colors:
  primary: "#F7B955"
  on-primary: "#2A1A04"
  primary-hover: "#FFE7A8"
  primary-deep: "#D9861B"
  accent-ink: "#8A4F06"
  night: "#0B1826"
  night-2: "#12283A"
  night-3: "#1B3A52"
  on-night: "#F4EBDD"
  muted-on-night: "#B5C2CE"
  line-night: "#2A4257"
  steel: "#4A6C8A"
  steel-dim: "#3A5873"
  canvas: "#FBF3E4"
  surface: "#FFFBF3"
  ink: "#16212C"
  muted: "#56616D"
  line: "#E6D9C2"
  field-line: "#8C8474"
  ember: "#E2573B"
  leaf: "#5E9B6B"
  wood: "#8A5413"
  glow: "#FFF6CF"
  dusk: "#3B3A46"
  clay: "#B9775A"
  peach: "#F1C592"
  danger: "#B42318"
  success: "#1A7F4B"

typography:
  display:
    fontFamily: Fraunces Variable
    fontSize: 84px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline:
    fontFamily: Fraunces Variable
    fontSize: 52px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.015em
  title:
    fontFamily: Fraunces Variable
    fontSize: 26px
    fontWeight: 600
    lineHeight: 1.25
  lead:
    fontFamily: Plus Jakarta Sans Variable
    fontSize: 19px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Plus Jakarta Sans Variable
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Plus Jakarta Sans Variable
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.4
  numeric:
    fontFamily: Fraunces Variable
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.15
    fontFeature: '"tnum" 1'

rounded:
  sm: 10px
  md: 24px
  full: 999px

spacing:
  xs: 8px
  sm: 16px
  md: 24px
  lg: 48px
  xl: 112px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 24px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  button-ghost-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.full}"
    padding: 24px
    height: 48px
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: 24px
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: 32px
  card-night:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.on-night}"
    rounded: "{rounded.md}"
    padding: 32px
  card-figure:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label}"
  hero-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-night}"
    typography: "{typography.display}"
  hero-night-muted:
    backgroundColor: "{colors.night-2}"
    textColor: "{colors.muted-on-night}"
    typography: "{typography.lead}"
  stat-night:
    backgroundColor: "{colors.night}"
    textColor: "{colors.primary}"
    typography: "{typography.numeric}"
  body-muted:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.muted}"
    typography: "{typography.body}"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 50px
  field-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.danger}"
    typography: "{typography.label}"
---

## Overview

A six-page marketing site for a **fictional** nonprofit, built as a portfolio sample. Visitors are
prospective donors and volunteers on a phone or laptop, and prospective freelance clients judging the
craft. **Mode: Persuade.**

Identity comes from the name. *Lantern* is light in the dark: glowing paper lanterns on a night sky.
*Bridge* is the way across: a lit bridge spans the bottom of the hero and returns in the footer. The
page moves from night (the hard stretch) to dawn (steady ground) as the visitor scrolls. Every page
opens on the night sky so the header is always the same.

## Colors

- **primary** (amber) — lantern light. The one accent for the main action (Donate) and for numbers on
  night. Always carries dark text (`on-primary`), never white.
- **accent-ink** — the amber's dark sibling for links and figures on light surfaces (amber itself fails
  contrast on cream).
- **night / night-2 / night-3** — the sky, from deepest to the glow around the lanterns. **steel** and
  **steel-dim** draw the bridge; **line-night** separates blocks on night.
- **on-night / muted-on-night** — text on night.
- **canvas / surface / line** — dawn: page background, card face, hairlines. **field-line** is the
  form-control border (3:1 against surface).
- **ink / muted** — text on light.
- **ember / leaf / wood / glow** — illustration only (fruit, leaves, lantern caps, flame).
- **dusk / clay / peach** — only the night-to-dawn gradient band.
- **danger / success** — form validation and confirmation messages, always with text, never colour alone.

## Typography

**Fraunces** (variable, soft old-style serif) for display, headings and numerals; **Plus Jakarta Sans**
(variable) for body and interface. Both are self-hosted and include the Vietnamese subset. Display sizes
are fluid: the token is the maximum, CSS clamps it down on small screens. Italic Fraunces in amber is
reserved for the one emphasised phrase in a page's `h1`. Body is 17px at 1.6.

## Layout

Content width 1200px with 24px gutters. Sections are separated by generous space (`xl`) and by the
change from night to dawn, not by borders. Breakpoints are checked at 375 / 768 / 1440. Program cards
use an uneven grid (one large, two small) on the home page rather than three identical tiles.

## Elevation & Depth

Flat by default. Light is the depth cue: lanterns and the primary button glow (soft amber shadow);
cards lift 4px with a soft shadow on hover only. The dialog is the one true overlay.

## Shapes

`md` (24px) for cards and panels, `sm` (10px) for form fields, `full` for buttons and chips. Photos sit
in an arch (rounded top) on About — the bridge arch again.

## Components

Buttons: primary (amber), ghost (on night), outline (on light) — each with hover, focus-visible, active
(scale .97) and disabled. Fields: visible label above, hint below, error text with an icon and
`aria-invalid`. Amount picker: radio group styled as chips. FAQ: native `details`. Dialog: native
`dialog`, closes on Esc, returns focus to the trigger. Mobile menu: button with `aria-expanded`.

## Do's and Don'ts

- **Do:** keep amber for light and action · put numbers in Fraunces with tabular figures · label every
  demo interaction as a demo · keep content readable with JavaScript off.
- **Don't:** gradient text · glass blur · emoji as icons · amber text on cream · motion that hides
  content until a script runs.

## Giọng

English, plain and warm, second person ("you"), short sentences. Buttons are verbs ("Donate",
"Get involved", "Send message"). Figures and the testimonial are illustrative and say so.

## Phụ thuộc hiệu ứng

- **GSAP 3.15 + ScrollTrigger** — GreenSock standard licence (free, including plugins). Used for hero
  parallax, the pinned "crossing" section on the home page, scroll reveals, count-up and the footer
  bridge that draws itself. Loaded lazily after first paint, skipped entirely under
  `prefers-reduced-motion: reduce` and when JavaScript is off.
- Fonts: `@fontsource-variable/fraunces`, `@fontsource-variable/plus-jakarta-sans` — SIL OFL 1.1.
