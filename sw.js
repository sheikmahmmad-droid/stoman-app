const CACHE_NAME = "stoman-offline-v221";
const ASSETS = [
  "./",
  "./index.html",
  "./portal.html",
  "./manifest.json",
  "./icon.png",
  "./about.html",
  "./arham.html",
  "./asma.html",
  "./cards-data.js",
  "./friend.html",
  "./hajj.html",
  "./janaza.html",
  "./kids.html",
  "./i18n.js",
  "./live.html",
  "./miras.html",
  "./namaz-guide.html",
  "./namaz.html",
  "./pushto-audio.html",
  "./qaza.html",
  "./quiz.html",
  "./quran.html",
  "./ramadan.html",
  "./share-card.html",
  "./siraji.html",
  "./stoman.html",
  "./stoman-ai.html",
  "./tafsir-ps.json",
  "./tracker.html",
  "./zakat.html"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        ASSETS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => {})
        )
      )
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
          return null;
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.endsWith("/cards-data.js") && url.search) {
    event.respondWith(
      fetch(req).catch(() => caches.match("./cards-data.js"))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
