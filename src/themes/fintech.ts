import type { Theme } from "./types";
import { leelerCore } from "./core";

/**
 * Leeler Fintech — for data-heavy apps, dashboards, and financial tools.
 * Deeper surfaces, higher contrast, teal tuned for charts and KPIs.
 */
export const leelerFintech: Theme = {
  id: "leeler-fintech",
  name: "Leeler Fintech",
  description: "Data-dense dashboards and financial products. Inherits core typography and shape language.",
  light: {
    colors: {
      ...leelerCore.light.colors,
      primary: "15 118 110",
      primarySubtle: "153 246 228",
      background: "248 250 252",
      surface: "255 255 255",
      surfaceRaised: "241 245 249",
      border: "226 232 240",
      text: "15 23 42",
      textMuted: "100 116 139",
      info: "59 130 246",
      infoForeground: "255 255 255",
    },
  },
  dark: {
    colors: {
      ...leelerCore.dark.colors,
      primary: "45 212 191",
      primarySubtle: "4 47 46",
      background: "10 10 20",
      surface: "17 17 34",
      surfaceRaised: "22 22 42",
      border: "38 38 60",
      text: "248 250 252",
      textMuted: "148 163 184",
      info: "96 165 250",
      infoForeground: "15 23 42",
    },
  },
};
