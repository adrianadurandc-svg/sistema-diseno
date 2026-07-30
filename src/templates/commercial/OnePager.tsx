import { DocumentPage } from "@/components/DocumentPage";
import { Logo } from "@/components/Logo";
import { colors, fonts, brand } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

export function OnePager({ content, scale = 1 }: { content: Content; scale?: number }) {
  const {
    serviceName,
    description,
    benefits = [],
    steps = [],
    priceRange,
    testimonial,
    contactPhone,
  } = content as {
    serviceName?: string;
    description?: string;
    benefits?: { text?: string }[];
    steps?: { text?: string }[];
    priceRange?: string;
    testimonial?: string;
    contactPhone?: string;
  };

  return (
    <DocumentPage scale={scale}>
      <div style={{ color: colors.ink }}>
        <div style={{ background: colors.ink, padding: "48px 60px", display: "flex", flexDirection: "column", gap: 18 }}>
          <Logo variant="light" size={40} />
          <h1 style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 34, color: colors.white, margin: 0 }}>
            {serviceName || "Nombre del servicio"}
          </h1>
          {description && (
            <p style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 1.7, color: colors.greenLight, margin: 0, maxWidth: 560 }}>
              {description}
            </p>
          )}
        </div>

        <div style={{ padding: "40px 60px", display: "flex", flexDirection: "column", gap: 34 }}>
          <div style={{ display: "flex", gap: 40 }}>
            <div style={{ flex: 1 }}>
              <SectionLabel>Beneficios</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                {(benefits.length ? benefits : [{}]).map((b, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span style={{ color: colors.greenAlt, fontWeight: 800, fontSize: 15, lineHeight: 1.5 }}>✓</span>
                    <span style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 1.5 }}>
                      {b.text || "Beneficio"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ flex: 1 }}>
              <SectionLabel>Cómo funciona</SectionLabel>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 12 }}>
                {(steps.length ? steps : [{}]).map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                    <span
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: colors.yellow,
                        color: colors.ink,
                        fontFamily: fonts.heading,
                        fontWeight: 700,
                        fontSize: 11,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 1.5 }}>
                      {s.text || "Paso"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              background: colors.greenLight,
              borderRadius: 16,
              padding: "22px 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 16 }}>Inversión</span>
            <span style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 24 }}>
              {priceRange || "Desde S/ 0.00"}
            </span>
          </div>

          {testimonial && (
            <div style={{ borderLeft: `4px solid ${colors.greenAlt}`, paddingLeft: 18 }}>
              <p style={{ fontFamily: fonts.body, fontStyle: "italic", fontSize: 15, lineHeight: 1.7, opacity: 0.8, margin: 0 }}>
                &ldquo;{testimonial}&rdquo;
              </p>
            </div>
          )}

          <div style={{ borderTop: `1px solid ${colors.ink}1A`, paddingTop: 20, display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontFamily: fonts.body, fontSize: 12, opacity: 0.5 }}>{brand.city}</span>
            <span style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 14 }}>
              {contactPhone || brand.phone}
            </span>
          </div>
        </div>
      </div>
    </DocumentPage>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: fonts.heading,
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: 1.5,
        opacity: 0.5,
        textTransform: "uppercase",
      }}
    >
      {children}
    </div>
  );
}
