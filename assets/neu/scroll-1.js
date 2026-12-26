// Startseite: Leistungen erscheinen beim Scrollen nacheinander, Punkte formen die drei Schritte.
// Ohne JavaScript oder mit ausgeschalteten Animationen bleibt die Seite ganz normal lesbar.
(function () {
  var ruhig = matchMedia('(prefers-reduced-motion:reduce)');
  if (ruhig.matches) return;
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.from((e || document).querySelectorAll(s)); };
  var k = function (x) { return Math.min(1, Math.max(0, x)); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var st = function (p, a, b) { var t = k((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  var angebot = $('#angebot'), marke = $('#preis'), inhalt = $('.inhalt', angebot), listen = $$('ul', angebot).map(function (u) { return $$('li', u); });
  var ablauf = $('#ablauf'), schritte = $$('li', ablauf), bild = $('canvas', ablauf), x = bild.getContext('2d');
  document.documentElement.classList.add('bewegt');
  $$('path', angebot).forEach(function (p) { p.setAttribute('pathLength', '1'); });

  // ---- Punkte ----
  var W, H, N = innerWidth < 760 ? 3600 : 9000, saat = 7;
  function zufall() { saat = saat * 16807 % 2147483647; return saat / 2147483647; }
  function form(malen) {
    var c = document.createElement('canvas'), i, o = []; c.width = c.height = 300;
    var z = c.getContext('2d', { willReadFrequently: true }); z.lineWidth = 5; z.lineJoin = 'round'; malen(z);
    var d = z.getImageData(0, 0, 300, 300).data;
    for (i = 0; i < 90000; i++) if (d[i * 4 + 3] > 120) o.push([(i % 300 - 150) / 150, (Math.floor(i / 300) - 150) / 150, d[i * 4] < 120 ? 1 : 0]);
    return Array.from({ length: N }, function () { var a = o[Math.floor(zufall() * o.length)]; return [a[0] + zufall() * .008, a[1] + zufall() * .008, (zufall() - .5) * .12, a[2]]; });
  }
  var wolke = Array.from({ length: N }, function () { var a = zufall() * 6.283, b = Math.acos(2 * zufall() - 1), r = 1.5 + zufall() * 1.7; return [Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r, zufall() < .35 ? 1 : 0]; });
  var blase = form(function (z) {
    z.strokeStyle = '#fff'; z.beginPath(); z.moveTo(50, 48); z.lineTo(250, 48); z.quadraticCurveTo(276, 48, 276, 74); z.lineTo(276, 184); z.quadraticCurveTo(276, 210, 250, 210); z.lineTo(128, 210); z.lineTo(78, 258); z.lineTo(80, 210); z.lineTo(50, 210); z.quadraticCurveTo(24, 210, 24, 184); z.lineTo(24, 74); z.quadraticCurveTo(24, 48, 50, 48); z.stroke();
    z.fillStyle = '#2f6cff'; z.fillRect(66, 88, 166, 13); z.fillRect(66, 124, 120, 13); z.fillRect(66, 160, 84, 13);
  });
  var fenster = form(function (z) {
    z.strokeStyle = z.fillStyle = '#fff'; z.strokeRect(12, 42, 276, 216); z.beginPath(); z.moveTo(12, 76); z.lineTo(288, 76); z.stroke();
    [32, 50, 68].forEach(function (a) { z.beginPath(); z.arc(a, 59, 5, 0, 7); z.fill(); }); z.fillRect(34, 104, 104, 15); z.fillRect(34, 128, 78, 15); [34, 116, 198].forEach(function (a) { z.fillRect(a, 210, 70, 28); });
    z.fillStyle = '#2f6cff'; z.fillRect(34, 164, 62, 22); z.fillRect(164, 98, 104, 92);
  });
  var kugel = Array.from({ length: N }, function (_, i) { var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), w = i * 2.399963; return [Math.cos(w) * r * .96, y * .96, Math.sin(w) * r * .96, 2]; });
  var folge = [wolke, blase, fenster, kugel], versatz = Array.from({ length: N }, zufall);
  function karteLaden() { // Kontinente aus dem Bild von GlobalFacts.live
    var im = new Image();
    im.onload = function () {
      var c = document.createElement('canvas'), i, j, h; c.width = 1130; c.height = 900;
      var z = c.getContext('2d', { willReadFrequently: true }); z.drawImage(im, 0, 0);
      var d = z.getImageData(0, 0, 1130, 900).data, land = [], meer = [], o = [], M = N * 4;
      for (i = 0; i < M; i++) {
        var y = 1 - 2 * (i + .5) / M, r = Math.sqrt(1 - y * y), w = i * 2.399963, X = Math.cos(w) * r, Z = Math.sin(w) * r;
        var istLand = Z < -.3 && d[(Math.round(492 - y * 398) * 1130 + Math.round(549 + X * 402)) * 4 + 2] > 38;
        (istLand ? land : meer).push([X * .96, -y * .96, Z * .96, istLand ? 0 : 2]);
      }
      var nl = Math.min(land.length, Math.round(N * .62)), nm = N - nl;
      for (i = 0; i < nl; i++) o.push(land[Math.floor(i * land.length / nl)]);
      for (i = 0; i < nm; i++) o.push(meer[Math.floor(i * meer.length / nm)]);
      for (i = N - 1; i > 0; i--) { j = Math.floor(zufall() * (i + 1)); h = o[i]; o[i] = o[j]; o[j] = h; }
      folge[3] = o; sofort = true; start();
    };
    im.src = '/assets/neu/globe.webp?v=2';
  }
  var grenzen = [[0, .2], [.36, .54], [.7, .88]], sicht = [[.08, .17, .36, .42], [.44, .52, .7, .76], [.78, .86, 2, 3]], farben = ['#39405a', '#18276e', '#ffffff', '#4f7dff', '#2f52c9'];
  function punkte(p) {
    var q = Math.min(devicePixelRatio || 1, 1.5), bw = Math.round(W * q), bh = Math.round(H * q), n, j;
    if (bild.width !== bw || bild.height !== bh) { bild.width = bw; bild.height = bh; }
    x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H);
    var w = W > 760, cx = w ? W / 2 + Math.min(W * .2, 320) : W / 2, cy = w ? H * .52 : H * .44, R = w ? Math.min(W * .25, H * .37) : Math.min(W * .42, H * .235);
    var i = p < .36 ? 0 : p < .7 ? 1 : 2, t0 = k((p - grenzen[i][0]) / (grenzen[i][1] - grenzen[i][0])), A = folge[i], Z = folge[i + 1];
    var dreh = i === 2 ? mix(Math.sin(2.1) * .3 * Math.cos(1.36), 0, st(p, .7, .78)) - 1.1 * st(p, .7, .8) + 1.6 * st(p, .78, 1) : Math.sin((p - .28) * 5) * .3 * (i ? Math.cos((p - .36) * 4) : 1);
    var co = Math.cos(dreh), si = Math.sin(dreh), lagen = [[], [], [], [], []];
    for (n = 0; n < N; n++) {
      var v = versatz[n] * .4, t = st(t0, v, v + .6), a = A[n], z = Z[n], wi = Math.sin(t * Math.PI) * (i ? .55 : .2), w1 = versatz[n] * 6.283 + t * 3;
      var ax = mix(a[0], z[0], t) + Math.cos(w1) * wi, ay = mix(a[1], z[1], t) + Math.sin(w1) * wi, az = mix(a[2], z[2], t) + Math.cos(w1 * 2) * wi;
      var X = ax * co + az * si, T = -ax * si + az * co, s = 2.6 / (2.6 + T);
      if (s < 0 || s > 6) continue;
      var vorn = T < .12, art = t > .5 ? z[3] : a[3];
      lagen[art === 2 ? 4 : (art ? 1 : 0) + (vorn ? 2 : 0)].push(cx + X * R * s, cy + ay * R * s, (art === 2 ? 1.2 : vorn ? 1.9 : 1.3) * s * (w ? 1 : .8));
    }
    for (j = 0; j < 5; j++) { x.fillStyle = farben[j]; for (n = 0; n < lagen[j].length; n += 3) x.fillRect(lagen[j][n], lagen[j][n + 1], lagen[j][n + 2], lagen[j][n + 2]); }
    schritte.forEach(function (e, j) { var f = sicht[j], a = st(p, f[0], f[1]), b = 1 - st(p, f[2], f[3]); e.style.opacity = Math.min(a, b); e.style.transform = 'translateY(' + ((a - b) * -50) + 'px)'; });
  }

  // ---- Leistungen ----
  var fest = false, oben = [], a0 = 0, b0 = 0, b1 = 1, WEG = 1100;
  function leistungen(y) {
    listen.forEach(function (l) {
      l.forEach(function (e, i) {
        // Angeheftet: ein Punkt nach dem anderen. Auf kleinen Bildschirmen: sobald die Zeile ins Bild kommt.
        var t = fest ? k((y - a0 + H * .42 - i * 200) / 260) : k((y + H * .96 - oben[i]) / (H * .24)), z = t * t * (3 - 2 * t);
        e.style.opacity = z; e.style.transform = 'translateX(' + ((1 - z) * (W > 760 ? 90 : 48)) + 'px)';
        $('path', e).style.strokeDashoffset = 1 - st(t, .45, 1);
      });
    });
  }

  // ---- Übrige Abschnitte ----
  var held = $('.held'), heldWand = $('.wand', held);
  function kopf(y) {
    var t = k(y / held.offsetHeight);
    heldWand.style.translate = '0 ' + t * -90 + 'px';
  }
  var waechter = new IntersectionObserver(function (l) {
    l.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('da'); waechter.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  function einblenden(e, warten) { e.classList.add('auf'); if (warten) e.style.setProperty('--v', warten + 's'); waechter.observe(e); }
  einblenden($('#projekte h2')); $$('#projekte .t').forEach(function (e, i) { einblenden(e, W0() ? i % 2 * .14 : 0); });
  einblenden($('#fragen h2')); $$('#fragen details').forEach(function (e, i) { einblenden(e, i * .09); });
  var fuss = $('footer'), riese = $('p[aria-hidden]', fuss); einblenden($('h2', fuss)); einblenden($('h2', fuss).nextElementSibling, .15);
  // Der große Schriftzug fährt von unten herein; beobachtet wird die Zeile darüber, weil er selbst noch verdeckt ist.
  riese.classList.add('riese');
  new IntersectionObserver(function (l, o) { if (l[0].isIntersecting) { riese.classList.add('da'); o.disconnect(); } }).observe(riese.previousElementSibling);
  function W0() { return innerWidth > 820; }

  // ---- Antrieb: rechnet nur beim Scrollen und nur für sichtbare Abschnitte ----
  var ya = scrollY, laeuft = false, sofort = true, geladen = false;
  function hoehe(e) { var o = 0; while (e) { o += e.offsetTop; e = e.offsetParent; } return o; }
  function messen() {
    W = document.documentElement.clientWidth; angebot.classList.add('fest'); H = innerHeight;
    fest = W > 900 && Math.max.apply(0, Array.from(inhalt.children, function (e) { return e.offsetHeight; })) + 40 <= H; angebot.classList.toggle('fest', fest); marke.style.top = fest ? WEG - 60 + 'px' : 0;
    a0 = hoehe(angebot); var l = listen[0][0].parentNode.hidden ? listen[1] : listen[0]; oben = l.map(hoehe);
    H = $('.inhalt', ablauf).offsetHeight; b0 = hoehe(ablauf); b1 = ablauf.offsetHeight - H; sofort = true; start();
  }
  function schritt() {
    var d = scrollY - ya; ya = sofort || Math.abs(d) < .5 ? scrollY : ya + d * .15; sofort = false;
    if (ya < held.offsetHeight + 200) kopf(ya);
    if (ya < a0 + angebot.offsetHeight + H) leistungen(ya);
    if (ya > b0 - H * 2.5 && !geladen) { geladen = true; karteLaden(); }
    if (ya > b0 - H * 1.1 && ya < b0 + b1 + H * 1.1) punkte(k((ya - b0 + H * .35) / (b1 + H * .35)));
    if (ya !== scrollY) requestAnimationFrame(schritt); else laeuft = false;
  }
  function start() { if (!laeuft) { laeuft = true; requestAnimationFrame(schritt); } }
  addEventListener('scroll', start, { passive: true }); addEventListener('resize', messen);
  $$('.wahl').forEach(function (e) { e.addEventListener('click', function () { setTimeout(messen); }); });
  if (document.fonts) document.fonts.ready.then(messen);
  addEventListener('load', messen); messen();
})();
