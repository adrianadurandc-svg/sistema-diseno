import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

export function CoverSlide({ content, scale = 1 }: { content: Content; scale?: number }) {
  const { title, subtitle, author } = content;
  const { width, height } = dimensions.slide;

  return (
    <Frame width={width} height={height} scale={scale} background={colors.ink}>
      <div
        style={{
          position: "absolute",
          top: -160,
          right: -140,
          width: 460,
          height: 460,
          borderRadius: "50%",
          background: colors.green,
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -120,
          left: -100,
          width: 260,
          height: 260,
          borderRadius: "50%",
          background: colors.yellow,
          opacity: 0.2,
        }}
      />

      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 96,
        }}
      >
        <Logo variant="light" size={48} />

        <div>
          <h1
            style={{
              fontFamily: fonts.heading,
              fontWeight: 800,
              fontSize: 64,
              color: colors.white,
              margin: 0,
              maxWidth: 980,
              lineHeight: 1.08,
            }}
          >
            {title || "Título de la presentación"}
          </h1>
          {subtitle && (
            <p style={{ fontFamily: fonts.body, fontSize: 28, color: colors.greenLight, marginTop: 20, maxWidth: 900 }}>
              {subtitle}
            </p>
          )}
        </div>

        <span style={{ fontFamily: fonts.body, fontSize: 20, color: colors.white, opacity: 0.6 }}>
          {author || ""}
        </span>
      </div>
    </Frame>
  );
}
