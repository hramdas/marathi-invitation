import { categories, templates } from "./src/data";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const files = readdirSync("dist", { recursive: true, encoding: "utf8" })
  .filter(
    (file) =>
      /\.(js|css|svg|webp|m4a|woff2|html|tflite|binarypb|wasm|data)$/.test(
        file,
      ) && file !== "sw.js",
  )
  .sort();
const hash = createHash("sha256");
for (const file of files)
  hash.update(file).update(readFileSync("dist/" + file));
const worker = readFileSync("offline.js", "utf8");
const id = hash.update(worker).digest("hex").slice(0, 16);
const assets = files.filter(
  (file) => !file.endsWith(".html") && !/^samples\/(s-)?\d+-/.test(file),
);
writeFileSync(
  "dist/sw.js",
  worker
    .replace("__CATEGORIES__", JSON.stringify(categories.map((c) => c[0])))
    .replace("__COUNT__", String(templates.length))
    .replace("__ASSETS__", JSON.stringify(["./", "en/", ...assets]))
    .replace("__HASH__", id),
);
