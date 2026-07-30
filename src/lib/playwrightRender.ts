import { chromium } from "playwright";

/** Screenshots the `[data-canvas]` element on the page at its natural (unscaled) size. */
export async function screenshotPng(url: string, width: number, height: number): Promise<Buffer> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(url, { waitUntil: "networkidle" });
    const canvas = await page.$("[data-canvas]");
    const buffer = canvas ? await canvas.screenshot() : await page.screenshot();
    return buffer;
  } finally {
    await browser.close();
  }
}

/** Renders a flowing A4 document (commercial proposals/one-pagers) to PDF, paginated automatically. */
export async function pdfDocument(url: string): Promise<Buffer> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    const buffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "0", bottom: "0", left: "0", right: "0" },
    });
    return buffer;
  } finally {
    await browser.close();
  }
}

/** Renders one or more fixed-size 16:9 slides to PDF, one slide per page (decks and cover slides). */
export async function pdfSlides(url: string, widthPx: number, heightPx: number): Promise<Buffer> {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: widthPx, height: heightPx } });
    await page.goto(url, { waitUntil: "networkidle" });
    const buffer = await page.pdf({
      width: `${widthPx / 96}in`,
      height: `${heightPx / 96}in`,
      printBackground: true,
      margin: { top: "0", bottom: "0", left: "0", right: "0" },
    });
    return buffer;
  } finally {
    await browser.close();
  }
}
