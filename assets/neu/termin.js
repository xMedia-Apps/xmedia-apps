// Terminrechner: Mutterschutz im Regelfall, sechs Wochen vorher bis acht Wochen nachher
(function () {
  var T = 864e5, feld = document.getElementById('et'), jetzt = new Date();
  var heute = Date.UTC(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate());
  function setze(id, text) { document.getElementById(id).textContent = text; }
  function datum(t) { return new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); }
  function rechne() {
    var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(feld.value);
    if (!m) { setze('rest', 'Bitte Datum wählen'); setze('von', '–'); setze('bis', '–'); return; }
    var z = Date.UTC(+m[1], m[2] - 1, +m[3]), d = Math.round((z - heute) / T);
    setze('rest', d > 1 ? 'Noch ' + d + ' Tage' : d === 1 ? 'Morgen' : d === 0 ? 'Heute' : 'Termin ist vorbei');
    setze('von', datum(z - 42 * T)); setze('bis', datum(z + 56 * T));
  }
  if (!feld.value) feld.value = new Date(heute + 90 * T).toISOString().slice(0, 10);
  feld.addEventListener('input', rechne); rechne();
})();
