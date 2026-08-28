self.addEventListener('install', (e) => {
    console.log('[Service Worker] Install');
});
self.addEventListener('fetch', (e) => {
    // PWA yêu cầu sự kiện fetch, dù trống vẫn hợp lệ để cài đặt
});