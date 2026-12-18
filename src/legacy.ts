import { categories } from "./data";
import { templatePages } from "./landing";
import { canonical, href } from "./site";

// Designs used to have their own near-identical pages under templates/.
// Those URLs now forward to the gallery page for the design's occasion and
// open the design in the editor, so old links and search results keep working.
export function legacyRedirects(en: boolean) {
  return templatePages.map(({ slug, id, event }) => {
    const page =
      event !== "wedding" && categories.some((c) => c[0] === event)
        ? event
        : "";
    return {
      params: { slug: slug.slice("templates/".length) },
      props: {
        en,
        target: href(page, en) + "#editor-" + id,
        canonical: canonical(page, en),
      },
    };
  });
}
