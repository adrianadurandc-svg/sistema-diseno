import { Poppins } from "next/font/google";
import "../print.css";

// Same single-family choice as (main)/layout.tsx — kept in sync with
// Grupo Elena's Claude Design system (Poppins for both display and body).
const heading = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/**
 * Bare root layout used only by the /print/* routes that Playwright captures.
 * No header, no chrome — just the fonts the templates reference via CSS vars.
 */
export default function PrintLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${heading.variable} ${body.variable}`}>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
