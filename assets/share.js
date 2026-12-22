/* share.js: the Copy buttons on /share/ (on a phone they open the phone's own share sheet) */
document.querySelectorAll('[data-copy]').forEach(function (b) {
  b.addEventListener('click', function () {
    var t = b.parentNode.querySelector('[data-say]').textContent, done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy'; }, 1800); };
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { navigator.share({ text: t }).catch(function () {}); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { b.textContent = 'Press and hold the words to copy'; });
    else b.textContent = 'Press and hold the words to copy';
  });
});
