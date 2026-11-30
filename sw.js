const CACHE = 'khusrawiya-v1';
const FILES = ['./','./index.html','./shar3ia.html','./kawnia.html','./manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k!==CACHE ? caches.delete(k) : null))));
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).then(f => {
      let copy = f.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return f;
    }).catch(()=> caches.match('./index.html')))
  );
});
