
const scope = new URL(self.registration.scope);
const prefix = 'bahai-songs-shell-' + encodeURIComponent(scope.pathname) + '-';
const cacheName = prefix + "6875c9f3cf1d0943cbccae92061bca15c8a36c2fbc3e8024be8f6dd8d999d264";
const appShell = ["bahai-songs-a4edde8ae0a65590_bg.wasm","bahai-songs-c35a69a2c00e0b30.js","icon.svg","index.html","manifest.webmanifest","tailwind-0d402461aee2c729.css"].map((file) => new URL(file, scope).pathname);
const index = new URL('index.html', scope).pathname;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(appShell.map((path) => new Request(path, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== 'GET' || request.headers.has('Range')) return;
  const path = request.mode === 'navigate' && url.pathname === scope.pathname ? index : url.pathname;
  if (appShell.includes(path)) {
    event.respondWith(caches.open(cacheName).then(async (cache) => (await cache.match(path)) || fetch(request)));
  }
});
