// All ornaments are drawn in the 1080 × 1620 invitation coordinate system.
// Keep the middle band free so the renderer can stretch it for different paper sizes.
const repeat = (n: number, f: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => f(i)).join("");
const g = (x: number, y: number, s: string, r = 0, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})">${s}</g>`;
const mirror = (s: string) =>
  s + `<g transform="translate(1080 0) scale(-1 1)">${s}</g>`;
const flip = (s: string) =>
  `<g transform="translate(0 1620) scale(1 -1)">${s}</g>`;
const p = (d: string, c: string, stroke = "none", w = 2) =>
  `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const line = (d: string, c: string, w = 2) => p(d, "none", c, w);
const oval = (
  x: number,
  y: number,
  r: number,
  h: number,
  c: string,
  b = "none",
  w = 2,
) =>
  // Paths give both Skia's SVG renderer and browsers the same gradient bounds.
  p(
    `M${x - r} ${y}a${r} ${h} 0 1 0 ${2 * r} 0a${r} ${h} 0 1 0 ${-2 * r} 0Z`,
    c,
    b,
    w,
  );
const dot = (x: number, y: number, r: number, c: string) => oval(x, y, r, r, c);
const sun = (n: number, s: string) =>
  repeat(n, (i) => g(0, 0, s, (360 * i) / n));
const ref = (id: string) => `<use xlink:href="#${id}"/>`;
const gold = "url(#gold)",
  honey = "#cf8c31",
  cream = "#fff3be",
  dark = "#632338";
const grad = (name: string, colors: string[]) =>
  `<linearGradient id="${name}" x1="0" y1="0" x2="1" y2="0.35">${colors.map((c, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient>`;
const gem =
  p("M0 -47Q-63 23 0 42Q63 23 0 -47", gold, "#fff2ac", 3) +
  p("M0 -30Q-42 17 0 30Q42 17 0 -30", "url(#ruby)", dark, 3) +
  oval(-7, 4, 4, 9, "#ffccd1");
function jewels(video: boolean) {
  const beads = repeat(36, (i) => {
    const u = i / 36;
    return g(540 * u, 25 + 139 * u * (2 - u), ref("pearl"), 0, 1.05);
  });
  const chains = mirror(
    line("M30 18 Q275 268 540 73M0 24Q270 291 540 83", gold, 5) +
      repeat(9, (i) =>
        g(
          46 + i * 54,
          38 + Math.sin(((i + 0.6) / 10) * Math.PI) * 102 + i * 7,
          gem,
          0,
          0.66,
        ),
      ) +
      beads,
  );
  const pendant = g(
    540,
    164,
    sun(14, g(0, -47, ref("petal"))) +
      oval(0, 0, 55, 55, dark, gold, 7) +
      gem +
      g(0, 82, ref("pearl"), 0, 1.7),
  );
  const ribbon =
    p("M14 1490H1066V1605H14Z", video ? "#781d48" : "#38102a", gold, 6) +
    repeat(18, (i) =>
      g(
        45 + i * 58.2,
        1547,
        p("M0 -45L27 0L0 45L-27 0Z", gold) +
          p("M0 -30L17 0L0 30L-17 0Z", "#155456") +
          dot(0, 0, 7, cream),
      ),
    );
  if (!video)
    return (
      chains +
      pendant +
      ribbon +
      mirror(
        line("M61 1470V287Q61 136 193 136", gold, 4) +
          line("M71 1470V287Q71 148 193 148", honey, 2) +
          g(73, 285, gem),
      )
    );
  const feather =
    p("M0 0C-68 -77 -35 -125 0 -146C35 -125 68 -77 0 0", "#14968c", gold, 4) +
    oval(0, -83, 24, 31, gold) +
    oval(0, -80, 17, 23, "#133765") +
    dot(0, -76, 9, "#41bdd1") +
    line("M0 -5V-46", cream);
  const bird =
    repeat(9, (i) => g(-30, -25, ref("feather"), -112 + i * 17, 1.1)) +
    p(
      "M-80 -13Q-36 -73 27 -72C117 -64 42 -191 105 -195C141 -197 150 -146 113 -144Q90 -147 107 -103C158 -12 43 25 -80 -13",
      "#196ea4",
      gold,
      5,
    ) +
    p("M139 -175L169 -163L137 -161Z", gold) +
    dot(119, -176, 6, cream) +
    dot(120, -176, 3, dark) +
    repeat(
      3,
      (i) =>
        line(`M106 -193l${-20 + i * 15} -23`, cream, 3) +
        dot(86 + i * 15, -216, 5, gold),
    ) +
    p("M-82 -11Q-21 -69 47 -50Q28 2 -82 -11", gold) +
    line("M-69 -13L18 -35", "#447551", 5);
  return (
    `<defs><g id="feather">${feather}</g></defs>` +
    ribbon +
    mirror(
      g(245, 1464, bird) +
        line("M55 1209V91H539", gold, 4) +
        repeat(8, (i) => g(74 + i * 61, 77, gem, 0, 0.72)),
    ) +
    g(540, 1443, ref("lotus"), 0, 0.95)
  );
}
function rings(video: boolean) {
  const c = video ? cream : "#b76d59";
  const arch = mirror(
    line(
      "M65 1426V330Q65 110 293 113Q421 122 540 35M78 1452V336Q78 132 286 129Q419 142 540 54",
      c,
      3,
    ),
  );
  const pair = repeat(2, (i) =>
    g(
      495 + 90 * i,
      153,
      oval(0, 0, 75, 75, "none", "#a56731", 19) +
        oval(0, 0, 75, 75, "none", gold, 14) +
        p("M-28 -94L-17 -109H17L28 -94L0 -69Z", "#dbf6f8", honey, 3) +
        p("M-26 -94H26L0 -71Z", "#99c9db") +
        p("M-10 -94L0 -109L10 -94L0 -71Z", "#fff"),
      i ? 28 : -28,
    ),
  );
  const spray = repeat(
    7,
    (i) =>
      g(38 + i * 76, 1560 + 20 * Math.cos(i), ref("leaf"), -70 + i * 23, 1.25) +
      g(
        18 + i * 67,
        1572 + 12 * Math.sin(i),
        ref("jasmine"),
        i * 31,
        1.6 - i * 0.119,
      ),
  );
  const hanging = repeat(4, (i) =>
    g(
      47 + i * 74,
      0,
      line("M0 0V" + (337 - i * 65), c) +
        repeat(6 - i, (k) =>
          g(0, 50 + k * 32 - i * 8, ref("jasmine"), k * 16, 0.58),
        ) +
        g(0, 337 - i * 65, ref("pearl"), 0, 1.7),
    ),
  );
  return (
    arch +
    pair +
    mirror(
      video
        ? g(34, 1614, ref("wheel"), 0, 1.6) + g(25, 16, ref("wheel"), 0, 1.1)
        : spray + hanging,
    ) +
    g(540, 1553, sun(10, g(0, -31, ref("petal"))) + dot(0, 0, 18, gold))
  );
}
function haldi(video: boolean) {
  const champa =
    sun(
      5,
      p("M0 0C-74 -38 4 -87 18 -60Q43 -21 0 0", "url(#ivory)", "#e3a745", 1.4) +
        p("M0 0Q-32 -28 -8 -54Q-13 -20 0 0", "#ffd249"),
    ) + dot(0, 0, 9, "#ff9613");
  const vine = mirror(
    repeat(9, (i) =>
      g(
        20 + i * 57,
        14,
        ref("leaf"),
        155 + 42 * Math.sin(i * 3),
        1.25 + 0.4 * Math.cos(i),
      ),
    ) +
      repeat(6, (i) =>
        g(
          40 + i * 91,
          80 + 46 * Math.cos(i),
          ref("champa"),
          i * 27,
          1 - i * 0.07,
        ),
      ),
  );
  const bottom = mirror(
    g(24, 1601, ref("leaf"), 19, 2.2) +
      g(27, 1592, ref("leaf"), 55, 2) +
      g(84, 1545, ref("champa"), -30, 1.16) +
      g(182, 1572, ref("champa"), 30, 0.86),
  );
  const stool =
    p("M284 1490H796L865 1558H215Z", "#a93218", honey, 5) +
    p("M215 1558H865V1599H215Z", "#842427", honey, 4) +
    repeat(15, (i) => dot(247 + 42 * i, 1578, 8, cream));
  const bowl =
    p("M369 1408Q378 1536 540 1532Q702 1536 711 1408Z", gold, "#bc681e", 4) +
    oval(540, 1408, 171, 32, gold, honey, 3) +
    p(
      "M391 1409Q465 1379 540 1323Q585 1367 689 1409Q545 1445 391 1409",
      "#f6a400",
      "#df7e00",
      3,
    ) +
    line("M401 1460Q522 1510 679 1460", "#ac5515", 7) +
    repeat(22, (i) =>
      dot(499 + ((i * 23) % 85), 1363 + ((i * 13) % 48), 4, "#ffce22"),
    );
  return (
    `<defs><g id="champa">${champa}</g></defs>` +
    vine +
    bottom +
    (video
      ? flip(vine) +
        mirror(
          repeat(4, (i) =>
            g(
              39 + i * 79,
              1550 - 43 * i,
              ref("champa"),
              i * 25,
              0.9 - 0.15 * i,
            ),
          ),
        )
      : stool + bowl + mirror(g(326, 1510, ref("champa"), 5, 0.78)))
  );
}
function mehendi(video: boolean) {
  const color = video ? "#edbd79" : "#9f4024";
  const paisley =
    p(
      "M0 0C-88 -34 -77 -154 74 -177Q149 -190 137 -247C232 -93 121 61 0 0",
      video ? "#205543" : "#bf5032",
      color,
      5,
    ) +
    line(
      "M3 -13C-71 -37 -43 -147 76 -159Q121 -163 145 -202Q175 -123 116 -47Q60 16 3 -13",
      cream,
      3,
    ) +
    g(26, -83, ref("wheel"), 0, 0.44) +
    g(99, -122, ref("wheel"), 0, 0.2) +
    repeat(16, (i) =>
      dot(
        22 + 122 * Math.cos(i * 0.09),
        -177 + 144 * Math.sin(i * 0.09),
        3,
        cream,
      ),
    );
  const corners = mirror(
    g(57, 305, ref("paisley"), -5, 1.1) +
      g(18, 0, ref("wheel"), 0, 1.02) +
      repeat(7, (i) =>
        g(220 + i * 44, 61 + 21 * Math.sin(i), ref("wheel"), 0, 0.155),
      ),
  );
  const crown = g(540, -15, ref("wheel"), 0, video ? 1.42 : 1.68);
  return (
    `<defs><g id="paisley">${paisley}</g></defs>` +
    corners +
    flip(corners) +
    crown +
    flip(crown) +
    mirror(
      repeat(42, (i) =>
        g(
          56,
          347 + i * 22,
          dot(0, 0, 4, color) + g(19, 0, ref("petal"), 90, 0.45),
        ),
      ),
    )
  );
}
function sangeet(video: boolean) {
  const lights = mirror(
    repeat(
      2,
      (k) =>
        line(
          `M0 ${20 + 44 * k}Q280 ${260 + 44 * k} 540 ${30 + 44 * k}`,
          honey,
          3,
        ) +
        repeat(17, (i) => {
          const u = i / 17;
          return dot(
            540 * u,
            22 + 44 * k + 462 * u * (1 - u) + 10 * u,
            7,
            cream,
          );
        }),
    ),
  );
  const drum =
    p("M-100 -99Q-134 -5 -74 104H74Q134 -5 100 -99Z", gold, "#8a341c", 4) +
    oval(0, 94, 79, 20, "#cb642e", cream) +
    repeat(9, (i) =>
      line(
        `M${-96 + i * 22} -95L${-72 + i * 16} 93L${-74 + i * 22} -95`,
        "#8c4021",
        4,
      ),
    ) +
    oval(0, -98, 105, 36, "#ffce8b", cream, 5) +
    oval(0, -98, 70, 25, "#fff4c9") +
    oval(0, -99, 40, 15, "#25132d") +
    line("M-102 47Q0 77 102 47", cream, 9);
  const dhol =
    p("M-207 -71Q0 -138 213 -82V81Q0 136 -207 75Z", "#b53243", gold, 6) +
    repeat(10, (i) => line(`M${-203 + i * 40} -80l20 168l20 -168`, cream, 4)) +
    oval(-202, 0, 32, 83, gold) +
    oval(205, 0, 46, 89, "#ffc96d", cream, 5) +
    oval(209, 0, 32, 71, "#fff6db") +
    oval(218, 0, 13, 34, "#672237");
  return (
    lights +
    mirror(
      line("M62 1500V325Q62 190 185 190Q207 79 389 90Q492 77 540 32", gold, 6) +
        repeat(5, (i) =>
          g(48 + i * 44, 1542, ref("petal"), -32 + i * 12, 1.4 + i * 0.23),
        ),
    ) +
    (video
      ? g(419, 1469, drum, 10, 0.89) + g(630, 1430, drum, -5, 1.1)
      : g(530, 1431, dhol, -13, 1.16)) +
    line("M44 1584H1036", gold, 5)
  );
}
function lake(video: boolean) {
  const wave = repeat(4, (i) =>
    p(
      `M0 ${1411 + i * 48}q128 -40 270 0t270 0t270 0t270 0V1620H0Z`,
      (video
        ? ["#194866", "#195a73", "#20617b", "#133755"]
        : ["#b7e4e6", "#89d1d4", "#53b3bf", "#318ba7"])[i],
    ),
  );
  const bird = p(
    "M0 0Q-27 -18 -41 -6Q-12 -7 0 12Q8 -6 40 -13Q18 -18 0 0",
    "#377681",
  );
  const egret =
    line("M0 0L-13 105M37 3L46 106", "#783a22", 5) +
    p(
      "M-91 3Q-45 -70 26 -53C86 -40 15 -174 83 -186Q131 -177 113 -151Q93 -137 90 -156C66 -102 156 -29 69 1Q41 22 -91 3",
      "#fffcee",
      "#abc7b9",
      3,
    ) +
    p("M113 -165L178 -150L112 -153Z", "#e49820") +
    dot(100, -170, 4, dark) +
    p("M-84 0Q-37 -50 52 -31Q-14 12 -84 0", "#e8ebdb");
  const sky = video
    ? dot(540, 102, 65, cream) +
      dot(565, 85, 57, "#0e314a") +
      repeat(73, (i) =>
        dot(41 + ((i * 281) % 981), 38 + ((i * 97) % 139), (i % 3) + 1, cream),
      )
    : dot(538, 88, 53, "#f6bb78") +
      g(385, 113, bird, 9) +
      g(705, 72, bird, -9, 0.8) +
      g(791, 108, bird, -26, 0.64);
  return (
    sky +
    wave +
    mirror(
      g(130, 1515, ref("lotus"), 0, 1.08) +
        g(297, 1587, ref("lotus"), -8, 0.65) +
        (video ? "" : g(246, 1424, egret, 0, 0.84)),
    ) +
    repeat(13, (i) =>
      line(
        `M${404 + ((i * 71) % 193)} ${1440 + i * 12}h${53 + ((i * 41) % 80)}`,
        cream,
        2,
      ),
    )
  );
}
export function setFrame(id: number, bg: string) {
  const video = id >= 62;
  const scene = [jewels, rings, haldi, mehendi, sangeet, lake][(id - 56) % 6](
    video,
  );
  const petal =
    p("M0 0Q-30 -18 0 -52Q30 -18 0 0", gold, cream) +
    p("M0 -6Q-13 -19 0 -37Q13 -19 0 -6", dark);
  const wheel =
    sun(24, g(0, -83, ref("petal"), 0, 1.08) + dot(0, -152, 5, gold)) +
    sun(14, g(0, -38, ref("petal"), 0, 0.93)) +
    oval(0, 0, 88, 88, "none", cream, 3) +
    sun(8, g(0, 0, ref("petal"), 0, 0.7)) +
    dot(0, 0, 11, gold);
  const lotus =
    oval(0, 0, 134, 26, "#3a957b", cream) +
    repeat(7, (i) =>
      g(
        0,
        -8,
        p("M0 0Q-56 -54 0 -119Q56 -54 0 0", "url(#pink)", "#ffe0de", 3),
        -75 + i * 25,
        1 - Math.abs(i - 3) * 0.06,
      ),
    ) +
    p("M-93 -45Q0 44 93 -45Q0 -13 -93 -45", "#ba3160");
  const defs =
    grad("gold", ["#b36529", "#ffcf69", "#fff2bd", "#db8a2f", "#ffe18e"]) +
    grad("ruby", ["#8f103b", "#ff5076", "#9c003d"]) +
    grad("ivory", ["#fff5ce", "#ffffff", "#ffd47f"]) +
    grad("pink", ["#f59cb2", "#fff5ea", "#e84a7a"]) +
    `<g id="petal">${petal}</g><g id="wheel">${wheel}</g><g id="pearl">${oval(0, 0, 8, 8, "url(#ivory)", honey, 1)}</g><g id="lotus">${lotus}</g><g id="leaf">${p("M0 0Q-55 -55 0 -171Q42 -75 0 0", "#43814b") + p("M0 0V-171Q46 -72 0 0", "#23563b") + line("M0 0V-144", "#d9c45e", 3)}</g><g id="jasmine">${sun(8, oval(0, -20, 13, 23, "url(#ivory)", "#ecbd97", 1)) + dot(0, 0, 9, gold)}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1620" viewBox="0 0 1080 1620"><defs>${defs}</defs><rect width="1080" height="1620" fill="${bg}"/>${scene}<rect x="17" y="17" width="1046" height="1586" rx="14" stroke="${gold}" fill="none" stroke-width="5"/><rect x="30" y="30" width="1020" height="1560" rx="9" stroke="${honey}" fill="none" stroke-width="2"/></svg>`;
}
