import type { ReactNode } from "react";

/** A4-width flowing document (used for commercial PDFs and slide decks in list view). Height grows with content; Playwright paginates it into an A4 PDF. */
export function DocumentPage({
  scale = 1,
  background = "#FFFFFF",
  children,
}: {
  scale?: number;
  background?: string;
  children: ReactNode;
}) {
  return (
    <div
      data-canvas
      style={{
        width: 794, // A4 @ 96dpi
        background,
        fontFamily: "var(--font-body)",
        zoom: scale,
      }}
    >
      {children}
    </div>
  );
}
