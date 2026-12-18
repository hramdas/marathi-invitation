import { chapter, coverArt, portraits, framed } from "./film-layout";
import { type Data, base } from "./data";
import { assets, load } from "./render";
import { motion, seconds } from "./motion";
import { canvasTypeface } from "./typography";
import { wrap, type Assets } from "./draw";
import { portraitOrder } from "./portraits";
import { scenes, type Scene } from "./scenes";

type C = CanvasRenderingContext2D;
const ease = (x: number) => {
  const u = Math.min(1, Math.max(0, x));
  return u * u * (3 - 2 * u);
};
const colors: Record<string, string> = {
  konkan: "#85291f",
  wada: "#792612",
  monsoon: "#123f35",
  mor: "#ffdb88",
  diwali: "#ffdf9c",
  silk: "#ffe7b9",
  temple: "#193968",
  lake: "#53184f",
  sangeet: "#542259",
  mehendi: "#164739",
  haldi: "#8f3209",
  himalaya: "#802136",
  palace: "#ffdf91",
};
// Keep the clear sky above each illustration free for Marathi type.
const safe: Record<string, [number, number, number]> = {
  konkan: [228, 719, 539],
  wada: [257, 707, 464],
  monsoon: [72, 529, 578],
  mor: [194, 844, 531],
  diwali: [255, 805, 545],
  silk: [165, 865, 546],
  mandap: [225, 688, 487],
  temple: [135, 615, 540],
  lake: [229, 705, 545],
  haldi: [114, 550, 545],
  mehendi: [180, 550, 525],
  sangeet: [118, 520, 510],
  varmala: [180, 545, 514],
  himalaya: [110, 560, 529],
  palace: [150, 606, 540],
};

function caption(d: Data, s: Scene, a: Assets) {
  const [top, bottom, width] =
    s.photo || d.id >= 83 ? [91, 583, 546] : safe[s.image];
  const buf = document.createElement("canvas");
  buf.lang = "mr";
  buf.width = 720;
  buf.height = bottom + 35;
  const c = buf.getContext("2d")!;
  const accent =
    d.id === 87
      ? "#ffdc99"
      : d.id >= 83 || s.photo
        ? "#7b1837"
        : colors[s.image] || "#8c1835";
  const ink =
    d.id === 87 ||
    (d.id < 83 &&
      !s.photo &&
      ["mor", "silk", "diwali", "palace"].includes(s.image))
      ? "#fff7e1"
      : "#3e2230";
  const font = canvasTypeface(d.font || "SerifDev");
  const rows = s.rows.flatMap(([value, size]) => {
    const face = (size >= 43 ? "700 " : "400 ") + size + "px " + font;
    c.font = face;
    return wrap(c, value, width).map((text) => ({ text, size, face }));
  });
  const extra =
    s.inset === "ganesh"
      ? 122
      : s.inset === "photos"
        ? 252
        : s.inset === "qr"
          ? 185
          : 0;
  const total = extra + rows.reduce((n, r) => n + r.size * 1.4 + 9, 0);
  const k = Math.min(1, (bottom - top) / Math.max(1, total));
  c.translate(360, (top + bottom - total * k) / 2);
  c.scale(k, k);
  if (s.inset === "ganesh" && a.ganesh) {
    if (ink === "#fff7e1") {
      c.fillStyle = "#fff2d8";
      c.beginPath();
      c.arc(0, 52, 66, 0, Math.PI * 2);
      c.fill();
    }
    c.drawImage(a.ganesh, -55, 0, 110, 110);
  }
  if (s.inset === "qr" && a.qr) c.drawImage(a.qr, -84, 0, 168, 168);
  if (s.inset === "photos") {
    const ids = portraitOrder(d.photos),
      side = Math.min(228, (width - 18) / ids.length - 12);
    ids.forEach((id, i) => {
      const img = a.photos![id] as HTMLImageElement,
        p = d.photos[id];
      const crop = Math.min(img.width, img.height) / p.zoom;
      c.save();
      c.translate((i - (ids.length - 1) / 2) * (side + 14), 123);
      c.beginPath();
      c.arc(0, 0, side / 2, 0, Math.PI * 2);
      c.strokeStyle = "#bc8b36";
      c.lineWidth = 10;
      c.stroke();
      c.clip();
      c.drawImage(
        img,
        (img.width - crop) * p.x,
        (img.height - crop) * p.y,
        crop,
        crop,
        -side / 2,
        -side / 2,
        side,
        side,
      );
      c.restore();
    });
  }
  c.textAlign = "center";
  let y = extra;
  const cuts = [0];
  if (extra) cuts.push(c.getTransform().f + extra * k);
  rows.forEach(({ size, face, text }) => {
    c.fillStyle = size >= 43 ? accent : ink;
    c.font = face;
    const m = c.measureText(text);
    c.fillText(
      text,
      0,
      y +
        size * 0.7 +
        (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
    );
    y += size * 1.4 + 9;
    cuts.push(c.getTransform().f + y * k);
  });
  return (ctx: C, t: number) => {
    for (let i = 1; i < cuts.length; i++) {
      const p = ease(
        (t - 0.13 - (i - 1) * Math.min(0.24, 0.99 / cuts.length)) / 0.72,
      );
      if (!p) continue;
      const start = Math.floor(cuts[i - 1]),
        h = Math.ceil(cuts[i]) - start;
      ctx.save();
      ctx.globalAlpha = p;
      ctx.drawImage(buf, 0, start, 720, h, 0, start + 27 * (1 - p), 720, h);
      ctx.restore();
    }
  };
}

// Sliding double doors with raised brass panels, studs and a split rosette.
function doors(c: C, p: number, color: string) {
  for (const dir of [-1, 1]) {
    c.save();
    c.translate(360 + dir * p * 368, 0);
    c.scale(dir, 1);
    const g = c.createLinearGradient(0, 0, 360, 0);
    g.addColorStop(0, "#270e23");
    g.addColorStop(0.18, color);
    g.addColorStop(1, "#2a1127");
    c.fillStyle = g;
    c.fillRect(0, 0, 360, 1280);
    c.beginPath();
    c.rect(0, 0, 360, 1280);
    c.clip();
    c.strokeStyle = "#e5b66c";
    c.lineWidth = 4;
    for (const x of [12, 29]) c.strokeRect(x, x, 360 - 2 * x, 1280 - 2 * x);
    for (let y = 80; y < 1280; y += 80)
      for (const x of [51, 310]) {
        c.fillStyle = "#f4c881";
        c.beginPath();
        c.arc(x, y, 5, 0, Math.PI * 2);
        c.fill();
      }
    c.translate(0, 640);
    c.fillStyle = color;
    c.beginPath();
    c.arc(0, 0, 156, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.rotate(p * 0.5);
    for (let n = 0; n < 24; n++) {
      c.rotate(Math.PI / 12);
      c.beginPath();
      c.moveTo(0, 29);
      c.quadraticCurveTo(24, 80, 0, 142);
      c.quadraticCurveTo(-24, 80, 0, 29);
      c.stroke();
    }
    c.restore();
  }
}
export async function createFilm(d: Data) {
  const timeline = scenes(d);
  const [a, images, replacements] = await Promise.all([
    assets(d),
    Promise.all(timeline.map((s) => load(base + "films/" + s.image + ".webp"))),
    Promise.all(
      timeline.map(async (s) =>
        s.photo
          ? { photo: s.photo, image: await load(s.photo.url) }
          : undefined,
      ),
    ),
  ]);
  const pictures = portraits(d, a);
  const coverPictures = d.photos.couple
    ? pictures.filter((p) => p.photo === d.photos.couple)
    : pictures;
  const backdrop =
    images[timeline.findIndex((s) => s.slot === "opening")] || images[0];
  // Only retain the current caption canvas, even for long guest programmes.
  let cachedIndex = -1;
  let drawCaption: ReturnType<typeof caption>;
  const duration = timeline.length * seconds;
  function draw(c: C, time: number) {
    const t = Math.min(duration - 0.001, Math.max(0, time));
    const i = Math.floor(t / seconds),
      local = t - i * seconds,
      u = local / seconds,
      s = timeline[i];
    const move = ease(local / 2.25);
    const scale = 1.008 + 0.055 * (i % 2 ? 1 - move : move);
    c.save();
    c.scale(c.canvas.width / 720, c.canvas.height / 1280);
    const custom = replacements[i];
    const intro = s.slot === "opening" && d.id >= 77;
    if (intro)
      coverArt(c, d, images[i], custom ? [custom] : coverPictures, local);
    else if (d.id >= 83) chapter(c, d.id, backdrop, images[i], custom, local);
    else if (custom) {
      c.drawImage(images[i], 0, 0, 720, 1280);
      c.fillStyle = "#fff6e9ed";
      c.beginPath();
      c.roundRect(45, 54, 630, 556, 26);
      c.fill();
      framed(
        c,
        custom,
        360,
        914 + 146 * (1 - ease(local / 0.86)),
        588,
        562,
        33,
        "#ffe4b5",
      );
    } else
      c.drawImage(
        images[i],
        360 * (1 - scale),
        740 * (1 - scale),
        720 * scale,
        1280 * scale,
      );
    c.restore();
    if (!intro && d.id < 83) motion(c, s.effect, u);
    c.save();
    c.scale(c.canvas.width / 720, c.canvas.height / 1280);
    if (cachedIndex !== i) {
      drawCaption = caption(d, s, a);
      cachedIndex = i;
    }
    if (!intro) drawCaption(c, local);
    if (!intro && d.id >= 77) {
      // Repeat the stationery motif on the inside pages.
      const y = 1226;
      c.fillStyle = "#281422cc";
      c.beginPath();
      c.roundRect(294, y - 23, 132, 49, 24);
      c.fill();
      c.font = "600 25px SansDev";
      c.fillStyle = "#fff6d8";
      c.textAlign = "center";
      c.fillText(i + 1 + " / " + timeline.length, 360, y + 9);
      if (d.id === 87) {
        for (const x of [0, 682]) {
          c.fillStyle = "#170e19";
          c.fillRect(x, 0, 38, 1280);
          c.fillStyle = "#fff4d9";
          for (let n = 0; n < 29; n++)
            c.fillRect(x + 8, ((n * 48 + t * 48) % 1344) - 32, 22, 27);
        }
      }
    }
    // Staggered pinpoints of reflected light follow the horizon.
    for (let j = 0; j < 31; j++) {
      const q = (u + j * 0.618) % 1;
      const r = 5 * Math.sin(Math.PI * q) ** 3;
      const x = 22 + ((j * 173) % 680),
        y = 1260 - q * 480 + Math.cos(j) * 65;
      c.fillStyle = "#fff2b7";
      c.beginPath();
      c.ellipse(x, y, r * 0.52, r * 1.5, 0, 0, Math.PI * 2);
      c.fill();
      c.beginPath();
      c.ellipse(x, y, r * 1.5, r * 0.5, 0, 0, Math.PI * 2);
      c.fill();
    }
    if (i === 0 && local < 1.55) {
      const reveal = ease(local / 1.55);
      if (d.id === 68 && local < 1.12) doors(c, ease(local / 1.12), "#941d3b");
      if (d.id === 69) {
        // A moving bank of mountain mist clears from the summit downwards.
        const y = reveal * 1720 - 360;
        const fog = c.createLinearGradient(0, y, 0, y + 360);
        fog.addColorStop(0, "#e5f5ff00");
        fog.addColorStop(1, "#f9f7f1");
        c.fillStyle = fog;
        c.fillRect(0, 0, 720, 1280);
      }
      if (d.id === 70) {
        c.fillStyle = "#0d1636";
        c.beginPath();
        c.rect(0, 0, 720, 1280);
        c.arc(360, 648, 760 * reveal, 0, Math.PI * 2);
        c.fill("evenodd");
        c.strokeStyle = "#ffdb83";
        c.lineWidth = 5;
        c.beginPath();
        c.arc(360, 648, 760 * reveal, 0, Math.PI * 2);
        c.stroke();
      }
    }
    const fade = Math.max(
      i === 0 ? 0 : 1 - ease(local / 0.51),
      ease((local - 5.45) / 0.55),
    );
    if (fade) {
      c.globalAlpha = fade;
      c.fillStyle =
        i === timeline.length - 1 && local > 5 ? "#260e21" : "#ffefd8";
      if (d.id >= 77 && !(i === timeline.length - 1 && local > 5)) {
        c.globalAlpha = 1;

        switch (d.id % 4) {
          case 0:
            c.fillRect(0, 0, 720 * fade, 1280);
            break;
          case 1:
            c.fillRect(0, 0, 720, 1280 * fade);
            break;
          case 2:
            c.beginPath();
            c.rect(0, 0, 720, 1280);
            c.arc(360, 640, 750 * (1 - fade), 0, Math.PI * 2);
            c.fill("evenodd");
            break;
          default:
            c.fillRect(0, 0, 720, 640 * fade);
            c.fillRect(0, 1280 - 640 * fade, 720, 640 * fade);
        }
      } else c.fillRect(0, 0, 720, 1280);
    }
    c.restore();
  }
  return { duration, draw };
}
export type Film = Awaited<ReturnType<typeof createFilm>>;
