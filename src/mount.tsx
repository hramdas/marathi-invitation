// This editor mounts outside Astro's island hydration. Initialize Fast Refresh
// before importing any React components. Vite empties this module in production.
import "@vitejs/plugin-react/preamble";
import { createRoot } from "react-dom/client";
import { useState } from "react";
import Editor from "./Editor";
import { sample, type Data } from "./data";
import { resumeCard, type EditorEntry } from "./editor-state";
export { resumeCard };

export function mount(
  node: HTMLElement,
  button: HTMLElement,
  entry: EditorEntry,
  saved?: Data,
) {
  const main = document.querySelector("main")!;
  const initial: Data = saved
    ? { ...sample(saved.cat, saved.id), ...saved }
    : {
        ...sample(Number(main.dataset.category), Number(button.dataset.start)),
        ...JSON.parse(main.dataset.preset!),
        cover: entry.cover,
      };
  const insert = button.dataset.insert;
  if (!saved && (insert === "verse" || insert === "message"))
    initial[insert] = button.parentElement!.querySelector("p")!.textContent!;
  const preview = entry.preview;
  function Studio() {
    const [en, setEn] = useState(entry.en);
    return (
      <Editor
        initial={initial}
        entry={entry}
        source={saved ? "" : main.dataset.path}
        inserted={insert}
        preview={preview}
        en={en}
        t={(mr, eng) => (en ? eng : mr)}
        toggle={() => {
          setEn(!en);
          document.documentElement.lang = en ? "mr" : "en";
          try {
            localStorage.setItem("patrika-lang", en ? "mr" : "en");
          } catch {}
        }}
        close={() => {
          if (entry.back) history.back();
          else {
            history.replaceState(
              null,
              "",
              location.pathname + location.search + "#designs",
            );
            window.dispatchEvent(new PopStateEvent("popstate"));
          }
        }}
      />
    );
  }
  const root = createRoot(node);
  root.render(<Studio />);
  return () => root.unmount();
}
