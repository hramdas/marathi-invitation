import { animated } from "./src/animated";
const times = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
const group = (x: number, y: number, a: number, scale: number, s: string) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${scale})">${s}</g>`;
const circle = (x: number, y: number, r: number, c: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path = (d: string, c: string, s = "none", w = 2) =>
  `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
const line = (d: string, c: string, w = 2) => path(d, "none", c, w);
const reflect = (s: string) =>
  s + `<g transform="translate(1080 0) scale(-1 1)">${s}</g>`;
const radial = (n: number, s: string) =>
  times(n, (i) => group(0, 0, (i * 360) / n, 1, s));
const gold = "#e0a350",
  pale = "#ffdf91";
const ref = (id: string) => `<use xlink:href="#${id}"/>`;
function flower(orange: boolean, light: boolean) {
  const colors = orange
    ? ["#ca5110", "#f58c0b", "#ffbd18", "#ffe475"]
    : light
      ? ["#da7891", "#f7abb2", "#ffcecb", "#fff3e2"]
      : ["#8c1639", "#bf254e", "#e14b70", "#ff9291"];
  return (
    colors
      .map((c, i) =>
        group(
          0,
          0,
          19 * i,
          1 - i * 0.2,
          radial(
            orange ? 12 : 7,
            path(
              "M0 0Q-32 -37 -17 -52Q-7 -62 0 -54Q14 -66 21 -46Q26 -31 0 0",
              c,
            ) + line("M0 -16Q-8 -34 1 -47", colors[(i + 1) % 4], 2),
          ),
        ),
      )
      .join("") +
    circle(0, 0, 9, orange ? "#d5480d" : "#923138") +
    radial(9, circle(0, -10, 2, pale))
  );
}
function leaf(c: string) {
  return (
    path("M0 0Q-33 -38 0 -89Q39 -28 0 0", c) +
    line("M0 0L0 -70", "#ffd990", 1.5)
  );
}
function roses() {
  const blooms = [ref("rose"), ref("bud")];
  const spray =
    times(12, (i) => {
      const x = 32 + 39 * i,
        y = 22 + Math.pow(1 - i / 12, 3) * 110;
      return (
        group(x, y, 104 + i * 13, 1, leaf(i % 2 ? "#3c6958" : "#779079")) +
        group(
          y * 0.43,
          52 + i * 35,
          118 + i * 4,
          0.8,
          leaf(i % 2 ? "#678676" : "#395847"),
        )
      );
    }) +
    times(8, (i) =>
      group(
        18 + i * 61,
        32 + Math.pow(1 - i / 8, 3) * 94,
        13 * i,
        1.32 - i * 0.125,
        blooms[i % 2],
      ),
    ) +
    times(5, (i) =>
      group(
        19 + i * 3,
        42 + i * 72,
        37 * i,
        1.2 - i * 0.17,
        blooms[(i + 1) % 2],
      ),
    );
  return (
    reflect(
      line("M67 1200V401 Q67 189 295 171Q437 168 540 85", gold, 4) +
        line("M82 1190V410 Q82 209 298 189Q439 185 540 108", gold) +
        spray,
    ) +
    group(540, 91, 0, 0.66, blooms[0]) +
    `<g transform="translate(0 1620) scale(1 -1)">${reflect(spray)}</g>`
  );
}
function lamps() {
  const medallion =
    radial(
      18,
      path("M0 -48Q-44 -99 0 -147Q44 -99 0 -48", "#822447", gold, 3) +
        circle(0, -116, 8, pale),
    ) +
    radial(12, path("M0 0Q-34 -54 0 -94Q34 -54 0 0", "#e58245", pale)) +
    circle(0, 0, 37, "#76204d") +
    radial(10, circle(0, -31, 4, pale));
  const lamp =
    path("M-87 0Q0 -22 87 0Q0 37 -87 0", "#8b422b", pale, 4) +
    path("M-87 0Q0 30 87 0Q56 70 0 63Q-56 70 -87 0", "#cb542c", gold, 4) +
    line("M-73 18Q0 65 73 18", pale, 5) +
    circle(0, 43, 7, pale) +
    path("M0 1Q-27 -16 3 -65Q26 -22 0 1", "#ffa736") +
    path("M0 0Q-11 -11 0 -34Q13 -8 0 0", "#fff7bc");
  return (
    reflect(
      line(
        "M55 1465V301Q55 227 133 229V183Q220 202 355 112Q447 63 540 103",
        gold,
        5,
      ) +
        times(4, (i) =>
          group(
            64 + 103 * i,
            0,
            0,
            1,
            line(`M0 0V${185 - i * 34}`, gold) +
              times(9 - i * 2, (k) => circle(0, 17 + k * 18, 5, pale)) +
              circle(0, 185 - i * 34, 11, gold),
          ),
        ) +
        group(25, 1570, 0, 1.82, medallion) +
        group(540, 16, 0, 1.21, medallion),
    ) +
    times(3, (i) =>
      group(293 + i * 247, i === 1 ? 1472 : 1490, 0, i === 1 ? 1.38 : 1, lamp),
    ) +
    times(49, (i) => circle(60 + i * 20, 1570, 3, pale))
  );
}
function fort() {
  const tower =
    path(
      "M-47 0V-85H-57V-123H-38V-106H-12V-123H12V-106H38V-123H57V-85H47V0",
      "#142236",
      gold,
      3,
    ) +
    line("M-56 -86H56", gold, 6) +
    times(3, (i) => path(`M${-32 + i * 26} -35v-22q6 -15 12 0v22Z`, pale));
  return (
    times(110, (i) =>
      circle(
        56 + ((i * 227) % 969),
        35 + ((i * 59) % 204),
        i % 4 === 0 ? 3 : 1,
        pale,
      ),
    ) +
    circle(540, 110, 68, "#ffedbb") +
    circle(562, 86, 65, "#0c2540") +
    path(
      "M0 1353L155 1260L346 1400L515 1335L754 1392L983 1264L1080 1362V1620H0Z",
      "#224967",
    ) +
    path("M0 1432L271 1350L470 1421L739 1324L1080 1480V1620H0Z", "#173650") +
    path(
      "M0 1590L203 1446L440 1421H660L817 1456L1080 1554V1620H0Z",
      "#09192d",
    ) +
    path("M223 1530V1439L540 1386L857 1439V1530Z", "#13223b", gold, 3) +
    reflect(group(257, 1549, 0, 1, tower) + group(425, 1515, 0, 1.53, tower)) +
    path(
      "M490 1520V1450Q490 1427 540 1400Q590 1427 590 1450V1520Z",
      "#f39947",
      pale,
      4,
    ) +
    line("M540 1395V1224", pale, 4) +
    path(
      "M542 1228Q622 1208 691 1247L643 1255L689 1278Q616 1254 542 1295Z",
      "#ff8636",
    ) +
    path("M0 1610Q541 1422 1080 1610V1620H0Z", "#0d1c32")
  );
}
function toran() {
  const blossom = ref("orange");
  const garland =
    times(31, (i) =>
      group(
        36 * i,
        20 + 95 * Math.abs(Math.sin((i * Math.PI) / 15)),
        180 + 15 * Math.sin(i),
        1,
        leaf(i % 2 ? "#427546" : "#20573e"),
      ),
    ) +
    times(41, (i) =>
      group(
        27 * i,
        20 + 95 * Math.abs(Math.sin((i * Math.PI) / 20)),
        i * 27,
        0.42,
        blossom,
      ),
    );
  return (
    garland +
    reflect(
      times(3, (i) =>
        group(
          35 + i * 60,
          0,
          0,
          1,
          line(`M0 0V${365 - 70 * i}`, gold, 3) +
            times(5, (k) => circle(0, 162 + 20 * k - 45 * i, 6, "#edb655")) +
            group(0, 315 - 70 * i, 0, 0.52, blossom) +
            circle(0, 362 - 70 * i, 9, gold),
        ),
      ) +
        times(12, (i) =>
          group(
            45 * i,
            1590,
            140 + i * 9,
            1.1,
            leaf(i % 2 ? "#396741" : "#609044"),
          ),
        ) +
        times(9, (i) =>
          group(63 * i, 1584 - 40 * Math.cos(i * 0.5), 32 * i, 0.82, blossom),
        ),
    ) +
    group(540, 1570, 0, 1.29, blossom)
  );
}
export function animatedFrame(index: number) {
  const bg = animated[index][4],
    inset = index === 1 || index === 2 ? pale : gold;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1620" viewBox="0 0 1080 1620"><defs>${index === 0 ? `<g id="rose">${flower(false, false)}</g><g id="bud">${flower(false, true)}</g>` : index === 3 ? `<g id="orange">${flower(true, false)}</g>` : ""}</defs><rect width="1080" height="1620" fill="${bg}"/>${[roses, lamps, fort, toran][index]()}<rect x="15" y="15" width="1050" height="1590" rx="18" fill="none" stroke="${inset}" stroke-width="3"/><rect x="24" y="24" width="1032" height="1572" rx="15" fill="none" stroke="${inset}"/></svg>`;
}
