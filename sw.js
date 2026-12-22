const CACHE_NAME = "stoman-offline-v10";
const CORE_FILES = [
  "./",
  "./index.html",
  "./portal.html",
  "./stoman.html",
  "./quran.html",
   "./siraji.html",
  "./live.html", 
  "./pushto-audio.html",
  "./miras.html",
  "./zakat.html",
  "./ramadan.html",
  "./qaza.html",
  "./asma.html",
  "./tafsir-ps.json",
  "./manifest.json",
  "./icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        CORE_FILES.map((file) =>
          cache.add(file).catch(() => {})
        )
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  if (url.protocol !== "http:" && url.protocol !== "https:") return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(req, copy).catch(() => {});
          });
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === "navigate") {
          const fallbackHome = await caches.match("./stoman.html");
          if (fallbackHome) return fallbackHome;
          const fallbackPortal = await caches.match("./portal.html");
          if (fallbackPortal) return fallbackPortal;
        }
        return new Response("", { status: 504, statusText: "Offline" });
      })
  );
});
