/**
 * Design tokens for Grupo Elena (Librería Elena).
 *
 * Synced from the real "Grupo Elena Design System" project in Claude Design
 * (claude.ai/design, project 686ad5f0-7873-4c26-8ee1-7ed1d9d37958) —
 * tokens/colors.css, tokens/typography.css and readme.md. `colors` below
 * keeps the short names the templates already use, mapped to the exact
 * hex values from that system (see `palette` for the full raw scale).
 *
 * Logo: the design system's only logo file is a low-res 127×45px PNG
 * (its own readme flags this as a caveat). This session's network policy
 * also blocks downloading it from Claude Design's asset host. Until a
 * higher-res/vector logo is available, `Logo.tsx` uses a wordmark that
 * follows the system's own guidance instead: Poppins type + a rounded
 * corner-square icon "echoing the logo's rounded corner-square icon".
 */

export const palette = {
  green900: "#1d4d13",
  green800: "#276f27",
  green700: "#357a1a",
  green600: "#499a13",
  green500: "#6bb520",
  green400: "#8eca3c",
  green300: "#a9d968",
  green200: "#cdea9a",
  green100: "#e8f6cc",
  lime600: "#a9c60f",
  lime500: "#bbdc12",
  lime400: "#cbe84a",
  lime300: "#dcef82",
  lime100: "#f4faca",
  ink900: "#12200c",
  ink700: "#25391c",
  ink500: "#4a5d3f",
  gray900: "#1a1f17",
  gray700: "#4b5245",
  gray500: "#7a8271",
  gray300: "#c7cdbd",
  gray200: "#e3e6da",
  gray100: "#f2f4ec",
  gray50: "#faf9f4",
  white: "#ffffff",
  black: "#0e140a",
  warning: "#f2c94c",
  danger: "#d64545",
  info: "#2f7fd6",
} as const;

export const colors = {
  ink: palette.ink900, // text-primary / surface-inverse
  green: palette.green600, // color-primary
  greenAlt: palette.green500, // vivid accent green (buttons, bars, bullets)
  greenLight: palette.green200, // soft tint (blobs, light backgrounds)
  yellow: palette.lime500, // color-accent (the brand's real accent is lime, not yellow)
  yellowLight: palette.lime300, // lighter accent tint
  white: palette.white,
} as const;

export const fonts = {
  heading: "var(--font-heading)",
  body: "var(--font-body)",
};

export const radii = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

export const brand = {
  name: "Grupo Elena",
  tagline: "Librería Bazar",
  description: "Proveedor confiable de útiles escolares, papelería, pasamanería, bazar y regalos",
  city: "Piura, Perú",
  phone: "951 526 445",
  shippingNote: "Somos de Piura y hacemos envíos a todo el Perú",
  experience: "Tenemos más de 20 años de experiencia en campañas escolares y navideñas",
};

/** Pixel dimensions for social/presentation canvases (also used as PDF page size in inches: px / 96). */
export const dimensions = {
  squarePost: { width: 1080, height: 1080 },
  quoteCard: { width: 1080, height: 1350 },
  horizontalBanner: { width: 1200, height: 628 },
  verticalStory: { width: 1080, height: 1920 },
  slide: { width: 1280, height: 720 },
} as const;
