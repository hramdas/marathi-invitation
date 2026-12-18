import { execFileSync } from "node:child_process";
import { paths, locales, metadata } from "../site";

// Pages are generated from shared source, so date them by the last commit
// that changed it, or the build time when git history is unavailable.
function lastmod() {
  try {
    const date = execFileSync(
      "git",
      ["log", "-1", "--format=%cI", "--", "src"],
      {
        encoding: "utf8",
      },
    ).trim();
    if (date) return new Date(date).toISOString();
  } catch {}
  return new Date().toISOString();
}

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
  const updated = lastmod();
  for (const path of paths) {
    if (path === "privacy") continue;
    for (const en of locales) {
      const { url, image } = metadata(path, en);
      lines.push(
        "  <url>",
        `    <loc>${xmlText(url)}</loc>`,
        `    <lastmod>${updated}</lastmod>`,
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
