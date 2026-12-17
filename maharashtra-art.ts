import type { MaharashtraSlug } from "./src/maharashtra";

// Build-only vector artwork. Coordinates refer to 1080 x 1620 paper.
// Keep the centre clear so the editor can fit text, portraits, and QR codes.
const repeat = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
const path = (d: string, fill: string, stroke = "none", width = 2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const line = (d: string, color = gold, width = 3) =>
  path(d, "none", color === gold ? "#edbc60" : color, width);
const ellipse = (x: number, y: number, rx: number, ry: number, color: string) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color === gold ? "#f7c65f" : color}"/>`;
const dot = (x: number, y: number, r: number, color: string) =>
  ellipse(x, y, r, r, color);
const at = (x: number, y: number, s: string, scale = 1, angle = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${s}</g>`;
const pair = (s: string) =>
  s + `<g transform="translate(1080 0) scale(-1 1)">${s}</g>`;
const ends = (s: string) => s + at(1080, 1620, s, 1, 180);
const gold = "url(#gold)",
  cream = "#fff2be",
  ochre = "#b46926",
  ruby = "#ad163d",
  emerald = "#06674e";
const metallic = `<linearGradient id="gold" x1="0%" y1="0%" x2="95%" y2="40%"><stop stop-color="#b96d22"/><stop offset=".26" stop-color="#ffdb79"/><stop offset=".47" stop-color="#fff0a7"/><stop offset=".72" stop-color="#d18b2d"/><stop offset="1" stop-color="#f9ca66"/></linearGradient>
`;
const frame = (margin: number, color: string, w = 3) =>
  `<rect x="${margin}" y="${margin}" width="${1080 - margin * 2}" height="${1620 - margin * 2}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const flower = (n: number, color: string, center = gold) =>
  repeat(n, (i) =>
    at(0, 0, ellipse(0, -17, 55 / n, 15, color), 1, (360 * i) / n),
  ) + dot(0, 0, 9, center);
const flame =
  `<g opacity=".18">${dot(0, -20, 39, "#ffb23e")}</g>` +
  path("M0 0Q-22 -8 3 -52Q24 -8 0 0", "#ffb923") +
  path("M0 0Q-10 -9 1 -28Q12 -10 0 0", "#ffffbe");
const diya =
  flame +
  path("M-46 0H46Q26 60 0 36Q-26 60 -46 0", "#cd4c1f", gold, 3) +
  ellipse(0, 0, 45, 6, gold) +
  line("M-33 15Q0 29 33 15", cream, 3);
const leaf =
  path("M0 0C-32 33 -3 76 0 103C8 68 32 45 0 0", "#478343") +
  path("M0 0Q26 38 0 103Z", "#225c36") +
  line("M0 2V82", "#b5bf51", 2);
const flag =
  line("M0 0V-120", "#5a351d", 5) +
  path(
    "M2 -119C48 -130 61 -85 124 -107L66 -80L103 -68C58 -45 32 -98 2 -72Z",
    "#ed6319",
  ) +
  dot(0, -123, 5, ochre);

export function regionalFrame(slug: MaharashtraSlug, bg: string) {
  let defs = metallic;
  function symbol(id: string, art: string) {
    defs += `<g id="${id}">${art}</g>`;
    return (x: number, y: number, scale = 1, angle = 0) =>
      at(x, y, `<use xlink:href="#${id}"/>`, scale, angle);
  }
  const bloom = symbol(
    "bloom",
    flower(10, "#ed6418") + at(0, 0, flower(8, "#ffbc22", "#d25215"), 0.65, 20),
  );
  const mango = symbol("mango", leaf);
  const pearl = symbol(
    "bead",
    dot(0, 0, 9, "#cda460") +
      dot(0, -1, 8, "#f8e2c7") +
      dot(-2, -4, 4, "#ffffff"),
  );
  const lamp = symbol("lamp", diya);
  const gem = symbol(
    "gem",
    dot(0, 0, 24, ochre) +
      dot(0, 0, 22, gold) +
      dot(0, 0, 15, ruby) +
      ellipse(-3, -6, 7, 4, "#f26378"),
  );
  const toran = (n: number, depth: number) =>
    repeat(n, (k) => {
      const w = 1000 / n;
      return (
        repeat(13, (i) => {
          const x = 40 + w * (k + i / 13),
            y = 40 + depth * Math.sin((i * Math.PI) / 13);
          return mango(x, y, 0.96, 35 * Math.cos((i * Math.PI) / 13));
        }) +
        repeat(20, (i) =>
          bloom(
            40 + w * (k + i / 19),
            40 + depth * Math.sin((i * Math.PI) / 19),
            0.63,
          ),
        )
      );
    });
  const pendant = symbol(
    "pendant",
    path(
      "M0 0C-6 20 -28 27 -28 52A28 28 0 0 0 28 52C28 27 6 20 0 0",
      gold,
      ochre,
      2,
    ) +
      path(
        "M0 15C-7 30 -18 38 -18 51A18 18 0 0 0 18 51C18 38 7 30 0 15",
        emerald,
      ) +
      ellipse(-6, 48, 4, 9, "#84cb94") +
      pearl(0, 88),
  );
  const border = frame(27, gold, 6) + frame(38, ochre, 2);
  let art = "";
  switch (slug) {
    case "paithani-mor": {
      const motif = symbol(
        "lotus",
        path(
          "M0 19Q-34 15 -33 -13Q-9 -14 0 13Q9 -14 33 -13Q34 15 0 19",
          "#ff8e4c",
        ) + path("M0 16Q-24 -4 0 -28Q24 -4 0 16", "#e43257", cream),
      );
      const band =
        path("M0 0H1080V106H0Z", "#94203e") +
        line("M0 9H1080M0 99H1080", gold, 9) +
        repeat(15, (i) =>
          at(
            36 + i * 72,
            56,
            path("M-36 0L0 -35L36 0L0 35Z", "#14594d", gold, 3) +
              motif(0, 0, 0.8),
          ),
        ) +
        repeat(30, (i) => at(18 + i * 36, 107, path("M-18 0H18L0 29Z", gold)));
      const feather = symbol(
        "feather",
        path("M0 0Q-35 -86 0 -139Q35 -86 0 0", "#008876", gold, 3) +
          ellipse(0, -93, 14, 24, gold) +
          ellipse(0, -95, 10, 16, "#154486") +
          dot(0, -93, 5, "#40cfd2"),
      );
      const peacock =
        repeat(10, (i) => feather(-64, 18, 1.55 - i * 0.056, -108 + i * 11)) +
        path(
          "M-120 10C-75 -68 50 33 16 -47C-36 -154 39 -173 47 -113C67 -68 29 -48 39 -4C40 71 -88 76 -120 10",
          "#1270a5",
          gold,
          5,
        ) +
        path("M-121 17Q-55 -60 -11 20Q-56 59 -121 17", emerald, cream, 3) +
        repeat(4, (i) =>
          line(`M-94 ${9 + i * 4}q30 ${-30 + i * 10} 62 4`, gold, 3),
        ) +
        dot(28, -126, 6, cream) +
        dot(30, -126, 3, "#171534") +
        path("M45 -126L74 -110L48 -107Z", "#ff9d28") +
        repeat(3, (i) =>
          at(
            15,
            -149,
            line("M0 0V-30", cream) + dot(0, -30, 5, gold),
            1,
            -50 + 25 * i,
          ),
        );
      art =
        frame(15, gold, 19) +
        frame(38, "#eab555") +
        ends(band) +
        pair(at(389, 1400, peacock, 0.94)) +
        line("M73 1462H1007", gold, 5) +
        motif(540, 1412, 1.9) +
        motif(540, 186, 1.6) +
        pair(repeat(6, (i) => motif(58, 252 + i * 197, 0.68, 90)));
      break;
    }
    case "peshwai-wada": {
      const dark = "#51241a",
        wood = "#913f20";
      const arch =
        "M64 471V315Q63 181 174 194Q182 106 291 144Q333 64 420 104Q489 89 540 36Q591 89 660 104Q747 64 789 144Q898 106 906 194Q1017 181 1016 315V471";
      const hanging =
        repeat(8, (i) => pearl(0, i * 14, 0.8)) + at(0, 114, diya, 0.8);
      const column =
        path("M0 0H68V1620H0Z", dark) +
        line("M15 0V1620M54 0V1620", "#bd6b35", 7) +
        repeat(2, (i) =>
          at(
            0,
            305 + i * 967,
            path("M0 0H105L74 36H0Z", wood) + line("M0 7H101M0 27H81", gold, 4),
          ),
        );
      const window = symbol(
        "window",
        path("M-28 0V-68Q-26 -95 0 -105Q26 -95 28 -68V0Z", dark, "#efb76f", 3) +
          line("M-16 -3V-70M16 -3V-70M0 -3V-89", "#bb6a34", 4),
      );
      art =
        path(arch + "H1080V0H0V471Z", dark) +
        line(arch, wood, 36) +
        line(arch, gold, 5) +
        pair(column) +
        pair(at(178, 185, hanging)) +
        at(540, 112, hanging, 0.83) +
        pair(at(205, 63, flower(12, gold, ruby), 1.1)) +
        path("M0 1620V1434H1080V1620Z", wood) +
        path("M0 1437L59 1387H1021L1080 1437Z", "#ba4d28", dark, 6) +
        repeat(40, (i) => at(i * 27, 1434, line("M0 0L14 -44", "#e4925c", 5))) +
        repeat(12, (i) => window(50 + i * 89, 1562, 0.91)) +
        path("M386 1620V1370H694V1620", dark) +
        path("M347 1374L430 1319H650L733 1374Z", wood, dark, 8) +
        path(
          "M444 1620V1481Q444 1438 540 1404Q636 1438 636 1481V1620",
          wood,
          gold,
          7,
        ) +
        line("M540 1410V1620", dark, 8) +
        pair(
          repeat(9, (i) =>
            dot(464 + (i % 3) * 29, 1503 + Math.floor(i / 3) * 40, 5, gold),
          ),
        ) +
        pair(at(381, 1382, hanging, 0.85));
      break;
    }
    case "konkan-kinara": {
      const frond = symbol(
        "frond",
        path("M0 0Q120 -65 182 51Q104 4 0 0", "#26604b") +
          repeat(14, (i) =>
            at(
              12 * i,
              ((-38 + 5 * i) * i) / 7,
              path("M0 0l15 9l-21 49Z", "#367c5d"),
              1,
              10 - i * 3,
            ),
          ),
      );
      const palm =
        path("M-16 0Q-18 -228 64 -352L80 -355Q16 -216 14 0", "#724028") +
        line("M-5 -4Q-10 -224 70 -355", "#b6713e", 5) +
        repeat(7, (i) => frond(70, -349, i === 3 ? 0.69 : 1, -190 + i * 38)) +
        dot(58, -328, 14, "#9a551b") +
        dot(85, -326, 13, "#693921");
      const boat =
        path("M-102 0Q-66 48 65 33L121 -8Q21 10 -102 0", "#7a4029") +
        line("M0 0V-153", "#7a4029", 5) +
        path("M8 -151L9 -12L99 -20Z", "#c84427") +
        path("M-7 -127L-83 -11H-7Z", "#fffadc", "#e7a856", 2);
      art =
        dot(540, 134, 84, "#ffab66") +
        repeat(5, (i) =>
          at(
            329 + i * 98,
            110 + ((i * 37) % 75),
            line("M-23 -6Q-8 -11 0 3Q9 -10 23 -11", "#69472e", 4),
            0.9,
          ),
        ) +
        pair(repeat(3, (i) => frond(0, 12 + i * 10, 1.55 - i * 0.12, i * 28))) +
        path(
          "M0 1326Q189 1323 375 1410T774 1365Q922 1294 1080 1387V1620H0Z",
          "#98ac8c",
        ) +
        path("M0 1451H1080V1620H0Z", "#67bdb5") +
        repeat(26, (i) =>
          at(
            (i * 253) % 1060,
            1464 + ((i * 47) % 146),
            line("M0 0q50 -9 111 0", "#d6f2dc", 3),
          ),
        ) +
        at(656, 1465, boat, 1.1) +
        path(
          "M0 1457Q280 1422 535 1620H0M782 1620Q947 1457 1080 1432V1620",
          "#357660",
        ) +
        path("M151 1493V1381H362V1493Z", "#ffe1aa") +
        path("M114 1397L191 1322H336L399 1397Z", "#a83a25") +
        path("M206 1494V1421H253V1494M288 1424H332V1462H288Z", "#653121") +
        at(41, 1507, palm, 0.82) +
        at(1043, 1544, palm, 0.92, -18);
      break;
    }
    case "nath-mundavalya": {
      const garland = repeat(2, (k) =>
        repeat(29, (i) =>
          pearl(66 + 16 * i, 46 + k * 19 + 82 * Math.sin(i * 0.108), 1.06),
        ),
      );
      const nath =
        line(
          "M-15 -121C117 -150 155 57 32 93C-101 128 -172 -51 -49 -107",
          ochre,
          11,
        ) +
        line(
          "M-15 -121C117 -150 155 57 32 93C-101 128 -172 -51 -49 -107",
          gold,
          7,
        ) +
        repeat(10, (i) =>
          at(-102 + 2.8 * i * i, -12 + 22 * i - 1.1 * i * i, pearl(0, 0, 2)),
        ) +
        at(-75, 38, flower(7, gold), 1.8) +
        gem(-75, 38, 1.36) +
        gem(-112, -30, 0.9) +
        gem(-18, 83, 0.9) +
        pendant(-79, 74, 0.84) +
        dot(-10, -119, 11, gold);
      art =
        frame(28, "#d2987d", 2) +
        frame(36, "#fff", 5) +
        pair(
          garland +
            repeat(3, (k) =>
              repeat(20 - k * 4, (i) => pearl(63 + k * 19, 70 + 17 * i)),
            ) +
            repeat(3, (k) => pendant(63 + k * 19, 406 - k * 68, 0.61)) +
            line("M68 546V1390", "#cc9767", 2),
        ) +
        at(540, 73, flower(8, gold), 1.85) +
        gem(540, 73, 1.4) +
        pendant(540, 121, 0.91) +
        pair(
          repeat(21, (i) =>
            pearl(64 + i * 19, 1401 + 129 * Math.sin(i * 0.078)),
          ),
        ) +
        at(540, 1446, nath, 0.89, -19);
      break;
    }
    case "shahi-ambari": {
      const elephant =
        path(
          "M-120 37Q-122 -48 -46 -53H43Q71 -101 114 -69Q150 -53 138 1L157 45Q170 65 181 41Q189 80 151 79Q130 79 113 29L91 21L95 91H59L40 48L26 91H-7L-12 52H-66L-78 91H-114L-106 39Z",
          "#9290a4",
          gold,
          4,
        ) +
        path("M-98 -38Q-36 -80 48 -48V27Q-29 74 -98 29Z", "#cf3753", gold, 6) +
        path("M-70 -38H22V5Q-27 46 -70 5Z", "#08685e", gold, 4) +
        at(-23, -14, flower(10, gold, ruby), 0.81) +
        line(
          "M-113 -18Q-144 4 -141 58M-110 75H-79M-8 75H29M59 75H94",
          gold,
          7,
        ) +
        path("M45 -50Q101 -104 109 -8Q59 45 45 -50", "#8e3957", gold, 4) +
        dot(119, -30, 5, "#231425") +
        path("M119 4Q144 20 165 7Q149 39 119 15", cream) +
        path("M-96 -48V-70H50V-48Z", gold) +
        line("M-79 -66V-131H32V-66", gold, 6) +
        path(
          "M-102 -128Q-98 -142 -72 -151Q-45 -155 -23 -184Q-7 -155 27 -151Q54 -142 54 -128Z",
          "#b31e43",
          gold,
          5,
        ) +
        dot(-23, -184, 8, gold) +
        at(-24, -89, flower(8, gold, ruby), 0.72);
      art =
        border +
        pair(
          line(
            "M57 1208V298Q57 175 203 160Q263 69 380 113Q468 114 540 46",
            gold,
            5,
          ),
        ) +
        pair(repeat(8, (i) => pendant(85 + i * 61, 52, 0.52))) +
        at(540, 157, flower(16, gold), 1.85) +
        gem(540, 157, 1.15) +
        pair(at(267, 1421, elephant, 1.18)) +
        line("M43 1539H1037M43 1580H1037", gold, 4) +
        repeat(25, (i) => gem(60 + i * 40, 1559, 0.54)) +
        at(540, 1486, flower(12, gold, ruby), 1.64) +
        gem(540, 1486, 0.82);
      break;
    }
    case "rangoli-pantya": {
      const petal = symbol(
        "petal",
        path(
          "M0 0C-35 -39 -37 -82 0 -137C37 -82 35 -39 0 0",
          "#cc206a",
          cream,
          2,
        ) +
          path("M0 -24Q-28 -58 0 -106Q28 -58 0 -24", "#f88926") +
          dot(0, -72, 8, cream) +
          dot(0, -149, 5, cream),
      );
      const mandala = symbol(
        "mandala",
        repeat(16, (i) =>
          at(
            0,
            0,
            path(
              "M0 0Q-64 -95 0 -190Q64 -95 0 0",
              i % 2 ? "#038987" : "#33b6ac",
              cream,
              2,
            ) + dot(0, -164, 7, cream),
            1,
            22.5 * i,
          ),
        ) +
          repeat(16, (i) => petal(0, 0, 1, i * 22.5 + 11.25)) +
          dot(0, 0, 66, "#42145c") +
          at(0, 0, flower(12, "#ffca41", "#f47835"), 1.94),
      );
      art =
        frame(31, "#de8957", 2) +
        ends(
          mandala(540, 0, 1.37) +
            pair(
              mandala(0, 0, 1.52) +
                repeat(15, (i) =>
                  dot(
                    64,
                    308 + 33 * i,
                    i % 3 ? 3 : 6,
                    i % 3 ? cream : "#ff9361",
                  ),
                ),
            ),
        ) +
        pair(
          lamp(68, 810, 1.04) + lamp(236, 157, 0.98) + lamp(236, 1463, 0.98),
        );
      break;
    }
    case "sahyadri-gad": {
      const tower = symbol(
        "tower",
        path(
          "M-52 0L-44 -126L-33 -132L-24 -127V-111H-9V-127L0 -134L10 -127V-111H26V-127L35 -132L46 -126L55 0Z",
          "#623a2a",
        ) +
          path("M-22 0V-102H41V0Z", "#784731") +
          line("M-44 -100H45M-45 -94H46", "#c28343", 3) +
          repeat(4, (i) =>
            at(i * 20 - 29, -82, path("M-3 0H3V21H-3Z", "#36251e")),
          ),
      );
      const clouds = symbol(
        "cloud",
        line("M-143 0H146M-113 -14H46M-156 16H-24", "#f4be70", 5),
      );
      art =
        dot(540, 138, 91, "#f69036") +
        clouds(367, 130) +
        clouds(718, 175) +
        pair(
          repeat(3, (i) =>
            at(
              96 + i * 70,
              72 + 26 * (i % 2),
              line("M-26 -8Q-16 -11 0 6Q18 -12 33 -5", "#593229", 5),
            ),
          ),
        ) +
        path(
          "M0 1137L90 1212L246 1245L370 1382L520 1340L650 1384L966 1173L1080 1140V1620H0Z",
          "#dfac6a",
        ) +
        path(
          "M0 1260L130 1304L334 1412L756 1444L1033 1295L1080 1266V1620H0Z",
          "#a37348",
        ) +
        path(
          "M0 1562L107 1512L241 1491L278 1451L755 1449L837 1501L990 1519L1080 1566V1620H0Z",
          "#514633",
        ) +
        path("M264 1480V1379H816V1480Z", "#75442b") +
        repeat(17, (i) =>
          at(284 + i * 32, 1380, path("M-11 0V-13L0 -20L11 -13V0Z", "#75442b")),
        ) +
        at(544, 1331, flag, 1.1) +
        path("M455 1478V1339Q540 1294 625 1339V1478Z", "#512f26") +
        path(
          "M496 1478V1405Q496 1383 540 1363Q584 1383 584 1405V1478Z",
          "#fbc682",
          "#bc7d40",
          6,
        ) +
        pair(tower(284, 1485, 0.97) + tower(432, 1481, 1.23)) +
        path(
          "M0 1557Q186 1470 350 1534L504 1620H0M1080 1493Q855 1461 547 1620H1080",
          "#283f38",
        );
      break;
    }
    case "mandir-deepmal": {
      const bell = symbol(
        "bell",
        line("M0 -96V0", ochre, 4) +
          dot(0, -4, 9, gold) +
          dot(0, 65, 11, ochre) +
          path("M-46 64C-8 45 -44 10 0 0C44 10 8 45 46 64Z", gold, ochre, 3) +
          line("M-39 55H39M-27 37H27", ochre, 4),
      );
      const deepmal = symbol(
        "deepmal",
        path("M-39 0L-6 -301H6L39 0Z", "#4c3930") +
          repeat(7, (i) =>
            at(
              0,
              -28 - i * 40,
              path("M-70 0H70L45 14H-45Z", "#6b4432") +
                at(-49, -7, diya, 0.51) +
                at(49, -7, diya, 0.51),
              1 - i * 0.075,
            ),
          ) +
          at(0, -302, flame, 0.65) +
          path("M-60 -14H60L72 0H-72Z", "#443126"),
      );
      const shrine = symbol(
        "shrine",
        path("M-98 0V-147H98V0Z", "#a54c27") +
          repeat(6, (i) =>
            at(
              0,
              -131 - 25 * i,
              path("M-131 0L-92 -36H92L131 0Z", "#e3903b", "#833520", 5) +
                line("M-98 -10H98", cream, 3),
              1 - i * 0.139,
            ),
          ) +
          path("M-18 -268L0 -314L18 -268", ochre) +
          dot(0, -278, 13, gold) +
          path(
            "M-47 0V-74Q-47 -99 0 -116Q47 -99 47 -74V0Z",
            "#582225",
            gold,
            6,
          ) +
          at(0, -36, diya, 0.79),
      );
      art =
        border +
        pair(repeat(6, (i) => bell(96 + 77 * i, 220 - i * 29, 0.86))) +
        bell(540, 119, 1.27) +
        line("M36 1555H1044", ochre, 8) +
        line("M36 1573H1044", ochre, 4) +
        pair(deepmal(116, 1550, 1.35) + shrine(326, 1550, 0.62)) +
        at(542, 1238, flag, 0.57) +
        shrine(540, 1550, 1.04);
      break;
    }
    case "halad-kalash": {
      const kalash =
        path("M0 -52Q-102 -166 0 -228Q85 -159 0 -52", "#965229") +
        path("M-6 -209Q-65 -144 -8 -90Q-36 -164 -6 -209", "#c88437") +
        repeat(7, (i) => mango(0, -93, 1.21, 94 + 29 * i)) +
        path(
          "M-48 -98H48Q35 -66 70 -38Q110 9 44 49H-44Q-110 9 -70 -38Q-35 -66 -48 -98",
          gold,
          ochre,
          5,
        ) +
        ellipse(0, -92, 55, 10, gold) +
        line("M-80 -15Q0 7 80 -15M-75 20Q0 41 75 20", "#b5281a", 7) +
        bloom(0, -22, 0.98);
      art =
        frame(22, "#de7921", 5) +
        toran(4, 82) +
        pair(
          repeat(3, (i) =>
            repeat(14 - i * 3, (j) => bloom(40 + i * 37, 25 + j * 30, 0.68)),
          ),
        ) +
        pair(
          repeat(5, (i) => mango(20, 1589, 2.28, 194 + i * 18)) +
            repeat(7, (i) =>
              bloom(48 + i * 57, 1526 + 25 * Math.cos(i * 2), 1.19),
            ),
        ) +
        at(540, 1504, kalash, 1.05) +
        pair(lamp(350, 1430, 1.13)) +
        repeat(30, (i) => bloom(18 + 36 * i, 1600, 0.86));
      break;
    }
    case "puneri-pagdi": {
      const folds = repeat(12, (i) =>
        at(
          -125 + i * 16,
          1,
          path(
            "M0 -42Q40 -16 65 48L78 47Q52 -23 13 -45Z",
            "#ea4c2a",
            "#89192e",
            2,
          ),
        ),
      );
      const pagdi =
        path(
          "M-157 37Q-190 -49 -112 -62Q-83 -104 -19 -80Q101 -103 142 -44Q184 -12 145 39Q9 77 -157 37",
          "#b81b32",
          "#84162b",
          6,
        ) +
        folds +
        path(
          "M-154 30C-82 82 57 -39 161 -22L155 33Q-19 101 -154 41Z",
          "#bd1632",
          "#86172a",
          3,
        ) +
        line("M-136 43Q-4 65 151 -10M-113 57Q14 69 143 19", gold, 4) +
        at(
          94,
          -59,
          path("M0 0Q-56 -26 -32 -64Q16 -46 0 0", gold) +
            line("M0 0Q-10 -40 -33 -64", ochre, 3),
          0.83,
        ) +
        gem(90, -45, 1.1);
      const tutari =
        path(
          "M0 0C310 -111 391 2 301 59Q229 100 133 52L68 102Q301 197 382 52Q456 -103 178 -62Q71 -46 0 -9Z",
          gold,
          "#9c5922",
          4,
        ) +
        path("M151 41L62 109L41 61L101 17Z", gold, ochre, 4) +
        path("M102 16Q106 51 47 69Q21 28 102 16Z", "#72321d", ochre, 5) +
        line(
          "M210 76L201 127M269 78L274 116M328 32L358 78M319 -45L310 -12M38 -22L44 -7",
          ochre,
          8,
        );
      art =
        frame(30, ruby, 5) +
        frame(41, ochre, 2) +
        at(540, 169, pagdi, 1.11) +
        pair(at(76, 1380, tutari, 1.15, 6)) +
        pair(
          line("M61 1302V211Q161 211 161 94H310", ochre, 4) +
            at(114, 142, flower(9, ruby), 0.95),
        ) +
        at(540, 1530, flower(12, ruby), 1.65) +
        gem(540, 1530, 1.12);
      break;
    }
    case "kolhapuri-saaj": {
      const coin = symbol(
        "coin",
        dot(0, 0, 22, ochre) +
          dot(0, 0, 20, gold) +
          dot(0, 0, 14, ochre) +
          at(0, 0, flower(8, gold, ruby), 0.43),
      );
      const jewel = symbol(
        "saaj",
        path("M0 0Q-15 17 -29 30Q-13 59 0 68Q13 59 29 30Z", gold, ochre, 2) +
          gem(0, 32, 0.64) +
          pearl(0, 69, 0.72),
      );
      const necklace = pair(
        repeat(22, (i) =>
          coin(36 + 23 * i, 37 + 105 * Math.sin(i * 0.071), 0.65),
        ) +
          repeat(10, (i) =>
            jewel(
              56 + 46 * i,
              51 + 104 * Math.sin(i * 0.148),
              0.83,
              -19 + i * 2,
            ),
          ),
      );
      art =
        frame(27, gold, 5) +
        frame(41, "#cf9243", 2) +
        necklace +
        at(540, 159, flower(12, gold, ruby), 2.26) +
        coin(540, 157, 1.94) +
        pendant(540, 201, 0.66) +
        pair(repeat(9, (i) => coin(62, 257 + 137 * i, 0.61))) +
        pair(
          line("M40 1380Q248 1585 540 1498", gold, 4) +
            repeat(20, (i) =>
              coin(56 + 24 * i, 1393 + 119 * Math.sin(i * 0.105), 0.7),
            ),
        ) +
        gem(540, 1498, 1.32) +
        pendant(540, 1526, 0.65);
      break;
    }
    case "khan-kath": {
      const diamond = symbol(
        "weave",
        path("M-36 0L0 -43L36 0L0 43Z", "#d03259", gold, 4) +
          path("M-19 0L0 -24L19 0L0 24Z", "#52204e", cream, 3) +
          dot(0, 0, 6, gold),
      );
      art =
        frame(18, "#55204b", 34) +
        frame(39, ochre, 4) +
        ends(
          path("M0 0H1080V125H0Z", "#55204b") +
            line("M0 12H1080M0 117H1080", gold, 8) +
            repeat(15, (i) => diamond(36 + i * 72, 64)) +
            repeat(30, (i) =>
              at(
                36 * i,
                124,
                path("M0 0H36L18 56Z", "#cb2557") +
                  path("M5 0H31L18 36Z", gold),
              ),
            ) +
            pair(repeat(8, (i) => diamond(31, 180 + i * 81, 0.73))),
        ) +
        pair(diamond(31, 810, 0.72)) +
        at(540, 174, flower(8, ruby), 1.13);
      break;
    }
    default: {
      const missing: never = slug;
      throw new Error("Unknown frame " + missing);
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1620" viewBox="0 0 1080 1620" stroke-linecap="round" stroke-linejoin="round"><defs>${defs}</defs><rect width="1080" height="1620" fill="${bg}"/>${art}</svg>`;
}
