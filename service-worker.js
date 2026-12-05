
const CACHE_NAME = "mind-code-v7";

const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./tecnologia-academia.js"
];

// Instalação e armazenamento dos ficheiros essenciais
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

// Ativação e limpeza das versões antigas
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key =>
          key.startsWith("mind-code-") &&
          key !== CACHE_NAME
        )
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

// Gestão das requisições
self.addEventListener("fetch", event => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Não interceptar pedidos para outros domínios
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Páginas: tentar primeiro a Internet
    if (request.mode === "navigate") {
      try {
        const response = await fetch(request);

        if (response && response.ok) {
          await cache.put(request, response.clone());
        }

        return response;

      } catch (error) {
        return (
          await cache.match(request) ||
          await cache.match("./index.html") ||
          await cache.match("./")
        );
      }
    }

    // Outros recursos: procurar primeiro no cache
    const cached = await cache.match(request);

    if (cached) return cached;

    try {
      const response = await fetch(request);

      if (
        response &&
        response.ok &&
        response.type === "basic"
      ) {
        await cache.put(request, response.clone());
      }

      return response;

    } catch (error) {
      return Response.error();
    }
  })());
});
