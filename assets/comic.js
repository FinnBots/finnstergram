/* comic.js: "Send it to someone" on /comic/. Phone: the share sheet with the picture. Laptop: copies the link. Nothing is sent to us. */
(function () {
  var b = document.querySelector('[data-comic-share]'), say = document.querySelector('[data-comic-say]'), url = document.querySelector('link[rel=canonical]').href, file = null;
  if (!b) return;
  var phone = matchMedia('(pointer: coarse)').matches && navigator.share;
  if (phone && navigator.canShare) fetch(b.getAttribute('data-img')).then(function (r) { return r.blob(); }).then(function (x) {
    var f = new File([x], 'bot-2969-hide-and-seek.png', { type: 'image/png' }); if (navigator.canShare({ files: [f] })) file = f;
  }).catch(function () {});
  b.addEventListener('click', function () {
    if (phone) { var d = { title: 'Bot 2969 and Glitch: hide and seek', text: 'Hide and seek, with robots. ' + url }; if (file) d.files = [file]; navigator.share(d).catch(function () {}); return; }
    var no = function () { say.textContent = 'The link is ' + url; };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say.textContent = 'Link copied. Paste it to someone who needs three hours off.'; }, no); else no();
  });
})();
