export const typography = {
  fontFamily: {
    sans: "var(--font-inter), ui-sans-serif, system-ui, sans-serif",
    serif: "var(--font-playfair), ui-serif, Georgia, serif",
    mono: "ui-monospace, 'SF Mono', Menlo, monospace",
  },
  fontSize: {
    "2xs": { size: "10px", lineHeight: "14px", letterSpacing: "0.02em" },
    xs: { size: "12px", lineHeight: "16px", letterSpacing: "0.01em" },
    sm: { size: "14px", lineHeight: "20px", letterSpacing: "0" },
    base: { size: "16px", lineHeight: "24px", letterSpacing: "0" },
    lg: { size: "18px", lineHeight: "28px", letterSpacing: "-0.01em" },
    xl: { size: "20px", lineHeight: "28px", letterSpacing: "-0.01em" },
    "2xl": { size: "24px", lineHeight: "32px", letterSpacing: "-0.02em" },
    "3xl": { size: "30px", lineHeight: "36px", letterSpacing: "-0.02em" },
    "4xl": { size: "36px", lineHeight: "40px", letterSpacing: "-0.03em" },
    "5xl": { size: "48px", lineHeight: "52px", letterSpacing: "-0.03em" },
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
} as const;
