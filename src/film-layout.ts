import { type Data, type Photo, dateText, digits } from "./data";
import type { Assets } from "./draw";
import { canvasTypeface } from "./typography";
import { portraitOrder } from "./portraits";

type C = CanvasRenderingContext2D;
type Picture = { image: CanvasImageSource; photo: Photo };
export const smooth = (n: number) => {
  const x = Math.max(0, Math.min(n, 1));
  return x * x * (3 - 2 * x);
};
const tau = Math.PI * 2;
export function portraits(d: Data, a: Assets): Picture[] {
  if (d.hide.includes("photos")) return [];
  return portraitOrder(d.photos).map((key) => ({
    image: a.photos![key],
    photo: d.photos[key],
  }));
}
function shape(c: C, x: number, y: number, w: number, h: number, r: number) {
  c.beginPath();
  c.roundRect(x - w / 2, y - h / 2, w, h, r);
}
export function framed(
  c: C,
  pic: Picture,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  border: string,
) {
  const { image, photo } = pic,
    im = image as HTMLImageElement;
  const z = Math.max(w / im.width, h / im.height) * photo.zoom;
  const sw = w / z,
    sh = h / z;
  c.save();
  shape(c, x, y, w, h, r);
  c.strokeStyle = border;
  c.lineWidth = 11;
  c.stroke();
  c.clip();
  c.drawImage(
    image,
    (im.width - sw) * photo.x,
    (im.height - sh) * photo.y,
    sw,
    sh,
    x - w / 2,
    y - h / 2,
    w,
    h,
  );
  c.restore();
}
const dark = [80, 81, 82, 87];
const hues = [
  "#7f2b1a",
  "#802000",
  "#123f35",
  "#ffdf9f",
  "#fff0bb",
  "#fff2bd",
  "#201a16",
  "#103c55",
  "#642d2b",
  "#99223d",
  "#ffdca5",
  "#831e45",
];
export function coverArt(
  c: C,
  d: Data,
  bg: CanvasImageSource,
  pics: Picture[],
  t: number,
) {
  const id = d.id,
    main = hues[id - 77],
    gold = "#edbf69",
    ivory = "#fff6df";
  const names = [
    d.hide.includes("groom") ? "" : d.groom,
    d.cat < 4 && !d.hide.includes("bride") ? d.bride : "",
  ]
    .filter(Boolean)
    .join(" " + (d.cover ? d.coverJoin : d.join) + " ");
  const title = d.hide.includes("start") ? "" : d.heading;
  const day = d.hide.includes("date") ? "" : d.date;
  const date = digits(
    !d.hide.includes("date") && d.when
      ? d.when
      : dateText(day).replace("दिनांक ", ""),
    d.western,
  );
  const p = smooth(t / 1.1),
    q = smooth((t - 0.45) / 1.15),
    rise = 1 - smooth((t - 0.7) / 0.9);
  const ink = dark.includes(id) ? ivory : "#31182a";
  const image = pics.length
    ? pics
    : [{ image: bg, photo: { x: 0.5, y: 1, zoom: 1, url: "" } }];
  const text = (
    s: string,
    y: number,
    size: number,
    color = main,
    x = 360,
    w = 560,
    weight = 700,
  ) => {
    c.font = weight + " " + size + "px " + canvasTypeface(d.font || "SerifDev");
    c.fillStyle = color;
    c.textAlign = "center";
    c.textBaseline = "alphabetic";
    const m = c.measureText(s);
    c.fillText(
      s,
      x,
      y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2,
      w,
    );
  };
  const rect = (
    x: number,
    y: number,
    w: number,
    h: number,
    color: string,
    r = 0,
  ) => {
    shape(c, x, y, w, h, r);
    c.fillStyle = color;
    c.fill();
  };
  const line = (y: number, w: number, color = main) =>
    rect(360, y, w, 3, color);
  const circle = (
    x: number,
    y: number,
    r: number,
    color: string,
    b = 3,
    part = 1,
  ) => {
    c.beginPath();
    c.arc(x, y, r, 0, tau * part);
    c.strokeStyle = color;
    c.lineWidth = b;
    c.stroke();
  };
  const group = (
    y: number,
    w: number,
    h: number,
    r: number,
    border: string,
    split = false,
  ) => {
    const a = image.length > 1 ? image.slice(0, 2) : image;
    const gap = 18,
      W = (w - gap * (a.length - 1)) / a.length;
    a.forEach((pic, i) => {
      const x = 360 + (i - (a.length - 1) / 2) * (W + gap);
      c.save();
      c.translate(x + (split ? (1 - q) * (i ? 390 : -390) : 0), y);
      if (split) c.rotate((i ? 1 : -1) * 0.08);
      framed(c, pic, 0, 0, W, h, r, border);
      c.restore();
    });
  };
  c.save();
  c.drawImage(bg, 0, 0, 720, 1280);
  if (id === 77) {
    // Airmail card slides into view, followed by a round postal cancellation.
    c.translate(-800 * (1 - p), 0);
    c.translate(360, 480);
    c.rotate(-0.064);
    c.translate(-360, -480);
    rect(360, 458, 587, 619, "#fff3d9", 9);
    for (let k = 0; k < 19; k++)
      rect(96 + k * 29, 163, 20, 10, k % 2 ? "#9f2f30" : "#2d5671");
    text(title, 231, 43);
    group(428, 474, 262, 6, "#cda570");
    text(names, 635, 59);
    text(date, 710, 29, ink);
    c.translate(579, 523);
    c.rotate(-0.33);
    c.scale(q, q);
    circle(0, 0, 76, "#b33026", 6);
    circle(0, 0, 65, "#b33026", 2);
    if (day)
      text(
        digits(day.split("-").reverse().join("."), d.western),
        0,
        22,
        "#a02525",
        0,
        119,
      );
  } else if (id === 78) {
    text(title, 247, 57, main, 360, 390);
    group(465, 463, 286, 116, gold, true);
    text(names, 679 + rise * 64, 58, main, 360, 505);
    text(date, 747 + rise * 64, 30, ink, 360, 495);
    for (const side of [1, -1]) {
      c.save();
      c.translate(360 + side * 181, -32);
      c.rotate(0.085 * Math.sin(3 * t + side));
      rect(0, 104, 4, 206, gold);
      rect(0, 205, 37, 43, "#bc6319", 18);
      rect(0, 225, 54, 10, gold, 5);
      c.restore();
    }
  } else if (id === 79) {
    for (let i = 0; i < 88; i++) {
      c.fillStyle = "#edffff70";
      const y = (i * 311 + t * 700) % 1310;
      c.fillRect((i * 217 - y * 0.16 + 720) % 720, y, 1.6, 27);
    }
    c.save();
    c.beginPath();
    c.arc(360, 318, 320 * p, 0, tau);
    c.clip();
    group(318, 478, 336, 150, "#ecffec");
    c.restore();
    rect(360, 650 + rise * 97, 627, 283, "#f3fbe9e6", 30);
    text(title, 565 + rise * 97, 40);
    text(names, 654 + rise * 97, 63);
    text(date, 747 + rise * 97, 34);
  } else if (id === 80) {
    text(title, 187, 49);
    c.save();
    c.translate(360, 468);
    c.rotate(t * 0.13);
    c.scale(0.1 + 0.9 * p, 0.1 + 0.9 * p);
    for (let j = 0; j < 20; j++) {
      c.rotate(tau / 20);
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(-56, 198, 0, 247);
      c.quadraticCurveTo(56, 198, 0, 0);
      c.fillStyle = "#176257";
      c.fill();
      c.strokeStyle = gold;
      c.lineWidth = 3;
      c.stroke();
    }
    c.restore();
    c.save();
    c.translate(360, 468);
    c.scale(q, q);
    c.translate(-360, -468);
    group(
      468,
      image.length > 1 ? 446 : 332,
      image.length > 1 ? 220 : 332,
      175,
      gold,
    );
    c.restore();
    text(names, 751, 56, main, 360, 442);
    text(date, 826, 30, main, 360, 389);
  } else if (id === 81) {
    text(title, 241, 43);
    text(names, 344, 66);
    c.save();
    c.translate(0, (1 - p) * 683);
    group(612, 476, 356, 165, gold);
    c.restore();
    for (let j = 0; j < 14; j++) {
      const x = 360 + 269 * Math.cos((j * tau) / 14 + t * 0.15),
        y = 609 + 224 * Math.sin((j * tau) / 14 + t * 0.15);
      const r = 6 + Math.sin(t * 3 + j) * 4;
      rect(x, y, r, 2 * r, "#fff2ac", 3);
      rect(x, y, 2 * r, r, "#fff2ac", 3);
    }
    text(date, 868, 32);
  } else if (id === 82) {
    const h = 788 * p;
    c.save();
    shape(c, 360, 579, 578, h, 10);
    c.clip();
    rect(360, 579, 578, 804, ivory);
    text(title, 305, 46, "#9a2132");
    group(546, 459, 318, 105, "#c5893f");
    text(names, 791, 59, "#830e27", 360, 508);
    text(date, 891, 30, "#69312b");
    c.restore();
    for (const y of [579 - h / 2, 579 + h / 2]) {
      rect(360, y, 654, 33, "#b36b1b", 15);
      rect(360, y - 6, 650, 7, "#ffdc88", 3);
      for (const x of [39, 681]) rect(x, y, 30, 51, gold, 15);
    }
  } else if (id === 83) {
    rect(360, 640, 720, 1280, "#5b392f99");
    c.translate(360, 640);
    c.scale(0.24 + 0.76 * p, 0.24 + 0.76 * p);
    c.rotate((1 - p) * -1.9);
    c.translate(-360, -640);
    rect(360, 640, 648, 1128, "#f6edd9", 4);
    line(113, 570);
    text("लग्नवार्ता", 201, 102);
    line(287, 570);
    text(date, 330, 28);
    line(369, 570);
    text(names, 448, 66, "#8b2027");
    group(724, 548, 395, 1, main);
    text(title, 1007, 62);
    line(1074, 555);
    for (let k = 0; k < 4; k++)
      for (let j = 0; j < 3; j++)
        rect(169 + j * 192, 1100 + k * 16, 168 - k * 8, 5, "#8a7864");
  } else if (id === 84) {
    c.translate(0, (1 - p) * -980);
    rect(360, 614, 620, 977, "#fff9ed", 38);
    rect(360, 216, 620, 190, main, 32);
    text(title, 212, 60, ivory);
    group(518, 502, 304, 18, "#387788");
    text(names, 756, 57);
    c.setLineDash([11, 12]);
    c.beginPath();
    c.moveTo(62, 844);
    c.lineTo(656, 844);
    c.lineWidth = 3;
    c.strokeStyle = main;
    c.stroke();
    c.setLineDash([]);
    text(date, 910, 31);
    if (!d.hide.includes("date")) text(d.place, 999, 38, main, 360, 495);
    c.translate(106 + q * 488, 844 - Math.sin(q * Math.PI) * 46);
    c.fillStyle = "#bd4835";
    c.beginPath();
    c.moveTo(-40, -6);
    c.lineTo(42, 0);
    c.lineTo(-40, 9);
    c.lineTo(-21, 0);
    c.fill();
    c.rotate(-0.26);
    rect(0, 0, 12, 67, "#bd4835");
  } else if (id === 85) {
    rect(360, 640, 720, 1280, "#f4d9b5c7");
    for (let n = 0; n < 19; n++) rect(17, 61 + n * 64, 58, 13, "#754631", 6);
    text(title, 177, 56);
    const single = image.length === 1;
    for (let i = 0; i < Math.min(2, image.length); i++) {
      c.save();
      c.translate(
        single ? 360 : i ? 478 : 252,
        (single ? 594 : i ? 747 : 434) - (1 - (i ? q : p)) * 984,
      );
      c.rotate(i ? 0.154 : -0.159);
      const scale = single ? 1.35 : 0.91;
      c.scale(scale, scale);
      rect(0, 0, 392, 431, "#6c3a2840");
      rect(0, -8, 384, 425, "#fffdf1");
      framed(c, image[i], 0, -27, 342, 334, 1, "#fffdf1");
      rect(0, -215, 138, 47, "#e3b272c7");
      c.restore();
    }
    text(names, 1052, 62);
    text(date, 1158, 32);
  } else if (id === 86) {
    rect(360, 655, 606, 995, "#fffaf1", 32);
    rect(360, 259, 604, 205, "#a62840", 31);
    for (let i = 0; i < 6; i++) rect(145 + 86 * i, 157, 19, 76, "#dcaf6a", 10);
    text(title, 271, 55, "#fff9ed");
    group(565, 510, 327, 33, "#ffdcbb");
    text(names, 804, 60);
    if (day && !d.when) {
      const number = digits(String(Number(day.slice(-2))), d.western);
      text(number, 968 - 60 * (1 - p), 121);
      c.save();
      c.translate(360, 968);
      c.scale(1.22, 1);
      circle(0, 0, 94, "#d6333e", 8, smooth((t - 0.9) / 1.3));
      c.restore();
    }
    text(date, 1106, 32, ink);
  } else if (id === 87) {
    rect(360, 640, 720, 1280, "#100f1bd6");
    for (let k = 0; k < 22; k++)
      for (const x of [26, 694])
        rect(x, ((k * 66 + t * 62) % 1376) - 32, 30, 41, "#fff2cf", 6);
    if (t < 1.5) {
      for (const r of [193, 212]) circle(360, 640, r, ivory);
      circle(360, 640, 231, gold, 12, (t * 2) % 1);
      line(640, 620);
      rect(360, 640, 2, 704, ivory);
      text(digits(String(3 - Math.floor(t * 2)), d.western), 640, 213, ivory);
    } else {
      text(title, 218, 51);
      group(595, 552, 530, 5, "#fff9dc");
      text(names, 990, 62);
      line(1064, 396);
      text(date, 1135, 32);
    }
  } else if (id === 88) {
    rect(360, 755, 644, 625, "#993456", 18);
    c.fillStyle = "#892a46";
    c.beginPath();
    c.moveTo(39, 448);
    c.lineTo(360, 443 - 295 * p);
    c.lineTo(681, 448);
    c.fill();
    c.translate(0, 369 * (1 - q));
    rect(360, 584, 555, 884, "#fff9e9", 12);
    text(title, 233, 43);
    group(472, 467, 326, 52, "#cb8871");
    text(names, 729, 56, main, 360, 502);
    text(date, 816, 31);
    c.translate(0, -369 * (1 - q));
    c.fillStyle = "#d66b80";
    c.beginPath();
    c.moveTo(38, 697);
    c.lineTo(360, 986);
    c.lineTo(682, 697);
    c.lineTo(682, 1128);
    c.lineTo(38, 1128);
    c.fill();
    c.fillStyle = "#ed94a4";
    c.beginPath();
    c.moveTo(38, 1128);
    c.lineTo(360, 898);
    c.lineTo(682, 1128);
    c.fill();
    rect(360, 988, 120, 120, "#9d203a", 60);
    circle(360, 988, 52, gold);
    c.fillStyle = gold;
    c.beginPath();
    c.moveTo(360, 1016);
    c.bezierCurveTo(296, 976, 350, 948, 360, 978);
    c.bezierCurveTo(370, 948, 424, 976, 360, 1016);
    c.fill();
  }
  c.restore();
}

// Frame the changing ceremony art inside the same physical stationery as the cover.
export function chapter(
  c: C,
  id: number,
  bg: CanvasImageSource,
  art: CanvasImageSource,
  pic: Picture | undefined,
  t: number,
) {
  const news = id === 83,
    ticket = id === 84,
    album = id === 85,
    calendar = id === 86,
    cinema = id === 87;
  const paper = news
    ? "#fbf0da"
    : ticket
      ? "#f6fcff"
      : album
        ? "#ffecd1"
        : cinema
          ? "#201c28"
          : calendar
            ? "#fff7ee"
            : "#fff0f0";
  const ink = news
    ? "#2d201e"
    : ticket
      ? "#153a54"
      : cinema
        ? "#efc587"
        : "#ad354c";
  const r = news || cinema ? 0 : 24;
  const enter = 1 - smooth(t / 0.88);
  c.save();
  c.drawImage(bg, 0, 0, 720, 1280);
  if (album || cinema) {
    c.fillStyle = cinema ? "#100c19df" : "#ffedc6aa";
    c.fillRect(0, 0, 720, 1280);
  }
  c.translate(0, enter * 120);
  shape(c, 360, 614, 630, 1130, r);
  c.fillStyle = paper;
  c.fill();
  c.strokeStyle = ink;
  c.lineWidth = 4;
  c.stroke();
  if (calendar)
    for (let j = 0; j < 6; j++) {
      shape(c, 132 + 92 * j, 56, 17, 63, 8);
      c.fillStyle = "#b28749";
      c.fill();
    }
  if (ticket) c.setLineDash([16, 12]);
  c.beginPath();
  c.moveTo(66, 605);
  c.lineTo(654, 605);
  c.stroke();
  if (news) {
    c.beginPath();
    c.moveTo(66, 619);
    c.lineTo(654, 619);
    c.stroke();
  }
  c.setLineDash([]);
  c.translate(360, 890);
  if (album) c.rotate(-0.06 - enter * 0.24);
  if (ticket) c.translate(enter * 666, 0);
  if (id === 88) c.translate(0, enter * 260);
  const h = album ? 458 : 488,
    w = album ? 507 : 559;
  if (album) {
    shape(c, 0, 0, w + 33, h + 46, 3);
    c.fillStyle = "#fff";
    c.fill();
  }
  c.scale(1 + 0.017 * Math.sin(t * 1.7), 1 + 0.017 * Math.sin(t * 1.7));
  framed(
    c,
    pic ?? { image: art, photo: { url: "", x: 0.5, y: 0.94, zoom: 1 } },
    0,
    0,
    w,
    h,
    r,
    album ? "#fff" : ink,
  );
  if (album) {
    c.fillStyle = "#ca9f59b0";
    c.fillRect(-86, -262, 172, 55);
  }
  if (id === 88) {
    c.fillStyle = "#af2849";
    c.beginPath();
    c.moveTo(0, 280);
    c.bezierCurveTo(-84, 215, -20, 202, 0, 230);
    c.bezierCurveTo(20, 202, 84, 215, 0, 280);
    c.fill();
  }
  c.restore();
}
