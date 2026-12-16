---
name: "Clay Club"
description: "A cozy, tactile clay-morphism design system with pastel surfaces, puffy 3D highlights, thick cocoa outlines, and playful rounded typography."
---

## Overview

Clay Club is a warm, joyful, handmade-clay UI system crafted for a small group of 13 friends sculpting together. Every surface feels like a soft, pinchable piece of pastel polymer clay resting on a warm cream tabletop. The aesthetic blends **clay-morphism** (puffy inner highlights, soft bottom-lip shadows, and squishy press states) with **thick, friendly cocoa outlines** for crisp legibility and a kawaii storybook charm.

- **Audience:** 13 friends opening the app on their phones at a cozy craft night.
- **Mood:** Gentle, tactile, joyful, and uncluttered—big thumb-friendly tap targets with plenty of breathing room.
- **Theme Polarity:** Light mode only, anchored on a warm cream background (`#FFF9F2`).

## Colors

The palette pairs five joyful pastel clay tones—**Peach**, **Mint**, **Lavender**, **Butter Yellow**, and **Baby Pink**—with a warm **Cream** canvas and deep **Cocoa** ink for outlines and text. Pastel containers always carry dark cocoa or deep-toned `on-*-container` text to guarantee effortless readability.

```yaml
colors:
  cream-canvas: "#FFF9F2"
  cocoa-ink: "#4A322C"
  cocoa-muted: "#6B5B54"
  peach-clay: "#FFB59C"
  mint-clay: "#9DEEC4"
  lavender-clay: "#D5BBFF"
  butter-clay: "#FFE484"
  pink-clay: "#FFD9E1"
  light:
    primary: "#A63400"
    on-primary: "#FFEFEB"
    primary-container: "#FFB59C"
    on-primary-container: "#451000"
    secondary: "#0E6848"
    on-secondary: "#C8FFE0"
    secondary-container: "#9DEEC4"
    on-secondary-container: "#005A3D"
    tertiary: "#6A4B9F"
    on-tertiary: "#F9EFFF"
    tertiary-container: "#D5BBFF"
    on-tertiary-container: "#3F1E73"
    error: "#B31B25"
    on-error: "#FFEFEE"
    error-container: "#FFDAD7"
    on-error-container: "#570008"
    background: "#FFF9F2"
    on-background: "#392C26"
    surface: "#FFF9F2"
    surface-dim: "#F5DED4"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFEDE6"
    surface-container: "#FDE3D8"
    surface-container-high: "#F8DDD1"
    surface-container-highest: "#F3D7CB"
    on-surface: "#392C26"
    surface-variant: "#F3D7CB"
    on-surface-variant: "#685851"
    outline: "#4A322C"
    outline-variant: "#D8C2B9"
    butter: "#705D00"
    on-butter: "#FFFFFF"
    butter-container: "#FFE484"
    on-butter-container: "#221B00"
    pink: "#99405D"
    on-pink: "#FFFFFF"
    pink-container: "#FFD9E1"
    on-pink-container: "#3F001A"
```

## Typography

Playful, rounded letterforms give the app its friendly handmade voice. **Baloo 2** brings chunky, bubbly warmth to titles and numbers, while **Nunito** keeps prompts, names, and labels crisp and easy to scan on mobile screens.

```yaml
typography:
  display-lg:
    fontFamily: "Baloo 2"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 46px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Baloo 2"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Baloo 2"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Baloo 2"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 800
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 21px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 15px
    fontWeight: 800
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Mobile-first single-column flow built for `390px` viewports with generous `20px` page margins, `16px` card gutters, and `24px` section spacing. Tap targets are at least `48px` tall so thumbs never miss.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 20px
```

## Elevation & Depth

Cards, name bubbles, and keypad buttons use **tactile clay-morphism**:
- **Thick friendly outlines:** `2.5px`–`3px` solid `#4A322C` (`outline`) borders frame every interactive clay piece.
- **Puffy 3D clay volume:** Combine a soft top-left inner highlight (`inset 0 4px 0 rgba(255,255,255,0.7)`), a subtle bottom-right inner shade (`inset 0 -4px 0 rgba(74,50,44,0.12)`), and a crisp offset cocoa drop shadow (`0 5px 0 #4A322C`) or soft ambient lift (`0 8px 20px rgba(74,50,44,0.1)`).
- **No glassmorphism or backdrop blur:** Surfaces are opaque, matte-satin pastel clay.

## Shapes

Every corner is generously rounded so nothing feels sharp or mechanical. Name cards and photo cards use `24px`–`28px` radii, buttons and keypad keys use `20px` or `full` pill radii, and badges are circular (`9999px`).

```yaml
rounded:
  sm: 12px
  DEFAULT: 18px
  md: 24px
  lg: 28px
  xl: 36px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel like pressing soft modeling clay—quick, bouncy, and tactile. Buttons compress downward on press (`translateY(3px)`) while reducing their bottom shadow, then spring back gently. Decorative stars and clay blobs stay static or subtly bob only on hover/focus.

```yaml
motion:
  squish-press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  card-pop:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  modal-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.9, 0.3, 1.1)
```

## Voice & Content Strategy

Warm, encouraging, and playful—like a friend hosting a cozy craft night.
- **Tone:** Cheerful, informal, and reassuring ("Tap your name to begin", "Have fun and get your hands messy!").
- **Capitalisation:** Sentence case for prompts and hints; Title Case for the app title ("Clay Club") and friend names.
- **Numbers:** Clear `1`, `2`, `3` badges for the three sculpting challenges and chunky `0`–`9` digits on the secret code keypad.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
