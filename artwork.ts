import { galleryPhotos } from "./src/portraits";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { layout, paint } from "./src/draw";
import { pages, overrides } from "./src/landing";
import { templates, sample, sizes } from "./src/data";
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
  for (const t of templates) {
    const paper = t.portrait
        ? undefined
        : await loadImage("public/art/" + t.id + ".webp"),
      ganesh = await loadImage(
        "public/" + ([1, 3, 6, 7].includes(t.id) ? "gold" : "ganesh") + ".svg",
      );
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
      const cover = cat === -1;
      const d = { ...sample(Math.max(0, cat), t.id), ...overrides(landing) };
      if (t.portrait && cat < 4) d.photos = photos;
      const width = cover ? 648 : 480;
      const size = sizes[d.size];
      const c = createCanvas(width, Math.round((width * size[3]) / size[2])),
        ctx = c.getContext("2d") as unknown as CanvasRenderingContext2D;
      const plan = layout(ctx, d, cover);
      paint(
        ctx,
        d,
        { paper, ganesh, photos: portraits } as any,
        plan,
        0,
        cover,
      );
      writeFileSync(
        out +
          "/" +
          (landing?.slug ??
            (cover ? "cover" : cat ? cat + "-" : "card") + t.id) +
          ".webp",
        c.toBuffer("image/webp", cover ? 93 : 82),
      );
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
