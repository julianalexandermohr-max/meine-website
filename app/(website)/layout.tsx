import type { Metadata } from "next";
import { Anybody, Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { site } from "@/content/site";
import "../globals.css";

const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  robots: { index: site.oeffentlich, follow: site.oeffentlich },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${anybody.variable} ${schibsted.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-4"
        >
          Zum Inhalt springen
        </a>
        <div className="rand flex flex-wrap items-center justify-between gap-x-6 bg-aprikose py-3 font-medium">
          <Link href="/" className="titel py-3 text-xl">
            {site.name}
          </Link>
          <Navigation />
        </div>
        <main id="inhalt" className="flex-1">
          {children}
        </main>
        <footer className="rand flex flex-wrap justify-between gap-x-8 gap-y-2 bg-johannisbeere py-8 text-white">
          <p className="py-2">{site.name}</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/impressum" className="link block py-2">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="link block py-2">
                Datenschutz
              </Link>
            </li>
          </ul>
        </footer>
      </body>
    </html>
  );
}
