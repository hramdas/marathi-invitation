import { previews, resize } from "./artwork";
import { readdirSync, existsSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const hash = createHash("sha256");
for (const p of [
  "artwork.ts",
  "src/landing.ts",
  "public/art/hero.webp",
  "samples.ts",
  "src/data.ts",
  "src/typography.ts",
  "src/draw.ts",
  "src/portraits.ts",
  "public/art/sample-groom.webp",
  "public/art/sample-bride.webp",
  "public/ganesh.svg",
  "public/gold.svg",
  ...Array.from({ length: 12 }, (_, i) => "public/art/" + i + ".webp"),
])
  hash.update(readFileSync(p));
const id = hash.digest("hex"),
  flag = "node_modules/.sample-id";
if (
  !existsSync(flag) ||
  !existsSync("public/samples/cover0.webp") ||
  readFileSync(flag, "utf8") !== id
) {
  await previews("public/samples");
  for (const name of readdirSync("public/samples").filter(
    (name) =>
      name.endsWith(".webp") &&
      !name.startsWith("s-") &&
      name !== "mobile-hero.webp",
  )) {
    await resize(
      "public/samples/" + name,
      "public/samples/s-" + name,
      name.startsWith("cover") ? 360 : 288,
    );
  }
  await resize("public/art/hero.webp", "public/samples/mobile-hero.webp", 760);
  writeFileSync(flag, id);
}
