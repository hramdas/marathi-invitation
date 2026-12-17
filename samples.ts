import { previews } from "./artwork";
import { existsSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const hash = createHash("sha256");
for (const p of [
  "artwork.ts",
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
  writeFileSync(flag, id);
}
