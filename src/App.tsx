import React, { useState, useEffect, Suspense, lazy, useRef } from "react";
import { Home, Header } from "./Home";
import { type Data, T } from "./data";
const Editor = lazy(() => import("./Editor"));
export function App({ path }: { path: string }) {
  const [en, lang] = useState(false),
    [editor, set] = useState<{ d: Data; preview: boolean } | null>(null);
  const scroll = useRef(0);
  useEffect(() => {
    try {
      lang(localStorage.getItem("patrika-lang") === "en");
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "mr";
    try {
      localStorage.setItem("patrika-lang", en ? "en" : "mr");
    } catch {}
  }, [en]);
  const t: T = (m, e) => (en ? e : m);
  const toggle = () => lang(!en);
  useEffect(() => {
    const close = () => {
      if (editor) {
        set(null);
        requestAnimationFrame(() =>
          window.scrollTo({ top: scroll.current, behavior: "instant" }),
        );
      }
    };
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, [editor]);
  const open = (d: Data, preview = false) => {
    scroll.current = window.scrollY;
    history.pushState({}, "", "#editor");
    set({ d, preview });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  return (
    <>
      <div hidden={!!editor}>
        <Header {...{ en, t, toggle }} />
        <Home editing={!!editor} {...{ path, t, open }} />
      </div>
      {editor && (
        <Suspense
          fallback={<p role="status">{t("पत्रिका उघडत आहे…", "Opening…")}</p>}
        >
          <Editor
            initial={editor.d}
            preview={editor.preview}
            {...{ t, en, toggle }}
            close={() => history.back()}
          />
        </Suspense>
      )}
    </>
  );
}
