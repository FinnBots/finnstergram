/* finnstergram.com/assets/remind.js — "Remind me each day" (factory/REMINDER-BRIEF.md, 8 Dec 2026; Founder: "4- decisions are
   all approved"). Opt-in ONLY, by a button the player presses; never the browser prompt on load. Nothing personal is sent:
   the browser's anonymous push address and the UTC hour it was pressed (the reminder comes at about this time each day).
   One calm notification a day at most; "Stop the reminder" turns it off at once. Used by the homepage (site.js) and /play/.
   window.FBRemind = { supported(), isOn() → Promise<bool>, on() → Promise, off() → Promise } */
(function () {
  'use strict';
  var W = 'https://finnbots-remind.finnstergram.com', SCOPE = '/play/';
  function supported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; }
  function keyBytes(b64) {
    var s = atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4)), a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return a;
  }
  function active(r) {
    if (r.active) return Promise.resolve(r);
    return new Promise(function (res) {
      var w = r.installing || r.waiting;
      w.addEventListener('statechange', function () { if (w.state === 'activated') res(r); });
    });
  }
  function current() {
    return navigator.serviceWorker.getRegistration(SCOPE).then(function (r) { return r ? r.pushManager.getSubscription() : null; });
  }
  function post(path, body) {
    return fetch(W + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('reminder ' + r.status); });
  }
  function isOn() { return supported() ? current().then(function (s) { return !!s; }).catch(function () { return false; }) : Promise.resolve(false); }
  function on() {
    if (!supported()) return Promise.reject(new Error('unsupported'));
    return Notification.requestPermission().then(function (p) {
      if (p !== 'granted') throw new Error('not allowed');
      return Promise.all([navigator.serviceWorker.register(SCOPE + 'remind-sw.js', { scope: SCOPE }).then(active),
        fetch(W + '/key').then(function (r) { return r.json(); })]);
    }).then(function (x) {
      return x[0].pushManager.getSubscription().then(function (s) {
        return s || x[0].pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(x[1].key) });
      });
    }).then(function (s) { return post('/subscribe', { endpoint: s.endpoint, hour: new Date().getUTCHours() }); });
  }
  function off() {
    return current().then(function (s) {
      if (!s) return;
      var ep = s.endpoint;
      return s.unsubscribe().then(function () { return post('/unsubscribe', { endpoint: ep }); });
    });
  }
  window.FBRemind = { supported: supported, isOn: isOn, on: on, off: off };
})();
