import { eventIds, supports } from "./src/occasions";
import { filmIds } from "./src/stories";
import { setIds } from "./src/sets";
import { animatedIds } from "./src/animated";
import { strict as assert } from "node:assert";
import { readFileSync, existsSync, statSync } from "node:fs";
import { load } from "cheerio";
import { paths, locales, canonical, host, route, href, info } from "./src/site";
import { pages, templatePages } from "./src/landing";
import { maharashtraIds } from "./src/maharashtra";
import { templates, base, categories } from "./src/data";

const read = (file: string) => readFileSync("dist/" + file, "utf8");
const titles = new Set<string>(),
  descriptions = new Set<string>();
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
    const ids = eventIds[cat];
    const films = filmIds.filter((id) => supports(cat, id));
    const animated = animatedIds.filter((id) => supports(cat, id));
    const pairs = setIds.filter((id) => supports(cat, id));
    const regional = maharashtraIds.filter((id) => supports(cat, id));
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

    const title = $("title").first().text(),
      desc = $("meta[name=description]").attr("content")!;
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
      ["", "wedding", "engagement"].includes(path) ? 1 : 0,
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
    assert.equal($("[data-filter='8']").length, 1);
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
    assert.equal($("meta[property='og:url']").attr("content"), url);
    const image = $("meta[property='og:image']").attr("content")!;
    if (path !== "privacy") assert.equal(sitemap.get(url), image, url);
    assert(
      image.startsWith(host) && existsSync("dist/" + image.slice(host.length)),
      image,
    );
    assert.equal($("meta[name='twitter:image']").attr("content"), image);
    assert(
      JSON.parse($("script[type='application/ld+json']").text())["@graph"].some(
        (item: { url: string }) => item.url === url,
      ),
    );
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
      for (const p of [...pages, ...templatePages.filter((p) => !p.cat)])
        assert(
          $(`a[href="${href(p.slug, en)}"]`).length,
          "missing link to " + p.slug,
        );
    }
    if (cat && path === categories[cat][0]) {
      for (const p of templatePages.filter((p) => p.cat === cat))
        assert($(`a[href="${href(p.slug, en)}"]`).length, p.slug);
    }
    if (landing || path.startsWith("templates/")) {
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
        $("[data-selected]")
          .toArray()
          .map((el) => Number($(el).attr("data-id"))),
        landing.designs,
      );
    }
  }
console.log(
  `Verified ${titles.size} pages, ${listed.length} sitemap entries, bilingual alternates, links, image assets, SEO and editor presets. Initial JS up to ${maxJs} bytes.`,
);
