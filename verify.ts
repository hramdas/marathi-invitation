import { eventIds, supports } from "./src/occasions";
import { filmIds } from "./src/stories";
import { setIds } from "./src/sets";
import { animatedIds } from "./src/animated";
import { strict as assert } from "node:assert";
import { readFileSync, existsSync, statSync } from "node:fs";
import { load } from "cheerio";
import { loadImage } from "@napi-rs/canvas";
import { paths, locales, canonical, host, route, href, info } from "./src/site";
import { pages, templatePages } from "./src/landing";
import { maharashtraIds } from "./src/maharashtra";
import { templates, base, categories } from "./src/data";
import { biodataPaths } from "./src/Home";

const read = (file: string) => readFileSync("dist/" + file, "utf8");
const titles = new Set<string>(),
  descriptions = new Set<string>();
const redirects = new Set(read("_redirects").split("\n"));
const xml = read("sitemap.xml");
const index = load(xml, { xml: true });
const root = index("urlset");
assert.equal(root.length, 1);
assert.equal(root.attr("xmlns"), "http://www.sitemaps.org/schemas/sitemap/0.9");
assert.equal(
  root.attr("xmlns:image"),
  "http://www.google.com/schemas/sitemap-image/1.1",
);
assert(!xml.includes("http://www.w3.org/1999/xhtml"), "Keep hreflang in HTML");
const sitemap = new Map<string, string>();
for (const node of root.children().toArray()) {
  const item = index(node);
  assert(item.is("url"));
  const loc = item.children("loc");
  const image = item.find("image\\:image > image\\:loc");
  assert.equal(loc.length, 1);
  assert(!isNaN(Date.parse(item.children("lastmod").text())), "lastmod");
  assert.equal(image.length, 1);
  const url = loc.text();
  assert(!sitemap.has(url), "Duplicate sitemap URL " + url);
  assert.equal(new URL(url).href, url);
  assert.equal(new URL(image.text()).href, image.text());
  sitemap.set(url, image.text());
}
const listed = [...sitemap.keys()];
assert.deepEqual(
  listed,
  paths
    .filter((path) => path !== "privacy")
    .flatMap((path) => locales.map((en) => canonical(path, en))),
);
assert(read("robots.txt").includes(host + "sitemap.xml"));
assert(existsSync("dist/sw.js"));
assert.equal(templates.length, templatePages.length);
assert.equal(paths.length, new Set(paths).size);
let maxJs = 0;
for (const path of paths)
  for (const en of locales) {
    const dir = route(path, en),
      url = canonical(path, en),
      $ = load(read(dir + "index.html"));
    const { featured, landing, cat } = info(path, en);
    const directory = href(path, en);
    if (directory !== "/")
      assert(redirects.has(directory.slice(0, -1) + " " + directory + " 301"));
    assert(redirects.has(directory + "index.html " + directory + " 301"));
    const ids = info(path, en).designs;
    if (!path || cat) assert.deepEqual(ids, eventIds[cat]);
    else {
      assert(ids.length < eventIds[0].length, dir);
      assert.equal($("main").attr("data-designs"), eventIds[0].join(","));
      if (path !== "privacy") assert(ids.length > 0 && ids.includes(featured));
    }
    assert.equal(new Set(ids).size, ids.length);
    assert($('a[href="https://marathit.in/lagna/"]').length);
    assert(!/noindex/i.test($('meta[name="robots"]').attr("content") ?? ""));
    const films = filmIds.filter((id) => ids.includes(id));
    const animated = animatedIds.filter((id) => ids.includes(id));
    const pairs = setIds.filter((id) => ids.includes(id));
    const regional = maharashtraIds.filter((id) => ids.includes(id));
    assert.equal($("main").attr("data-category"), String(cat));
    assert(supports(cat, featured), dir);
    assert.deepEqual(
      $(".tile")
        .toArray()
        .map((el) => Number($(el).attr("data-id")))
        .sort((a, b) => a - b),
      [...ids].sort((a, b) => a - b),
      dir,
    );
    for (const button of $("[data-start]").toArray())
      assert(supports(cat, Number($(button).attr("data-start"))), dir);

    const meta = (key: string) => {
      const attr = key.startsWith("og:") ? "property" : "name";
      const tag = $(`head > meta[${attr}="${key}"]`);
      assert.equal(tag.length, 1, dir + " " + key);
      const value = tag.attr("content")?.trim();
      assert(value, dir + " empty " + key);
      return value;
    };
    assert.equal($("head > title").length, 1, dir);
    assert.equal($("head > link[rel=canonical]").length, 1, dir);
    const title = $("head > title").text().trim(),
      desc = meta("description");
    assert(title.endsWith(" | Marathit.in"), title);
    assert(!/undefined|null|\[object Object\]/.test(title + desc), dir);
    assert.equal(meta("og:title"), title);
    assert.equal(meta("twitter:title"), title);
    assert.equal(meta("og:description"), desc);
    assert.equal(meta("twitter:description"), desc);
    assert.equal(meta("og:locale"), en ? "en_IN" : "mr_IN");
    assert(title && !titles.has(title), title);
    assert(desc && !descriptions.has(desc), desc);
    titles.add(title);
    descriptions.add(desc);
    assert.equal($("html").attr("lang"), en ? "en" : "mr");
    const biodata = 'a[href="https://marathit.in/biodata/"]';
    for (const section of ["header", "footer"]) {
      assert.equal($(section).find(biodata).length, 1, dir + " " + section);
    }
    assert.equal(
      $("main").find(biodata).length,
      biodataPaths.includes(path) ? 1 : 0,
      dir,
    );
    assert.equal($("h1").length, 1, dir);
    assert.equal($(".tile").length, ids.length, dir);
    assert.equal($("#editor-root ~ footer").length, 1, dir);
    assert.equal(
      $(".tile .choose .primary[data-start]:not([data-preview])").length,
      ids.length,
      dir,
    );
    assert.equal($("[data-filter='8']").length, +!!animated.length);
    assert.equal($("[data-filter='9']").length, +!!pairs.length);
    assert.equal($("[data-filter='10']").length, +!!films.length);
    assert.equal($(".tile[data-film]").length, films.length);
    assert.equal(
      $('.tile[data-animated] .thumb img[width="480"][height="853"]').length,
      animated.length,
      dir,
    );
    assert.equal($("script[src*='mediabunny'],audio,video").length, 0);
    assert.equal($(".tile[data-pair]").length, pairs.length);
    for (const id of pairs)
      assert.equal($(`.tile[data-id="${id}"][data-pair]`).length, 1);
    assert.equal(
      $(".tile[data-animated] .motion-overlay").length,
      animated.length,
    );
    for (const id of animated)
      assert.equal(
        $(`.tile[data-id="${id}"] canvas[data-motion="${id}"]`).length,
        1,
      );
    assert.equal($("script[src*='h264-mp4']").length, 0);
    assert.equal($(".tile[data-maharashtrian]").length, regional.length);
    for (const id of regional) {
      assert.equal($(`.tile[data-maharashtrian][data-id="${id}"]`).length, 1);
      if (!path && !en) assert(existsSync("dist/samples/frame-" + id + ".svg"));
    }
    assert.equal($("link[rel=canonical]").attr("href"), url);
    assert.equal($(".lang").attr("href"), href(path, !en));
    assert.equal(meta("og:url"), url);
    const image = meta("og:image");
    if (path !== "privacy") assert.equal(sitemap.get(url), image, url);
    assert(
      image.startsWith(host) && existsSync("dist/" + image.slice(host.length)),
      image,
    );
    assert.equal(meta("twitter:image"), image);
    assert.equal(meta("twitter:image:alt"), meta("og:image:alt"));
    assert.equal(meta("og:image:type"), "image/webp");
    const { width, height } = await loadImage(
      "dist/" + image.slice(host.length),
    );
    assert.equal(meta("og:image:width"), String(width), image);
    assert.equal(meta("og:image:height"), String(height), image);
    const graph = JSON.parse(
      $("head > script[type='application/ld+json']").text(),
    )["@graph"];
    const byId = (id: string) =>
      graph.find((item: { "@id"?: string }) => item["@id"] === id);
    const list = graph.find(
      (item: { "@type": string }) => item["@type"] === "ItemList",
    );
    if (landing || !path || categories[cat][0] === path)
      assert.deepEqual(
        list.itemListElement.map((item: { url: string }) => item.url),
        ids.map((id) => url + "#editor-" + id),
      );
    const page = byId(url + "#page");
    assert.equal(page.url, url);
    assert.equal(page.name, title);
    assert.equal(page.description, desc);
    assert.equal(page.inLanguage, en ? "en-IN" : "mr-IN");
    assert.equal(byId(page.primaryImageOfPage["@id"]).contentUrl, image);
    if (path)
      assert.equal(byId(page.breadcrumb["@id"])["@type"], "BreadcrumbList");
    for (const lang of ["mr-IN", "en-IN", "x-default"])
      assert.equal(
        $(`link[hreflang="${lang}"]`).attr("href"),
        canonical(path, lang === "en-IN"),
      );
    let js = 0;
    const check = (local: string) => {
      assert(local.startsWith(base), local);
      local = local.split("#")[0];
      const target =
        "dist/" +
        local.slice(base.length) +
        (local.endsWith("/") ? "index.html" : "");
      assert(existsSync(target), dir + " missing " + local);
      if (local.endsWith(".js")) js += statSync(target).size;
    };
    $("a[href^='/'],link[href^='/'],script[src],img").each((_, el) => {
      const src = $(el).attr("src") || $(el).attr("href")!;
      check(src);
    });
    $("[srcset]").each((_, el) => {
      for (const entry of $(el).attr("srcset")!.split(","))
        check(entry.trim().split(" ")[0]);
    });
    assert(js > 0 && js < 16000, "Initial JS budget exceeded on " + dir);
    maxJs = Math.max(js, maxJs);
    if (!path) {
      for (const p of pages)
        assert(
          $(`a[href="${href(p.slug, en)}"]`).length,
          "missing link to " + p.slug,
        );
    }
    assert.equal(
      $(`a[href^="${base}templates/"],a[href^="${base}en/templates/"]`).length,
      0,
      dir,
    );
    if (landing) {
      assert.equal($(".feature .primary").attr("data-start"), String(featured));
      assert.equal(
        $(".featuredCard img").attr("src"),
        base + image.slice(host.length),
      );
      assert(
        $(".example blockquote")
          .text()
          .includes(
            path === "marathi-wedding-monogram" ? "आ · सा" : categories[cat][4],
          ),
      );
    }
    if (landing) {
      const preset = JSON.parse($("main").attr("data-preset")!);
      assert.equal(preset.message, landing.example);
      assert.equal(preset.size, landing.preset.size);
      assert.deepEqual(
        $(".tile")
          .toArray()
          .map((el) => Number($(el).attr("data-id"))),
        landing.designs,
      );
    }
  }
// Retired design pages must forward to a live gallery page and open the design.
for (const { slug, id } of templatePages)
  for (const en of locales) {
    const dir = route(slug, en);
    assert(!listed.includes(canonical(slug, en)), "Sitemap lists " + dir);
    const $ = load(read(dir + "index.html"));
    const refresh = $('meta[http-equiv="refresh"]').attr("content") ?? "";
    const target = refresh.replace(/^0; url=/, "");
    assert(target.endsWith("#editor-" + id), dir + " " + refresh);
    const page = target.slice(base.length).split("#")[0];
    assert(existsSync("dist/" + page + "index.html"), dir + " -> " + target);
    assert.equal($("link[rel=canonical]").attr("href"), host + page, dir);
    const live = load(read(page + "index.html"));
    assert.equal(
      live(`.tile[data-id="${id}"] .choose .primary[data-start]`).length,
      1,
      dir,
    );
  }
console.log(
  `Verified ${titles.size} pages, ${templatePages.length * 2} redirects, ${listed.length} sitemap entries, bilingual alternates, links, image assets, SEO and editor presets. Initial JS up to ${maxJs} bytes.`,
);
