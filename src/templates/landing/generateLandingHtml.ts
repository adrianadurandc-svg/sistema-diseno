import { colors, brand } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function nl2br(value: string): string {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

interface Benefit {
  text?: string;
}

/**
 * Builds a fully self-contained landing page: HTML + CSS inlined in one file,
 * publishable on any static hosting. Only external dependency is the Google
 * Fonts stylesheet (falls back to system fonts if offline).
 */
export function generateLandingHtml(content: Content): string {
  const {
    campaignName = "",
    headline = "",
    subheadline = "",
    heroImage,
    benefits = [] as Benefit[],
    offerTitle = "",
    offerDetails = "",
    ctaLabel = "",
    ctaLink = "",
    footerNote = "",
  } = content as {
    campaignName?: string;
    headline?: string;
    subheadline?: string;
    heroImage?: string;
    benefits?: Benefit[];
    offerTitle?: string;
    offerDetails?: string;
    ctaLabel?: string;
    ctaLink?: string;
    footerNote?: string;
  };

  const year = new Date().getFullYear();
  const safeCta = ctaLink ? escapeHtml(ctaLink) : "#";
  const benefitItems = (benefits.length ? benefits : []).filter((b) => b.text);

  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(campaignName || brand.name)}</title>
<!-- Google Fonts loaded non-blocking: the page renders immediately with system
     fonts (see --font-heading/--font-body below) whether or not this reaches
     the network, so the file stays truly self-contained on any hosting. -->
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@600;700;800&display=swap"></noscript>
<style>
  :root {
    --ink: ${colors.ink};
    --green: ${colors.green};
    --green-alt: ${colors.greenAlt};
    --green-light: ${colors.greenLight};
    --yellow: ${colors.yellow};
    --white: ${colors.white};
    --font-heading: "Poppins", system-ui, sans-serif;
    --font-body: "Inter", system-ui, sans-serif;
  }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: var(--font-body); color: var(--ink); background: var(--white); }
  img { max-width: 100%; display: block; }
  .wrap { max-width: 960px; margin: 0 auto; padding: 0 24px; }

  header.site {
    padding: 24px 0;
  }
  .logo { display: flex; align-items: center; gap: 12px; }
  .logo .mark {
    width: 40px; height: 40px; border-radius: 11px; background: var(--green);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-heading); font-weight: 800; font-size: 22px; color: var(--ink);
  }
  .logo .name { font-family: var(--font-heading); font-weight: 700; font-size: 18px; }
  .logo .tagline { font-size: 12px; opacity: .6; }

  .hero {
    position: relative;
    background: var(--ink);
    color: var(--white);
    overflow: hidden;
  }
  .hero .blob {
    position: absolute; top: -120px; right: -100px; width: 340px; height: 340px;
    border-radius: 50%; background: var(--green); opacity: .3;
  }
  .hero-inner {
    position: relative;
    padding: 64px 24px 80px;
    max-width: 960px; margin: 0 auto;
    display: grid; gap: 40px;
  }
  .hero.has-image .hero-inner { grid-template-columns: 1.1fr 0.9fr; align-items: center; }
  .hero h1 { font-family: var(--font-heading); font-weight: 800; font-size: clamp(32px, 5vw, 52px); line-height: 1.1; margin: 0 0 18px; }
  .hero p { font-size: 18px; color: var(--green-light); line-height: 1.5; margin: 0 0 28px; max-width: 520px; }
  .hero img { border-radius: 20px; }
  .cta-btn {
    display: inline-flex; align-items: center; justify-content: center;
    background: var(--yellow); color: var(--ink); font-family: var(--font-heading); font-weight: 700;
    font-size: 17px; padding: 14px 30px; border-radius: 999px; text-decoration: none;
  }

  .benefits { padding: 56px 0; }
  .benefits h2 { font-family: var(--font-heading); font-weight: 700; font-size: 26px; margin: 0 0 28px; text-align: center; }
  .benefit-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
  .benefit-card {
    background: color-mix(in srgb, var(--green-light) 35%, white);
    border-radius: 16px; padding: 22px; font-size: 15px; line-height: 1.5; font-weight: 500;
  }
  .benefit-card::before { content: "✓"; display: block; color: var(--green-alt); font-weight: 800; font-size: 20px; margin-bottom: 8px; }

  .offer { padding: 8px 0 56px; }
  .offer-box {
    background: var(--ink); color: var(--white); border-radius: 22px; padding: 40px;
    display: flex; flex-wrap: wrap; gap: 24px; align-items: center; justify-content: space-between;
  }
  .offer-box h3 { font-family: var(--font-heading); font-weight: 700; font-size: 24px; margin: 0 0 10px; color: var(--yellow); }
  .offer-box p { margin: 0; opacity: .85; line-height: 1.6; max-width: 520px; }

  footer.site { border-top: 1px solid rgba(14,20,14,.1); padding: 28px 0; }
  footer.site .row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 13px; opacity: .6; }

  @media (max-width: 720px) {
    .hero.has-image .hero-inner { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>
  <header class="site">
    <div class="wrap logo">
      <div class="mark">E</div>
      <div>
        <div class="name">${escapeHtml(brand.name)}</div>
        <div class="tagline">${escapeHtml(brand.tagline)}</div>
      </div>
    </div>
  </header>

  <section class="hero${heroImage ? " has-image" : ""}">
    <div class="blob"></div>
    <div class="hero-inner">
      <div>
        <h1>${nl2br(headline || "Título de la campaña")}</h1>
        ${subheadline ? `<p>${nl2br(subheadline)}</p>` : ""}
        ${ctaLabel ? `<a class="cta-btn" href="${safeCta}">${escapeHtml(ctaLabel)}</a>` : ""}
      </div>
      ${heroImage ? `<img src="${heroImage}" alt="" />` : ""}
    </div>
  </section>

  ${
    benefitItems.length
      ? `<section class="benefits">
    <div class="wrap">
      <h2>¿Por qué elegirnos?</h2>
      <div class="benefit-grid">
        ${benefitItems.map((b) => `<div class="benefit-card">${escapeHtml(b.text || "")}</div>`).join("\n        ")}
      </div>
    </div>
  </section>`
      : ""
  }

  ${
    offerTitle || offerDetails
      ? `<section class="offer">
    <div class="wrap">
      <div class="offer-box">
        <div>
          <h3>${escapeHtml(offerTitle || "Oferta especial")}</h3>
          ${offerDetails ? `<p>${nl2br(offerDetails)}</p>` : ""}
        </div>
        ${ctaLabel ? `<a class="cta-btn" href="${safeCta}">${escapeHtml(ctaLabel)}</a>` : ""}
      </div>
    </div>
  </section>`
      : ""
  }

  <footer class="site">
    <div class="wrap row">
      <span>${escapeHtml(footerNote || `${brand.name} · ${brand.phone} · ${brand.city}`)}</span>
      <span>&copy; ${year} ${escapeHtml(brand.name)}</span>
    </div>
  </footer>
</body>
</html>
`;
}
