// Merkt sich, wo der Mauszeiger in den Knopf kommt, und zeigt beim Klicken eine Welle.
(function () {
  var ruhig = matchMedia('(prefers-reduced-motion:reduce)');
  document.querySelectorAll('.b').forEach(function (b) {
    function ort(e) { var r = b.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
    function merken(e) { var o = ort(e); b.style.setProperty('--x', o[0] + 'px'); b.style.setProperty('--y', o[1] + 'px'); }
    b.addEventListener('pointerenter', merken); b.addEventListener('pointerleave', merken);
    b.addEventListener('pointerdown', function (e) {
      if (ruhig.matches || !b.animate || b.classList.contains('laeuft')) return;
      var w = document.createElement('i'), o = ort(e); w.className = 'welle'; w.setAttribute('aria-hidden', 'true'); w.style.cssText = 'display:block;border:0;animation:none;left:' + o[0] + 'px;top:' + o[1] + 'px';
      b.appendChild(w);
      w.animate([{ transform: 'scale(0)', opacity: .75 }, { transform: 'scale(' + b.offsetWidth / 9 + ')', opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = function () { w.remove(); };
    });
  });
})();
