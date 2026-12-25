import { createHash } from 'node:crypto';
import { defineConfig } from 'vite';

// sw.js: همهٔ فایل‌های اپ را نگه می‌دارد تا نسخهٔ وب بدون انترنت باز شود
const offline = {
  name: 'offline',
  generateBundle(_, bundle) {
    const files = Object.keys(bundle).filter(f => /\.(js|css|woff2)$/.test(f)).sort().map(f => '/' + f);
    const id = createHash('sha256').update(files.join() + (bundle['index.html']?.source ?? Date.now())).digest('hex').slice(0, 10);
    this.emitFile({ type: 'asset', fileName: 'sw.js', source: `const C = 'khayati-${id}', FILES = ${JSON.stringify(['/', '/manifest.webmanifest', '/icon-192.png', ...files])};
addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('khayati-') && n !== C).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname === '/' || !FILES.includes(u.pathname)) e.respondWith(fetch(e.request).catch(async () => (await caches.match(u.pathname)) || Response.error()));
  else e.respondWith(caches.match(u.pathname).then(r => r || fetch(e.request)));
});
` });
  },
};

export default defineConfig({
  base: './',
  plugins: [offline],
  build: { target: ['chrome87', 'safari15'], chunkSizeWarningLimit: 700 },
});
