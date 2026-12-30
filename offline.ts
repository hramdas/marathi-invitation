import { eventIds } from "./src/selection";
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
    .replace("__DESIGNS__", JSON.stringify(eventIds))
    .replace("__ASSETS__", JSON.stringify(["./", "en/", ...assets]))
    .replace("__HASH__", id),
);

// Override the temporary directory redirects only for paths we actually built.
// Source and destination include the public mount, including on English pages.
const mount = (process.env.BASE_PATH || "/").replace(/\/$/, "");
const redirects = files
  .filter((file) => /(^|\/)index\.html$/.test(file))
  .flatMap((file) => {
    const path = mount + "/" + file.slice(0, -"index.html".length);
    return [
      ...(path === "/" ? [] : [path.slice(0, -1) + " " + path + " 301"]),
      path + "index.html " + path + " 301",
    ];
  });
writeFileSync("dist/_redirects", redirects.join("\n") + "\n");
