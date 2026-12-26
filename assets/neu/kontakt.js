// Auswahl aus dem Link übernehmen, Danke-Meldung zeigen, in der Testversion nichts senden
(function () {
  var q = new URLSearchParams(location.search), form = document.getElementById('formular'), info = document.getElementById('meldung');
  var wahl = form.querySelector('input[data-art="' + (q.get('art') === 'app' ? 'app' : 'website') + '"]');
  if (q.has('art')) wahl.checked = true;
  function melde(text) { info.textContent = text; info.hidden = false; form.hidden = true; info.focus(); }
  if (q.get('sent') === '1') melde('Danke, Ihre Nachricht ist angekommen. Wir melden uns bei Ihnen.');
  form.addEventListener('submit', function (e) {
    if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    e.preventDefault(); melde('Testversion: Das Formular ist vollständig ausgefüllt. Es wurde nichts gesendet.');
  });
})();
