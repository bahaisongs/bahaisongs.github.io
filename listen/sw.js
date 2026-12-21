
const scope = new URL(self.registration.scope);
const prefix = 'bahai-songs-shell-' + encodeURIComponent(scope.pathname) + '-';
const cacheName = prefix + "cf3af67544a06f5ec69fd88d53d77616589d0a9b57f61b7177f4a023e5cd6817";
const appShell = ["bahai-songs-91bf9dd3af6e5261_bg.wasm","bahai-songs-de243f4e15578680.js","icon.svg","index.html","manifest.webmanifest","tailwind-8d121c3409eb49c0.css","tuimbe-pamoja-16.png","tuimbe-pamoja-180.png","tuimbe-pamoja-192.png","tuimbe-pamoja-32.png","tuimbe-pamoja-512.png"].map((file) => new URL(file, scope).pathname);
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
