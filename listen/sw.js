
const scope = new URL(self.registration.scope);
const prefix = 'bahai-songs-shell-' + encodeURIComponent(scope.pathname) + '-';
const cacheName = prefix + "f94575634759aedab4edfc9700ae99f1ac2115dba00b2ba52262bd872802299c";
const appShell = ["bahai-songs-45b9cbe1e8ddc920_bg.wasm","bahai-songs-de243f4e15578680.js","icon.svg","index.html","manifest.webmanifest","tailwind-9087ab94921d06d8.css"].map((file) => new URL(file, scope).pathname);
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
