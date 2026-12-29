// Keeps the app working without signal. The page comes from the internet when there is signal (so updates arrive)
// and from the copy saved on the phone when there isn't. Change VERSION when the CORE or PICTURES list changes.
const VERSION = "caperefer-v5";
const CORE = ["./", "index.html", "privacy.html", "manifest.webmanifest", "logo.svg", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];
const PICTURES = ["reference/drainage-areas-1.jpg", "reference/drainage-areas-2.jpg", "reference/drainage-areas-3.jpg", "reference/drainage-poster.jpg"];

// the app itself must be saved; a picture that fails on a weak signal is not a reason to have no offline app
// ("reload": straight from GitHub, not the browser's own copy, which can be 10 minutes old)
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(async c => {
    await c.addAll(CORE.map(u => new Request(u, { cache: "reload" })));
    await Promise.allSettled(PICTURES.map(u => c.add(u)));
  }).then(() => self.skipWaiting()));
});
// only this app's old copies: other pages on the same address keep theirs
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && /^(v\d+|caperefer-.*)$/.test(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;   // feedback goes straight out
  if (req.mode === "navigate") {
    // a page: fresh when the internet answers within 3 s, otherwise the saved copy. Each page is saved under its own name:
    // the privacy page must never replace the app
    const key = /\/(index\.html)?$/.test(url.pathname) ? "index.html" : url.pathname;
    e.respondWith((async () => {
      const cache = await caches.open(VERSION);
      // "no-cache": ask GitHub whether the page changed, instead of reusing the browser's copy for up to 10 minutes
      const fresh = fetch(req.url, { cache: "no-cache" });
      // slower than 3 s: still saved when it arrives, so a weak signal gets the update at the next open
      e.waitUntil(fresh.then(res => { if (res.status === 200) return cache.put(key, res.clone()); }).catch(() => {}));
      const saved = await cache.match(key);
      if (!saved) return fresh;
      try {
        const res = await Promise.race([fresh, new Promise((_, fail) => setTimeout(fail, 3000))]);
        return res.ok ? res : saved;   // GitHub itself down (an error page): the saved copy
      } catch { return saved; }
    })());
    return;
  }
  // icons and reference pictures: the saved copy straight away, refreshed in the background
  e.respondWith(caches.open(VERSION).then(async cache => {
    const saved = await cache.match(req);
    const fresh = fetch(req).then(res => { if (res.status === 200) cache.put(req, res.clone()); return res; }).catch(() => saved || Response.error());
    return saved || fresh;
  }));
});
