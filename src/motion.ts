import { occasionEffects } from "./occasions";
// The gallery, live proof and encoders use the same six-second timeline.
export const seconds = 6;
type Context = CanvasRenderingContext2D;
const tau = Math.PI * 2;
const unit = (n: number) => n - Math.floor(n);
const seed = (n: number) => unit(Math.sin(n * 31.718 + 81.17) * 9234.72);

function light(c: Context, x: number, y: number, r: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, color.slice(0, 7) + "00");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function flowers(c: Context, t: number, orange: boolean) {
  for (let i = 0; i < 44; i++) {
    const f = unit(t + seed(i)),
      edge = i < 32;
    // Sway and tumble independently. Keep the central invitation text clear.
    const x = edge
      ? (i % 2 ? 1012 : 68) + Math.sin(t * tau * 2 + i) * 31
      : 100 + seed(i + 70) * 870 + Math.cos(f * tau + i) * 55;
    const y = edge ? -40 + f * 1700 : (i % 2 ? 1420 : -40) + f * 240;
    c.save();
    c.translate(x, y);
    c.globalAlpha =
      Math.min(1, f * 10, (1 - f) * 10) * (0.55 + 0.45 * seed(i + 21));
    c.rotate(f * tau * ((i % 3) + 1) + i);
    const size = 13 + seed(i + 9) * 16;
    c.scale(size * (0.24 + 0.76 * Math.abs(Math.cos(3 * tau * f + i))), size);
    if (orange) {
      for (let k = 0; k < 9; k++) {
        c.rotate(tau / 9);
        c.fillStyle = k % 2 ? "#ffb40e" : "#f68b09";
        c.beginPath();
        c.ellipse(0, 0.58, 0.26, 0.49, 0, 0, tau);
        c.fill();
      }
      c.fillStyle = "#cc5308";
      c.beginPath();
      c.arc(0, 0, 0.41, 0, tau);
      c.fill();
    } else {
      c.fillStyle = ["#d63763", "#f47396", "#c51951", "#faacbb"][i % 4];
      c.beginPath();
      c.moveTo(0, 1);
      c.bezierCurveTo(-0.97, 0.38, -1, -1.25, 0, -0.84);
      c.bezierCurveTo(1, -1.15, 0.72, 0.47, 0, 1);
      c.fill();
      c.fillStyle = "#ffd0ce";
      c.beginPath();
      c.moveTo(0, 1);
      c.quadraticCurveTo(0.25, 0, 0, -0.84);
      c.quadraticCurveTo(1, -1, 0, 1);
      c.fill();
    }
    c.restore();
  }
}
function diya(c: Context, t: number) {
  for (let i = 0; i < 3; i++) {
    const x = 293 + 247 * i,
      y = i === 1 ? 1472 : 1490;
    c.save();
    c.translate(x, y);
    const f =
      Math.sin(t * tau * 8 + i) * 0.07 + Math.sin(t * tau * 13 + 2 * i) * 0.06;
    const size = i === 1 ? 1.38 : 1;
    c.scale(size, size);
    light(c, 0, -25, 126 + f * 160, "#ffb227af");
    c.rotate(f);
    c.scale(1, 1.1 + f);
    c.fillStyle = "#ffb432";
    c.beginPath();
    c.moveTo(0, 1);
    c.bezierCurveTo(-34, -20, 1, -38, 3, -74);
    c.bezierCurveTo(10, -42, 32, -20, 0, 1);
    c.fill();
    c.fillStyle = "#fffce0";
    c.beginPath();
    c.moveTo(0, 1);
    c.bezierCurveTo(-20, -9, 0, -31, 1, -45);
    c.bezierCurveTo(1, -29, 16, -12, 0, 1);
    c.fill();
    c.restore();
  }
  for (let i = 0; i < 58; i++) {
    const f = unit(seed(i) + t);
    const x = (i % 2 ? 1002 : 78) + 40 * Math.sin(t * tau + i);
    const y = 1510 - 1430 * f;
    c.globalAlpha =
      Math.sin(f * Math.PI) * (0.5 + 0.35 * Math.sin(4 * tau * t + i));
    light(c, x, y, 9 + 18 * seed(i + 1), "#ffae3cce");
    c.fillStyle = "#fff1aa";
    c.beginPath();
    c.arc(x, y, 2 + seed(i + 2) * 4, 0, tau);
    c.fill();
  }
  c.globalAlpha = 1;
}
function fireworks(c: Context, t: number) {
  for (let i = 0; i < 5; i++) {
    const p = unit(t - i / 5) * 3;
    if (p >= 1) continue;
    const x = [224, 860, 413, 697, 160][i],
      y = [134, 152, 132, 111, 175][i];
    const color = ["#ffbf62", "#79e5f2", "#ff94a8", "#ffc66f", "#fffad4"][i];
    c.save();
    c.translate(x, y);
    c.globalAlpha = (1 - p) ** 0.65;
    light(c, 0, 0, 90 * (1 - p), color + "99");
    for (let j = 0; j < 36; j++) {
      const angle = (j * tau) / 36,
        r = 73 + seed(j + i) * 72;
      const dist = (u: number) => r * (1 - (1 - u) ** 3);
      const dx = Math.cos(angle),
        dy = Math.sin(angle);
      const q = Math.max(0, p - 0.07);
      c.strokeStyle = j % 3 ? color : "#fffce1";
      c.lineCap = "round";
      c.lineWidth = 2 + seed(j) * 3;
      c.beginPath();
      c.moveTo(dist(q) * dx, dist(q) * dy + 54 * q * q);
      c.lineTo(dist(p) * dx, dist(p) * dy + 54 * p * p);
      c.stroke();
    }
    c.restore();
  }
  for (let i = 0; i < 32; i++) {
    const x = (i % 2 ? 1006 : 74) + Math.cos(i * 51) * 37,
      y = 248 + seed(i) * 1030;
    c.globalAlpha = (0.5 + 0.5 * Math.sin(i + t * 3 * tau)) ** 2;
    c.fillStyle = "#ffdc87";
    c.beginPath();
    c.moveTo(x - 8, y);
    c.lineTo(x - 2, y - 2);
    c.lineTo(x, y - 14);
    c.lineTo(x + 2, y - 2);
    c.lineTo(x + 8, y);
    c.lineTo(x + 2, y + 2);
    c.lineTo(x, y + 14);
    c.lineTo(x - 2, y + 2);
    c.fill();
  }
}
// The moving artwork uses the same inset bands as the SVG frames.
function glint(c: Context, x: number, y: number, r: number) {
  light(c, x, y, 2 * r, "#ffce6899");
  c.fillStyle = "#fffbe2";
  c.beginPath();
  c.moveTo(x - r, y);
  c.quadraticCurveTo(x, y, x, y - r * 1.45);
  c.quadraticCurveTo(x, y, x + r, y);
  c.quadraticCurveTo(x, y, x, y + r * 1.45);
  c.quadraticCurveTo(x, y, x - r, y);
  c.fill();
}
function zari(c: Context, t: number) {
  for (let i = 0; i < 18; i++) {
    const u = unit(2 * t - i / 18);
    const k = Math.max(0, 1 - u * 4);
    if (k > 0) glint(c, 45 + i * 58.2, 1547, 24 * k);
  }
  for (let i = 0; i < 32; i++) {
    const y = 1260 + seed(i) * 205;
    const x = 68 + seed(i + 2) * 943;
    const r = (1 + Math.sin(t * 3 * tau + 13 * i)) * 7;
    if (r > 1) glint(c, x, y, r);
  }
}
function diamonds(c: Context, t: number) {
  for (let side = 0; side < 2; side++) {
    const x = 495 + side * 90;
    for (let n = 0; n < 28; n++) {
      const a = (2 * t - n / 114) * (side ? -tau : tau) - 1.57;
      const dx = x + 75 * Math.cos(a),
        dy = 153 + 75 * Math.sin(a);
      if (n === 0) glint(c, dx, dy, 19);
      else {
        c.fillStyle = "#fff0b9";
        c.beginPath();
        c.arc(dx, dy, 6 - n * 0.2, 0, tau);
        c.fill();
      }
    }
    for (let i = 0; i < 16; i++) {
      const u = unit(t + seed(i));
      glint(
        c,
        side ? 1007 : 73,
        1450 - u * 1090,
        2 + 11 * Math.sin(u * Math.PI),
      );
    }
  }
}
function butterflies(c: Context, t: number) {
  for (let i = 0; i < 6; i++) {
    const u = tau * (t + i * 0.186);
    const top = i < 2;
    const x = top
      ? 540 + 381 * Math.cos(u + i * 2)
      : (i % 2 ? 1006 : 74) + 26 * Math.cos(2 * u);
    const y = top ? 148 + 41 * Math.sin(3 * u) : 790 + 524 * Math.sin(u);
    c.save();
    c.translate(x, y);
    c.rotate(Math.sin(u * 3) * 0.71);
    c.scale(0.3 + Math.abs(Math.sin(16 * u)) * 0.62, 0.93);
    c.fillStyle = "#3b271a";
    c.beginPath();
    c.ellipse(0, 0, 3, 19, 0, 0, tau);
    c.fill();
    for (let side = 0; side < 2; side++) {
      c.scale(-1, 1);
      c.fillStyle = i % 2 ? "#ff9c10" : "#e85826";
      c.strokeStyle = "#582e29";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(2, -3);
      c.bezierCurveTo(42, -67, 52, -4, 22, 2);
      c.bezierCurveTo(55, 38, 1, 42, 2, -3);
      c.fill();
      c.stroke();
      c.fillStyle = "#fff4aa";
      c.beginPath();
      c.arc(28, -15, 6, 0, tau);
      c.fill();
      c.beginPath();
      c.moveTo(0, -10);
      c.lineTo(10, -27);
      c.stroke();
    }
    c.restore();
  }
}
function mandala(c: Context, t: number) {
  for (const edge of [0, 1620]) {
    c.save();
    c.translate(540, edge);
    c.rotate(((edge ? 1 : -1) * tau * t) / 3);
    for (let n = 0; n < 24; n++) {
      c.rotate(tau / 24);
      c.strokeStyle = "#ffd98b";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, 101);
      c.quadraticCurveTo(36, 152, 0, 204);
      c.quadraticCurveTo(-36, 152, 0, 101);
      c.stroke();
      if (n % 2 === 0) glint(c, 0, 208, 10 + 6 * Math.sin(tau * t * 3 + n));
      c.fillStyle = "#ffe0a1";
      c.beginPath();
      c.arc(0, 173, 5, 0, tau);
      c.fill();
    }
    c.restore();
  }
}
function lanterns(c: Context, t: number) {
  for (const edge of [0, 1080])
    for (let i = 0; i < 3; i++) {
      const a = t * tau * 2 + i + edge;
      c.save();
      c.translate(edge + (edge ? -1 : 1) * (88 + 109 * i), 24);
      c.rotate(0.14 * Math.sin(a));
      const h = i === 0 ? 239 : 107 - i * 13;
      c.strokeStyle = "#ffcf79";
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, h);
      c.stroke();
      c.translate(0, h);
      c.scale(1 - i * 0.13, 1 - i * 0.13);
      light(c, 0, 21, 102, "#ffb24cb0");
      c.fillStyle = i === 1 ? "#bb2f60" : "#e46023";
      c.beginPath();
      c.moveTo(-20, -21);
      c.lineTo(-45, 16);
      c.lineTo(-24, 60);
      c.lineTo(24, 60);
      c.lineTo(45, 16);
      c.lineTo(20, -21);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = "#ffd463";
      c.beginPath();
      c.moveTo(0, -20);
      c.lineTo(-27, 16);
      c.lineTo(0, 58);
      c.lineTo(27, 16);
      c.closePath();
      c.fill();
      glint(c, 0, 15, 13 + 4 * Math.sin(a));
      for (let j = -3; j <= 3; j++) {
        c.beginPath();
        c.moveTo(j * 7, 60);
        c.quadraticCurveTo(
          j * 8,
          80,
          j * 9 + 12 * Math.sin(a - 1),
          119 - 9 * Math.abs(j),
        );
        c.stroke();
      }
      c.restore();
    }
}
function fish(c: Context, t: number) {
  for (let i = 0; i < 2; i++) {
    const a = t * tau + i * Math.PI;
    c.save();
    c.translate(540 + 215 * Math.cos(a), 1493 + 52 * Math.sin(a));
    c.rotate(Math.atan2(52 * Math.cos(a), -215 * Math.sin(a)));
    c.fillStyle = i ? "#ff8c47" : "#ffd470";
    const wag = 17 * Math.sin(9 * a);
    c.beginPath();
    c.moveTo(-32, 0);
    c.quadraticCurveTo(-49, 0, -74, -18 + wag);
    c.lineTo(-64, wag);
    c.lineTo(-74, 18 + wag);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(-42, 0);
    c.bezierCurveTo(55, -49, 59, 47, -42, 0);
    c.fill();
    c.fillStyle = "#fff3c6";
    c.beginPath();
    c.ellipse(3, 0, 7, 14, 0.25, 0, tau);
    c.fill();
    c.fillStyle = "#3b2637";
    for (const y of [-7, 7]) {
      c.beginPath();
      c.arc(24, y, 2.6, 0, tau);
      c.fill();
    }
    c.restore();
    const u = unit(t * 3 + 0.5 * i);
    c.strokeStyle = "rgba(179,234,255," + 0.8 * (1 - u) + ")";
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(431 + i * 218, 1486, 94 * u + 2, 33 * u + 1, 0, 0, tau);
    c.stroke();
  }
}
function matchingMotion(
  c: Context,
  id: number,
  t: number,
  h: number,
  w: number,
) {
  const k = Math.min(1, (1.5 * w) / h);
  if (id === 62 || id === 67) {
    c.translate(0, 1620 * (1 - k));
    c.scale(1, k);
  } else if (id === 63 || id === 66) c.scale(1, k);
  switch (id) {
    case 62:
      zari(c, t);
      break;
    case 63:
      diamonds(c, t);
      break;
    case 64:
      butterflies(c, t);
      break;
    case 65:
      mandala(c, t);
      break;
    case 66:
      lanterns(c, t);
      break;
    case 67:
      fish(c, t);
      break;
  }
}

export function motion(c: Context, id: number, t: number) {
  id = occasionEffects[id] ?? id;
  c.save();
  const w = c.canvas.width,
    h = c.canvas.height;
  c.scale(w / 1080, h / 1620);
  // Tall paper keeps the header and footer artwork at their natural heights.
  if (id === 53 && h > w * 1.5) {
    const k = (w * 1.5) / h;
    c.translate(0, 1620 * (1 - k));
    c.scale(1, k);
  }
  if (id >= 77 && id <= 88) {
    const effects = [52, 55, 64, 62, 54, 65, 62, 64, 52, 52, 54, 52];
    const effect = effects[id - 77];
    if (effect === 52 || effect === 55) flowers(c, unit(t), effect === 55);
    else if (effect === 54) fireworks(c, unit(t));
    else matchingMotion(c, effect, unit(t), h, w);
  } else if (id === 68) flowers(c, unit(t), false);
  else if (id === 69) butterflies(c, unit(t));
  else if (id === 70) fireworks(c, unit(t));
  else if (id >= 62) matchingMotion(c, id, unit(t), h, w);
  else if (id === 53) diya(c, unit(t));
  else if (id === 54) fireworks(c, unit(t));
  else if (id === 52 || id === 55) flowers(c, unit(t), id === 55);
  c.restore();
}

// Only animate visible proofs, and release every observer when the editor changes.
export function play(
  canvas: HTMLCanvasElement,
  id: number,
  source?: HTMLCanvasElement,
) {
  const c = canvas.getContext("2d")!;
  // Flames, fish and hanging ornaments are anchored to the original stationery.
  // Keep those in the editor and use gold highlights on illustrated posters.
  const effect = !source && [53, 65, 66, 67, 79, 82].includes(id) ? 62 : id;
  let raf = 0,
    started = -1,
    last = -100;
  function tick(time: number) {
    if (started < 0) started = time;
    if (time - last >= 1000 / (source ? 24 : 15)) {
      last = time;
      if (source) c.drawImage(source, 0, 0, canvas.width, canvas.height);
      else c.clearRect(0, 0, canvas.width, canvas.height);
      motion(c, effect, (time - started) / (1000 * seconds));
    }
    // Gallery thumbnails settle after a short preview.
    if (source || time - started < 4600) raf = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(raf);
    if (entry.isIntersecting) {
      started = -1;
      raf = requestAnimationFrame(tick);
    }
  });
  observer.observe(canvas);
  return () => {
    observer.disconnect();
    cancelAnimationFrame(raf);
  };
}
