import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

export function SquarePost({ content, scale = 1 }: { content: Content; scale?: number }) {
  const { title, text, highlight, image, footerNote } = content;
  const { width, height } = dimensions.squarePost;

  return (
    <Frame width={width} height={height} scale={scale}>
      {/* decorative shapes */}
      <div
        style={{
          position: "absolute",
          top: -140,
          right: -140,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: colors.greenLight,
          opacity: 0.55,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 60,
          right: 60,
          width: 90,
          height: 90,
          borderRadius: "50%",
          background: colors.yellow,
        }}
      />

      <div style={{ position: "relative", height: "100%", display: "flex", flexDirection: "column", padding: 72 }}>
        <Logo size={52} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, paddingTop: 24 }}>
          {image && (
            <div
              style={{
                width: "100%",
                height: 420,
                borderRadius: 28,
                overflow: "hidden",
                background: colors.greenLight,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          )}

          <h1
            style={{
              fontFamily: fonts.heading,
              fontWeight: 800,
              fontSize: 64,
              lineHeight: 1.08,
              color: colors.ink,
              margin: 0,
              maxWidth: 820,
            }}
          >
            {title || "Título del post"}
          </h1>

          {text && (
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 30,
                lineHeight: 1.4,
                color: colors.ink,
                opacity: 0.75,
                margin: 0,
                maxWidth: 820,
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
                fontSize: 30,
                padding: "14px 30px",
                borderRadius: 999,
                marginTop: 8,
              }}
            >
              {highlight}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: `2px solid ${colors.ink}1A`,
            paddingTop: 24,
          }}
        >
          <span style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 24, color: colors.ink, opacity: 0.7 }}>
            {footerNote || "Grupo Elena · 951 526 445"}
          </span>
        </div>
      </div>
    </Frame>
  );
}
