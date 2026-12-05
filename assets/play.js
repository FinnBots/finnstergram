/* finnstergram.com/play — where the FinnBots home-screen icon opens (manifest.webmanifest start_url; 5 Dec 2026, review item
   DR-O3 "a way to come back": add to home screen, no data). It sends the player straight into TODAY'S game — the same
   starting-six pick by UTC day as the homepage's "Play today's game" (site.js todayOf) — tagged ?from=site-home so the play
   counter can say how many come back from the icon. Nothing about the visitor is read or stored. The page's list is the
   fallback if this does not run. */
(function () {
  'use strict';
  var say = function (t) { var s = document.getElementById('play-state'); if (s) s.textContent = t; };
  fetch('/assets/games.json').then(function (r) { if (!r.ok) throw new Error('games ' + r.status); return r.json(); }).then(function (list) {
    var six = list.filter(function (g) { return g.start > 0; }).sort(function (a, b) { return a.start - b.start; });
    var g = six.length ? six[Math.floor(Date.now() / 864e5) % six.length] : null;
    if (!g) throw new Error('no game today');
    location.replace(g.url.replace(/\/?$/, '/') + '?from=site-home');
  }).catch(function () { say('Pick a game below.'); });
})();
