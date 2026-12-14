const CACHE = 'manabikko-v5';
const FILES = ['./', './index.html', './style.css', './app.js', './js/core.js', './js/moji.js', './js/kazu.js', './js/chie.js', './js/seikatsu.js', './js/parent.js', './manifest.json', './icon.svg', './apple-touch-icon.png', './icon-512.png'];
self.addEventListener('install', (event) => event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES))));
self.addEventListener('activate', (event) => event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))));
self.addEventListener('fetch', (event) => event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request).then((response) => { const copy = response.clone(); caches.open(CACHE).then((cache) => cache.put(event.request, copy)); return response; }))));
