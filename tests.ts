import { joinsMarathi } from "./src/typography";
import { strict as assert } from "node:assert";
import { createCanvas } from "@napi-rs/canvas";
import { fonts } from "./artwork";
import {
  sample,
  templates,
  sizes,
  categories,
  validMap,
  digits,
  dateText,
  timeText,
} from "./src/data";
import { layout, textOf, rows } from "./src/draw";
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
let count = 0;
for (const { id } of templates) {
  for (let size = 0; size < sizes.length; size++) {
    const data = { ...sample(0, id), size };
    const plan = layout(ctx, data);
    if (!size) assert.equal(plan.pages.length, 1, "default " + id);
    const long = {
      ...data,
      qr: true,
      map: "https://maps.google.com/",
      address: "मुख्य रस्ता, श्री गणेश मंगल कार्यालय, पुणे ".repeat(40),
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
    const d = sample(cat, id);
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
