import type { Theme, ThemeColorTokens } from "./types";

export function createTheme(
  meta: Pick<Theme, "id" | "name" | "description">,
  variants: { light: ThemeColorTokens; dark: ThemeColorTokens }
): Theme {
  return {
    ...meta,
    light: { colors: variants.light },
    dark: { colors: variants.dark },
  };
}

/**
 * Merge a base theme with overrides — the primary way to branch themes.
 *
 * @example
 * const homeOps = extendTheme(leelerCore, {
 *   id: "leeler-home",
 *   name: "Leeler Home",
 *   description: "Home automation dashboard",
 *   dark: { colors: { primary: "74 222 128" } },
 * });
 */
export function extendTheme(
  base: Theme,
  overrides: {
    id?: string;
    name?: string;
    description?: string;
    light?: Partial<ThemeColorTokens>;
    dark?: Partial<ThemeColorTokens>;
  }
): Theme {
  return {
    id: overrides.id ?? base.id,
    name: overrides.name ?? base.name,
    description: overrides.description ?? base.description,
    light: {
      colors: { ...base.light.colors, ...overrides.light },
    },
    dark: {
      colors: { ...base.dark.colors, ...overrides.dark },
    },
  };
}
