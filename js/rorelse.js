/* RÖRELSE – "Platsen andas", steg 1 (grunden) på vri.earth.
   Ett fristående lager i egna filer. Det tar över sajtens tidigare lyft på korten (.pc, .hk).
   - Klassen .ror på <html> sätts bara när besökaren inte har bett om minskad rörelse
     och inte har stängt av rörelsen med knappen i sidfoten.
   - Det nya rummet tonar fram, och ljuset går upp över rubriken.
   - Sektioner, kort och planscher kommer in i bild en gång, i följd.
   - Rullningen syns som en tunn linje under sidhuvudet.
   - Ett tryck ger en ring på vattnet.
   Steg 2 (djupet):
   - Lyktan: ett varmt ljus följer muspekaren och syns där sidan är mörk.
   - Skikt: bokens stora siffra och bilden bredvid rör sig olika fort mot rullningen.
   - En plansch växer ut ur sin miniatyr när den öppnas (view transition, där webbläsaren kan).
   - Årshjulet tänds månad för månad, och visaren vrider sig in till dagens datum.
   Steg 3 (gåtan):
   - Det levande skiktet: stjärnor om natten, lysmaskar som lyser stilla nära marken om sommarnatten (juni–augusti),
     frömjöl om sommardagen, snö om vintern (utom under advent, som har sin egen snö). Det följer sajtens eget dag- och nattläge.
   - Ibland faller en stjärna. Vid nymåne syns fler stjärnor, vid fullmåne färre, och månen i sidhuvudet får ett sken.
   - En rad i sidfoten vid fullmåne, nymåne och solstånd. Den handskrivna raden andas långsamt.
   Förhandsvisning av en annan tid: ?ror-datum=ÅÅÅÅ-MM-DDTtt:mm (bara detta lager).
   Inga kakor, ingen analys, inga externa anrop. Valet i sidfoten sparas i localStorage.
   Direction, Ideas, text and design by MS, editing and generation by AI. */
(function () {
  'use strict';
  var root = document.documentElement;
  var KEY = 'vreta:rorelse';
  var EN = (root.lang || '').slice(0, 2) === 'en';
  var T = EN ? { on: 'Motion: on', off: 'Motion: off', full: 'Full moon over the glade.', ny: 'New moon. The stars are at their clearest now.', vsol: 'Today the year turns towards the light.', ssol: 'The brightest day of the year.' }
             : { on: 'Rörelse: på', off: 'Rörelse: av', full: 'Fullmåne över gläntan.', ny: 'Nymåne. Nu syns stjärnorna som bäst.', vsol: 'I dag vänder året mot ljuset.', ssol: 'Årets ljusaste dygn.' };
  var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  var hasIO = 'IntersectionObserver' in window;
  function reduced() { return !!(mq && mq.matches); }
  function chosenOff() { try { return localStorage.getItem(KEY) === 'av'; } catch (e) { return false; } }
  var on = false, io = null, timer = 0, lastHash = null, raf = 0, linje = null;

  /* Ljuset över rubriken kräver en registrerad egenskap. Utan den hoppas svepet över. */
  try {
    if (window.CSS && CSS.registerProperty) {
      try { CSS.registerProperty({ name: '--ror-l', syntax: '<percentage>', inherits: false, initialValue: '125%' }); } catch (e) { if (!(CSS.supports && CSS.supports('translate', '0 1px'))) throw e; }
      root.classList.add('ror-p');
    }
  } catch (e) {}

  /* ------------------------------------------------------------ in i bild */
  /* Det som kommer in ett och ett. Behållare som har egna led lämnas, så att inget göms dubbelt. */
  var ITEMS = '.grid > *, .walk > *, .herb > *, .twocol > *, .opener > *, .aj-g > *, .plate-solo > *, .hero > *';
  var LOOSE = 'section > .wrap > *, .wrap > section > *, section > .eyebrow, section > h2, section > .lead';
  var CONT = '.grid, .walk, .herb, .twocol, .opener, .aj-g, .plate-solo, .hero, .wrap, section';
  var SKIP = '.layer, .sub-wrap, .sky, .ad-home, .ad-home *, .sky *, script, template, [hidden], dialog, dialog *';
  var roomAt = 0, soft = false, byteT = 0, lastH1 = null;

  function done(el) { el.classList.remove('rv', 'in'); el.style.removeProperty('--rd'); }
  function show(el, delay) {
    if (delay) el.style.setProperty('--rd', delay + 'ms');
    el.classList.add('in');
    setTimeout(function () { done(el); }, 1500 + (delay || 0));
  }
  function mkIO() {
    return new IntersectionObserver(function (es, ob) {
      var k = 0;
      es.forEach(function (e) {
        var el = e.target;
        if (e.isIntersecting) { ob.unobserve(el); show(el, Math.min(k++, 5) * 90); }
        else if (e.boundingClientRect.bottom < 0) { ob.unobserve(el); done(el); } /* ovanför bild när det märks: visa utan rörelse */
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 } /* börjar först när innehållet kommit en bit in på skärmen */);
  }
  function scan() {
    timer = 0;
    var main = document.getElementById('innehall'); if (!on || !main || !io) return;
    /* Bara det som hör till själva rumsbytet kommer in i bild. Det som ritas om senare
       (filter, sökfält, växlar) ska svara direkt och rörs inte. */
    if (Date.now() - roomAt > 1500) return;
    wheel(main);
    if (!lager.length) collect(); /* rummet kan ha ritats efter rumsbytet (djuplänk, omladdning) */
    var list = [].slice.call(main.querySelectorAll(ITEMS)).concat([].slice.call(main.querySelectorAll(LOOSE)));
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.dataset.rv) continue;
      if (el.matches(SKIP) || el.matches(CONT)) { el.dataset.rv = '0'; continue; }
      if (el.querySelector('[data-rv="1"]')) continue; /* har egna led som kommer in var för sig */
      var p = el.parentElement, inner = false;     /* ligger i något som redan kommer in som en helhet */
      while (p && p !== main) { if (p.dataset.rv === '1') { inner = true; break; } p = p.parentElement; }
      if (inner) continue;
      var cs = getComputedStyle(el);
      if (cs.position === 'fixed' || cs.position === 'sticky' || cs.display === 'none') { el.dataset.rv = '0'; continue; }
      if (soft && el.getBoundingClientRect().top < window.innerHeight) continue; /* flik i samma rum, eller påslaget mitt i ett rum: det som syns får stå kvar */
      el.dataset.rv = '1'; el.classList.add('rv'); io.observe(el);
    }
  }
  function queue() { if (!timer) timer = setTimeout(scan, 0); }

  /* ------------------------------------------------------------ rumsbytet */
  function room(main) {
    if (location.hash === lastHash) return;
    var first = lastHash === null; lastHash = location.hash; roomAt = Date.now();
    soft = false; clearTimeout(byteT);
    /* Samma rubrik som nyss betyder en flik i samma rum: då står rummet kvar och bara det nya kommer in. */
    var h = main.querySelector('h1'), ht = h ? h.textContent : '', same = !first && ht && ht === lastH1; lastH1 = ht;
    soft = !!same || vt; /* flik i samma rum, eller en plansch som växer fram: första skärmen står stilla */
    collect();
    if (!on || same || vt) { main.classList.remove('ror-byte'); return; }
    main.classList.remove('ror-byte'); void main.offsetWidth; main.classList.add('ror-byte');
    byteT = setTimeout(function () { main.classList.remove('ror-byte'); }, 2500);
  }

  /* ------------------------------------------------------------ rullningen */
  function line() {
    raf = 0; if (!linje) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var s = max > 40 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : 0;
    linje.style.setProperty('--ror-s', s.toFixed(4));
    layers();
  }
  /* Körs en kort stund efter att rullningen stannat. Det man har hoppat förbi (ankare, End, snabb rullning)
     ska inte ligga kvar dolt ovanför bilden. */
  var restT = 0;
  function rest() {
    restT = 0; if (!io) return;
    /* Startlinjen gäller medan man rullar. När rullningen stannat kommer allt som redan ligger i bild in ändå:
       första skärmens nederkant, det sista på sidan och det man stannat mitt i. */
    var vh = window.innerHeight, k = 0;
    [].forEach.call(document.querySelectorAll('#innehall .rv:not(.in)'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0) { io.unobserve(el); done(el); }
      else if (r.top < vh && r.bottom > 0) { io.unobserve(el); show(el, Math.min(k++, 5) * 90); }
    });
    /* Samma sak för Årshjulet: står det synligt till en dryg tredjedel när rullningen stannat, tänds det. */
    [].forEach.call(document.querySelectorAll('.aj-svg.ror-vila'), function (svg) {
      var r = svg.getBoundingClientRect(), syn = (Math.min(vh, r.bottom) - Math.max(0, r.top)) / (r.height || 1);
      if (syn >= 0.35) { if (ajIO) ajIO.unobserve(svg); tand(svg); }
    });
  }
  function kick() { if (!on) return; if (!raf) raf = requestAnimationFrame(line); clearTimeout(restT); restT = setTimeout(rest, 260); }
  function mountLine() {
    var hdr = document.getElementById('hdr') || document.querySelector('.hdr');
    if (!hdr || linje) return;
    linje = document.createElement('i'); linje.className = 'ror-linje'; linje.setAttribute('aria-hidden', 'true');
    hdr.appendChild(linje);
  }

  /* ------------------------------------------------------------ trycket */
  /* Ringen kommer vid ett riktigt tryck (click), inte när fingret bara börjar rulla. */
  document.addEventListener('click', function (e) {
    if (!on || !e.detail || (!e.clientX && !e.clientY)) return; /* tangentbord ger ingen ring */
    var t = e.target.closest && e.target.closest('a, button, summary, [role="button"], .chip, label');
    if (!t || t.disabled || t.closest('.ror-rad')) return;
    var r = document.createElement('i'); r.className = 'ror-ring'; r.setAttribute('aria-hidden', 'true');
    r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
    document.body.appendChild(r);
    setTimeout(function () { r.remove(); }, 1400);
  }, true);

  /* Filter, sökfält och väljare ska svara direkt: allt som ännu väntar på att komma in visas då utan rörelse. */
  function flush() {
    if (!io) return;
    [].forEach.call(document.querySelectorAll('#innehall .rv:not(.in)'), function (el) { io.unobserve(el); done(el); });
  }
  document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('#innehall')) flush(); }, true);
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('#innehall')) flush(); }, true);
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#innehall .chip, #innehall .filters button, #innehall .seg button')) flush(); }, true);

  /* ============================================================ STEG 2 – djupet */
  var FIN = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);

  /* ---- Lyktan: ett varmt ljus som följer muspekaren. Det blandas in som ljus (screen),
          så det syns på mörka ytor och nattplanscher och nästan inte alls på ljusa. */
  var lykta = null, lx = 0, ly = 0, tx = 0, ty = 0, lraf = 0;
  function lstep() {
    lraf = 0; if (!lykta) return;
    lx += (tx - lx) * 0.14; ly += (ty - ly) * 0.14;
    lykta.style.transform = 'translate3d(' + lx.toFixed(1) + 'px,' + ly.toFixed(1) + 'px,0)';
    if (Math.abs(tx - lx) + Math.abs(ty - ly) > 0.6) lraf = requestAnimationFrame(lstep);
  }
  document.addEventListener('pointermove', function (e) {
    if (!on || !FIN || e.pointerType !== 'mouse') return;
    if (!lykta) {
      lykta = document.createElement('i'); lykta.className = 'ror-lykta'; lykta.setAttribute('aria-hidden', 'true');
      document.body.appendChild(lykta); lx = e.clientX; ly = e.clientY;
    }
    tx = e.clientX; ty = e.clientY; lykta.classList.add('pa');
    if (!lraf) lraf = requestAnimationFrame(lstep);
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { if (lykta) lykta.classList.remove('pa'); });

  /* ---- Skikt: den stora siffran och bilden i rummets öppning rör sig olika fort mot rullningen. */
  var lager = [];
  function collect() {
    lager.forEach(function (el) { el.style.removeProperty('translate'); });
    lager = on && FIN && window.innerWidth >= 900 ? [].slice.call(document.querySelectorAll('#innehall .opener .folio, #innehall .opener .ak-side figure')) : [];
  }
  function layers() {
    if (!lager.length) return;
    var vh = window.innerHeight;
    for (var i = 0; i < lager.length; i++) {
      var el = lager[i], par = el.parentElement.getBoundingClientRect();
      if (par.bottom < 0 || par.top > vh) continue;
      var d = Math.max(-1, Math.min(1, (par.top + par.height / 2 - vh / 2) / vh)); /* −1 … 1 genom skärmen */
      el.style.translate = '0 ' + (d * (el.classList.contains('folio') ? -30 : 12)).toFixed(1) + 'px';
    }
  }

  /* ---- Årshjulet: månaderna tänds medsols, och visaren vrider sig in till dagens datum. */
  var ajIO = null;
  function tand(svg) {
    if (!svg.classList.contains('ror-vila')) return;
    var segs = svg.querySelectorAll('.aj-seg');
    [].forEach.call(segs, function (g, i) { g.style.animationDelay = (i * 90) + 'ms'; });
    svg.classList.add('ror-vrid'); svg.classList.remove('ror-vila');
    setTimeout(function () { svg.classList.remove('ror-vrid'); [].forEach.call(segs, function (g) { g.style.removeProperty('animation-delay'); }); }, 4200);
  }
  function wheel(main) {
    if (!hasIO) return;
    var svg = main.querySelector('.aj-svg'); if (!svg || svg.dataset.ror) return;
    svg.dataset.ror = '1'; /* ligger kvar, så hjulet spelas en gång per ritning och inte om efter av och på */
    svg.classList.add('ror-vila'); /* släckt redan innan det kommer i bild, så att det inte blinkar till */
    if (!ajIO) ajIO = new IntersectionObserver(function (es, ob) {
      es.forEach(function (e) { if (e.isIntersecting) { ob.unobserve(e.target); tand(e.target); } });
    }, { rootMargin: '0px 0px -25% 0px', threshold: 0.3 }); /* tänds när hjulet till stor del är i bild */
    ajIO.observe(svg);
  }

  /* ---- Planschen växer ut ur sin miniatyr. Bara där webbläsaren har view transitions;
          annars öppnas planschen som vanligt. */
  var vt = false, vtDone = null;
  function land(main) {
    var big = main.querySelector('.plate-solo figure.plate > img'); if (!big) return; /* rummet är inte ritat än */
    var done = vtDone; vtDone = null; big.style.viewTransitionName = 'ror-plansch';
    done();
  }
  document.addEventListener('click', function (e) {
    if (!on || vt || !document.startViewTransition || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('#innehall a.pl-card[href^="#plansch-"]'); if (!a) return;
    var img = a.querySelector('img'), href = a.getAttribute('href'); if (!img || href === location.hash) return;
    e.preventDefault(); vt = true; img.style.viewTransitionName = 'ror-plansch';
    var clean = function () { vt = false; vtDone = null; [].forEach.call(document.querySelectorAll('[style*="view-transition-name"]'), function (el) { el.style.removeProperty('view-transition-name'); }); };
    try {
      var t = document.startViewTransition(function () {
        return new Promise(function (res) { vtDone = res; img.style.removeProperty('view-transition-name'); location.hash = href; setTimeout(function () { if (vtDone === res) { vtDone = null; res(); } }, 600); });
      });
      t.finished.then(clean, clean);
    } catch (x) { clean(); location.hash = href; }
  });

  /* ============================================================ STEG 3 – gåtan */
  /* Tiden: nu, eller en förhandsvisad tid (?ror-datum=2027-06-21T23:30). Sajtens egna funktioner
     för måne och sol används när de finns, så att skiktet och texterna på sajten säger samma sak. */
  function nu() {
    try { var q = new URLSearchParams(location.search).get('ror-datum'); if (q && /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(q)) { var d = new Date(q.length === 10 ? q + 'T12:00' : q); if (!isNaN(d)) return d; } } catch (e) {}
    return new Date();
  }
  function sthlm(d) { /* [år, månad, dag] i Stockholm */
    try { var p = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d).split('-'); return [+p[0], +p[1], +p[2]]; }
    catch (e) { return [d.getFullYear(), d.getMonth() + 1, d.getDate()]; }
  }
  function mane(d) { /* samma gränser som sajtens egen månfas, räknat på månens ålder i dygn så att det gäller på båda språken */
    try { if (typeof moonPhase !== 'function') return ''; var a = moonPhase(d).a; return a >= 13.6 && a < 15.9 ? 'fullmåne' : (a < 1.2 || a > 29.530588853 - 1.2) ? 'nymåne' : ''; } catch (e) { return ''; }
  }
  function skymning(d) { /* inom 50 minuter efter solnedgång eller före soluppgång */
    try {
      if (typeof sunTimes !== 'function') return false;
      var t = sunTimes(d), m = 50 * 60000, x = +d;
      return !!((t.down && x >= +new Date(t.down) && x - +new Date(t.down) < m) || (t.up && x <= +new Date(t.up) && +new Date(t.up) - x < m));
    } catch (e) { return false; }
  }
  function natt() { return root.getAttribute('data-tid') === 'natt'; }

  /* ---- Tecknet i sidfoten: en rad vid fullmåne, nymåne och solstånd. Det är text, inte rörelse, och visas alltid. */
  function teckenText() {
    var d = nu(), p = sthlm(d), y = p[0], m = p[1], dag = p[2];
    if (m === 12 && dag === ({ 2027: 22, 2031: 22 }[y] || 21)) return T.vsol;
    if (m === 6 && dag === ({ 2028: 20, 2032: 20 }[y] || 21)) return T.ssol;
    var n = mane(d); return n === 'fullmåne' ? T.full : n === 'nymåne' ? T.ny : '';
  }
  function tecken() {
    var foot = document.getElementById('foot'); if (!foot) return;
    var w = foot.querySelector('.wrap') || foot, el = foot.querySelector('.ror-tecken'), txt = teckenText();
    if (!txt) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('p'); el.className = 'ror-tecken'; var rad = foot.querySelector('.ror-rad'); if (rad) w.insertBefore(el, rad); else w.appendChild(el); }
    el.textContent = txt;
  }

  /* ---- Det levande skiktet: en genomskinlig yta över sidan, under sidhuvudet. */
  var cv = null, cx = null, parts = [], scen = '', lraf2 = 0, last = 0, fall = null, nextFall = 0, W = 0, H = 0, livT = 0;
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function valjScen() {
    var d = nu(), m = sthlm(d)[1], n = natt(), sommar = m >= 6 && m <= 8, vinter = m === 12 || m <= 3;
    var advent = root.classList.contains('advent-tid'); /* advent har sin egen snö */
    if (n) return 'stjarnor' + (sommar ? '+lysmaskar' : vinter && !advent ? '+sno' : '');
    if (sommar && skymning(d)) return 'lysmaskar'; /* skymningen, innan sajten själv har slagit om till natt */
    if (m >= 4 && m <= 9) return 'fromjol';
    if (vinter && !advent) return 'sno';
    return '';
  }
  function bygg() {
    parts = []; fall = null; nextFall = performance.now() + rnd(25000, 70000);
    var liten = W < 700, k = liten ? 0.55 : 1, i, n, mn = mane(nu());
    var ljus = mn === 'fullmåne' ? 0.55 : mn === 'nymåne' ? 1.5 : 1; /* fullmånen bleker stjärnorna, nymånen lyfter fram dem */
    sken(scen.indexOf('stjarnor') > -1 && mn === 'fullmåne');
    if (scen.indexOf('stjarnor') > -1) for (n = Math.round(46 * k * ljus), i = 0; i < n; i++) parts.push({ t: 's', x: Math.random(), y: Math.random(), r: rnd(0.5, 1.4), a: rnd(0.2, 0.62), f: rnd(0.25, 0.9), p: rnd(0, 6.28), z: rnd(0.2, 1) });
    /* Lysmaskar (Lampyris noctiluca) flyger inte och blinkar inte: honorna lyser stilla nära marken. */
    if (scen.indexOf('lysmaskar') > -1) for (n = Math.round(6 * k) + 1, i = 0; i < n; i++) parts.push({ t: 'e', x: rnd(0.04, 0.96), y: rnd(0.8, 0.97), r: rnd(1.3, 2.1), f: rnd(0.12, 0.3), p: rnd(0, 6.28) });
    if (scen.indexOf('fromjol') > -1) for (n = Math.round(22 * k), i = 0; i < n; i++) parts.push({ t: 'f', x: Math.random(), y: Math.random(), r: rnd(0.9, 1.8), a: rnd(0.45, 0.8), f: rnd(0.2, 0.5), p: rnd(0, 6.28), vx: rnd(0.004, 0.012), vy: rnd(-0.008, -0.002) });
    /* Om dagen är sidan kalkvit: då är snön en sval grå, mindre och svagare, så att den syns utan att bita i texten. */
    var dagsno = scen === 'sno';
    if (scen.indexOf('sno') > -1) for (n = Math.round(34 * k), i = 0; i < n; i++) parts.push({ t: 'n', d: dagsno, x: Math.random(), y: Math.random(), r: dagsno ? rnd(0.7, 1.5) : rnd(0.8, 2.2), a: dagsno ? rnd(0.22, 0.42) : rnd(0.3, 0.75), f: rnd(0.2, 0.6), p: rnd(0, 6.28), vy: rnd(0.012, 0.03) });
  }
  function matt() {
    if (!cv) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1); W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function rita(now) {
    lraf2 = 0; if (!cv || !on || document.hidden) return;
    varv(); /* nästa bild om en dryg trettiondels sekund */
    var dt = Math.min(0.1, (now - last) / 1000) || 0.033, t = now / 1000, sy = window.scrollY || 0, i, p, a, x, y; last = now;
    cx.clearRect(0, 0, W, H);
    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      if (p.t === 's') { /* stjärnor: står nästan stilla, blinkar långsamt, glider lite mot rullningen */
        a = p.a * (0.55 + 0.45 * Math.sin(t * p.f + p.p)); y = ((p.y * H - sy * 0.04 * p.z) % H + H) % H;
        cx.globalAlpha = a; cx.fillStyle = '#F8F2E6'; cx.beginPath(); cx.arc(p.x * W, y, p.r, 0, 6.2832); cx.fill();
      } else if (p.t === 'e') { /* lysmaskar: står stilla och glöder, långsamt starkare och svagare */
        a = 0.45 + 0.4 * Math.sin(t * p.f + p.p); x = p.x * W; y = p.y * H;
        cx.globalAlpha = a * 0.22; cx.fillStyle = '#D9E06A'; cx.beginPath(); cx.arc(x, y, p.r * 4.5, 0, 6.2832); cx.fill();
        cx.globalAlpha = a; cx.beginPath(); cx.arc(x, y, p.r, 0, 6.2832); cx.fill();
      } else if (p.t === 'f') { /* frömjöl: svävar snett uppåt i solen */
        p.x += (p.vx + Math.sin(t * p.f + p.p) * 0.006) * dt; p.y += p.vy * dt;
        if (p.x > 1.03) p.x = -0.03; if (p.y < -0.03) p.y = 1.03;
        cx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(t * p.f * 2 + p.p)); cx.fillStyle = '#A9781E'; cx.beginPath(); cx.arc(p.x * W, p.y * H, p.r, 0, 6.2832); cx.fill();
      } else { /* snö */
        p.y += p.vy * dt * (0.6 + p.r / 2.2); p.x += Math.sin(t * p.f + p.p) * 0.004 * dt;
        if (p.y > 1.03) { p.y = -0.03; p.x = Math.random(); }
        cx.globalAlpha = p.a; cx.fillStyle = p.d ? '#7F8E93' : '#F8F2E6'; cx.beginPath(); cx.arc(p.x * W, p.y * H, p.r, 0, 6.2832); cx.fill();
      }
    }
    /* ibland faller en stjärna */
    if (scen.indexOf('stjarnor') > -1) {
      if (!fall && now > nextFall) fall = { x: rnd(0.15, 0.85) * W, y: rnd(0.05, 0.3) * H, dx: rnd(260, 420) * (Math.random() < 0.5 ? -1 : 1), dy: rnd(120, 220), t0: now };
      if (fall) {
        var q = (now - fall.t0) / 900;
        if (q >= 1) { fall = null; nextFall = now + rnd(45000, 110000); }
        else {
          var fx = fall.x + fall.dx * q, fy = fall.y + fall.dy * q, g = cx.createLinearGradient(fx, fy, fx - fall.dx * 0.16, fy - fall.dy * 0.16);
          g.addColorStop(0, 'rgba(248,242,230,' + (0.85 * Math.sin(q * 3.1416)).toFixed(3) + ')'); g.addColorStop(1, 'rgba(248,242,230,0)');
          cx.globalAlpha = 1; cx.strokeStyle = g; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(fx, fy); cx.lineTo(fx - fall.dx * 0.16, fy - fall.dy * 0.16); cx.stroke();
        }
      }
    }
    cx.globalAlpha = 1;
  }
  var livV = 0;
  function varv() { clearTimeout(livV); livV = setTimeout(function () { if (cv && on && !document.hidden && !lraf2) lraf2 = requestAnimationFrame(rita); }, 30); }
  function liv() { /* väljer scen efter tid och årstid; körs vid start, vid byte dag/natt och var tionde minut */
    if (!on) return;
    var ny = valjScen();
    if (!ny) { livStop(); return; }
    if (!cv) {
      cv = document.createElement('canvas'); cv.className = 'ror-liv'; cv.setAttribute('aria-hidden', 'true');
      cx = cv.getContext && cv.getContext('2d'); if (!cx) { cv = null; return; }
      document.body.appendChild(cv); matt();
    }
    if (ny !== scen || !parts.length) { scen = ny; bygg(); }
    if (!lraf2 && !document.hidden) lraf2 = requestAnimationFrame(rita);
    clearTimeout(livT); livT = setTimeout(liv, 600000);
  }
  function livStop() {
    clearTimeout(livT); clearTimeout(livV); if (lraf2) cancelAnimationFrame(lraf2); lraf2 = 0; scen = ''; parts = []; fall = null;
    if (cv) { cv.remove(); cv = null; cx = null; }
    sken(false);
  }
  /* Klassen rörs bara när den faktiskt ska ändras: varje skrivning väcker annars bevakningen nedan igen. */
  function sken(pa) { if (root.classList.contains('ror-fullmane') !== pa) root.classList.toggle('ror-fullmane', pa); }
  document.addEventListener('visibilitychange', function () { if (on && cv && !document.hidden && !lraf2) { last = 0; lraf2 = requestAnimationFrame(rita); } });
  window.addEventListener('resize', function () { /* inte när mobilens adressfält bara fälls in eller ut */
    if (!cv || (window.innerWidth === W && Math.abs(window.innerHeight - H) < 140)) return;
    var w0 = W; matt(); if ((w0 < 700) !== (W < 700)) bygg();
  }, { passive: true });
  var sett = '';
  if ('MutationObserver' in window) new MutationObserver(function () {
    var k = root.getAttribute('data-tid') + '|' + root.classList.contains('advent-tid'); /* bara dag/natt och advent spelar roll */
    if (k === sett) return; sett = k; if (on) liv();
  }).observe(root, { attributes: true, attributeFilter: ['data-tid', 'class'] });

  /* ------------------------------------------------------------ av och på */
  function start(viaKnapp) {
    if (on) return; on = true; soft = !!viaKnapp; root.classList.add('ror');
    if (hasIO) { io = mkIO(); roomAt = Date.now(); queue(); }
    mountLine(); collect(); kick(); liv();
  }
  function stop() {
    if (!on) return; on = false; root.classList.remove('ror');
    if (io) { io.disconnect(); io = null; }
    [].forEach.call(document.querySelectorAll('.rv'), done);
    [].forEach.call(document.querySelectorAll('[data-rv]'), function (el) { delete el.dataset.rv; });
    clearTimeout(byteT); var main = document.getElementById('innehall'); if (main) main.classList.remove('ror-byte');
    lager.forEach(function (el) { el.style.removeProperty('translate'); }); lager = [];
    if (lykta) lykta.classList.remove('pa');
    livStop();
    if (ajIO) { ajIO.disconnect(); ajIO = null; }
    [].forEach.call(document.querySelectorAll('.aj-svg.ror-vila, .aj-svg.ror-vrid'), function (el) { el.classList.remove('ror-vila', 'ror-vrid'); });
  }
  function apply(viaKnapp) { if (!reduced() && !chosenOff()) start(viaKnapp); else stop(); button(); tecken(); }

  /* Knappen i sidfoten. Sidfoten ritas om vid varje rumsbyte, så knappen sätts tillbaka då. */
  function button() {
    var foot = document.getElementById('foot'); if (!foot) return;
    var w = foot.querySelector('.wrap') || foot, rad = foot.querySelector('.ror-rad');
    if (reduced()) { if (rad) rad.remove(); return; } /* systemet har redan valt stillhet */
    if (!rad) {
      rad = document.createElement('p'); rad.className = 'ror-rad';
      rad.innerHTML = '<button type="button" class="ror-knapp"></button>';
      w.appendChild(rad);
    }
    var b = rad.firstChild;
    b.textContent = on ? T.on : T.off; /* läget står i texten, så ingen aria-pressed som säger samma sak en gång till */
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.ror-knapp'); if (!b) return;
    var till = !on; try { localStorage.setItem(KEY, till ? 'pa' : 'av'); } catch (x) {}
    if (till && !reduced()) start(true); else stop();
    button(); tecken();
  });

  /* ------------------------------------------------------------ start */
  function init() {
    var main = document.getElementById('innehall'), foot = document.getElementById('foot');
    apply();
    if (main && 'MutationObserver' in window) {
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) if (ms[i].target === main && ms[i].addedNodes.length) { room(main); break; }
        if (!lastH1) { var h1 = main.querySelector('h1'); if (h1) lastH1 = h1.textContent; } /* rubriken kan komma efter första märkningen */
        if (on) { if (timer) { clearTimeout(timer); } scan(); kick(); }
        if (vtDone) land(main); /* märk före nästa bildruta, så att inget hinner blinka till */
      }).observe(main, { childList: true, subtree: true });
      if (main.children.length) { room(main); scan(); }
    }
    if (foot && 'MutationObserver' in window) new MutationObserver(function () { if (!foot.querySelector('.ror-rad')) button(); if (!foot.querySelector('.ror-tecken')) tecken(); }).observe(foot, { childList: true });
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', function () { collect(); kick(); }, { passive: true });
    if (mq) { var f = function () { apply(); }; if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
