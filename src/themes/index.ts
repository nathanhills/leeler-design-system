export type { Theme, ThemeTokens, ThemeColorTokens } from "./types";
export { createTheme, extendTheme } from "./createTheme";
export { leelerCore } from "./core";
export { leelerFintech } from "./fintech";
export { leelerLab } from "./lab";

export const themes = {
  core: () => import("./core").then((m) => m.leelerCore),
  fintech: () => import("./fintech").then((m) => m.leelerFintech),
  lab: () => import("./lab").then((m) => m.leelerLab),
} as const;
