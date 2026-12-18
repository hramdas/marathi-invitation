const assets = __ASSETS__,
  cacheName = "marathit-patrika-__HASH__";
// A full offline gallery includes all backgrounds, the editor and the PDF engine.
// Only download it on request. Normal visits cache assets as they are used.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "save") return;
  const page = new URL(event.data.page, self.registration.scope);
  if (!page.href.startsWith(self.registration.scope) || page.search) return;
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(cacheName);
        const urls = new Set([
          ...assets.map((file) => new URL(file, self.registration.scope).href),
          page.href,
        ]);
        const category = page.pathname.split("/").filter(Boolean).pop();
        const index = __CATEGORIES__.indexOf(category);
        if (index > 0)
          for (let i = 0; i < __COUNT__; i++)
            for (const prefix of ["", "s-"])
              urls.add(
                new URL(
                  "samples/" + prefix + index + "-" + i + ".webp",
                  self.registration.scope,
                ).href,
              );
        const queue = [...urls];
        while (queue.length) await cache.addAll(queue.splice(0, 8));
        event.ports[0].postMessage(true);
      } catch {
        event.ports[0].postMessage(false);
      }
    })(),
  );
});
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("marathit-patrika-") && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      ),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request,
    url = new URL(req.url);
  if (
    req.method !== "GET" ||
    !url.href.startsWith(self.registration.scope) ||
    url.search
  )
    return;
  if (
    req.mode !== "navigate" &&
    !/\.(webp|m4a|svg|woff2|js|css|wasm|binarypb|tflite|data)$/.test(url.pathname)
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const saved = await cache.match(req);
      if (saved && req.mode !== "navigate") return saved;
      try {
        const response = await fetch(req);
        if (response.ok && !response.redirected)
          await cache.put(req, response.clone()).catch(() => {});
        return response;
      } catch {
        return (
          saved ||
          (req.mode === "navigate" && (await cache.match("./"))) ||
          Response.error()
        );
      }
    })(),
  );
});
