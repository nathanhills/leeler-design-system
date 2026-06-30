# Leeler Brand Principles

## 1. Recognizable at a glance

Someone should be able to open any Leeler-built product and feel the same hand behind it — even before reading a logo. The teal accent on black, the serif headline, the pill-shaped navigation: these are signatures, not defaults.

## 2. Dark-first, light-capable

Leeler products default to dark mode. Light mode is supported but secondary. This matches how tools are used (evening tinkering, focused work sessions) and creates a consistent mood across portfolio, dashboards, and experiments.

## 3. Editorial meets functional

Playfair Display carries voice and personality in headings. Inter handles everything else — navigation, body copy, data labels. Never swap these roles.

## 4. Restraint with intention

Color is used sparingly. Teal appears for primary actions, active states, and key data highlights. Everything else lives in the zinc neutral scale. When color shows up, it means something.

## 5. Soft geometry

Corners are generous. Navigation pills are fully rounded. Cards use 24px radius. Buttons default to pill shape on marketing surfaces, rounded-lg on dense data UIs. Sharp corners are the exception.

## 6. Branch, don't fork

New features get themes, not new design systems. `extendTheme()` overrides only what's different — a green accent for home automation, a brighter teal for lab experiments. Typography, spacing, and shape language stay constant.

## Voice & Tone

- **Clear** — Say what things do, not what they could be
- **Curious** — Experiments are celebrated, not hidden
- **Crafted** — Details matter; transitions are smooth, spacing is intentional
- **Direct** — No filler, no corporate warmth

## Do / Don't

| Do | Don't |
|----|-------|
| Use teal for one primary action per view | Flood the UI with teal |
| Pair serif headings with sans body | Use Playfair for UI labels |
| Keep backgrounds true black or zinc-900 | Use blue-gray "dark mode" backgrounds |
| Use pill buttons on landing/marketing pages | Use pills in dense data tables |
| Branch themes with `extendTheme()` | Copy-paste color values into projects |
