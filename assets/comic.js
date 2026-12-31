/* comic.js: "Send it to someone" on /comic/, one button a strip; title and words come from the button. Phone: the share sheet with the picture. Laptop: copies the link. Nothing is sent to us. */
(function () {
  var url = document.querySelector('link[rel=canonical]').href, phone = matchMedia('(pointer: coarse)').matches && navigator.share;
  document.querySelectorAll('[data-comic-share]').forEach(function (b) {
    var say = b.closest('section').querySelector('[data-comic-say]'), img = b.getAttribute('data-img'), title = b.getAttribute('data-title'), file = null;
    if (phone && navigator.canShare) fetch(img).then(function (r) { return r.blob(); }).then(function (x) {
      var f = new File([x], 'bot-2969-' + img.split('/').pop(), { type: 'image/png' }); if (navigator.canShare({ files: [f] })) file = f;
    }).catch(function () {});
    b.addEventListener('click', function () {
      if (phone) { var d = { title: 'Bot 2969 and Glitch: ' + title, text: title + ', with robots. ' + url }; if (file) d.files = [file]; navigator.share(d).catch(function () {}); return; }
      var no = function () { say.textContent = 'The link is ' + url; };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say.textContent = b.getAttribute('data-copied'); }, no); else no();
    });
  });
})();
