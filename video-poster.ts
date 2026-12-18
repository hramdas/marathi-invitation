import { occasionDesign } from "./src/occasions";
// Build-time artwork only. The editor and exports keep their own timelines.
import { createCanvas, loadImage, type Image } from "@napi-rs/canvas";
import { type Data, dateText, digits } from "./src/data";
import { setting } from "./src/stories";

function posterFile(id: number, slug: string) {
  const scene = setting(id)?.couple;
  return scene && ["varmala", "himalaya", "palace"].includes(scene)
    ? "public/films/" + scene + ".webp"
    : "artwork/video/" + slug + ".webp";
}

// Centre the names in the clear area of each illustration, above the faces.
// Values are fractions of poster height and available line width.
const placement: Record<number, [number, number]> = {
  52: [0.255, 0.85],
  53: [0.245, 0.83],
  54: [0.25, 0.86],
  55: [0.25, 0.83],
  62: [0.26, 0.82],
  63: [0.235, 0.82],
  64: [0.227, 0.8],
  65: [0.25, 0.8],
  66: [0.237, 0.78],
  67: [0.225, 0.84],
  68: [0.29, 0.76],
  69: [0.27, 0.8],
  70: [0.285, 0.8],
  77: [0.285, 0.77],
  78: [0.282, 0.61],
  79: [0.182, 0.76],
  80: [0.22, 0.72],
  81: [0.246, 0.8],
  82: [0.216, 0.68],
  83: [0.177, 0.585],
  84: [0.245, 0.83],
  85: [0.269, 0.71],
  86: [0.3, 0.59],
  87: [0.238, 0.75],
  88: [0.28, 0.76],
};
const dark = new Set([53, 54, 62, 63, 65, 66, 67, 70, 80, 81, 82, 87]);

export async function posterRenderer(id: number, slug: string, paper: Image) {
  const event = occasionDesign(id);
  const portrait = event ? paper : await loadImage(posterFile(id, slug));
  const venue = setting(id)?.venue;
  const scenery = venue
    ? await loadImage("public/films/" + venue + ".webp")
    : paper;
  return (d: Data) => {
    const pair = d.cat < 4;
    const [middle, span] = pair
      ? placement[id]
      : event
        ? [(1 + event.top - event.bottom) / 2, 0.76]
        : venue
          ? [0.32, 0.73]
          : [0.46, 0.76];
    const night = event
      ? event.id === 102
      : pair || !venue
        ? dark.has(id)
        : ["diwali", "mor", "silk"].includes(venue);
    const width = 480,
      height = Math.round((width * 16) / 9);
    const canvas = createCanvas(width, height);
    const c = canvas.getContext("2d");
    c.imageSmoothingQuality = "high";
    c.drawImage(pair ? portrait : scenery, 0, 0, width, height);
    const names = pair
      ? [d.groom, d.bride].filter(Boolean).join(" " + d.coverJoin + " ")
      : d.groom;
    const day = digits(
      d.when || dateText(d.date).replace("दिनांक ", ""),
      d.western,
    );
    const color = night ? "#ffdf94" : "#811c31";
    const ink = night ? "#fff6dd" : "#42232a";
    c.textAlign = "center";
    c.shadowColor = night ? "#240f1b" : "#fff4e5";
    c.shadowBlur = 6;
    function line(
      value: string,
      y: number,
      size: number,
      fill: string,
      weight: number,
    ) {
      c.font = weight + " " + size + "px SerifDev";
      const measured = c.measureText(value);
      const k = Math.min(1, (width * span) / Math.max(1, measured.width));
      c.save();
      c.translate(width / 2, height * y);
      c.scale(k, k);
      c.fillStyle = fill;
      c.lineWidth = weight === 700 ? 1.35 : 0.5;
      c.strokeStyle = fill;
      const baseline =
        (measured.actualBoundingBoxAscent - measured.actualBoundingBoxDescent) /
        2;
      c.strokeText(value, 0, baseline);
      c.fillText(value, 0, baseline);
      c.restore();
    }
    const space = pair && span < 0.7 ? 0.069 : 0.079;
    line(d.heading, middle - space, 34, color, 700);
    line(names, middle, 56, color, 700);
    line(day, middle + space, 25, ink, 500);
    return canvas;
  };
}
