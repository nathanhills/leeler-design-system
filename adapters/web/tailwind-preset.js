/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "rgb(var(--leeler-primary) / <alpha-value>)",
          subtle: "rgb(var(--leeler-primary-subtle) / <alpha-value>)",
          foreground: "rgb(var(--leeler-primary-foreground) / <alpha-value>)",
        },
        background: "rgb(var(--leeler-background) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--leeler-surface) / <alpha-value>)",
          raised: "rgb(var(--leeler-surface-raised) / <alpha-value>)",
        },
        border: {
          DEFAULT: "rgb(var(--leeler-border) / <alpha-value>)",
          subtle: "rgb(var(--leeler-border-subtle) / <alpha-value>)",
        },
        text: {
          DEFAULT: "rgb(var(--leeler-text) / <alpha-value>)",
          muted: "rgb(var(--leeler-text-muted) / <alpha-value>)",
          inverse: "rgb(var(--leeler-text-inverse) / <alpha-value>)",
        },
        success: {
          DEFAULT: "rgb(var(--leeler-success) / <alpha-value>)",
          foreground: "rgb(var(--leeler-success-foreground) / <alpha-value>)",
        },
        warning: {
          DEFAULT: "rgb(var(--leeler-warning) / <alpha-value>)",
          foreground: "rgb(var(--leeler-warning-foreground) / <alpha-value>)",
        },
        danger: {
          DEFAULT: "rgb(var(--leeler-danger) / <alpha-value>)",
          foreground: "rgb(var(--leeler-danger-foreground) / <alpha-value>)",
        },
        info: {
          DEFAULT: "rgb(var(--leeler-info) / <alpha-value>)",
          foreground: "rgb(var(--leeler-info-foreground) / <alpha-value>)",
        },
        leeler: {
          teal: {
            50: "rgb(236 254 255 / <alpha-value>)",
            100: "rgb(207 250 254 / <alpha-value>)",
            200: "rgb(165 243 252 / <alpha-value>)",
            300: "rgb(103 232 249 / <alpha-value>)",
            400: "rgb(34 211 238 / <alpha-value>)",
            500: "rgb(34 211 238 / <alpha-value>)",
            600: "rgb(8 145 178 / <alpha-value>)",
            700: "rgb(14 116 144 / <alpha-value>)",
            800: "rgb(21 94 117 / <alpha-value>)",
            900: "rgb(22 78 99 / <alpha-value>)",
            950: "rgb(8 47 73 / <alpha-value>)",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "ui-serif", "Georgia", "serif"],
        mono: ["ui-monospace", "SF Mono", "Menlo", "monospace"],
      },
      borderRadius: {
        sm: "var(--leeler-radius-sm)",
        md: "var(--leeler-radius-md)",
        lg: "var(--leeler-radius-lg)",
        xl: "var(--leeler-radius-xl)",
        "2xl": "var(--leeler-radius-2xl)",
        "3xl": "var(--leeler-radius-3xl)",
        full: "var(--leeler-radius-full)",
      },
      transitionDuration: {
        fast: "var(--leeler-duration-fast)",
        base: "var(--leeler-duration-base)",
        slow: "var(--leeler-duration-slow)",
      },
      transitionTimingFunction: {
        leeler: "var(--leeler-easing)",
      },
      boxShadow: {
        glow: "0 0 24px rgb(var(--leeler-primary) / 0.25)",
      },
    },
  },
};
