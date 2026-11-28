---
name: "Portal Ventas Design System"
description: "A clean, minimalist SaaS sales and inventory management design system built for clarity, high-contrast scannability, and effortless daily operations."
---

## Overview

Portal Ventas is a modern, minimalist SaaS administrative interface tailored for small businesses, retail shops, and growing entrepreneurs. The visual language prioritizes operational clarity: a calm, ultra-light neutral canvas frames crisp white cards with subtle borders and soft ambient elevation. Color is used with strict discipline—deep SaaS blue anchors primary navigation and actions, while semantic green, amber, and red communicate inventory health at a glance without visual noise.

## Colors

The palette pairs a confident, accessible SaaS Blue primary with a cool slate-gray workspace background and pure white card surfaces. Semantic status hues are reserved exclusively for inventory states, movement types, and destructive actions.

- **Primary:** Deep SaaS Blue (`#1D4ED8`) for primary calls to action, active navigation states, and chart highlights.
- **Surfaces:** Cool light gray (`#F8FAFC`) for the main workspace canvas, paired with pure white (`#FFFFFF`) for cards, modals, and the sidebar.
- **Semantic Status:** Green (`#15803D`) for available stock and inventory entries; Amber (`#B45309`) for low-stock warnings and adjustments; Red (`#B91C1C`) for out-of-stock alerts, inventory exits, and delete actions.

```yaml
colors:
  primary: "#1D4ED8"
  on-primary: "#FFFFFF"
  primary-container: "#EFF6FF"
  on-primary-container: "#1E3A8A"
  surface: "#F8FAFC"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F5F9"
  surface-container: "#E2E8F0"
  on-surface: "#0F172A"
  on-surface-variant: "#475569"
  outline: "#CBD5E1"
  outline-variant: "#E2E8F0"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  error: "#B91C1C"
  on-error: "#FFFFFF"
  error-container: "#FEE2E2"
  on-error-container: "#7F1D1D"
```

## Typography

Portal Ventas uses **Alata** for crisp, geometric headings and KPI figures, **Instrument Sans** for highly legible UI labels and dense table data, and **Source Code Pro** for product SKU codes and tabular numeric identifiers. All currency and stock counts apply `tabular-nums` for vertical alignment.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Alata"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a persistent `256px` left sidebar on desktop (`lg:` and above) paired with a sticky `64px` top bar and a fluid main content area capped at `1360px`. On tablet and mobile viewports, the sidebar collapses into an accessible slide-over drawer, multi-column KPI and chart grids stack cleanly into 1 or 2 columns, and data tables scroll horizontally inside their card containers. Spacing follows a strict `4px` / `8px` grid.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on tonal contrast between the `#F8FAFC` canvas and `#FFFFFF` cards, reinforced by subtle `1px` `outline-variant` (`#E2E8F0`) borders and soft ambient shadows (`0 1px 3px rgba(15, 23, 42, 0.04)`). Modals and floating menus elevate with a diffused `0 20px 25px -5px rgba(15, 23, 42, 0.1)` shadow over a dark translucent backdrop.

## Shapes

Corners are gently rounded to feel approachable yet structured. Cards and modals use `12px` (`md`), interactive inputs and buttons use `8px` (`DEFAULT`), and status badges use full pill rounding (`full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel crisp and immediate. Button hovers, table row highlights, and filter transitions complete in `120ms`. Modals and mobile navigation drawers enter with a smooth `200ms` deceleration curve and exit in `150ms`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

All interface copy is written in clear, direct Mexican Spanish using sentence case. Actions begin with specific verbs ("+ Nuevo producto", "Guardar producto", "Exportar inventario"). Currency values use Mexican Pesos (`$12,450.00 MXN` or `$1,250 MXN` in compact cells) and dates follow `DD/MM/AAAA` format. Empty and warning states remain helpful and calm, guiding the user directly to the next corrective step.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html`: `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html`: `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html`: `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html`: `table-standard`, `table-interactive`, `table-selectable`
