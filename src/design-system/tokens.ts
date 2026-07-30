/**
 * Design tokens for Grupo Elena (Librería Elena).
 *
 * Colors come directly from the brand palette saved in Adobe Express
 * ("Marcas" > "Mi tema de color"). Typography has no brand definition yet
 * in that library, so Poppins/Inter are used as a placeholder pairing —
 * swap the font names below once real brand fonts are chosen.
 */

export const colors = {
  ink: "#0E140E", // near-black green, primary text
  green: "#4EE635", // primary brand green
  greenAlt: "#57EF40", // secondary green (buttons, accents)
  greenLight: "#9AE38F", // tint, soft backgrounds
  yellow: "#F2F10F", // primary accent / highlights
  yellowLight: "#F8FC1C", // secondary accent
  white: "#FFFFFF",
} as const;

export const fonts = {
  heading: "var(--font-heading)",
  body: "var(--font-body)",
};

export const brand = {
  name: "Grupo Elena",
  tagline: "Librería Bazar",
  description: "Útiles escolares, bazar, pasamanería y regalos",
  city: "Piura, Perú",
  phone: "951 526 445",
  shippingNote: "Hacemos envíos a todo el Perú",
  experience: "+20 años de experiencia en campañas escolares y navideñas",
};

/** Pixel dimensions for social/presentation canvases (also used as PDF page size in inches: px / 96). */
export const dimensions = {
  squarePost: { width: 1080, height: 1080 },
  quoteCard: { width: 1080, height: 1350 },
  horizontalBanner: { width: 1200, height: 628 },
  verticalStory: { width: 1080, height: 1920 },
  slide: { width: 1280, height: 720 },
} as const;
