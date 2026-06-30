import type { Theme } from "./types";

/**
 * Leeler Core — the default brand identity.
 * Dark-first editorial aesthetic with Cool Cyan accent.
 * Derived from nathan-portfolio: black surfaces, serif headings, pill controls.
 */
export const leelerCore: Theme = {
  id: "leeler-core",
  name: "Leeler Core",
  description: "Default brand theme. Dark editorial surfaces with Cool Cyan accent.",
  light: {
    colors: {
      primary: "8 145 178",
      primarySubtle: "207 250 254",
      primaryForeground: "255 255 255",
      background: "250 250 250",
      surface: "255 255 255",
      surfaceRaised: "244 244 245",
      border: "228 228 231",
      borderSubtle: "244 244 245",
      text: "9 9 11",
      textMuted: "113 113 122",
      textInverse: "250 250 250",
      success: "22 163 74",
      successForeground: "255 255 255",
      warning: "217 119 6",
      warningForeground: "255 255 255",
      danger: "220 38 38",
      dangerForeground: "255 255 255",
      info: "8 145 178",
      infoForeground: "255 255 255",
    },
  },
  dark: {
    colors: {
      primary: "34 211 238",
      primarySubtle: "22 78 99",
      primaryForeground: "8 47 73",
      background: "0 0 0",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "39 39 42",
      borderSubtle: "24 24 27",
      text: "250 250 250",
      textMuted: "161 161 170",
      textInverse: "9 9 11",
      success: "74 222 128",
      successForeground: "9 9 11",
      warning: "251 191 36",
      warningForeground: "9 9 11",
      danger: "248 113 113",
      dangerForeground: "9 9 11",
      info: "34 211 238",
      infoForeground: "8 47 73",
    },
  },
};
