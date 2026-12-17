const assets = __ASSETS__,
  cacheName = "marathit-patrika-__HASH__";
self.addEventListener("install", (event) =>
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets))),
);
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
    !/\.(webp|svg|woff2|js|css)$/.test(url.pathname)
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
          await cache.put(req, response.clone());
        return response;
      } catch {
        return saved || (await cache.match("./")) || Response.error();
      }
    })(),
  );
});
