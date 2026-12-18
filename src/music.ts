import { base } from "./data";
export const musicUrl = base + "films/mangal.m4a";
// Remux the locally rendered H.264 frames and original AAC score without
// requiring an AudioEncoder, microphone or real-time recording.
export async function score(video: Blob, seconds: number, signal: AbortSignal) {
  const {
    Input,
    Output,
    BlobSource,
    BufferTarget,
    MP4,
    Mp4OutputFormat,
    EncodedPacketSink,
    EncodedVideoPacketSource,
    EncodedAudioPacketSource,
  } = await import("mediabunny");
  const response = await fetch(musicUrl, { signal });
  if (!response.ok) throw Error("soundtrack");
  const input = (blob: Blob) =>
    new Input({ formats: [MP4], source: new BlobSource(blob) });
  const film = input(video),
    music = input(await response.blob());
  try {
    const v = await film.getPrimaryVideoTrack(),
      a = await music.getPrimaryAudioTrack();
    if (!v || !a) throw Error("missing track");
    const output = new Output({
      format: new Mp4OutputFormat({ fastStart: "in-memory" }),
      target: new BufferTarget(),
    });
    const vs = new EncodedVideoPacketSource("avc"),
      as = new EncodedAudioPacketSource("aac");
    output.addVideoTrack(vs);
    output.addAudioTrack(as);
    await output.start();
    await Promise.all([
      (async () => {
        const decoderConfig = (await v.getDecoderConfig())!;
        for await (const pkt of new EncodedPacketSink(v).packets()) {
          signal.throwIfAborted();
          await vs.add(pkt, { decoderConfig });
        }
        vs.close();
      })(),
      (async () => {
        const decoderConfig = (await a.getDecoderConfig())!;
        for (let offset = 0; offset < seconds; offset += 24) {
          for await (const pkt of new EncodedPacketSink(a).packets()) {
            signal.throwIfAborted();
            if (pkt.timestamp < 0) continue;
            const timestamp = offset + pkt.timestamp;
            if (timestamp >= seconds || pkt.timestamp >= 24) break;
            await as.add(
              pkt.clone({
                timestamp,
                duration: Math.min(
                  pkt.duration,
                  seconds - timestamp,
                  24 - pkt.timestamp,
                ),
              }),
              { decoderConfig },
            );
          }
        }
        as.close();
      })(),
    ]);
    await output.finalize();
    return new Blob([output.target.buffer!], { type: "video/mp4" });
  } finally {
    film.dispose();
    music.dispose();
  }
}
