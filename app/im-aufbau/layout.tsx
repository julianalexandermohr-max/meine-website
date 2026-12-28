import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";

/** Enthält nur die Buchstaben von „Im Aufbau“. */
const robotoSerif = localFont({ src: "./roboto-serif.woff2", weight: "400" });

export const metadata: Metadata = {
  title: "JAM Agency",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { colorScheme: "light" };

export default function ImAufbauLayout({ children }: LayoutProps<"/im-aufbau">) {
  return (
    <html lang="de" className="antialiased">
      <body className={robotoSerif.className}>{children}</body>
    </html>
  );
}
