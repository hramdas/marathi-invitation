import { paths, locales, canonical } from "../site";
export function GET() {
  const urls = paths
    .filter((p) => p !== "privacy")
    .flatMap((p) =>
      locales.map(
        (en) =>
          `<url><loc>${canonical(p, en)}</loc>${["mr-IN", "en-IN", "x-default"].map((lang) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${canonical(p, lang === "en-IN")}"/>`).join("")}</url>`,
      ),
    );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join("\n")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
