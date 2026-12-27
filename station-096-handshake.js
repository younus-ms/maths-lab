LAB.define({
  id: 'handshake', num: 96, category: 'graphs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="18" r="2"/><path d="M8 7h8M7 9l4 7M17 9l-4 7"/></svg>',
  title: { ar: 'المخططات: مجموع الدرجات = ضعف الحواف', en: 'Graphs: degrees sum to twice the edges' },
  subtitle: { ar: 'مصافحة: كل حافة تُحسب مرتين', en: 'Handshake lemma: every edge counts twice' },
  card: {
    ar: 'اضغط رأسين لتوصيلهما بحافة، وشوف مجموع الدرجات بيزيد اتنين كل مرة — ومجموع الدرجات دايمًا زوجي.',
    en: 'Click two vertices to connect them and watch the degree sum rise by two each time: it is always even.'
  },
  fact: {
    ar: 'درجة الرأس ' + LAB.E('deg v') + ' هي عدد الحواف الموصولة به، ومجموع الدرجات ' + LAB.E('Σ deg v = 2|E|') + ' لأن كل حافة لها طرفان فتُحسب مرتين (مبدأ المصافحة). ونتيجة مباشرة: عدد الرؤوس ذات الدرجة الفردية لازم يكون زوجيًا — مفيش مخطط بثلاث رؤوس درجاتها فردية، وده يفسّر جزءًا من شرط مسار أويلر.',
    en: 'The degree ' + LAB.E('deg v') + ' of a vertex is how many edges touch it, and ' + LAB.E('Σ deg v = 2|E|') + ' because each edge has two ends and is counted twice (the handshake lemma). One immediate consequence: the number of odd-degree vertices must be even, so no graph has exactly three odd vertices, which explains part of the condition for an Euler trail.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> وصّل كل الرؤوس ببعض — عدد الدرجات الفردية لازم يفضل زوجي.',
    en: '<b>Try this:</b> connect every pair and check that the count of odd degrees stays even.'
  },
  schematic: false,
  source: { label: 'Handshaking lemma', url: 'https://en.wikipedia.org/wiki/Handshaking_lemma' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var N = 5;
    var edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]];
    var picked = -1;
    var handles = [];

    var mSum = api.metric({ label: { ar: 'مجموع الدرجات', en: 'Degree sum' } });
    var mE = api.metric({ label: { ar: 'عدد الحواف', en: 'Edges' } });
    var mOdd = api.metric({ label: { ar: 'رؤوس فردية', en: 'Odd vertices' } });
    var note = api.ui.note(api.panel, '');

    function degs() {
      var d = [];
      for (var i = 0; i < N; i++) d.push(0);
      edges.forEach(function (e) { d[e[0]]++; d[e[1]]++; });
      return d;
    }
    function hasEdge(a, b) {
      return edges.some(function (e) { return (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a); });
    }

    function positions(w, h) {
      var R = Math.min(w * 0.3, h * 0.36);
      var cx = w / 2, cy = h / 2 + 6;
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

      edges.forEach(function (e) {
        ctx.save();
        ctx.strokeStyle = 'rgba(154,140,248,0.85)'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(P[e[0]].x, P[e[0]].y); ctx.lineTo(P[e[1]].x, P[e[1]].y); ctx.stroke();
        ctx.restore();
      });

      P.forEach(function (p, i) {
        var odd = d[i] % 2 === 1;
        LAB.dot(ctx, p.x, p.y, { r: i === picked ? 24 : 20, fill: odd ? '#f7b23f' : '#37d6c2' });
        LAB.label(ctx, String(d[i]), p.x, p.y + 1, { size: 14, color: '#04121a', mono: true, weight: '800' });
        LAB.label(ctx, 'v' + (i + 1), p.x, p.y - 32, { size: 11, color: odd ? '#f7b23f' : '#93a6c0', mono: true });
      });

      handles = P.map(function (p, i) { return { id: String(i), x: p.x, y: p.y, r: 26 }; });

      LAB.label(ctx, 'Σ deg = ' + d.join(' + ') + ' = ' + d.reduce(function (a, b) { return a + b; }, 0) + ' = 2 × ' + edges.length,
        w / 2, h - 18, { size: 13, color: '#eaf1fa', mono: true, weight: '800' });

      mSum.set(String(d.reduce(function (a, b) { return a + b; }, 0)));
      mE.set(String(edges.length));
      mOdd.set(String(d.filter(function (x) { return x % 2 === 1; }).length));
      note.set(picked < 0
        ? api.t('اضغط رأسًا أولًا ثم رأسًا تانيًا لتوصيلهما أو فصل الحافة بينهما.', 'Click one vertex, then another, to connect or disconnect them.')
        : api.t('اخترت ' + LAB.E('v' + (picked + 1)) + ' — اضغط رأسًا آخر.', 'You picked ' + LAB.E('v' + (picked + 1)) + ': now click another vertex.'));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onDown: function (id) {
        var i = Number(id);
        if (picked < 0) { picked = i; }
        else if (picked === i) { picked = -1; }
        else {
          if (hasEdge(picked, i)) {
            edges = edges.filter(function (e) {
              return !((e[0] === picked && e[1] === i) || (e[0] === i && e[1] === picked));
            });
          } else {
            edges.push([picked, i]);
          }
          picked = -1;
        }
        draw(); say();
      }
    });

    function say() {
      var d = degs();
      var sum = d.reduce(function (a, b) { return a + b; }, 0);
      var odd = d.filter(function (x) { return x % 2 === 1; }).length;
      api.setTakeaway(api.t(
        'مجموع الدرجات ' + LAB.E(String(sum)) + ' وعدد الحواف ' + LAB.E(String(edges.length)) + ' — دايمًا ' + LAB.E('Σ = 2|E|') + '. والرؤوس الفردية ' + LAB.E(String(odd)) + '، وهو عدد زوجي مهما وصّلت: كل حافة بتزيد درجة رأسين، فالفردي بيظهر في أزواج.',
        'The degree sum is ' + LAB.E(String(sum)) + ' with ' + LAB.E(String(edges.length)) + ' edges: always ' + LAB.E('Σ = 2|E|') + '. Odd-degree vertices: ' + LAB.E(String(odd)) + ', always even, because every edge raises two degrees and odd values appear in pairs.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
