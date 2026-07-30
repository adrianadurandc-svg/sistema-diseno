"use client";

import { useMemo, useState } from "react";
import { ContentForm } from "@/components/form/ContentForm";
import { fitScale } from "@/components/Frame";
import { getCategory, getType } from "@/registry/assets";
import { buildFilename } from "@/lib/filename";
import { generateLandingHtml } from "@/templates/landing/generateLandingHtml";
import type { AssetTypeDefinition, Content } from "@/types/assets";

const PREVIEW_MAX_WIDTH = 420;
const PREVIEW_MAX_HEIGHT = 640;

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function formatLabel(format: AssetTypeDefinition["format"]) {
  if (format === "png") return "PNG";
  if (format === "html") return "HTML";
  return "PDF";
}

function getFilenameTitle(type: AssetTypeDefinition, content: Content): string {
  if (type.titleField) {
    const v = content[type.titleField];
    if (typeof v === "string" && v.trim()) return v;
  }
  if (type.slug === "deck-corto" && Array.isArray(content.slides) && content.slides[0]?.title) {
    return content.slides[0].title;
  }
  return type.shortLabel;
}

export function AssetWorkspace({ categorySlug, typeSlug }: { categorySlug: string; typeSlug: string }) {
  const category = getCategory(categorySlug)!;
  const type = getType(categorySlug, typeSlug)!;
  const [content, setContent] = useState<Content>(() => structuredClone(type.defaultContent));
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scale = useMemo(() => {
    if (type.dimensions) {
      return fitScale(type.dimensions.width, type.dimensions.height, PREVIEW_MAX_WIDTH, PREVIEW_MAX_HEIGHT);
    }
    if (type.format === "pdf-document") {
      return Math.min(PREVIEW_MAX_WIDTH / 794, 1);
    }
    return 1;
  }, [type]);

  async function handleDownload() {
    setError(null);

    if (type.format === "html") {
      const html = generateLandingHtml(content);
      const blob = new Blob([html], { type: "text/html" });
      downloadBlob(
        blob,
        buildFilename({ categorySlug, typeSlug, title: getFilenameTitle(type, content), ext: "html" })
      );
      return;
    }

    setIsExporting(true);
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ categorySlug, typeSlug, content }),
      });
      if (!res.ok) {
        throw new Error(await res.text());
      }
      const blob = await res.blob();
      const ext = type.format === "png" ? "png" : "pdf";
      downloadBlob(blob, buildFilename({ categorySlug, typeSlug, title: getFilenameTitle(type, content), ext }));
    } catch (e) {
      console.error(e);
      setError("No se pudo generar el archivo. Intenta de nuevo.");
    } finally {
      setIsExporting(false);
    }
  }

  const Template = type.Template;

  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-8 items-start">
      <div className="card p-6 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-extrabold" style={{ fontFamily: "var(--font-heading)" }}>
            {type.label}
          </h1>
          <p className="text-sm text-black/50 mt-1">{type.description}</p>
          <p className="text-xs text-black/35 mt-1">Categoría: {category.label}</p>
        </div>

        <ContentForm fields={type.fields} value={content} onChange={setContent} />

        <div className="flex flex-col gap-2 pt-4 border-t border-black/5">
          {error && <span className="text-sm text-red-600">{error}</span>}
          <button onClick={handleDownload} disabled={isExporting} className="btn btn-accent">
            {isExporting ? "Generando…" : `Descargar ${formatLabel(type.format)}`}
          </button>
        </div>
      </div>

      <div className="card p-6 flex items-center justify-center bg-black/[0.015] min-h-[560px]">
        {type.format === "html" ? (
          <div className="w-full h-[640px] overflow-auto rounded-xl border border-black/10 bg-white">
            <Template content={content} />
          </div>
        ) : (
          <div className="max-h-[640px] overflow-auto">
            <Template content={content} scale={scale} />
          </div>
        )}
      </div>
    </div>
  );
}
