import type { NextConfig } from "next";

/**
 * Solange true, zeigt die öffentliche Website nur die Übergangsseite
 * (app/im-aufbau). Vorschauen auf Vercel und "npm run dev" zeigen weiterhin
 * die ganze Website. Zum Start der richtigen Website auf false stellen.
 */
const imAufbau = true;

const istVorschau =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    if (!imAufbau || istVorschau) return [];
    return {
      beforeFiles: [
        {
          source: "/:pfad((?!_next/|im-aufbau|favicon.ico).*)",
          destination: "/im-aufbau",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
