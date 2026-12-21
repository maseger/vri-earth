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
      p: 'Varje punkt är något som finns i böckerna om Vreta. En båge betyder att två saker nämns i samma mening. Ju fler meningar, desto tjockare båge. Snurra på klotet och välj en punkt.',
      q: 'Ett ekosystem är inte starkt för att det har många arter, utan för att arterna har många relationer.', qc: 'Caféet och Shopen, kap. 11',
      s1: 'punkter', s2: 'slag', s3: 'bågar',
      hint: 'Dra för att snurra. Välj en punkt för att se vad den nämns tillsammans med.', q1: '”', q2: '”', filt: 'Visa ett slag', las: 'Läs meningarna', lasr: 'Se sakerna', cap: function (n) { return n === 1 ? 'en båge visas' : 'de ' + n + ' starkaste bågarna visas'; }, capr: function (n) { return n === 1 ? 'en sak nämns mest här' : n + ' saker nämns mest här'; },
      pause: 'Stanna klotet', play: 'Låt klotet snurra', reset: 'Visa hela klotet',
      list: 'Alla punkter som lista', alla: 'Alla',
      canvas: 'Ett klot med platsens rum, platser, liv, material, mat, himmel och högtider som punkter, sammanbundna med bågar. Samma innehåll finns som lista under klotet.',
      men: function (n) { return n === 1 ? 'Nämns i en mening' : 'Nämns i ' + n + ' meningar'; },
      hem: 'Nämns mest i', hor: 'Nämns oftast tillsammans med', ur: 'Ur', saker: 'Nämns mest här', ga: 'Gå till rummet',
      ggr: function (n) { return n === 1 ? 'en mening' : n + ' meningar'; },
      fel: 'Klotet kunde inte laddas. Prova att ladda om sidan.', valj: 'Välj en punkt på klotet eller i listan.'
    },
    en: {
      k: 'The relations', h: 'The weave of the place',
      p: 'Each point is something found in the books about Vreta. An arc means two things are named in the same sentence. The more sentences, the thicker the arc. Spin the globe and choose a point.',
      q: 'An ecosystem is not strong because it has many species, but because the species have many relationships.', qc: 'The Café and the Shop, ch. 11',
      s1: 'points', s2: 'kinds', s3: 'arcs',
      hint: 'Drag to spin. Choose a point to see what it is named together with.', q1: '“', q2: '”', filt: 'Show one kind', las: 'Read the sentences', lasr: 'See the things', cap: function (n) { return n === 1 ? 'one arc is shown' : 'the ' + n + ' strongest arcs are shown'; }, capr: function (n) { return n === 1 ? 'one thing is named mostly here' : n + ' things are named mostly here'; },
      pause: 'Stop the globe', play: 'Let the globe spin', reset: 'Show the whole globe',
      list: 'All points as a list', alla: 'All',
      canvas: 'A globe with the rooms, places, life, materials, food, sky and feasts of the place as points, joined by arcs. The same content is available as a list below the globe.',
      men: function (n) { return n === 1 ? 'Named in one sentence' : 'Named in ' + n + ' sentences'; },
      hem: 'Named mostly in', hor: 'Named most often together with', ur: 'From', saker: 'Named mostly here', ga: 'Go to the room',
      ggr: function (n) { return n === 1 ? 'one sentence' : n + ' sentences'; },
      fel: 'The globe could not be loaded. Try reloading the page.', valj: 'Choose a point on the globe or in the list.'
    }
  };
  /* färger ur sajtens palett, valda för nattskog som botten */
  var COL = { rum: '#E6B65A', plats: '#E8836F', liv: '#9DB07E', material: '#A2724D', mat: '#EFE6D6', himmel: '#9FC0C3', hogtid: '#B596B1' };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function html(o) {
    o = o || {}; var L = T[o.lang === 'en' ? 'en' : 'sv'];
    return '<section class="rg skymning" id="relationerna" aria-labelledby="rg-h" data-lang="' + (o.lang === 'en' ? 'en' : 'sv') + '" data-src="' + esc(o.src || 'data/relationer.json') + '">' +
      '<div class="wrap rg-g">' +
      '<div class="rg-txt"><span class="eyebrow">' + L.k + '</span><h2 id="rg-h">' + L.h + '</h2><p>' + L.p + '</p>' +
      '</div>' +
      '<div class="rg-filt"><ul class="rg-stat" aria-hidden="true"></ul>' +
      '<div class="rg-chips" role="group" aria-label="' + L.filt + '"></div></div>' +
      '<div class="rg-stage"><canvas class="rg-cv" role="img" aria-label="' + esc(L.canvas) + '"></canvas>' +
      '<p class="rg-hint">' + L.hint + '</p><p class="rg-cap" hidden></p>' +
      '<div class="rg-ctl"><button type="button" class="chip rg-spin" aria-pressed="false">' + L.pause + '</button><button type="button" class="chip rg-reset" hidden>' + L.reset + '</button></div></div>' +
      '<div class="rg-pane" tabindex="-1"><blockquote class="quote rg-motto">' + L.q1 + L.q + L.q2 + '<cite>' + L.qc + '</cite></blockquote></div>' +
      '</div><div class="wrap rg-lw"><details class="rg-list"><summary>' + L.list + '</summary><div class="rg-list-in"></div></details></div>' +
      '</section>';
  }

  /* ------------------------------------------------------------ klotet */
  function Globe(sec, D) {
    var L = T[sec.dataset.lang] || T.sv, cv = sec.querySelector('.rg-cv'), ctx = cv.getContext('2d');
    var N = D.n, E = D.e, grp = D.grp, rum = D.rum;
    var idx = {}; N.forEach(function (n, i) { idx[n.id] = i; n.nb = []; n.kids = []; });
    E.forEach(function (e, i) { N[e[0]].nb.push([e[1], i]); N[e[1]].nb.push([e[0], i]); });
    N.forEach(function (n, i) { if (n.h != null && idx[n.h] != null) N[idx[n.h]].kids.push(i); });
    N.forEach(function (n) { n.nb.sort(function (a, b) { return E[b[1]][2] - E[a[1]][2]; }); });
    /* startläge för inflygningen: brus runt klotet */
    var rnd = (function (s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; })(4711);
    N.forEach(function (n) { var a = rnd() * 6.283, b = Math.acos(2 * rnd() - 1), r = 1.7 + rnd() * 1.3; n.s = [r * Math.sin(b) * Math.cos(a), r * Math.cos(b), r * Math.sin(b) * Math.sin(a)]; n.d = rnd() * 0.35; });
    var maxc = 1; N.forEach(function (n) { if (n.g !== 'rum' && n.c > maxc) maxc = n.c; });
    N.forEach(function (n) { n.r = n.g === 'rum' ? 7.5 : 3.6 + 6.2 * Math.sqrt(n.c / maxc); });

    var W = 0, H = 0, dpr = 1, yaw = 0.6, pitch = 0.28, vy = 0, vp = 0, sel = -1, hov = -1, filt = null;
    var tgt = null, intro = 0, t0 = 0, last = 0, lastTouch = 0, spin = true, vis = false, dirty = true, raf = 0, dead = false;
    var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    function still() { var av = false; try { av = localStorage.getItem('vreta:rorelse') === 'av'; } catch (e) { } return mq.matches || av; }
    var calm = still(), calmT = 0;
    var pulses = [], lastDraw = 0, draws = 0, ms = 0;

    function size() {
      var b = cv.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, b.width < 500 ? 1.5 : 2);
      W = Math.max(280, Math.round(b.width)); H = W;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); sprites = {}; dirty = true;
    }
    function rot(p, k) {
      var cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      var x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy, y = p[1] * cp - z * sp; z = p[1] * sp + z * cp;
      return [x * k, y * k, z * k];
    }
    function proj(v) { var R = W * 0.36, f = 3.4, s = f / (f - v[2]); return [W / 2 + v[0] * R * s, H / 2 - v[1] * R * s, s, v[2]]; }
    function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3); }
    function rgba(hex, a) { var n = parseInt(hex.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')'; }
    function active(i) { if (sel < 0) return filt ? N[i].g === filt : true; if (i === sel) return true; var n = N[sel]; for (var k = 0; k < n.nb.length; k++) if (n.nb[k][0] === i) return true; return n.kids.indexOf(i) >= 0 || (n.h != null && idx[n.h] === i); }

    function pos(n, k) { var e = ease((k - n.d) / 0.65); return e >= 1 ? n.p : [n.s[0] + (n.p[0] - n.s[0]) * e, n.s[1] + (n.p[1] - n.s[1]) * e, n.s[2] + (n.p[2] - n.s[2]) * e]; }

    /* klotets kropp är en css-bakgrund på canvasen; etiketterna ritas en gång till buffert */
    var sprites = {};
    function sprite(t, big, fs) {
      var key = (big ? 'b' : 'n') + fs + t, sp = sprites[key]; if (sp) return sp;
      var font = (big ? '700 ' : '600 ') + (big ? fs + 1 : fs) + 'px Sora, system-ui, sans-serif'; ctx.font = font;
      var tw = Math.ceil(ctx.measureText(t).width), h = fs + 12, c = document.createElement('canvas'); c.width = Math.ceil((tw + 8) * dpr); c.height = Math.ceil(h * dpr);
      var x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.font = font; x.textBaseline = 'middle'; x.lineJoin = 'round';
      x.strokeStyle = 'rgba(20,38,31,.9)'; x.lineWidth = 4; x.strokeText(t, 4, h / 2); x.fillStyle = '#EFE6D6'; x.fillText(t, 4, h / 2);
      return (sprites[key] = { c: c, w: tw, h: h });
    }
    function pts(a, b, lift, k, steps) {
      var dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])), om = Math.acos(dot), so = Math.sin(om) || 1e-6, h = lift * (0.10 + 0.30 * om / Math.PI), out = [], n = Math.max(2, Math.round(steps * k));
      for (var i = 0; i <= n; i++) { var t = i / steps, s1 = Math.sin((1 - t) * om) / so, s2 = Math.sin(t * om) / so, r = 1 + h * Math.sin(Math.PI * t); out.push(proj(rot([(a[0] * s1 + b[0] * s2), (a[1] * s1 + b[1] * s2), (a[2] * s1 + b[2] * s2)], r))); }
      return out;
    }
    function stroke(B) { for (var key in B) { var b = B[key], d = b.d; ctx.strokeStyle = b.s; ctx.lineWidth = b.w; ctx.beginPath(); var lx = NaN, ly = NaN; for (var i = 0; i < d.length; i += 4) { if (d[i] !== lx || d[i + 1] !== ly) ctx.moveTo(d[i], d[i + 1]); ctx.lineTo(lx = d[i + 2], ly = d[i + 3]); } ctx.stroke(); } }
    function put(B, key, style, w, p0, p1) { var b = B[key] || (B[key] = { s: style, w: w, d: [] }); b.d.push(p0[0], p0[1], p1[0], p1[1]); }
    var WQ = [0.66, 1.2, 2.0];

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
        for (i = 0; i < E.length; i++) {
          var e = E[i], on = sel < 0 ? (filt ? (N[e[0]].g === filt || N[e[1]].g === filt) : true) : (e[0] === sel || e[1] === sel);
          var base = sel < 0 ? (filt ? (on ? 0.5 : 0.05) : 0.30) : (on ? 0.95 : 0.045), hi = on && sel >= 0, wq = e[2] >= 8 ? 2 : e[2] >= 3 ? 1 : 0, w = WQ[wq] * (hi ? 1.7 : 1);
          var af = base * 0.82, ab = base * 0.2, pp = pts(N[e[0]].p, N[e[1]].p, 1, ak, hi ? 20 : 10), kf = wq + (hi ? 'h' : on ? 'o' : 'x');
          for (s = 1; s < pp.length; s++) { var fr = pp[s][3] + pp[s - 1][3] > 0; if (!fr && (!hi || ab < 0.012)) continue; put(B, kf + (fr ? 'f' : 'b'), 'rgba(230,182,90,' + (fr ? af : ab) + ')', w, pp[s - 1], pp[s]); }
        }
        stroke(B);
        /* bågar till rummet där saken nämns mest, bara för vald punkt */
        if (sel >= 0) {
          var sn = N[sel], home = sn.h != null ? [idx[sn.h]] : sn.kids; B = {};
          for (i = 0; i < home.length; i++) { pp = pts(sn.p, N[home[i]].p, 0.6, 1, 14); for (s = 1; s < pp.length; s++) { fr = pp[s][3] + pp[s - 1][3] > 0; put(B, fr ? 'f' : 'b', 'rgba(239,230,214,' + (fr ? 0.5 : 0.14) + ')', 1, pp[s - 1], pp[s]); } }
          ctx.setLineDash([2, 5]); stroke(B); ctx.setLineDash([]);
        }
        /* ljus som vandrar längs bågarna */
        if (!calm && k >= 1) {
          if (pulses.length < 5 && Math.random() < 0.07) { var cand = []; for (i = 0; i < E.length; i++) if (sel < 0 ? true : (E[i][0] === sel || E[i][1] === sel)) cand.push(i); if (cand.length) pulses.push({ e: cand[(Math.random() * cand.length) | 0], t: now, d: 1700 + Math.random() * 1500, r: Math.random() < 0.5 }); }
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
        i = order[o]; n = N[i]; q = P[i]; var act = active(i), front = q[3] > 0, a = (front ? 1 : 0.34) * (act ? 1 : 0.16), r = n.r * q[2] * (i === sel ? 1.25 : 1) * (i === hov ? 1.15 : 1), c = COL[n.g] || '#EFE6D6';
        if (front && act) { ctx.fillStyle = rgba(c, 0.16 * a); ctx.beginPath(); ctx.arc(q[0], q[1], r * 2.3 * br, 0, 6.2832); ctx.fill(); }
        if (n.g === 'rum') { ctx.fillStyle = rgba('#14261F', 0.9 * a); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = rgba(c, a); ctx.lineWidth = 2 * q[2]; ctx.stroke(); ctx.fillStyle = rgba(c, a); ctx.beginPath(); ctx.arc(q[0], q[1], r * 0.38, 0, 6.2832); ctx.fill(); }
        else { ctx.fillStyle = rgba(c, a); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); ctx.fill(); if (front && act) { ctx.fillStyle = rgba('#FFFFFF', 0.35 * a); ctx.beginPath(); ctx.arc(q[0] - r * 0.28, q[1] - r * 0.3, r * 0.34, 0, 6.2832); ctx.fill(); } }
        if (i === sel) { ctx.strokeStyle = 'rgba(248,242,230,.95)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(q[0], q[1], r + 5, 0, 6.2832); ctx.stroke(); }
      }
      /* etiketter: viktigast först, inga krockar */
      if (k > 0.75) {
        var la2 = ease((k - 0.75) / 0.25), cand2 = [];
        for (i = 0; i < N.length; i++) { q = P[i]; if (q[3] < 0.12 || !active(i)) continue; n = N[i]; cand2.push([i, (i === sel ? 1000 : 0) + (i === hov ? 500 : 0) + (sel >= 0 ? 200 : 0) + (n.g === 'rum' ? 14 : n.r) + q[3] * 9]); }
        cand2.sort(function (a, c) { return c[1] - a[1]; });
        var boxes = [], fs = W < 420 ? 12 : 13, max = W < 420 ? 13 : 20;
        for (o = 0; o < cand2.length && boxes.length < max; o++) {
          i = cand2[o][0]; n = N[i]; q = P[i]; var big = i === sel || n.g === 'rum', sp = sprite(n.t, big, fs);
          var tw = sp.w, rr = n.r * q[2] + 6, hh = fs * 0.75, must = i === sel, want = sel >= 0;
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
          ctx.globalAlpha = (0.78 + 0.22 * Math.min(1, q[3] * 2)) * la2; ctx.drawImage(sp.c, lx - 4, ly - sp.h / 2, sp.c.width / dpr, sp.c.height / dpr);
        }
        ctx.globalAlpha = 1;
      }
      cv._P = P;
    }

    function frame(now) {
      raf = 0; if (dead) return; if (!cv.isConnected) { destroy(); return; }
      var dt = Math.min(64, now - (last || now)); last = now;
      if (now - calmT > 900) { calmT = now; var c = still(); if (c !== calm) { calm = c; dirty = true; ctl(); } }
      if (intro < 1) { if (calm) intro = 1; else { if (!t0) t0 = now; intro = Math.min(1, (now - t0) / 2600); } dirty = true; }
      if (tgt) {
        var dy = tgt[0] - yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); var dp = tgt[1] - pitch, sp = calm ? 1 : Math.min(1, dt / 260);
        yaw += dy * sp; pitch += dp * sp; dirty = true; if (Math.abs(dy) < 0.002 && Math.abs(dp) < 0.002) tgt = null;
      } else if (Math.abs(vy) > 0.00002 || Math.abs(vp) > 0.00002) {
        yaw += vy * dt; pitch += vp * dt; var fr = Math.pow(0.9965, dt); vy *= fr; vp *= fr; dirty = true;
      } else if (spin && !calm && sel < 0 && now - lastTouch > 2400 && intro >= 1) { yaw += dt * 0.00011; dirty = true; }
      if (pitch > 1.15) pitch = 1.15; if (pitch < -1.15) pitch = -1.15;
      var busy = drag || tgt || intro < 1 || Math.abs(vy) > 0.00002 || Math.abs(vp) > 0.00002;
      if (!calm && intro >= 1) dirty = true; /* pulser och andning */
      if (dirty && vis && (busy || now - lastDraw >= 31)) { var tq = performance.now(); draw(now); ms += performance.now() - tq; dirty = false; lastDraw = now; draws++; }
      if (vis) raf = requestAnimationFrame(frame);
    }
    function kick() { dirty = true; if (!raf && vis && !dead) raf = requestAnimationFrame(frame); }

    /* ------------------------------------------------------------ val och panel */
    var pane = sec.querySelector('.rg-pane'), motto = pane.innerHTML, resetBtn = sec.querySelector('.rg-reset'), spinBtn = sec.querySelector('.rg-spin');
    function gname(g) { for (var i = 0; i < grp.length; i++) if (grp[i][0] === g) return grp[i][1]; return ''; }
    var cap = sec.querySelector('.rg-cap'), hint = sec.querySelector('.rg-hint');
    function ctl() { spinBtn.hidden = calm || sel >= 0; }
    function select(i, viaList) {
      var ae = document.activeElement, hadFocus = !!ae && (pane.contains(ae) || cap.contains(ae) || ae === resetBtn);
      sel = i; pulses.length = 0; lastTouch = performance.now();
      if (i < 0) { pane.innerHTML = motto; cap.hidden = true; cap.innerHTML = ''; hint.hidden = false; tgt = null; ctl(); if (hadFocus) { if (!spinBtn.hidden) spinBtn.focus(); else pane.focus(); } resetBtn.hidden = true; kick(); return; }
      var n = N[i], p = n.p, ty = Math.atan2(-p[0], p[2]), zz = Math.sqrt(p[0] * p[0] + p[2] * p[2]), tp = Math.max(-1.1, Math.min(1.1, Math.atan2(p[1], zz) - 0.12));
      tgt = [ty, tp]; vy = vp = 0; resetBtn.hidden = false;
      var h = '<span class="eyebrow"><i class="rg-dot" style="background:' + COL[n.g] + '"></i>' + esc(gname(n.g)) + '</span><h3 tabindex="-1">' + esc(n.t) + '</h3>';
      if (n.g === 'rum') {
        h += '<p class="rg-meta"><a class="rg-go" href="#' + esc(n.id) + '">' + L.ga + ' →</a></p>';
        if (n.kids.length) { h += '<p class="rg-sub">' + L.saker + '</p><div class="rg-nb">'; n.kids.slice().sort(function (a, b) { return N[b].c - N[a].c; }).forEach(function (j) { h += '<button type="button" class="chip" data-rg="' + j + '"><i class="rg-dot" style="background:' + COL[N[j].g] + '"></i>' + esc(N[j].t) + '</button>'; }); h += '</div>'; }
      } else {
        h += '<p class="rg-meta">' + L.men(n.c) + (n.h && rum[n.h] ? ' · ' + L.hem + ' <a href="#' + esc(n.h) + '">' + esc(rum[n.h]) + '</a>' : '') + '</p>';
        if (n.nb.length) {
          h += '<p class="rg-sub">' + L.hor + '</p><ul class="rg-rel">';
          n.nb.forEach(function (x) { var e = E[x[1]], m = N[x[0]]; h += '<li><button type="button" class="chip" data-rg="' + x[0] + '"><i class="rg-dot" style="background:' + COL[m.g] + '"></i>' + esc(m.t) + '</button><span class="rg-w">' + L.ggr(e[2]) + '</span>' + (e[3] ? '<blockquote>' + L.q1 + esc(e[3]) + L.q2 + '<cite>' + L.ur + ' <a href="#' + esc(e[4]) + '">' + esc(rum[e[4]] || '') + '</a></cite></blockquote>' : '') + '</li>'; });
          h += '</ul>';
        }
      }
      pane.innerHTML = h;
      cap.innerHTML = '<i class="rg-dot" style="background:' + COL[n.g] + '"></i><b>' + esc(n.t) + '</b> <span>' + (n.g === 'rum' ? L.capr(n.kids.length) : L.cap(n.nb.length)) + '</span> <button type="button" class="chip rg-jump">' + (n.g === 'rum' ? L.lasr : L.las) + ' ↓</button>';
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
    function pick(x, y) { var P = cv._P, best = -1, bd = 1e9; if (!P) return -1; for (var i = 0; i < N.length; i++) { var q = P[i]; if (q[3] < -0.05) continue; var d = Math.hypot(q[0] - x, q[1] - y), lim = Math.max(N[i].r * q[2] + 10, 22); if (d < lim && d < bd) { bd = d; best = i; } } return best; }
    var drag = null;
    function xy(e) { var b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }
    cv.addEventListener('pointerdown', function (e) { if (e.button) return; var p = xy(e); drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false, p: p }; tgt = null; vy = vp = 0; lastTouch = drag.t; try { cv.setPointerCapture(e.pointerId); } catch (err) { } kick(); });
    cv.addEventListener('pointermove', function (e) {
      if (!drag) { if (e.pointerType === 'mouse') { var p = xy(e), h = pick(p[0], p[1]); if (h !== hov) { hov = h; cv.style.cursor = h >= 0 ? 'pointer' : 'grab'; kick(); } } return; }
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now(), dt = Math.max(1, now - drag.t);
      if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 6) drag.moved = true;
      var s = 2.6 / W, tch = e.pointerType === 'touch'; yaw += dx * s; vy = dx * s / dt; if (!tch) { pitch += dy * s; vp = dy * s / dt; } else vp = 0; drag.x = e.clientX; drag.y = e.clientY; drag.t = now; lastTouch = now; kick();
    });
    function up(e) { if (!drag) return; var d = drag; drag = null; lastTouch = performance.now(); if (!d.moved) { vy = vp = 0; var i = pick(d.p[0], d.p[1]); if (i >= 0) { select(i === sel ? -1 : i); if (sel >= 0) { var cb = cap.getBoundingClientRect(), over = cb.bottom - (window.innerHeight - 76); if (over > 0) window.scrollBy({ top: over, behavior: calm ? 'auto' : 'smooth' }); } } else if (sel >= 0) select(-1); } else if (performance.now() - d.t > 90) { vy = vp = 0; } if (calm) vy = vp = 0; kick(); }
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', function () { drag = null; vy = vp = 0; });
    cv.addEventListener('pointerleave', function () { if (hov >= 0) { hov = -1; kick(); } });
    sec.addEventListener('click', function (e) {
      var b = e.target.closest('[data-rg]'); if (b) { select(+b.dataset.rg, b.dataset.list ? 1 : 2); return; }
      if (e.target.closest('.rg-jump')) { var hd = pane.querySelector('h3'); pane.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); if (hd) hd.focus({ preventScroll: true }); return; }
      b = e.target.closest('.rg-chips .chip'); if (b) { setFilt(b.dataset.g || null); return; }
      if (e.target.closest('.rg-reset')) { select(-1); return; }
      if (e.target.closest('.rg-spin')) { spin = !spin; spinBtn.setAttribute('aria-pressed', String(!spin)); spinBtn.textContent = spin ? L.pause : L.play; kick(); }
    });
    sec.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sel >= 0) { select(-1); } });

    var ro = 'ResizeObserver' in window ? new ResizeObserver(function () { size(); kick(); }) : null; if (ro) ro.observe(cv); else window.addEventListener('resize', size);
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) { last = 0; kick(); } }, { rootMargin: '80px' }) : null; if (io) io.observe(cv); else vis = true;
    function onVis() { if (!document.hidden) { last = 0; kick(); } } document.addEventListener('visibilitychange', onVis);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { sprites = {}; kick(); });
    function destroy() { dead = true; if (ro) ro.disconnect(); if (io) io.disconnect(); document.removeEventListener('visibilitychange', onVis); if (raf) cancelAnimationFrame(raf); }
    ctl(); size(); kick();
    /* för tester */
    cv._rg = { select: select, state: function () { return { sel: sel, intro: intro, yaw: yaw, pitch: pitch, calm: calm, draws: draws, ms: ms, n: N.length, e: E.length }; }, find: function (id) { return idx[id]; } };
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
