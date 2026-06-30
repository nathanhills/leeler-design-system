# AGENTS.md

## Cursor Cloud specific instructions

### What this is
`@leeler/design-system` is a **TypeScript design-token/theme library** (ESM), not a runnable app. There is no server, build output (`noEmit`), test suite, or lint config. The product is the exported tokens/themes consumed by other projects (Next.js/Tailwind, React Native).

### Commands
- Typecheck (the only npm script, doubles as the lint/build gate): `npm run typecheck` (`tsc --noEmit`).
- There are no `test`/`build`/`dev`/`lint` scripts. Don't invent them.

### Running / exercising the library
- The source is `.ts` with extensionless, `moduleResolution: "bundler"` imports, so plain `node` (and `node --experimental-strip-types`) can't resolve them. Use `npx tsx <file.ts>` to run any throwaway script that imports from `./src`.

### Non-obvious gotchas
- `extendTheme(base, overrides)` takes color overrides **directly** under `light`/`dark` as `Partial<ThemeColorTokens>` (e.g. `dark: { primary: "45 212 191" }`), even though the resulting `Theme` nests them under `dark.colors`. Don't wrap overrides in `{ colors: ... }`.
- `themes` (the object in `src/themes/index.ts`) exposes async loaders (`themes.core()` returns a Promise); the named exports `leelerCore`/`leelerFintech`/`leelerLab` are the synchronous values.
