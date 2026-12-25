/* finnstergram.com/robot-names: picks a name from the lists printed on the page, so the lists are the only copy. Nothing is stored or sent. */
(function () {
  'use strict';
  var root = document.querySelector('[data-namer]'); if (!root) return;
  var q = function (s) { return root.querySelector(s); }, all = [], kinds = q('[data-namer-kinds]'), pic = q('[data-namer-pic]'), say = q('[data-namer-say]');
  var bots = pic.dataset.bots.split(','), kind = '', bag = [], now = { n: q('[data-namer-name]').textContent };
  document.querySelectorAll('[data-names]').forEach(function (u) {
    u.querySelectorAll('li').forEach(function (l) { all.push({ k: u.dataset.names, n: l.querySelector('b').textContent, w: l.querySelector('span').textContent }); });
  });
  function next() {                                             /* a shuffled bag: no name twice until all have been shown */
    if (!bag.length) { bag = all.filter(function (x) { return (!kind || x.k === kind) && x.n !== now.n; }); bag.sort(function () { return Math.random() - .5; }); }
    now = bag.pop(); q('[data-namer-name]').textContent = now.n; q('[data-namer-why]').textContent = now.w; say.textContent = '';
    pic.src = '/assets/bots/' + bots[Math.floor(Math.random() * bots.length)] + '.png'; pic.alt = now.n;
  }
  [['', root.dataset.any]].concat([].map.call(document.querySelectorAll('[data-names]'), function (u) { return [u.dataset.names, u.dataset.label]; })).forEach(function (o) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = o[1]; b.setAttribute('aria-pressed', String(o[0] === kind));
    b.onclick = function () { kind = o[0]; bag = []; kinds.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); next(); };
    kinds.appendChild(b);
  });
  q('[data-namer-next]').onclick = next;
  q('[data-namer-share]').onclick = function () {
    var text = root.dataset.msg.replace('{n}', now.n), url = location.origin + location.pathname;
    if (navigator.share) { navigator.share({ title: document.title, text: text, url: url }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(text + url).then(function () { say.textContent = root.dataset.copied; }, function () { say.textContent = url; }); else say.textContent = url;
  };
  now.w = q('[data-namer-why]').textContent; kinds.hidden = false; q('[data-namer-do]').hidden = false;
})();
