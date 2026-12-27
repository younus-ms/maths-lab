LAB.define({
  id: 'shortest-path', num: 98, category: 'graphs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h6v6h10"/><circle cx="4" cy="6" r="1.8" fill="currentColor"/><circle cx="20" cy="12" r="1.8" fill="currentColor"/></svg>',
  title: { ar: 'أقصر مسار: ديكسترا خطوة بخطوة', en: 'Shortest path: Dijkstra step by step' },
  subtitle: { ar: 'أقرب عقدة غير محسومة، ثم تحديث جيرانها', en: 'Settle the nearest unknown node, then relax its neighbours' },
  card: {
    ar: 'اختار البداية والنهاية وشغّل الخطوات — وشوف المسافات بتتحدّث كل مرة تُحسم فيها عقدة.',
    en: 'Pick a start and a target, then run the steps: distances update each time a node is settled.'
  },
  fact: {
    ar: 'خوارزمية ديكسترا: ابدأ بمسافة صفر للبداية ولا نهاية لغيرها، وكل مرة احسم أقرب عقدة غير محسومة، وحدّث مسافات جيرانها لو المرور منها أقصر. لما تُحسم عقدة تبقى مسافتها نهائية — لأن أي طريق آخر هيعدّي بعقدة أبعد فمش هيقصر. الخوارزمية صح فقط للأوزان غير السالبة؛ لو فيه وزن سالب لازم بلمن-فورد. والمسار الناتج هو «الأقصر» بمعنى مجموع الأوزان، مش أقل عدد حواف.',
    en: 'Dijkstra’s algorithm: set the start distance to zero and the rest to infinity; repeatedly settle the nearest unsettled node and relax its neighbours if going through it is shorter. Once settled, a node’s distance is final, because any other route would pass through a node already further away. It is correct only for non-negative weights; with a negative edge you need Bellman–Ford. The result is shortest by total weight, not by fewest edges.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> الطريق بأقل عدد حواف مش دايمًا الأقصر — قارن مجموع الأوزان.',
    en: '<b>Try this:</b> the route with fewer edges is not always shortest: compare total weights.'
  },
  schematic: false,
  source: { label: 'Dijkstra’s algorithm', url: 'https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var NODES = [
      { x: 0.12, y: 0.20, n: 'A' }, { x: 0.50, y: 0.10, n: 'B' },
      { x: 0.88, y: 0.24, n: 'C' }, { x: 0.16, y: 0.74, n: 'D' },
      { x: 0.54, y: 0.56, n: 'E' }, { x: 0.88, y: 0.80, n: 'F' }
    ];
    var EDGES = [
      { a: 0, b: 1, w: 4 }, { a: 1, b: 2, w: 3 }, { a: 0, b: 3, w: 2 },
      { a: 3, b: 4, w: 5 }, { a: 4, b: 2, w: 1 }, { a: 4, b: 5, w: 6 },
      { a: 2, b: 5, w: 8 }, { a: 1, b: 4, w: 6 }, { a: 3, b: 5, w: 11 }
    ];
    var start = 0, target = 5;
    var dist = [], done = [], prev = [], step = 0;
    var handles = [];

    var mDist = api.metric({ label: { ar: 'أقصر مسافة', en: 'Shortest distance' } });
    var mPath = api.metric({ label: { ar: 'المسار', en: 'Route' } });
    var mStep = api.metric({ label: { ar: 'خطوات', en: 'Steps' } });
    var note = api.ui.note(api.panel, '');

    function reset() {
      dist = NODES.map(function (_, i) { return i === start ? 0 : Infinity; });
      done = NODES.map(function () { return false; });
      prev = NODES.map(function () { return -1; });
      step = 0;
    }

    function relaxOnce() {
      // احسم أقرب عقدة غير محسومة، ثم حدّث جيرانها
      var best = -1, bd = Infinity;
      for (var i = 0; i < NODES.length; i++) {
        if (!done[i] && dist[i] < bd) { bd = dist[i]; best = i; }
      }
      if (best < 0) return false;
      done[best] = true;
      step++;
      EDGES.forEach(function (e) {
        var other = -1;
        if (e.a === best) other = e.b; else if (e.b === best) other = e.a;
        if (other < 0 || done[other]) return;
        if (dist[best] + e.w < dist[other]) { dist[other] = dist[best] + e.w; prev[other] = best; }
      });
      return true;
    }

    api.ui.segmented(api.panel, {
      label: { ar: 'البداية', en: 'Start' },
      options: NODES.map(function (n, i) { return { value: i, label: n.n }; }),
      value: start,
      onchange: function (v) { start = v; reset(); draw(); say(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'النهاية', en: 'Target' },
      options: NODES.map(function (n, i) { return { value: i, label: n.n }; }),
      value: target,
      onchange: function (v) { target = v; reset(); draw(); say(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'خطوة واحدة', en: 'One step' },
      onclick: function () { relaxOnce(); draw(); say(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'كمّل للآخر', en: 'Finish' },
      onclick: function () { while (relaxOnce()) {} draw(); say(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ابدأ من جديد', en: 'Reset' },
      onclick: function () { reset(); draw(); say(); }
    });

    function pos(node, w, h) { return { x: 40 + node.x * (w - 80), y: 40 + node.y * (h - 110) }; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
      handles = [];

      // المسار النهائي
      var pathSet = {};
      if (dist[target] < Infinity) {
        var cur = target;
        while (cur >= 0) { pathSet[cur] = true; var p = prev[cur]; if (p < 0) break; pathSet['e' + [p, cur].sort().join('-')] = true; cur = p; }
      }

      EDGES.forEach(function (e) {
        var p = pos(NODES[e.a], w, h), q = pos(NODES[e.b], w, h);
        var onPath = pathSet['e' + [e.a, e.b].sort().join('-')];
        ctx.save();
        ctx.strokeStyle = onPath ? '#5bd97a' : 'rgba(147,166,192,0.45)';
        ctx.lineWidth = onPath ? 3.6 : 1.8;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(e.w), (p.x + q.x) / 2, (p.y + q.y) / 2 - 9,
          { size: 11, color: onPath ? '#5bd97a' : '#93a6c0', mono: true, bg: 'rgba(4,10,18,0.8)' });
      });

      NODES.forEach(function (n, i) {
        var p = pos(n, w, h);
        var isDone = done[i];
        LAB.dot(ctx, p.x, p.y, {
          r: i === start || i === target ? 22 : 18,
          fill: i === start ? '#37d6c2' : i === target ? '#ff7d90' : isDone ? 'rgba(154,140,248,0.9)' : 'rgba(147,166,192,0.55)'
        });
        LAB.label(ctx, n.n, p.x, p.y + 1, { size: 12.5, color: '#04121a', mono: true, weight: '800' });
        LAB.label(ctx, dist[i] === Infinity ? '∞' : String(dist[i]), p.x + 30, p.y - 18,
          { size: 11.5, color: isDone ? '#9a8cf8' : '#93a6c0', mono: true, weight: '700' });
        handles.push({ id: 'n' + i, x: p.x, y: p.y, r: 24 });
      });

      // جدول المسافات
      var names = NODES.map(function (n) { return n.n; });
      LAB.label(ctx, names.map(function (nm, i) { return nm + ':' + (dist[i] === Infinity ? '∞' : dist[i]); }).join('   '),
        w / 2, h - 18, { size: 12.5, color: '#eaf1fa', mono: true, weight: '700' });

      var route = [];
      if (dist[target] < Infinity) {
        var c = target;
        while (c >= 0) { route.unshift(NODES[c].n); var pv = prev[c]; if (pv < 0) break; c = pv; }
      }
      mDist.set(dist[target] === Infinity ? '∞' : String(dist[target]));
      mPath.set(route.length ? route.join('→') : '—');
      mStep.set(String(step));
      note.set(api.t(
        'المسافات المؤقتة بتبان جنب كل عقدة. العقد البنفسجية محسومة — مسافاتها نهائية.',
        'Tentative distances sit beside each node. Purple nodes are settled, so their distances are final.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onDown: function (id) {
        var i = Number(id.slice(1));
        if (i === start) return;
        target = i;
        reset(); draw(); say();
      }
    });

    function say() {
      var route = [];
      if (dist[target] < Infinity) {
        var c = target;
        while (c >= 0) { route.unshift(NODES[c].n); var pv = prev[c]; if (pv < 0) break; c = pv; }
      }
      api.setTakeaway(api.t(
        dist[target] === Infinity
          ? 'لسه مفيش مسار محسوب لـ' + LAB.E(NODES[target].n) + ' — كمّل الخطوات.'
          : 'أقصر مسافة من ' + LAB.E(NODES[start].n) + ' لـ' + LAB.E(NODES[target].n) + ' هي ' + LAB.E(String(dist[target])) + ' عبر ' + LAB.E(route.join('→')) + '. لاحظ إن المسار ممكن يكون بحواف أكتر لكن مجموع أوزان أقل.',
        dist[target] === Infinity
          ? 'No route to ' + LAB.E(NODES[target].n) + ' yet: keep stepping.'
          : 'The shortest distance from ' + LAB.E(NODES[start].n) + ' to ' + LAB.E(NODES[target].n) + ' is ' + LAB.E(String(dist[target])) + ' via ' + LAB.E(route.join('→')) + '. The route may use more edges yet carry a smaller total weight.'
      ));
    }

    // عند الفتح نحسب المسار كاملًا حتى تظهر النتيجة، و«ابدأ من جديد» يرجّع للصفر خطوة.
    reset();
    while (relaxOnce()) {}
    st.paint(draw);
    draw(); say();
  }
});
