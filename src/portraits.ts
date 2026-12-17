import type { Data, Photo } from "./data";

export const portraitDesigns = [
  {
    mr: "सोनेरी किनार",
    en: "Ivory circles",
    bg: "#fffdf6",
    ink: "#49352c",
    accent: "#902f36",
    font: "SerifDev",
    line: "#ba9455",
    frame: "circle",
    position: "middle",
  },
  {
    mr: "हिरवी कमान",
    en: "Sage arches",
    bg: "#f5f8ef",
    ink: "#364738",
    accent: "#234f42",
    font: "Tiro",
    line: "#788e65",
    frame: "arch",
    position: "top",
  },
  {
    mr: "गुलाबी आठवणी",
    en: "Blush keepsakes",
    bg: "#fff2f0",
    ink: "#573939",
    accent: "#983853",
    font: "SerifDev",
    line: "#b85c77",
    frame: "print",
    position: "below",
  },
  {
    mr: "निळी रेखा",
    en: "Blue diptych",
    bg: "#fcfdff",
    ink: "#2c3c50",
    accent: "#173a62",
    font: "SansDev",
    line: "#355d7d",
    frame: "square",
    position: "top",
  },
  {
    mr: "रेशीमबंध",
    en: "Silk and pearls",
    bg: "#fffbf6",
    ink: "#483733",
    accent: "#8d4928",
    font: "Tiro",
    line: "#af7549",
    frame: "overlap",
    position: "middle",
  },
  {
    mr: "लव्हेंडर",
    en: "Lavender petals",
    bg: "#faf7ff",
    ink: "#40374c",
    accent: "#65467c",
    font: "SerifDev",
    line: "#9471ad",
    frame: "petal",
    position: "below",
  },
] as const;

type PortraitPreset = (typeof portraitDesigns)[number];
export type PortraitDesign = Omit<PortraitPreset, "bg" | "line"> & {
  bg: string;
  line: string;
};
type Context = CanvasRenderingContext2D;

// Fictional portraits for the gallery and editor previews.
export function galleryPhotos(base: string): Data["photos"] {
  const photo = (key: string): Photo => ({
    url: base + "art/sample-" + key + ".webp",
    x: 0.5,
    y: 0.5,
    zoom: 1,
  });
  return { groom: photo("groom"), bride: photo("bride") };
}

export function portraitOrder(photos: Data["photos"]) {
  return ["groom", "couple", "bride", "event"].filter((key) => photos[key]);
}

function stem(
  c: Context,
  x: number,
  y: number,
  angle: number,
  lavender: boolean,
) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.lineWidth = 2.5;
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(42, -74, 6, -164);
  c.stroke();
  for (let i = 0; i < 9; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const pos = 0.1 + i * 0.096;
    const ox = 84 * (1 - pos) * pos + 6 * pos * pos;
    const oy = -148 * (1 - pos) * pos - 164 * pos * pos;
    c.save();
    c.translate(ox, oy);
    c.rotate(side * (i > 6 ? 0.5 : 0.9));
    c.globalAlpha = 0.58 + (i % 3) * 0.12;
    if (lavender && i >= 4) {
      c.beginPath();
      c.ellipse(0, -14, 7, 15, 0, 0, Math.PI * 2);
      c.fill();
    } else {
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(-16, -14, -9, -34, 0, -45);
      c.bezierCurveTo(10, -31, 12, -17, 0, 0);
      c.fill();
    }
    c.restore();
  }
  c.restore();
}

export function drawPaper(c: Context, style: PortraitDesign, h: number) {
  c.save();
  c.strokeStyle = c.fillStyle = style.line;
  c.lineWidth = 2.5;
  switch (style.frame) {
    case "circle":
      c.strokeRect(38, 38, 1004, h - 76);
      c.lineWidth = 1.2;
      c.strokeRect(49, 49, 982, h - 98);
      for (const x of [49, 1031])
        for (const y of [49, h - 49]) {
          c.save();
          c.translate(x, y);
          c.scale(x === 49 ? 1 : -1, y === 49 ? 1 : -1);
          c.beginPath();
          c.arc(0, 0, 44, 0, Math.PI / 2);
          c.stroke();
          for (const a of [0.22, 0.49, 0.785, 1.08, 1.35]) {
            c.beginPath();
            c.ellipse(
              32 * Math.cos(a),
              32 * Math.sin(a),
              8,
              3,
              a,
              0,
              Math.PI * 2,
            );
            c.fill();
          }
          c.restore();
        }
      break;
    case "arch":
      c.beginPath();
      c.moveTo(58, h - 54);
      c.lineTo(58, 270);
      c.bezierCurveTo(58, -42, 1022, -42, 1022, 270);
      c.lineTo(1022, h - 54);
      c.closePath();
      c.stroke();
      stem(c, 78, h - 78, 0.53, false);
      stem(c, 1002, h - 78, -0.77, false);
      break;
    case "print":
      for (const [x, y] of [
        [0, 0],
        [1080, h],
      ]) {
        c.save();
        c.translate(x, y);
        c.globalAlpha = 0.1;
        c.beginPath();
        c.arc(0, 0, 252, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 0.48;
        c.beginPath();
        c.arc(0, 0, 235, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }
      break;
    case "square":
      c.fillRect(0, 0, 1080, 20);
      c.fillRect(0, h - 20, 1080, 20);
      for (const x of [54, 1026])
        for (const y of [60, h - 60]) {
          c.beginPath();
          c.moveTo(x, y + (y < 100 ? 72 : -72));
          c.lineTo(x, y);
          c.lineTo(x + (x < 100 ? 72 : -72), y);
          c.stroke();
        }
      break;
    case "overlap":
      for (const y of [60, h - 60]) {
        for (const x of [521, 559]) {
          c.beginPath();
          c.arc(x, y, 24, 0, Math.PI * 2);
          c.stroke();
        }
        c.fillRect(300, y - 1, 172, 2);
        c.fillRect(608, y - 1, 172, 2);
      }
      break;
    case "petal":
      c.beginPath();
      c.moveTo(226, 48);
      c.lineTo(1032, 48);
      c.lineTo(1032, h - 226);
      c.stroke();
      c.beginPath();
      c.moveTo(854, h - 48);
      c.lineTo(48, h - 48);
      c.lineTo(48, 226);
      c.stroke();
      stem(c, 45, 195, 0.25, true);
      stem(c, 45, 195, 0.78, true);
      stem(c, 45, 195, 1.1, true);
      stem(c, 1035, h - 195, Math.PI + 0.25, true);
      stem(c, 1035, h - 195, Math.PI + 0.78, true);
      stem(c, 1035, h - 195, Math.PI + 1.1, true);
  }
  c.restore();
}

function frame(c: Context, shape: PortraitDesign["frame"], r: number) {
  c.beginPath();
  if (shape === "circle" || shape === "overlap") c.arc(0, 0, r, 0, Math.PI * 2);
  else if (shape === "arch") {
    c.moveTo(-r, r);
    c.lineTo(-r, 0);
    c.arc(0, 0, r, Math.PI, Math.PI * 2);
    c.lineTo(r, r);
    c.closePath();
  } else if (shape === "petal") {
    for (let i = 0; i <= 300; i++) {
      const angle = (i * Math.PI) / 150,
        radius = r * (0.969 + 0.031 * Math.cos(12 * angle));
      c.lineTo(Math.cos(angle) * radius, Math.sin(angle) * radius);
    }
    c.closePath();
  } else c.rect(-r, -r, 2 * r, 2 * r);
}

export function drawPortraits(
  c: Context,
  style: PortraitDesign,
  d: Data,
  images: Record<string, CanvasImageSource>,
  cy: number,
  height: number,
  width: number,
) {
  const ids = portraitOrder(d.photos),
    n = ids.length;
  const shape = style.frame,
    prints = shape === "print" && d.decor;
  const spacing =
    shape === "overlap"
      ? 0.85
      : prints
        ? 1.065
        : shape === "square"
          ? 1.025
          : 1.13;
  const s = Math.min(
    height * (prints ? 0.72 : 0.88),
    width / (1 + (n - 1) * spacing + (prints ? 0.23 : 0.08)),
  );
  ids.forEach((id, i) => {
    const p = d.photos[id],
      img = images[id] as HTMLImageElement;
    if (!img) return;
    const slot = i - (n - 1) / 2,
      x = 540 + slot * s * spacing,
      r = s / 2;
    c.save();
    c.translate(x, cy);
    if (prints) {
      c.rotate(slot * 0.14);
      c.save();
      c.shadowColor = "#42152230";
      c.shadowBlur = 12;
      c.shadowOffsetY = 6;
      c.fillStyle = "#ffffff";
      c.fillRect(-r - 13, -r - 13, s + 26, s + 45);
      c.restore();
    } else if (d.decor && shape !== "square") {
      frame(c, shape, r + 10);
      c.fillStyle = d.bg || style.bg;
      c.fill();
      c.strokeStyle = style.line;
      c.lineWidth = 2.8;
      c.stroke();
    }
    frame(c, shape, r);
    c.clip();
    const side = Math.min(img.width, img.height) / p.zoom;
    c.drawImage(
      img,
      (img.width - side) * p.x,
      (img.height - side) * p.y,
      side,
      side,
      -r,
      -r,
      s,
      s,
    );
    c.restore();
  });
}
