import type { CSSProperties, ReactNode } from "react";

/**
 * Fixed-pixel canvas used both for on-screen preview (scaled down to fit)
 * and for the print route that Playwright captures at 1:1 scale.
 * Keeping the same component for both guarantees preview === export.
 */
export function Frame({
  width,
  height,
  scale = 1,
  background = "#FFFFFF",
  children,
  style,
  wrapperStyle,
}: {
  width: number;
  height: number;
  scale?: number;
  background?: string;
  children: ReactNode;
  style?: CSSProperties;
  wrapperStyle?: CSSProperties;
}) {
  return (
    <div style={{ width: width * scale, height: height * scale, flexShrink: 0, ...wrapperStyle }}>
      <div
        data-canvas
        style={{
          width,
          height,
          background,
          position: "relative",
          overflow: "hidden",
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: "top left",
          fontFamily: "var(--font-body)",
          ...style,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** Computes a scale factor so a canvas of (width x height) fits inside (maxWidth x maxHeight). Never upscales. */
export function fitScale(width: number, height: number, maxWidth: number, maxHeight: number): number {
  return Math.min(maxWidth / width, maxHeight / height, 1);
}
