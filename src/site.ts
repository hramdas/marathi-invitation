import { eventIds } from "./occasions";
import { base, categories, templates, type T } from "./data";
import { title, description, readings, faqs } from "./content";
import { pages, templatePages } from "./landing";

export const paths = [
  "",
  ...categories.map((c) => c[0]),
  ...readings.map((r) => r[0]),
  ...pages.map((p) => p.slug),
  ...templatePages.map((p) => p.slug),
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
  const design = templatePages.find((x) => x.slug === path);
  const cat =
    design?.cat ??
    Math.max(
      0,
      categories.findIndex((c) => c[0] === path),
    );
  const c = categories[cat],
    r = readings.find((x) => x[0] === path);
  const landing = pages.find((x) => x.slug === path);
  const special = landing || design;
  const name = special
    ? t(...special.title)
    : r
      ? t(r[1], r[2])
      : path === "privacy"
        ? t("गोपनीयता धोरण", "Privacy policy")
        : !path
          ? t("मराठी लग्नपत्रिका", "Marathi invitation maker")
          : t(c[1], c[2]);
  const heading = !path
    ? t(title, "Free Marathi Wedding Invitation Maker | Marathit.in")
    : r || special || path === "privacy"
      ? name + " | Marathit.in"
      : t(
          name + " ऑनलाइन बनवा | Marathi " + c[2] + " Invitation",
          "Marathi " + name + " Invitation Maker | Marathit.in",
        );
  const summary = special
    ? t(...special.intro)
    : r
      ? t(r[3], r[5])
      : !path
        ? t(
            description,
            `Create Marathi wedding invitations online for free. Choose from ${eventIds[0].length} designs, add photos and download a PDF or image without a watermark.`,
          )
        : path === "privacy"
          ? t(
              "तुमची पत्रिका, फोटो व मसुदे या उपकरणावर कसे साठवले जातात ते जाणून घ्या.",
              "Learn how invitation photos, favourites and drafts are stored locally and how to remove them.",
            )
          : t(
              c[1] +
                " निमंत्रणासाठी मराठी डिझाइन निवडा. " +
                c[6].replace(/\s+/g, " ") +
                " फोटो किंवा PDF मोफत डाउनलोड करा.",
              "Create a Marathi " +
                c[2].toLowerCase() +
                " invitation with editable wording, a date, venue and directions. Download your card as an image or PDF.",
            );
  const featured = design?.id ?? landing?.designs[0] ?? eventIds[cat][0];
  return { cat, c, r, landing, design, name, heading, summary, featured, t };
}

export function metadata(path: string, en: boolean) {
  const { heading, summary, name, t, featured, landing, design, cat } = info(
    path,
    en,
  );
  const url = canonical(path, en),
    home = canonical("", en),
    language = en ? "en-IN" : "mr-IN";
  const image =
    host +
    "samples/" +
    (landing ? landing.slug + ".webp" : imageName(featured, cat, !path));
  const page = {
    "@type":
      path === "privacy" ? "WebPage" : design ? "ItemPage" : "CollectionPage",
    "@id": url + "#page",
    name: heading,
    description: summary,
    inLanguage: language,
    url,
    image,
  };
  const graph: object[] = [page];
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
      itemListElement: (landing?.designs ?? eventIds[cat]).map((id, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t(templates[id].mr, templates[id].en),
        url:
          templatePages[id].cat === cat
            ? canonical(templatePages[id].slug, en)
            : url + "#editor-" + id,
        image: host + "samples/" + imageName(id, cat),
      })),
    });
  if (design)
    graph.push({
      "@type": "ImageObject",
      name,
      caption: summary,
      contentUrl: image,
      inLanguage: "mr-IN",
    });
  return {
    heading,
    summary,
    url,
    image,
    language,
    json: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph,
    }).replace(/</g, "\\u003c"),
  };
}
