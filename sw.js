// Bu dosya şimdilik boştur ve uygulamanın PWA olarak tanınması için yer tutucu görevindedir.
// İlerleyen fazlarda precache ve offline stratejileri buraya eklenecektir.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Şimdilik sadece her isteği olduğu gibi geçir.
});
