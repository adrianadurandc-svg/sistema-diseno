import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

export function HorizontalBanner({ content, scale = 1 }: { content: Content; scale?: number }) {
  const { title, subtitle, cta, image } = content;
  const { width, height } = dimensions.horizontalBanner;

  return (
    <Frame width={width} height={height} scale={scale}>
      <div style={{ display: "flex", height: "100%" }}>
        <div
          style={{
            width: image ? "58%" : "100%",
            padding: "56px 64px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: colors.white,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: -60,
              left: -60,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: colors.greenLight,
              opacity: 0.5,
            }}
          />
          <Logo size={40} />

          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 14 }}>
            <h1
              style={{
                fontFamily: fonts.heading,
                fontWeight: 800,
                fontSize: 48,
                lineHeight: 1.1,
                color: colors.ink,
                margin: 0,
              }}
            >
              {title || "Título del banner"}
            </h1>
            {subtitle && (
              <p style={{ fontFamily: fonts.body, fontSize: 22, color: colors.ink, opacity: 0.75, margin: 0 }}>
                {subtitle}
              </p>
            )}
          </div>

          {cta && (
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                background: colors.ink,
                color: colors.yellow,
                fontFamily: fonts.heading,
                fontWeight: 700,
                fontSize: 22,
                padding: "12px 26px",
                borderRadius: 999,
              }}
            >
              {cta}
            </div>
          )}
        </div>

        {image && (
          <div style={{ width: "42%", height: "100%", background: colors.greenLight }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        )}
      </div>
    </Frame>
  );
}
