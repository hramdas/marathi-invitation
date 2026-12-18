import type { Film } from "./film";
import { motion, seconds } from "./motion";
import hmeUrl from "h264-mp4-encoder/embuild/dist/h264-mp4-encoder.web.js?url";
type Codec = typeof import("h264-mp4-encoder");
let loading: Promise<Codec> | undefined;
function videoCodec() {
  // The browser build is a classic script with an embedded local WASM module.
  return (loading ??= new Promise<Codec>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = hmeUrl;
    script.onload = () => {
      const { HME } = window as Window & { HME?: Codec };
      if (HME) resolve(HME);
      else {
        loading = undefined;
        script.remove();
        reject(Error("encoder"));
      }
    };
    script.onerror = () => {
      loading = undefined;
      script.remove();
      reject(Error("encoder"));
    };
    document.head.append(script);
  }));
}

export async function encodeAnimation(
  pages: HTMLCanvasElement[],
  id: number,
  format: "gif" | "mp4",
  signal: AbortSignal,
  progress: (value: number) => void,
  movie?: Film,
  music = false,
) {
  signal.throwIfAborted();
  // Films have one continuous timeline regardless of the printed page count.
  if (movie) pages = pages.slice(0, 1);
  const video = format === "mp4",
    fps = video ? 20 : 10,
    frames = fps * (movie?.duration ?? seconds);
  const output = document.createElement("canvas");
  const width = (output.width = video ? 720 : 480);
  const height = (output.height = movie
    ? 1280
    : 2 * Math.round((width * pages[0].height) / pages[0].width / 2));
  const c = output.getContext("2d", {
    willReadFrequently: true,
    alpha: false,
  })!;
  const gifLib = video ? null : await import("gifenc");
  const gif = gifLib?.GIFEncoder();
  const encoder = video
    ? await (await videoCodec()).createH264MP4Encoder()
    : null;
  try {
    signal.throwIfAborted();
    if (encoder) {
      encoder.width = width;
      encoder.height = height;
      encoder.frameRate = fps;
      encoder.speed = 8;
      if (movie) {
        encoder.kbps = 2050;
        encoder.groupOfPictures = fps * 3;
      } else encoder.quantizationParameter = 19;
      encoder.initialize();
    }
    // Render one frame at a time. Slow devices still get an exact duration.
    for (const [index, page] of pages.entries()) {
      let palette: number[][] | undefined;
      for (let i = 0; i < frames; i++) {
        signal.throwIfAborted();
        if (movie) movie.draw(c, i / fps);
        else {
          c.drawImage(page, 0, 0, width, height);
          motion(c, id, i / frames);
        }
        const pixels = c.getImageData(0, 0, width, height).data;
        if (encoder) encoder.addFrameRgba(pixels);
        if (gif && gifLib) {
          palette ??= gifLib.quantize(pixels, 256);
          gif.writeFrame(gifLib.applyPalette(pixels, palette), width, height, {
            palette,
            delay: 1000 / fps,
            repeat: 0,
          });
        }
        if (i % 2 === 0) {
          progress(
            Math.floor((100 * (index * frames + i)) / (pages.length * frames)),
          );
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }
    }
    if (encoder) {
      encoder.finalize();
      const data = encoder.FS.readFile(encoder.outputFilename);
      encoder.FS.unlink(encoder.outputFilename);
      const file = new Blob([new Uint8Array(data)], { type: "video/mp4" });
      if (movie && music)
        return (await import("./music")).score(file, movie.duration, signal);
      return file;
    }
    gif!.finish();
    return new Blob([new Uint8Array(gif!.bytes())], { type: "image/gif" });
  } finally {
    encoder?.delete();
    output.width = 0;
  }
}
