// Kontaktformular: zeigt sofort an, dass gesendet wird, danach Bestätigung oder Fehler.
// Ohne JavaScript wird das Formular ganz normal abgeschickt.
(function () {
  var WARTEN = 20000, MAIL = 'x9x3@pm.me';
  var q = new URLSearchParams(location.search), form = document.getElementById('formular');
  var fertig = document.getElementById('meldung'), fehler = document.getElementById('fehler');
  var knopf = form.querySelector('button[type=submit]'), text = knopf.textContent, laeuft = false, uhr;
  var wahl = form.querySelector('input[data-art="' + (q.get('art') === 'app' ? 'app' : 'website') + '"]');
  if (q.has('art')) wahl.checked = true;

  function danke(titel, satz) {
    fertig.querySelector('h2').textContent = titel; fertig.querySelector('p').textContent = satz;
    form.hidden = true; fertig.hidden = false; fertig.focus(); fertig.scrollIntoView({ block: 'center' });
  }
  function sende(an) {
    laeuft = an; knopf.setAttribute('aria-disabled', String(an)); knopf.classList.toggle('laeuft', an);
    knopf.querySelector('span').textContent = an ? 'Wird gesendet …' : text; clearTimeout(uhr);
    if (an) uhr = setTimeout(function () { knopf.querySelector('span').textContent = 'Dauert noch einen Moment …'; }, 6000);
  }
  function problem(satz) {
    sende(false); fehler.querySelector('span').textContent = satz;
    var d = new FormData(form);
    fehler.querySelector('a').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Anfrage: ' + d.get('projekt')) + '&body=' + encodeURIComponent(d.get('message') + '\n\n' + d.get('name'));
    fehler.hidden = false; fehler.focus();
  }

  knopf.innerHTML = '<i aria-hidden="true"></i><span></span>'; sende(false);
  if (q.get('sent') === '1') danke('Danke, Ihre Nachricht ist unterwegs.', 'Wir melden uns per E-Mail bei Ihnen.');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (laeuft) return;
    fehler.hidden = true; sende(true);
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !window.TEST_VERSAND) {
      setTimeout(function () { danke('Danke, Ihre Nachricht ist unterwegs.', 'Testversion: Es wurde nichts gesendet.'); }, 1800); return;
    }
    var stopp = new AbortController(), zeit = setTimeout(function () { stopp.abort(); }, WARTEN);
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: stopp.signal })
      .then(function (r) { return r.json().then(function (j) { return r.ok && j.success === true ? 'ok' : j.fehler; }); })
      .then(function (ok) {
        if (ok === 'ok') danke('Danke, Ihre Nachricht ist unterwegs.', 'Wir melden uns per E-Mail bei Ihnen.');
        else problem(ok === 'eingabe' ? 'Bitte prüfen Sie Name, E-Mail-Adresse und Nachricht.' : ok === 'zu_oft' ? 'Das waren zu viele Versuche. Bitte warten Sie eine Minute.' : 'Ihre Nachricht konnte nicht gesendet werden.');
      })
      .catch(function (err) {
        problem(err && err.name === 'AbortError' ? 'Wir haben keine Bestätigung erhalten. Ihre Nachricht ist vielleicht trotzdem angekommen.' : 'Ihre Nachricht konnte nicht gesendet werden.');
      })
      .then(function () { clearTimeout(zeit); });
  });
})();
