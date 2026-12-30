// Time It zum Ausprobieren: dieselbe Uhr, derselbe Buzzer und dieselbe Wertung wie in der App
(function () {
  var $ = function (s) { return document.querySelector(s); }, szene = $('.ti-szene'), knopf = $('#buzzer'), wort = knopf.querySelector('span'), text = $('.ti-text'), flaeche = szene.querySelector('canvas'), x = flaeche.getContext('2d');
  var PFAD = '/assets/neu/time-it/', LOOKS = {
    studio: ['raum', 'uhr_0', '', ['#00FF66']],
    buehne: ['raum_2', 'uhr_0', '_1', ['#FF2233']],
    stadt: ['raum_3', 'uhr_6', '_1', ['#00E5FF']],
    neon: ['raum_4', 'uhr_0', '_4', ['#FF1493']],
    backstein: ['raum_1', 'uhr_3', '_3', ['#FFAA00']],
    weltraum: ['raum_5', 'uhr_1', '', ['#FF1E1E', '#FF4A14', '#FF7A0F', '#FF9A12', '#FFBE1C', '#FFE04A']]
  };

  // LED-Ziffern: jede wird einmal mit ihrem Leuchten vorgezeichnet und danach nur noch kopiert
  var B = 56, H = 100, D = 11.5, L = 1.5, o = D / 2, m = H / 2, u = H - o, re = B - o, RAND = 34, G = .665, NEIGUNG = Math.tan(7 * Math.PI / 180);
  function quer(y) { var a = o + L, e = B - o - L; return [[a, y], [a + o, y - o], [e - o, y - o], [e, y], [e - o, y + o], [a + o, y + o]]; }
  function hoch(q, oben, unten) { var a = oben + L, e = unten - L; return [[q, a], [q + o, a + o], [q + o, e - o], [q, e], [q - o, e - o], [q - o, a + o]]; }
  var SEG = { a: quer(o), b: hoch(re, o, m), c: hoch(re, m, u), d: quer(u), e: hoch(o, m, u), f: hoch(o, o, m), g: quer(m) };
  var ZIFFERN = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'], STELLEN = [35, 79, 139, 183, 243, 287], PUNKTE = [126, 230];
  function form(c, s) { c.beginPath(); if (s === ':') { [30, 70].forEach(function (y) { c.rect(-6, y - 6, 12, 12); }); return; } s.split('').forEach(function (n) { SEG[n].forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); }); }
  function vorlage(farbe, k, s, an) {
    var f = k * G, c = document.createElement('canvas'); c.width = Math.ceil((B + 2 * RAND) * f); c.height = Math.ceil((H + 2 * RAND) * f);
    var y = c.getContext('2d'); y.setTransform(f, 0, -NEIGUNG * f, f, (RAND + NEIGUNG * H * .5) * f, RAND * f); form(y, s); y.fillStyle = farbe;
    if (!an) { y.globalAlpha = .07; y.fill(); return c; }
    y.shadowColor = farbe; [30, 14, 6].forEach(function (w) { y.shadowBlur = w * f; y.fill(); });
    y.shadowBlur = 0; y.globalAlpha = .5; y.fillStyle = '#fff'; y.fill(); return c;
  }
  var farben = LOOKS.studio[3], saetze = [], k = 1, steht = 0;
  function richteEin() {
    var b = Math.round(flaeche.clientWidth * Math.min(3, devicePixelRatio || 1)); if (!b) return;
    k = b / 360; flaeche.width = b; flaeche.height = Math.round(118 * k);
    saetze = farben.map(function (f) { return { an: ZIFFERN.map(function (s) { return vorlage(f, k, s, true); }), aus: vorlage(f, k, 'abcdefg', false), punkt: vorlage(f, k, ':', true) }; });
    zeige(steht);
  }
  function zeige(h) {
    steht = h; if (!saetze.length) return;
    var zwei = function (n) { return String(n).padStart(2, '0'); }, t = zwei(Math.floor(h / 6000)) + zwei(Math.floor(h / 100) % 60) + zwei(h % 100);
    var satz = function (i) { return saetze[i % saetze.length]; }, setze = function (b, wo) { x.drawImage(b, Math.round((wo - RAND * G) * k), Math.round((26 - RAND * G) * k)); };
    x.clearRect(0, 0, flaeche.width, flaeche.height);
    STELLEN.forEach(function (wo, i) { setze(satz(i).aus, wo); setze(satz(i).an[+t[i]], wo); });
    PUNKTE.forEach(function (wo, i) { setze(satz(i * 2 + 1).punkt, wo); });
  }

  // Aussehen wechseln, sobald die Bilder da sind
  var dran = 0;
  function lade(name) { var i = new Image(); i.src = PFAD + name + '.webp'; return i.decode ? i.decode().catch(function () {}) : Promise.resolve(); }
  function look(id) {
    var l = LOOKS[id], nr = ++dran;
    Promise.all([l[0], l[1], 'buzzer_auf' + l[2], 'buzzer_zu' + l[2]].map(lade)).then(function () {
      if (nr !== dran) return;
      szene.querySelector('.raum').src = PFAD + l[0] + '.webp'; szene.querySelector('.uhr').src = PFAD + l[1] + '.webp';
      szene.querySelector('.auf .koerper').src = PFAD + 'buzzer_auf' + l[2] + '.webp'; szene.querySelector('.zu .koerper').src = PFAD + 'buzzer_zu' + l[2] + '.webp';
      farben = l[3]; faerbe(); richteEin();
    });
  }
  function faerbe() {
    var s = document.querySelector('.ti').style; s.setProperty('--led', farben[Math.floor(farben.length / 2)]);
    s.setProperty('--licht', farben.length > 1 ? 'linear-gradient(90deg,' + farben.map(function (f, i) { return f + ' ' + (32 + i * 7) + '%'; }).join(',') + ')' : farben[0]);
  }
  document.querySelectorAll('.ti-looks input').forEach(function (e) { e.addEventListener('change', function () { look(e.value); }); if (e.checked && e.value !== 'studio') look(e.value); });

  // Spiel
  var ziel = 428, art = 'bereit', start = 0, raf = 0, zuletzt = -999, best = null;
  function sek(h) { return (Math.abs(h) / 100).toFixed(2).replace('.', ','); }
  function neuesZiel() { var z; do z = 150 + Math.floor(Math.random() * 600); while (Math.abs(z - ziel) < 50); return z; }
  function sage(gross, klein) { text.innerHTML = '<strong>' + gross + '</strong><span>' + klein + '</span>'; }
  function halte() { cancelAnimationFrame(raf); szene.classList.remove('an'); }
  function druck(wann) {
    var jetzt = performance.now(); if (!(wann > 0 && wann <= jetzt && jetzt - wann < 250)) wann = jetzt;
    if (wann - zuletzt < 300) return; zuletzt = wann;
    if (art === 'bereit') {
      art = 'laeuft'; start = wann; szene.classList.add('an'); wort.textContent = 'Stopp'; sage('Stopp bei <em>' + sek(ziel) + '</em>', 'Die Uhr läuft');
      (function lauf() { var h = Math.floor((performance.now() - start) / 10); if (h >= 5999) return bereit(); zeige(h); raf = requestAnimationFrame(lauf); })();
    } else if (art === 'laeuft') {
      halte(); art = 'fertig'; var h = Math.max(0, Math.floor((wann - start) / 10 + 1e-6)), d = h - ziel, a = Math.abs(d); zeige(h);
      best = best === null ? a : Math.min(a, best); wort.textContent = 'Noch mal';
      sage(d === 0 ? 'Volltreffer!' : sek(d) + (d > 0 ? ' zu spät' : ' zu früh'), 'Dein bester Versuch: ' + (best === 0 ? 'genau getroffen' : sek(best) + ' daneben'));
      text.firstChild.classList.toggle('gut', a <= 30);
    } else { ziel = neuesZiel(); bereit(); }
  }
  function bereit() { halte(); art = 'bereit'; zeige(0); wort.textContent = 'Start'; sage('Stopp bei <em>' + sek(ziel) + '</em>', 'Drück den Buzzer'); }
  var perFinger = false;
  knopf.addEventListener('pointerdown', function (e) { if (e.button) return; perFinger = true; szene.classList.add('unten'); druck(e.timeStamp); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { knopf.addEventListener(n, function () { szene.classList.remove('unten'); }); });
  // Tastatur und Vorlesehilfen lösen ohne Berührung aus
  knopf.addEventListener('click', function (e) { if (!perFinger) druck(e.timeStamp); perFinger = false; });
  document.addEventListener('visibilitychange', function () { if (document.hidden && art === 'laeuft') bereit(); });
  if ('ResizeObserver' in window) new ResizeObserver(richteEin).observe(flaeche); else { richteEin(); addEventListener('resize', richteEin); }
})();
