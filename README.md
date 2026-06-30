# Leeler Design System

A personal brand design system for everything Nathan builds — portfolio, experiments, fintech tools, home automation, and beyond.

## Brand DNA

| Trait | Expression |
|-------|------------|
| **Signature color** | Cool Cyan (`#22D3EE` dark / `#0891B2` light) — digital, precise |
| **Mode** | Dark-first — true black backgrounds, zinc surfaces |
| **Typography** | Inter (UI) + Playfair Display (headings) — editorial + functional |
| **Shape** | Generous rounding — pill controls, soft 24px cards |
| **Tone** | Professional craft with experimental curiosity |

## Architecture

```
Leeler Design System
├── Foundations (constant across all projects)
│   ├── Typography — Inter + Playfair pairing
│   ├── Spacing — 4px base grid
│   ├── Radius — pill + 3xl card language
│   └── Motion — 120–320ms, ease-out defaults
│
├── Themes (swappable per project/feature)
│   ├── leeler-core — default brand identity
│   ├── leeler-fintech — dashboards, data, KPIs
│   └── leeler-lab — experiments, prototypes
│
└── Adapters (platform-specific wiring)
    ├── adapters/web/leeler.css — CSS variables for Next.js
    ├── adapters/web/tailwind-preset.js — Tailwind v4 preset
    └── adapters/tokens/tokens.json — W3C design tokens
```

**Foundations stay fixed.** Themes swap color values. Components never change class names.

## Quick Start (Next.js)

```bash
# Link or copy this package into your project
```

```css
/* app/globals.css */
@import "tailwindcss";
@import "../path-to/leeler/adapters/web/leeler.css";

@theme inline {
  --color-primary: rgb(var(--leeler-primary));
  --font-sans: var(--font-inter);
  --font-serif: var(--font-playfair);
}
```

```tsx
// app/layout.tsx
<html lang="en" data-theme="leeler-core" className="dark">
```

## Branching a New Theme

```ts
import { extendTheme, leelerCore } from "@leeler/design-system";

export const homeOps = extendTheme(leelerCore, {
  id: "leeler-home",
  name: "Leeler Home",
  description: "Home automation dashboard",
  dark: {
    colors: {
      primary: "74 222 128", // green accent for device status
    },
  },
});
```

## Projects to Integrate

| Project | Current state | Target theme |
|---------|--------------|--------------|
| `nathan-portfolio` | Hardcoded zinc/black | `leeler-core` |
| `ui-kit` | Generic blue default | `leeler-fintech` + shared tokens |

## What's Next

1. **Review** — Does the teal feel right? Adjust in `src/themes/core.ts`
2. **Integrate** — Wire into `nathan-portfolio` as proof of concept
3. **Extend ui-kit** — Add `leelerCore` preset alongside `intuitProTheme`
4. **Components** — Document Leeler-specific patterns (pill nav, editorial cards)
