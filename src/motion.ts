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
export function motion(c: Context, id: number, t: number) {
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
  if (id === 53) diya(c, unit(t));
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
  let raf = 0,
    started = -1,
    last = -100;
  function tick(time: number) {
    if (started < 0) started = time;
    if (time - last >= 1000 / (source ? 24 : 15)) {
      last = time;
      if (source) c.drawImage(source, 0, 0, canvas.width, canvas.height);
      else c.clearRect(0, 0, canvas.width, canvas.height);
      motion(c, id, (time - started) / (1000 * seconds));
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
