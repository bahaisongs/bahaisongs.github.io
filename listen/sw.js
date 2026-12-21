
const scope = new URL(self.registration.scope);
const prefix = 'bahai-songs-shell-' + encodeURIComponent(scope.pathname) + '-';
const cacheName = prefix + "93e57660628a30eb42ce71e88f6b81f33ab3f6fbed4a96f586183bcc4d2df394";
const appShell = ["bahai-songs-18acd19619668f97.js","bahai-songs-6a9602e918b1f9d1_bg.wasm","icon.svg","index.html","manifest.webmanifest","tailwind-557893c0fdee8ae2.css","tuimbe-pamoja-16.png","tuimbe-pamoja-180.png","tuimbe-pamoja-192.png","tuimbe-pamoja-32.png","tuimbe-pamoja-512.png"].map((file) => new URL(file, scope).pathname);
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
