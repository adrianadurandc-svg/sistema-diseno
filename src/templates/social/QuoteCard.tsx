import { Frame } from "@/components/Frame";
import { Logo } from "@/components/Logo";
import { colors, fonts, dimensions } from "@/design-system/tokens";
import type { Content } from "@/types/assets";

interface QuoteItem {
  description?: string;
  quantity?: string;
  price?: string;
}

export function QuoteCard({ content, scale = 1 }: { content: Content; scale?: number }) {
  const { client, items = [], total, validity, contact } = content as {
    client?: string;
    items?: QuoteItem[];
    total?: string;
    validity?: string;
    contact?: string;
  };
  const { width, height } = dimensions.quoteCard;

  return (
    <Frame width={width} height={height} scale={scale} background={colors.ink}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", padding: 72, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Logo variant="light" size={48} />
          <span
            style={{
              fontFamily: fonts.heading,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: 2,
              color: colors.yellow,
            }}
          >
            COTIZACIÓN
          </span>
        </div>

        <div style={{ marginTop: 40 }}>
          <span style={{ fontFamily: fonts.body, fontSize: 20, color: colors.greenLight }}>Para</span>
          <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 40, color: colors.white, marginTop: 4 }}>
            {client || "Nombre del cliente"}
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            background: colors.white,
            borderRadius: 24,
            padding: 36,
            flex: 1,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: fonts.body,
              fontWeight: 700,
              fontSize: 20,
              color: colors.ink,
              opacity: 0.5,
              borderBottom: `2px solid ${colors.ink}1A`,
              paddingBottom: 14,
            }}
          >
            <span style={{ flex: 1 }}>Descripción</span>
            <span style={{ width: 90, textAlign: "center" }}>Cant.</span>
            <span style={{ width: 160, textAlign: "right" }}>Precio</span>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {(items.length ? items : [{}]).map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  fontFamily: fonts.body,
                  fontSize: 26,
                  color: colors.ink,
                  padding: "18px 0",
                  borderBottom: i === items.length - 1 ? "none" : `1px solid ${colors.ink}0F`,
                }}
              >
                <span style={{ flex: 1, fontWeight: 600 }}>{item.description || "Ítem"}</span>
                <span style={{ width: 90, textAlign: "center", opacity: 0.7 }}>{item.quantity || "1"}</span>
                <span style={{ width: 160, textAlign: "right", fontWeight: 700 }}>{item.price || "S/ 0.00"}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: colors.greenAlt,
              borderRadius: 16,
              padding: "20px 28px",
              marginTop: 20,
            }}
          >
            <span style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 26, color: colors.ink }}>Total</span>
            <span style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 38, color: colors.ink }}>
              {total || "S/ 0.00"}
            </span>
          </div>
        </div>

        <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 6 }}>
          {validity && (
            <span style={{ fontFamily: fonts.body, fontSize: 20, color: colors.yellowLight }}>{validity}</span>
          )}
          <span style={{ fontFamily: fonts.body, fontWeight: 600, fontSize: 22, color: colors.white, opacity: 0.85 }}>
            {contact || "Grupo Elena · 951 526 445"}
          </span>
        </div>
      </div>
    </Frame>
  );
}
