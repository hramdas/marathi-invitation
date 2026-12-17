import { paths, locales, canonical, metadata } from "../site";
export function GET() {
  const urls = paths
    .filter((p) => p !== "privacy")
    .flatMap((p) =>
      locales.map(
        (en) =>
          `<url><loc>${canonical(p, en)}</loc><image:image><image:loc>${metadata(p, en).image}</image:loc></image:image>${["mr-IN", "en-IN", "x-default"].map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${canonical(p, lang === "en-IN")}"/>`).join("")}</url>`,
      ),
    );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("\n")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
