import { galleryPhotos } from "./src/portraits";
import { createCanvas, loadImage, GlobalFonts } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { layout, paint } from "./src/draw";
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
  for (const t of templates) {
    const paper = t.portrait
        ? undefined
        : await loadImage("public/art/" + t.id + ".webp"),
      ganesh = await loadImage(
        "public/" + ([1, 3, 6, 7].includes(t.id) ? "gold" : "ganesh") + ".svg",
      );
    for (let cat = -1; cat < 10; cat++) {
      const cover = cat === -1;
      if (cover && t.id > 2) continue;
      const c = createCanvas(cover ? 648 : 480, cover ? 972 : 720),
        ctx = c.getContext("2d") as unknown as CanvasRenderingContext2D;
      const d = sample(Math.max(0, cat), t.id);
      if (t.portrait && cat < 4) d.photos = photos;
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
          (cover ? "cover" : cat ? cat + "-" : "card") +
          t.id +
          ".webp",
        c.toBuffer("image/webp", cover ? 93 : 82),
      );
      if (plan.pages.length > 1) console.warn("Multi-page preview", t.id, cat);
    }
  }
}
