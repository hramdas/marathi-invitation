import { occasionArt, occasionDesign } from "./occasions";
import { papers } from "./stories";
import { prepareMarathiFonts, checkCanvasFace } from "./typography";
import { base, Data, validMap, templates } from "./data";
import { dimensions, layout, paint, Assets } from "./draw";
const cache = new Map<string, Promise<HTMLImageElement>>();
export async function load(src: string) {
  // Photo data URLs belong to a draft. Never retain them in the asset cache.
  if (src.startsWith("data:")) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  }
  if (!cache.has(src))
    cache.set(
      src,
      new Promise((ok, no) => {
        const i = new Image();
        i.onload = () => ok(i);
        i.onerror = () => {
          cache.delete(src);
          no(Error("image"));
        };
        i.src = src;
      }),
    );
  return cache.get(src)!;
}
let tiroReady: Promise<void> | undefined;
function prepareTiro() {
  return (tiroReady ??= document.fonts
    .load("400 48px Tiro", "लग्नपत्रिका")
    .catch(() => [])
    .then(() => {
      const ctx = document.createElement("canvas").getContext("2d");
      if (ctx) checkCanvasFace(ctx, "Tiro", "400");
    }));
}
export function ganeshSource(d: Data) {
  return (
    d.ganeshImage ||
    base +
      ([1, 3, 6, 7, 56, 60, 62, 63, 65, 66, 67].includes(d.id) && d.decor
        ? "gold.svg"
        : "ganesh.svg")
  );
}
export async function assets(d: Data) {
  const a: Assets = { photos: {} };
  await Promise.all([
    prepareMarathiFonts(),
    prepareTiro(),
    d.decor &&
      papers[d.id] &&
      load(base + "films/" + papers[d.id] + ".webp").then(
        (img) => (a.scene = img),
      ),
    d.paper &&
      load(d.paper).then((img) => {
        a.custom = img;
        cache.delete(d.paper);
      }),
    d.font &&
      document.fonts
        .load("400 48px " + d.font, "लग्नपत्रिका")
        .then(() =>
          checkCanvasFace(
            document.createElement("canvas").getContext("2d")!,
            d.font,
            "400",
          ),
        ),
    d.decor &&
      (!templates[d.id].portrait || d.id >= 18) &&
      load(
        base +
          (occasionDesign(d.id)
            ? occasionArt(d.id)
            : d.id >= 18
              ? "samples/frame-" + d.id + ".svg"
              : "art/" + d.id + ".webp"),
      ).then((img) => (a.paper = img)),
    d.ganesh &&
      load(ganeshSource(d)).then((img) => {
        a.ganesh = img;
        if (d.ganeshImage) cache.delete(d.ganeshImage);
      }),
    ...Object.entries(d.photos).map(async ([id, p]) => {
      a.photos![id] = await load(p.url);
      cache.delete(p.url);
    }),
    d.qr &&
      validMap(d.map) &&
      import("qrcode").then(async (q) => {
        a.qr = await q.toCanvas(d.map, { width: 800, margin: 4 });
      }),
  ]);
  await document.fonts.ready;
  return a;
}
export async function render(d: Data, cover = d.cover, width = 0) {
  const a = await assets(d);
  const plan = layout(
    document.createElement("canvas").getContext("2d")!,
    d,
    cover,
  );
  return plan.pages.map((_, i) => {
    const c = document.createElement("canvas");
    c.lang = "mr";
    c.width = width || dimensions(d)[0];
    c.height = Math.round((c.width * dimensions(d)[1]) / dimensions(d)[0]);
    paint(c.getContext("2d")!, d, a, plan, i, cover);
    return c;
  });
}
export async function photoUrl(file: File, kind: "photo" | "icon" = "photo") {
  const url = URL.createObjectURL(file);
  try {
    const pic = await load(url),
      canvas = document.createElement("canvas"),
      edge = Math.max(pic.width, pic.height),
      size = Math.min(edge, kind === "icon" ? 512 : 1500),
      w = Math.max(1, Math.round((pic.width * size) / edge)),
      h = Math.max(1, Math.round((pic.height * size) / edge));
    // The icon uses a square slot. Pad with transparency instead of cropping.
    canvas.width = kind === "icon" ? size : w;
    canvas.height = kind === "icon" ? size : h;
    const ctx = canvas.getContext("2d")!;
    if (kind === "icon") {
      ctx.drawImage(pic, (size - w) / 2, (size - h) / 2, w, h);
      return canvas.toDataURL("image/png");
    }
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(pic, 0, 0, w, h);
    return canvas.toDataURL("image/jpeg", 0.9);
  } finally {
    cache.delete(url);
    URL.revokeObjectURL(url);
  }
}
export function imageBlob(c: HTMLCanvasElement, mime = "image/png") {
  return new Promise<Blob>((ok, no) =>
    c.toBlob((b) => (b ? ok(b) : no(Error("blob"))), mime, 0.97),
  );
}
export function download(file: Blob, name: string) {
  const a = document.createElement("a"),
    url = URL.createObjectURL(file);
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
export async function makePdf(pages: HTMLCanvasElement[], a5: boolean) {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  for (const canvas of pages) {
    const pic = await doc.embedPng(
      await (await imageBlob(canvas)).arrayBuffer(),
    );
    const width = a5 ? (148 * 72) / 25.4 : 540,
      height = a5 ? (210 * 72) / 25.4 : (540 * canvas.height) / canvas.width;
    doc.addPage([width, height]).drawImage(pic, { x: 0, y: 0, width, height });
  }
  return new Blob([new Uint8Array(await doc.save())], {
    type: "application/pdf",
  });
}
