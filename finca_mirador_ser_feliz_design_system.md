---
name: "Finca Mirador Ser Feliz"
description: "Warm editorial eco-hospitality design system for Finca Mirador Ser Feliz in Lejanías, Meta, Colombia."
---

## Overview

Finca Mirador Ser Feliz is an eco-tourism and nature getaway in Lejanías, Meta, Colombia. The visual language pairs editorial warmth with organic serenity: cream linen surfaces, deep forest-green typography, sun-drenched golden amber calls to action, and a dedicated deep-night band for stargazing. Every interaction feels unhurried, welcoming, and rooted in the Colombian Llanos foothills.

## Colors

The palette preserves the brand's signature forest green and warm cream paper ground, paired with golden amber accents for primary WhatsApp booking actions and a deep night-sky surface for the stargazing experience.

- **Primary (`primary`):** Deep Forest Green (`#1C3629`) for headings, primary navigation pills, and grounded surfaces.
- **Secondary (`secondary`):** Warm Llanero Sun (`#F2C15A`) for high-priority WhatsApp booking buttons and italic editorial highlights.
- **Tertiary (`tertiary`):** Canopy Pine (`#284B37`) for the closing invitation band and secondary forest accents.
- **Surfaces:** Warm Cream (`#F9F7F1`) as the main canvas, Soft Sage (`#E6ECE1`) for the "Menos afán" story band, and Deep Night (`#0D1B1E`) for the starry-sky showcase.

```yaml
colors:
  primary: "#1C3629"
  on-primary: "#FFFFFF"
  secondary: "#F2C15A"
  on-secondary: "#261900"
  tertiary: "#284B37"
  on-tertiary: "#FFFFFF"
  surface: "#F9F7F1"
  on-surface: "#1C3629"
  surface-container-low: "#FEFCF6"
  surface-container: "#F3F1EB"
  surface-sage: "#E6ECE1"
  on-surface-sage: "#1C3629"
  surface-night: "#0D1B1E"
  on-surface-night: "#F9F7F1"
  on-surface-variant: "#496455"
  outline: "#C8C6C1"
  outline-variant: "#E4E2DD"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
```

## Typography

**Lora** brings editorial warmth and literary grace to display and section headings (using italic emphasis on key emotional phrases like *aquí.*, *ser feliz.*, *momentos.*, *estrellado.*, and *hola.*). **DM Sans** handles all UI labels, navigation, experience descriptions, and buttons with clean legibility.

```yaml
typography:
  display-lg:
    fontFamily: "Lora"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 70px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Lora"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Lora"
    fontSize: 48px
    fontWeight: 500
    lineHeight: 54px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Lora"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Lora"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Lora"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Lora"
    fontSize: 26px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.15px
  headline-sm:
    fontFamily: "Lora"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.8px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (max 1240px on desktop, fluid single-column on mobile) with generous breathing room between editorial bands. Spacing follows an 8px scale.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface shifts** (`surface` → `surface-sage` → `surface-night` → `tertiary`) and crisp hairline borders (`outline-variant`) rather than heavy drop shadows. Media cards use subtle warm ambient shadows (`0 12px 32px rgba(28, 54, 41, 0.08)`) only when lifted over photography.

## Shapes

Soft, organic corners echo the natural curves of river stones and bamboo architecture. Pill buttons (`full`) contrast with generous rounded photography frames (`lg` and `xl`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are gentle and unhurried, matching the calm pace of the finca. Only `transform`, `opacity`, and `background-color` animate.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, poetic, authentic Colombian hospitality. Speaks directly in Spanish (*tú* / *nosotros*) without corporate jargon.
- **Capitalisation:** Sentence case for all headings and buttons; uppercase tracking only for small category kickers (`LEJANÍAS, META · COLOMBIA`).
- **Action labels:** Clear WhatsApp-first verbs (*Reserva tu escapada*, *Consultar disponibilidad*, *Consultar por WhatsApp*, *Planea tu visita*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
