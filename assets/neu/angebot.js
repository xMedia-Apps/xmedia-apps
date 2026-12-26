// Umschalter Website / App
(function () {
  var knoepfe = document.querySelectorAll('.wahl'), cta = document.getElementById('cta');
  knoepfe.forEach(function (k) {
    k.addEventListener('click', function () {
      var art = k.dataset.art;
      knoepfe.forEach(function (x) { x.setAttribute('aria-pressed', String(x === k)); });
      document.getElementById('liste-website').hidden = art !== 'website';
      document.getElementById('liste-app').hidden = art !== 'app';
      cta.textContent = (art === 'app' ? 'App' : 'Website') + ' für 799\u00a0€ anfragen';
      cta.href = '/kontakt.html?art=' + art;
    });
  });
})();
