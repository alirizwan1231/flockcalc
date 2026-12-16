import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Sora } from "next/font/google";
import "../globals.css";

/** Body / UI type (same setup as the main site layout). */
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

/** Display type — headings and big figures. */
const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

/**
 * Root layout for embeddable widgets: no site header, footer or nav,
 * so the pages work cleanly inside an iframe on someone else's site.
 * Embed pages are kept out of the index — the canonical tools live
 * on the main site.
 */
export const metadata: Metadata = {
  robots: { index: false, follow: true },
};

export default function EmbedLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="embed-body">{children}</body>
    </html>
  );
}
