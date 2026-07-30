import { DocumentPage } from "@/components/DocumentPage";
import { Logo } from "@/components/Logo";
import { colors, fonts, brand } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

interface ServiceItem {
  name?: string;
  description?: string;
}
interface PricingItem {
  item?: string;
  price?: string;
}

export function Proposal({ content, scale = 1 }: { content: Content; scale?: number }) {
  const {
    clientName,
    title,
    intro,
    services = [],
    pricingItems = [],
    total,
    conditions,
    validity,
    contactPhone,
  } = content as {
    clientName?: string;
    title?: string;
    intro?: string;
    services?: ServiceItem[];
    pricingItems?: PricingItem[];
    total?: string;
    conditions?: string;
    validity?: string;
    contactPhone?: string;
  };

  return (
    <DocumentPage scale={scale}>
      <div style={{ padding: "56px 60px", color: colors.ink }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo size={44} />
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 14, letterSpacing: 2, color: colors.ink, opacity: 0.5 }}>
              PROPUESTA COMERCIAL
            </div>
            <div style={{ fontFamily: fonts.body, fontSize: 13, opacity: 0.5, marginTop: 2 }}>
              {new Date().toLocaleDateString("es-PE", { year: "numeric", month: "long", day: "numeric" })}
            </div>
          </div>
        </div>

        <div style={{ marginTop: 40, borderBottom: `3px solid ${colors.greenAlt}`, paddingBottom: 24 }}>
          <div style={{ fontFamily: fonts.body, fontSize: 14, opacity: 0.5 }}>Preparado para</div>
          <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 22, marginTop: 2 }}>
            {clientName || "Nombre del cliente / empresa"}
          </div>
          <h1 style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 32, margin: "18px 0 0" }}>
            {title || "Título de la propuesta"}
          </h1>
        </div>

        {intro && (
          <p style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 1.7, opacity: 0.85, marginTop: 24 }}>
            {intro}
          </p>
        )}

        <Section title="Servicios incluidos">
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {(services.length ? services : [{}]).map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 14 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: colors.greenAlt,
                    marginTop: 8,
                    flexShrink: 0,
                  }}
                />
                <div>
                  <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 16 }}>
                    {s.name || "Servicio"}
                  </div>
                  {s.description && (
                    <div style={{ fontFamily: fonts.body, fontSize: 14, opacity: 0.7, marginTop: 2, lineHeight: 1.5 }}>
                      {s.description}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Inversión">
          <div style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${colors.ink}1A` }}>
            {(pricingItems.length ? pricingItems : [{}]).map((p, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "12px 18px",
                  background: i % 2 === 0 ? colors.white : `${colors.greenLight}33`,
                  fontFamily: fonts.body,
                  fontSize: 15,
                }}
              >
                <span>{p.item || "Ítem"}</span>
                <span style={{ fontWeight: 700 }}>{p.price || "S/ 0.00"}</span>
              </div>
            ))}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "16px 18px",
                background: colors.ink,
                color: colors.yellow,
                fontFamily: fonts.heading,
                fontWeight: 700,
                fontSize: 18,
              }}
            >
              <span>Total</span>
              <span>{total || "S/ 0.00"}</span>
            </div>
          </div>
        </Section>

        {conditions && (
          <Section title="Condiciones">
            <p style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 1.7, opacity: 0.7, margin: 0, whiteSpace: "pre-line" }}>
              {conditions}
            </p>
          </Section>
        )}

        <div
          style={{
            marginTop: 36,
            paddingTop: 24,
            borderTop: `1px solid ${colors.ink}1A`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div style={{ fontFamily: fonts.body, fontSize: 12, opacity: 0.5 }}>
            {validity || `Propuesta válida por 15 días · ${brand.city}`}
          </div>
          <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 14 }}>
            {contactPhone || brand.phone}
          </div>
        </div>
      </div>
    </DocumentPage>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginTop: 30 }}>
      <div
        style={{
          fontFamily: fonts.heading,
          fontWeight: 700,
          fontSize: 13,
          letterSpacing: 1.5,
          color: colors.ink,
          opacity: 0.5,
          marginBottom: 12,
          textTransform: "uppercase",
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}
