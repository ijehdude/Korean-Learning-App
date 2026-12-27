// Offline support. Network first, so a new deploy shows up immediately and modules never mix versions;
// the saved copy is used when the network is missing or too slow. tests/shell.test.js checks this list against the disk.
const CACHE = 'malmun-1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/fonts.css', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable.png',
  'fonts/display-core.woff2', 'fonts/sans-400-core.woff2', 'fonts/sans-600-core.woff2',
  'js/main.js', 'js/dom.js', 'js/store.js', 'js/words.js', 'js/keyboard.js', 'js/dialogue.js', 'js/writing.js', 'js/player.js',
  'js/lib/hangul.js', 'js/lib/fsrs.js', 'js/lib/conjugate.js', 'js/lib/analyze.js', 'js/lib/numbers.js', 'js/lib/speech.js',
  'js/views/today.js', 'js/views/course.js', 'js/views/hangul.js', 'js/views/review.js', 'js/views/practice.js', 'js/views/read.js', 'js/views/me.js',
  'content/index.js', 'content/hangul.js', 'content/stage1.js', 'content/stage2.js', 'content/stage3.js', 'content/stage4.js', 'content/packs.js', 'content/stories.js', 'content/phrasebook.js', 'content/glossary.js',
];
const SLOW = 4000;

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(e.request, { ignoreSearch: true });
    const fresh = fetch(e.request).then((res) => { if (res.ok) e.waitUntil(cache.put(e.request, res.clone())); return res; });
    if (!saved) return fresh;
    const slow = new Promise((resolve) => { setTimeout(() => resolve(saved), SLOW); });
    return Promise.race([fresh.catch(() => saved), slow]);
  })());
});
