// Startseite: Projektwand und Punkte. Ohne JavaScript oder mit ausgeschalteten Animationen
// zeigt jeder Abschnitt stattdessen ein festes Bild.
(function () {
  var $ = function (s, e) { return (e || document).querySelector(s); }, $$ = function (s, e) { return Array.from((e || document).querySelectorAll(s)); };
  var k = function (x) { return Math.min(1, Math.max(0, x)); }, mix = function (a, b, t) { return a + (b - a) * t; };
  var st = function (p, a, b) { var t = k((p - a) / (b - a)); return t * t * (3 - 2 * t); };
  var ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, wurzel = document.documentElement, W, H, mobil, u, R;
  wurzel.classList.add(ruhig ? 'ruhig' : 'bewegt');

  // Bild, Projekt (0 Stop It, 1 Bauchgefühl, 2 Time It, 3 GlobalFacts), Hauptbild. Vier Spalten, vier Zeilen.
  var G = [['sos', 0], ['bauch', 1], ['time', 2], ['baum', 0], ['baum', 0, 1], ['time', 2, 1], ['gseite', 3, 1], ['bauch', 1, 1], ['tduell', 2], ['kalender', 0], ['bfristen', 1], ['globe', 3], ['bklinik', 1], ['globe', 3], ['baum', 0], ['tblind', 2]];
  var BREITE = {sos: 360, bauch: 780, time: 1000, baum: 360, gseite: 1700, tduell: 780, kalender: 360, bfristen: 780, globe: 1130, bklinik: 780, tblind: 780}; // Bildbreiten, Handys laden die kleinen Fassungen (-k)
  var welt = $('#welt'); welt.innerHTML = G.map(function (g) { var q = g[0] === 'gseite';
    return '<img srcset="/assets/neu/' + g[0] + '-k.webp ' + (q ? 760 : 480) + 'w, /assets/neu/' + g[0] + '.webp?v=2 ' + BREITE[g[0]] + 'w" sizes="(max-width:820px) ' + (q ? 60 : 34) + 'vw, ' + (q ? 900 : 440) + 'px" src="/assets/neu/' + g[0] + '.webp?v=2" alt="" decoding="async">'; }).join('');
  var bilder = $$('img', welt);
  function breit(i) { return i === 6 ? 2.05 : 1; } function hoch(i) { return i === 6 ? 1.33 : 2.05; }
  // Lage: Mitte x y z, Drehung x y z, Platz auf der Wand x y, Größe, Deckkraft
  function wand(i, o, cx, rx, ry, rz, z) {
    var c = i % 4, r = Math.floor(i / 4);
    return [mobil ? 0 : cx * W, mobil ? -.22 * H : 0, z, rx, ry, rz, (c - 1.5) * (u + 20), (r - 1.5) * (2.05 * u + 20) + (c % 2 ? .5 * u : 0), breit(i) > 1 ? .49 : 1, o];
  }
  function lage(i, s) {
    var projekt = G[i][1], haupt = G[i][2], v;
    if (s === 0) return wand(i, 1, .24, 20, -16, 9, 0);
    if (s === 1) return wand(i, mobil ? .2 : 1, .33, 4, -42, 0, -120);
    if (s <= 5) {
      var q = s - 2, quer = s === 5, cx = mobil ? 0 : (quer ? .25 : .24) * W, cy = mobil ? -.2 * H : 0;
      if (projekt !== q) return wand(i, .16, .1, 12, -16, 5, -900);
      if (haupt) return [cx, cy, 120, 5, -16, 2, 0, 0, (mobil ? 1.35 : 1.42) * (quer ? (mobil ? .92 : .78) : 1), 1];
      var n = G.slice(0, i).filter(function (g) { return g[1] === q && !g[2]; }).length, x = [-1, 1, 0][n % 3];
      return [cx, cy, -190 - 60 * n, 5, -16, 2, x * u * (quer ? 1.2 : 1.05), (n === 2 ? 0 : x * .16) * u, 1.12, n > 1 ? 0 : .92];
    }
    if (s <= 8) { v = wand(i, 0, .24, 20, -16, 9, 250); v[6] *= 2.1; v[7] *= 1.7; return v; }
    return s === 9 ? wand(i, mobil ? .06 : .1, 0, 12, 10, -5, -900) : wand(i, 1, .26, 20, 16, -9, 0);
  }
  function setzen(e, q) {
    var o = q[9]; e.style.visibility = o < .01 ? 'hidden' : 'visible'; if (o < .01) return;
    e.style.opacity = o;
    e.style.transform = 'translate3d(' + q[0] + 'px,' + q[1] + 'px,' + q[2] + 'px) rotateX(' + q[3] + 'deg) rotateY(' + q[4] + 'deg) rotateZ(' + q[5] + 'deg) translate(' + q[6] + 'px,' + q[7] + 'px) scale(' + q[8] + ')';
  }
  function groessen() {
    W = wurzel.clientWidth; H = $('#raum').clientHeight; mobil = W <= 820;
    u = mobil ? W * .34 : Math.min(W * .17, H * .32); R = mobil ? Math.min(W * .4, H * .215) : Math.min(W * .24, H * .36);
    bilder.forEach(function (e, i) { e.style.width = u * breit(i) + 'px'; e.style.height = u * hoch(i) + 'px'; e.style.margin = -u * hoch(i) / 2 + 'px 0 0 ' + -u * breit(i) / 2 + 'px'; });
  }
  if (ruhig) { var stehen = function () { groessen(); bilder.forEach(function (e, i) { setzen(e, lage(i, 0)); }); }; stehen(); addEventListener('resize', stehen); return; }

  // ---- Punkte für die drei Schritte ----
  var cv = $('#dots'), x = cv.getContext('2d'), N = innerWidth < 760 ? 3600 : 9000, saat = 7, bereit = false, F = [], versatz;
  function zf() { saat = saat * 16807 % 2147483647; return saat / 2147483647; }
  function form(malen) {
    var c = document.createElement('canvas'), o = [], i; c.width = c.height = 300;
    var z = c.getContext('2d', { willReadFrequently: true }); z.lineWidth = 5; z.lineJoin = 'round'; z.fillStyle = z.strokeStyle = '#fff'; malen(z);
    var d = z.getImageData(0, 0, 300, 300).data;
    for (i = 0; i < 90000; i++) if (d[i * 4 + 3] > 120) o.push([(i % 300 - 150) / 150, (Math.floor(i / 300) - 150) / 150, d[i * 4] < 120 ? 1 : 0]);
    return Array.from({ length: N }, function () { var a = o[Math.floor(zf() * o.length)]; return [a[0] + zf() * .008, a[1] + zf() * .008, (zf() - .5) * .12, a[2]]; });
  }
  function punkteBauen() {
    bereit = true; versatz = Array.from({ length: N }, zf);
    F[0] = Array.from({ length: N }, function () { var a = zf() * 6.283, b = Math.acos(2 * zf() - 1), r = 1.5 + zf() * 1.9; return [Math.sin(b) * Math.cos(a) * r, Math.cos(b) * r, Math.sin(b) * Math.sin(a) * r, zf() < .35 ? 1 : 0]; });
    F[1] = form(function (z) {
      z.beginPath(); z.moveTo(50, 48); z.lineTo(250, 48); z.quadraticCurveTo(276, 48, 276, 74); z.lineTo(276, 184); z.quadraticCurveTo(276, 210, 250, 210); z.lineTo(128, 210); z.lineTo(78, 258); z.lineTo(80, 210); z.lineTo(50, 210); z.quadraticCurveTo(24, 210, 24, 184); z.lineTo(24, 74); z.quadraticCurveTo(24, 48, 50, 48); z.stroke();
      z.fillStyle = '#2f6cff'; z.fillRect(66, 88, 166, 13); z.fillRect(66, 124, 120, 13); z.fillRect(66, 160, 84, 13);
    });
    F[2] = form(function (z) {
      z.strokeRect(12, 42, 276, 216); z.beginPath(); z.moveTo(12, 76); z.lineTo(288, 76); z.stroke(); [32, 50, 68].forEach(function (a) { z.beginPath(); z.arc(a, 59, 5, 0, 7); z.fill(); });
      z.fillRect(34, 104, 104, 15); z.fillRect(34, 128, 78, 15); [34, 116, 198].forEach(function (a) { z.fillRect(a, 210, 70, 28); }); z.fillStyle = '#2f6cff'; z.fillRect(34, 164, 62, 22); z.fillRect(164, 98, 104, 92);
    });
    F[3] = Array.from({ length: N }, function (_, i) { var y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), w = i * 2.399963; return [Math.cos(w) * r * .96, y * .96, Math.sin(w) * r * .96, 2]; });
    var im = new Image(); im.src = '/assets/neu/globe.webp?v=2';
    im.onload = function () { // Kontinente aus dem Bild von GlobalFacts.live
      var c = document.createElement('canvas'), i, j, h, land = [], meer = [], o = [], M = N * 4; c.width = 1130; c.height = 900;
      var z = c.getContext('2d', { willReadFrequently: true }); z.drawImage(im, 0, 0); var d = z.getImageData(0, 0, 1130, 900).data;
      for (i = 0; i < M; i++) {
        var y = 1 - 2 * (i + .5) / M, r = Math.sqrt(1 - y * y), w = i * 2.399963, X = Math.cos(w) * r, Z = Math.sin(w) * r;
        var l = Z < -.3 && d[(Math.round(492 - y * 398) * 1130 + Math.round(549 + X * 402)) * 4 + 2] > 38; (l ? land : meer).push([X * .96, -y * .96, Z * .96, l ? 0 : 2]);
      }
      var nl = Math.min(land.length, Math.round(N * .62)), nm = N - nl;
      for (i = 0; i < nl; i++) o.push(land[Math.floor(i * land.length / nl)]); for (i = 0; i < nm; i++) o.push(meer[Math.floor(i * meer.length / nm)]);
      for (i = N - 1; i > 0; i--) { j = Math.floor(zf() * (i + 1)); h = o[i]; o[i] = o[j]; o[j] = h; } F[3] = o; neu = true; start();
    };
  }
  var farben = ['#39405a', '#18276e', '#ffffff', '#4f7dff', '#2f52c9'], drehung = { 6: -.08, 7: -.08, 8: .5 };
  function dots(i, t) {
    var da = function (s) { return s >= 6 && s <= 8 ? 1 : 0; }, al = mix(da(i), da(i + 1), t); cv.style.opacity = al; if (al < .01) return; if (!bereit) punkteBauen();
    var q = Math.min(devicePixelRatio || 1, 1.5), bw = Math.round(W * q), bh = Math.round(H * q); if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
    x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H);
    var P = F[da(i) ? i - 5 : 0], Q = F[da(i + 1) ? i - 4 : 0], cx = W * (mobil ? .5 : .7), cy = H * (mobil ? .3 : .5), dr = mix(drehung[i] || 0, drehung[i + 1] || 0, st(t, 0, 1)) - (i === 7 ? 1.6 * (1 - st(t, 0, 1)) * st(t, 0, .15) : 0);
    var co = Math.cos(dr), si = Math.sin(dr), l = [[], [], [], [], []], n;
    for (n = 0; n < N; n++) {
      var v = versatz[n] * .35, f = st(t, v, v + .65), a = P[n], z = Q[n], wi = P === Q ? 0 : Math.sin(f * Math.PI) * .5, w = versatz[n] * 6.283 + f * 3;
      var ax = mix(a[0], z[0], f) + Math.cos(w) * wi, ay = mix(a[1], z[1], f) + Math.sin(w) * wi, az = mix(a[2], z[2], f) + Math.cos(w * 2) * wi, X = ax * co + az * si, T = -ax * si + az * co, s = 2.6 / (2.6 + T);
      if (s < 0 || s > 6) continue; var vorn = T < .12, art = f > .5 ? z[3] : a[3];
      l[art === 2 ? 4 : (art ? 1 : 0) + (vorn ? 2 : 0)].push(cx + X * R * s, cy + ay * R * s, (art === 2 ? 1.2 : vorn ? 1.9 : 1.3) * s * (mobil ? .8 : 1));
    }
    l.forEach(function (g, j) { x.fillStyle = farben[j]; for (var n = 0; n < g.length; n += 3) x.fillRect(g[n], g[n + 1], g[n + 2], g[n + 2]); });
  }

  // ---- Antrieb: ist = aktuelle Station; zwischen zwei Abschnitten fließen die Lagen ineinander ----
  var sek = $$('main section'), texte = sek.map(function (e) { return e.firstElementChild; }), angebot = $('#angebot'), marke = $('#preis'), schatten = $('#schatten'), listen = $$('ul', angebot), O = [], L = [], zeilen = [], neu = true, ist = 0, letzt = -1, laeuft = false;
  $$('path', angebot).forEach(function (p) { p.setAttribute('pathLength', '1'); p.style.strokeDasharray = 1; });
  function ziel() {
    var y = scrollY, i, ende; for (i = 0; i < sek.length - 1; i++) { ende = O[i] + Math.max(0, L[i] - H); if (y <= ende) return i; if (y < O[i + 1]) return i + (y - ende) / (O[i + 1] - ende); }
    return sek.length - 1;
  }
  function hoehe(e) { var o = 0; while (e) { o += e.offsetTop; e = e.offsetParent; } return o; }
  function messen() {
    groessen(); if (!mobil) angebot.classList.add('fest'); var h = $('.halt', angebot); var letztes = h.lastElementChild; if (mobil || h.firstElementChild.offsetTop < 20 || letztes.offsetTop + letztes.offsetHeight > h.clientHeight - 16) angebot.classList.remove('fest');
    var fest = angebot.classList.contains('fest'); marke.style.top = fest ? (angebot.offsetHeight - H) * .9 + 'px' : 0;
    O = sek.map(hoehe); O[O.length - 1] = Math.min(O[O.length - 1], wurzel.scrollHeight - H); L = sek.map(function (e) { return e.offsetHeight; }); zeilen = $$('li', listen[0].hidden ? listen[1] : listen[0]).map(hoehe); neu = true; start();
  }
  function bild(zeit) {
    var z = ziel(), d = z - ist; ist = neu || Math.abs(d) < .0008 ? z : ist + d * .14;
    var i = Math.min(sek.length - 2, Math.floor(ist)), t = ist - i; if (i === 9) t = k((t - .5) / .5); // erst die Fragen, dann kommt die Wand zurück
    var hell = 1 - st(ist, 0, .8) + (i === 9 ? st(t, 0, 1) : 0), treibt = ist < 1 && !document.hidden;
    bilder.forEach(function (e, n) {
      var a = lage(n, i), b = lage(n, i + 1), v = (n % 5) * .05, f = st(t, v, .8 + v), q = a.map(function (c, j) { return mix(c, b[j], f); });
      if (treibt) q[7] += Math.sin(zeit / 4200 + (n % 4) * 1.6) * 26 * (1 - ist); setzen(e, q);
    });
    schatten.style.opacity = ist < 9 ? Math.max(hell, .75 * (1 - st(ist, 1.2, 2))) : hell;
    // Am Handy steht der Text unter dem Bild: ausblenden, bevor er darüber läuft
    texte.forEach(function (e, n) { if (n < 2 || n > 8) return; var o = mobil ? 1 - st(ist - n, .16, .36) : 1; e.style.opacity = o; e.style.pointerEvents = o < .3 ? 'none' : ''; });
    if (ist !== letzt || neu) dots(i, t); letzt = ist;
    var fest = angebot.classList.contains('fest'), p = (scrollY - O[1]) / Math.max(1, L[1] - H);
    listen.forEach(function (u) { $$('li', u).forEach(function (e, n) {
      var f = fest ? st(p, -.3 + n * .22, -.02 + n * .22) : st(scrollY + H * .97 - zeilen[n], 0, H * .2);
      e.style.opacity = f; e.style.transform = 'translateX(' + (1 - f) * (mobil ? 36 : 60) + 'px)'; $('path', e).style.strokeDashoffset = 1 - st(f, .5, 1);
    }); });
    neu = false; if (ist !== z || treibt) requestAnimationFrame(bild); else laeuft = false;
  }
  function start() { if (!laeuft) { laeuft = true; requestAnimationFrame(bild); } }
  addEventListener('scroll', start, { passive: true }); addEventListener('resize', function () { if (!mobil || wurzel.clientWidth !== W) messen(); }); addEventListener('load', messen); document.addEventListener('visibilitychange', start);
  $$('details').forEach(function (e) { e.addEventListener('toggle', messen); }); $$('.wahl').forEach(function (e) { e.addEventListener('click', function () { setTimeout(messen); }); });
  if (document.fonts) document.fonts.ready.then(messen); messen();
})();
