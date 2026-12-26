// Hochrechnung seit dem Öffnen der Seite, Jahreswerte von GlobalFacts.live (Stand Dezember 2026)
(function () {
  var t = performance.now(), JAHR = 365.25 * 86400e3, werte = { geb: 132406000, tod: 62389000 };
  setInterval(function () {
    for (var id in werte) document.getElementById(id).textContent = Math.floor(werte[id] * (performance.now() - t) / JAHR).toLocaleString('de-DE');
  }, 250);
})();
