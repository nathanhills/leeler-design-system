import type { Theme } from "./types";
import { leelerCore } from "./core";

/**
 * Leeler Lab — for experiments, prototypes, and playful explorations.
 * Brighter cyan, slightly lifted surfaces, more visible accent presence.
 */
export const leelerLab: Theme = {
  id: "leeler-lab",
  name: "Leeler Lab",
  description: "Experimental features and tinkering. Bolder accent, lighter energy.",
  light: {
    colors: {
      ...leelerCore.light.colors,
      primary: "34 211 238",
      primarySubtle: "236 254 255",
      background: "255 255 255",
      surface: "250 250 250",
      surfaceRaised: "244 244 245",
      border: "228 228 231",
      text: "23 23 23",
      textMuted: "82 82 91",
    },
  },
  dark: {
    colors: {
      ...leelerCore.dark.colors,
      primary: "103 232 249",
      primarySubtle: "22 78 99",
      primaryForeground: "8 47 73",
      background: "9 9 11",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "63 63 70",
      text: "255 255 255",
      textMuted: "161 161 170",
    },
  },
};
