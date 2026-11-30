var CACHE = 'khusrawiya-v3';
var FILES = ['./','./index.html','./shar3ia.html','./kawnia.html','./manifest.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){ if(k !== CACHE) return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.url.indexOf('http') !== 0) return;
  e.respondWith(fetch(e.request).then(function(res){
    var copy = res.clone();
    caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
    return res;
  }).catch(function(){
    return caches.match(e.request).then(function(cached){
      if(cached) return cached;
      if(e.request.mode === 'navigate') return caches.match('./index.html');
    });
  }));
});
