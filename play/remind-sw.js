/* finnstergram.com/play/remind-sw.js — the daily reminder's service worker (factory/REMINDER-BRIEF.md, 8 Dec 2026).
   Scope /play/ ONLY: the root /sw.js must stay the self-removing worker that clears the old GoDaddy site.
   It never caches and never touches page requests. The push it receives carries NO content: it shows one calm, fixed line
   naming today's game (the same starting-six pick by UTC day as the homepage and /play/), and a tap opens that game
   tagged ?from=site-remind. Opening it tells the reminder Worker the reminder is still wanted (30 days unopened → it stops). */
var REMIND = 'https://finnbots-remind.finnstergram.com';

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

function today() {
  return fetch('/assets/games.json', { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) {
    var six = list.filter(function (g) { return g.start > 0; }).sort(function (a, b) { return a.start - b.start; });
    return six.length ? six[Math.floor(Date.now() / 864e5) % six.length] : null;
  }).catch(function () { return null; });
}

self.addEventListener('push', function (e) {
  e.waitUntil(today().then(function (g) {
    return self.registration.showNotification("Today's FinnBots game is ready", {
      body: g ? g.name + ' — the same game for everyone today.' : 'A new game for today.',
      icon: '/icon-192.png', badge: '/icon-192.png', tag: 'fb-daily', renotify: false,
      data: { url: g ? g.url.replace(/\/?$/, '/') + '?from=site-remind' : '/play/' }
    });
  }));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var url = (e.notification.data && e.notification.data.url) || '/play/';
  e.waitUntil(Promise.all([
    self.registration.pushManager.getSubscription().then(function (s) {
      if (!s) return;
      return fetch(REMIND + '/seen', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: s.endpoint }) }).catch(function () {});
    }),
    self.clients.openWindow(url)
  ]));
});
