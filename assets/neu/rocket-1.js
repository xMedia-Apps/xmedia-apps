// Rocket Fever zum Ausprobieren: ausweichen, knapp vorbeifliegen, Boost laden. Gezeichnet wird auf 360 x 560.
// Ohne JavaScript bleibt das Bild aus dem Spiel stehen. Es wird nichts gespeichert.
(function () {
  var karte = document.querySelector('.rf-karte'), knopf = document.getElementById('abheben'); if (!karte || !knopf) return;
  var cv = karte.querySelector('canvas'), x = cv.getContext('2d'), titel = karte.querySelector('.rf-text strong'), zeile = karte.querySelector('.rf-text span');
  var ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches, B = 360, H = 560, RY = 418, T = Math.PI * 2;
  var bild = {}, namen = ['rakete', 'fels0', 'fels1', 'fels2', 'muenze', 'ringplanet'], offen = namen.length;
  var z = 'start', px, ziel, schraeg, meter, tempo, boost, zuendung, schutz, strecke, felsen, muenzen, teile, rufe, beben, bester = 0, taste = 0, gesamt = 0, sterne = [], letzte = 0, an = false, sichtbar = true;
  for (var i = 0; i < 70; i++) sterne.push([Math.random() * B, Math.random() * H, .25 + Math.random() * .75]);
  function klemm(a, u, o) { return Math.min(o, Math.max(u, a)); }
  function neu() { px = ziel = B / 2; schraeg = 0; meter = 0; tempo = 205; boost = .15; zuendung = 0; schutz = 0; strecke = 0; felsen = []; muenzen = []; teile = []; rufe = []; beben = 0; }
  neu();

  function reihe() { // Eine Reihe Felsen mit einer sicheren Lücke, in der manchmal Münzen liegen
    var luecke = klemm(px + (Math.random() - .5) * 300, 50, B - 50), frei = 54 - Math.min(10, meter / 200), zahl = meter < 120 ? 1 : Math.random() < .55 ? 2 : 3;
    for (var n = 0; n < zahl; n++) {
      var r = 22 + Math.random() * 17, mx = r * .5 + Math.random() * (B - r), my = -50 - Math.random() * 46;
      if (Math.abs(mx - luecke) < r + frei || felsen.some(function (f) { return Math.hypot(f.x - mx, f.y - my) < f.r + r + 4; })) continue;
      felsen.push({ x: mx, y: my, r: r, b: 'fels' + Math.floor(Math.random() * 3), w: Math.random() * T, d: (Math.random() - .5) * 1.8, v: .9 + Math.random() * .25, nah: 99 });
    }
    if (Math.random() < .5) for (n = 0; n < 3; n++) muenzen.push({ x: luecke, y: -40 - n * 34 });
  }
  function funken(fx, fy, zahl, farbe, kraft) { for (var n = 0; n < zahl; n++) { var w = Math.random() * T, v = kraft * (.3 + Math.random()); teile.push({ x: fx, y: fy, a: Math.cos(w) * v, b: Math.sin(w) * v, t: 0, l: .35 + Math.random() * .4, r: 2 + Math.random() * 4, f: farbe }); } }
  function ruf(t, fx, fy) { rufe.push({ t: t, x: klemm(fx, 52, B - 52), y: fy, a: 0 }); }

  function schritt(d) {
    var boostet = zuendung > 0, v = tempo * (boostet ? 2.3 : 1); gesamt += d;
    if (taste) ziel = klemm(ziel + taste * 400 * d, 26, B - 26);
    var alt = px; px += (ziel - px) * Math.min(1, d * 15); schraeg += (klemm((px - alt) / d / 900, -.42, .42) - schraeg) * Math.min(1, d * 12);
    sterne.forEach(function (s) { s[1] += v * s[2] * d; if (s[1] > H) { s[1] -= H + 20; s[0] = Math.random() * B; } });
    meter += v * d / 9; tempo = Math.min(400, 205 + meter * .09); strecke += v * d; if (strecke > 148) { strecke = 0; reihe(); }
    if (boostet) { zuendung -= d; boost = Math.max(0, zuendung / 3); if (zuendung <= 0) { schutz = .9; boost = 0; } } else { boost += d * .035; if (schutz > 0) schutz -= d; }
    felsen = felsen.filter(function (f) {
      f.y += v * f.v * d; f.w += f.d * d;
      var dy = klemm(f.y, RY - 30, RY + 26), e = Math.hypot(f.x - px, f.y - dy) - f.r * .86 - 15; f.nah = Math.min(f.nah, e);
      if (e < 0) {
        if (boostet || schutz > 0) { funken(f.x, f.y, 16, '#ffb35a', 230); beben = .5; meter += 5; return false; }
        funken(px, RY, 46, '#ff7a2a', 260); funken(px, RY, 20, '#fff3c0', 160); beben = 1; z = 'aus'; ende(); return true;
      }
      if (f.y > RY + 40 && !f.weg) { f.weg = true; if (f.nah < 22 && !boostet) { boost += .24; ruf('Knapp!', f.x, RY - 20); } }
      return f.y < H + 60;
    });
    muenzen = muenzen.filter(function (m) { m.y += v * d; if (Math.abs(m.x - px) < 32 && Math.abs(m.y - RY) < 46) { if (!boostet) boost += .06; funken(m.x, m.y, 5, '#ffe08a', 90); return false; } return m.y < H + 30; });
    if (boost >= 1 && !boostet) { zuendung = 3; boost = 1; ruf('Boost!', px, RY - 80); beben = .6; }
    mitlauf(d);
  }
  function mitlauf(d) { teile = teile.filter(function (t) { t.t += d; t.x += t.a * d; t.y += t.b * d; return t.t < t.l; }); rufe = rufe.filter(function (r) { r.a += d; r.y -= 46 * d; return r.a < .9; }); beben = Math.max(0, beben - d * 2.4); }

  function verlauf(y0, y1, f) { var g = x.createLinearGradient(0, y0, 0, y1); f.forEach(function (c, n) { g.addColorStop(n / (f.length - 1), c); }); return g; }
  function flamme(fx, fy, b, l) { [['#ff3d2e', 1], ['#ff9a2a', .74], ['#fff0b0', .44]].forEach(function (s) { x.fillStyle = s[0]; x.beginPath(); x.moveTo(fx - b * s[1], fy); x.bezierCurveTo(fx - b * 1.3 * s[1], fy + l * .4 * s[1], fx - b * .3, fy + l * .7 * s[1], fx, fy + l * s[1]); x.bezierCurveTo(fx + b * .3, fy + l * .7 * s[1], fx + b * 1.3 * s[1], fy + l * .4 * s[1], fx + b * s[1], fy); x.fill(); }); }
  function rund(a, b, w, h) { x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, h / 2) : x.rect(a, b, w, h); }
  function malen() {
    var q = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * q), h = Math.round(cv.clientHeight * q); if (!w) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    x.setTransform(w / B, 0, 0, h / H, 0, 0); var boostet = z === 'flug' && zuendung > 0;
    x.fillStyle = verlauf(0, H, ['#170a3c', '#4a1c7c', '#b0347e', '#ff7058']); x.fillRect(0, 0, B, H);
    x.save(); if (beben && !ruhig) x.translate((Math.random() - .5) * 11 * beben, (Math.random() - .5) * 11 * beben);
    var p = bild.ringplanet; x.globalAlpha = .9; x.drawImage(p, 214, 60 + (ruhig ? 0 : (meter * .25) % 900), 200, 200); x.globalAlpha = 1;
    x.fillStyle = '#fff'; sterne.forEach(function (s) { x.globalAlpha = s[2] * .8; x.fillRect(s[0], s[1], s[2] * 2, boostet ? 34 * s[2] : z === 'flug' ? 7 * s[2] : s[2] * 2); }); x.globalAlpha = 1;
    muenzen.forEach(function (m) { x.drawImage(bild.muenze, m.x - 12, m.y - 12, 24, 24); });
    felsen.forEach(function (f) { x.save(); x.translate(f.x, f.y); x.rotate(f.w); var g = f.r * 1.18; x.drawImage(bild[f.b], -g, -g, g * 2, g * 2); x.restore(); });
    if (z !== 'aus') {
      x.save(); x.translate(px, RY + (z === 'start' && !ruhig ? Math.sin(gesamt * 2.2) * 5 : 0)); x.rotate(schraeg);
      var fl = (boostet ? 92 : 46) * (ruhig ? 1 : .86 + Math.random() * .28);
      if (boostet || schutz > 0) { var g = x.createRadialGradient(0, 0, 8, 0, 0, 78); g.addColorStop(0, 'rgba(255,214,110,.75)'); g.addColorStop(1, 'rgba(255,120,50,0)'); x.fillStyle = g; x.fillRect(-78, -78, 156, 156); }
      flamme(-18, 43, 4, fl * .55); flamme(18, 43, 4, fl * .55); flamme(0, 46, 8, fl);
      var r = bild.rakete, rh = 100, rw = r.width * rh / r.height; x.drawImage(r, -rw / 2, -rh / 2, rw, rh); x.restore();
    }
    teile.forEach(function (t) { x.globalAlpha = 1 - t.t / t.l; x.fillStyle = t.f; x.beginPath(); x.arc(t.x, t.y, t.r, 0, T); x.fill(); }); x.globalAlpha = 1;
    x.textAlign = 'center'; x.lineJoin = 'round'; x.font = '700 21px "Hanken Grotesk",sans-serif'; rufe.forEach(function (r) { x.globalAlpha = Math.min(1, (.9 - r.a) * 3); x.strokeStyle = '#2a0f3c'; x.lineWidth = 5; x.strokeText(r.t, r.x, r.y); x.fillStyle = '#ffe08a'; x.fillText(r.t, r.x, r.y); }); x.globalAlpha = 1;
    x.restore();
    if (z !== 'flug') { x.fillStyle = verlauf(0, 330, ['rgba(23,10,60,.5)', 'rgba(23,10,60,.82)', 'rgba(23,10,60,.82)', 'rgba(23,10,60,0)']); x.fillRect(0, 0, B, 330); }
    if (z === 'flug' || z === 'pause') {
      x.textAlign = 'left'; x.fillStyle = '#fff'; x.font = '700 30px Syne,sans-serif'; x.fillText(Math.floor(meter) + ' m', 24, 50);
      x.fillStyle = 'rgba(28,8,51,.6)'; rund(24, 64, B - 48, 10); x.fill(); if (boost > .03) { x.fillStyle = boostet ? '#fff3c0' : '#ffb02e'; rund(24, 64, (B - 48) * Math.min(1, boost), 10); x.fill(); }
    }
  }
  function takt(t) {
    var d = Math.min(.033, (t - letzte) / 1000 || .016); letzte = t;
    if (z === 'flug') schritt(d); else { gesamt += d; mitlauf(d); }
    malen();
    if (sichtbar && !document.hidden && (z === 'flug' || teile.length || rufe.length || beben || (z === 'start' && !ruhig))) requestAnimationFrame(takt); else an = false;
  }
  function los() { if (!an && !offen) { an = true; letzte = 0; requestAnimationFrame(takt); } }
  function sage(a, b, k) { titel.textContent = a; zeile.textContent = b; knopf.textContent = k; karte.classList.toggle('fliegt', z === 'flug'); }
  function ende() { var m = Math.floor(meter), rekord = m > bester; bester = Math.max(m, bester); sage(m + ' m', rekord ? 'Dein bester Flug bisher' : 'Dein bester Flug: ' + bester + ' m', 'Nochmal'); }
  function pause() { if (z === 'flug') { z = 'pause'; taste = 0; sage('Pause', Math.floor(meter) + ' m geschafft', 'Weiter'); } }
  knopf.addEventListener('click', function () {
    if (z === 'flug') return pause();
    if (z !== 'pause') neu(); z = 'flug'; sage('', '', 'Pause'); los();
    var r = karte.getBoundingClientRect(); if (r.top < 0) karte.scrollIntoView({ block: 'start', behavior: 'auto' });
  });
  // Maus: Rakete folgt dem Zeiger. Finger: Rakete bewegt sich so weit wie der Finger, egal wo er aufliegt
  var finger = null;
  karte.addEventListener('pointerdown', function (e) { if (z !== 'flug' || e.pointerType === 'mouse') return; finger = [e.pointerId, e.clientX, ziel]; try { karte.setPointerCapture(e.pointerId); } catch (f) { /* Finger schon weg */ } });
  karte.addEventListener('pointermove', function (e) {
    if (z !== 'flug') return; var r = karte.getBoundingClientRect(), m = B / r.width;
    if (e.pointerType === 'mouse') ziel = klemm((e.clientX - r.left) * m, 26, B - 26); else if (finger && finger[0] === e.pointerId) ziel = klemm(finger[2] + (e.clientX - finger[1]) * m * 1.25, 26, B - 26);
  });
  ['pointerup', 'pointercancel'].forEach(function (n) { karte.addEventListener(n, function () { finger = null; }); });
  var richtung = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1 };
  addEventListener('keydown', function (e) { if (z !== 'flug') return; if (e.key === 'Escape') return pause(); if (richtung[e.key]) { taste = richtung[e.key]; e.preventDefault(); } });
  addEventListener('keyup', function (e) { if (richtung[e.key] === taste) taste = 0; });
  addEventListener('blur', pause); document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else los(); }); addEventListener('resize', function () { if (!offen && !an) malen(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { sichtbar = e[0].isIntersecting; if (sichtbar) los(); else pause(); }).observe(karte);
  namen.forEach(function (n) { var b = new Image(); b.onload = function () { bild[n] = b; if (--offen) return; karte.classList.add('da'); knopf.hidden = false; malen(); los(); }; b.src = '/assets/neu/rocket/' + n + '.webp'; });
})();
