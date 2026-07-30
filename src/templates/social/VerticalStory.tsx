import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

export function VerticalStory({ content, scale = 1 }: { content: Content; scale?: number }) {
  const { title, text, cta, image } = content;
  const { width, height } = dimensions.verticalStory;

  return (
    <Frame width={width} height={height} scale={scale} background={colors.ink}>
      {image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image}
            alt=""
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, ${colors.ink}00 20%, ${colors.ink}E6 75%)`,
            }}
          />
        </>
      )}

      {!image && (
        <div
          style={{
            position: "absolute",
            top: -180,
            left: -140,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: colors.green,
            opacity: 0.35,
          }}
        />
      )}

      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: 80,
        }}
      >
        <Logo variant="light" size={56} />

        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 26, paddingBottom: 90 }}>
          <h1
            style={{
              fontFamily: fonts.heading,
              fontWeight: 800,
              fontSize: 78,
              lineHeight: 1.06,
              color: colors.white,
              margin: 0,
            }}
          >
            {title || "Título de la historia"}
          </h1>

          {text && (
            <p style={{ fontFamily: fonts.body, fontSize: 34, lineHeight: 1.4, color: colors.greenLight, margin: 0 }}>
              {text}
            </p>
          )}

          {cta && (
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                background: colors.yellow,
                color: colors.ink,
                fontFamily: fonts.heading,
                fontWeight: 700,
                fontSize: 32,
                padding: "18px 36px",
                borderRadius: 999,
                marginTop: 8,
              }}
            >
              {cta}
            </div>
          )}
        </div>
      </div>
    </Frame>
  );
}
