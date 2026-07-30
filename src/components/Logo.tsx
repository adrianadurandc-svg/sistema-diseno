import { brand, colors, fonts } from "@/design-system/tokens";

/**
 * Placeholder wordmark until the real Grupo Elena logo file is provided.
 * Swap point: once you have the logo (PNG/SVG), drop it in /public/logo.png
 * and replace the monogram block below with an <img src="/logo.png" />.
 */
export function Logo({
  variant = "dark",
  size = 40,
}: {
  variant?: "dark" | "light";
  size?: number;
}) {
  const onDark = variant === "light";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.28 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.28,
          background: onDark ? colors.white : colors.green,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: fonts.heading,
          fontWeight: 800,
          fontSize: size * 0.56,
          color: colors.ink,
          flexShrink: 0,
        }}
      >
        E
      </div>
      <div style={{ lineHeight: 1.15 }}>
        <div
          style={{
            fontFamily: fonts.heading,
            fontWeight: 700,
            fontSize: size * 0.36,
            color: onDark ? colors.white : colors.ink,
            whiteSpace: "nowrap",
          }}
        >
          {brand.name}
        </div>
        <div
          style={{
            fontFamily: fonts.body,
            fontWeight: 500,
            fontSize: size * 0.2,
            color: onDark ? colors.greenLight : colors.ink,
            opacity: onDark ? 1 : 0.6,
            whiteSpace: "nowrap",
          }}
        >
          {brand.tagline}
        </div>
      </div>
    </div>
  );
}
