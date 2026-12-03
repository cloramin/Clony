const CACHE = 'clony-v4-0-0-asset-layout';
const SHELL = [
  "./",
  "./index.html",
  "./assets/scripts/app.js",
  "./assets/scripts/upgrade.js",
  "./assets/scripts/icons.js",
  "./assets/scripts/charades.js",
  "./assets/scripts/wheel.js",
  "./assets/scripts/rollbit.js",
  "./assets/scripts/hub.js",
  "./assets/scripts/toolbar.js",
  "./assets/scripts/install.js",
  "./assets/styles/clony.css",
  "./assets/styles/wheel.css",
  "./assets/styles/wheel-fonts.css",
  "./assets/styles/rollbit.css",
  "./assets/styles/toolbar.css",
  "./assets/styles/uno-theme.css",
  "./manifest.webmanifest",
  "./assets/images/five-logo.png",
  "./assets/images/icon-32.png",
  "./assets/images/icon-192.png",
  "./assets/images/icon-512.png",
  "./assets/images/ptm-logo.png",
  "./assets/images/spy-logo.png",
  "./assets/images/uno-logo.png",
  "./assets/images/wheel-logo.png",
  "./assets/images/rollbit-logo.svg",
  "./assets/styles/wheel-fonts/vazirmatn-arabic-400-normal-DMZFCm7K.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-arabic-500-normal-C_lbnnKa.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-arabic-600-normal-CPKvAnd1.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-arabic-700-normal-Dge_DOjm.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-arabic-800-normal-Bwnt96zj.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-arabic-900-normal-BVDx3pOU.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-400-normal-BT_DHTc7.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-500-normal-6zZzgpg4.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-600-normal-D-zF-Oec.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-700-normal-9BlbvDRV.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-800-normal-e0EQwLmk.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-900-normal-DUUbkNfs.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-ext-400-normal-BdGhO0lm.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-ext-500-normal-CgxvvVrG.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-ext-600-normal-CyxCUfFz.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-ext-700-normal-BfoXmNMx.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-ext-800-normal-BzH3Tiwu.woff2",
  "./assets/styles/wheel-fonts/vazirmatn-latin-ext-900-normal-DFoB6cWj.woff2",
];
const INDEX = new URL('./index.html', self.registration.scope).href;
const ASSET_URLS = new Set(SHELL.map(file => new URL(file, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('clony-v4-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    const url = new URL(request.url);
    url.search = '';
    if (!ASSET_URLS.has(url.href)) return;
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(INDEX)) || Response.error();
    }));
    return;
  }
  if (!ASSET_URLS.has(request.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) || fetch(request)));
});
