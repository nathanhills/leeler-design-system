# Getting Started

## Install

This package is currently local. Reference it from sibling projects:

```json
{
  "dependencies": {
    "@leeler/design-system": "file:../Design Agent"
  }
}
```

Or copy `adapters/web/leeler.css` and `adapters/web/tailwind-preset.js` directly.

## Web (Next.js + Tailwind v4)

### 1. Import CSS variables

```css
/* app/globals.css */
@import "tailwindcss";
@import "@leeler/design-system/adapters/web/leeler.css";
```

### 2. Load fonts

```tsx
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
```

### 3. Set theme on root

```tsx
<html lang="en" data-theme="leeler-core" className={`${inter.variable} ${playfair.variable} dark`}>
```

### 4. Use semantic classes

```tsx
<main className="bg-background text-text min-h-screen">
  <h1 className="font-serif text-4xl font-extrabold tracking-tight">
    Leeler
  </h1>
  <p className="text-text-muted text-lg">
    A unified design language.
  </p>
  <button className="leeler-pill px-5 py-2 bg-primary text-primary-foreground text-sm font-medium">
    Get started
  </button>
  <div className="leeler-card p-8 mt-8">
    <h3 className="text-2xl font-bold">Card</h3>
    <p className="text-text-muted">Rounded 24px, zinc surface.</p>
  </div>
</main>
```

## React Native (ui-kit)

Add a Leeler preset to `packages/ui/src/theme/presets/`:

```ts
import { createTheme } from "../createTheme";
import { leelerCore } from "@leeler/design-system";

export const leelerTheme = createTheme({
  light: leelerCore.light,
  dark: leelerCore.dark,
});
```

Then wrap your app:

```tsx
import { ThemeProvider, leelerTheme } from "@ui-kit/ui";

<ThemeProvider theme={leelerTheme}>
  {children}
</ThemeProvider>
```

## Switching Themes Per Feature

Set `data-theme` on a section or route wrapper:

```tsx
{/* Portfolio — core brand */}
<html data-theme="leeler-core">

{/* Wallet experiment — fintech */}
<main data-theme="leeler-fintech">

{/* Tinkering sandbox — lab */}
<div data-theme="leeler-lab">
```

## Creating a Custom Branch

```ts
import { extendTheme, leelerCore } from "@leeler/design-system";

export const walletTheme = extendTheme(leelerCore, {
  id: "leeler-wallet",
  name: "Leeler Wallet",
  description: "Personal finance experiment",
  dark: {
    colors: {
      primary: "45 212 191",
      surface: "17 17 34",
    },
  },
});
```

Only override what differs. Everything else inherits from core.

## Token Reference

| Token | CSS Variable | Tailwind Class |
|-------|-------------|----------------|
| Primary | `--leeler-primary` | `bg-primary`, `text-primary` |
| Background | `--leeler-background` | `bg-background` |
| Surface | `--leeler-surface` | `bg-surface` |
| Text | `--leeler-text` | `text-text` |
| Muted text | `--leeler-text-muted` | `text-text-muted` |
| Border | `--leeler-border` | `border-border` |
| Card radius | `--leeler-radius-3xl` | `rounded-3xl` |
| Pill radius | `--leeler-radius-full` | `rounded-full` |
