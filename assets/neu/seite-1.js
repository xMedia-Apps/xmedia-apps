// Unterseiten: Einblenden, verwandelnde Bilder, Punktebilder und Lesefortschritt.
// Ohne JavaScript oder mit ausgeschalteten Animationen ist alles sofort und fest zu sehen.
(function () {
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.from((e || document).querySelectorAll(s)); };
  var k = function (x) { return Math.min(1, Math.max(0, x)); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var st = function (p, a, b) { var t = k((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  var wurzel = document.documentElement, ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, H = innerHeight, mobil = wurzel.clientWidth <= 820;
  var takte = [], laeuft = false;
  if (!ruhig && 'IntersectionObserver' in window) {
    wurzel.classList.add('bewegt');
    var io = new IntersectionObserver(function (l) { l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    $$('[data-auf]').forEach(function (e) { io.observe(e); });
    // Tastatur: Was den Fokus bekommt, ist immer sichtbar
    document.addEventListener('focusin', function (e) { var a = e.target.closest('[data-auf]'); if (a) a.classList.add('da'); });

    // Weg: Die Schritte laufen normal mit, das Bild daneben geht von einem Zustand in den nächsten über
    $$('.weg').forEach(function (weg) {
      var schritte = $$('.schritt', weg), feld = $('.feld', weg), b = document.createElement('div'), baum = weg.dataset.art === 'baum', ist = -1, tage = [1, 122, 244, 365];
      b.className = 'buehne'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = '<div>' + schritte.map(function (s) { return '<img src="' + $('img', s).getAttribute('src') + '" alt="" loading="lazy" decoding="async">'; }).join('') + (baum ? '<p class="tag"></p>' : '') + '</div>';
      feld.insertBefore(b, feld.firstChild); var bilder = $$('img', b), tag = $('.tag', b);
      takte.push(function () {
        var r = weg.getBoundingClientRect(); if (ist >= 0 && (r.bottom < -H || r.top > 2 * H)) return false;
        var m = schritte.map(function (s) { var q = s.getBoundingClientRect(); return mobil ? q.top + 90 : q.top + q.height / 2; }), f = H * (mobil ? .72 : .5), z = 0, i;
        for (i = 0; i < m.length - 1; i++) z += k((f - m[i]) / (m[i + 1] - m[i]));
        z = Math.floor(z) + st(z % 1, baum ? .08 : .25, baum ? .92 : .75); var d = z - ist, fertig = ist < 0 || Math.abs(d) < .001; ist = fertig ? z : ist + d * .18;
        bilder.forEach(function (e, n) {
          var a = n - ist, o = baum ? (n ? st(1 - a, 0, 1) : 1) : 1 - st(Math.abs(a), .3, .95); e.style.visibility = o < .01 ? 'hidden' : 'visible'; e.style.opacity = o;
          e.style.transform = baum ? 'scale(' + (1.12 - .12 * k(1 - a)) + ')' : 'translateX(' + a * 112 + '%) rotateY(' + a * -46 + 'deg) scale(' + (1 - .14 * Math.min(1, Math.abs(a))) + ')';
        });
        if (tag) { i = Math.min(2, Math.floor(ist)); tag.textContent = 'Tag ' + Math.round(mix(tage[i], tage[i + 1], ist - i)); }
        return !fertig;
      });
    });
    // Ein Bild, das sich beim Hochscrollen aufrichtet
    $$('.kipp img').forEach(function (e) { takte.push(function () { var r = e.parentNode.getBoundingClientRect(), t = 1 - st(H - r.top, 0, H * .75); e.style.transform = 'rotateX(' + 32 * t + 'deg) scale(' + (1 - .1 * t) + ')'; return false; }); });
    // Startbereich reagiert leicht auf das Scrollen
    var start = $('.start'); if (start) takte.push(function () { var p = k(scrollY / H); start.style.setProperty('--p', p.toFixed(3)); return false; });
    $$('[data-tempo]').forEach(function (e) { takte.push(function () { if (scrollY < H * 1.6) e.style.transform = 'translateY(' + scrollY * e.dataset.tempo + 'px)'; return false; }); });
  }

  // Rechtsseiten: Lesefortschritt und aktueller Abschnitt
  var toc = $$('.legal-toc a');
  if (toc.length) {
    var balken = document.createElement('div'), alt; balken.className = 'balken'; balken.setAttribute('aria-hidden', 'true'); document.body.appendChild(balken);
    var ziele = toc.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
    takte.push(function () {
      var M = wurzel.scrollHeight - H, hier = 0; balken.style.transform = 'scaleX(' + (M > 0 ? k(scrollY / M) : 0) + ')';
      ziele.forEach(function (z, i) { if (z && z.getBoundingClientRect().top < H * .3) hier = i; }); if (scrollY >= M - 4) hier = toc.length - 1;
      if (hier !== alt) { toc.forEach(function (a, i) { a.classList.toggle('hier', i === hier); if (i === hier) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); alt = hier; }
      return false;
    });
  }
  function lauf() { var weiter = false; takte.forEach(function (t) { if (t()) weiter = true; }); if (weiter) requestAnimationFrame(lauf); else laeuft = false; }
  function los() { if (!laeuft && takte.length) { laeuft = true; requestAnimationFrame(lauf); } }
  addEventListener('scroll', los, { passive: true }); addEventListener('load', los);
  addEventListener('resize', function () { var w = wurzel.clientWidth; if (w > 820 || mobil !== (w <= 820)) H = innerHeight; mobil = w <= 820; los(); }); los();

  // Punktebilder: data-form = kugel, blase oder ein Text
  $$('canvas.punkte').forEach(function (cv) {
    var x = cv.getContext('2d'), N = mobil ? 3000 : 7000, saat = 7, von, nach, seit = 0, da = false, an = false, art = cv.dataset.form;
    function zf() { saat = saat * 16807 % 2147483647; return saat / 2147483647; }
    var versatz = Array.from({ length: N }, zf);
    function wolke() { return versatz.map(function () { var a = zf() * 6.283, b = Math.acos(2 * zf() - 1), r = 1.1 + zf() * 1.5; return [Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r, zf() < .35 ? 1 : 0]; }); }
    function form(malen) {
      var c = document.createElement('canvas'), o = [], i; c.width = c.height = 300; var z = c.getContext('2d', { willReadFrequently: true }); z.lineWidth = 5; z.lineJoin = z.lineCap = 'round'; z.fillStyle = z.strokeStyle = '#fff'; malen(z);
      var d = z.getImageData(0, 0, 300, 300).data; for (i = 0; i < 90000; i++) if (d[i * 4 + 3] > 120) o.push([(i % 300 - 150) / 150, (Math.floor(i / 300) - 150) / 150, d[i * 4] < 120 ? 1 : 0]);
      return versatz.map(function () { var a = o[Math.floor(zf() * o.length)]; return [a[0] + zf() * .008, a[1] + zf() * .008, (zf() - .5) * .12, a[2]]; });
    }
    var formen = {
      blase: function (z) { z.beginPath(); z.moveTo(50, 48); z.lineTo(250, 48); z.quadraticCurveTo(276, 48, 276, 74); z.lineTo(276, 184); z.quadraticCurveTo(276, 210, 250, 210); z.lineTo(128, 210); z.lineTo(78, 258); z.lineTo(80, 210); z.lineTo(50, 210); z.quadraticCurveTo(24, 210, 24, 184); z.lineTo(24, 74); z.quadraticCurveTo(24, 48, 50, 48); z.stroke(); z.fillStyle = '#2f6cff'; z.fillRect(66, 88, 166, 13); z.fillRect(66, 124, 120, 13); z.fillRect(66, 160, 84, 13); },
      haken: function (z) { z.beginPath(); z.arc(150, 150, 118, 0, 7); z.stroke(); z.strokeStyle = '#2f6cff'; z.lineWidth = 20; z.beginPath(); z.moveTo(98, 154); z.lineTo(136, 192); z.lineTo(206, 112); z.stroke(); }
    };
    function kugel(im) {
      var c = document.createElement('canvas'), i, j, h, land = [], meer = [], o = [], M = N * 4; c.width = 1130; c.height = 900; var z = c.getContext('2d', { willReadFrequently: true }); z.drawImage(im, 0, 0); var d = z.getImageData(0, 0, 1130, 900).data;
      for (i = 0; i < M; i++) { var y = 1 - 2 * (i + .5) / M, r = Math.sqrt(1 - y * y), w = i * 2.399963, X = Math.cos(w) * r, Z = Math.sin(w) * r, l = Z < -.3 && d[(Math.round(492 - y * 398) * 1130 + Math.round(549 + X * 402)) * 4 + 2] > 38; (l ? land : meer).push([X * .96, -y * .96, Z * .96, l ? 0 : 2]); }
      var nl = Math.min(land.length, Math.round(N * .66)), nm = N - nl; for (i = 0; i < nl; i++) o.push(land[Math.floor(i * land.length / nl)]); for (i = 0; i < nm; i++) o.push(meer[Math.floor(i * meer.length / nm)]);
      for (i = N - 1; i > 0; i--) { j = Math.floor(zf() * (i + 1)); h = o[i]; o[i] = o[j]; o[j] = h; } return o;
    }
    function zu(p) { von = nach || wolke(); nach = p; seit = performance.now(); da = true; wach(); }
    var farben = ['#39405a', '#18276e', '#ffffff', '#5b86ff', '#2f52c9'];
    function bild(zeit) {
      var W = cv.clientWidth, Hc = cv.clientHeight; if (!W || !da) { an = false; return; }
      var q = Math.min(devicePixelRatio || 1, 1.5), bw = Math.round(W * q), bh = Math.round(Hc * q); if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; } x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, Hc);
      var t = ruhig ? 1 : k((zeit - seit) / 1900), dr = art === 'kugel' ? .35 + (ruhig ? 0 : Math.sin(zeit / 5200) * .42) : (ruhig ? 0 : Math.sin(zeit / 2600) * .22), co = Math.cos(dr), si = Math.sin(dr), R = Math.min(W, Hc) * (art === 'kugel' ? .4 : .44), l = [[], [], [], [], []];
      for (var n = 0; n < N; n++) {
        var v = versatz[n] * .35, f = st(t, v, v + .65), a = von[n], z = nach[n], wi = Math.sin(f * Math.PI) * .3, w = versatz[n] * 6.283 + f * 3, ax = mix(a[0], z[0], f) + Math.cos(w) * wi, ay = mix(a[1], z[1], f) + Math.sin(w) * wi, az = mix(a[2], z[2], f), X = ax * co + az * si, T = -ax * si + az * co, s = 2.6 / (2.6 + T); if (s < 0 || s > 6) continue;
        var vorn = T < .12, c = f > .5 ? z[3] : a[3]; l[c === 2 ? 4 : (c ? 1 : 0) + (vorn ? 2 : 0)].push(W / 2 + X * R * s, Hc / 2 + ay * R * s, (c === 2 ? 1.2 : vorn ? 1.8 : 1.2) * s * (mobil ? .85 : 1));
      }
      l.forEach(function (g, j) { x.fillStyle = farben[j]; for (var n = 0; n < g.length; n += 3) x.fillRect(g[n], g[n + 1], g[n + 2], g[n + 2]); });
      if (sichtbar && !ruhig && !document.hidden) requestAnimationFrame(bild); else an = false;
    }
    var sichtbar = true; function wach() { if (!an) { an = true; requestAnimationFrame(bild); } }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; if (sichtbar) wach(); }).observe(cv);
    document.addEventListener('visibilitychange', wach); addEventListener('resize', wach);
    if (art === 'kugel') { var im = new Image(); im.onload = function () { zu(kugel(im)); }; im.src = '/assets/neu/globe.webp?v=2'; }
    else if (formen[art]) zu(form(formen[art]));
    else (document.fonts ? document.fonts.load("700 120px Syne", art) : Promise.resolve()).catch(function () {}).then(function () { zu(form(function (z) { z.font = '700 118px Syne,sans-serif'; z.textAlign = 'center'; z.textBaseline = 'middle'; z.fillText(art, 150, 150, 290); })); });
    // Kontakt: Aus der Sprechblase wird ein Haken, wenn die Nachricht weg ist
    var meldung = document.getElementById('meldung'); if (meldung && art === 'blase') { var ok = function () { if (!meldung.hidden) zu(form(formen.haken)); }; new MutationObserver(ok).observe(meldung, { attributes: true, attributeFilter: ['hidden'] }); ok(); }
  });
})();
