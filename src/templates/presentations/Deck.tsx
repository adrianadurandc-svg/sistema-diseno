import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, brand, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

interface SlideItem {
  title?: string;
  body?: string;
}

export function Deck({ content, scale = 1 }: { content: Content; scale?: number }) {
  const slides: SlideItem[] = content.slides?.length ? content.slides : [];
  const list = slides.length ? slides : [{}];
  const { width, height } = dimensions.slide;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {list.map((slide, i) => (
        <Frame
          key={i}
          width={width}
          height={height}
          scale={scale}
          wrapperStyle={{ pageBreakAfter: i === list.length - 1 ? "auto" : "always" }}
        >
          {i === 0 ? (
            <CoverSlideBody title={slide.title} subtitle={slide.body} />
          ) : (
            <ContentSlideBody index={i} total={list.length} title={slide.title} body={slide.body} />
          )}
        </Frame>
      ))}
    </div>
  );
}

function CoverSlideBody({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div
      style={{
        height: "100%",
        background: colors.ink,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        padding: "0 100px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 360,
          height: 360,
          borderRadius: "50%",
          background: colors.green,
          opacity: 0.25,
        }}
      />
      <div style={{ position: "absolute", top: 48, left: 100 }}>
        <Logo variant="light" size={40} />
      </div>
      <h1
        style={{
          fontFamily: fonts.heading,
          fontWeight: 800,
          fontSize: 56,
          color: colors.white,
          margin: 0,
          maxWidth: 900,
          lineHeight: 1.1,
        }}
      >
        {title || "Título del deck"}
      </h1>
      {subtitle && (
        <p style={{ fontFamily: fonts.body, fontSize: 24, color: colors.greenLight, marginTop: 20, maxWidth: 820 }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function ContentSlideBody({
  index,
  total,
  title,
  body,
}: {
  index: number;
  total: number;
  title?: string;
  body?: string;
}) {
  const bullets = (body || "").split("\n").map((l) => l.trim()).filter(Boolean);

  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: "56px 90px", background: colors.white }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo size={30} />
        <span style={{ fontFamily: fonts.body, fontSize: 16, color: colors.ink, opacity: 0.4 }}>
          {index + 1} / {total}
        </span>
      </div>

      <h2
        style={{
          fontFamily: fonts.heading,
          fontWeight: 800,
          fontSize: 40,
          color: colors.ink,
          margin: "36px 0 28px",
        }}
      >
        {title || "Título de la diapositiva"}
      </h2>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
        {(bullets.length ? bullets : ["Contenido de la diapositiva"]).map((line, i) => (
          <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: colors.greenAlt,
                marginTop: 8,
                flexShrink: 0,
              }}
            />
            <span style={{ fontFamily: fonts.body, fontSize: 26, color: colors.ink, opacity: 0.85, lineHeight: 1.4 }}>
              {line}
            </span>
          </div>
        ))}
      </div>

      <div style={{ fontFamily: fonts.body, fontSize: 14, color: colors.ink, opacity: 0.35 }}>
        {brand.name} · {brand.phone}
      </div>
    </div>
  );
}
