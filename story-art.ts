// Transparent SVG filigree sits over the scene. Keep a pale writing panel
// clear of the illustration on both tall and square paper.
export function storyFrame(id: number, paper: string, ink: string) {
  const gold = "#bc893e";
  const edge = id === 72 || id === 69 ? "#49868b" : gold;
  const petal = Array.from(
    { length: 12 },
    (_, i) =>
      `<path transform="rotate(${30 * i})" d="M0 0Q-18 -24 0 -42 Q18 -24 0 0" fill="${i % 2 ? ink : edge}" stroke="${paper}" stroke-width="1.6"/>`,
  ).join("");
  const corners = [0, 1]
    .map(
      (i) =>
        `<g transform="translate(${i ? 980 : 100} 130) scale(${i ? -1 : 1} 1)"><path d="M0 190 Q0 55 142 0 M-20 116 Q90 115 66 50 Q42 20 32 49 Q36 68 47 51" stroke="${edge}" stroke-width="4" fill="none"/>${petal}<circle r="10" fill="#ffdf9b"/></g>`,
    )
    .join("");
  const panel = id >= 74 ? "translate(0 28) scale(1 .811)" : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1620" viewBox="0 0 1080 1620">
 <rect x="22" y="22" width="1036" height="1576" rx="12" fill="none" stroke="#ffe4a1" stroke-width="4"/>
 <g transform="${panel}"><path d="M100 1245V218 Q100 130 188 130H405 Q480 130 540 69 Q600 130 675 130H892 Q980 130 980 218V1245 Q980 1310 915 1310H165Q100 1310 100 1245Z" fill="${paper}" fill-opacity=".94" stroke="${edge}" stroke-width="5"/>
 <path d="M114 1242V218 Q114 144 188 144H405 Q480 144 540 89 Q600 144 675 144H892 Q966 144 966 218V1242 Q966 1296 915 1296H165Q114 1296 114 1242Z" stroke="${edge}" stroke-width="2" fill="none"/>
 ${corners}<g transform="translate(540 1302) scale(.85)">${petal}</g>
 </g></svg>`;
}
