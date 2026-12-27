import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "../globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "jam Agency",
  robots: { index: false, follow: false },
};

export default function ImAufbauLayout({ children }: LayoutProps<"/im-aufbau">) {
  return (
    <html lang="de" className={`${schibsted.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
