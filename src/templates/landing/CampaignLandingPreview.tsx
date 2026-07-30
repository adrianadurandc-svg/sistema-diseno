"use client";

import { useMemo } from "react";
import { generateLandingHtml } from "./generateLandingHtml";
import type { Content } from "@/types/assets";

/** Renders the exact same self-contained HTML that gets downloaded, so preview never drifts from export. */
export function CampaignLandingPreview({ content }: { content: Content; scale?: number }) {
  const html = useMemo(() => generateLandingHtml(content), [content]);

  return (
    <iframe
      title="Vista previa de la landing page"
      srcDoc={html}
      style={{ width: "100%", height: "100%", border: "none", background: "#fff" }}
    />
  );
}
