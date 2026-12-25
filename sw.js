// Service worker di Registro Ore: permette di usare l'app senza connessione.
// Va tenuto nella stessa cartella del file HTML dell'app.
const CACHE = 'registro-ore-v1.4';
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Sora:wght@300;400;600;700&display=swap';
const XLSX_LIB = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
const EXTERNAL_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdnjs.cloudflare.com'];

// Alla prima visita salva la pagina, i font e la libreria XLSX
self.addEventListener('install', e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const pages = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  await Promise.all(pages.map(p => cache.add(p.url.split('#')[0])));

  // Le risorse esterne non devono bloccare l'installazione se non rispondono
  await cache.add(XLSX_LIB).catch(() => {});
  try {
    const res = await fetch(FONT_CSS);
    if (res.ok) {
      const css = await res.clone().text();
      await cache.put(FONT_CSS, res);
      const fonts = [...css.matchAll(/url\((https:[^)]+)\)/g)].map(m => m[1]);
      await Promise.all(fonts.map(u => cache.add(u).catch(() => {})));
    }
  } catch {}
  await self.skipWaiting();
})()));

// Elimina le cache delle versioni precedenti
self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('registro-ore-') && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

async function fromNetworkAndStore(request, options) {
  const res = await fetch(request, options);
  if (res.ok || res.type === 'opaque') {
    const cache = await caches.open(CACHE);
    await cache.put(request, res.clone());
  }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (req.mode === 'navigate') {
    // Pagina: prima la rete (così arrivano gli aggiornamenti), se manca la copia salvata
    e.respondWith(
      fromNetworkAndStore(req, { cache: 'no-cache' })
        .catch(async () => (await caches.match(req, { ignoreSearch: true })) || Response.error())
    );
  } else if (EXTERNAL_HOSTS.includes(url.hostname)) {
    // Font e libreria non cambiano: prima la copia salvata
    e.respondWith(caches.match(req, { ignoreVary: true }).then(r => r || fromNetworkAndStore(req)));
  }
});
