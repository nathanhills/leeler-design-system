/**
 * Palette candidates for Leeler tuning.
 * Each direction varies hue, saturation, or depth while keeping dark-first neutrals.
 */

export interface PaletteVariant {
  id: string;
  name: string;
  tagline: string;
  character: string;
  hex: { primary: string; primaryLight: string };
  dark: {
    primary: string;
    primarySubtle: string;
    primaryForeground: string;
    background: string;
    surface: string;
    surfaceRaised: string;
    border: string;
    text: string;
    textMuted: string;
  };
  light: {
    primary: string;
    primarySubtle: string;
    primaryForeground: string;
    background: string;
    surface: string;
    border: string;
    text: string;
    textMuted: string;
  };
}

export const paletteCandidates: PaletteVariant[] = [
  {
    id: "classic-tiffany",
    name: "Classic Tiffany",
    tagline: "True Pantone 1837",
    character: "Iconic, balanced blue-green. The reference Tiffany tone.",
    hex: { primary: "#0DBAB5", primaryLight: "#0D9494" },
    dark: {
      primary: "13 186 181",
      primarySubtle: "19 78 74",
      primaryForeground: "9 9 11",
      background: "0 0 0",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "39 39 42",
      text: "250 250 250",
      textMuted: "161 161 170",
    },
    light: {
      primary: "13 148 148",
      primarySubtle: "204 251 241",
      primaryForeground: "255 255 255",
      background: "250 250 250",
      surface: "255 255 255",
      border: "228 228 231",
      text: "9 9 11",
      textMuted: "113 113 122",
    },
  },
  {
    id: "bright-mint",
    name: "Bright Mint",
    tagline: "Luminous & energetic",
    character: "Higher value, more mint. Pops harder on black — great for lab/experiments.",
    hex: { primary: "#40C9C3", primaryLight: "#2BA8A3" },
    dark: {
      primary: "64 201 195",
      primarySubtle: "17 94 89",
      primaryForeground: "4 47 46",
      background: "0 0 0",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "39 39 42",
      text: "250 250 250",
      textMuted: "161 161 170",
    },
    light: {
      primary: "43 168 164",
      primarySubtle: "240 253 250",
      primaryForeground: "255 255 255",
      background: "250 250 250",
      surface: "255 255 255",
      border: "228 228 231",
      text: "9 9 11",
      textMuted: "113 113 122",
    },
  },
  {
    id: "deep-lagoon",
    name: "Deep Lagoon",
    tagline: "Rich & grounded",
    character: "Deeper, slightly greener. Feels premium and fintech-ready.",
    hex: { primary: "#14B8A6", primaryLight: "#0F766E" },
    dark: {
      primary: "20 184 166",
      primarySubtle: "4 47 46",
      primaryForeground: "4 47 46",
      background: "0 0 0",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "39 39 42",
      text: "250 250 250",
      textMuted: "161 161 170",
    },
    light: {
      primary: "15 118 110",
      primarySubtle: "204 251 241",
      primaryForeground: "255 255 255",
      background: "250 250 250",
      surface: "255 255 255",
      border: "228 228 231",
      text: "9 9 11",
      textMuted: "113 113 122",
    },
  },
  {
    id: "cool-cyan",
    name: "Cool Cyan",
    tagline: "Blue-leaning teal",
    character: "Shifts toward cyan — more digital, less jewelry. Distinct from generic blue.",
    hex: { primary: "#22D3EE", primaryLight: "#0891B2" },
    dark: {
      primary: "34 211 238",
      primarySubtle: "22 78 99",
      primaryForeground: "8 47 73",
      background: "0 0 0",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "39 39 42",
      text: "250 250 250",
      textMuted: "161 161 170",
    },
    light: {
      primary: "8 145 178",
      primarySubtle: "207 250 254",
      primaryForeground: "255 255 255",
      background: "250 250 250",
      surface: "255 255 255",
      border: "228 228 231",
      text: "9 9 11",
      textMuted: "113 113 122",
    },
  },
  {
    id: "muted-jewel",
    name: "Muted Jewel",
    tagline: "Understated luxury",
    character: "Desaturated, quieter teal. Accent whispers instead of shouts — editorial restraint.",
    hex: { primary: "#5BA8AC", primaryLight: "#3D8589" },
    dark: {
      primary: "91 168 172",
      primarySubtle: "30 58 60",
      primaryForeground: "9 9 11",
      background: "0 0 0",
      surface: "24 24 27",
      surfaceRaised: "39 39 42",
      border: "39 39 42",
      text: "250 250 250",
      textMuted: "161 161 170",
    },
    light: {
      primary: "61 133 137",
      primarySubtle: "224 242 243",
      primaryForeground: "255 255 255",
      background: "250 250 250",
      surface: "255 255 255",
      border: "228 228 231",
      text: "9 9 11",
      textMuted: "113 113 122",
    },
  },
  {
    id: "warm-charcoal",
    name: "Classic Tiffany + Warm Neutrals",
    tagline: "Same teal, warmer surfaces",
    character: "Keeps Tiffany teal but shifts zinc neutrals toward warm charcoal. Softer, more human.",
    hex: { primary: "#0DBAB5", primaryLight: "#0D9494" },
    dark: {
      primary: "13 186 181",
      primarySubtle: "19 78 74",
      primaryForeground: "9 9 11",
      background: "12 10 9",
      surface: "28 25 23",
      surfaceRaised: "41 37 36",
      border: "41 37 36",
      text: "250 250 249",
      textMuted: "168 162 158",
    },
    light: {
      primary: "13 148 148",
      primarySubtle: "204 251 241",
      primaryForeground: "255 255 255",
      background: "250 250 249",
      surface: "255 255 255",
      border: "231 229 228",
      text: "28 25 23",
      textMuted: "120 113 108",
    },
  },
];
