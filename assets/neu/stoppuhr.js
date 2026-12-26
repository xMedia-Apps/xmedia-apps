// Stoppuhr-Spiel: Ziel ist 4,28 Sekunden
(function () {
  var ZIEL = 428, an = false, start = 0, raf = 0, best = null;
  var M = ['1111110', '0110000', '1101101', '1111001', '0110011', '1011011', '1011111', '1110000', '1111111', '1111011'];
  var el = function (id) { return document.getElementById(id); }, seg = el('uhr').querySelectorAll('.sg'), knopf = el('knopf');
  function zwei(n) { return String(n).padStart(2, '0'); }
  function komma(c) { return (c / 100).toFixed(2).replace('.', ','); }
  function zeige(cs) {
    var s = Math.floor(cs / 100), t = zwei(Math.floor(s / 60) % 100) + zwei(s % 60) + zwei(cs % 100);
    for (var i = 0; i < 6; i++) for (var j = 0; j < 7; j++) seg[i * 7 + j].setAttribute('opacity', M[t[i]][j] === '1' ? '1' : '.07');
  }
  function farbe(rot) {
    [['--hell', '#ff9c98'], ['--farbe', '#f0282f'], ['--dunkel', '#8d070d'], ['--schrift', '#fff']].forEach(function (p) {
      if (rot) knopf.style.setProperty(p[0], p[1]); else knopf.style.removeProperty(p[0]);
    });
    knopf.textContent = rot ? 'Stopp' : 'Start';
    knopf.setAttribute('aria-label', rot ? 'Stoppuhr anhalten' : 'Stoppuhr starten');
  }
  knopf.addEventListener('click', function () {
    var jetzt = performance.now();
    if (!an) {
      an = true; start = jetzt; farbe(true);
      el('urteil').textContent = 'Läuft …'; el('detail').textContent = 'Stopp bei ' + komma(ZIEL) + ' Sekunden';
      (function lauf() { zeige(Math.floor((performance.now() - start) / 10)); raf = requestAnimationFrame(lauf); })();
      return;
    }
    an = false; cancelAnimationFrame(raf); farbe(false);
    var cs = Math.round((jetzt - start) / 10), d = cs - ZIEL, a = Math.abs(d);
    zeige(cs); best = best === null ? a : Math.min(a, best);
    el('best').textContent = '± ' + komma(best) + ' s';
    el('urteil').textContent = a === 0 ? 'Volltreffer!' : a <= 5 ? 'Fast perfekt' : a <= 20 ? 'Stark' : a <= 60 ? 'Knapp daneben' : 'Noch mal!';
    el('detail').textContent = a === 0 ? 'Genau getroffen' : komma(a) + ' Sekunden zu ' + (d > 0 ? 'spät' : 'früh');
  });
})();
