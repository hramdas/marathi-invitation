import { base } from "./data";
import type { SelfieSegmentation } from "@mediapipe/selfie_segmentation";

type MLWindow = Window & { SelfieSegmentation?: typeof SelfieSegmentation };
let script: Promise<void> | undefined;
async function load() {
  const host = window as MLWindow;
  if (!host.SelfieSegmentation) {
    script ??= new Promise<void>((resolve, reject) => {
      const tag = document.createElement("script");
      tag.onload = () => resolve();
      tag.onerror = () => {
        script = undefined;
        reject(Error("model"));
      };
      tag.src = base + "segment/selfie_segmentation.js";
      document.head.append(tag);
    });
    await script;
  }
  return new host.SelfieSegmentation!({
    locateFile: (file) => base + "segment/" + file,
  });
}
export async function cutout(url: string) {
  const img = new Image();
  img.src = url;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d")!;
  const model = await load();
  let output = "";
  try {
    model.setOptions({ modelSelection: 0, selfieMode: false });
    model.onResults(({ segmentationMask }) => {
      ctx.drawImage(segmentationMask, 0, 0, img.width, img.height);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(img, 0, 0);
      output = canvas.toDataURL("image/png");
    });
    await model.send({ image: img });
    if (!output) throw Error("mask");
    return output;
  } finally {
    await model.close();
  }
}
