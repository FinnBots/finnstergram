/* cup.js: the family scoreboard on /christmas-games/. Names and points live on the page only: nothing is stored or sent. */
(function () {
  var form = document.querySelector('[data-cup-add]'), box = document.getElementById('cup-name'), table = document.querySelector('[data-cup]');
  if (!form || !table) return;
  var body = table.tBodies[0], say = document.querySelector('[data-cup-say]'), share = document.querySelector('[data-cup-share]'), P = [], line = '';
  function total(p) { return p.s.reduce(function (a, b) { return a + b; }, 0); }
  function el(tag, text) { var e = document.createElement(tag); if (text !== undefined) e.textContent = text; return e; }
  function draw() {
    body.textContent = '';
    P.forEach(function (p, i) {
      var tr = el('tr'), th = el('th', p.n), x = el('button', '\u00d7'); th.scope = 'row';
      x.type = 'button'; x.className = 'cup-x'; x.setAttribute('aria-label', 'Remove ' + p.n); x.onclick = function () { P.splice(i, 1); draw(); };
      th.appendChild(x); tr.appendChild(th);
      p.s.forEach(function (v, r) {
        var td = el('td'), b = el('button', v || '\u2013'); b.type = 'button'; b.setAttribute('aria-label', p.n + ', round ' + (r + 1) + ': ' + v + ' points');
        b.onclick = function () { p.s[r] = v ? v - 1 : 3; draw(); body.rows[i].cells[r + 1].firstChild.focus(); };
        td.appendChild(b); tr.appendChild(td);
      });
      tr.appendChild(el('td', total(p))); body.appendChild(tr);
    });
    var o = P.slice().sort(function (a, b) { return total(b) - total(a); }); line = '';
    if (P.length < 2) say.textContent = P.length ? 'One more player and you can start.' : 'Add your players to begin.';
    else if (!total(o[0])) say.textContent = 'Tap a square to give points: 3, 2, 1, then back to none.';
    else if (total(o[0]) === total(o[1])) say.textContent = o[0].n + ' and ' + o[1].n + ' are level.';
    else { line = o[0].n + ' leads ' + (table.getAttribute('data-cup') || 'the Robot Cup') + ' with ' + total(o[0]) + ' points, ahead of ' + o[1].n + ' with ' + total(o[1]) + '.'; say.textContent = line; }
    share.hidden = !line; box.disabled = P.length > 7;
    if (P.length > 7) say.textContent = 'Eight is a full board. ' + say.textContent;
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); var n = box.value.trim(); if (!n || P.length > 7) return; P.push({ n: n, s: [0, 0, 0, 0] }); box.value = ''; draw(); box.focus(); });
  share.addEventListener('click', function () {
    var t = line + ' ' + (table.getAttribute('data-cup-about') || 'Free family games') + ': ' + location.origin + location.pathname;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { navigator.share({ text: t }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { share.textContent = 'Copied'; setTimeout(function () { share.textContent = 'Share the result'; }, 1800); });
  });
  document.querySelector('[data-cup-print]').addEventListener('click', function () {
    var blank = 0; while (body.rows.length < 8) { var tr = el('tr'); tr.className = 'cup-blank'; for (var i = 0; i < 6; i++) tr.appendChild(el(i ? 'td' : 'th', '')); body.appendChild(tr); blank++; }
    document.documentElement.classList.add('cup-print'); window.print(); document.documentElement.classList.remove('cup-print'); draw();
  });
  draw();
})();
