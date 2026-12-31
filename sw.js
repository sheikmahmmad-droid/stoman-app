const CACHE_NAME = "stoman-offline-v265";
const ASSETS = [
  "./",
  "./index.html",
  "./portal.html",
  "./manifest.json",
  "./icon.png",
  "./about.html",
  "./arham.html",
  "./asma.html",
  "./asma1.html",
  "./books.html",
  "./book-2.js",
  "./book-3.js",
  "./cards-data.js",
  "./fatiha.jpg",
  "./friend.html",
  "./hajj.html",
  "./history.html",
  "./i18n.js",
  "./janaza.html",
  "./kids.html",
  "./learn-quran.html",
  "./live.html",
  "./location-sync.js",
  "./me1.jpg",
  "./me2.jpg",
  "./me3.jpg",
  "./me4.jpg",
  "./me5.jpg",
  "./me6.jpg",
  "./me7.jpg",
  "./miras.html",
  "./namaz-guide.html",
  "./namaz.html",
  "./prayer-hub.html",
  "./preview-3d.html",
  "./pushto-audio.html",
  "./qaza.html",
  "./quiz.html",
  "./quotes.html",
  "./quran-kids-offline.html",
  "./quran.html",
  "./ramadan.html",
  "./share-card.html",
  "./siraji.html",
  "./siraji.pdf",
  "./stoman (2).mp3",
  "./stoman-ai.html",
  "./stoman-extras.html",
  "./stoman.html",
  "./tafsir-ps.json",
  "./tajweed-mode.html",
  "./tracker.html",
  "./zakat.html"
];

function extractLocalLinks(htmlText, baseUrl) {
  const found = new Set();
  const attrRegex = /(?:href|src)\s*=\s*["']([^"'#?]+)(?:[?#][^"']*)?["']/gi;
  let match;
  while ((match = attrRegex.exec(htmlText)) !== null) {
    const raw = match[1].trim();
    if (!raw || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw)) continue;
    try {
      const resolved = new URL(raw, baseUrl);
      if (resolved.origin === self.location.origin) {
        found.add(resolved.href);
      }
    } catch (e) {}
  }
  return Array.from(found);
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        ASSETS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })).catch(() => {})
        )
      );

      // له index.html، portal.html او stoman.html څخه ټولې پاتې پاڼې او JS/CSS فایلونه په خپله خوندي کوي
      const entryPages = ["./index.html", "./portal.html", "./stoman.html"];
      for (const entry of entryPages) {
        try {
          const entryUrl = new URL(entry, self.location.href).href;
          const res = await fetch(entryUrl, { cache: "reload" });
          if (!res || !res.ok) continue;
          const html = await res.clone().text();
          await cache.put(entryUrl, res);

          const links = extractLocalLinks(html, entryUrl);
          for (const link of links) {
            try {
              const subRes = await fetch(link, { cache: "reload" });
              if (!subRes || !subRes.ok) continue;
              await cache.put(link, subRes.clone());

              const ct = subRes.headers.get("content-type") || "";
              if (ct.includes("text/html")) {
                const subHtml = await subRes.text();
                const subAssets = extractLocalLinks(subHtml, link);
                for (const asset of subAssets) {
                  try {
                    const assetRes = await fetch(asset, { cache: "reload" });
                    if (assetRes && assetRes.ok) {
                      await cache.put(asset, assetRes);
                    }
                  } catch (e) {}
                }
              }
            } catch (e) {}
          }
        } catch (e) {}
      }
    })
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
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put("./cards-data.js", copy));
          }
          return res;
        })
        .catch(() => caches.match("./cards-data.js"))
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
        .catch(() => cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined));

      return cached || networkFetch;
    })
  );
});
