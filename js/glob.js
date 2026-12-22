/* RELATIONSKLOTET START
   Direction, Ideas, text and design by MS, editing and generation by AI.
   Platsens relationer som ett klot man kan snurra på. Fristående modul för både
   den svenska och den engelska sidan:
     Relationsklot.html(opts) -> HTML för sektionen (sträng)
   opts: lang 'sv' | 'en', src (sökväg till relationer.json)
   Data byggs ur sajtens egna texter med tools/bygg-relationer.py:
   en båge = en mening i böckerna där två saker nämns tillsammans.
   Klotet ritas på en canvas med egen 3D-matematik, utan bibliotek.
*/
(function () {
  'use strict';
  var T = {
    sv: {
      k: 'Relationerna', h: 'Platsens väv',
      p: 'Varje punkt är något som finns i böckerna om Vreta. En båge betyder att två saker nämns i samma mening. Ju fler meningar, desto tjockare båge. På håll syns bara de starkaste. Zooma in, så kommer de svagare fram.', fyr: 'Fyrkanterna är planscher och bilder från kartan, bundna till det som de visar eller nämner.',
      q: 'Ett ekosystem är inte starkt för att det har många arter, utan för att arterna har många relationer.', qc: 'Caféet och Shopen, kap. 11',
      s1: 'punkter', s2: 'slag', s3: 'bågar',
      hint: 'Dra för att snurra, nyp för att zooma. Tryck på en punkt för att se dess relationer, två gånger för att läsa om den.', zin: 'Zooma in', zut: 'Zooma ut', och: 'och', relm: function (n) { return n === 1 ? 'Nämns tillsammans i en mening' : 'Nämns tillsammans i ' + n + ' meningar'; }, relv: function (k) { return 'Här visas ' + k + ' av dem.'; }, omk: 'Läs om ', bok: 'Så står det i böckerna', stang: 'Stäng', sebild: 'Se bilden', bilder: 'Planscher och bilder', bfler: function (n) { return 'Visa ' + n + ' bilder till'; }, oppna: { plansch: 'Öppna planschen', bild: 'Gå till rummet' }, ibok: 'Hör till boken', namner: 'Texten nämner', txt: { plansch: 'Planschens text', bild: 'Bildtexten på kartan' }, reli: function (a, b, n) { return 'Texten till ' + a + ' nämner ' + b + (n > 1 ? ' i ' + n + ' meningar' : ''); }, syns: 'syns på bilden', nambild: 'På bilden och i bildtexten', visar: function (b) { return 'Bilden visar ' + b; }, capb: function (n) { return n === 0 ? 'bild från kartan' : n === 1 ? 'en sak på bilden eller i texten' : n + ' saker på bilden eller i texten'; }, irum: 'Visas i rummet', capi: function (n) { return n === 1 ? 'texten nämner en sak' : 'texten nämner ' + n + ' saker'; }, bildalt: { plansch: 'Plansch: ', bild: 'Bild: ' }, tom: function (t) { return 'Böckerna har ingen egen mening om ' + t + '. Se vad den nämns tillsammans med i listan.'; }, seb: function (a, b, n) { return this.ggr(n) + ': ' + a + ' och ' + b; }, tips: 'Tryck på en annan punkt för att se vad som förenar dem.', capm: function (n) { return n === 1 ? 'en mening' : n + ' meningar'; }, fler: function (n) { return 'Visa ' + n + ' till'; }, q1: '”', q2: '”', filt: 'Visa ett slag', las: 'Läs meningarna', lasr: 'Se sakerna', cap: function (n) { return n === 1 ? 'nämns tillsammans med en sak' : 'nämns tillsammans med ' + n + ' saker'; }, capr: function (n) { return n === 1 ? 'en sak nämns mest här' : n + ' saker nämns mest här'; },
      pause: 'Stanna klotet', play: 'Låt klotet snurra', reset: 'Visa hela klotet',
      list: 'Alla punkter som lista', alla: 'Alla',
      canvas: 'Ett klot med platsens rum, platser, liv, material, mat, himmel, högtider, planscher och bilder som punkter, sammanbundna med bågar. Samma innehåll finns som lista under klotet.',
      men: function (n) { return n === 1 ? 'Nämns i en mening' : 'Nämns i ' + n + ' meningar'; },
      hem: 'Nämns mest i', hor: 'Nämns tillsammans med', ur: 'Ur', saker: 'Nämns mest här', ga: 'Gå till rummet',
      ggr: function (n) { return n === 1 ? 'en mening' : n + ' meningar'; },
      fel: 'Klotet kunde inte laddas. Prova att ladda om sidan.', valj: 'Välj en punkt på klotet eller i listan.'
    },
    en: {
      k: 'The relations', h: 'The weave of the place',
      p: 'Each point is something found in the books about Vreta. An arc means two things are named in the same sentence. The more sentences, the thicker the arc. From a distance only the strongest show. Zoom in and the weaker ones appear.', fyr: 'The squares are plates and pictures from the map, tied to what they show or name.',
      q: 'An ecosystem is not strong because it has many species, but because the species have many relationships.', qc: 'The Café and the Shop, ch. 11',
      s1: 'points', s2: 'kinds', s3: 'arcs',
      hint: 'Drag to spin, pinch to zoom. Press a point to see its relations, twice to read about it.', zin: 'Zoom in', zut: 'Zoom out', och: 'and', relm: function (n) { return n === 1 ? 'Named together in one sentence' : 'Named together in ' + n + ' sentences'; }, relv: function (k) { return k + ' of them are shown here.'; }, omk: 'Read about ', bok: 'From the books', stang: 'Close', sebild: 'See the picture', bilder: 'Plates and pictures', bfler: function (n) { return 'Show ' + n + ' more pictures'; }, oppna: { plansch: 'Open the plate', bild: 'Go to the room' }, ibok: 'Belongs to the book', namner: 'The text names', txt: { plansch: 'The text of the plate', bild: 'The caption on the map' }, reli: function (a, b, n) { return 'The text for ' + a + ' names ' + b + (n > 1 ? ' in ' + n + ' sentences' : ''); }, syns: 'seen in the picture', nambild: 'In the picture and its caption', visar: function (b) { return 'The picture shows ' + b; }, capb: function (n) { return n === 0 ? 'picture from the map' : n === 1 ? 'one thing in the picture or its caption' : n + ' things in the picture or its caption'; }, irum: 'Shown in the room', capi: function (n) { return n === 1 ? 'the text names one thing' : 'the text names ' + n + ' things'; }, bildalt: { plansch: 'Plate: ', bild: 'Picture: ' }, tom: function (t) { return 'The books have no sentence of their own about ' + t + '. See what it is named together with in the list.'; }, seb: function (a, b, n) { return this.ggr(n) + ': ' + a + ' and ' + b; }, tips: 'Press another point to see what joins them.', capm: function (n) { return n === 1 ? 'one sentence' : n + ' sentences'; }, fler: function (n) { return 'Show ' + n + ' more'; }, q1: '“', q2: '”', filt: 'Show one kind', las: 'Read the sentences', lasr: 'See the things', cap: function (n) { return n === 1 ? 'named together with one thing' : 'named together with ' + n + ' things'; }, capr: function (n) { return n === 1 ? 'one thing is named mostly here' : n + ' things are named mostly here'; },
      pause: 'Stop the globe', play: 'Let the globe spin', reset: 'Show the whole globe',
      list: 'All points as a list', alla: 'All',
      canvas: 'A globe with the rooms, places, life, materials, food, sky, feasts, plates and pictures of the place as points, joined by arcs. The same content is available as a list below the globe.',
      men: function (n) { return n === 1 ? 'Named in one sentence' : 'Named in ' + n + ' sentences'; },
      hem: 'Named mostly in', hor: 'Named together with', ur: 'From', saker: 'Named mostly here', ga: 'Go to the room',
      ggr: function (n) { return n === 1 ? 'one sentence' : n + ' sentences'; },
      fel: 'The globe could not be loaded. Try reloading the page.', valj: 'Choose a point on the globe or in the list.'
    }
  };
  /* färger ur sajtens palett, valda för nattskog som botten */
  var COL = { rum: '#E6B65A', plats: '#E8836F', liv: '#9DB07E', material: '#A2724D', mat: '#EFE6D6', himmel: '#9FC0C3', hogtid: '#B596B1', plansch: '#B9B0A1', bild: '#6B8F9A' };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function html(o) {
    o = o || {}; var L = T[o.lang === 'en' ? 'en' : 'sv'];
    return '<section class="rg skymning" id="relationerna" aria-labelledby="rg-h" data-lang="' + (o.lang === 'en' ? 'en' : 'sv') + '" data-src="' + esc(o.src || 'data/relationer.json') + '">' +
      '<div class="wrap rg-g">' +
      '<div class="rg-txt"><span class="eyebrow">' + L.k + '</span><h2 id="rg-h">' + L.h + '</h2><p>' + L.p + '</p>' +
      '</div>' +
      '<div class="rg-filt"><ul class="rg-stat" aria-hidden="true"></ul>' +
      '<div class="rg-chips" role="group" aria-label="' + L.filt + '"></div><p class="rg-meta rg-fyr">' + L.fyr + '</p></div>' +
      '<div class="rg-desc" hidden tabindex="-1"></div>' +
      '<div class="rg-stage"><div class="rg-cw"><canvas class="rg-cv" role="img" aria-label="' + esc(L.canvas) + '"></canvas><div class="rg-lab" aria-hidden="true"></div></div>' +
      '<p class="rg-hint">' + L.hint + '</p><p class="rg-cap" hidden></p>' +
      '<div class="rg-ctl"><button type="button" class="chip rg-z" data-z="-1" aria-label="' + L.zut + '">−</button><button type="button" class="chip rg-z" data-z="1" aria-label="' + L.zin + '">+</button><button type="button" class="chip rg-spin" aria-pressed="false">' + L.pause + '</button><button type="button" class="chip rg-reset" hidden>' + L.reset + '</button></div></div>' +
      '<div class="rg-pane" tabindex="-1"><blockquote class="quote rg-motto">' + L.q1 + L.q + L.q2 + '<cite>' + L.qc + '</cite></blockquote></div>' +
      '</div><div class="wrap rg-lw"><details class="rg-list"><summary>' + L.list + '</summary><div class="rg-list-in"></div></details></div>' +
      '</section>';
  }

  /* ------------------------------------------------------------ klotet */
  function Globe(sec, D) {
    var L = T[sec.dataset.lang] || T.sv, cv = sec.querySelector('.rg-cv'), ctx = cv.getContext('2d');
    var N = D.n, E = D.e, grp = D.grp, rum = D.rum;
    var START = [0.6, 0.28];
    var idx = {}; N.forEach(function (n, i) { idx[n.id] = i; n.nb = []; n.kids = []; });
    E.forEach(function (e, i) { N[e[0]].nb.push([e[1], i]); N[e[1]].nb.push([e[0], i]); });
    N.forEach(function (n, i) { if (n.h != null && idx[n.h] != null) N[idx[n.h]].kids.push(i); });
    N.forEach(function (n) { n.nb.sort(function (a, b) { return E[b[1]][2] - E[a[1]][2]; }); });
    /* startläge för inflygningen: brus runt klotet */
    var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(4711);
    N.forEach(function (n) { var a = rnd() * 6.283, b = Math.acos(2 * rnd() - 1), r = 1.7 + rnd() * 1.3; n.s = [r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)]; n.d = rnd() * 0.35; });
    (function () { var best = 0, bi = -1; N.forEach(function (n, i) { if (n.nb.length > best) { best = n.nb.length; bi = i; } }); if (bi >= 0) { var p = N[bi].p; START = [Math.atan2(-p[0], p[2]) - 0.3, Math.max(-0.6, Math.min(0.6, Math.atan2(p[1], Math.sqrt(p[0] * p[0] + p[2] * p[2])) - 0.1))]; } })();
    var maxc = 1; N.forEach(function (n) { if (n.g !== 'rum' && !n.img && n.c > maxc) maxc = n.c; });
    N.forEach(function (n) { n.r = n.g === 'rum' ? 7.5 : n.img ? 3.4 + 0.5 * Math.min(n.c, 4) : 3.6 + 6.2 * Math.sqrt(n.c / maxc); });

    var W = 0, H = 0, dpr = 1, zoom = 1, zt = 1, ZMIN = 0.75, ZMAX = 2.2, yaw = 0.6, pitch = 0.28, vy = 0, vp = 0, sel = -1, sel2 = -1, hov = -1, filt = null;
    var tgt = null, intro = 0, t0 = 0, last = 0, lastTouch = 0, spin = true, vis = false, dirty = true, raf = 0, dead = false;
    var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    function still() { var av = false; try { av = localStorage.getItem('vreta:rorelse') === 'av'; } catch (e) { } return mq.matches || av; }
    yaw = START[0]; pitch = START[1];
    var calm = still(), calmT = 0;
    var pulses = [], lastDraw = 0, draws = 0, ms = 0;

    function size() {
      var b = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, b.width < 500 ? 1.5 : 2);
      W = Math.max(280, Math.round(b.width)); H = W;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); wcache = {}; lab.classList.toggle('sm', W < 420); dirty = true;
    }
    function rot(p, k) {
      var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      var x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy, y = p[1] * cp - z * sp; z = p[1] * sp + z * cp;
      return [x * k, y * k, z * k];
    }
    function proj(v) { var R = W * 0.36 * zoom, f = 3.4, s = f / (f - v[2]); return [W / 2 + v[0] * R * s, H / 2 - v[1] * R * s, s, v[2]]; }
    function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3); }
    function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
    function active(i) { if (sel2 >= 0) return i === sel || i === sel2; if (sel < 0) return filt ? N[i].g === filt : true; if (i === sel) return true; var n = N[sel]; for (var k = 0; k < n.nb.length; k++) if (n.nb[k][0] === i) return true; return n.kids.indexOf(i) >= 0 || (n.h != null && idx[n.h] === i); }

    function pos(n, k) { var e = ease((k - n.d) / 0.65); return e >= 1 ? n.p : [n.s[0] + (n.p[0] - n.s[0]) * e, n.s[1] + (n.p[1] - n.s[1]) * e, n.s[2] + (n.p[2] - n.s[2]) * e]; }

    /* klotets kropp är en css-bakgrund på canvasen; etiketterna är text ovanpå den */
    var lab = sec.querySelector('.rg-lab'), els = [], shown = [], wcache = {};
    N.forEach(function (n) { var e = document.createElement('span'); e.className = 'rg-l'; e.textContent = n.t; lab.appendChild(e); els.push(e); shown.push(0); });
    function lw(t, big, fs) { var key = (big ? 'b' : 'n') + fs + t, w = wcache[key]; if (w) return w; ctx.font = (big ? '700 ' : '600 ') + (big ? fs + 1 : fs) + 'px Sora, system-ui, sans-serif'; return (wcache[key] = Math.ceil(ctx.measureText(t).width)); }
    function pts(a, b, lift, k, steps) {
      var dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), om = Math.acos(dot), so = Math.sin(om) || 1e-6, h = lift * (0.10 + 0.30 * om / Math.PI), out = [], n = Math.max(2, Math.round(steps * k));
      for (var i = 0; i <= n; i++) { var t = i / steps, s1 = Math.sin((1 - t) * om) / so, s2 = Math.sin(t * om) / so, r = 1 + h * Math.sin(Math.PI * t); out.push(proj(rot([(a[0] * s1 + b[0] * s2), (a[1] * s1 + b[1] * s2), (a[2] * s1 + b[2] * s2)], r))); }
      return out;
    }
    function stroke(B) { for (var key in B) { var b = B[key], d = b.d; ctx.strokeStyle = b.s; ctx.lineWidth = b.w; ctx.beginPath(); var lx = NaN, ly = NaN; for (var i = 0; i < d.length; i += 4) { if (d[i] !== lx || d[i + 1] !== ly) ctx.moveTo(d[i], d[i + 1]); ctx.lineTo(lx = d[i + 2], ly = d[i + 3]); } ctx.stroke(); } }
    function put(B, key, style, w, p0, p1) { var b = B[key] || (B[key] = { s: style, w: w, d: [] }); b.d.push(p0[0], p0[1], p1[0], p1[1]); }
    var WQ = [0.66, 1.2, 2.0];
    /* hur många meningar som krävs för att en båge ska synas på det här avståndet */
    function thr() { return zoom <= 1 ? 3 + (1 - zoom) / 0.25 * 3 : zoom <= 1.5 ? 3 - (zoom - 1) * 2 : Math.max(1, 2 - (zoom - 1.5) / 0.6); }
    var nf = new Float32Array(N.length);

    function draw(now) {
      var k = intro, R = W * 0.36, i, n, q, o;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      /* gradnät: två streck, framsida och baksida */
      var B = {}, m, s, a1, pt, pv, fa = 'rgba(239,230,214,' + (0.085 * k) + ')', ba = 'rgba(239,230,214,' + (0.03 * k) + ')';
      for (m = 0; m < 6; m++) { pv = null; for (s = 0; s <= 28; s++) { a1 = s / 28 * 6.2832; pt = proj(rot([Math.cos(a1) * Math.cos(m * 0.5236), Math.sin(a1), Math.cos(a1) * Math.sin(m * 0.5236)], 1)); if (pv) put(B, pt[3] > 0 ? 'f' : 'b', pt[3] > 0 ? fa : ba, 1, pv, pt); pv = pt; } }
      for (m = -2; m <= 2; m++) { var la = m * 0.5236, cr = Math.cos(la), sr = Math.sin(la); pv = null; for (s = 0; s <= 28; s++) { a1 = s / 28 * 6.2832; pt = proj(rot([Math.cos(a1) * cr, sr, Math.sin(a1) * cr], 1)); if (pv) put(B, pt[3] > 0 ? 'f' : 'b', pt[3] > 0 ? fa : ba, 1, pv, pt); pv = pt; } }
      stroke(B);

      var P = new Array(N.length);
      for (i = 0; i < N.length; i++) { n = N[i]; P[i] = proj(rot(pos(n, k), 1)); }
      /* bågar: samlas i några få streck per bild */
      var ak = ease((k - 0.55) / 0.45);
      if (ak > 0) {
        ctx.lineCap = 'butt'; ctx.lineJoin = 'round'; B = {};
        var th = thr(), fl; for (i = 0; i < N.length; i++) nf[i] = N[i].g === 'rum' ? 1 : 0;
        for (i = 0; i < E.length; i++) {
          var e = E[i]; fl = e[2] - th + 1; fl = fl < 0 ? 0 : fl > 1 ? 1 : fl; if (fl > nf[e[0]]) nf[e[0]] = fl; if (fl > nf[e[1]]) nf[e[1]] = fl;
          var on = sel < 0 ? (filt ? (N[e[0]].g === filt || N[e[1]].g === filt) : true) : (sel2 >= 0 ? ((e[0] === sel && e[1] === sel2) || (e[0] === sel2 && e[1] === sel)) : (e[0] === sel || e[1] === sel));
          var hi = on && sel >= 0, base = sel < 0 ? (filt ? (on ? 0.5 : 0.05) : 0.30 + 0.22 * Math.min(1, Math.abs(zoom - 1))) * fl : (on ? 0.55 + 0.4 * Math.min(1, e[2] / 4) : 0.045 * fl); if (base < 0.02) continue;
          var a0 = P[e[0]], b0 = P[e[1]]; if (a0[3] < 0 && b0[3] < 0 && !hi) continue;
          if ((a0[0] < -40 && b0[0] < -40) || (a0[0] > W + 40 && b0[0] > W + 40) || (a0[1] < -40 && b0[1] < -40) || (a0[1] > H + 40 && b0[1] > H + 40)) continue;
          var wq = e[2] >= 8 ? 2 : e[2] >= 3 ? 1 : 0, w = WQ[wq] * (hi ? 1.7 : 1) * (zoom > 1 ? Math.min(1.5, 0.5 + zoom / 2) : 1);
          var af = base * 0.82, ab = base * 0.2, pp = pts(N[e[0]].p, N[e[1]].p, 1, ak, hi ? 14 : W < 500 && zoom > 1.3 ? 8 : 10), kf = wq + (hi ? 'h' + Math.round(base * 10) : on ? 'o' : 'x') + Math.round(fl * 4);
          for (s = 1; s < pp.length; s++) { var fr = pp[s][3] + pp[s - 1][3] > 0; if (!fr && ((!hi && th < 4.5) || ab < 0.012)) continue; put(B, kf + (fr ? 'f' : 'b'), 'rgba(230,182,90,' + (fr ? af : ab) + ')', w, pp[s - 1], pp[s]); }
        }
        stroke(B);
        /* bågar till rummet där saken nämns mest, bara för vald punkt */
        if (sel >= 0 && sel2 < 0) {
          var sn = N[sel], home = sn.h != null ? [idx[sn.h]] : sn.kids; B = {};
          for (i = 0; i < home.length; i++) { pp = pts(sn.p, N[home[i]].p, 0.6, 1, 14); for (s = 1; s < pp.length; s++) { fr = pp[s][3] + pp[s - 1][3] > 0; put(B, fr ? 'f' : 'b', 'rgba(239,230,214,' + (fr ? 0.5 : 0.14) + ')', 1, pp[s - 1], pp[s]); } }
          ctx.setLineDash([2, 5]); stroke(B); ctx.setLineDash([]);
        }
        /* ljus som vandrar längs bågarna */
        if (!calm && k >= 1) {
          if (pulses.length < 5 && Math.random() < 0.07) { var cand = []; for (i = 0; i < E.length; i++) if (sel < 0 ? E[i][2] >= th : (sel2 >= 0 ? i === edgeOf(sel, sel2) : (E[i][0] === sel || E[i][1] === sel))) cand.push(i); if (cand.length) pulses.push({ e: cand[(Math.random() * cand.length) | 0], t: now, d: 1700 + Math.random() * 1500, r: Math.random() < 0.5 }); }
          for (i = pulses.length - 1; i >= 0; i--) {
            var pu = pulses[i], f = (now - pu.t) / pu.d; if (f >= 1) { pulses.splice(i, 1); continue; }
            var ee = E[pu.e]; pp = pts(N[pu.r ? ee[1] : ee[0]].p, N[pu.r ? ee[0] : ee[1]].p, 1, 1, 22); var hit = pp[Math.min(22, Math.round(f * 22))];
            if (hit && hit[3] > -0.2) { var al = Math.sin(Math.PI * f) * (hit[3] > 0 ? 1 : 0.35); ctx.fillStyle = 'rgba(248,242,230,' + (0.22 * al) + ')'; ctx.beginPath(); ctx.arc(hit[0], hit[1], 6 * hit[2], 0, 6.2832); ctx.fill(); ctx.fillStyle = 'rgba(248,242,230,' + (0.95 * al) + ')'; ctx.beginPath(); ctx.arc(hit[0], hit[1], 1.8 * hit[2], 0, 6.2832); ctx.fill(); }
          }
        }
      }
      /* punkter, bakifrån och framåt */
      var order = []; for (i = 0; i < N.length; i++) order.push(i); order.sort(function (a, c) { return P[a][3] - P[c][3]; });
      var br = 1 + (calm ? 0 : 0.06 * Math.sin(now / 1400));
      for (o = 0; o < order.length; o++) {
        i = order[o]; n = N[i]; q = P[i]; var act = active(i), front = q[3] > 0, vf = (sel >= 0 && act) || (filt && filt === n.g) ? 1 : nf[i], a = (front ? 1 : 0.34) * (act ? 1 : 0.16) * (n.img ? vf : 0.2 + 0.8 * vf), r = n.r * q[2] * (0.72 + 0.28 * vf) * (zoom > 1 ? 1 / Math.sqrt(zoom) : 1) * (i === sel ? 1.25 : 1) * (i === hov ? 1.15 : 1), c = COL[n.g] || '#EFE6D6';
        if (front && act && vf > 0.5) { ctx.fillStyle = rgba(c, 0.16 * a); ctx.beginPath(); ctx.arc(q[0], q[1], r * 2.3 * br, 0, 6.2832); ctx.fill(); }
        if (n.img) { if (a < 0.02) continue; ctx.fillStyle = rgba(c, a); ctx.fillRect(q[0] - r, q[1] - r * 1.2, r * 2, r * 2.4); if (front && act) { ctx.fillStyle = rgba('#14261F', 0.55 * a); ctx.fillRect(q[0] - r * 0.55, q[1] - r * 0.75, r * 1.1, r * 1.0); } }
        else if (n.g === 'rum') { ctx.fillStyle = rgba('#14261F', 0.9 * a); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = rgba(c, a); ctx.lineWidth = 2 * q[2]; ctx.stroke(); ctx.fillStyle = rgba(c, a); ctx.beginPath(); ctx.arc(q[0], q[1], r * 0.38, 0, 6.2832); ctx.fill(); }
        else { ctx.fillStyle = rgba(c, a); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); ctx.fill(); if (front && act) { ctx.fillStyle = rgba('#FFFFFF', 0.35 * a); ctx.beginPath(); ctx.arc(q[0] - r * 0.28, q[1] - r * 0.3, r * 0.34, 0, 6.2832); ctx.fill(); } }
        if (i === sel || i === sel2) { ctx.strokeStyle = 'rgba(248,242,230,.95)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(q[0], q[1], r + 5, 0, 6.2832); ctx.stroke(); }
      }
      /* etiketter: viktigast först, inga krockar */
      var now2 = {};
      if (k > 0.75) {
        var la2 = ease((k - 0.75) / 0.25), cand2 = [];
        for (i = 0; i < N.length; i++) { q = P[i]; if (q[3] < 0.12 || !active(i) || q[0] < -20 || q[0] > W + 20 || q[1] < -20 || q[1] > H + 20) continue; if (sel < 0 && nf[i] < 0.6 && !(filt && filt === N[i].g)) continue; n = N[i]; cand2.push([i, (i === sel || i === sel2 ? 1000 : 0) + (i === hov ? 500 : 0) + (sel >= 0 ? 200 : 0) + (n.g === 'rum' ? 14 : n.r) + q[3] * 9]); }
        cand2.sort(function (a, c) { return c[1] - a[1]; });
        var boxes = [], fs = W < 420 ? 12 : 13, max = (W < 420 ? 13 : 20) + (sel >= 0 ? 14 : 0);
        for (o = 0; o < cand2.length && boxes.length < max; o++) {
          i = cand2[o][0]; n = N[i]; q = P[i]; var big = i === sel || i === sel2 || n.g === 'rum';
          var tw = lw(n.t, big, fs), rr = n.r * q[2] * (zoom > 1 ? 1 / Math.sqrt(zoom) : 1) + 6, hh = fs * 0.75, must = i === sel || i === sel2, want = sel >= 0;
          var opts2 = q[0] < W / 2 + R * 0.2 ? [[q[0] - rr - tw, q[1]], [q[0] + rr, q[1]]] : [[q[0] + rr, q[1]], [q[0] - rr - tw, q[1]]];
          if (want) { opts2.push([q[0] - tw / 2, q[1] + rr + hh + 2]); opts2.push([q[0] - tw / 2, q[1] - rr - hh - 2]); }
          var lx = 0, ly = 0, bx = null;
          for (var oi = 0; oi < opts2.length && !bx; oi++) {
            var cx2 = opts2[oi][0], cy2 = opts2[oi][1]; if (cx2 < 4 || cx2 + tw > W - 4 || cy2 < hh || cy2 > H - hh) continue;
            var tb = [cx2 - 3, cy2 - hh, cx2 + tw + 3, cy2 + hh], clash = false;
            for (var z2 = 0; z2 < boxes.length; z2++) { var c2 = boxes[z2]; if (tb[0] < c2[2] && tb[2] > c2[0] && tb[1] < c2[3] && tb[3] > c2[1]) { clash = true; break; } }
            if (!clash || must) { bx = tb; lx = cx2; ly = cy2; }
          }
          if (!bx) continue; boxes.push(bx);
          var el = els[i], bc = big ? 'rg-l big' : 'rg-l'; if (el.className !== bc) el.className = bc;
          el.style.transform = 'translate(' + Math.round(lx) + 'px,' + Math.round(ly - 10) + 'px)'; el.style.opacity = ((0.78 + 0.22 * Math.min(1, q[3] * 2)) * la2).toFixed(2); now2[i] = 1;
        }
      }
      for (i = 0; i < N.length; i++) { var want2 = now2[i] ? 1 : 0; if (shown[i] !== want2) { els[i].style.visibility = want2 ? 'visible' : 'hidden'; shown[i] = want2; } }
      cv._P = P;
    }

    function frame(now) {
      raf = 0; if (dead) return; if (!cv.isConnected) { destroy(); return; }
      var dt = Math.min(64, now - (last || now)); last = now;
      if (now - calmT > 900) { calmT = now; var c = still(); if (c !== calm) { calm = c; dirty = true; ctl(); } }
      if (intro < 1) { if (calm) intro = 1; else { if (!t0) t0 = now; intro = Math.min(1, (now - t0) / 2600); } dirty = true; }
      if (tgt && now >= hold) {
        var dy = tgt[0] - yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); var dp = tgt[1] - pitch, sp = calm ? 1 : Math.min(1, dt / 260);
        yaw += dy * sp; pitch += dp * sp; dirty = true; if (Math.abs(dy) < 0.002 && Math.abs(dp) < 0.002) tgt = null;
      } else if (Math.abs(vy) > 0.00002 || Math.abs(vp) > 0.00002) {
        yaw += vy * dt; pitch += vp * dt; var fr = Math.pow(0.9965, dt); vy *= fr; vp *= fr; dirty = true;
      } else if (spin && !calm && sel < 0 && now - lastTouch > 2400 && intro >= 1) { yaw += dt * 0.00011; dirty = true; }
      if (Math.abs(zt - zoom) > 0.0015) { zoom += (zt - zoom) * (calm ? 1 : Math.min(1, dt / 160)); cv.style.backgroundSize = (zoom * 100) + '% ' + (zoom * 100) + '%'; dirty = true; var zb = sec.querySelectorAll('.rg-z'); zb[0].setAttribute('aria-disabled', String(zt <= ZMIN + 0.001)); zb[1].setAttribute('aria-disabled', String(zt >= ZMAX - 0.001)); }
      if (pitch > 1.15) pitch = 1.15; if (pitch < -1.15) pitch = -1.15;
      var busy = drag || (tgt && now >= hold) || intro < 1 || Math.abs(zt - zoom) > 0.0015 || Math.abs(vy) > 0.00002 || Math.abs(vp) > 0.00002;
      if (!calm && intro >= 1) dirty = true; /* pulser och andning */
      if (dirty && vis && (busy || now - lastDraw >= 31)) { var tq = performance.now(); draw(now); ms += performance.now() - tq; dirty = false; lastDraw = now; draws++; }
      if (vis) raf = requestAnimationFrame(frame);
    }
    function setZoom(z) { zt = Math.max(ZMIN, Math.min(ZMAX, z)); lastTouch = performance.now(); kick(); }
    function kick() { dirty = true; if (!raf && vis && !dead) raf = requestAnimationFrame(frame); }

    /* ------------------------------------------------------------ val och panel */
    var pane = sec.querySelector('.rg-pane'), motto = pane.innerHTML, resetBtn = sec.querySelector('.rg-reset'), spinBtn = sec.querySelector('.rg-spin');
    function gname(g) { for (var i = 0; i < grp.length; i++) if (grp[i][0] === g) return grp[i][1]; return ''; }
    var cap = sec.querySelector('.rg-cap'), hint = sec.querySelector('.rg-hint');
    function ctl() { spinBtn.hidden = calm || sel >= 0; }
    function bq(x) { if (!x) return ''; var src = x[2] ? (x[3] ? '<a href="#' + esc(x[3]) + '">' + esc(x[2]) + '</a>' : esc(x[2])) : '<a href="#' + esc(x[1]) + '">' + esc(rum[x[1]] || '') + '</a>'; return '<blockquote>' + L.q1 + esc(x[0]) + L.q2 + '<cite>' + L.ur + ' ' + src + '</cite></blockquote>'; }
    function fig(n) { return '<figure class="rg-fig rg-fig-' + n.g + '"><img src="' + esc(n.img) + '" alt="' + esc(L.bildalt[n.g] + n.t) + '" width="' + n.wh[0] + '" height="' + n.wh[1] + '" loading="lazy" decoding="async"></figure>'; }
    function thumbs(list) { if (!list.length) return ''; var one = function (j) { var m = N[j]; return '<button type="button" class="rg-th" data-rg="' + j + '"><img src="' + esc(m.img) + '" alt="" width="' + m.wh[0] + '" height="' + m.wh[1] + '" loading="lazy" decoding="async"><span>' + esc(m.t) + '</span></button>'; }, f = list.length > 6 ? 4 : list.length, h = '<p class="rg-sub">' + L.bilder + '</p><div class="rg-ths">' + list.slice(0, f).map(one).join('') + '</div>'; if (list.length > f) h += '<details class="rg-fler"><summary>' + L.bfler(list.length - f) + '</summary><div class="rg-ths">' + list.slice(f).map(one).join('') + '</div></details>'; return h; }
    function oppna(n) { return n.url ? '<p class="rg-meta"><a class="rg-go" href="#' + esc(n.url) + '">' + L.oppna[n.g] + ' →</a></p>' : ''; }
    function edgeOf(a, b) { var nb = N[a].nb; for (var k = 0; k < nb.length; k++) if (nb[k][0] === b) return nb[k][1]; return -1; }
    var desc = sec.querySelector('.rg-desc');
    function hideDesc() { if (!desc.hidden) { desc.hidden = true; desc.innerHTML = ''; } desc.dataset.i = -1; }
    function showDesc(i, focus) {
      var n = N[i]; desc.dataset.i = i; if (sel !== i || sel2 >= 0) select(i);
      var h = '<span class="eyebrow"><i class="rg-dot" style="background:' + COL[n.g] + '"></i>' + esc(gname(n.g)) + '</span><h3 tabindex="-1">' + esc(n.t) + '</h3>' + (n.img ? fig(n) : '') + '<p class="rg-sub">' + (n.img ? L.txt[n.g] : L.bok) + '</p><div class="rg-rel">';
      (n.om || []).forEach(function (x) { h += bq(x); }); if (!(n.om && n.om.length)) h += '<p class="rg-meta">' + L.tom(esc(n.t)) + '</p>'; h += '</div>' + (n.g === 'rum' ? '<p class="rg-meta"><a class="rg-go" href="#' + esc(n.id) + '">' + L.ga + ' →</a></p>' : n.img ? oppna(n) : '') + '<p class="rg-meta"><button type="button" class="chip rg-dclose">' + L.stang + '</button></p>';
      desc.innerHTML = h; desc.hidden = false;
      var r = desc.getBoundingClientRect(), bot = window.innerHeight - 84, dy = 0; if (r.top < 84) dy = r.top - 84; else if (r.bottom > bot) dy = Math.min(r.bottom - bot, r.top - 84); if (dy) window.scrollBy({ top: dy, behavior: calm ? 'auto' : 'smooth' });
      if (focus) { var hd = desc.querySelector('h3'); if (hd) hd.focus({ preventScroll: true }); }
    }
    function relate(a, b) {
      var ei = edgeOf(a, b); if (ei < 0) { select(b); return; }
      var e = E[ei], A = N[a], B = N[b]; sel = a; sel2 = b; pulses.length = 0; lastTouch = performance.now(); hideDesc();
      var m = [A.p[0] + B.p[0], A.p[1] + B.p[1], A.p[2] + B.p[2]], ml = Math.hypot(m[0], m[1], m[2]) || 1; m = [m[0] / ml, m[1] / ml, m[2] / ml];
      tgt = [Math.atan2(-m[0], m[2]), Math.max(-1.1, Math.min(1.1, Math.atan2(m[1], Math.sqrt(m[0] * m[0] + m[2] * m[2])) - 0.08))]; vy = vp = 0;
      var hd = e[4] ? L.visar(esc(A.img ? B.t : A.t)) : esc(A.t) + ' ' + L.och + ' ' + esc(B.t);
      var ch = function (j) { return '<button type="button" class="chip" data-rg="' + j + '"><i class="rg-dot" style="background:' + COL[N[j].g] + '"></i>' + (N[j].img ? L.bildalt[N[j].g] : '') + esc(N[j].t) + '</button>'; };
      var h = '<span class="eyebrow">' + L.k + '</span><h3 tabindex="-1">' + hd + '</h3><p class="rg-meta">' + (e[4] ? L.txt.bild : A.img || B.img ? (A.img ? L.reli(esc(A.t), esc(B.t), e[2]) : L.reli(esc(B.t), esc(A.t), e[2])) : L.relm(e[2])) + (e[2] > e[3].length ? '. ' + L.relv(e[3].length) : '') + '</p>' + (A.img ? fig(A) : B.img ? fig(B) : '') + '<div class="rg-rel rg-relq">';
      e[3].forEach(function (x) { h += bq(x); }); h += '</div><div class="rg-nb rg-pair">' + ch(a) + ch(b) + '</div>';
      pane.innerHTML = h;
      cap.innerHTML = '<b>' + hd + '</b> <span>' + (e[4] ? '' : L.capm(e[2])) + '</span> <button type="button" class="chip rg-jump">' + L.las + ' ↓</button>';
      cap.hidden = false; hint.hidden = true; resetBtn.hidden = false; ctl(); kick();
    }
    function select(i, viaList) {
      var ae = document.activeElement, hadFocus = !!ae && (pane.contains(ae) || cap.contains(ae) || desc.contains(ae) || ae === resetBtn);
      sel = i; sel2 = -1; pulses.length = 0; lastTouch = performance.now(); if (i < 0 || +desc.dataset.i !== i) hideDesc();
      if (i < 0) { pane.innerHTML = motto; cap.hidden = true; cap.innerHTML = ''; hint.hidden = false; tgt = null; ctl(); if (hadFocus) { if (!spinBtn.hidden) spinBtn.focus(); else pane.focus(); } resetBtn.hidden = true; kick(); return; }
      var n = N[i], p = n.p, ty = Math.atan2(-p[0], p[2]), zz = Math.sqrt(p[0] * p[0] + p[2] * p[2]), tp = Math.max(-1.1, Math.min(1.1, Math.atan2(p[1], zz) - 0.12));
      tgt = [ty, tp]; vy = vp = 0; resetBtn.hidden = false;
      var h = '<span class="eyebrow"><i class="rg-dot" style="background:' + COL[n.g] + '"></i>' + esc(gname(n.g)) + '</span><h3 tabindex="-1">' + esc(n.t) + '</h3>';
      if (n.g === 'rum') {
        h += '<p class="rg-meta"><a class="rg-go" href="#' + esc(n.id) + '">' + L.ga + ' →</a></p>';
        var kb = n.kids.filter(function (j) { return N[j].img; }), kt = n.kids.filter(function (j) { return !N[j].img; });
        if (kt.length) { h += '<p class="rg-sub">' + L.saker + '</p><div class="rg-nb">'; kt.slice().sort(function (a, b) { return N[b].c - N[a].c; }).forEach(function (j) { h += '<button type="button" class="chip" data-rg="' + j + '"><i class="rg-dot" style="background:' + COL[N[j].g] + '"></i>' + esc(N[j].t) + '</button>'; }); h += '</div>'; }
        h += thumbs(kb);
      } else {
        var nbt = n.nb.filter(function (x) { return !N[x[0]].img; }), nbb = n.nb.filter(function (x) { return N[x[0]].img; }).map(function (x) { return x[0]; });
        if (n.img) h += fig(n) + (n.l ? '<p class="rg-meta rg-lat">' + esc(n.l) + '</p>' : '') + (n.h && rum[n.h] ? '<p class="rg-meta">' + (n.g === 'bild' ? L.irum : L.ibok) + ' <a href="#' + esc(n.h) + '">' + esc(rum[n.h]) + '</a></p>' : '') + (n.g === 'plansch' ? oppna(n) : '');
        else h += '<p class="rg-meta">' + L.men(n.c) + (n.h && rum[n.h] ? ' · ' + L.hem + ' <a href="#' + esc(n.h) + '">' + esc(rum[n.h]) + '</a>' : '') + '</p><p class="rg-meta rg-tips">' + L.tips + '</p>';
        if (nbt.length) {
          h += '<p class="rg-sub">' + (n.g === 'bild' ? L.nambild : n.img ? L.namner : L.hor) + '</p><ul class="rg-rel">';
          var item = function (x) { var e = E[x[1]], m = N[x[0]]; return '<li><button type="button" class="chip" data-rg="' + x[0] + '"><i class="rg-dot" style="background:' + COL[m.g] + '"></i>' + esc(m.t) + '</button>' + (e[3].length > 1 ? '<button type="button" class="chip rg-relb" data-rel="' + x[0] + '" aria-label="' + esc(L.seb(n.t, m.t, e[2])) + '">' + L.ggr(e[2]) + ' <span aria-hidden="true">→</span></button>' : '<span class="rg-w">' + (e[4] ? L.syns : L.ggr(e[2])) + '</span>') + bq(e[3][0]) + '</li>'; };
          var forst = nbt.length > 8 ? 6 : nbt.length; h += nbt.slice(0, forst).map(item).join('');
          h += '</ul>';
          if (nbt.length > forst) h += '<details class="rg-fler"><summary>' + L.fler(nbt.length - forst) + '</summary><ul class="rg-rel">' + nbt.slice(forst).map(item).join('') + '</ul></details>';
        }
        h += thumbs(nbb);
      }
      if (n.om && n.om.length) h = h.replace('</h3>', '</h3><p class="rg-meta"><button type="button" class="chip rg-om" data-om="' + i + '">' + L.omk + esc(n.t) + '</button></p>');
      pane.innerHTML = h;
      cap.innerHTML = '<i class="rg-dot" style="background:' + COL[n.g] + '"></i><b>' + esc(n.t) + '</b> <span>' + (n.g === 'rum' ? L.capr(n.kids.filter(function (j) { return !N[j].img; }).length) : n.g === 'bild' ? L.capb(n.nb.length) : n.img ? L.capi(n.nb.length) : L.cap(n.nb.filter(function (x) { return !N[x[0]].img; }).length)) + '</span> <button type="button" class="chip rg-jump">' + (n.g === 'rum' ? L.lasr : n.g === 'bild' ? L.sebild : L.las) + ' ↓</button>';
      cap.hidden = false; hint.hidden = true; ctl();
      if (viaList) { var hd = pane.querySelector('h3'); if (hd) hd.focus({ preventScroll: viaList === 2 }); }
      kick();
    }
    function setFilt(g) { filt = g; sec.querySelectorAll('.rg-chips .chip').forEach(function (b) { b.setAttribute('aria-pressed', String((b.dataset.g || '') === (g || ''))); }); if (sel >= 0) select(-1); else kick(); }

    /* statistik, slag och lista */
    var kinds = grp.length;
    sec.querySelector('.rg-stat').innerHTML = '<li><b>' + N.length + '</b> ' + L.s1 + '</li><li><b>' + kinds + '</b> ' + L.s2 + '</li><li><b>' + E.length + '</b> ' + L.s3 + '</li>';
    var ch = '<button type="button" class="chip" data-g="" aria-pressed="true">' + L.alla + '</button>';
    grp.forEach(function (g) { ch += '<button type="button" class="chip" data-g="' + g[0] + '" aria-pressed="false"><i class="rg-dot" style="background:' + COL[g[0]] + '"></i>' + esc(g[1]) + '</button>'; });
    sec.querySelector('.rg-chips').innerHTML = ch;
    var li = '';
    grp.forEach(function (g) { li += '<h3><i class="rg-dot" style="background:' + COL[g[0]] + '"></i>' + esc(g[1]) + '</h3><div class="rg-nb">'; N.forEach(function (n, i) { if (n.g === g[0]) li += '<button type="button" class="chip" data-rg="' + i + '" data-list="1">' + esc(n.t) + '</button>'; }); li += '</div>'; });
    sec.querySelector('.rg-list-in').innerHTML = li;

    /* ------------------------------------------------------------ händelser */
    function pick(x, y) { var P = cv._P, best = -1, bd = 1e9; if (!P) return -1; for (var i = 0; i < N.length; i++) { var q = P[i]; if (q[3] < -0.05 || (N[i].img && nf[i] < 0.4 && !(sel >= 0 && active(i)) && !(filt && filt === N[i].g))) continue; var d = Math.hypot(q[0] - x, q[1] - y), lim = Math.max(N[i].r * q[2] + 10, 22); if (d < lim && d < bd) { bd = d; best = i; } } return best; }
    var drag = null, pt2 = {}, pinch = null, tap = { i: -1, t: 0 }, hold = 0, slapp = 0;
    function np() { var k = 0; for (var q in pt2) k++; return k; }
    function pd() { var a = []; for (var q in pt2) a.push(pt2[q]); return Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); }
    function xy(e) { var b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
    cv.addEventListener('pointerdown', function (e) { if (e.button) return; pt2[e.pointerId] = [e.clientX, e.clientY]; if (np() === 2) { pinch = { d: pd(), z: zt }; drag = null; vy = vp = 0; return; } var p = xy(e); drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false, p: p }; tgt = null; vy = vp = 0; lastTouch = drag.t; try { cv.setPointerCapture(e.pointerId); } catch (err) { } kick(); });
    cv.addEventListener('pointermove', function (e) {
      if (pt2[e.pointerId]) pt2[e.pointerId] = [e.clientX, e.clientY];
      if (pinch && np() === 2) { setZoom(pinch.z * pd() / Math.max(20, pinch.d)); return; }
      if (!drag) { if (e.pointerType === 'mouse') { var p = xy(e), h = pick(p[0], p[1]); if (h !== hov) { hov = h; cv.style.cursor = h >= 0 ? 'pointer' : 'grab'; kick(); } } return; }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now(), dt = Math.max(1, now - drag.t);
      if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) drag.moved = true;
      var s = 2.6 / W / zoom, tch = e.pointerType === 'touch'; yaw += dx * s; vy = dx * s / dt; if (!tch) { pitch += dy * s; vp = dy * s / dt; } else vp = 0; drag.x = e.clientX; drag.y = e.clientY; drag.t = now; lastTouch = now; kick();
    });
    function up(e) { delete pt2[e.pointerId]; if (np() < 2) pinch = null; if (!drag) return; var d = drag; drag = null; lastTouch = performance.now(); if (!d.moved) { vy = vp = 0; var i = pick(d.p[0], d.p[1]), nu = performance.now(), dbl = i >= 0 && tap.i === i && nu - tap.t < 420; tap = { i: dbl ? -1 : i, t: nu }; hold = dbl || calm ? 0 : nu + 430; /* vänta med vridningen så att ett andra tryck träffar samma punkt */
        if (i < 0) { if (sel >= 0) select(-1); }
        else if (dbl) { clearTimeout(slapp); showDesc(i); }
        else if (sel >= 0 && sel2 < 0 && i !== sel && edgeOf(sel, i) >= 0) { relate(sel, i); }
        else if (i === sel && sel2 < 0) { clearTimeout(slapp); slapp = setTimeout(function () { if (sel === i && sel2 < 0 && desc.hidden) select(-1); }, calm ? 0 : 430); }
        else { select(i); }
        if (sel >= 0 && !dbl) { var cb = cap.getBoundingClientRect(), over = cb.bottom - (window.innerHeight - 76); if (over > 0) window.scrollBy({ top: over, behavior: calm ? 'auto' : 'smooth' }); }
      } else if (performance.now() - d.t > 90) { vy = vp = 0; } if (calm) vy = vp = 0; kick(); }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function (e) { delete pt2[e.pointerId]; if (np() < 2) pinch = null; drag = null; vy = vp = 0; });
    cv.addEventListener('wheel', function (e) { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); setZoom(zt * Math.exp(-e.deltaY * 0.01)); }, { passive: false });
    cv.addEventListener('pointerleave', function () { if (hov >= 0) { hov = -1; kick(); } });
    sec.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rg]'); if (b) { select(+b.dataset.rg, b.dataset.list ? 1 : 2); return; }
      b = e.target.closest('.rg-relb'); if (b) { relate(sel, +b.dataset.rel); var rh = pane.querySelector('h3'); if (rh) rh.focus({ preventScroll: false }); return; }
      b = e.target.closest('.rg-om'); if (b) { showDesc(+b.dataset.om, true); return; }
      if (e.target.closest('.rg-dclose')) { hideDesc(); if (e.detail > 0) { var cr = cv.getBoundingClientRect(); if (cr.top < 60 && cr.bottom < window.innerHeight * 0.75) window.scrollBy({ top: cr.top - 84, behavior: calm ? 'auto' : 'smooth' }); } var ob = pane.querySelector('.rg-om'); if (ob) ob.focus({ preventScroll: e.detail > 0 }); else pane.focus({ preventScroll: e.detail > 0 }); return; }
      if (e.target.closest('.rg-jump')) { var hd = pane.querySelector('h3'); pane.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); if (hd) hd.focus({ preventScroll: true }); return; }
      b = e.target.closest('.rg-chips .chip'); if (b) { setFilt(b.dataset.g || null); return; }
      b = e.target.closest('.rg-z'); if (b) { setZoom(zt * (b.dataset.z === '1' ? 1.35 : 1 / 1.35)); return; }
      if (e.target.closest('.rg-reset')) { select(-1); return; }
      if (e.target.closest('.rg-spin')) { spin = !spin; spinBtn.setAttribute('aria-pressed', String(!spin)); spinBtn.textContent = spin ? L.pause : L.play; kick(); }
    });
    sec.addEventListener('toggle', function (e) { var d = e.target; if (d && d.classList && d.classList.contains('rg-fler') && d.open) { var f = d.querySelector('.rg-rel .chip, .rg-th'); if (f) f.focus(); } }, true);
    sec.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sel >= 0) { select(-1); } });

    var ro = 'ResizeObserver' in window ? new ResizeObserver(function () { size(); kick(); }) : null; if (ro) ro.observe(cv); else window.addEventListener('resize', size);
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { vis = es[es.length - 1].isIntersecting; if (vis) { last = 0; kick(); } }, { rootMargin: '80px' }) : null; if (io) io.observe(cv); else vis = true;
    function onVis() { if (!document.hidden) { last = 0; kick(); } } document.addEventListener('visibilitychange', onVis);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { wcache = {}; kick(); });
    function destroy() { dead = true; if (ro) ro.disconnect(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', onVis); if (raf) cancelAnimationFrame(raf); }
    ctl(); size(); kick();
    /* för tester */
    cv._rg = { select: select, relate: relate, showDesc: showDesc, setZoom: setZoom, state: function () { return { sel: sel, sel2: sel2, intro: intro, yaw: yaw, pitch: pitch, calm: calm, zoom: zoom, thr: thr(), draws: draws, ms: ms, n: N.length, e: E.length }; }, find: function (id) { return idx[id]; } };
  }

  var cache = {};
  function mount(sec) {
    if (sec.dataset.on) return; sec.dataset.on = '1';
    var src = sec.dataset.src;
    (cache[src] || (cache[src] = fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })))
      .then(function (D) { if (sec.isConnected) Globe(sec, D); })
      .catch(function () { delete cache[src]; var p = sec.querySelector('.rg-hint'); if (p) p.textContent = (T[sec.dataset.lang] || T.sv).fel; sec.classList.add('rg-fel'); });
  }
  function scan() { var s = document.querySelectorAll('.rg:not([data-on])'); for (var i = 0; i < s.length; i++) mount(s[i]); }
  if ('MutationObserver' in window) new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState !== 'loading') scan(); else document.addEventListener('DOMContentLoaded', scan);
  window.Relationsklot = { html: html };
})();
/* RELATIONSKLOTET SLUT */
