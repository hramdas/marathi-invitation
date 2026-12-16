import { galleryPhotos } from "./portraits";
import React, { useState, useRef, useEffect } from "react";
import {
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
  Check,
  Languages,
} from "lucide-react";
import {
  base,
  T,
  Data,
  Extra,
  Photo,
  templates,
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
import { draft } from "./storage";
import { textOf } from "./draw";
import { render, photoUrl, download, makePdf, imageBlob } from "./render";
import "./editor.css";

export default function Editor({
  initial,
  preview,
  t,
  en,
  toggle,
  close,
}: {
  initial: Data;
  preview: boolean;
  t: T;
  en: boolean;
  toggle: () => void;
  close: () => void;
}) {
  const [d, set] = useState(initial),
    [past, history] = useState<Data[]>([]),
    [future, redo] = useState<Data[]>([]);
  const [view, tab] = useState(false),
    [modal, dialog] = useState(preview ? "sample" : ""),
    [scale, zoom] = useState(1);
  const [pages, setPages] = useState<HTMLCanvasElement[]>([]),
    [ready, done] = useState<Data>(),
    [busy, working] = useState(false);
  const [error, fail] = useState(""),
    [notice, tell] = useState(""),
    [saved, savedSet] = useState<Data>(),
    [format, choose] = useState("png");
  const [panel, expand] = useState(
      templates[initial.id].portrait ? "photos" : "groom",
    ),
    [manual, showText] = useState(false);
  const overlay = useRef<HTMLDialogElement>(null),
    pageRef = useRef<HTMLDivElement>(null),
    backup = useRef<HTMLTextAreaElement>(null);
  const current = templates[d.id],
    pair = d.cat < 4;
  const sampleMode = modal === "sample";
  const demo = sampleMode && !!current.portrait && pair;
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
        render(demo ? { ...d, photos: galleryPhotos(base) } : d)
          .then((ps) => {
            if (active) {
              setPages(ps);
              done(demo ? undefined : d);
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
  useEffect(() => {
    if (pageRef.current) pageRef.current.replaceChildren(...pages);
  }, [pages, modal, view]);
  const dismiss = () => {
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
  const save = async () => {
    try {
      if (
        saved &&
        !confirm(
          t(
            "आधीच्या मसुद्याऐवजी हा मसुदा जतन करायचा?",
            "Replace the previously saved draft?",
          ),
        )
      )
        return;
      await draft("put", d);
      savedSet(d);
      tell(t("मसुदा या ब्राउझरमध्ये जतन झाला.", "Draft saved in this browser."));
    } catch {
      tell(storageError);
    }
  };
  const erase = async () => {
    if (confirm(t("जतन केलेला मसुदा हटवायचा?", "Delete the saved draft?")))
      try {
        await draft("delete");
        savedSet(undefined);
        tell(t("मसुदा हटवला.", "Draft deleted."));
      } catch {
        tell(storageError);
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
  const exportFile = async (type: string) => {
    if (ready !== d) return;
    working(true);
    try {
      if (type === "pdf")
        download(await makePdf(pages, d.size === 4), "patrika.pdf");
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
          value={String(d[key])}
          onChange={(e) => change({ [key]: e.target.value })}
        />
      ) : (
        <input
          type={type}
          value={String(d[key])}
          onChange={(e) =>
            change({
              [key]: e.target.value,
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
              "वय",
              "आई-वडिलांची नावे",
              "कुटुंब",
            ][d.cat - 4],
            ["Occasion", "Hosted by", "Parents", "Age", "Parents", "Family"][
              d.cat - 4
            ],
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
      {t("पत्रिकेचा आकार", "Invitation size")}
      <select
        value={d.size}
        onChange={(e) => change({ size: +e.target.value })}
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
    change({ photos });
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
          photo(key, { url: await photoUrl(file), x: 0.5, y: 0.5, zoom: 1 });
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
  const portraitUploads = pair && current.portrait;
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
            {field("time", d.cat === 0 ? "विवाह मुहूर्त" : "वेळ", "Time", "time")}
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
          {["साखरपुडा", "हळद", "मेहंदी", "संगीत", "स्वागत समारंभ", "भोजन"].map(
            (name, i) => (
              <button
                key={name}
                onClick={() =>
                  events([
                    ...d.events,
                    { name, date: d.date, time: "10:00", place: d.place },
                  ])
                }
              >
                <Plus size={16} />
                {t(
                  name,
                  [
                    "Engagement",
                    "Haldi",
                    "Mehendi",
                    "Sangeet",
                    "Reception",
                    "Meal",
                  ][i],
                )}
              </button>
            ),
          )}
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
      t("फोटो", "Photos"),
      Camera,
      <>
        {portraitUploads && (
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
                p = d.photos[key];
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
            {["", "Tiro", "SerifDev", "SansDev"].map((f, i) => (
              <option value={f} key={f}>
                {
                  [
                    t("मूळ शैली", "Original"),
                    "Tiro Marathi",
                    "Noto Serif",
                    "Noto Sans",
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
    <div
      className="canvaslist"
      style={{ "--zoom": scale } as React.CSSProperties}
      ref={pageRef}
      aria-label={textOf(d) || t("पत्रिकेचे पूर्वावलोकन", "Invitation preview")}
      role="img"
    />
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
      {pages.length > 1 && (
        <span>
          {pages.length} {t("पाने", "pages")}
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
          <div className="modes">
            {[false, true].map((v, i) => (
              <button
                key={i}
                aria-pressed={v === d.cover}
                onClick={() => change({ cover: v })}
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
                change({ id });
                if (templates[id].portrait) expand("photos");
              }}
            >
              {templates.map((a) => (
                <option key={a.id} value={a.id}>
                  {t(a.mr, a.en)}
                </option>
              ))}
            </select>
          </label>
          {d.cover && (
            <p className="hint">
              {t(
                "सर्व कार्यक्रम, वेळ आणि कुटुंबाचा तपशील दाखवण्यासाठी पूर्ण पत्रिका निवडा.",
                "Select Full invitation for time, events and family details.",
              )}
            </p>
          )}
          {sections
            .sort(([a], [b]) =>
              current.portrait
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
                <button onClick={() => change(saved)}>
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
                {t("WhatsApp वर शेअर करा", "Share on WhatsApp")}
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
                    if (demo) setPages([]);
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
      {!modal && notify}
    </div>
  );
}
