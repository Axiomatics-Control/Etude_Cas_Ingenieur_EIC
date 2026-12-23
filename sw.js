// Service worker : garde l'appli hors ligne et prépare les mises à jour en arrière-plan.
// VERSION et FICHIERS sont écrits par outils/publier.py : ne pas les modifier à la main.
const VERSION = 'eic-2.1.1';
const FICHIERS = ["./", "index.html", "manifest.webmanifest", "app.css", "app.js", "belcourt.js", "cas.js", "cours1.js", "cours2.js", "cours3.js", "cours4.js", "entretien.js", "figures.js", "maj.js", "memo.js", "moteur.js", "parcours-offre.js", "parcours.js", "polices.css", "recruteur.js", "reponses.js", "services.js", "sims-offre.js", "sims.js", "versions.js", "fonts/barlow-400.woff2", "fonts/barlow-500.woff2", "fonts/barlow-600.woff2", "fonts/barlow-semi-condensed-500.woff2", "fonts/barlow-semi-condensed-600.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];

self.addEventListener('install', e => e.waitUntil(caches.open(VERSION)
  // Le numéro de version dans l'adresse évite de recevoir un ancien fichier gardé par un cache intermédiaire.
  .then(c => Promise.all(FICHIERS.map(async f => { const r = await fetch(f + '?v=' + VERSION, { cache: 'reload' }); if (!r.ok) throw Error(f); await c.put(f, r); })))
  .then(() => self.skipWaiting()))); // actif tout de suite ; c'est maj.js qui choisit quand recharger la page
// Le domaine est partagé avec d'autres applis : on n'efface que les caches « eic- ».
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('eic-') && n !== VERSION).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'eic-active') self.skipWaiting(); }); // bouton « Mettre à jour » des versions 2.1.0 et avant
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/version.json')) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(r, { ignoreSearch: true })
    .then(t => t || fetch(r).catch(() => r.mode === 'navigate' ? c.match('index.html') : Response.error()))));
});
