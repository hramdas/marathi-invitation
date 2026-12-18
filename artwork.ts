import { occasionArt, occasionDesign, supports } from "./src/occasions";
import { posterRenderer } from "./video-poster";
import { animatedIds } from "./src/animated";
import { papers } from "./src/stories";
import { stationery } from "./art";
import { galleryPhotos } from "./src/portraits";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { dimensions, layout, paint } from "./src/draw";
import { pages, overrides } from "./src/landing";
import { templates, sample } from "./src/data";
export function fonts() {
  for (const [name, id] of Object.entries({
    Tiro: "tiro-devanagari-marathi",
    SerifDev: "noto-serif-devanagari",
    SansDev: "noto-sans-devanagari",
  })) {
    const v = id.startsWith("noto");
    for (const charset of ["devanagari", "latin"])
      GlobalFonts.registerFromPath(
        "node_modules/@fontsource" +
          (v ? "-variable" : "") +
          "/" +
          id +
          "/files/" +
          id +
          "-" +
          charset +
          "-" +
          (v ? "wght" : "400") +
          "-normal.woff2",
        name,
      );
  }
}
export async function previews(out: string) {
  fonts();
  mkdirSync(out, { recursive: true });
  const photos = galleryPhotos("public/");
  const portraits = Object.fromEntries(
    await Promise.all(
      Object.entries(photos).map(async ([key, p]) => [
        key,
        await loadImage(p.url),
      ]),
    ),
  );
  const backdrop = createCanvas(648, 972);
  const back = backdrop.getContext("2d");
  back.fillStyle = "#412c3e";
  back.fillRect(0, 0, 648, 972);
  const joint = createCanvas(648, 420);
  for (const [i, key] of ["groom", "bride"].entries())
    joint.getContext("2d").drawImage(portraits[key], 324 * i, 0, 324, 420);
  back.drawImage(joint, 0, 0);
  back.save();
  back.translate(0, 972);
  back.scale(1, -1);
  back.globalAlpha = 0.25;
  back.drawImage(joint, 0, 0, 648, 552);
  back.restore();
  writeFileSync(out + "/backdrop.webp", backdrop.toBuffer("image/webp", 84));
  writeFileSync(out + "/couple.webp", joint.toBuffer("image/webp", 84));
  for (const t of templates) {
    if (t.id >= 18 && !occasionDesign(t.id))
      writeFileSync(out + "/frame-" + t.id + ".svg", stationery(t.id));
    const paper =
        t.portrait && t.id < 18
          ? undefined
          : await loadImage(
              occasionDesign(t.id)
                ? "public/" + occasionArt(t.id)
                : t.id >= 18
                  ? out + "/frame-" + t.id + ".svg"
                  : "public/art/" + t.id + ".webp",
            ),
      ganesh = await loadImage(
        "public/" +
          ([1, 3, 6, 7, 56, 60, 62, 63, 65, 66, 67].includes(t.id)
            ? "gold"
            : "ganesh") +
          ".svg",
      );
    const scene = papers[t.id]
      ? await loadImage("public/films/" + papers[t.id] + ".webp")
      : undefined;
    const poster =
      animatedIds.includes(t.id) && "slug" in t
        ? await posterRenderer(t.id, t.slug, paper!)
        : undefined;
    const variants = [
      ...Array.from({ length: t.id > 2 ? 10 : 11 }, (_, i) => ({
        cat: t.id > 2 ? i : i - 1,
        landing: undefined,
      })),
      ...pages
        .filter((page) => page.designs[0] === t.id)
        .map((landing) => ({ cat: 0, landing })),
    ];
    for (const { cat, landing } of variants) {
      if (cat >= 0 && !supports(cat, t.id)) continue;
      const cover = cat === -1;
      const d = { ...sample(Math.max(0, cat), t.id), ...overrides(landing) };
      const filename =
        out +
        "/" +
        (landing?.slug ?? (cover ? "cover" : cat ? cat + "-" : "card") + t.id) +
        ".webp";
      if (poster) {
        writeFileSync(filename, poster(d).toBuffer("image/webp", 84));
        continue;
      }
      if (t.portrait && cat < 4) d.photos = photos;
      if (t.id >= 37 && t.id <= 38 && cat < 4)
        d.photos = { couple: { ...photos.groom, url: "couple" } };
      const width = cover ? 648 : 480;
      const size = dimensions(d);
      const c = createCanvas(width, Math.round((width * size[1]) / size[0])),
        ctx = c.getContext("2d") as unknown as CanvasRenderingContext2D;
      const plan = layout(ctx, d, cover);
      paint(
        ctx,
        d,
        {
          scene,
          paper,
          ganesh,
          photos: { ...portraits, couple: t.id === 38 ? backdrop : joint },
        } as any,
        plan,
        0,
        cover,
      );
      writeFileSync(filename, c.toBuffer("image/webp", cover ? 93 : 82));
      if (plan.pages.length > 1) console.warn("Multi-page preview", t.id, cat);
    }
  }
}

export async function resize(source: string, dest: string, width: number) {
  const img = await loadImage(source);
  const canvas = createCanvas(
    width,
    Math.round((img.height * width) / img.width),
  );
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  writeFileSync(dest, canvas.toBuffer("image/webp", 78));
}
