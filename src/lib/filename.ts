import { slugify } from "./slugify";

/** Builds `[categoria]-[tipo]-[fecha]-[titulo-corto].[ext]`, e.g. `redes-sociales-post-cuadrado-2026-07-30-vuelta-al-cole.png`. */
export function buildFilename(params: {
  categorySlug: string;
  typeSlug: string;
  title: string;
  ext: string;
  date?: Date;
}): string {
  const { categorySlug, typeSlug, title, ext, date = new Date() } = params;
  const isoDate = date.toISOString().slice(0, 10);
  const shortTitle = slugify(title || "sin-titulo").slice(0, 40).replace(/-$/, "") || "sin-titulo";
  return `${categorySlug}-${typeSlug}-${isoDate}-${shortTitle}.${ext}`;
}
