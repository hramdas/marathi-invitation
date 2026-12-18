import React, { useRef, useEffect, useState } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import type { Data, T } from "./data";
import { musicUrl } from "./music";
import { createFilm, type Film } from "./film";
import { seconds } from "./motion";
import { scenes } from "./scenes";
const clock = (n: number) =>
  Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
type Props = {
  focusScene?: { slot: string };
  d: Data;
  t: T;
  scale: number;
  playing: boolean;
  toggle: () => void;
};
export default function FilmPlayer({
  d,
  t,
  scale,
  playing,
  toggle,
  focusScene,
}: Props) {
  const canvas = useRef<HTMLCanvasElement>(null),
    audio = useRef<HTMLAudioElement>(null);
  const time = useRef(playing ? 0 : 2.4);
  const [film, set] = useState<Film>(),
    [error, fail] = useState(false),
    [pos, seek] = useState(time.current),
    [music, listen] = useState(false),
    [visible, show] = useState(false);
  const list = React.useMemo(() => scenes(d), [d]);
  const length = list.length * seconds;
  const design = useRef(d.id);
  useEffect(() => {
    if (design.current !== d.id) {
      time.current = playing ? 0 : 2.5;
      design.current = d.id;
    }
  }, [d.id]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(canvas.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    let current = true;
    const handle = setTimeout(
      () =>
        createFilm(d)
          .then((movie) => {
            if (!current) return;
            time.current = Math.min(time.current, movie.duration - 1);
            seek(time.current);
            set(movie);
            fail(false);
          })
          .catch(() => {
            if (current) fail(true);
          }),
      90,
    );
    return () => {
      clearTimeout(handle);
      current = false;
    };
  }, [d]);
  useEffect(() => {
    if (!film || !visible) return;
    const ctx = canvas.current!.getContext("2d")!,
      track = audio.current!;
    let last = performance.now(),
      frame = 0;
    film.draw(ctx, time.current);
    if (!playing) return;
    if (music) {
      track.currentTime = time.current % 24;
      track.play().catch(() => listen(false));
    }
    function tick(now: number) {
      if (now - last > 1000 / 25) {
        time.current = (time.current + (now - last) / 1000) % film!.duration;
        last = now;
        film!.draw(ctx, time.current);
        seek(Math.floor(time.current * 10) / 10);
        if (music && Math.abs(track.currentTime - (time.current % 24)) > 0.3)
          track.currentTime = time.current % 24;
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      track.pause();
    };
  }, [film, playing, visible, music]);
  useEffect(() => {
    if (!focusScene) return;
    const index = list.findIndex((s) => s.slot === focusScene.slot);
    if (index >= 0) jump(index * seconds + 2.4);
  }, [focusScene]);
  function jump(next: number) {
    time.current = next;
    seek(next);
    film?.draw(canvas.current!.getContext("2d")!, next);
    if (music) audio.current!.currentTime = next % 24;
  }
  return (
    <div className="film-player">
      <div
        className="film-frame"
        style={{ "--zoom": scale } as React.CSSProperties}
      >
        <canvas
          width="720"
          height="1280"
          lang="mr"
          aria-label={list
            .map((s) => s.rows.map((r) => r[0]).join(", "))
            .join(" · ")}
          ref={canvas}
        />
      </div>
      {error && (
        <p role="alert">
          {t(
            "चित्रफीत उघडता आली नाही. पुन्हा प्रयत्न करा.",
            "Unable to load the film. Please retry.",
          )}
        </p>
      )}
      <audio preload="none" loop ref={audio} src={musicUrl} />
      <div className="film-controls">
        <button
          onClick={toggle}
          aria-label={
            playing ? t("थांबवा", "Pause film") : t("सुरू करा", "Play film")
          }
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <input
          type="range"
          min={0}
          max={length - 0.1}
          step={0.1}
          value={pos}
          onChange={(e) => jump(+e.target.value)}
          aria-label={t("चित्रफीत पुढे किंवा मागे न्या", "Seek film")}
        />
        <span>
          {clock(pos)} / {clock(length)}
        </span>
        <button
          aria-label={t("संगीत ऐका", "Preview music")}
          aria-pressed={music}
          onClick={() => {
            listen(!music);
            if (!music && !playing) toggle();
          }}
        >
          {music ? <Volume2 /> : <VolumeX />}
        </button>
      </div>
      <select
        lang="mr"
        value={Math.min(list.length - 1, Math.floor(pos / seconds))}
        onChange={(e) => jump(+e.target.value * seconds + 1.7)}
        aria-label={t("दृश्य निवडा", "Jump to scene")}
      >
        {list.map((s, i) => (
          <option key={i} value={i}>
            {i + 1} / {list.length} · {s.title}
          </option>
        ))}
      </select>
    </div>
  );
}
