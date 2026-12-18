import { type Data, dateText, timeText, digits, validMap } from "./data";
import { render, imageBlob, makePdf, download } from "./render";
import { Zip, ZipPassThrough } from "fflate";

export const formats = [
  ["traditional", "पारंपरिक", "Traditional"],
  ["simple", "फोटो पत्रिका", "Photo card"],
  ["whatsapp", "WhatsApp", "WhatsApp"],
  ["story", "स्टोरी", "Story"],
  ["save", "तारीख राखून ठेवा", "Save the date"],
  ["pdf", "A5 छपाई", "A5 PDF"],
  ["countdown", "उलटगणती", "Countdown"],
  ["text", "संदेश", "Text message"],
  ["banner", "स्वागत बॅनर", "Banner"],
  ["monogram", "आद्याक्षरे", "Monogram"],
  ["thanks", "आभार", "Thank you"],
] as const;
export function variant(d: Data, key: string): Data {
  const base = {
    ...d,
    cover: false,
    product: "",
    shifts: {},
    compact: true,
    size: 0,
  };
  const clean = {
    color: "",
    accent: "",
    bg: "",
    paper: "",
    font: "",
    decor: true,
  };
  switch (key) {
    case "traditional":
      return { ...base, ...clean, id: [21, 22, 23].includes(d.id) ? d.id : 4 };
    case "simple":
      return {
        ...base,
        ...clean,
        id: d.photos.couple ? 37 : 12,
        gm: "",
        gf: "",
        gs: "",
        gv: "",
        gmore: "",
        bm: "",
        bf: "",
        bs: "",
        bv: "",
        bmore: "",
        intro: "",
        verse: "",
        gprefix: "",
        bprefix: "",
        together: "",
        ending: "",
      };
    case "whatsapp":
      return { ...base, size: 1 };
    case "story":
      return { ...base, size: 2 };
    case "pdf":
      return { ...base, size: 4 };
    case "save":
      return {
        ...base,
        product: key,
        heading: "हा दिवस राखून ठेवा",
        message: "सविस्तर आमंत्रण लवकरच!",
        size: 1,
      };
    case "countdown":
      return {
        ...base,
        product: key,
        heading: "लग्नाची चाहूल",
        message: "तुमच्या भेटीची ओढ!",
        size: 2,
      };
    case "monogram":
      return { ...base, product: key, heading: "", size: 3 };
    case "banner":
      return {
        ...base,
        product: key,
        heading: "सुस्वागतम्",
        message: "आपले मनःपूर्वक स्वागत!",
      };
    case "thanks":
      return {
        ...base,
        product: key,
        heading: "मनःपूर्वक आभार",
        message:
          "आपल्या उपस्थितीने आमचा आनंद द्विगुणित झाला. आपल्या शुभेच्छांसाठी धन्यवाद!",
        size: 3,
      };
    default:
      return base;
  }
}
export function message(d: Data) {
  const body = digits(
    [
      d.guest,
      !d.hide.includes("start") && d.heading,
      [
        !d.hide.includes("groom") && d.groom,
        d.cat < 4 && !d.hide.includes("bride") && d.bride,
      ]
        .filter(Boolean)
        .join(" व "),
      d.cat >= 4 && !d.hide.includes("groom") && d.detail,
      !d.hide.includes("date") &&
        [
          d.when ||
            [dateText(d.date), timeText(d.time, d.period)]
              .filter(Boolean)
              .join(" · "),
          d.place,
          d.address,
        ]
          .filter(Boolean)
          .join("\n"),
      !d.hide.includes("host") && d.message,
    ]
      .filter(Boolean)
      .join("\n"),
    d.western,
  );
  // Preserve the original URL even when Marathi digits are used in the text.
  return !d.hide.includes("date") && validMap(d.map)
    ? body + "\n" + d.map
    : body;
}

export async function guestRows(file: File) {
  if (file.size > 5 * 1024 * 1024) throw Error("size");
  let rows: unknown[][];
  if (/\.xlsx$/i.test(file.name)) {
    const { readSheet } = await import("read-excel-file/browser");
    rows = await readSheet(file);
  } else {
    const { default: csv } = await import("papaparse");
    const parsed = csv.parse<string[]>(await file.text(), {
      skipEmptyLines: "greedy",
      delimitersToGuess: [",", ";", "\t"],
    });
    if (parsed.errors.some((e) => e.type === "Quotes")) throw Error("CSV");
    rows = parsed.data;
  }
  const names = rows
    .map((r) =>
      String(r[0] ?? "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);
  if (/^(?:guest[ _]?)?names?$|^(नाव|पाहुण्याचे नाव|पाहुणे|नावे)$/i.test(names[0]))
    names.shift();
  if (!names.length) throw Error("empty");
  return names;
}
export const safeFile = (name: string) =>
  name
    .replace(/[^\p{L}\p{M}\p{N} -]/gu, "")
    .trim()
    .slice(0, 64) || "guest";
export async function batch(
  d: Data,
  names: string[] | null,
  report: (s: string) => void,
  signal: AbortSignal,
) {
  // Stream the individual JPEGs into a store-only archive. Never keep the
  // canvases for the whole guest list alive at the same time.
  const parts: BlobPart[] = [];
  const zip = new Zip((err, chunk) => {
    if (err) throw err;
    parts.push(new Uint8Array(chunk));
  });
  const add = async (path: string, blob: Blob) => {
    const file = new ZipPassThrough(path);
    zip.add(file);
    file.push(new Uint8Array(await blob.arrayBuffer()), true);
  };
  const items = names ?? formats.map((f) => f[0]);
  try {
    for (const [index, item] of items.entries()) {
      signal.throwIfAborted();
      report(index + 1 + " / " + items.length);
      if (!names && item === "text") {
        await add("message.txt", new Blob([message(d)]));
        continue;
      }
      const data = names
        ? { ...d, guest: "प्रिय " + item + ",", shifts: {} }
        : variant(d, item);
      const prefix = names
        ? String(index + 1).padStart(3, "0") + "-" + safeFile(item)
        : item;
      const pages = await render(data);
      if (!names && item === "pdf")
        await add("print-a5.pdf", await makePdf(pages, true));
      else
        for (const [p, canvas] of pages.entries()) {
          signal.throwIfAborted();
          await add(
            prefix + (pages.length > 1 ? "-" + (p + 1) : "") + ".jpg",
            await imageBlob(canvas, "image/jpeg"),
          );
        }
      for (const canvas of pages) canvas.width = canvas.height = 1;
      await new Promise((resolve) => setTimeout(resolve, 0));
    }
    signal.throwIfAborted();
    zip.end();
    download(
      new Blob(parts, { type: "application/zip" }),
      names ? "guest-invitations.zip" : "wedding-set.zip",
    );
  } catch (e) {
    zip.terminate();
    throw e;
  }
}
