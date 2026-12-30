import { guideDesigns } from "./selectionGuide";
import { eventIds } from "./occasions";
import { base, categories, sample, templates, type T } from "./data";
import { occasions, readings, faqs } from "./content";
import { overrides, pages } from "./landing";
import { sampleDimensions } from "./draw";
import { animatedIds } from "./animated";

export const paths = [
  "",
  ...categories.map((c) => c[0]),
  ...readings.map((r) => r[0]),
  ...pages.map((p) => p.slug),
  "privacy",
];
export const locales = [false, true];
export const host = (
  process.env.SITE_URL || "https://marathit.in/invitation/"
).replace(/\/?$/, "/");
export const route = (path: string, en: boolean) =>
  (en ? "en/" : "") + (path ? path + "/" : "");
export const href = (path: string, en: boolean) => base + route(path, en);
export const canonical = (path: string, en: boolean) => host + route(path, en);
export const imageName = (id: number, cat = 0, cover = false) =>
  (cover ? "cover" : cat ? cat + "-" : "card") + id + ".webp";
export function info(path: string, en: boolean) {
  const t: T = (mr, eng) => (en ? eng : mr);
  const cat = Math.max(
    0,
    categories.findIndex((c) => c[0] === path),
  );
  const c = categories[cat],
    r = readings.find((x) => x[0] === path);
  const landing = pages.find((x) => x.slug === path);
  const name = landing
    ? t(...landing.title)
    : r
      ? t(r[1], r[2])
      : path === "privacy"
        ? t("गोपनीयता धोरण", "Privacy policy")
        : !path
          ? t("मराठी लग्नपत्रिका", "Marathi invitation maker")
          : t(c[1], c[2]);
  const occasion = occasions[path];
  const pageTitle = !path
    ? t(
        "मराठी लग्नपत्रिका मोफत ऑनलाइन बनवा",
        "Free Marathi Wedding Invitation Maker",
      )
    : occasion
      ? t(...occasion.title)
      : name;
  const heading = pageTitle + " | Marathit.in";
  const summary = landing
    ? t(...landing.intro)
    : r
      ? t(r[3], r[5])
      : occasion
        ? t(...occasion.description)
        : path === "privacy"
          ? t(
              "तुमची पत्रिका, फोटो व मसुदे या उपकरणावर कसे साठवले जातात ते जाणून घ्या.",
              "Learn how invitation photos, favourites and drafts are stored locally and how to remove them.",
            )
          : t(
              "मराठी लग्नपत्रिकेसाठी पारंपरिक किंवा आधुनिक डिझाइन निवडा. नावे, फोटो व मुहूर्त जोडा आणि वॉटरमार्कशिवाय फोटो, PDF किंवा व्हिडिओ मोफत डाउनलोड करा.",
              `Choose from ${eventIds[0].length} Marathi wedding invitation designs. Add photos, names and ceremony details, then download a free image, PDF or video without a watermark.`,
            );
  const designs = landing?.designs ?? guideDesigns[path] ?? eventIds[cat];
  const featured = designs[0] ?? eventIds[cat][0];
  return { cat, c, r, designs, landing, name, heading, summary, featured, t };
}

export function metadata(path: string, en: boolean) {
  const { heading, summary, name, t, featured, designs, landing, cat, c, r } =
    info(path, en);
  const url = canonical(path, en),
    home = canonical("", en),
    language = en ? "en-IN" : "mr-IN";
  const image =
    host +
    "samples/" +
    (landing ? landing.slug + ".webp" : imageName(featured, cat, !path));
  // Video designs use a 9:16 poster as their preview image.
  const [imageWidth, imageHeight] =
    path && animatedIds.includes(featured)
      ? [480, 853]
      : sampleDimensions(
          { ...sample(cat, featured), ...overrides(landing) },
          !path,
        );
  const template = templates[featured];
  const imageAlt = landing
    ? t(template.mr + " · " + name, template.en + " · " + name)
    : t(
        template.mr + " · " + c[1] + " नमुना",
        template.en + " · " + c[2] + " invitation preview",
      );
  const primaryImage = {
    "@type": "ImageObject",
    "@id": url + "#image",
    contentUrl: image,
    url: image,
    caption: imageAlt,
    width: imageWidth,
    height: imageHeight,
    inLanguage: "mr-IN",
  };
  const page = {
    "@type": path === "privacy" || r ? "WebPage" : "CollectionPage",
    "@id": url + "#page",
    name: heading,
    description: summary,
    inLanguage: language,
    url,
    image,
    primaryImageOfPage: { "@id": primaryImage["@id"] },
    ...(path && { breadcrumb: { "@id": url + "#breadcrumbs" } }),
  };
  const graph: object[] = [page, primaryImage];
  if (!path)
    graph.push(
      {
        "@type": "WebApplication",
        name: heading,
        url,
        description: summary,
        inLanguage: language,
        operatingSystem: "Any",
        applicationCategory: "DesignApplication",
        offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((x) => ({
          "@type": "Question",
          name: t(x[0], x[2]),
          acceptedAnswer: { "@type": "Answer", text: t(x[1], x[3]) },
        })),
      },
    );
  else
    graph.push({
      "@type": "BreadcrumbList",
      "@id": url + "#breadcrumbs",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t("मुखपृष्ठ", "Home"),
          item: home,
        },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    });
  if (landing || !path || categories[cat][0] === path)
    graph.push({
      "@type": "ItemList",
      itemListElement: designs.map((id, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t(templates[id].mr, templates[id].en),
        // Designs open in the editor on this page instead of their own URL.
        url: url + "#editor-" + id,
        image: host + "samples/" + imageName(id, cat),
      })),
    });
  return {
    heading,
    summary,
    url,
    image,
    imageAlt,
    imageWidth,
    imageHeight,
    language,
    json: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    }).replace(/</g, "\\u003c"),
  };
}
