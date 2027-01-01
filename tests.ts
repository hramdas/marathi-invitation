import {
  eventIds,
  occasionArt,
  occasionDesign,
  occasionDesigns,
  supports,
} from "./src/occasions";
import { existsSync, readFileSync } from "node:fs";
import { filmIds, setting } from "./src/stories";
import { scenes } from "./src/scenes";
import { sets, setIds, companion } from "./src/sets";
import { animatedIds } from "./src/animated";
import { motion } from "./src/motion";
import { audit, phonetic, remaining } from "./src/helpers";
import { groups, optionsFor } from "./src/phrases";
import { variant, formats, safeFile, message, guestRows } from "./src/batch";
import { dimensions } from "./src/draw";
import { joinsMarathi } from "./src/typography";
import { strict as assert } from "node:assert";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { stationery } from "./art";
import { maharashtraIds, maharashtra } from "./src/maharashtra";
import { fonts } from "./artwork";
import {
  sample,
  samplePhotosFor,
  templates,
  sizes,
  categories,
  validMap,
  digits,
  dateText,
  timeText,
} from "./src/data";
import { ganeshSource } from "./src/render";
import { galleryPhotos, portraitOrder } from "./src/portraits";
import { layout, textOf, rows, paint } from "./src/draw";
fonts();
const ctx = createCanvas(1080, 1620).getContext(
  "2d",
) as unknown as CanvasRenderingContext2D;
for (const family of ["SerifDev", "SansDev", "Tiro"]) {
  for (const weight of family === "Tiro" ? [400] : [400, 600, 700]) {
    ctx.font = weight + " 48px " + family;
    assert(
      joinsMarathi((text) => ctx.measureText(text).width),
      ctx.font + " must join Marathi consonants",
    );
  }
}
assert(!joinsMarathi(() => 120));
assert.equal(digits("१२३ 45", true), "123 45");
assert.match(dateText("2027-02-14"), /^रविवार/);
assert.match(dateText("2027-02-15"), /^सोमवार/);
assert.match(timeText("19:00"), /संध्याकाळी 7/);
assert(validMap("https://maps.app.goo.gl/example"));
assert(!validMap("javascript:alert(1)"));
assert(!validMap("https://www.google.com.example.org/"));
assert.equal(templates.length, 123);
assert.equal(eventIds.length, categories.length);
assert.equal(new Set(eventIds.flat()).size, templates.length);
for (const [cat, ids] of eventIds.entries()) {
  assert.equal(ids[0], sample(cat).id);
  assert(ids.some((id) => occasionDesign(id)?.cat === cat));
  for (const id of ids) {
    assert(templates[id]);
    const other = companion(id);
    if (other !== undefined) assert(supports(cat, other));
    if (cat >= 4) {
      assert(!filmIds.includes(id) && !templates[id].portrait);
      assert.doesNotMatch(
        textOf(sample(cat, id)),
        /आदित्य|सायली|शुभविवाह|विवाहस्थळ|वधू|उभयता/,
      );
    }
  }
}
for (const card of occasionDesigns) {
  assert.equal(templates[card.id], card);
  assert(supports(card.cat, card.id));
  assert.deepEqual(
    eventIds.flatMap((ids, i) => (ids.includes(card.id) ? [i] : [])),
    [card.cat],
  );
}
// SVG backgrounds must reach both the actual gallery renderer and the canvas export.
for (const [id, cat] of [
  [107, 4],
  [108, 7],
  [109, 6],
  [110, 5],
  [111, 1],
  [112, 9],
  [113, 8],
  [114, 2],
  [115, 3],
  [116, 0],
  [117, 7],
  [118, 6],
  [119, 5],
  [120, 4],
  [121, 1],
  [122, 9],
]) {
  assert(supports(cat, id));
  assert(!supports(cat === 0 ? 7 : 0, id));
  const path = "public/" + occasionArt(id);
  const source = readFileSync(path, "utf8");
  assert.match(source, /viewBox="0 0 1080 1620"/);
  assert.doesNotMatch(source, /<script|<image|(?:xlink:)?href="(?!#)|url\((?!#)/i);
  const paper = await loadImage(path);
  assert.equal(paper.width, 1080);
  assert.equal(paper.height, 1620);
  const d = sample(cat, id);
  const [width, height] = dimensions(d);
  const canvas = createCanvas(width, height);
  const g = canvas.getContext("2d") as unknown as CanvasRenderingContext2D;
  const plan = layout(g, d);
  assert.equal(plan.pages.length, 1);
  paint(g, d, { paper: paper as unknown as CanvasImageSource }, plan, 0, false);
  const { data } = g.getImageData(
    Math.floor(width / 4),
    Math.floor(height * 0.82),
    Math.floor(width / 2),
    Math.floor(height * 0.13),
  );
  const colors = new Set<number>();
  for (let i = 0; i < data.length && colors.size < 20; i += 4)
    colors.add((data[i] << 16) | (data[i + 1] << 8) | data[i + 2]);
  assert(colors.size >= 20, occasionArt(id) + " ornament rendered");
}
assert(!supports(7, 0) && !supports(5, 68) && !supports(0, 89));
assert(supports(5, 8) && supports(7, 8));

assert.equal(new Set(setIds).size, 12);
assert.equal(animatedIds.length, 31);
for (const [image, video] of sets) {
  assert.equal(companion(image), video);
  assert.equal(companion(video), image);
  assert(!animatedIds.includes(image) && animatedIds.includes(video));
  assert.equal(
    templates[image].portrait?.frame,
    templates[video].portrait?.frame,
  );
  assert.equal(sample(0, image).heading, sample(0, video).heading);
  assert.notEqual(stationery(image), stationery(video));
  for (const id of [image, video]) {
    assert(!/NaN|undefined|<script|href="(?!#)/.test(stationery(id)));
    for (let size = 0; size < sizes.length; size++)
      assert.equal(layout(ctx, { ...sample(0, id), size }).pages.length, 1);
  }
}
for (const id of filmIds) {
  const d = sample(0, id),
    timeline = scenes(d);
  assert.equal(timeline.length, 8);
  assert.equal(timeline[0].image, setting(id).couple);
  assert.equal(timeline.find((s) => s.slot === "family")?.inset, "ganesh");
  assert.deepEqual(
    timeline
      .filter((s) => s.slot.startsWith("event-"))
      .slice(0, 3)
      .map((s) => s.image),
    ["haldi", "mehendi", "sangeet"],
  );
  assert.equal(
    timeline.find((s) => s.slot === "wedding")?.image,
    setting(id).venue,
  );
  assert.equal(
    timeline.filter((s) => s.slot.startsWith("event-")).at(-1)?.title,
    "स्वागत समारंभ",
  );
  assert.equal(scenes({ ...d, cover: true }).length, 2);
  assert.equal(scenes({ ...d, events: [] }).length, 4);
  const edited = {
    ...d,
    events: [
      {
        name: "Mehndi",
        date: "2028-03-26",
        time: "11:00",
        place: "Test venue",
      },
    ],
    photos: galleryPhotos("/"),
    qr: true,
    map: "https://maps.google.com/",
    western: true,
  };
  const custom = scenes(edited);
  assert.equal(
    custom.some((s) => s.inset === "photos"),
    id < 77,
  );
  const event = custom.find((s) => s.slot === "event-0")!;
  assert.equal(event.image, "mehendi");
  assert(event.rows.some(([v]) => v.includes("2028")));
  assert.equal(custom.find((s) => s.slot === "wedding")?.inset, "qr");
  const photo = edited.photos.groom;
  const replaced = {
    ...d,
    filmPhotos: { opening: photo },
    events: d.events.map((e, i) => (i === 0 ? { ...e, photo } : e)).reverse(),
  };
  assert.equal(scenes(replaced)[0].photo, photo);
  assert.equal(scenes(replaced).find((s) => s.image === "haldi")?.photo, photo);
  assert(!scenes({ ...replaced, hide: ["photos"] }).some((s) => s.photo));
  const hidden = scenes({
    ...edited,
    hide: ["groom", "start", "date", "events", "photos", "host"],
  });
  assert(!JSON.stringify(hidden).includes(d.groom));
  assert(!JSON.stringify(hidden).includes("Test venue"));
  assert(!hidden.some((s) => s.inset));
}
for (const id of animatedIds) {
  if (occasionDesign(id))
    assert(existsSync("public/" + occasionArt(id)));
  else assert(!/NaN|undefined|<script/.test(stationery(id)));
  const frame = (t: number) => {
    const c = createCanvas(240, 360);
    motion(c.getContext("2d") as unknown as CanvasRenderingContext2D, id, t);
    return c.toBuffer("image/png");
  };
  assert(!frame(0).equals(frame(0.37)), "Artwork must move on design " + id);
  assert(frame(0).equals(frame(1)), "Animation must loop on design " + id);
}
const frames = new Set<string>();
for (const [i, id] of maharashtraIds.entries()) {
  assert.equal(templates[id].mr, maharashtra[i][1]);
  const svg = stationery(id);
  assert(
    !/NaN|undefined|<script|href="(?!#)/.test(svg),
    "Self-contained SVG " + id,
  );
  frames.add(svg);
}
assert.equal(frames.size, 12);
assert.equal(new Set(templates.map((x) => x.mr)).size, templates.length);
assert.equal(phonetic("Rahul Patil, लग्नपत्रिका!"), "राहुल पाटील, लग्नपत्रिका!");
assert.equal(phonetic("lagnapatrika"), "लग्नपत्रिका");
assert.equal(remaining("2028-03-01", "2028-02-28"), 2);
const original = { ...sample(0, 19), date: "2099-03-01" };
const translate = (_: string, en: string) => en;
assert.deepEqual(audit(original, translate), []);
assert(
  audit({ ...original, date: "2027-02-29" }, translate).includes(
    "Check the date.",
  ),
);
assert(
  audit({ ...original, date: "2001-02-28" }, translate).includes(
    "The selected date has passed.",
  ),
);
assert(
  audit({ ...original, qr: true }, translate).includes("Check the map link."),
);
assert.deepEqual(
  audit(
    {
      ...variant(original, "thanks"),
      date: "",
      time: "",
      place: "",
      address: "",
    },
    translate,
  ),
  [],
);
assert(groups.slice(0, 5).flatMap((group) => [...group[2]]).length >= 50);
assert.equal(optionsFor("lagna-patrika-charolya")[0][2].length, 6);
assert.equal(formats.length, 11);
const mapUrl = "https://maps.google.com/?q=18.51,73.85";
assert(message({ ...original, map: mapUrl }).endsWith(mapUrl));
assert(!message({ ...original, map: mapUrl, hide: ["date"] }).includes(mapUrl));
for (const [key] of formats) {
  const card = variant(original, key);
  assert.equal(card.groom, original.groom);
  assert.equal(card.bride, original.bride);
  assert.equal(card.date, original.date);
  assert.equal(layout(ctx, card).pages.length, 1, key);
  if (key === "banner") assert.deepEqual(dimensions(card), [1920, 1080]);
  if (key === "pdf") assert.deepEqual(dimensions(card), [1748, 2480]);
}
assert.equal(safeFile("../../राम/श्याम"), "रामश्याम");
const guests = await guestRows(
  new File(['Name,Seats\n"राम, श्याम",3\nप्रियंका,1'], "list.csv"),
);
assert.deepEqual(guests, ["राम, श्याम", "प्रियंका"]);
assert(rows({ ...original, guest: guests[0] })[0].text === guests[0]);
assert(!message({ ...original, hide: ["bride"] }).includes(original.bride));
let count = 0;
const emblem = {
  ...sample(0, 1),
  ganeshImage: "data:image/png;base64,example",
};
assert.equal(ganeshSource(emblem), emblem.ganeshImage);
assert.match(ganeshSource(sample(0, 1)), /gold\.svg$/);
assert.match(ganeshSource(sample()), /ganesh\.svg$/);
assert(rows(emblem).some((r) => r.kind === "ganesh"));
assert(!rows({ ...emblem, ganesh: false }).some((r) => r.kind === "ganesh"));
assert(!samplePhotosFor(sample()));
assert(!samplePhotosFor(sample(4, 12)));
assert(!samplePhotosFor({ ...sample(0, 12), product: "banner" }));
for (const id of [37, 38]) {
  const card = sample(0, id);
  assert.match(
    samplePhotosFor(card)!.couple.url,
    id === 37 ? /couple\.webp$/ : /backdrop\.webp$/,
  );
  assert.deepEqual(card.photos, {});
}
const portraits = galleryPhotos("public/");
const reverse = { bride: portraits.bride, groom: portraits.groom };
assert.deepEqual(portraitOrder(reverse), ["groom", "bride"]);
assert.deepEqual(portraitOrder({ bride: portraits.bride }), ["bride"]);
const testPhotos = Object.fromEntries(
  ["groom", "bride"].map((role, i) => {
    const c = createCanvas(300, 420);
    const g = c.getContext("2d");
    g.fillStyle = i ? "#0000ff" : "#ff0000";
    g.fillRect(0, 0, c.width, c.height);
    return [role, c];
  }),
) as unknown as Record<string, CanvasImageSource>;
for (const t of templates.filter((t) => t.portrait)) {
  const initial = sample(0, t.id);
  const previewPhotos = samplePhotosFor(initial)!;
  assert.deepEqual(portraitOrder(previewPhotos), ["groom", "bride"]);
  assert(
    rows({ ...initial, photos: previewPhotos }).some(
      (r) => r.kind === "photos",
    ),
  );
  assert(!samplePhotosFor({ ...initial, photos: { groom: portraits.groom } }));
  assert.deepEqual(initial.photos, {}, "No demo photos in an editable draft");
  assert(!rows(initial).some((row) => row.kind === "photos"));
  for (const [size, [, , w, h]] of sizes.entries()) {
    const data = { ...initial, photos: reverse, size };
    const proof = layout(ctx, data);
    assert.equal(proof.pages.length, 1, "Portrait layout must fit on one page");
    const photo = proof.pages[0].find((row) => row.kind === "photos")!;
    assert(photo);
    const surface = createCanvas(540, Math.round((540 * h) / w)).getContext(
      "2d",
    );
    paint(
      surface as unknown as CanvasRenderingContext2D,
      data,
      { photos: testPhotos },
      proof,
    );
    const pixels = surface.getImageData(0, 0, 540, surface.canvas.height).data;
    let left = 0,
      right = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      if (
        pixels[i] === 255 &&
        pixels[i + 1] === 0 &&
        pixels[i + 2] === 0 &&
        (i / 4) % 540 < 270
      )
        left++;
      if (
        pixels[i] === 0 &&
        pixels[i + 1] === 0 &&
        pixels[i + 2] === 255 &&
        (i / 4) % 540 > 270
      )
        right++;
    }
    assert(
      left > 1000 && right > 1000,
      "Groom left, bride right across all sizes",
    );
    assert(
      !rows({ ...data, hide: ["photos"] }).some((row) => row.kind === "photos"),
    );
    assert(
      rows({ ...data, photos: { bride: portraits.bride } }, true).some(
        (row) => row.kind === "photos",
      ),
    );
  }
}
for (const { id } of templates) {
  for (let size = 0; size < sizes.length; size++) {
    const data = { ...sample(occasionDesign(id)?.cat ?? 0, id), size };
    const plan = layout(ctx, data);
    if (!size || maharashtraIds.includes(id) || animatedIds.includes(id))
      assert.equal(plan.pages.length, 1, "default " + id + " size " + size);
    const long = {
      ...data,
      photos: templates[id].portrait ? reverse : data.photos,
      qr: true,
      map: "https://maps.google.com/",
      address: "मुख्य रस्ता, श्री गणेश मंगल कार्यालय, पुणे ".repeat(
        data.compact ? 175 : templates[id].portrait || id >= 18 ? 95 : 40,
      ),
      events: [
        { name: "हळद", date: "2027-02-13", time: "12:15", place: "कोथरूड" },
      ],
    };
    const plan2 = layout(ctx, long);
    assert(plan2.pages.length > 1);
    const flat = (r: { text: string }[]) =>
      r
        .map((row) => row.text)
        .join("")
        .replace(/\s/g, "");
    assert.equal(flat(plan2.pages.flat()), flat(rows(long)));
    for (const p of [plan, plan2])
      for (const page of p.pages) {
        assert(page.reduce((h, r) => h + r.height, 0) <= p.maxH + 0.1);
        for (const row of page) {
          if (row.text) {
            ctx.font = row.font;
            assert(ctx.measureText(row.text).width <= p.maxW + 0.1);
          }
        }
      }
    count++;
  }
  for (let cat = 0; cat < categories.length; cat++) {
    if (!supports(cat, id)) continue;
    const d = sample(cat, id);
    assert.equal(
      layout(ctx, d).pages.length,
      1,
      "Default layout for " + cat + "-" + id,
    );
    assert(textOf(d).includes(d.heading));
    assert(textOf(d).includes(d.groom));
    if (cat >= 4) assert(!textOf(d).includes("सायली"));
  }
}
console.log(
  "Passed",
  count,
  "template/size combinations including long Marathi text and",
  categories.length,
  "categories",
);
