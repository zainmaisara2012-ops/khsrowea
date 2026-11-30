// خسروية - Service Worker - يعمل بدون نت
const CACHE = 'khusrawiya-v2';
const FILES = [
  './',
  './index.html',
  './shar3ia.html',
  './kawnia.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

// 1. التثبيت - حفظ كل الملفات
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

// 2. التفعيل - حذف الكاش القديم
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => k !== CACHE ? caches.delete(k) : null)
    )).then(() => self.clients.claim())
  );
});

// 3. الجلب - إذا في نت جيب جديد، إذا ما في نت جيب من الحفظ
self.addEventListener('fetch', e => {
  // تجاهل طلبات غير http
  if (!e.request.url.startsWith('http')) return;

  e.respondWith(
    fetch(e.request).then(res => {
      // حفظ نسخة جديدة
      let copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => {
      // بدون نت - جيب من الكاش
      return caches.match(e.request).then(cached => {
        if (cached) return cached;
        // إذا الصفحة مو محفوظة، رجع للرئيسية
        if (e.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
