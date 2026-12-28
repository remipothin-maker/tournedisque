// Réseau d'abord, copie locale en secours : une mise à jour arrive dès l'ouverture suivante.
// Seuls les fichiers de l'appli sont gardés, jamais la musique.
const CACHE = 'kamehamezik-10';
const FILES = ['./', 'songs.js', 'logos.js', 'manifest.webmanifest', 'icons/kamehamezik-192.png', 'icons/kamehamezik-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^(tournedisque|zikoreilles|kamehamezik)-/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // no-cache : on demande toujours à GitHub si le fichier a changé
  e.respondWith(fetch(e.request, e.request.mode === 'navigate' ? { cache: 'no-cache', credentials: 'same-origin' } : { cache: 'no-cache' }).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
