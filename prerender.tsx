import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  readdirSync,
} from "node:fs";
import { createHash } from "node:crypto";
import { App } from "./src/App";
import { base } from "./src/data";
import { routes, faqs, routeInfo } from "./src/content";
const template = readFileSync("dist/index.html", "utf8");
const host = "https://marathit.in/invitation/";
const urls: string[] = [];
for (const slug of routes) {
  const suffix = slug ? slug + "/" : "",
    dir = "dist/" + suffix,
    url = host + suffix;
  mkdirSync(dir, { recursive: true });
  const { heading, summary, cat, name } = routeInfo(slug);
  const image = host + "samples/" + (cat ? cat + "-0" : "cover0") + ".webp";
  const metadata = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: heading,
      description: summary,
      url,
      inLanguage: "mr-IN",
      operatingSystem: "Any",
      applicationCategory: "DesignApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    },
    ...(!slug
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(([question, text]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text },
            })),
          },
        ]
      : [
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "मराठी लग्नपत्रिका",
                item: host,
              },
              { "@type": "ListItem", position: 2, name, item: url },
            ],
          },
        ]),
  ];
  const head =
    "<title>" +
    heading +
    '</title><meta name="description" content="' +
    summary +
    '"><link rel="canonical" href="' +
    url +
    '"><meta property="og:type" content="website"><meta property="og:locale" content="mr_IN"><meta property="og:url" content="' +
    url +
    '"><meta property="og:title" content="' +
    heading +
    '"><meta property="og:description" content="' +
    summary +
    '"><meta property="og:image" content="' +
    image +
    '"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">' +
    JSON.stringify(metadata) +
    "</script>";
  const html = renderToStaticMarkup(<App path={slug} />);
  writeFileSync(
    dir + "index.html",
    template.replace("<!--seo-->", head).replace("<!--app-->", html),
  );
  if (slug !== "privacy") urls.push(url);
}
writeFileSync(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((url) => "<url><loc>" + url + "</loc></url>").join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + host + "sitemap.xml\n",
);
const files = [
  "./",
  "lotus.svg",
  "ganesh.svg",
  "gold.svg",
  ...readdirSync("dist/assets").map((s) => "assets/" + s),
  ...readdirSync("dist/art").map((s) => "art/" + s),
  ...readdirSync("dist/samples")
    .filter((s) => /^(cover|card)/.test(s))
    .map((s) => "samples/" + s),
];
const id = createHash("sha256")
  .update(files.join() + base + readFileSync("dist/index.html"))
  .digest("hex")
  .slice(0, 12);
writeFileSync(
  "dist/sw.js",
  readFileSync("offline.js", "utf8")
    .replace("__ASSETS__", JSON.stringify(files))
    .replace("__HASH__", id),
);
