
const CACHE_NAME = "tcgen-app-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheNames = await caches.keys();

      await Promise.all(
        cacheNames
          .filter((name) => name.startsWith("tcgen-") && name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );

      await self.clients.claim();
    })()
  );
});

// Do not intercept or cache application/API requests.
// TCGen's agent execution requires live backend connectivity.
self.addEventListener("fetch", (event) => {
  // Intentionally no caching.
});
