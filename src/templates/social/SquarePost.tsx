import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

export function SquarePost({ content, scale = 1 }: { content: Content; scale?: number }) {
  const { title, handle, hook, text, highlight, footerNote } = content;
  const { width, height } = dimensions.squarePost;
  const greenHeight = 620;

  return (
    <Frame width={width} height={height} scale={scale}>
      {/* top hero block */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: greenHeight, background: colors.green }} />

      {/* organic wave dividing the hero block from the body */}
      <svg
        viewBox="0 0 1080 220"
        preserveAspectRatio="none"
        style={{ position: "absolute", top: greenHeight - 140, left: 0, width: "100%", height: 220 }}
      >
        <path d="M0,150 C300,10 780,10 1080,150 L1080,220 L0,220 Z" fill={colors.white} />
      </svg>

      <div style={{ position: "absolute", top: 56, left: 64, right: 64 }}>
        <Logo variant="light" size={46} />
      </div>

      <div style={{ position: "absolute", top: 168, left: 64, right: 64 }}>
        <h1
          style={{
            fontFamily: fonts.heading,
            fontWeight: 800,
            fontSize: 62,
            lineHeight: 1.08,
            color: colors.ink,
            margin: 0,
          }}
        >
          {title || "Título del post"}
        </h1>
        {handle && (
          <div
            style={{
              fontFamily: fonts.heading,
              fontWeight: 800,
              fontSize: 28,
              color: colors.ink,
              marginTop: 22,
            }}
          >
            {handle}
          </div>
        )}
      </div>

      {hook && (
        <div
          style={{
            position: "absolute",
            top: greenHeight - 118,
            left: 0,
            width: "100%",
            textAlign: "center",
            fontFamily: fonts.heading,
            fontWeight: 800,
            fontSize: 40,
            lineHeight: 1.15,
            color: colors.ink,
            padding: "0 96px",
          }}
        >
          {hook}
        </div>
      )}

      <div
        style={{
          position: "absolute",
          top: greenHeight + 90,
          left: 64,
          right: 64,
          bottom: 64,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {text && (
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 28,
                lineHeight: 1.5,
                color: colors.ink,
                opacity: 0.8,
                margin: 0,
              }}
            >
              {text}
            </p>
          )}

          {highlight && (
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                background: colors.yellow,
                color: colors.ink,
                fontFamily: fonts.heading,
                fontWeight: 700,
                fontSize: 28,
                padding: "12px 28px",
                borderRadius: 999,
              }}
            >
              {highlight}
            </div>
          )}
        </div>

        <div style={{ borderTop: `2px solid ${colors.ink}1A`, paddingTop: 22 }}>
          <span style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 22, color: colors.ink, opacity: 0.7 }}>
            {footerNote || "Grupo Elena · 951 526 445"}
          </span>
        </div>
      </div>
    </Frame>
  );
}
