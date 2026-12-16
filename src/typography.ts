// A visible halant and a pre-base vowel on the wrong side can occur even
// when a font loads successfully. Compare with explicitly non-joining text.
const words = ["लग्नपत्रिका", "डिझाइन्स", "श्री", "महाराष्ट्र"];
export function joinsMarathi(width: (value: string) => number) {
  return words.every((word) => {
    const normal = width(word);
    const split = width(word.replaceAll("्", "्\u200C"));
    return normal > 0 && split - normal > 0.5;
  });
}

const system =
  '"Kohinoor Devanagari", "Noto Sans Devanagari", Mangal, sans-serif';
const canvasFallbacks = new Map<string, string>();
export function canvasTypeface(name: string) {
  return canvasFallbacks.get(name) ?? name;
}

function detectsJoining(element: HTMLSpanElement, font: string) {
  element.style.font = font;
  return joinsMarathi((text) => {
    element.textContent = text;
    return element.getBoundingClientRect().width;
  });
}

let checked: Promise<void> | undefined;
export function prepareMarathiFonts() {
  return (checked ??= checkFonts());
}
async function checkFonts() {
  const faces = [
    ["SansDev", "400"],
    ["SansDev", "600"],
    ["SansDev", "700"],
    ["SerifDev", "400"],
    ["SerifDev", "700"],
  ];
  await Promise.allSettled(
    faces.map(([family, weight]) =>
      document.fonts.load(weight + " 48px " + family, words.join(" ") + " A"),
    ),
  );
  const probe = document.createElement("span");
  probe.lang = "mr";
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText =
    "position:absolute;visibility:hidden;white-space:nowrap;top:0;left:0;pointer-events:none";
  const ctx = document.createElement("canvas").getContext("2d");
  document.body.append(probe);
  try {
    for (const [family, weight] of faces) {
      const font = weight + " 48px " + family;
      if (!detectsJoining(probe, font)) {
        document.documentElement.style.setProperty(
          family === "SansDev" ? "--marathi-ui" : "--marathi-heading",
          system,
        );
      }
      if (ctx) checkCanvasFace(ctx, family, weight);
    }
  } finally {
    probe.remove();
  }
}

export function checkCanvasFace(
  ctx: CanvasRenderingContext2D,
  family: string,
  weight: string,
) {
  ctx.font = weight + " 48px " + family;
  if (!joinsMarathi((text) => ctx.measureText(text).width)) {
    canvasFallbacks.set(family, system);
  }
}
