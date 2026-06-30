/**
 * Color values use space-separated RGB channels: "13 186 181"
 * This enables Tailwind opacity modifiers: bg-primary/50
 */
export interface ThemeColorTokens {
  primary: string;
  primarySubtle: string;
  primaryForeground: string;
  background: string;
  surface: string;
  surfaceRaised: string;
  border: string;
  borderSubtle: string;
  text: string;
  textMuted: string;
  textInverse: string;
  success: string;
  successForeground: string;
  warning: string;
  warningForeground: string;
  danger: string;
  dangerForeground: string;
  info: string;
  infoForeground: string;
}

export interface ThemeTokens {
  colors: ThemeColorTokens;
}

export interface Theme {
  id: string;
  name: string;
  description: string;
  light: ThemeTokens;
  dark: ThemeTokens;
}
