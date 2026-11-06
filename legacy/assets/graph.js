/* TRQGraph — tiny dependency-free graph renderer (SVG + foreignObject).
 * spec  = { nodes: [{ id, k, head, text, r, c }], edges: [{ from, to, k, label }] }
 * opts  = { t: { play, pause, step, all, zoomIn, zoomOut, fit, hint }, minW, maxW }
 * Nodes are placed on a grid: r = row (top→down), c = column (may be fractional). */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', XH = 'http://www.w3.org/1999/xhtml';
  var PAD = 20, GY = 34, uid = 0;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var live = [];

  function el(ns, tag, attrs) {
    var e = document.createElementNS(ns, tag);
    for (var k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    return e;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>'); }
  function nodeHTML(n) {
    return (n.head ? '<span class="gh">' + esc(n.head) + '</span>' : '') + '<span class="gt">' + md(n.text) + '</span>';
  }

  function render(host, spec, opts) {
    opts = opts || {};
    var T = opts.t || {};
    var id = 'g' + (++uid), GX = opts.gapX || 28;
    host.innerHTML = '';
    host.classList.add('graph');

    var bar = document.createElement('div');
    bar.className = 'gbar';
    bar.innerHTML =
      '<button type="button" data-g="play" aria-pressed="false">' + esc(T.play) + '</button>' +
      '<button type="button" data-g="step">' + esc(T.step) + '</button>' +
      '<button type="button" data-g="all">' + esc(T.all) + '</button>' +
      '<span class="gzoom">' +
      '<button type="button" data-g="out" aria-label="' + esc(T.zoomOut) + '" title="' + esc(T.zoomOut) + '">−</button>' +
      '<button type="button" data-g="fit" aria-label="' + esc(T.fit) + '" title="' + esc(T.fit) + '">◻</button>' +
      '<button type="button" data-g="in" aria-label="' + esc(T.zoomIn) + '" title="' + esc(T.zoomIn) + '">+</button></span>';
    var stage = document.createElement('div');
    stage.className = 'gstage';
    host.appendChild(bar); host.appendChild(stage);
    if (T.hint) { var hint = document.createElement('p'); hint.className = 'ghint'; hint.textContent = T.hint; host.appendChild(hint); }

    var state = { order: spec.nodes.map(function (n) { return n.id; }), shown: spec.nodes.length, timer: null, vb: null, full: null, width: 0 };
    var pos = {}, svg;

    function layout() {
      var cw = Math.max(280, stage.clientWidth || host.clientWidth || 640);
      state.width = cw;
      var cs = spec.nodes.map(function (n) { return n.c || 0; });
      var minC = Math.min.apply(null, cs), maxC = Math.max.apply(null, cs), span = maxC - minC;
      var W = Math.floor((cw - 2 * PAD - span * GX) / (span + 1));
      W = Math.max(opts.minW || 170, Math.min(opts.maxW || 300, W));

      /* measure node heights at width W */
      var meas = document.createElement('div');
      meas.className = 'graph gmeasure';
      meas.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;width:' + W + 'px';
      document.body.appendChild(meas);
      spec.nodes.forEach(function (n) {
        var d = document.createElement('div');
        d.className = 'gn k-' + n.k; d.style.width = W + 'px'; d.innerHTML = nodeHTML(n);
        meas.appendChild(d); n._h = Math.ceil(d.getBoundingClientRect().height) + 2;
      });
      document.body.removeChild(meas);

      var rows = {}, maxR = 0;
      spec.nodes.forEach(function (n) { rows[n.r] = Math.max(rows[n.r] || 0, n._h); maxR = Math.max(maxR, n.r); });
      var y = PAD, rowY = [];
      for (var r = 0; r <= maxR; r++) { rowY[r] = y; if (rows[r]) y += rows[r] + GY; }
      var TW = Math.max(cw, (span + 1) * W + span * GX + 2 * PAD), TH = y - GY + PAD;
      var offX = (TW - ((span + 1) * W + span * GX)) / 2;
      spec.nodes.forEach(function (n) { pos[n.id] = { x: offX + ((n.c || 0) - minC) * (W + GX), y: rowY[n.r], w: W, h: n._h, n: n }; });
      state.full = { x: 0, y: 0, w: TW, h: TH };
      state.vb = { x: 0, y: 0, w: TW, h: TH };
      draw(TW, TH);
    }

    function edgePath(a, b) {
      if (Math.abs(a.y - b.y) < 2) { /* same row: side to side */
        var right = b.x > a.x, sx = right ? a.x + a.w : a.x, ex = right ? b.x : b.x + b.w;
        var sy = a.y + Math.min(a.h, 44) / 2, ey = b.y + Math.min(b.h, 44) / 2, dx = (ex - sx) / 2;
        return 'M' + sx + ' ' + sy + ' C' + (sx + dx) + ' ' + sy + ',' + (ex - dx) + ' ' + ey + ',' + ex + ' ' + ey;
      }
      var up = b.y < a.y;
      var x1 = a.x + a.w / 2, y1 = up ? a.y : a.y + a.h, x2 = b.x + b.w / 2, y2 = up ? b.y + b.h : b.y, dy = (y2 - y1) / 2;
      return 'M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + (y1 + dy) + ',' + x2 + ' ' + (y2 - dy) + ',' + x2 + ' ' + y2;
    }

    function draw(TW, TH) {
      stage.innerHTML = '';
      svg = el(NS, 'svg', { viewBox: '0 0 ' + TW + ' ' + TH, width: '100%', role: 'img', 'aria-label': opts.label || '', preserveAspectRatio: 'xMidYMin meet' });
      svg.style.maxWidth = TW + 'px';
      var defs = el(NS, 'defs', {});
      ['main', 'alt'].forEach(function (m) {
        var mk = el(NS, 'marker', { id: id + '-' + m, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
        mk.appendChild(el(NS, 'path', { d: 'M0 0 L10 5 L0 10 z', 'class': 'gm gm-' + m }));
        defs.appendChild(mk);
      });
      svg.appendChild(defs);

      var gE = el(NS, 'g', { 'class': 'gedges' }), gL = el(NS, 'g', { 'class': 'glabels' }), gN = el(NS, 'g', { 'class': 'gnodes' });
      svg.appendChild(gE); svg.appendChild(gN); svg.appendChild(gL);

      spec.edges.forEach(function (e, i) {
        var a = pos[e.from], b = pos[e.to]; if (!a || !b) return;
        var alt = e.k === 'objection';
        var p = el(NS, 'path', { d: edgePath(a, b), 'class': 'ge k-' + (e.k || 'main'), 'data-from': e.from, 'data-to': e.to, pathLength: 1, 'marker-end': 'url(#' + id + '-' + (alt ? 'alt' : 'main') + ')' });
        gE.appendChild(p);
        if (e.label) {
          e._p = p;
        }
      });
      spec.nodes.forEach(function (n) {
        var q = pos[n.id];
        var fo = el(NS, 'foreignObject', { x: q.x, y: q.y, width: q.w, height: q.h, 'data-id': n.id, 'class': 'gfo' });
        var d = document.createElementNS(XH, 'div');
        d.setAttribute('class', 'gn k-' + n.k); d.setAttribute('tabindex', '0'); d.innerHTML = nodeHTML(n);
        fo.appendChild(d); gN.appendChild(fo);
      });
      stage.appendChild(svg);

      /* edge labels need the path in the DOM to measure */
      spec.edges.forEach(function (e) {
        if (!e.label || !e._p) return;
        var L = e._p.getTotalLength(), pt = e._p.getPointAtLength(L / 2);
        var g = el(NS, 'g', { 'class': 'gl k-' + (e.k || 'main'), 'data-to': e.to });
        var tx = el(NS, 'text', { x: pt.x, y: pt.y + 4, 'text-anchor': 'middle' }); tx.textContent = e.label;
        g.appendChild(tx); gL.appendChild(g);
        var bb = tx.getBBox();
        g.insertBefore(el(NS, 'rect', { x: bb.x - 6, y: bb.y - 2, width: bb.width + 12, height: bb.height + 4, rx: 3 }), tx);
      });
      apply();
    }

    /* visibility for playback */
    function apply() {
      var vis = {};
      state.order.slice(0, state.shown).forEach(function (k) { vis[k] = 1; });
      svg.querySelectorAll('.gfo').forEach(function (f) { f.classList.toggle('off', !vis[f.getAttribute('data-id')]); });
      svg.querySelectorAll('.ge, .gl').forEach(function (p) {
        var to = p.getAttribute('data-to'), from = p.getAttribute('data-from');
        p.classList.toggle('off', !vis[to] || (from && !vis[from]));
      });
      var last = state.order[state.shown - 1];
      svg.querySelectorAll('.gfo').forEach(function (f) { f.classList.toggle('cur', state.shown < state.order.length && f.getAttribute('data-id') === last); });
    }
    function stop() { clearInterval(state.timer); state.timer = null; setBtn(); }
    function setBtn() {
      var b = bar.querySelector('[data-g="play"]'); var on = !!state.timer;
      b.textContent = on ? T.pause : T.play; b.setAttribute('aria-pressed', String(on));
    }
    function step() {
      if (state.shown >= state.order.length) { stop(); return false; }
      state.shown++; apply(); return true;
    }
    function play() {
      if (state.timer) { stop(); return; }
      if (state.shown >= state.order.length) state.shown = 0;
      step();
      state.timer = setInterval(function () { if (!step()) stop(); }, 1300);
      setBtn();
    }

    /* zoom & pan via viewBox */
    function setVB() { svg.setAttribute('viewBox', [state.vb.x, state.vb.y, state.vb.w, state.vb.h].join(' ')); host.classList.toggle('zoomed', state.vb.w < state.full.w - 1); }
    function zoom(f) {
      var v = state.vb, F = state.full, nw = Math.min(F.w, Math.max(F.w / 4, v.w * f)), nh = nw * F.h / F.w;
      v.x = Math.max(0, Math.min(F.w - nw, v.x + (v.w - nw) / 2)); v.y = Math.max(0, Math.min(F.h - nh, v.y + (v.h - nh) / 2));
      v.w = nw; v.h = nh; setVB();
    }
    var drag = null;
    stage.addEventListener('pointerdown', function (e) {
      if (state.vb.w >= state.full.w - 1 || e.target.closest('.gn')) return;
      drag = { x: e.clientX, y: e.clientY, vx: state.vb.x, vy: state.vb.y, s: state.vb.w / stage.clientWidth };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var v = state.vb, F = state.full;
      v.x = Math.max(0, Math.min(F.w - v.w, drag.vx - (e.clientX - drag.x) * drag.s));
      v.y = Math.max(0, Math.min(F.h - v.h, drag.vy - (e.clientY - drag.y) * drag.s));
      setVB();
    });
    stage.addEventListener('pointerup', function () { drag = null; });

    /* hover / focus: highlight connected path */
    function linked(start) {
      var out = {}; out[start] = 1;
      var walk = function (dir) {
        var stack = [start];
        while (stack.length) {
          var cur = stack.pop();
          spec.edges.forEach(function (e) {
            var a = dir ? e.from : e.to, b = dir ? e.to : e.from;
            if (a === cur && !out[b + dir]) { out[b] = 1; out[b + dir] = 1; stack.push(b); }
          });
        }
      };
      walk(1); walk(0);
      return out;
    }
    function hl(nid) {
      var set = nid ? linked(nid) : null;
      host.classList.toggle('hl', !!set);
      svg.querySelectorAll('.gfo').forEach(function (f) { f.classList.toggle('lit', !!set && !!set[f.getAttribute('data-id')]); });
      svg.querySelectorAll('.ge').forEach(function (p) { p.classList.toggle('lit', !!set && !!set[p.getAttribute('data-from')] && !!set[p.getAttribute('data-to')]); });
    }
    stage.addEventListener('mouseover', function (e) { var f = e.target.closest('.gfo'); hl(f ? f.getAttribute('data-id') : null); });
    stage.addEventListener('mouseleave', function () { hl(null); });
    stage.addEventListener('focusin', function (e) { var f = e.target.closest('.gfo'); if (f) hl(f.getAttribute('data-id')); });
    stage.addEventListener('focusout', function () { hl(null); });

    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-g]'); if (!b) return;
      var a = b.getAttribute('data-g');
      if (a === 'play') play();
      else if (a === 'step') { stop(); if (state.shown >= state.order.length) state.shown = 0; step(); }
      else if (a === 'all') { stop(); state.shown = state.order.length; apply(); }
      else if (a === 'in') zoom(0.75);
      else if (a === 'out') zoom(1 / 0.75);
      else if (a === 'fit') { state.vb = { x: 0, y: 0, w: state.full.w, h: state.full.h }; setVB(); }
    });

    var ctl = {
      host: host,
      relayout: function (force) { if (host.isConnected && (force || Math.abs((stage.clientWidth || 0) - state.width) > 24)) { stop(); layout(); } },
      showAll: function () { stop(); state.shown = state.order.length; apply(); },
      autoplay: function () { if (!reduced) { state.shown = 0; apply(); play(); } }
    };
    layout();
    live = live.filter(function (g) { return g.host.isConnected; });
    live.push(ctl);
    return ctl;
  }

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { live.forEach(function (g) { g.relayout(); }); }, 160); });
  window.addEventListener('beforeprint', function () { live.forEach(function (g) { g.showAll(); }); });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { live.forEach(function (g) { g.relayout(true); }); });
  window.TRQGraph = { render: render };
})();
