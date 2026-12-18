import { occasionDesign } from "./occasions";
import { papers } from "./stories";
import { setIds } from "./sets";
import { animatedIds } from "./animated";
import { maharashtraIds } from "./maharashtra";
import { remaining } from "./helpers";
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
  const hasPhotos =
    !(d.id === 38 && d.photos.couple) &&
    show("photos") &&
    Object.keys(d.photos).length > 0;
  const photos = (position: "top" | "middle" | "below") => {
    if (!hasPhotos || (portrait?.position ?? "middle") !== position) return;
    art(
      "photos",
      portrait
        ? portrait.frame === "print"
          ? 565
          : 510
        : d.id === 37
          ? 420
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
  if (d.guest) put(d.guest, 39, "accent", 10);
  if (d.product && !cover) {
    const names = [
      show("groom") && d.groom,
      pair && show("bride") && d.bride,
    ].filter(Boolean) as string[];
    const mono = d.product === "monogram",
      banner = d.product === "banner",
      thanks = d.product === "thanks";
    if (show("start"))
      put(d.heading, mono ? 48 : banner ? 52 : 64, "title", 14);
    if (!mono && !banner && hasPhotos) art("photos", 250);
    rule();
    const initial = (name: string) =>
      Array.from(
        new Intl.Segmenter("mr", { granularity: "grapheme" }).segment(
          name.trim(),
        ),
      )[0]?.segment || "";
    put(
      mono ? names.map(initial).join(" · ") : names.join(" व "),
      mono ? 194 : banner ? 89 : 76,
      "name",
      22,
    );
    if (d.product === "countdown") {
      const n = remaining(d.date);
      put(
        !Number.isFinite(n)
          ? ""
          : n === 0
            ? "आज आपला खास दिवस!"
            : n > 0
              ? "आणखी " + n + " दिवस"
              : Math.abs(n) + " दिवस झाले",
        80,
        "accent",
        32,
      );
    }
    rule();
    if (!thanks && show("date")) {
      put(date, mono ? 30 : 42, "bold", 12);
      if (!mono)
        put([d.place, d.address].filter(Boolean).join(", "), 32, "body", 8);
    }
    if (!mono && show("host")) put(d.message, 32, "body", 16);
    return list;
  }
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
      : ([67, 68, 78, 71, 64, 62, 67, 64, 78, 73, 65, 68][d.id] ?? 74);
  const inline =
    (portrait || occasionDesign(d.id)) &&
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
    if (d.cat === 7) put(d.detail, 46, "accent", 4);
    else if (!pair) put(d.detail, 35);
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
        const prefix =
          d.cat === 5
            ? "पूजा · "
            : d.cat === 8
              ? "मुहूर्त · "
              : date && d.ending
                ? "रोजी "
                : "";
        put(time && prefix + time, 35);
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
  scene?: CanvasImageSource;
  custom?: HTMLImageElement;
  paper?: CanvasImageSource;
  ganesh?: CanvasImageSource;
  photos?: Record<string, CanvasImageSource>;
  qr?: CanvasImageSource;
};
const segmenter =
  typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter("mr", { granularity: "grapheme" })
    : null;
export function wrap(ctx: C, str: string, max: number) {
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
export function dimensions(d: Data) {
  if (d.product === "banner" && !d.cover) return [1920, 1080];
  return [sizes[d.size][2], sizes[d.size][3]];
}
export function sampleDimensions(d: Data, cover = false) {
  const width = cover ? 648 : 480;
  const [w, h] = dimensions(d);
  return [width, Math.round((width * h) / w)] as const;
}
export function layout(ctx: C, d: Data, cover = false) {
  const t = templates[d.id],
    height = (dimensions(d)[1] * 1080) / dimensions(d)[0];
  // Preserve the proportions of the illustrated header and foot on tall paper.
  const regional =
    !!occasionDesign(t.id) ||
    !!papers[t.id] ||
    maharashtraIds.includes(t.id) ||
    animatedIds.includes(t.id) ||
    setIds.includes(t.id);
  const ratio = regional
    ? Math.min(1, 1620 / height)
    : cover || t.portrait
      ? 1
      : Math.min(0.8, 1200 / height);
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
        !["Tiro", "Kalam", "Rozha", "YatraOne"].includes(family) &&
        (display || ["accent", "bold"].includes(row.kind))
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
      const gap = row.gap * scale * (d.compact ? 0.32 : 1);
      const texts = special ? [""] : wrap(ctx, row.text, maxW);
      texts.forEach((text, i) => {
        const lh = special
          ? 1
          : d.compact
            ? 1.26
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
  let scale = d.compact ? 1.1 : (cover ? 1.25 : 1.1) * d.scale;
  let lines = fit(scale);
  // Allow a full invitation to fit between the illustrations on a square card.
  const floor =
    d.size === 3 && regional
      ? 0.43 * (d.compact ? 1 : d.scale)
      : d.compact
        ? 0.48
        : cover
          ? 0.4
          : (d.size === 1 ? 0.48 : 0.57) * d.scale;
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
    rich = d.accent || d.color || t.accent,
    gold =
      d.accent ||
      t.portrait?.line ||
      ([1, 3, 6, 7].includes(t.id) ? "#ffda85" : "#b87c27");
  ctx.save();
  ctx.scale(ctx.canvas.width / 1080, ctx.canvas.height / height);
  ctx.fillStyle = d.bg || t.bg;
  ctx.fillRect(0, 0, 1080, height);
  if (d.product === "banner" && !_cover && d.decor) {
    ctx.strokeStyle = rich;
    ctx.lineWidth = 2;
    ctx.strokeRect(25, 25, 1030, height - 50);
    ctx.strokeRect(35, 35, 1010, height - 70);
  } else if (d.decor && t.portrait && !a.paper)
    drawPaper(ctx, t.portrait, height);
  if (d.decor && a.paper && (d.product !== "banner" || _cover)) {
    if (a.scene) {
      ctx.drawImage(a.scene, 0, 0, 1080, height);
      if ([74, 75, 76].includes(d.id)) {
        // Reserve a full-width vignette for the ceremony below the wording.
        const h = height * ratio * 0.36;
        ctx.fillStyle = t.bg;
        ctx.fillRect(0, height - h * 1.4, 1080, h * 1.4);
        const v = h / 0.95;
        ctx.drawImage(
          a.scene,
          0,
          340,
          536,
          614,
          540 - v / 2,
          height - (v * 614) / 536,
          v,
          (v * 614) / 536,
        );
        const sides = ctx.createLinearGradient(540 - v / 2, 0, 540 + v / 2, 0);
        for (const [n, col] of [
          [0, t.bg],
          [0.15, t.bg + "00"],
          [0.85, t.bg + "00"],
          [1, t.bg],
        ] as const)
          sides.addColorStop(n, col);
        ctx.fillStyle = sides;
        ctx.fillRect(0, height - h * 1.4, 1080, h * 1.4);
      }
    }
    const p = a.paper as HTMLImageElement,
      w = p.width,
      h = p.height;
    // Stretch the unillustrated middle, reserving space for the borders.
    const band = height * 0.4 * ratio;
    if (occasionDesign(d.id)) {
      // Stretch only an empty strip of paper, never faces or the artwork at the foot.
      const end = height * 0.65 * ratio;
      ctx.drawImage(
        p,
        0,
        0,
        w,
        h * 0.25,
        0,
        0,
        1080,
        height * 0.25 * ratio + 0.5,
      );
      ctx.drawImage(
        p,
        0,
        h * 0.25,
        w,
        h * 0.1,
        0,
        height * 0.25 * ratio,
        1080,
        height - height * 0.9 * ratio + 0.5,
      );
      ctx.drawImage(p, 0, h * 0.35, w, h * 0.65, 0, height - end, 1080, end);
    } else {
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
    }
    if (d.bg) {
      ctx.fillStyle = d.bg;
      ctx.globalAlpha = 0.77;
      ctx.fillRect(0, 0, 1080, height);
      ctx.globalAlpha = 1;
    }
  }
  const full = d.id === 38 && !d.hide.includes("photos") && d.photos.couple;
  const photo = full ? (a.photos?.couple as HTMLImageElement) : a.custom;
  if (photo) {
    const z =
      Math.max(1080 / photo.width, height / photo.height) *
      (full ? full.zoom : 1);
    ctx.drawImage(
      photo,
      (1080 - photo.width * z) * (full ? full.x : 0.5),
      (height - photo.height * z) * (full ? full.y : 0.5),
      photo.width * z,
      photo.height * z,
    );
    ctx.fillStyle = d.bg || t.bg;
    ctx.globalAlpha = d.wash ?? 0.7;
    ctx.fillRect(0, 0, 1080, height);
    ctx.globalAlpha = 1;
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  const page = pages[index];
  let y = top + (maxH - page.reduce((s, r) => s + r.height, 0)) / 2;
  for (const [i, row] of page.entries()) {
    ctx.save();
    const [dx, dy] = d.shifts?.[index + "-" + i] ?? [0, 0];
    ctx.translate(dx, dy);
    const { size, kind, text, font } = row,
      cy = y + (row.height + row.gap) / 2;
    if (kind === "rule") ornament(ctx, size * 4.7, cy, gold);
    else if (kind === "ganesh" && a.ganesh)
      ctx.drawImage(a.ganesh, 540 - size / 2, cy - size / 2, size, size);
    else if (kind === "qr" && a.qr) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(a.qr, 540 - size / 2, cy - size / 2, size, size);
      ctx.imageSmoothingEnabled = true;
    } else if (kind === "photos" && d.id === 37 && a.photos?.couple) {
      const img = a.photos.couple as HTMLImageElement,
        p = d.photos.couple;
      const w = Math.min(maxW, size * 1.5),
        h = w / 1.5,
        z = Math.max(w / img.width, h / img.height) * p.zoom;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(540 - w / 2, cy - h / 2, w, h, Math.min(40, h / 5));
      ctx.clip();
      ctx.drawImage(
        img,
        540 - w / 2 + (w - img.width * z) * p.x,
        cy - h / 2 + (h - img.height * z) * p.y,
        img.width * z,
        img.height * z,
      );
      ctx.restore();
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
    ctx.restore();
    y += row.height;
  }
  ctx.restore();
}
