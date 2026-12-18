import { useMemo, useState, useEffect, useRef, type PointerEvent } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { type Data, type T, designsFor, sample } from "./data";
import { render } from "./render";
import { layout } from "./draw";
import { batch, guestRows, formats, variant, message } from "./batch";
import { entries, removeDraft, type Entry } from "./storage";
import { groups } from "./phrases";

type Props = {
  d: Data;
  t: T;
  tool: string;
  title: string;
  change: (patch: Partial<Data>) => void;
  close: () => void;
  refresh: () => void;
};
function Thumb({ data, t }: { data: Data; t: T }) {
  const area = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let active = true;
    const box = area.current!;
    box.textContent = "…";
    render(data, data.cover, 384)
      .then((pages) => {
        if (!active) return;
        box.replaceChildren(pages[0]);
        if (pages.length > 1)
          box.append(t("पाने", "Pages") + " · " + pages.length);
      })
      .catch(() => {
        if (active)
          box.textContent = t("प्रतिमा उपलब्ध नाही", "Preview unavailable");
      });
    return () => {
      active = false;
    };
  }, [data, t]);
  return <div ref={area} className="mini-proof" />;
}
function Move({ d, t, change }: Props) {
  const [index, setIndex] = useState(0),
    [active, setActive] = useState(0);
  const [preview, setPreview] = useState<HTMLCanvasElement[]>([]);
  const [error, fail] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; target: HTMLElement } | null>(
    null,
  );
  useEffect(() => {
    let ok = true;
    render(d, d.cover, 720)
      .then((c) => {
        if (ok) setPreview(c);
      })
      .catch(() => fail(true));
    return () => {
      ok = false;
    };
  }, [d]);
  useEffect(() => {
    if (preview[index]) stage.current?.replaceChildren(preview[index]);
  }, [preview, index]);
  const ctx = document.createElement("canvas").getContext("2d")!;
  const plan = layout(ctx, d, d.cover),
    page = plan.pages[index] || [];
  let y = plan.top + (plan.maxH - page.reduce((h, r) => h + r.height, 0)) / 2;
  const regions = page.map((r, i) => {
    const key = index + "-" + i,
      [dx, dy] = d.shifts?.[key] ?? [0, 0];
    ctx.font = r.font;
    const width = r.text
      ? Math.min(plan.maxW, ctx.measureText(r.text).width + 20)
      : r.kind === "photos"
        ? plan.maxW
        : r.kind === "rule"
          ? r.size * 10
          : r.size;
    const center = y + (r.height + r.gap) / 2;
    y += r.height;
    return {
      i,
      key,
      dx,
      dy,
      center,
      width,
      height: r.size,
      caption: r.text || r.kind,
    };
  });
  function move(i: number, x: number, y: number) {
    const r = regions[i],
      mx = (1080 - r.width) / 2 - 8;
    const dx = Math.min(mx, Math.max(-mx, r.dx + x));
    const dy = Math.min(
      plan.height - r.center - r.height / 2 - 6,
      Math.max(-r.center + r.height / 2 + 6, r.dy + y),
    );
    change({ shifts: { ...d.shifts, [r.key]: [dx, dy] } });
  }
  function start(e: PointerEvent<HTMLButtonElement>, i: number) {
    e.currentTarget.setPointerCapture(e.pointerId);
    setActive(i);
    drag.current = { x: e.clientX, y: e.clientY, target: e.currentTarget };
  }
  const overlap = regions.some((a, i) =>
    regions
      .slice(i + 1)
      .some(
        (b) =>
          (a.dx || a.dy || b.dx || b.dy) &&
          Math.abs(a.center + a.dy - b.center - b.dy) <
            (a.height + b.height) / 2 &&
          Math.abs(a.dx - b.dx) < (a.width + b.width) / 2,
      ),
  );
  return (
    <>
      <p>
        {t(
          "आवश्यक ओळ किंवा फोटो ओढा. बाणांनी अचूक जागा ठरवा.",
          "Drag a line or photo. Use the arrows for small adjustments.",
        )}
      </p>
      {error && (
        <p role="alert">{t("पूर्वावलोकन उपलब्ध नाही", "Preview unavailable")}</p>
      )}
      {overlap && (
        <p role="alert">
          {t("मजकूर एकमेकांवर येत आहे.", "Elements overlap. Check the spacing.")}
        </p>
      )}
      <div
        className="move-stage"
        style={{ aspectRatio: "1080 / " + plan.height }}
      >
        <div ref={stage} />
        {regions.map((r) => (
          <button
            key={r.key}
            aria-label={r.caption}
            aria-pressed={active === r.i}
            className="hit"
            style={{
              left: (540 + r.dx - r.width / 2) / 10.8 + "%",
              width: r.width / 10.8 + "%",
              top: (100 * (r.center + r.dy - r.height / 2)) / plan.height + "%",
              height: (100 * r.height) / plan.height + "%",
            }}
            onPointerDown={(e) => start(e, r.i)}
            onPointerCancel={(e) => {
              drag.current = null;
              e.currentTarget.style.transform = "";
            }}
            onPointerMove={(e) => {
              const p = drag.current;
              if (p?.target === e.currentTarget)
                p.target.style.transform =
                  "translate(" +
                  (e.clientX - p.x) +
                  "px," +
                  (e.clientY - p.y) +
                  "px)";
            }}
            onPointerUp={(e) => {
              const p = drag.current;
              if (p?.target !== e.currentTarget) return;
              drag.current = null;
              p.target.style.transform = "";
              const scale = 1080 / stage.current!.clientWidth;
              move(r.i, (e.clientX - p.x) * scale, (e.clientY - p.y) * scale);
            }}
            onClick={() => setActive(r.i)}
          />
        ))}
      </div>
      <div className="actions">
        {[
          [-5, 0],
          [0, -5],
          [0, 5],
          [5, 0],
        ].map(([x, y], i) => (
          <button
            key={i}
            className="secondary"
            onClick={() => move(active, x, y)}
          >
            {["←", "↑", "↓", "→"][i]}
          </button>
        ))}
        <button className="secondary" onClick={() => change({ shifts: {} })}>
          {t("मूळ जागा", "Reset positions")}
        </button>
      </div>
      {plan.pages.length > 1 && (
        <select
          aria-label={t("पान", "Page")}
          value={index}
          onChange={(e) => {
            setIndex(+e.target.value);
            setActive(0);
          }}
        >
          {plan.pages.map((_, i) => (
            <option value={i} key={i}>
              {i + 1}
            </option>
          ))}
        </select>
      )}
    </>
  );
}
export default function Workshop(props: Props) {
  const { d, t, change, close, tool, title, refresh } = props;
  const choices = designsFor(d.cat);
  const [first, setFirst] = useState(0),
    [saved, setSaved] = useState<Entry[]>([]),
    [list, setList] = useState(""),
    [progress, report] = useState(""),
    [running, busy] = useState(false),
    [section, choose] = useState(0);
  const cancel = useRef<AbortController | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const names = list
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
  const guests = tool === "guests";
  const [choice, pick] = useState(0);
  const wording = groups[section][2][choice];
  const personalized =
    tool === "wording" && section !== 5
      ? message({
          ...d,
          message: wording,
          hide: d.hide.filter((k) => k !== "host"),
        })
      : "";
  const firstGuest = useMemo(
    () => ({ ...d, guest: "प्रिय " + names[0] + ",", shifts: {} }),
    [d, names[0]],
  );
  const reload = () =>
    entries()
      .then(setSaved)
      .catch(() => report(t("मसुदे उपलब्ध नाहीत", "Draft storage unavailable")));
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    document.body.style.overflow = "hidden";
    if (tool === "drafts") void reload();
    return () => {
      document.body.style.overflow = "";
      el.close();
      cancel.current?.abort();
    };
  }, []);
  async function generate() {
    const controller = (cancel.current = new AbortController());
    busy(true);
    try {
      await batch(d, guests ? names : null, report, controller.signal);
      report(t("ZIP तयार झाली", "ZIP created"));
    } catch {
      report(
        controller.signal.aborted
          ? t("थांबवले", "Cancelled")
          : t(
              "संच तयार झाला नाही. कमी नावे निवडा व पुन्हा प्रयत्न करा.",
              "Export failed. Try a smaller list.",
            ),
      );
    } finally {
      busy(false);
    }
  }
  const apply = (patch: Partial<Data>) => {
    change(patch);
    close();
  };
  return (
    <dialog
      ref={dialog}
      className="workshop"
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="bar">
        <strong>{title}</strong>
        <button onClick={close} aria-label={t("बंद करा", "Close")}>
          <X />
        </button>
      </div>
      <div className="workbody">
        {tool === "compare" && (
          <>
            <div className="actions">
              <button
                className="secondary"
                aria-label={t("मागील डिझाइन्स", "Previous designs")}
                disabled={!first}
                onClick={() => setFirst(first - 3)}
              >
                <ChevronLeft />
              </button>
              <select
                aria-label={t("तुलना", "Compare")}
                value={first}
                onChange={(e) => setFirst(+e.target.value)}
              >
                {choices
                  .filter((_, i) => i % 3 === 0)
                  .map((x, i) => (
                    <option key={x.id} value={3 * i}>
                      {3 * i + 1} – {Math.min(3 * i + 3, choices.length)} ·{" "}
                      {t(x.mr, x.en)}
                    </option>
                  ))}
              </select>
              <button
                className="secondary"
                aria-label={t("पुढील डिझाइन्स", "Next designs")}
                disabled={first + 3 >= choices.length}
                onClick={() => setFirst(first + 3)}
              >
                <ChevronRight />
              </button>
            </div>
            <div className="compare">
              {choices.slice(first, first + 3).map((x) => (
                <button
                  key={x.id}
                  onClick={() => apply({ id: x.id, shifts: {} })}
                >
                  <Thumb t={t} data={{ ...d, id: x.id, shifts: {} }} />
                  <b>{t(x.mr, x.en)}</b>
                </button>
              ))}
            </div>
            <p>
              {t(
                "डिझाइन निवडल्यावर तुमची माहिती तशीच राहील.",
                "Select a preview to keep your details in that design.",
              )}
            </p>
          </>
        )}
        {tool === "move" && <Move {...props} />}
        {tool === "drafts" && (
          <>
            <p>
              {t(
                "या ब्राउझरमधील प्रती. उघडण्याआधी सध्याची पत्रिका जतन करा.",
                "Saved on this browser. Save your current card before switching.",
              )}
            </p>
            {!saved.length && <p>{t("मसुदे नाहीत", "No saved drafts")}</p>}
            {saved.map(({ id, updated, card }) => (
              <div key={id} className="phrase">
                <div>
                  <b>
                    {card.groom}
                    {card.cat < 4 ? " · " + card.bride : ""}
                  </b>
                  <p>
                    {id === "autosave"
                      ? t("आपोआप जतन", "Autosaved")
                      : card.heading}{" "}
                    · {updated ? new Date(updated).toLocaleString() : card.date}
                  </p>
                </div>
                <div className="actions">
                  <button
                    className="primary"
                    onClick={() =>
                      apply({ ...sample(card.cat, card.id), ...card })
                    }
                  >
                    {t("उघडा", "Open")}
                  </button>
                  <button
                    className="secondary"
                    onClick={async () => {
                      if (confirm(t("ही प्रत हटवायची?", "Delete this copy?"))) {
                        await removeDraft(id);
                        await reload();
                        refresh();
                      }
                    }}
                  >
                    {t("हटवा", "Delete")}
                  </button>
                </div>
              </div>
            ))}
          </>
        )}
        {tool === "wording" && (
          <>
            <select
              aria-label={t("मजकूर शैली", "Message category")}
              value={section}
              onChange={(e) => {
                choose(+e.target.value);
                pick(0);
                report("");
              }}
            >
              {groups.map(([mr, en], i) => (
                <option key={mr} value={i}>
                  {t(mr, en)}
                </option>
              ))}
            </select>
            {personalized && (
              <div className="product">
                <strong>
                  {t("तुमच्या माहितीसह संदेश", "Message with your details")}
                </strong>
                <p lang="mr">{personalized}</p>
                <div className="actions">
                  <button
                    className="secondary"
                    onClick={() => {
                      pick((choice + 1) % groups[section][2].length);
                      report("");
                    }}
                  >
                    {t("दुसरा संदेश", "Another message")}
                  </button>
                  <button
                    className="secondary"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(personalized);
                        report(t("संदेश कॉपी झाला", "Message copied"));
                      } catch {
                        report(
                          t(
                            "वरील संदेश निवडून कॉपी करा.",
                            "Select the message above to copy it.",
                          ),
                        );
                      }
                    }}
                  >
                    {t("संदेश कॉपी करा", "Copy message")}
                  </button>
                  <button
                    className="primary"
                    onClick={() =>
                      apply({
                        message: wording,
                        cover: false,
                        shifts: {},
                        hide: d.hide.filter((x) => x !== "host"),
                      })
                    }
                  >
                    {t("पत्रिकेत वापरा", "Use on card")}
                  </button>
                </div>
                <small role="status">{progress}</small>
              </div>
            )}
            {groups[section][2].map((s, i) => (
              <div key={i} className="phrase">
                <p lang="mr">{s}</p>
                <button
                  className="secondary"
                  onClick={() =>
                    apply({
                      shifts: {},
                      [section === 5 ? "verse" : "message"]: s,
                      cover: false,
                      product: "",
                      hide: d.hide.filter(
                        (x) => x !== (section === 5 ? "start" : "host"),
                      ),
                    })
                  }
                >
                  {t("वापरा", "Insert")}
                </button>
              </div>
            ))}
          </>
        )}
        {guests && (
          <>
            <p>
              {t(
                "CSV किंवा Excel (.xlsx) मधील पहिला स्तंभ वाचला जाईल. यादी तुमच्या उपकरणावरच राहते.",
                "Use the first column of a CSV or Excel (.xlsx) file, or paste one name per line. The list stays on your device.",
              )}
            </p>
            <input
              type="file"
              aria-label={t("पाहुण्यांची यादी", "Guest list")}
              accept=".csv,.xlsx"
              disabled={running}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                e.target.value = "";
                setList("");
                report("…");
                try {
                  setList((await guestRows(file)).join("\n"));
                  report("");
                } catch {
                  report(
                    t(
                      "५ MB पर्यंतची योग्य CSV किंवा XLSX फाइल निवडा.",
                      "Choose a valid CSV or XLSX up to 5 MB.",
                    ),
                  );
                }
              }}
            />
            <textarea
              aria-label={t("नावे", "Guest names")}
              value={list}
              rows={5}
              placeholder={"राहुल व कुटुंबीय\nसौ. आरती पाटील"}
              disabled={running}
              onChange={(e) => setList(e.target.value)}
            />
            <p>
              {names.length}{" "}
              {t("पाहुणे · एका वेळी १०० पर्यंत", "guests · up to 100 per ZIP")}
            </p>
            {names.length > 0 && (
              <div className="guestproof">
                <Thumb t={t} data={firstGuest} />
              </div>
            )}
          </>
        )}
        {tool === "kit" && (
          <>
            <p>
              {t(
                "याच माहितीवरून सर्व प्रकार ZIP मध्ये मिळवा किंवा एक निवडून संपादित करा.",
                "Download the whole set or select one format to edit. Add photos first for a photo card.",
              )}
            </p>
            <div className="formats">
              {formats.map(([key, mr, en]) => (
                <button
                  disabled={running}
                  className="secondary"
                  key={key}
                  onClick={async () => {
                    if (key === "text") {
                      try {
                        await navigator.clipboard.writeText(message(d));
                        report(t("संदेश कॉपी झाला", "Message copied"));
                      } catch {
                        report(message(d));
                      }
                    } else apply(variant(d, key));
                  }}
                >
                  {t(mr, en)}
                </button>
              ))}
            </div>
          </>
        )}
        {(guests || tool === "kit") && (
          <div className="actions">
            <button
              className="primary"
              disabled={
                running ||
                (guests &&
                  (!names.length ||
                    names.length > 100 ||
                    names.some((s) => s.length > 140)))
              }
              onClick={generate}
            >
              {t("ZIP डाउनलोड करा", "Download ZIP")}
            </button>
            {running && (
              <button
                className="secondary"
                onClick={() => cancel.current?.abort()}
              >
                {t("थांबवा", "Cancel")}
              </button>
            )}
          </div>
        )}
        {guests && names.some((s) => s.length > 140) && (
          <p>
            {t("नाव १४० अक्षरांपर्यंत ठेवा.", "Use up to 140 characters per name.")}
          </p>
        )}
        {!personalized && <p role="status">{progress}</p>}
      </div>
    </dialog>
  );
}
