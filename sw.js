/* 小树苗英语跟读 - 离线缓存 Service Worker */
const CACHE = 'kids-reading-v5';
const BOOK_KEYS = [
  'shapes','spring','maria','carlos','bedtime','bake','rain','insect',
  'snake','rabbits','icolor','bird','halloween','places',
  'plant','birds','fall','jungle','nap','winter','eggs','ocean','chicken','rainfair'
];
const ASSETS = [
  './', './index.html', './css/style.css', './js/data.js', './js/app.js',
  './manifest.json', './icon-192.png', './icon-512.png',
  ...BOOK_KEYS.flatMap(k => [
    `./assets/${k}-cover.jpg`,
    ...Array.from({length:8},(_,i)=>`./assets/${k}-0${i+1}.jpg`)
  ])
];

self.addEventListener('install', e => {
  // 逐个缓存，单个资源失败不影响整体注册（鉴权/网络波动时更稳）
  e.waitUntil(
    caches.open(CACHE).then(c =>
      Promise.allSettled(ASSETS.map(u => c.add(u).catch(() => null)))
    ).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  // HTML/JS/CSS 采用「网络优先」，保证发布更新后用户能拿到最新版本；离线时回退缓存
  if (req.mode === 'navigate' || /\.(html|css|js)$/.test(new URL(req.url).pathname)) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }
  // 图片等静态资源缓存优先
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(req, copy));
      return res;
    }))
  );
});
