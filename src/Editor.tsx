import { supports } from "./occasions";
import { filmIds, newFilmIds } from "./stories";
import { scenes } from "./scenes";
import { companion } from "./sets";
import { animatedIds } from "./animated";
import { play, seconds } from "./motion";
import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Film,
  Image as ImageIcon,
  Columns2,
  FolderOpen,
  PackageOpen,
  Move,
  ScrollText,
  ChevronLeft,
  Undo2,
  Redo2,
  Save,
  Download,
  Trash2,
  Eye,
  PenLine,
  Maximize2,
  Minus,
  Plus,
  FileText,
  Copy,
  Printer,
  MessageCircle,
  X,
  RotateCcw,
  CalendarDays,
  Heart,
  MapPin,
  UserRound,
  Flower,
  Users,
  Camera,
  Palette,
  ChevronUp,
  ChevronDown,
  Languages,
} from "lucide-react";
import {
  base,
  samplePhotosFor,
  T,
  Data,
  Extra,
  Photo,
  templates,
  designsFor,
  categories,
  sample,
  sizes,
  wording,
  dateText,
  period,
  periods,
  digits,
  validMap,
} from "./data";
import { updateEntry, bufferPending, type EditorEntry } from "./editor-state";
import { draft } from "./storage";
import { textOf } from "./draw";
import {
  render,
  ganeshSource,
  photoUrl,
  download,
  makePdf,
  imageBlob,
} from "./render";
import "./editor.css";

import { phonetic, audit } from "./helpers";
const FilmPlayer = React.lazy(() => import("./FilmPlayer"));
const Workshop = React.lazy(() => import("./Workshop"));
const extraEvents = [
  [
    ["साखरपुडा", "Engagement"],
    ["हळद", "Haldi"],
    ["मेहंदी", "Mehendi"],
    ["संगीत", "Sangeet"],
    ["स्वागत समारंभ", "Reception"],
    ["भोजन", "Meal"],
  ],
  [
    ["वाण वाटप", "Gift exchange"],
    ["अल्पोपहार", "Refreshments"],
  ],
  [
    ["गृहप्रवेश", "Griha Pravesh"],
    ["सत्यनारायण पूजा", "Satyanarayan puja"],
    ["स्नेहभोजन", "Meal"],
  ],
  [
    ["पाळणा", "Cradle ceremony"],
    ["नामकरण", "Naming ceremony"],
    ["स्नेहभोजन", "Meal"],
  ],
  [
    ["खेळ", "Games"],
    ["केक कापणे", "Cake cutting"],
    ["स्नेहभोजन", "Meal"],
  ],
  [
    ["देवक", "Devak"],
    ["मातृभोजन", "Matrubhojan"],
    ["भिक्षावळ", "Bhikshaval"],
    ["स्नेहभोजन", "Meal"],
  ],
  [
    ["ओटी भरणे", "Oti bharane"],
    ["खेळ", "Games"],
    ["स्नेहभोजन", "Meal"],
  ],
] as const;

export default function Editor({
  source,
  entry,
  inserted,
  initial,
  preview,
  t,
  en,
  toggle,
  close,
}: {
  entry: EditorEntry;
  initial: Data;
  source?: string;
  inserted?: string;
  preview: boolean;
  t: T;
  en: boolean;
  toggle: () => void;
  close: () => void;
}) {
  const [d, set] = useState(initial),
    [past, history] = useState<Data[]>([]),
    [future, redo] = useState<Data[]>([]);
  const [view, tab] = useState(entry.view ?? false),
    [modal, dialog] = useState(preview ? "sample" : ""),
    [scale, zoom] = useState(1);
  const [pages, setPages] = useState<HTMLCanvasElement[]>([]),
    [examples, setExamples] = useState<HTMLCanvasElement[]>([]),
    [ready, done] = useState<Data>(),
    [busy, working] = useState(false);
  const [error, fail] = useState(""),
    [notice, tell] = useState(""),
    [saved, savedSet] = useState<Data>(),
    [format, choose] = useState("png");
  const [panel, expand] = useState(
      entry.panel ??
        (inserted
          ? inserted === "verse"
            ? "start"
            : "host"
          : templates[initial.id].portrait ||
              [37, 38].includes(initial.id) ||
              newFilmIds.includes(initial.id)
            ? "photos"
            : "groom"),
    ),
    [manual, showText] = useState(false);
  const overlay = useRef<HTMLDialogElement>(null),
    pageRef = useRef<HTMLDivElement>(null),
    backup = useRef<HTMLTextAreaElement>(null);
  const current = templates[d.id],
    pair = d.cat < 4;
  const [tool, setTool] = useState("");
  const sampleMode = modal === "sample";
  const partner = companion(d.id);
  const pairedId =
    partner !== undefined && supports(d.cat, partner) ? partner : undefined;
  const animated = animatedIds.includes(d.id) && !d.product;
  const film = animated && filmIds.includes(d.id);
  const [music, sound] = useState(true),
    [paper, showPaper] = useState(false);
  const screen = film && !paper && modal !== "download";
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [progress, setProgress] = useState<number | null>(null);
  const job = useRef<AbortController | null>(null);
  useEffect(() => () => job.current?.abort(), []);
  const samples = React.useMemo(() => samplePhotosFor(d), [d]);
  const demo =
    samples &&
    d.showSamples &&
    !(film && d.filmPhotos?.opening) &&
    !d.hide.includes("photos")
      ? samples
      : undefined;
  const filmPreview = React.useMemo(
    () => (demo ? { ...d, photos: demo } : d),
    [d, demo],
  );
  const [focusScene, focus] = useState<{ slot: string }>();
  const sampleHint = t(
    "नमुन्यातील फोटो फक्त पूर्वावलोकनासाठी आहेत. डाउनलोड आणि छपाईसाठी स्वतःचे फोटो निवडा.",
    "Sample photos are for preview only. Add your own photos to include them in downloads and prints.",
  );
  const latest = useRef(d);
  latest.current = d;
  const change = (changes: Partial<Data>) => {
    const previous = latest.current;
    history((p) => [...p.slice(-39), previous]);
    redo([]);
    latest.current = { ...previous, ...changes };
    set(latest.current);
  };
  const undo = () => {
    if (past.length) {
      redo([d, ...future]);
      set(past[past.length - 1]);
      history(past.slice(0, -1));
    }
  };
  const forward = () => {
    if (future.length) {
      history([...past, d]);
      set(future[0]);
      redo(future.slice(1));
    }
  };
  const storageError = t(
    "ब्राउझरमध्ये मसुदा जतन करता आला नाही. उपलब्ध जागा तपासा.",
    "Draft storage unavailable. Check browser storage.",
  );
  useEffect(() => {
    draft("get")
      .then(savedSet)
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (!notice) return;
    const h = setTimeout(() => tell(""), 4700);
    return () => clearTimeout(h);
  }, [notice]);
  useEffect(() => {
    let active = true;
    fail("");
    const h = setTimeout(
      () =>
        Promise.all([
          render(d),
          // Always keep the export canvases separate from the illustrated preview.
          demo
            ? render({ ...d, photos: demo }, d.cover, 720).catch(() => [])
            : [],
        ])
          .then(([output, preview]) => {
            if (active) {
              setPages(output);
              setExamples(preview);
              done(d);
            }
          })
          .catch(() => {
            if (active)
              fail(
                t(
                  "पत्रिका तयार झाली नाही. फोटो आणि लिंक तपासा किंवा पुन्हा प्रयत्न करा.",
                  "Could not render. Check images and map link or try again.",
                ),
              );
          }),
      60,
    );
    return () => {
      active = false;
      clearTimeout(h);
    };
  }, [d, en, demo]);
  const visiblePages =
    demo && examples.length && modal !== "download" ? examples : pages;
  useEffect(() => {
    const host = pageRef.current;
    if (!host) return;
    const stops: Array<() => void> = [];
    const loop = animated && !film && playing && modal !== "download" && !tool;
    const proof = loop
      ? visiblePages.map((page) => {
          const canvas = document.createElement("canvas");
          canvas.width = 720;
          canvas.height = Math.round((page.height * 720) / page.width);
          canvas
            .getContext("2d")!
            .drawImage(page, 0, 0, canvas.width, canvas.height);
          stops.push(play(canvas, d.id, page));
          return canvas;
        })
      : visiblePages;
    const showPreview = () => host.replaceChildren(...proof);
    const showOutput = () => host.replaceChildren(...pages);
    showPreview();
    window.addEventListener("beforeprint", showOutput);
    window.addEventListener("afterprint", showPreview);
    return () => {
      stops.forEach((stop) => stop());
      window.removeEventListener("beforeprint", showOutput);
      window.removeEventListener("afterprint", showPreview);
    };
  }, [pages, visiblePages, modal, view, animated, film, playing, d.id, tool]);
  const dismiss = () => {
    job.current?.abort();
    if (modal === "sample") close();
    dialog("");
    zoom(1);
    showText(false);
  };
  useEffect(() => {
    const el = overlay.current;
    if (modal) {
      el?.showModal();
      document.body.style.overflow = "hidden";
    } else el?.close();
    return () => {
      document.body.style.overflow = "";
    };
  }, [modal]);
  const [typing, setTyping] = useState(false),
    [removing, remove] = useState(""),
    [auto, setAuto] = useState(() => {
      try {
        return localStorage.getItem("patrika-auto") !== "off";
      } catch {
        return false;
      }
    });
  const [autoLabel, status] = useState("");
  useEffect(() => {
    updateEntry(entry, {
      id: d.id,
      cover: d.cover,
      preview: sampleMode,
      en,
      panel,
      view,
    });
  }, [entry, d.id, d.cover, sampleMode, en, panel, view]);
  const linkDraft = (savedId: string, updated: number) =>
    updateEntry(entry, { savedId, updated });
  const persisted = useRef<Data | undefined>(
    entry.pending ? undefined : initial,
  );
  const committed = useRef<Data | undefined>(persisted.current);
  const pending = useRef<number | undefined>(undefined);
  const refresh = () =>
    draft("get")
      .then(savedSet)
      .catch(() => {});
  const clearPending = () => clearTimeout(pending.current);
  function flush() {
    clearPending();
    const card = latest.current;
    if (!auto || card === persisted.current || sampleMode) return;
    persisted.current = card;
    void draft("auto", card, linkDraft)
      .then(() => {
        committed.current = card;
        status(t("जतन झाले", "Saved"));
        savedSet(card);
      })
      .catch(() => {
        status(storageError);
        persisted.current = initial;
      });
  }
  useEffect(() => {
    if (!auto || sampleMode || d === persisted.current) return;
    status(t("जतन करत आहे…", "Saving…"));
    pending.current = window.setTimeout(flush, 700);
    return clearPending;
  }, [d, auto, sampleMode]);
  const lastFlush = useRef(flush);

  const pendingRefresh = useRef(() => {});
  pendingRefresh.current = () => {
    if (auto && !sampleMode && latest.current !== committed.current)
      bufferPending(entry, latest.current);
  };
  lastFlush.current = flush;
  useEffect(() => {
    const saveNow = () => lastFlush.current();
    const background = () => {
      if (document.visibilityState === "hidden") saveNow();
    };
    const pageHide = () => {
      pendingRefresh.current();
      saveNow();
    };
    window.addEventListener("pagehide", pageHide);
    document.addEventListener("visibilitychange", background);
    return () => {
      window.removeEventListener("pagehide", pageHide);
      document.removeEventListener("visibilitychange", background);
      saveNow();
    };
  }, []);
  const save = async () => {
    clearPending();
    try {
      await draft("put", d, linkDraft);
      committed.current = d;
      persisted.current = d;
      savedSet(d);
      status(t("जतन झाले", "Saved"));
      tell(t("मसुदा या ब्राउझरमध्ये जतन झाला.", "Draft saved in this browser."));
    } catch {
      tell(storageError);
    }
  };
  const erase = async () => {
    if (confirm(t("शेवटचा मसुदा हटवायचा?", "Delete the latest draft?"))) {
      clearPending();
      persisted.current = d;
      try {
        await draft("delete");
        committed.current = d;
        updateEntry(entry, { savedId: undefined, updated: undefined });
        await refresh();
        status("");
        tell(t("मसुदा हटवला.", "Draft deleted."));
      } catch {
        tell(storageError);
      }
    }
  };
  const toolsList = [
    ["compare", t("तुलना", "Compare"), Columns2],
    ["wording", t("मजकूर", "Wording"), ScrollText],
    ["drafts", t("माझ्या पत्रिका", "My invitations"), FolderOpen],
    ["move", t("जागा बदला", "Move elements"), Move],
    ["guests", t("पाहुणे", "Guest list"), Users],
    ["kit", t("लग्न संच", "Wedding set"), PackageOpen],
  ] as const;
  const warnings = audit(d, t);
  if (ready === d && pages.length > 1)
    warnings.push(
      t(
        "मजकूर एका पानात बसत नाही. सर्व पाने PDF मध्ये मिळतील.",
        "Content spans multiple pages. The PDF includes every page.",
      ),
    );
  const proofWarnings = warnings.length > 0 && (
    <div className="checks" role="status">
      {warnings.map((w) => (
        <p key={w}>{w}</p>
      ))}
    </div>
  );
  const convert = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    key: keyof Data,
  ) => {
    const value = e.target.value;
    if (
      typing &&
      ["text", "textarea"].includes(e.target.type) &&
      /[a-z]/i.test(value)
    )
      change({ [key]: phonetic(value) });
  };
  const typeWord = (value: string) =>
    typing && /\s$/.test(value) ? phonetic(value) : value;
  const localCut = async (key: string, p: Photo) => {
    remove(key);
    try {
      const { cutout } = await import("./cutout");
      const url = await cutout(p.url);
      if (latest.current.photos[key]?.url === p.url) photo(key, { ...p, url });
    } catch {
      tell(
        t(
          "पार्श्वभूमी काढता आली नाही. WebGL असलेला ब्राउझर वापरा.",
          "Could not remove the background. Try a browser with WebGL.",
        ),
      );
    } finally {
      remove("");
    }
  };
  const print = () => {
    dialog("");
    setTimeout(() => window.print(), 200);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(textOf(d));
      tell(t("मजकूर कॉपी झाला.", "Text copied."));
    } catch {
      dialog("download");
      showText(true);
      setTimeout(() => backup.current?.select(), 80);
    }
  };
  const exportMotion = async (type: "mp4" | "gif") => {
    if (ready !== d || busy) return;
    const controller = new AbortController();
    job.current = controller;
    setProgress(0);
    working(true);
    try {
      const { encodeAnimation } = await import("./animation-export");
      const file = await encodeAnimation(
        pages,
        d.id,
        type,
        controller.signal,
        setProgress,
        film ? await (await import("./film")).createFilm(d) : undefined,
        music,
      );
      if (!controller.signal.aborted) download(file, "patrika." + type);
    } catch {
      if (!controller.signal.aborted)
        tell(
          t(
            "अ‍ॅनिमेशन जतन झाले नाही. दुसरा प्रकार निवडा किंवा पुन्हा प्रयत्न करा.",
            "Animation export failed. Try another format or retry.",
          ),
        );
    } finally {
      job.current = null;
      working(false);
      setProgress(null);
    }
  };
  const exportFile = async (type: string) => {
    if (ready !== d) return;
    working(true);
    try {
      if (type === "pdf")
        download(
          await makePdf(pages, d.size === 4 && d.product !== "banner"),
          "patrika.pdf",
        );
      else {
        const jpg = type === "jpg";
        const files = await Promise.all(
          pages.map(async (p, i) => {
            const b = await imageBlob(p, jpg ? "image/jpeg" : "image/png");
            return new File(
              [b],
              "patrika-" + (i + 1) + (jpg ? ".jpg" : ".png"),
              { type: b.type },
            );
          }),
        );
        if (type === "share" && navigator.canShare?.({ files })) {
          try {
            await navigator.share({ files, title: d.heading });
            return;
          } catch (e) {
            if ((e as Error).name === "AbortError") return;
          }
        }
        if (files.length === 1) download(files[0], files[0].name);
        else {
          dialog("download");
          tell(
            t(
              "प्रत्येक पान खाली स्वतंत्रपणे जतन करा किंवा PDF निवडा.",
              "Save individual pages below or choose PDF.",
            ),
          );
        }
        if (type === "share") {
          try {
            await navigator.clipboard.writeText(textOf(d));
          } catch {
            showText(true);
          }
          tell(
            t(
              "थेट शेअर करता येत नाही. फोटो जतन करून WhatsApp मध्ये जोडा.",
              "Direct sharing unavailable. Attach the saved images in WhatsApp.",
            ),
          );
        }
      }
    } catch {
      tell(
        t(
          "डाउनलोड झाला नाही. पुन्हा प्रयत्न करा.",
          "Download failed. Please try again.",
        ),
      );
    } finally {
      working(false);
    }
  };
  const field = (
    key: keyof Data,
    mr: string,
    eng: string,
    type = "text",
    wide = false,
  ) => (
    <label className={wide ? "wide" : ""}>
      {t(mr, eng)}
      {type === "area" ? (
        <textarea
          rows={3}
          aria-label={t(mr, eng)}
          value={String(d[key])}
          onBlur={(e) => convert(e, key)}
          onChange={(e) => change({ [key]: typeWord(e.target.value) })}
        />
      ) : (
        <input
          type={type}
          value={String(d[key])}
          onBlur={(e) => convert(e, key)}
          onChange={(e) =>
            change({
              [key]:
                type === "text" ? typeWord(e.target.value) : e.target.value,
              ...(key === "time" ? { period: period(e.target.value) } : {}),
            })
          }
        />
      )}
    </label>
  );
  const box = (label: string, value: boolean, fn: (v: boolean) => void) => (
    <label className="checkbox">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => fn(e.target.checked)}
      />
      {label}
    </label>
  );
  const range = (
    label: string,
    value: number,
    min: number,
    max: number,
    fn: (v: number) => void,
  ) => (
    <label>
      {label}
      <input
        type="range"
        min={min}
        max={max}
        step=".01"
        value={value}
        onChange={(e) => fn(+e.target.value)}
      />
    </label>
  );
  const person = (g: boolean) => (
    <>
      {pair && !d.cover && field(g ? "gprefix" : "bprefix", "उपपद", "Prefix")}
      {field(
        g ? "groom" : "bride",
        pair
          ? g
            ? "वराचे पूर्ण नाव"
            : "वधूचे पूर्ण नाव"
          : [
              "यजमानाचे नाव",
              "घराचे नाव",
              "बाळाचा उल्लेख",
              "नाव",
              "बटूचे नाव",
              "आईचे नाव",
            ][d.cat - 4],
        pair
          ? g
            ? "Groom’s full name"
            : "Bride’s full name"
          : ["Host", "Home name", "Child", "Name", "Child", "Mother-to-be"][
              d.cat - 4
            ],
        "text",
        d.cover || !pair,
      )}
      {!pair
        ? field(
            "detail",
            [
              "निमित्त",
              "यजमान",
              "आई-वडिलांची नावे",
              "वय किंवा खास वर्षपूर्ती",
              "आई-वडिलांची नावे",
              "कुटुंब",
            ][d.cat - 4],
            [
              "Occasion",
              "Hosted by",
              "Parents",
              "Age or milestone",
              "Parents",
              "Family",
            ][d.cat - 4],
            "text",
            true,
          )
        : !d.cover && (
            <>
              {field(g ? "gm" : "bm", "आईचे नाव", "Mother’s name")}
              {field(g ? "gf" : "bf", "वडिलांचे नाव", "Father’s name")}
              {field(g ? "gs" : "bs", "आडनाव", "Surname")}
              {field(g ? "gv" : "bv", "मूळ गाव", "Hometown")}
              {field(
                g ? "gmore" : "bmore",
                "कुटुंबाची अधिक माहिती",
                "Family information",
                "area",
                true,
              )}
            </>
          )}
      {!g &&
        field(
          d.cover ? "coverJoin" : "join",
          "दोन नावांमधील शब्द",
          "Joining word",
          "text",
          true,
        )}
    </>
  );
  const sizePicker = (
    <label className="wide">
      {d.product === "banner"
        ? t("आडवे बॅनर · 1920 × 1080", "Landscape · 1920 × 1080")
        : t("पत्रिकेचा आकार", "Invitation size")}
      <select
        value={d.size}
        hidden={d.product === "banner"}
        disabled={d.product === "banner"}
        onChange={(e) => change({ size: +e.target.value, shifts: {} })}
      >
        {sizes.map(([a, b, w, h], i) => (
          <option key={b} value={i}>
            {t(a, b)} · {w} × {h}
          </option>
        ))}
      </select>
    </label>
  );
  const events = (list: Extra[]) => change({ events: list });
  const move = (i: number, j: number) => {
    const list = [...d.events];
    [list[i], list[j]] = [list[j], list[i]];
    events(list);
  };
  const photo = (key: string, p?: Photo) => {
    const photos = { ...latest.current.photos };
    if (p) photos[key] = p;
    else delete photos[key];
    change({ photos, showSamples: false });
  };
  const fileInput = (key: string, title: string) => (
    <input
      type="file"
      aria-label={title}
      accept="image/jpeg,image/png,image/webp"
      onChange={async (e) => {
        const file = e.currentTarget.files?.[0];
        e.currentTarget.value = "";
        if (!file) return;
        try {
          if (key.startsWith("scene:")) {
            const url = await photoUrl(file);
            scenePhoto(key.slice(6), { url, x: 0.5, y: 0.5, zoom: 1 });
          } else if (key === "ganesh") {
            const ganeshImage = await photoUrl(file, "icon");
            change({
              ganeshImage,
              ganesh: true,
              hide: latest.current.hide.filter((k) => k !== "start"),
            });
          } else {
            photo(key, { url: await photoUrl(file), x: 0.5, y: 0.5, zoom: 1 });
          }
        } catch {
          tell(
            t(
              "JPG, PNG किंवा WebP फोटो निवडा.",
              "Choose a JPG, PNG or WebP image.",
            ),
          );
        }
      }}
    />
  );
  const portraitUploads = pair && (current.portrait || film);
  const selectScene = (slot: string) => {
    showPaper(false);
    setPlaying(false);
    focus({ slot });
  };
  const scenePhoto = (slot: string, photo?: Photo) => {
    const card = latest.current;
    if (slot.startsWith("event-")) {
      const eventIndex = Number(slot.slice(6));
      change({
        events: card.events.map((e, i) =>
          eventIndex === i ? { ...e, photo } : e,
        ),
      });
    } else {
      const filmPhotos = { ...card.filmPhotos };
      if (photo) filmPhotos[slot] = photo;
      else delete filmPhotos[slot];
      change({ filmPhotos });
    }
    selectScene(slot);
  };
  const portraitLabel = (key: string) =>
    key === "groom"
      ? t("वराचा फोटो", "Groom photo")
      : t("वधूचा फोटो", "Bride photo");
  const sections: [string, string, typeof Heart, React.ReactNode][] = [
    [
      "start",
      t("सुरुवातीचा मजकूर", "Opening text"),
      Flower,
      <>
        {field("open", "मंगलाचरण", "Blessing", "text", true)}
        {box(t("गणेश प्रतिमा", "Ganesha icon"), d.ganesh, (v) =>
          change({ ganesh: v }),
        )}
        <label className="wide upload-slot icon-upload">
          <img
            src={ganeshSource(d)}
            alt=""
            style={{ background: d.bg || current.bg }}
          />
          <strong>
            {d.ganeshImage
              ? t("प्रतिमा बदला", "Replace image")
              : t("स्वतःची प्रतिमा निवडा", "Upload custom image")}
          </strong>
          <small>PNG · JPG · WebP</small>
          {fileInput(
            "ganesh",
            t("गणेश प्रतिमेसाठी फोटो निवडा", "Custom Ganesha image"),
          )}
        </label>
        {d.ganeshImage && (
          <button
            className="wide secondary"
            onClick={() => change({ ganeshImage: "", ganesh: true })}
          >
            <RotateCcw size={17} />
            {t("मूळ गणेश प्रतिमा वापरा", "Restore default Ganesha")}
          </button>
        )}
        {!d.cover && field("verse", "मंगल श्लोक", "Verse", "area", true)}
        {field("heading", "शीर्षक", "Heading", "text", true)}
        {!d.cover && (
          <>
            {d.cat === 0 && (
              <label className="wide">
                {t("मजकुराची शैली", "Wording style")}
                <select
                  value={d.style}
                  onChange={(e) => {
                    const i = +e.target.value;
                    change({
                      style: i,
                      intro: wording[i][2],
                      message: wording[i][3],
                    });
                  }}
                >
                  {wording.map((w, i) => (
                    <option key={i} value={i}>
                      {t(w[0], w[1])}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {field("intro", "निमंत्रण", "Invitation line", "text", true)}
          </>
        )}
      </>,
    ],
    [
      "groom",
      pair
        ? t("वराची माहिती", "Groom details")
        : t(categories[d.cat][1], categories[d.cat][2]),
      UserRound,
      person(true),
    ],
    ["bride", t("वधूची माहिती", "Bride details"), Heart, person(false)],
    [
      "date",
      d.cat === 0
        ? t("विवाहाची माहिती", "Wedding details")
        : t("कार्यक्रमाची माहिती", "Event details"),
      CalendarDays,
      <>
        {!d.cover &&
          field(
            "together",
            "कार्यक्रमाचा उल्लेख",
            "Ceremony wording",
            "text",
            true,
          )}
        {field("date", "तारीख", "Date", "date", true)}
        {d.date && (
          <small className="wide">{digits(dateText(d.date), d.western)}</small>
        )}
        {!d.cover && (
          <>
            {field(
              "time",
              d.cat === 0
                ? "विवाह मुहूर्त"
                : d.cat === 5
                  ? "पूजेची वेळ"
                  : d.cat === 8
                    ? "मुहूर्त"
                    : "वेळ",
              d.cat === 5 ? "Puja time" : d.cat === 8 ? "Muhurta" : "Time",
              "time",
            )}
            <label>
              {t("दिवसाचा भाग", "Time of day")}
              <select
                value={d.period}
                onChange={(e) => change({ period: e.target.value })}
              >
                {periods.map((p, i) => (
                  <option key={p} value={p}>
                    {t(p, ["Morning", "Afternoon", "Evening", "Night"][i])}
                  </option>
                ))}
              </select>
            </label>
            {field(
              "when",
              "तारीख व वेळ स्वतः लिहा (ऐच्छिक)",
              "Override date and time (optional)",
              "area",
              true,
            )}
            {field("ending", "समारंभाचा उल्लेख", "Closing line", "text", true)}
            {field("placeTitle", "स्थळाचे शीर्षक", "Venue heading", "text", true)}
          </>
        )}
        {field("place", "ठिकाण", "Venue", "text", true)}
        {field("address", "संपूर्ण पत्ता", "Address", "area", true)}
        {!d.cover && (
          <>
            {field("map", "Google Maps लिंक", "Google Maps URL", "url", true)}
            {d.map && !validMap(d.map) && (
              <small className="wide">
                {t(
                  "Google Maps मधील https लिंक वापरा.",
                  "Use an HTTPS link from Google Maps.",
                )}
              </small>
            )}
            {box(t("स्थळाचा QR कोड दाखवा", "Show venue QR code"), d.qr, (v) =>
              change({ qr: v }),
            )}
            {d.qr && !d.map && (
              <small className="wide">
                {t(
                  "QR कोडसाठी लिंक भरा.",
                  "Enter a map URL to generate the QR code.",
                )}
              </small>
            )}
          </>
        )}
      </>,
    ],
    [
      "events",
      t("इतर कार्यक्रम", "Other events"),
      MapPin,
      <>
        {d.events.map((event, i) => (
          <div key={i} className="subgrid wide">
            {(["name", "date", "time", "place"] as const).map((k, j) => (
              <label key={k} className={j === 0 || j === 3 ? "wide" : ""}>
                {t(
                  ["कार्यक्रम", "तारीख", "वेळ", "स्थळ"][j],
                  ["Event", "Date", "Time", "Venue"][j],
                )}
                <input
                  type={j === 1 || j === 2 ? k : "text"}
                  value={event[k]}
                  onBlur={(e) => {
                    if (typing && e.target.type === "text")
                      events(
                        d.events.map((o, n) =>
                          n === i ? { ...o, [k]: phonetic(e.target.value) } : o,
                        ),
                      );
                  }}
                  onChange={(e) =>
                    events(
                      d.events.map((o, n) =>
                        n === i ? { ...o, [k]: e.target.value } : o,
                      ),
                    )
                  }
                />
              </label>
            ))}
            <div className="tools wide">
              <button
                disabled={!i}
                onClick={() => move(i, i - 1)}
                aria-label={t("वर", "Move up")}
              >
                <ChevronUp />
              </button>
              <button
                disabled={i === d.events.length - 1}
                onClick={() => move(i, i + 1)}
                aria-label={t("खाली", "Move down")}
              >
                <ChevronDown />
              </button>
              <button
                aria-label={t("हटवा", "Remove")}
                onClick={() => events(d.events.filter((_, n) => i !== n))}
              >
                <Trash2 />
              </button>
            </div>
          </div>
        ))}
        <div className="wide tools">
          {extraEvents[d.cat < 4 ? 0 : d.cat - 3].map(([name, english]) => (
            <button
              key={name}
              onClick={() =>
                events([
                  ...d.events,
                  { name, date: d.date, time: d.time, place: d.place },
                ])
              }
            >
              <Plus size={16} />
              {t(name, english)}
            </button>
          ))}
        </div>
      </>,
    ],
    [
      "host",
      t("निमंत्रक व संदेश", "Hosts and message"),
      Users,
      <>
        {field("message", "निमंत्रणाचा मजकूर", "Invitation message", "area", true)}
        {field("from", "आपले नम्र", "Sign-off")}
        {field("host", "निमंत्रकांचे नाव", "Host names")}
        {field("family", "कुटुंबाचे नाव", "Family name", "text", true)}
        {field("phone", "संपर्क क्रमांक", "Contact number", "tel", true)}
        {field("request", "विशेष विनंती", "Special request", "area", true)}
        {field("closing", "शेवटचा संदेश", "Closing message", "area", true)}
      </>,
    ],
    [
      "photos",
      film ? t("फोटो आणि दृश्ये", "Photos and scenes") : t("फोटो", "Photos"),
      Camera,
      <>
        {samples &&
          !d.hide.includes("photos") &&
          box(
            t("नमुन्यातील फोटो दाखवा", "Show sample photos"),
            d.showSamples,
            (showSamples) => change({ showSamples }),
          )}
        {demo && <p className="wide hint">{sampleHint}</p>}
        {portraitUploads && !demo && (
          <p className="wide hint">
            {t(
              "वर आणि वधूचे फोटो स्वतंत्रपणे निवडा. फोटो निवडल्यावर त्यांचा आकार आणि जागा बदलता येईल.",
              "Choose the groom and bride photos separately. You can adjust each photo’s size and position.",
            )}
          </p>
        )}
        {portraitUploads && (
          <div className="wide upload-pair">
            {["groom", "bride"].map((key) => {
              const label = portraitLabel(key),
                p = d.photos[key] ?? demo?.[key];
              return (
                <label key={key} className="upload-slot">
                  {p ? <img src={p.url} alt="" /> : <Camera size={26} />}
                  <strong>{label}</strong>
                  <span>
                    {p
                      ? t("फोटो बदला", "Replace photo")
                      : t("फोटो निवडा", "Choose photo")}
                  </span>
                  {fileInput(key, label)}
                </label>
              );
            })}
          </div>
        )}
        {film && !d.hide.includes("photos") && (
          <div className="wide scene-photos">
            <strong>{t("प्रत्येक दृश्यासाठी फोटो", "Photos by scene")}</strong>
            <p>
              {t(
                "फोटो बदलण्यासाठी चित्रावर दाबा. हे फोटो फक्त चित्रफितीत दिसतील.",
                "Tap a picture to replace it in the video. Your printable card stays the same.",
              )}
            </p>
            <div className="scene-grid">
              {scenes(d)
                .filter((s) => s.slot !== "portraits")
                .map(({ slot, title, image, photo }) => (
                  <div key={slot} className="scene-slot">
                    <label className="upload-slot">
                      <img
                        alt=""
                        src={photo?.url || base + "films/" + image + ".webp"}
                      />
                      <strong>{title}</strong>
                      <span>{t("फोटो बदला", "Replace photo")}</span>
                      {fileInput(
                        "scene:" + slot,
                        t("दृश्याचा फोटो", "Scene photo") + " · " + title,
                      )}
                    </label>
                    <div className="tools">
                      <button
                        type="button"
                        onClick={() => {
                          selectScene(slot);
                          if (matchMedia("(max-width: 800px)").matches)
                            tab(true);
                        }}
                      >
                        <Eye size={14} />
                        {t("पाहा", "View")}
                      </button>
                      {photo && (
                        <button
                          aria-label={
                            t("मूळ चित्र", "Reset image") + " · " + title
                          }
                          onClick={() => scenePhoto(slot)}
                        >
                          <RotateCcw size={17} />
                        </button>
                      )}
                    </div>
                    {photo && (
                      <details>
                        <summary>{t("फोटो जुळवा", "Adjust crop")}</summary>
                        {(["zoom", "x", "y"] as const).map((k, i) => (
                          <label key={k}>
                            {t(
                              ["आकार", "आडवे", "उभे"][i],
                              ["Zoom", "Horizontal", "Vertical"][i],
                            )}
                            <input
                              type="range"
                              min={i ? 0 : 1}
                              max={i ? 1 : 3}
                              step=".01"
                              value={photo[k]}
                              onChange={(e) =>
                                scenePhoto(slot, {
                                  ...photo,
                                  [k]: Number(e.target.value),
                                })
                              }
                            />
                          </label>
                        ))}
                      </details>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}
        {(portraitUploads
          ? ["groom", "bride", "couple"]
          : pair
            ? ["couple", "groom", "bride"]
            : ["event"]
        ).map((key) => {
          const p = d.photos[key],
            separate = portraitUploads && key !== "couple";
          if (separate && !p) return null;
          const title =
            key === "event"
              ? t("फोटो", "Photo")
              : key === "couple"
                ? t("जोडप्याचा फोटो", "Couple photo")
                : portraitLabel(key);
          return (
            <div className="wide subgrid" key={key}>
              {separate ? (
                <strong className="wide">{title}</strong>
              ) : (
                <label className="wide">
                  {title}
                  {demo?.[key] && (
                    <img
                      className="couple-sample"
                      src={demo[key].url}
                      alt={t("नमुन्यातील फोटो", "Sample photo")}
                    />
                  )}
                  {portraitUploads && t(" (ऐच्छिक)", " (optional)")}
                  {fileInput(key, title)}
                </label>
              )}
              {p && (
                <>
                  <div className={"crop " + (current.portrait?.frame ?? "")}>
                    <img
                      alt={title}
                      src={p.url}
                      style={{
                        objectPosition: p.x * 100 + "% " + p.y * 100 + "%",
                        transformOrigin: p.x * 100 + "% " + p.y * 100 + "%",
                        transform: "scale(" + p.zoom + ")",
                      }}
                    />
                  </div>
                  <div>
                    {range(t("आकार", "Zoom"), p.zoom, 1, 3, (zoom) =>
                      photo(key, { ...p, zoom }),
                    )}
                    {range(t("डावे / उजवे", "Horizontal"), p.x, 0, 1, (x) =>
                      photo(key, { ...p, x }),
                    )}
                    {range(t("वर / खाली", "Vertical"), p.y, 0, 1, (y) =>
                      photo(key, { ...p, y }),
                    )}
                  </div>
                  <button
                    disabled={!!removing}
                    className="secondary wide"
                    onClick={() => localCut(key, p)}
                  >
                    {removing === key
                      ? t("काम सुरू आहे…", "Processing…")
                      : t("फोटोची पार्श्वभूमी काढा", "Remove photo background")}
                  </button>
                  <button className="secondary wide" onClick={() => photo(key)}>
                    <Trash2 size={18} />
                    {t("फोटो हटवा", "Remove photo")}
                  </button>
                </>
              )}
            </div>
          );
        })}
      </>,
    ],
    [
      "design",
      t("डिझाइन सेटिंग्ज", "Design settings"),
      Palette,
      <>
        {sizePicker}
        <label className="wide">
          {t("अक्षरशैली", "Typeface")}
          <select
            value={d.font}
            onChange={(e) => change({ font: e.target.value })}
          >
            {[
              "",
              "Tiro",
              "SerifDev",
              "SansDev",
              "Kalam",
              "Rozha",
              "YatraOne",
            ].map((f, i) => (
              <option value={f} key={f}>
                {
                  [
                    t("मूळ शैली", "Original"),
                    "Tiro Marathi",
                    "Noto Serif",
                    "Noto Sans",
                    "Kalam",
                    "Rozha One",
                    "Yatra One",
                  ][i]
                }
              </option>
            ))}
          </select>
        </label>
        <label>
          {t("मजकुराचा रंग", "Text colour")}
          <input
            type="color"
            value={d.color || current.ink}
            onChange={(e) => change({ color: e.target.value })}
          />
        </label>
        <label>
          {t("पार्श्वभूमी", "Background")}
          <input
            type="color"
            value={d.bg || current.bg}
            onChange={(e) => change({ bg: e.target.value })}
          />
        </label>
        <div className="wide swatches">
          {[
            ["#fff8de", "#523422", "#972d33", t("केशरी", "Saffron")],
            ["#fff1f4", "#503138", "#972858", t("गुलाब", "Rose")],
            ["#122e36", "#fff7da", "#ffce7d", t("मोरपंखी", "Peacock")],
            ["#eef5e8", "#293e26", "#59682b", t("हिरवा", "Sage")],
            ["#292342", "#fff8ff", "#efbcfc", t("जांभळा", "Amethyst")],
          ].map(([bg, color, accent, name]) => (
            <button
              key={name}
              style={{ background: bg, color, borderColor: accent }}
              onClick={() => change({ bg, color, accent })}
            >
              {name}
            </button>
          ))}
        </div>
        <label>
          {t("नावांचा रंग", "Accent colour")}
          <input
            type="color"
            value={d.accent || d.color || current.accent}
            onChange={(e) => change({ accent: e.target.value })}
          />
        </label>
        <label className="wide">
          {t("स्वतःची पार्श्वभूमी", "Custom background")}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file)
                try {
                  change({ paper: await photoUrl(file) });
                } catch {
                  tell(t("प्रतिमा तपासा", "Check the image"));
                }
            }}
          />
        </label>
        {(d.paper || d.id === 38) &&
          range(
            t("पार्श्वभूमीवरील छटा", "Background tint"),
            d.wash ?? 0.7,
            0,
            1,
            (wash) => change({ wash }),
          )}
        {d.paper && (
          <button className="secondary" onClick={() => change({ paper: "" })}>
            {t("पार्श्वभूमी हटवा", "Clear background")}
          </button>
        )}
        {range(t("अक्षरांचा आकार", "Text size"), d.scale, 0.75, 1.7, (scale) =>
          change({ scale }),
        )}
        {range(
          t("ओळींमधील अंतर", "Line spacing"),
          d.leading,
          0.9,
          1.45,
          (leading) => change({ leading }),
        )}
        {box(t("सजावट दाखवा", "Show decorations"), d.decor, (decor) =>
          change({ decor }),
        )}
        {box(
          t("इंग्रजी अंक वापरा", "Use English numerals"),
          d.western,
          (western) => change({ western }),
        )}
        <button
          className="secondary wide"
          onClick={() =>
            change({
              color: "",
              accent: "",
              paper: "",
              wash: 0.7,
              shifts: {},
              compact: false,
              bg: "",
              scale: 1,
              leading: 1,
              font: "",
              decor: true,
            })
          }
        >
          {t("मूळ रंग व अक्षरशैली", "Restore original styling")}
        </button>
      </>,
    ],
  ];
  const downloadLabel = t("डाउनलोड करा", "Download"),
    photoLabel = t("फोटो डाउनलोड करा", "Download image");
  const pageList = (
    <>
      {screen && !tool && (
        <React.Suspense
          fallback={<p>{t("चित्रफीत तयार होत आहे…", "Preparing film…")}</p>}
        >
          <FilmPlayer
            d={filmPreview}
            focusScene={focusScene}
            t={t}
            scale={scale}
            playing={playing}
            toggle={() => setPlaying(!playing)}
          />
        </React.Suspense>
      )}
      <div
        className={screen ? "canvaslist print-proof" : "canvaslist"}
        style={{ "--zoom": scale } as React.CSSProperties}
        ref={pageRef}
        aria-label={textOf(d) || t("पत्रिकेचे पूर्वावलोकन", "Invitation preview")}
        role="img"
      />
    </>
  );
  const zoomBar = (
    <div className="tools zoom">
      <button
        aria-label={t("लहान करा", "Zoom out")}
        disabled={scale <= 0.6}
        onClick={() => zoom(scale - 0.2)}
      >
        <Minus size={18} />
      </button>
      {Math.round(scale * 100)}%
      <button
        aria-label={t("मोठे करा", "Zoom in")}
        disabled={scale >= 2.2}
        onClick={() => zoom(scale + 0.2)}
      >
        <Plus size={18} />
      </button>
      {film && (
        <button className="paper-toggle" onClick={() => showPaper(!paper)}>
          {paper ? t("चित्रफीत", "Film") : t("पत्रिका", "Card")}
        </button>
      )}
      {animated && !film && (
        <button
          className="play-motion"
          aria-label={
            playing
              ? t("अ‍ॅनिमेशन थांबवा", "Pause animation")
              : t("अ‍ॅनिमेशन सुरू करा", "Play animation")
          }
          onClick={() => setPlaying(!playing)}
        >
          {playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
      )}
      {demo && (
        <small className="sample-tag">
          {t("नमुन्यातील फोटो", "Sample photos")}
        </small>
      )}
      {!screen && visiblePages.length > 1 && (
        <span>
          {visiblePages.length} {t("पाने", "pages")}
        </span>
      )}
      {!modal && (
        <button
          onClick={() => dialog("zoom")}
          aria-label={t("पूर्ण स्क्रीन", "Full screen")}
        >
          <Maximize2 size={19} />
        </button>
      )}
    </div>
  );
  const downloadButton = (
    <button
      className="primary"
      disabled={ready !== d}
      onClick={() => dialog("download")}
    >
      <Download size={19} />
      {downloadLabel}
    </button>
  );

  const notify = notice ? (
    <div role="status" className="notice">
      {notice}
    </div>
  ) : null;
  return (
    <div className="studio">
      <div className="bar">
        <button onClick={close}>
          <ChevronLeft />
          {t("डिझाइन्स", "Designs")}
        </button>
        <div className="tools">
          <button
            aria-label={t("मागे घ्या", "Undo")}
            disabled={!past.length}
            onClick={undo}
          >
            <Undo2 />
          </button>
          <button
            aria-label={t("पुन्हा करा", "Redo")}
            disabled={!future.length}
            onClick={forward}
          >
            <Redo2 />
          </button>
          <button aria-label={t("मसुदा जतन करा", "Save draft")} onClick={save}>
            <Save />
            <span>{t("मसुदा जतन करा", "Save draft")}</span>
          </button>
          <button aria-label={en ? "मराठी" : "English"} onClick={toggle}>
            <Languages />
          </button>
        </div>
        {downloadButton}
      </div>
      <div className="mobiletabs">
        <button aria-pressed={!view} onClick={() => tab(false)}>
          {t("माहिती भरा", "Edit")}
        </button>
        <button aria-pressed={view} onClick={() => tab(true)}>
          {t("पूर्वावलोकन", "Preview")}
        </button>
      </div>
      <main className={"desk " + (view ? "view" : "")}>
        <div className="form">
          <h1>{t(categories[d.cat][1], categories[d.cat][2])}</h1>
          {source === "personalized-marathi-invitations" && (
            <p className="hint">
              {t(
                "आधी लग्नाचा तपशील भरा. त्यानंतर ‘पाहुणे’ निवडा आणि यादी जोडा.",
                "Enter the wedding details first, then choose Guest list to personalise the cards.",
              )}
            </p>
          )}
          {source === "marathi-wedding-invitation-kit" && !d.product && (
            <p className="hint">
              {t(
                "आधी नावे, तारीख आणि फोटो जोडा. त्यानंतर ‘लग्न संच’ निवडा.",
                "Add names, a date and photos first, then choose Wedding set.",
              )}
            </p>
          )}
          <div className="studio-shortcuts">
            {toolsList
              .filter(
                ([k]) =>
                  (!d.product && d.cat === 0) ||
                  !["kit", "wording"].includes(k),
              )
              .map(([key, label, Icon]) => (
                <button
                  key={key}
                  onClick={() => {
                    flush();
                    setTool(key);
                  }}
                >
                  <Icon size={17} />
                  {label}
                </button>
              ))}
          </div>
          <div className="options-row">
            {box(t("इंग्रजीतून मराठी", "Phonetic typing"), typing, setTyping)}
            {box(t("आपोआप जतन", "Autosave"), auto, (v) => {
              setAuto(v);
              status("");
              try {
                localStorage.setItem("patrika-auto", v ? "on" : "off");
              } catch {}
            })}
            {auto && (
              <small>{autoLabel || t("या उपकरणावर", "On this device")}</small>
            )}
          </div>
          {typing && (
            <p className="hint">
              {t(
                "Rahul Patil लिहा व स्पेस द्या → राहुल पाटील. शुद्धलेखन तपासा.",
                "Type Rahul Patil and press space → राहुल पाटील. Review names before export.",
              )}
            </p>
          )}
          {d.product && (
            <div className="product">
              <b>{d.heading || t("आद्याक्षरे", "Monogram")}</b>
              {field("heading", "शीर्षक", "Heading")}
              {field("groom", "वराचे नाव", "Groom name")}
              {field("bride", "वधूचे नाव", "Bride name")}
              {d.product !== "thanks" && field("date", "तारीख", "Date", "date")}
              {!["thanks", "monogram"].includes(d.product) &&
                field("place", "स्थळ", "Venue")}
              {!["thanks", "monogram"].includes(d.product) &&
                field("address", "पत्ता", "Address")}
              {d.product !== "monogram" &&
                field("message", "संदेश", "Message", "area")}
              <button
                className="secondary"
                onClick={() =>
                  change({
                    product: "",
                    cover: false,
                    shifts: {},
                    heading: categories[d.cat][3],
                    message: categories[d.cat][6],
                    size: 0,
                  })
                }
              >
                {t("पूर्ण पत्रिका बनवा", "Make full invitation")}
              </button>
            </div>
          )}
          {source === "marathi-wedding-invitation-message" && !d.product && (
            <div className="product">
              {field("message", "संदेश", "Message", "area")}
              <button
                className="secondary"
                onClick={async () => {
                  const { message } = await import("./batch");
                  try {
                    await navigator.clipboard.writeText(message(d));
                    tell(t("संदेश कॉपी झाला", "Message copied"));
                  } catch {
                    await copy();
                  }
                }}
              >
                {t("संदेश कॉपी करा", "Copy message")}
              </button>
            </div>
          )}
          <div className="options-row">
            {box(t("एका पानात बसवा", "Fit one page"), !!d.compact, (compact) =>
              change({ compact, shifts: {} }),
            )}
          </div>
          {proofWarnings}
          <div hidden={!!d.product} className="modes">
            {[false, true].map((v, i) => (
              <button
                key={i}
                aria-pressed={v === d.cover}
                onClick={() => change({ cover: v, shifts: {} })}
              >
                {v
                  ? t("मुखपृष्ठ", "Short cover")
                  : t("पूर्ण पत्रिका", "Full invitation")}
              </button>
            ))}
          </div>
          <label>
            {t("डिझाइन बदला", "Switch design")}
            <select
              value={d.id}
              onChange={(e) => {
                const id = +e.target.value;
                change({ id, shifts: {} });
                if (
                  templates[id].portrait ||
                  [37, 38].includes(id) ||
                  filmIds.includes(id)
                )
                  expand("photos");
              }}
            >
              {designsFor(d.cat).map((a) => (
                <option key={a.id} value={a.id}>
                  {t(a.mr, a.en)}
                </option>
              ))}
            </select>
          </label>
          {pairedId !== undefined && !d.product && (
            <div
              className="modes paired"
              role="group"
              aria-label={t("पत्रिका आणि व्हिडिओ", "Card and video pair")}
            >
              {[false, true].map((video) => (
                <button
                  key={String(video)}
                  aria-pressed={video === animated}
                  onClick={() => {
                    if (video !== animated)
                      change({ id: pairedId, shifts: {} });
                  }}
                >
                  {video ? <Film size={17} /> : <ImageIcon size={17} />}
                  {video ? t("व्हिडिओ", "Video") : t("पत्रिका", "Image")}
                </button>
              ))}
            </div>
          )}
          {animated && (
            <div className="motion-hint">
              <Film size={20} />
              {film
                ? t(
                    "‘इतर कार्यक्रम’ मध्ये वेळ व ठिकाण बदला किंवा कार्यक्रम काढा. चित्रफीत पाहून MP4 डाउनलोड करा.",
                    "Update or remove sample ceremonies under Other events. Preview the scenes, then download your MP4.",
                  )
                : t(
                    "पूर्वावलोकनात अ‍ॅनिमेशन पाहा. डाउनलोडमध्ये MP4 किंवा GIF निवडा.",
                    "Preview the animation, then choose MP4 or GIF under Download.",
                  )}
            </div>
          )}
          {d.cover && (
            <p className="hint">
              {t(
                "सर्व कार्यक्रम, वेळ आणि कुटुंबाचा तपशील दाखवण्यासाठी पूर्ण पत्रिका निवडा.",
                "Select Full invitation for time, events and family details.",
              )}
            </p>
          )}
          {sections
            .filter(([key]) => !d.product || ["design", "photos"].includes(key))
            .sort(([a], [b]) =>
              current.portrait || film
                ? Number(b === "photos") - Number(a === "photos")
                : 0,
            )
            .filter(
              ([key]) =>
                (key !== "bride" || pair) &&
                (!d.cover || !["host", "events"].includes(key)),
            )
            .map(([key, title, Icon, body]) => (
              <section key={key} className="panel">
                <button
                  className="opener"
                  aria-expanded={panel === key}
                  onClick={() => expand(panel === key ? "" : key)}
                >
                  <Icon size={20} />
                  {title}
                  {d.hide.includes(key) && <small>{t("लपवले", "Hidden")}</small>}
                  <ChevronDown size={18} />
                </button>
                {panel === key && (
                  <div className="fields">
                    {key !== "design" &&
                      box(
                        t("पत्रिकेवर दाखवा", "Show on invitation"),
                        !d.hide.includes(key),
                        (v) =>
                          change({
                            hide: v
                              ? d.hide.filter((k) => k !== key)
                              : [...d.hide, key],
                          }),
                      )}
                    {body}
                  </div>
                )}
              </section>
            ))}
          <div className="tools controls">
            {saved && (
              <>
                <button
                  onClick={() =>
                    change({ ...sample(saved.cat, saved.id), ...saved })
                  }
                >
                  <Save />
                  {t("मसुदा उघडा", "Restore draft")}
                </button>
                <button onClick={erase}>
                  <Trash2 />
                  {t("मसुदा हटवा", "Delete draft")}
                </button>
              </>
            )}
            <button
              onClick={() => {
                if (
                  confirm(
                    t(
                      "सर्व माहिती पुन्हा मूळ नमुन्याप्रमाणे करायची?",
                      "Reset to the original sample?",
                    ),
                  )
                )
                  change(sample(d.cat, d.id));
              }}
            >
              <RotateCcw />
              {t("पुन्हा सुरुवात करा", "Reset")}
            </button>
          </div>
        </div>
        <section className="proof">
          {zoomBar}
          {error && <p role="alert">{error}</p>}
          {!["zoom", "sample"].includes(modal) && pageList}
          <div className="actions">
            <button className="secondary" onClick={copy}>
              <Copy size={17} />
              {t("मजकूर कॉपी करा", "Copy text")}
            </button>
            {downloadButton}
          </div>
        </section>
      </main>
      <div className="bottom">
        <button
          className="secondary"
          onClick={() => {
            tab(!view);
            window.scrollTo(0, 0);
          }}
        >
          {view ? <PenLine size={18} /> : <Eye size={18} />}
          {view ? t("बदल करा", "Edit") : t("पूर्वावलोकन", "Preview")}
        </button>
        {downloadButton}
      </div>
      <dialog
        ref={overlay}
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
        className={modal === "download" ? "export" : "full"}
      >
        <div className="bar">
          <b>
            {modal === "download" ? downloadLabel : t(current.mr, current.en)}
          </b>
          <button aria-label={t("बंद करा", "Close")} onClick={dismiss}>
            <X />
          </button>
        </div>
        {modal === "download" ? (
          <div className="options">
            {demo && <p className="checks">{sampleHint}</p>}
            {proofWarnings}
            {animated && (
              <div className="motion-options">
                <strong>
                  <Film size={19} />
                  {film
                    ? t("चित्रफीत", "Wedding film")
                    : t("अ‍ॅनिमेशन", "Animation")}
                </strong>
                {film ? (
                  <>
                    <p>
                      {scenes(d).length} {t("दृश्ये", "scenes")} ·{" "}
                      {scenes(d).length * seconds} s · 720 × 1280
                    </p>
                    <label>
                      <input
                        type="checkbox"
                        disabled={busy}
                        checked={music}
                        onChange={(e) => sound(e.target.checked)}
                      />{" "}
                      {t("MP4 मध्ये संगीत जोडा", "Include music in MP4")}
                    </label>
                  </>
                ) : (
                  <>
                    <p>
                      {t(
                        "प्रत्येक पानासाठी " +
                          digits(String(seconds), false) +
                          " सेकंद · आवाजाशिवाय",
                        seconds + " seconds per page · Silent",
                      )}
                    </p>
                    <small>{t("रुंदी", "Width")} · MP4 720 px · GIF 480 px</small>
                  </>
                )}
                {progress !== null ? (
                  <div className="encoding">
                    <progress
                      value={progress}
                      max="100"
                      aria-label={t("प्रगती", "Export progress")}
                    />
                    <span>{progress}%</span>
                    <button onClick={() => job.current?.abort()}>
                      {t("रद्द करा", "Cancel")}
                    </button>
                  </div>
                ) : (
                  <div className="motion-buttons">
                    <button
                      className="primary"
                      disabled={busy || ready !== d}
                      onClick={() => exportMotion("mp4")}
                    >
                      <Download size={17} />
                      {t("MP4 व्हिडिओ", "MP4 video")}
                    </button>
                    {!film && (
                      <button
                        className="secondary"
                        disabled={busy || ready !== d}
                        onClick={() => exportMotion("gif")}
                      >
                        <Download size={17} />
                        GIF
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
            <fieldset disabled={busy}>
              {film && <strong>{t("फोटो व PDF", "Image and PDF")}</strong>}
              {sizePicker}
              <div className="modes">
                {["png", "jpg"].map((f) => (
                  <button
                    key={f}
                    aria-pressed={format === f}
                    onClick={() => choose(f)}
                  >
                    {f.toUpperCase()}
                  </button>
                ))}
              </div>
            </fieldset>
            {error && <p>{error}</p>}
            <fieldset disabled={busy || ready !== d}>
              {" "}
              {pages.length === 1 ? (
                <button className="primary" onClick={() => exportFile(format)}>
                  <Download size={19} />
                  {photoLabel}
                </button>
              ) : (
                <strong>
                  {t("प्रत्येक पानाचा फोटो जतन करा", "Save each page as an image")}
                </strong>
              )}
              {pages.length > 1 && (
                <div className="tools">
                  {pages.map((p, i) => (
                    <button
                      key={i}
                      onClick={async () =>
                        download(
                          await imageBlob(
                            p,
                            "image/" + (format === "jpg" ? "jpeg" : "png"),
                          ),
                          "patrika-" + (i + 1) + "." + format,
                        )
                      }
                    >
                      {t("पान", "Page")} {i + 1} · {format.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
              <button className="secondary" onClick={() => exportFile("pdf")}>
                <FileText size={19} />
                {t("PDF डाउनलोड करा", "Download PDF")}
              </button>
              <button
                className="secondary whatsapp"
                onClick={() => exportFile("share")}
              >
                <MessageCircle size={19} />
                {animated
                  ? t("WhatsApp वर फोटो पाठवा", "Share image on WhatsApp")
                  : t("WhatsApp वर शेअर करा", "Share on WhatsApp")}
              </button>
              <div className="tools">
                <button onClick={copy}>
                  <Copy />
                  {t("मजकूर कॉपी करा", "Copy text")}
                </button>
                <button onClick={print}>
                  <Printer />
                  {t("प्रिंट करा", "Print")}
                </button>
              </div>
            </fieldset>
            {manual && (
              <textarea
                aria-label={t("मजकूर", "Invitation text")}
                rows={5}
                ref={backup}
                readOnly
                value={textOf(d)}
              />
            )}
            <small>
              {t(
                "थेट शेअर करता येत नसल्यास डाउनलोड केलेला फोटो WhatsApp मध्ये पाठवा.",
                "If sharing is unavailable, attach the downloaded image to your chat.",
              )}
            </small>
          </div>
        ) : (
          modal && (
            <>
              {zoomBar}
              {error && <p>{error}</p>}
              {pageList}
              <div className="actions">
                <button
                  className="primary"
                  onClick={() => {
                    dialog("");
                    zoom(1);
                  }}
                >
                  {sampleMode
                    ? t("हे डिझाइन निवडा", "Use this design")
                    : t("बदल करा", "Edit")}
                </button>
                {!sampleMode && downloadButton}
              </div>
            </>
          )
        )}
        {modal && notify}
      </dialog>
      {tool && (
        <React.Suspense
          fallback={<p className="notice">{t("उघडत आहे…", "Opening…")}</p>}
        >
          <Workshop
            {...{ tool, t, d, refresh }}
            title={toolsList.find((x) => x[0] === tool)?.[1] || ""}
            change={change}
            close={() => setTool("")}
          />
        </React.Suspense>
      )}
      {!modal && notify}
    </div>
  );
}
