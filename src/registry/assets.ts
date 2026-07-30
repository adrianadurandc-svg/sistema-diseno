import { brand, dimensions } from "@/design-system/tokens";
import type { CategoryDefinition } from "@/types/assets";

import { SquarePost } from "@/templates/social/SquarePost";
import { QuoteCard } from "@/templates/social/QuoteCard";
import { HorizontalBanner } from "@/templates/social/HorizontalBanner";
import { VerticalStory } from "@/templates/social/VerticalStory";
import { Proposal } from "@/templates/commercial/Proposal";
import { OnePager } from "@/templates/commercial/OnePager";
import { Deck } from "@/templates/presentations/Deck";
import { CoverSlide } from "@/templates/presentations/CoverSlide";
import { CampaignLandingPreview } from "@/templates/landing/CampaignLandingPreview";

export const categories: CategoryDefinition[] = [
  {
    slug: "redes-sociales",
    label: "Redes Sociales",
    description: "Piezas listas para Instagram, Facebook y WhatsApp.",
    types: [
      {
        slug: "post-cuadrado",
        label: "Post cuadrado (1080x1080)",
        shortLabel: "Post cuadrado",
        description: "Publicación cuadrada para feed.",
        format: "png",
        dimensions: dimensions.squarePost,
        Template: SquarePost,
        titleField: "title",
        fields: [
          { type: "text", key: "title", label: "Título / gancho", placeholder: "¿Por qué no se venden algunos productos?", maxLength: 80 },
          { type: "text", key: "handle", label: "Usuario / handle", placeholder: "@LIBRERIAELENA" },
          { type: "text", key: "hook", label: "Frase dentro de la ola (opcional)", placeholder: "¿TE HA PASADO?", maxLength: 60 },
          { type: "textarea", key: "text", label: "Texto de apoyo", rows: 3, maxLength: 220 },
          { type: "text", key: "highlight", label: "Dato clave / oferta (opcional)", placeholder: "20% dcto. en útiles" },
          { type: "text", key: "footerNote", label: "Pie de página", placeholder: `${brand.name} · ${brand.phone}` },
        ],
        defaultContent: {
          title: "",
          handle: "@LIBRERIAELENA",
          hook: "",
          text: "",
          highlight: "",
          footerNote: `${brand.name} · ${brand.phone}`,
        },
      },
      {
        slug: "tarjeta-cotizacion",
        label: "Tarjeta de cotización",
        shortLabel: "Tarjeta de cotización",
        description: "Cotización visual para compartir por redes o WhatsApp.",
        format: "png",
        dimensions: dimensions.quoteCard,
        Template: QuoteCard,
        titleField: "client",
        fields: [
          { type: "text", key: "client", label: "Cliente / Para", placeholder: "I.E. San Martín" },
          {
            type: "list",
            key: "items",
            label: "Ítems",
            itemLabel: "Ítem",
            min: 1,
            max: 8,
            itemFields: [
              { type: "text", key: "description", label: "Descripción", placeholder: "Kit escolar completo" },
              { type: "text", key: "quantity", label: "Cantidad", placeholder: "1" },
              { type: "text", key: "price", label: "Precio", placeholder: "S/ 45.00" },
            ],
          },
          { type: "text", key: "total", label: "Total", placeholder: "S/ 450.00" },
          { type: "text", key: "validity", label: "Validez de la oferta", placeholder: "Válida hasta el 15/03/2026" },
          { type: "text", key: "contact", label: "Contacto", placeholder: brand.phone },
        ],
        defaultContent: {
          client: "",
          items: [{ description: "", quantity: "1", price: "" }],
          total: "",
          validity: "",
          contact: brand.phone,
        },
      },
      {
        slug: "banner-horizontal",
        label: "Banner horizontal (1200x628)",
        shortLabel: "Banner horizontal",
        description: "Banner para Facebook, campañas o encabezados web.",
        format: "png",
        dimensions: dimensions.horizontalBanner,
        Template: HorizontalBanner,
        titleField: "title",
        fields: [
          { type: "text", key: "title", label: "Título", maxLength: 70 },
          { type: "text", key: "subtitle", label: "Subtítulo", maxLength: 100 },
          { type: "text", key: "cta", label: "Llamado a la acción", placeholder: `Escríbenos al ${brand.phone}` },
          { type: "image", key: "image", label: "Imagen (opcional)" },
        ],
        defaultContent: { title: "", subtitle: "", cta: `Escríbenos al ${brand.phone}` },
      },
      {
        slug: "historia-vertical",
        label: "Historia vertical (1080x1920)",
        shortLabel: "Historia vertical",
        description: "Para Instagram/Facebook Stories.",
        format: "png",
        dimensions: dimensions.verticalStory,
        Template: VerticalStory,
        titleField: "title",
        fields: [
          { type: "text", key: "title", label: "Título", maxLength: 60 },
          { type: "textarea", key: "text", label: "Texto de apoyo", rows: 3, maxLength: 160 },
          { type: "text", key: "cta", label: "Llamado a la acción", placeholder: "Desliza para más info" },
          { type: "image", key: "image", label: "Imagen de fondo (opcional)" },
        ],
        defaultContent: { title: "", text: "", cta: "" },
      },
    ],
  },
  {
    slug: "comercial",
    label: "Comercial",
    description: "Documentos para enviar a clientes y prospectos.",
    types: [
      {
        slug: "oferta-comercial",
        label: "Oferta / propuesta comercial",
        shortLabel: "Propuesta comercial",
        description: "Documento PDF con servicios, precios y condiciones.",
        format: "pdf-document",
        Template: Proposal,
        titleField: "title",
        fields: [
          { type: "text", key: "clientName", label: "Cliente / Empresa" },
          { type: "text", key: "title", label: "Título de la propuesta", placeholder: "Suministro escolar 2026" },
          { type: "textarea", key: "intro", label: "Resumen / introducción", rows: 3 },
          {
            type: "list",
            key: "services",
            label: "Servicios incluidos",
            itemLabel: "Servicio",
            min: 1,
            max: 8,
            itemFields: [
              { type: "text", key: "name", label: "Nombre del servicio" },
              { type: "textarea", key: "description", label: "Descripción", rows: 2 },
            ],
          },
          {
            type: "list",
            key: "pricingItems",
            label: "Ítems de precio",
            itemLabel: "Ítem",
            min: 1,
            max: 8,
            itemFields: [
              { type: "text", key: "item", label: "Ítem" },
              { type: "text", key: "price", label: "Precio" },
            ],
          },
          { type: "text", key: "total", label: "Total" },
          { type: "textarea", key: "conditions", label: "Condiciones", rows: 3 },
          { type: "text", key: "validity", label: "Validez de la propuesta", placeholder: "15 días" },
          { type: "text", key: "contactPhone", label: "Teléfono de contacto", placeholder: brand.phone },
        ],
        defaultContent: {
          clientName: "",
          title: "",
          intro: "",
          services: [{ name: "", description: "" }],
          pricingItems: [{ item: "", price: "" }],
          total: "",
          conditions: "",
          validity: "",
          contactPhone: brand.phone,
        },
      },
      {
        slug: "one-pager-servicio",
        label: "One-pager de servicio",
        shortLabel: "One-pager",
        description: "Resumen de un servicio en una sola página PDF.",
        format: "pdf-document",
        Template: OnePager,
        titleField: "serviceName",
        fields: [
          { type: "text", key: "serviceName", label: "Nombre del servicio" },
          { type: "textarea", key: "description", label: "Descripción", rows: 3 },
          {
            type: "list",
            key: "benefits",
            label: "Beneficios",
            itemLabel: "Beneficio",
            min: 1,
            max: 6,
            itemFields: [{ type: "text", key: "text", label: "Beneficio" }],
          },
          {
            type: "list",
            key: "steps",
            label: "Cómo funciona",
            itemLabel: "Paso",
            min: 1,
            max: 6,
            itemFields: [{ type: "text", key: "text", label: "Paso" }],
          },
          { type: "text", key: "priceRange", label: "Precio / rango", placeholder: "Desde S/ 80.00" },
          { type: "textarea", key: "testimonial", label: "Testimonio (opcional)", rows: 2 },
          { type: "text", key: "contactPhone", label: "Teléfono de contacto", placeholder: brand.phone },
        ],
        defaultContent: {
          serviceName: "",
          description: "",
          benefits: [{ text: "" }],
          steps: [{ text: "" }],
          priceRange: "",
          testimonial: "",
          contactPhone: brand.phone,
        },
      },
    ],
  },
  {
    slug: "presentaciones",
    label: "Presentaciones",
    description: "Decks y portadas para reuniones y campañas.",
    types: [
      {
        slug: "deck-corto",
        label: "Deck corto (5-8 diapositivas)",
        shortLabel: "Deck corto",
        description: "Presentación breve en PDF, una diapositiva por página.",
        format: "pdf-slide",
        dimensions: dimensions.slide,
        Template: Deck,
        fields: [
          {
            type: "list",
            key: "slides",
            label: "Diapositivas (la primera se usa como portada)",
            itemLabel: "Diapositiva",
            min: 5,
            max: 8,
            itemFields: [
              { type: "text", key: "title", label: "Título" },
              { type: "textarea", key: "body", label: "Contenido (una idea por línea)", rows: 4 },
            ],
          },
        ],
        defaultContent: {
          slides: Array.from({ length: 5 }, () => ({ title: "", body: "" })),
        },
      },
      {
        slug: "portada-presentacion",
        label: "Portada de presentación",
        shortLabel: "Portada",
        description: "Diapositiva de portada en PDF (16:9).",
        format: "pdf-slide",
        dimensions: dimensions.slide,
        Template: CoverSlide,
        titleField: "title",
        fields: [
          { type: "text", key: "title", label: "Título" },
          { type: "text", key: "subtitle", label: "Subtítulo" },
          { type: "text", key: "author", label: "Autor / fecha (opcional)" },
        ],
        defaultContent: { title: "", subtitle: "", author: "" },
      },
    ],
  },
  {
    slug: "landing",
    label: "Landing Page de Campaña",
    description: "Página HTML autocontenida, lista para publicar en cualquier hosting.",
    types: [
      {
        slug: "landing-campana",
        label: "Landing page de campaña",
        shortLabel: "Landing page",
        description: "Archivo HTML + CSS autocontenido.",
        format: "html",
        Template: CampaignLandingPreview,
        titleField: "campaignName",
        fields: [
          { type: "text", key: "campaignName", label: "Nombre de la campaña", placeholder: "Campaña Escolar 2026" },
          { type: "text", key: "headline", label: "Titular principal" },
          { type: "textarea", key: "subheadline", label: "Subtítulo", rows: 2 },
          { type: "image", key: "heroImage", label: "Imagen principal (opcional)" },
          {
            type: "list",
            key: "benefits",
            label: "Beneficios / razones para elegirnos",
            itemLabel: "Beneficio",
            min: 0,
            max: 6,
            itemFields: [{ type: "text", key: "text", label: "Beneficio" }],
          },
          { type: "text", key: "offerTitle", label: "Título de la oferta", placeholder: "Oferta de campaña escolar" },
          { type: "textarea", key: "offerDetails", label: "Detalles de la oferta", rows: 3 },
          { type: "text", key: "ctaLabel", label: "Texto del botón", placeholder: "Escríbenos por WhatsApp" },
          {
            type: "text",
            key: "ctaLink",
            label: "Enlace del botón",
            placeholder: `https://wa.me/51${brand.phone.replace(/\s+/g, "")}`,
          },
          { type: "text", key: "footerNote", label: "Nota de pie de página", placeholder: `${brand.name} · ${brand.phone}` },
        ],
        defaultContent: {
          campaignName: "",
          headline: "",
          subheadline: "",
          benefits: [],
          offerTitle: "",
          offerDetails: "",
          ctaLabel: "Escríbenos por WhatsApp",
          ctaLink: `https://wa.me/51${brand.phone.replace(/\s+/g, "")}`,
          footerNote: `${brand.name} · ${brand.phone}`,
        },
      },
    ],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getType(categorySlug: string, typeSlug: string) {
  const category = getCategory(categorySlug);
  return category?.types.find((t) => t.slug === typeSlug);
}
