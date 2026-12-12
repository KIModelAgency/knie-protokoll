// Knie-Protokoll: hält die App offline verfügbar.
// Bei jeder Änderung an index.html die Versionsnummer erhöhen, damit Handys die neue Version laden.
const CACHE = 'knie-v6';
const PREFIX = 'knie-';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Nur eigene alte Caches löschen: auf GitHub Pages teilen sich alle Projekte eines Kontos dieselbe Adresse.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Netz mit Zeitlimit: im Studio mit schlechtem Empfang nicht ewig warten.
function fetchWithTimeout(req, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    fetch(req).then(r => { clearTimeout(t); resolve(r); }, err => { clearTimeout(t); reject(err); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Seite selbst: erst Netz (für Updates, max. 3 s), sonst Cache. Nur gültige Antworten speichern.
  if (req.mode === 'navigate') {
    e.respondWith(
      fetchWithTimeout(req, 3000)
        .then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); } return r; })
        .catch(() => caches.match('./index.html').then(hit => hit || fetch(req)))
    );
    return;
  }
  // Eigene Dateien und Schriften: erst Cache, dann Netz
  if (url.origin === location.origin || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })));
  }
});
