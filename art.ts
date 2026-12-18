import { papers } from "./src/stories";
import { storyFrame } from "./story-art";
import { setFrame } from "./set-art";
import { setIds } from "./src/sets";
import { animatedFrame } from "./animated-art";
import { animatedIds } from "./src/animated";
import { regionalFrame } from "./maharashtra-art";
import { maharashtra } from "./src/maharashtra";
import { newTemplates } from "./src/collection";
const repeat = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
export function stationery(id: number) {
  const { bg, ink, accent: a, slug } = newTemplates[id - 18];
  if (papers[id]) return storyFrame(id, bg, a);
  if (setIds.includes(id)) return setFrame(id, bg);
  const animation = animatedIds.indexOf(id);
  if (animation >= 0) return animatedFrame(animation);
  const regional = maharashtra.find(([key]) => key === slug);
  if (regional) return regionalFrame(regional[0], bg);
  const line = (path: string, w = 3, color: string = a) =>
    '<path fill="none" stroke="' +
    color +
    '" stroke-width="' +
    w +
    '" d="' +
    path +
    '"/>';
  const fill = (path: string, color: string = a) =>
    '<path fill="' + color + '" d="' + path + '"/>';
  const dot = (x: number, y: number, r: number, color: string = a) =>
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    color +
    '"/>';
  const pos = (x: number, y: number, s: string, r = 0) =>
    '<g transform="translate(' +
    x +
    " " +
    y +
    ") rotate(" +
    r +
    ')">' +
    s +
    "</g>";
  const frame = (m: number, w = 3) =>
    line(
      "M" + m + " " + m + "H" + (1080 - m) + "V" + (1620 - m) + "H" + m + "Z",
      w,
    );
  const flower = (
    x: number,
    y: number,
    n: number,
    r: number,
    color: string = a,
  ) =>
    pos(
      x,
      y,
      repeat(n, (i) =>
        pos(
          0,
          0,
          '<ellipse cy="-' +
            r * 0.55 +
            '" rx="' +
            (r * 1.9) / n +
            '" ry="' +
            r * 0.48 +
            '" fill="' +
            color +
            '"/>',
          (i * 360) / n,
        ),
      ) + dot(0, 0, r * 0.28, "#be8734"),
    );
  const lotus = repeat(7, (i) =>
    pos(
      0,
      0,
      fill("M0 0Q-46 -52 0 -102Q46 -52 0 0", i % 2 ? "#dd7a87" : "#ba426c"),
      (i - 3) * 23,
    ),
  );
  const vine =
    line("M0 0Q-25 108 0 210T0 420", 3, "#72845b") +
    repeat(16, (i) =>
      pos(
        -12 * Math.sin(i * 0.39),
        i * 26,
        fill("M0 0Q-27 -12 0 -54Q27 -12 0 0", i % 3 ? "#80986c" : "#455d41"),
        i % 2 ? 51 : -51,
      ),
    );
  const sun =
    repeat(36, (i) => pos(0, 0, line("M0 -54V-78", 3), i * 10)) + dot(0, 0, 46);
  const ring =
    repeat(20, (i) =>
      pos(0, 0, line("M0 -27Q-27 -66 0 -93Q27 -66 0 -27", 2), i * 18),
    ) + dot(0, 0, 24);
  const mirrored = (s: string) => s + pos(1080, 1620, s, 180);
  const corners = (s: string) =>
    mirrored(s + '<g transform="translate(1080 0) scale(-1 1)">' + s + "</g>");
  let art = frame(36);
  switch (id) {
    case 18:
      art +=
        frame(47, 1) +
        corners(line("M46 215Q46 46 215 46M48 142L142 48") + dot(84, 84, 9)) +
        mirrored(pos(540, 106, ring));
      break;
    case 19:
      art +=
        mirrored(
          repeat(25, (i) => pos(40 + i * 40, 50, fill("M0 0H40L20 32Z"))),
        ) +
        pos(540, 150, sun) +
        repeat(10, (i) =>
          pos(
            108 + i * 96,
            1460 + 22 * Math.sin(i),
            dot(0, -48, 14) +
              fill("M-29 -30H29L-29 44H29Z") +
              line("M-48 0L-28 -30H28L48 0M-15 43L-24 67L-9 83M17 44L29 79", 5),
            i % 2 ? 12 : -12,
          ),
        );
      break;
    case 20:
      art +=
        frame(48) +
        pos(540, 139, ring) +
        fill(
          "M0 1620V1560L300 1490L590 1540L830 1470L1080 1560V1620Z",
          "#9e563b",
        ) +
        repeat(3, (i) =>
          pos(
            230 + 310 * i,
            1488,
            fill("M-118 91V-16H-93V0H-62V-16H-26V0H6V-16H39V0H70V-16H108V91Z") +
              line("M-20 0V-104", 4) +
              fill("M-20 -104L72 -80L-20 -56", "#eb7831") +
              fill("M-23 91V52Q0 16 23 52V91", bg),
          ),
        );
      break;
    case 21:
      art +=
        pos(
          540,
          144,
          dot(0, 0, 90) +
            dot(0, 0, 82, bg) +
            repeat(8, (i) => pos(0, 0, line("M0 0V-86", 5), 45 * i)) +
            dot(0, 0, 14),
        ) + pos(540, 1550, lotus);
      break;
    case 22:
      art +=
        line(
          "M64 1560V325Q64 190 350 120Q476 92 540 46Q604 92 730 120Q1016 190 1016 325V1560Z",
        ) +
        dot(540, 172, 62) +
        dot(563, 155, 56, bg) +
        pos(
          578,
          168,
          fill("M0 -21L6 -6L22 -5L10 5L14 21L0 12L-14 21L-10 5L-22 -5L-6 -6Z"),
        ) +
        pos(540, 1480, ring);
      break;
    case 23:
      art +=
        line("M540 64V218M490 117H590", 13) +
        pos(100, 1500, vine, 218) +
        pos(980, 1500, vine, 142);
      break;
    case 24:
      art =
        mirrored(
          line("M40 67H1040M40 96H1040M40 157H1040", 5, ink) +
            line("M40 76H1040", 2, ink) +
            repeat(7, (i) => dot(405 + i * 45, 125, 6, ink)),
        ) + line("M53 176V1444M1027 176V1444", 2, ink);
      break;
    case 25:
      art +=
        mirrored(
          repeat(20, (i) =>
            pos(
              40 + i * 50,
              54,
              fill("M0 23L25 0L50 23L25 46Z") + dot(25, 23, 6, "#ffc14d"),
            ),
          ),
        ) +
        [1, -1]
          .map(
            (x) =>
              '<g transform="translate(' +
              (540 - x * 120) +
              " 1455) scale(" +
              x +
              ' 1)">' +
              fill("M-46 0Q-120 12 -161 124L-76 72Q10 82 16 0", "#205b50") +
              dot(0, 0, 38, "#348866") +
              fill("M32 -14L62 0L32 11", "#c03f26") +
              dot(11, -10, 5, ink) +
              fill("M-18 22Q-79 10 -115 89Q-33 74 -18 22", "#7a9540") +
              "</g>",
          )
          .join("");
      break;
    case 26:
      art += corners(
        flower(97, 97, 16, 92, "#ffbe25") +
          dot(97, 97, 35, "#754426") +
          flower(200, 54, 12, 42, "#e99916"),
      );
      break;
    case 27:
      art +=
        mirrored(
          repeat(65, (i) =>
            pos(
              55 + ((i * 137) % 970),
              53 + ((i * 29) % 140),
              fill("M0 -10L2 -2L9 0L2 2L0 10L-2 2L-9 0L-2 -2Z"),
            ),
          ),
        ) +
        dot(540, 125, 69) +
        dot(562, 110, 66, bg);
      break;
    case 28:
      art =
        pos(540, 122, sun) +
        repeat(4, (i) =>
          pos(
            0,
            1410 + i * 54,
            fill(
              "M0 0Q260 133 540 45T1080 18V240H0Z",
              ["#e7b88e", "#cc7957", "#af5936", "#743a31"][i],
            ),
          ),
        );
      break;
    case 29:
      art +=
        repeat(17, (i) =>
          pos(
            60 + i * 60,
            38,
            line("M0 0V" + (42 + Math.abs(i - 8) * 17), 2, "#83934d") +
              repeat(3 + Math.floor(Math.abs(i - 8) * 0.75), (j) =>
                flower(0, 17 + j * 19, 5, 13, "#d9d3ad"),
              ),
          ),
        ) + pos(540, 1486, lotus);
      break;
    case 30:
      art +=
        corners(
          repeat(6, (i) =>
            repeat(6 - i, (j) =>
              pos(
                40 + 40 * j,
                40 + i * 40,
                line("M0 0L20 -20L40 0L20 20Z", 2) + dot(20, 0, 4),
              ),
            ),
          ),
        ) + mirrored(pos(540, 130, ring));
      break;
    case 31:
      art +=
        repeat(3, (i) =>
          repeat(19, (j) =>
            flower(
              54 + i * 324 + j * 18,
              60 + 97 * Math.sin((Math.PI * j) / 18),
              10,
              21,
              j % 3 ? "#ed9414" : "#e65713",
            ),
          ),
        ) +
        mirrored(
          repeat(5, (i) => flower(428 + i * 56, 1580, 9, 30, "#dd790d")),
        );
      break;
    case 32:
      art += mirrored(
        pos(54, 46, vine, -72) +
          repeat(9, (i) =>
            flower(
              70 + i * 48,
              74 + i * 15 + 32 * Math.sin(i * 3),
              5,
              28 + (i % 3) * 6,
              i % 2 ? "#eea1ac" : "#d57488",
            ),
          ),
      );
      break;
    case 33:
      art +=
        corners(
          repeat(4, (i) =>
            pos(45 + i * 12, 45 + i * 12, line("M0 188V88H44V44H88V0H188", 3)),
          ),
        ) + mirrored(pos(540, 116, fill("M0 -52L28 0L0 52L-28 0Z")));
      break;
    case 34:
      art +=
        repeat(5, (i) => pos(i * 212 + 114, 1534 + 25 * Math.cos(i), lotus)) +
        repeat(6, (i) =>
          line("M79 " + (1550 + i * 5) + "H1001", 1, "#548b87"),
        ) +
        flower(540, 133, 9, 64, "#e997a1");
      break;
    case 35:
      art += corners(
        repeat(8, (i) => flower(62 + i * 63, 62, 8, 28)) +
          repeat(12, (i) => flower(62, 126 + i * 63, 8, 27)),
      );
      break;
    case 36:
      art =
        line("M65 108H1015M65 1512H1015", 13, ink) +
        mirrored(pos(540, 108, dot(0, 0, 41, bg) + dot(0, 0, 23))) +
        corners(dot(65, 108, 11));
      break;
    case 37:
      art +=
        mirrored(
          pos(
            540,
            113,
            fill("M0 48C-145 -28 -25 -72 0 -20C25 -72 145 -28 0 48"),
          ),
        ) + corners(flower(82, 82, 8, 40, "#d19095"));
      break;
    case 38:
      art +=
        frame(53, 1) + mirrored(line("M300 137H780", 2) + dot(540, 137, 11));
      break;
    case 39:
      art += corners(pos(93, 60, vine, 0) + pos(95, 91, vine, -84));
      break;
  }
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1620" viewBox="0 0 1080 1620">' +
    fill("M0 0H1080V1620H0Z", bg) +
    art +
    "</svg>"
  );
}
