import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getType } from "@/registry/assets";
import { putExportContent, deleteExportContent } from "@/lib/exportCache";
import { screenshotPng, pdfDocument, pdfSlides } from "@/lib/playwrightRender";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  let body: { categorySlug?: string; typeSlug?: string; content?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { categorySlug, typeSlug, content } = body;
  if (!categorySlug || !typeSlug || typeof content !== "object" || content === null) {
    return NextResponse.json({ error: "Falta categoría, tipo o contenido" }, { status: 400 });
  }

  const type = getType(categorySlug, typeSlug);
  if (!type) {
    return NextResponse.json({ error: "Tipo de activo no encontrado" }, { status: 404 });
  }

  const id = randomUUID();
  await putExportContent(id, content as Record<string, unknown>);
  const url = `${req.nextUrl.origin}/print/${categorySlug}/${typeSlug}/${id}`;

  try {
    if (type.format === "png") {
      const { width, height } = type.dimensions!;
      const buffer = await screenshotPng(url, width, height);
      return new NextResponse(new Uint8Array(buffer), { headers: { "Content-Type": "image/png" } });
    }

    if (type.format === "pdf-document") {
      const buffer = await pdfDocument(url);
      return new NextResponse(new Uint8Array(buffer), { headers: { "Content-Type": "application/pdf" } });
    }

    if (type.format === "pdf-slide") {
      const { width, height } = type.dimensions!;
      const buffer = await pdfSlides(url, width, height);
      return new NextResponse(new Uint8Array(buffer), { headers: { "Content-Type": "application/pdf" } });
    }

    return NextResponse.json({ error: "Formato no soportado por esta ruta" }, { status: 400 });
  } catch (err) {
    console.error("Export failed:", err);
    return NextResponse.json({ error: "Error al generar el archivo" }, { status: 500 });
  } finally {
    await deleteExportContent(id);
  }
}
