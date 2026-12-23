const CACHE_NAME = "stoman-offline-v32";
const ASSETS = [
  "./",
  "./index.html",
  "./portal.html",
  "./stoman.html",
  "./manifest.json",
  "./icon.png",
  "./quran.html",
  "./pushto-audio.html",
  "./tafsir-ps.json",
  "./siraji.html",
  "./miras.html",
  "./arham.html",
  "./namaz.html",
  "./namaz-guide.html",
  "./qaza.html",
  "./quiz.html",
  "./ramadan.html",
  "./zakat.html",
  "./hajj.html",
  "./janaza.html",
  "./asma.html",
  "./live.html",
  "./about.html",
  "./friend.html",
  "./me1.jpg",
  "./me2.jpg",
  "./me3.jpg",
  "./me4.jpg",
  "./me5.jpg",
  "./me6.jpg",
  "./me7.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (!event.request.url.startsWith(self.location.origin)) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: true }).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === "navigate") {
            return caches.match("./portal.html");
          }
          return Response.error();
        })
      )
  );
});
