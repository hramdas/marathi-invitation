import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import { App } from "./App";
import "./fonts.css";
import "./style.css";
import { prepareMarathiFonts } from "./typography";
void prepareMarathiFonts();
const el = document.getElementById("root")!;
const path = location.pathname
  .slice(import.meta.env.BASE_URL.length)
  .split("/")[0];
const app = <App path={path} />;
if (el.children.length) hydrateRoot(el, app);
else createRoot(el).render(app);
if (import.meta.env.PROD && "serviceWorker" in navigator)
  window.addEventListener("load", () =>
    navigator.serviceWorker
      .register(import.meta.env.BASE_URL + "sw.js")
      .catch(() => {}),
  );
