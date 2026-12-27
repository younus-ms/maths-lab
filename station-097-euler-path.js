LAB.define({
  id: 'euler-path', num: 97, category: 'graphs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h6v8h6V8h4"/><circle cx="4" cy="8" r="1.8" fill="currentColor"/><circle cx="20" cy="8" r="1.8" fill="currentColor"/></svg>',
  title: { ar: 'مسار أويلر: عدّي على كل حافة مرة', en: 'Euler trails: cross every edge once' },
  subtitle: { ar: 'صفر أو اثنان من الرؤوس الفردية', en: 'Zero or two odd vertices' },
  card: {
    ar: 'اضغط رأسًا لتبدأ، وامشِ على الحواف. اللوحة بتقول لك امتى تقفل — وامتى تستحيل الجولة قبل ما تبدأ.',
    en: 'Click a vertex to start and walk the edges. The panel tells you when you get stuck, and when the walk was impossible from the start.'
  },
  fact: {
    ar: 'مسار أويلر بيمشي على كل حافة مرة واحدة بالظبط. الشرط: المخطط متصل، وعدد الرؤوس الفردية الدرجة صفر (ساعتها المسار دائري ويرجع لنقطة البداية) أو اثنان (ساعتها المسار يبدأ من واحد منهم وينتهي في التاني). لو فيه أربعة رؤوس فردية أو أكتر فالمسار مستحيل — لأن كل مرور بيمس حافتين، فالفردي لازم يكون طرف البداية أو النهاية. مسألة كوبري كونيغسبرغ الشهيرة كانت بالظبط هذا الاختبار.',
    en: 'An Euler trail uses every edge exactly once. The condition: the graph is connected and the number of odd-degree vertices is zero (then the trail is a closed circuit) or two (then it starts at one of them and ends at the other). With four or more odd vertices no such trail exists, because passing through a vertex consumes two edges, so odd vertices can only be endpoints. The famous Königsberg bridges puzzle was exactly this test.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ابدأ من رأس فردي لو فيه اتنين — البداية من رأس زوجي هتخليك تقف قبل ما تخلص.',
    en: '<b>Try this:</b> start at an odd vertex when there are two: starting at an even one strands you before the end.'
  },
  schematic: false,
  source: { label: 'Eulerian path', url: 'https://en.wikipedia.org/wiki/Eulerian_path' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    // رسم بسيط: 5 رؤوس، حواف محددة. الرأس 0 و4 فرديان.
    var N = 5;
    // رسمان: الأول برأسين فرديين (مسار ممكن)، والتاني بأربعة (مستحيل).
    var GRAPHS = [
      [{ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 0, b: 2 }],
      [{ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 3, b: 4 }, { a: 0, b: 2 }, { a: 1, b: 3 }]
    ];
    var gsel = 0;
    var edges = GRAPHS[0].slice();
    var used = edges.map(function () { return false; });
    var at = -1;
    var trail = [];
    var stuck = false;
    var handles = [];

    var mUsed = api.metric({ label: { ar: 'حواف مستخدمة', en: 'Edges used' } });
    var mOdd = api.metric({ label: { ar: 'رؤوس فردية', en: 'Odd vertices' } });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'المخطط', en: 'Graph' },
      options: [
        { value: 0, label: api.t('رأسان فرديان', 'two odd') },
        { value: 1, label: api.t('أربعة', 'four odd') }
      ],
      value: gsel,
      onchange: function (v) {
        gsel = v;
        edges = GRAPHS[v].slice();
        used = edges.map(function () { return false; });
        at = -1; trail = []; stuck = false;
        draw(); say();
      }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ابدأ من جديد', en: 'Start over' },
      onclick: function () { used = edges.map(function () { return false; }); at = -1; trail = []; stuck = false; draw(); say(); }
    });

    function degs() {
      var d = [];
      for (var i = 0; i < N; i++) d.push(0);
      edges.forEach(function (e) { d[e.a]++; d[e.b]++; });
      return d;
    }

    function positions(w, h) {
      var R = Math.min(w * 0.3, h * 0.34);
      var cx = w / 2, cy = h / 2 + 4;
      var out = [];
      for (var i = 0; i < N; i++) {
        var a = -Math.PI / 2 + (i / N) * Math.PI * 2;
        out.push({ x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
      }
      return out;
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var P = positions(w, h);
      var d = degs();

      // الحواف: المستخدمة رمادية، المتاحة من الرأس الحالي مضيئة
      edges.forEach(function (e, i) {
        var available = at >= 0 && !used[i] && (e.a === at || e.b === at) && !stuck;
        ctx.save();
        ctx.strokeStyle = used[i] ? 'rgba(91,217,122,0.9)' : available ? '#f7b23f' : 'rgba(147,166,192,0.45)';
        ctx.lineWidth = used[i] ? 3.4 : available ? 3.2 : 2;
        ctx.beginPath(); ctx.moveTo(P[e.a].x, P[e.a].y); ctx.lineTo(P[e.b].x, P[e.b].y); ctx.stroke();
        ctx.restore();
        // مقبض منتصف الحافة
        var mx = (P[e.a].x + P[e.b].x) / 2, my = (P[e.a].y + P[e.b].y) / 2;
        handles.push({ id: 'e' + i, x: mx, y: my, r: 18 });
        if (available) LAB.dot(ctx, mx, my, { r: 7, fill: '#f7b23f' });
      });

      P.forEach(function (p, i) {
        var odd = d[i] % 2 === 1;
        LAB.dot(ctx, p.x, p.y, { r: i === at ? 24 : 19, fill: odd ? '#f7b23f' : '#37d6c2' });
        LAB.label(ctx, 'v' + (i + 1), p.x, p.y - 30, { size: 11, color: odd ? '#f7b23f' : '#93a6c0', mono: true });
        handles.push({ id: 'v' + i, x: p.x, y: p.y, r: 25 });
      });

      var done = used.filter(Boolean).length;
      LAB.label(ctx, 'used ' + done + ' / ' + edges.length + (trail.length ? '   trail: ' + trail.join('→') : ''),
        w / 2, h - 18, { size: 12.5, color: '#eaf1fa', mono: true, weight: '700' });

      mUsed.set(done + ' / ' + edges.length);
      mOdd.set(String(d.filter(function (x) { return x % 2 === 1; }).length));
      mState.set(stuck ? api.t('مقفول', 'stuck') : done === edges.length ? api.t('اكتمل', 'complete') : api.t('ماشي', 'walking'));
      note.set(stuck
        ? api.t('وقفت في ' + LAB.E('v' + (at + 1)) + ' ومفيش حافة متاحة. اضغط «ابدأ من جديد» وجرّب بداية تانية.', 'You are stranded at ' + LAB.E('v' + (at + 1)) + ' with no unused edge. Press start over and try another beginning.')
        : api.t('الحواف الصفراء هي المتاحة من موقعك الحالي. اضغطها لتمشي.', 'The amber edges are the ones available from where you are; click one to walk it.'));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onDown: function (id) {
        if (stuck) return;
        if (id.charAt(0) === 'v') {
          var i = Number(id.slice(1));
          if (at < 0 || used.filter(Boolean).length === 0) { at = i; trail = ['v' + (i + 1)]; }
          return draw(), say();
        }
        var ei = Number(id.slice(1));
        var e = edges[ei];
        if (used[ei] || at < 0) return;
        if (e.a !== at && e.b !== at) return;
        used[ei] = true;
        at = (e.a === at) ? e.b : e.a;
        trail.push('v' + (at + 1));
        // هل فيه حافة متاحة من الموقع الجديد؟
        var any = edges.some(function (x, k) { return !used[k] && (x.a === at || x.b === at); });
        if (!any && used.filter(Boolean).length < edges.length) stuck = true;
        draw(); say();
      }
    });

    function oddNames() {
      var d = degs(), out = [];
      d.forEach(function (x, i) { if (x % 2 === 1) out.push('v' + (i + 1)); });
      return out.join(', ');
    }

    function say() {
      var d = degs();
      var odd = d.filter(function (x) { return x % 2 === 1; }).length;
      var done = used.filter(Boolean).length;
      api.setTakeaway(api.t(
        odd === 0
          ? 'عدد الرؤوس الفردية صفر، فالجولة الدائرية ممكنة بشرط البداية من أي رأس والرجوع إليه.'
          : odd === 2
            ? 'فيه رأسين فرديين (' + LAB.E(oddNames()) + ')، فالمسار ممكن لو بدأت من واحد منهم وانتهيت في التاني. لو بدأت من رأس زوجي هتتقفل قبل الآخر.'
            : 'عدد الرؤوس الفردية ' + LAB.E(String(odd)) + ' — مسار أويلر مستحيل هنا، لأن كل مرور بيمس حافتين فالفردي لازم يكون طرف.',
        odd === 0
          ? 'There are no odd vertices, so a closed circuit is possible provided you start and finish at the same vertex.'
          : odd === 2
            ? 'There are two odd vertices, so the trail exists if you start at one of them (' + LAB.E('v1') + ' or ' + LAB.E('v5') + ') and finish at the other; starting elsewhere strands you early.'
            : 'There are ' + LAB.E(String(odd)) + ' odd vertices, so no Euler trail exists: each pass consumes two edges, so odd vertices can only be endpoints.'
      ) + (done === edges.length ? api.t(' خلصت كل الحواف — ده مسار أويلر كامل.', ' You have used every edge: a complete Euler trail.') : ''));
    }

    st.paint(draw);
    draw(); say();
  }
});
