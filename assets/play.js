/* finnstergram.com/play — where the FinnBots home-screen icon opens (manifest.webmanifest start_url; 5 Dec 2026, review item
   DR-O3 "a way to come back": add to home screen, no data). It sends the player straight into TODAY'S game — the same
   starting-six pick by UTC day as the homepage's "Play today's game" (site.js todayOf) — tagged ?from=site-home so the play
   counter can say how many come back from the icon. Nothing about the visitor is read or stored. The page's list is the
   fallback if this does not run.
   8 Dec 2026 (factory/REMINDER-BRIEF.md): an iPhone can only take the daily reminder from the home-screen app, which opens
   HERE. So the FIRST time the app opens on a device that can take a push, it offers "Remind me each day" or "Just play" —
   once (remembered on this device), then never again; either button goes straight on to today's game. */
(function () {
  'use strict';
  var say = function (t) { var s = document.getElementById('play-state'); if (s) s.textContent = t; };
  var mm = function (q) { try { return matchMedia(q).matches; } catch (e) { return false; } };
  var app = mm('(display-mode: standalone)') || mm('(display-mode: minimal-ui)') || navigator.standalone;
  var asked = function () { try { return localStorage.getItem('fb-remind-asked') === '1'; } catch (e) { return true; } };
  var mark = function () { try { localStorage.setItem('fb-remind-asked', '1'); } catch (e) {} };
  var game = fetch('/assets/games.json').then(function (r) { if (!r.ok) throw new Error('games ' + r.status); return r.json(); }).then(function (list) {
    var six = list.filter(function (g) { return g.start > 0; }).sort(function (a, b) { return a.start - b.start; });
    var g = six.length ? six[Math.floor(Date.now() / 864e5) % six.length] : null;
    if (!g) throw new Error('no game today');
    return g;
  });
  /* a reminder being put back (remind.js) gets up to 2.5 s before this page leaves; everyone else goes at once */
  var settled = Promise.race([(window.FBRemind && FBRemind.ready) || Promise.resolve(), new Promise(function (r) { setTimeout(r, 2500); })]);
  var go = function () { Promise.all([game, settled]).then(function (x) { var g = x[0]; location.replace(g.url.replace(/\/?$/, '/') + '?from=site-home'); }).catch(function () { say('Pick a game below.'); }); };
  if (!app || asked() || !window.FBRemind || !FBRemind.supported()) { go(); return; }
  FBRemind.isOn().then(function (on) {
    if (on) { mark(); go(); return; }
    var box = document.createElement('div');
    box.className = 'remind-offer';
    box.innerHTML = '<p class="big">Want a reminder each day when the new game is ready?</p>' +
      '<p>One calm notification a day, at about this time. No sign-up. Turn it off any time.</p>' +
      '<p class="cta"><button type="button" class="btn btn-amber" data-yes>&#128276; Remind me each day</button> ' +
      '<button type="button" class="btn btn-plain" data-no>Just play</button></p>';
    var head = document.querySelector('.page-head .wrap') || document.body;
    head.appendChild(box); say('');
    box.querySelector('[data-no]').addEventListener('click', function () { mark(); go(); });
    box.querySelector('[data-yes]').addEventListener('click', function () {
      mark(); say('Setting up the reminder…');
      FBRemind.on().then(go, go);
    });
  });
})();
