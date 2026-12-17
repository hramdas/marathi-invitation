import { drawPaper, drawPortraits, portraitOrder } from "./portraits";
import { canvasTypeface } from "./typography";
import {
  Data,
  templates,
  digits,
  dateText,
  timeText,
  validMap,
  sizes,
} from "./data";
type Row = { text: string; size: number; kind: string; gap: number };
export function rows(d: Data, cover = false) {
  const list: Row[] = [];
  const put = (s: string, size = 32, kind = "body", gap = 0) => {
    if (s.trim()) list.push({ text: digits(s, d.western), size, kind, gap });
  };
  const show = (key: string) => !d.hide.includes(key);
  const pair = d.cat < 4;
  const portrait = templates[d.id].portrait;
  const hasPhotos = show("photos") && Object.keys(d.photos).length > 0;
  const photos = (position: "top" | "middle" | "below") => {
    if (!hasPhotos || (portrait?.position ?? "middle") !== position) return;
    art(
      "photos",
      portrait
        ? portrait.frame === "print"
          ? 565
          : 510
        : d.id === 11
          ? 320
          : 206,
    );
  };
  const art = (kind: string, size: number) =>
    list.push({ text: "", kind, size, gap: 5 });
  const rule = () => {
    if (d.decor) art("rule", cover ? 39 : portrait ? 28 : 20);
  };
  const date = dateText(d.date),
    time = timeText(d.time, d.period);
  photos("top");
  if (show("start")) {
    if (d.ganesh) art("ganesh", cover ? 122 : 103);
    put(d.open, cover ? 36 : 29);
    if (!cover) put(d.verse, 28);
    if (d.id === 7 || d.id === 8) rule();
    put(d.heading, portrait ? 62 : cover ? 86 : 67, "title", 14);
    if (!cover && ![2, 8, 11].includes(d.id)) put(d.intro, 36, "bold");
  }
  photos("middle");
  if (!portrait && d.id !== 8 && d.id !== 7) rule();
  const parents = (
    m: string,
    f: string,
    s: string,
    v: string,
    other: string,
  ) => {
    put([[m, f].filter(Boolean).join(" व "), s].filter(Boolean).join(" "));
    put(v);
    put(other, 30);
  };
  const namesize = portrait
    ? 80
    : cover
      ? 111
      : [67, 68, 78, 71, 64, 62, 67, 64, 78, 73, 65, 68][d.id];
  const inline =
    portrait &&
    pair &&
    show("groom") &&
    show("bride") &&
    (cover ||
      ![d.gm, d.gf, d.gs, d.gv, d.gmore, d.bm, d.bf, d.bs, d.bv, d.bmore].some(
        Boolean,
      )) &&
    d.groom.trim() &&
    d.bride.trim();
  if (inline) {
    put(
      [
        !cover && d.gprefix,
        d.groom,
        cover ? d.coverJoin : d.join,
        !cover && d.bprefix,
        d.bride,
      ]
        .filter(Boolean)
        .join(" "),
      84,
      "name",
      25,
    );
  }
  if (!inline && show("groom")) {
    put(
      [!cover && d.gprefix, d.groom].filter(Boolean).join(" "),
      namesize,
      "name",
      6,
    );
    if (!pair) put(d.detail, 35);
    if (!cover && pair) parents(d.gm, d.gf, d.gs, d.gv, d.gmore);
  }
  if (!inline && pair && show("bride")) {
    if (show("groom"))
      put(cover ? d.coverJoin : d.join, cover ? 46 : 34, "join", 3);
    put(
      [!cover && d.bprefix, d.bride].filter(Boolean).join(" "),
      namesize,
      "name",
      6,
    );
    if (!cover) parents(d.bm, d.bf, d.bs, d.bv, d.bmore);
  }
  photos("below");
  rule();
  if (!cover && [2, 8, 11].includes(d.id) && show("start"))
    put(d.intro, 39, "accent", 6);
  if (show("date")) {
    if (cover) {
      put(date.replace("दिनांक ", ""), 44, "bold", 8);
      put([d.place, d.address].filter(Boolean).join(", "), 39, "body", 8);
    } else {
      put(d.together, 35, "bold", 5);
      if (d.when) put(d.when, 35, "bold");
      else {
        put(date, portrait ? 44 : 38, "bold", portrait ? 24 : 5);
        put(time && (date && d.ending ? "रोजी " : "") + time, 35);
      }
      put(d.ending);
    }
  }
  if (!cover) {
    if (!portrait && show("host") && ![1, 3, 5, 6, 7].includes(d.id))
      put(d.message, 32, "body", 16);
    if (show("date")) {
      if ([1, 6, 7].includes(d.id)) rule();
      put(d.placeTitle, 42, "accent", 17);
      put(d.place, portrait ? 43 : 37, "bold", portrait ? 28 : 0);
      put(d.address);
      if (d.qr && validMap(d.map)) art("qr", 210);
    }
    if (show("host") && (portrait || [1, 3, 5, 6, 7].includes(d.id)))
      put(d.message, 32, "body", portrait ? 28 : 16);
    if (show("events"))
      for (const e of d.events) {
        put(e.name, 40, "accent", 18);
        put([dateText(e.date), timeText(e.time)].filter(Boolean).join(" · "));
        put(e.place);
      }
    if (show("host")) {
      if (
        !portrait ||
        [d.from, d.family, d.host, d.phone, d.request, d.closing].some(Boolean)
      )
        rule();
      put(d.from, 35, "accent", 8);
      put(d.host, 35, "bold");
      put(d.family, 36, "bold", portrait ? 14 : 0);
      put(d.phone);
      put(d.request, 31, "body", 10);
      put(d.closing);
    }
  }
  return list;
}
export const textOf = (d: Data) =>
  [
    ...rows(d, d.cover).map((r) => r.text),
    !d.cover && !d.hide.includes("date") && validMap(d.map) && d.map,
  ]
    .filter(Boolean)
    .join("\n");
type C = CanvasRenderingContext2D;
type Item = Row & { height: number; font: string };
export type Assets = {
  paper?: CanvasImageSource;
  ganesh?: CanvasImageSource;
  photos?: Record<string, CanvasImageSource>;
  qr?: CanvasImageSource;
};
const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("mr", { granularity: "grapheme" })
    : null;
function wrap(ctx: C, str: string, max: number) {
  const out: string[] = [];
  for (const p of str.split("\n")) {
    let line = "";
    for (const word of p.trim().split(/\s+/)) {
      const next = line ? line + " " + word : word;
      if (ctx.measureText(next).width <= max) {
        line = next;
        continue;
      }
      if (line) out.push(line);
      line = word;
      if (ctx.measureText(word).width > max) {
        line = "";
        const parts = segmenter
          ? Array.from(segmenter.segment(word), (v) => v.segment)
          : Array.from(word);
        for (const ch of parts) {
          if (line && ctx.measureText(line + ch).width > max) {
            out.push(line);
            line = "";
          }
          line += ch;
        }
      }
    }
    out.push(line);
  }
  return out;
}
export function layout(ctx: C, d: Data, cover = false) {
  const t = templates[d.id],
    height = (sizes[d.size][3] * 1080) / sizes[d.size][2];
  const ratio = cover || t.portrait ? 1 : Math.min(0.8, 1200 / height);
  const top = d.decor ? height * t.top * ratio : height * 0.055;
  const maxH =
    height - top - (d.decor ? height * t.bottom * ratio : height * 0.055);
  const maxW = d.decor ? 1080 * t.width : 940;
  const content = rows(d, cover);
  function fit(scale: number) {
    const lines: Item[] = [];
    for (const row of content) {
      const special = !row.text,
        display = ["title", "name", "join"].includes(row.kind);
      const size =
        row.size * (row.kind === "qr" ? Math.max(0.86, scale) : scale);
      const family =
        d.font ||
        (display
          ? t.font
          : t.group === 4 || t.portrait?.frame === "square"
            ? "SansDev"
            : t.id === 7
              ? "Tiro"
              : "SerifDev");
      const weight =
        family !== "Tiro" && (display || ["accent", "bold"].includes(row.kind))
          ? "700"
          : "400";
      const font =
        weight +
        " " +
        size +
        "px " +
        canvasTypeface(family) +
        ", SansDev, sans-serif";
      ctx.font = font;
      const gap = row.gap * scale;
      const texts = special ? [""] : wrap(ctx, row.text, maxW);
      texts.forEach((text, i) => {
        const lh = special
          ? 1
          : Math.max(1.28, (display ? 1.34 : 1.48) * d.leading);
        lines.push({
          ...row,
          text,
          size,
          font,
          gap: i === 0 ? gap : 0,
          height: size * lh + (i === 0 ? gap : 0),
        });
      });
    }
    return lines;
  }
  const sum = (lines: Item[]) => lines.reduce((s, r) => s + r.height, 0);
  let scale = (cover ? 1.25 : 1.1) * d.scale;
  let lines = fit(scale);
  const floor = cover ? 0.4 : (d.size === 1 ? 0.48 : 0.57) * d.scale;
  for (let i = 0; i < 9 && sum(lines) > maxH && scale > floor; i++) {
    scale = Math.max(
      floor,
      scale * Math.min(0.98, (maxH / sum(lines)) * 1.035),
    );
    lines = fit(scale);
  }
  const pages: Item[][] = [[]];
  let used = 0;
  for (const l of lines) {
    if (used + l.height > maxH && used > 0) {
      pages.push([]);
      used = 0;
    }
    pages[pages.length - 1].push(l);
    used += l.height;
  }
  // Keep the closing lines together instead of leaving an almost empty last page.
  if (pages.length > 1) {
    const last = pages[pages.length - 1],
      prev = pages[pages.length - 2];
    while (
      prev.length > 1 &&
      sum(last) < maxH * 0.32 &&
      sum(last) + prev[prev.length - 1].height <= maxH
    ) {
      last.unshift(prev.pop()!);
    }
  }
  return { pages, top, maxH, maxW, height, ratio, scale };
}
function ornament(ctx: C, w: number, y: number, color: string) {
  ctx.save();
  ctx.translate(540, y);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  for (const dir of [1, -1]) {
    ctx.save();
    ctx.scale(dir, 1);
    ctx.beginPath();
    ctx.moveTo(32, 0);
    ctx.lineTo(w, 0);
    ctx.stroke();
    for (const x of [0, 21, w + 7]) {
      const s = x ? 5 : 10;
      ctx.beginPath();
      ctx.moveTo(x - s, 0);
      ctx.lineTo(x, -s);
      ctx.lineTo(x + s, 0);
      ctx.lineTo(x, s);
      ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}
export function paint(
  ctx: C,
  d: Data,
  a: Assets,
  plan: ReturnType<typeof layout>,
  index = 0,
  _cover = false,
) {
  const t = templates[d.id],
    { height, ratio, pages, maxH, top, maxW } = plan;
  const ink = d.color || t.ink,
    rich = d.color || t.accent,
    gold =
      t.portrait?.line ?? ([1, 3, 6, 7].includes(t.id) ? "#ffda85" : "#b87c27");
  ctx.save();
  ctx.scale(ctx.canvas.width / 1080, ctx.canvas.height / height);
  ctx.fillStyle = d.bg || t.bg;
  ctx.fillRect(0, 0, 1080, height);
  if (d.decor && t.portrait) drawPaper(ctx, t.portrait, height);
  if (d.decor && a.paper) {
    const p = a.paper as HTMLImageElement,
      w = p.width,
      h = p.height;
    // Stretch the unillustrated middle, reserving space for the borders.
    const band = height * 0.4 * ratio;
    ctx.drawImage(p, 0, 0, w, 0.4 * h, 0, 0, 1080, band + 0.4);
    ctx.drawImage(
      p,
      0,
      0.4 * h,
      w,
      0.2 * h,
      0,
      band,
      1080,
      height - 2 * band + 0.4,
    );
    ctx.drawImage(p, 0, 0.6 * h, w, 0.4 * h, 0, height - band, 1080, band);
    if (d.bg) {
      ctx.fillStyle = d.bg;
      ctx.globalAlpha = 0.77;
      ctx.fillRect(0, 0, 1080, height);
      ctx.globalAlpha = 1;
    }
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const page = pages[index];
  let y = top + (maxH - page.reduce((s, r) => s + r.height, 0)) / 2;
  for (const row of page) {
    const { size, kind, text, font } = row,
      cy = y + (row.height + row.gap) / 2;
    if (kind === "rule") ornament(ctx, size * 4.7, cy, gold);
    else if (kind === "ganesh" && a.ganesh)
      ctx.drawImage(a.ganesh, 540 - size / 2, cy - size / 2, size, size);
    else if (kind === "qr" && a.qr) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(a.qr, 540 - size / 2, cy - size / 2, size, size);
      ctx.imageSmoothingEnabled = true;
    } else if (kind === "photos" && t.portrait) {
      drawPortraits(ctx, t.portrait, d, a.photos ?? {}, cy, size, maxW);
    } else if (kind === "photos") {
      const ids = portraitOrder(d.photos),
        s = Math.min(size * 0.94, maxW / ids.length - 12);
      ids.forEach((id, i) => {
        const p = d.photos[id],
          img = a.photos?.[id] as HTMLImageElement;
        if (!img) return;
        const x = 540 + (i - (ids.length - 1) / 2) * (s + 12),
          side = Math.min(img.width, img.height) / p.zoom;
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, cy, s / 2, 0, 2 * Math.PI);
        ctx.clip();
        ctx.drawImage(
          img,
          (img.width - side) * p.x,
          (img.height - side) * p.y,
          side,
          side,
          x - s / 2,
          cy - s / 2,
          s,
          s,
        );
        ctx.strokeStyle = gold;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.restore();
      });
    } else if (text) {
      ctx.font = font;
      ctx.fillStyle = ["name", "title", "accent", "join"].includes(kind)
        ? rich
        : ink;
      const m = ctx.measureText(text);
      const baseline =
        cy + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      ctx.fillText(text, 540, baseline, maxW);
    }
    y += row.height;
  }
  ctx.restore();
}
