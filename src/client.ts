import { latest, hasDraft } from "./storage";
import type { Data } from "./data";
import { prepareMarathiFonts } from "./typography";

const one = <T extends HTMLElement = HTMLElement>(sel: string) =>
  document.querySelector<T>(sel)!;
const all = (sel: string) =>
  Array.from(document.querySelectorAll<HTMLElement>(sel));
const en = document.documentElement.lang === "en";
const t = (mr: string, english: string) => (en ? english : mr);
void prepareMarathiFonts();
const site = one("#site"),
  root = one("#editor-root"),
  lang = one<HTMLAnchorElement>(".lang");
// Locale URLs are authoritative. Carry the active gallery filter across the switch.
lang.addEventListener("click", () => {
  const active = one("[data-filter][aria-pressed=true]");
  if (active)
    try {
      sessionStorage.setItem(
        "patrika-filter",
        JSON.stringify({
          target: lang.pathname,
          filter: active.dataset.filter,
        }),
      );
    } catch {}
  try {
    localStorage.setItem("patrika-lang", en ? "mr" : "en");
  } catch {}
});

const menu = one(".hamburger"),
  types = one(".types > button");
function nav(expanded: boolean, dropdown: boolean) {
  menu.setAttribute("aria-expanded", String(expanded));
  one("nav").classList.toggle("opened", expanded);
  types.setAttribute("aria-expanded", String(dropdown));
  one(".dropdown").hidden = !dropdown;
}
const expanded = (button: HTMLElement) =>
  button.getAttribute("aria-expanded") === "true";
menu.onclick = () => nav(!expanded(menu), false);
types.onclick = () => nav(expanded(menu), !expanded(types));
document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  if (!target.closest("header") || target.closest("a")) nav(false, false);
});
one("header").addEventListener("keydown", (e) => {
  if (e.key === "Escape") nav(false, false);
});
one(".types").addEventListener("focusout", (e) => {
  if (!one(".types").contains(e.relatedTarget as Node))
    nav(expanded(menu), false);
});

const likes = new Set<number>();
try {
  const ids = JSON.parse(localStorage.getItem("patrika-likes") || "[]");
  if (Array.isArray(ids))
    ids.filter(Number.isInteger).forEach((i) => likes.add(i));
} catch {}
const filters = all("[data-filter]"),
  cards = all("[data-id]");
const more = one<HTMLButtonElement>("[data-more]");
function filter(value: number, limit = 12) {
  let count = 0;
  more.hidden = true;
  for (const b of filters)
    b.setAttribute("aria-pressed", String(Number(b.dataset.filter) === value));
  for (const card of cards) {
    const id = Number(card.dataset.id),
      group = Number(card.dataset.group);
    if (value === 0 && ++count > limit) {
      card.hidden = true;
      more.hidden = false;
      continue;
    }
    card.hidden = !(
      value === 0 ||
      value === group ||
      (value === 5 && id === 11) ||
      (value === 4 && group === 5) ||
      (value === 6 && likes.has(id)) ||
      (value === 7 && card.hasAttribute("data-maharashtrian")) ||
      (value === 8 && card.hasAttribute("data-animated")) ||
      (value === 10 && card.hasAttribute("data-film")) ||
      (value === 9 && card.hasAttribute("data-pair"))
    );
  }
  one("[data-empty]").hidden = cards.some((card) => !card.hidden);
}
more.onclick = () => {
  const next = cards.find((card) => card.hidden);
  filter(0, cards.filter((card) => !card.hidden).length + 12);
  next?.querySelector("button")?.focus({ preventScroll: true });
};
filter(Number(one("[data-filter][aria-pressed=true]")?.dataset.filter || 0));
for (const b of filters) b.onclick = () => filter(Number(b.dataset.filter));
for (const b of all("[data-like]")) {
  const id = Number(b.dataset.like);
  const sync = () => b.setAttribute("aria-pressed", String(likes.has(id)));
  sync();
  b.onclick = () => {
    if (likes.has(id)) likes.delete(id);
    else likes.add(id);
    sync();
    try {
      localStorage.setItem("patrika-likes", JSON.stringify([...likes]));
    } catch {}
    if (one("[data-filter='6']").getAttribute("aria-pressed") === "true")
      filter(6);
  };
}
try {
  const state = JSON.parse(sessionStorage.getItem("patrika-filter") || "null");
  sessionStorage.removeItem("patrika-filter");
  if (
    state?.target === location.pathname &&
    filters.some((b) => b.dataset.filter === state.filter)
  )
    filter(Number(state.filter));
} catch {}

async function refresh() {
  const saved = await hasDraft().catch(() => false);
  for (const b of all("[data-restore]")) b.hidden = !saved;
}
void refresh();

let loading = false,
  closeEditor: (() => void) | undefined;
async function open(
  button: HTMLElement,
  restore?: Data,
  resuming = false,
  savedDesign?: number,
) {
  if (loading || closeEditor) return;
  loading = true;
  if (resuming) site.hidden = true;
  button.setAttribute("aria-busy", "true");
  root.setAttribute("role", "status");
  root.textContent = t("पत्रिका उघडत आहे…", "Opening invitation…");
  try {
    const { mount, resumeCard } = await import("./mount");
    const id = restore?.id ?? savedDesign ?? Number(button.dataset.start);
    const hash = "#editor-" + id;
    const entry =
      resuming && history.state?.editor && history.state.id === id
        ? history.state
        : {
            editor: true,
            id,
            key: crypto.getRandomValues(new Uint32Array(3)).join("-"),
            back: !resuming,
            preview: button.hasAttribute("data-preview"),
            cover: button.hasAttribute("data-cover"),
            en,
          };
    if (resuming) {
      restore = await resumeCard(entry);
      if (location.hash !== hash || (!restore && savedDesign !== undefined)) {
        site.hidden = false;
        root.removeAttribute("role");
        root.textContent = "";
        return;
      }
    }
    const scroll = window.scrollY;
    root.removeAttribute("role");
    const unmount = mount(root, button, entry, restore);
    if (resuming) history.replaceState(entry, "", hash);
    else history.pushState(entry, "", hash);
    document.documentElement.lang = entry.en ? "en" : "mr";
    site.hidden = true;
    window.scrollTo({ top: 0, behavior: "instant" });
    closeEditor = () => {
      unmount();
      closeEditor = undefined;
      site.hidden = false;
      if (document.documentElement.lang !== (en ? "en" : "mr")) {
        location.replace(lang.href + "#designs");
        return;
      }
      void refresh();
      window.scrollTo({ top: scroll, behavior: "instant" });
      button.focus({ preventScroll: true });
    };
  } catch (error) {
    site.hidden = false;
    console.error("Failed to open the invitation editor", error);
    root.textContent = t(
      "पत्रिका उघडता आली नाही. पान पुन्हा लोड करून प्रयत्न करा.",
      "Could not open the editor. Reload the page and try again.",
    );
  } finally {
    loading = false;
    button.removeAttribute("aria-busy");
  }
}
for (const button of all("[data-start],[data-restore]")) {
  button.onclick = async () => {
    if (!button.hasAttribute("data-restore")) return open(button);
    const saved = await latest().catch(() => undefined);
    if (saved) {
      await open(button, saved.card);
      if (history.state?.editor)
        history.replaceState(
          { ...history.state, savedId: saved.id, updated: saved.updated },
          "",
        );
      return;
    }
    await refresh();
  };
}
function route() {
  const match = /^#editor-(\d+)$/.exec(location.hash);
  let button = match
    ? one<HTMLButtonElement>(
        '.tile[data-id="' + match[1] + '"] .choose .primary[data-start]',
      )
    : null;
  // Previously shared hashes can name a design outside this shortlist.
  if (
    !button &&
    match &&
    one("main").dataset.designs?.split(",").includes(match[1])
  ) {
    button = document.createElement("button");
    button.dataset.start = match[1];
  }
  if (closeEditor) closeEditor();
  if (button) void open(button, undefined, true);
  else if (
    match &&
    history.state?.editor &&
    history.state.id === Number(match[1])
  ) {
    // A saved draft can be opened from a different occasion's gallery.
    const resume =
      one<HTMLElement>("[data-restore]") || one<HTMLElement>("[data-start]");
    void open(resume, undefined, true, Number(match[1]));
  }
}
window.addEventListener("popstate", route);
route();
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");
  const button = one<HTMLButtonElement>("[data-offline]");
  const status = one("[data-status]");
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register(base + "sw.js");
      const worker = (await navigator.serviceWorker.ready).active;
      if (!worker) return;
      button.hidden = false;
      button.onclick = () => {
        button.disabled = true;
        status.textContent = t("जतन करत आहे…", "Saving designs and editor…");
        const channel = new MessageChannel();
        channel.port1.onmessage = (e) => {
          status.textContent = e.data
            ? t("ऑफलाइन वापरासाठी तयार", "Ready for offline use")
            : t("जतन झाले नाही. पुन्हा प्रयत्न करा.", "Could not save. Try again.");
          button.disabled = false;
          channel.port1.close();
        };
        worker.postMessage(
          {
            type: "save",
            page: location.pathname,
            category: one("main[data-category]").dataset.category,
          },
          [channel.port2],
        );
      };
    } catch {}
  });
}

// Load the small motion renderer only when an animated design comes into view.
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const motionCards = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        const canvas = entry.target as HTMLCanvasElement;
        motionCards.unobserve(canvas);
        void import("./motion")
          .then(({ play }) => play(canvas, Number(canvas.dataset.motion)))
          .catch(() => {
            /* Keep the static poster when offline. */
          });
      }
  });
  for (const card of all("canvas[data-motion]")) motionCards.observe(card);
}
