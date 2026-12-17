import { paths, locales, metadata } from "../site";

function xmlText(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function GET() {
  // Each page already declares its hreflang links. Including XHTML elements
  // here disables Chromium's XML viewer and runs page and image URLs together.
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];
  for (const path of paths) {
    if (path === "privacy") continue;
    for (const en of locales) {
      const { url, image } = metadata(path, en);
      lines.push(
        "  <url>",
        `    <loc>${xmlText(url)}</loc>`,
        "    <image:image>",
        `      <image:loc>${xmlText(image)}</image:loc>`,
        "    </image:image>",
        "  </url>",
      );
    }
  }
  lines.push("</urlset>", "");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
