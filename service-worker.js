// ─── GETINCITY BROADBAND — Service Worker ─────────────────────────────────
const CACHE = "gic-v1";
const SHELL = [
  "/admin-app.html",
  "/style.css",
  "/firebase.js",
  "/auth.js",
  "/firestore.js",
  "/manifest.json",
  "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&display=swap"
];

// Install: cache shell
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL.map(u => {
      try { return new Request(u, { mode: "no-cors" }); }
      catch { return u; }
    }))).then(() => self.skipWaiting())
  );
});

// Activate: clear old caches
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: network-first, fall back to cache
self.addEventListener("fetch", (e) => {
  // Skip Firebase API calls (always network)
  if (e.request.url.includes("firebaseio.com") ||
      e.request.url.includes("googleapis.com/identitytoolkit") ||
      e.request.url.includes("firestore.googleapis.com")) {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then((res) => {
        // Cache fresh response
        if (res.ok && e.request.method === "GET") {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
