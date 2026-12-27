LAB.define({
  id: 'arithmetic-seq', num: 42, category: 'logs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="5" cy="16" r="1.8"/><circle cx="10" cy="13" r="1.8"/><circle cx="15" cy="10" r="1.8"/><circle cx="20" cy="7" r="1.8"/></svg>',
  title: { ar: 'المتتابعة الحسابية: نفس الخطوة كل مرة', en: 'Arithmetic sequence: the same step every time' },
  subtitle: { ar: 'aₙ = a₁ + (n−1)d', en: 'aₙ = a₁ + (n−1)d' },
  card: {
    ar: 'اسحب الفرق d وشوف الحدود بتبعد بانتظام. الفرق الثابت هو اللي بيخليها حسابية.',
    en: 'Drag the difference d and watch the terms spread evenly. A constant difference is what makes the sequence arithmetic.'
  },
  fact: {
    ar: 'المتتابعة الحسابية بتزيد بنفس المقدار كل مرة: ' + LAB.E('aₙ = a₁ + (n − 1)d') + '. فـ' + LAB.E('3, 7, 11, 15') + ' فرقها ' + LAB.E('4') + '. والمجموع ' + LAB.E('Sₙ = n(a₁ + aₙ)/2') + ' — متوسط الحد الأول والأخير مضروب في العدد. الفرق الثابت معناه إن الرسم خط مستقيم، وده اللي بيفرّقها عن الهندسية اللي بتضرب.',
    en: 'An arithmetic sequence grows by the same amount each time: ' + LAB.E('aₙ = a₁ + (n − 1)d') + '. So ' + LAB.E('3, 7, 11, 15') + ' has difference ' + LAB.E('4') + '. The sum is ' + LAB.E('Sₙ = n(a₁ + aₙ)/2') + ', the average of the first and last terms times the count. A constant difference means a straight line, which separates it from a geometric sequence that multiplies.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي d = ' + LAB.E('0') + ' — كل الحدود متساوية. وخلّي d سالب — المتتابعة نازلة.',
    en: '<b>Try this:</b> set d = ' + LAB.E('0') + ' and every term is equal; set d negative and the sequence falls.'
  },
  schematic: false,
  source: { label: 'Arithmetic progression', url: 'https://en.wikipedia.org/wiki/Arithmetic_progression' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var a1 = 3, d = 4, N = 8;
    var handles = [], g;

    var mT = api.metric({ label: { ar: 'الحد العاشر', en: '10th term' } });
    var mS = api.metric({ label: { ar: 'مجموع 8 حدود', en: 'Sum of 8' } });
    var mD = api.metric({ label: { ar: 'الفرق d', en: 'Difference d' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الفرق d', en: 'Difference d' }, min: -5, max: 8, step: 1, value: d,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { d = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الحد الأول a₁', en: 'First term a₁' }, min: -5, max: 10, step: 1, value: a1,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { a1 = v; draw(); say(); }
    });

    function term(n) { return a1 + (n - 1) * d; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var lo = Math.min(0, a1, term(N)) - 3, hi = Math.max(0, a1, term(N)) + 3;
      g = LAB.grid(st, { xmin: 0, xmax: N + 1, ymin: lo, ymax: hi, pad: { l: 40, r: 22, t: 16, b: 28 } });
      g.clear(); g.axes({ ticks: N, ticksY: 5 });

      // نقاط الحدود وخط واصل بينها
      var pts = [];
      for (var n = 1; n <= N; n++) pts.push({ x: g.X(n), y: g.Y(term(n)) });
      LAB.poly(ctx, pts, { stroke: 'rgba(55,214,194,0.7)', width: 2, close: false });
      for (var i = 0; i < N; i++) {
        LAB.dot(ctx, pts[i].x, pts[i].y, { r: 6, fill: '#37d6c2' });
        LAB.label(ctx, String(term(i + 1)), pts[i].x, pts[i].y - 14, { size: 10, color: '#93a6c0', mono: true });
      }

      // أسهم الفرق بين حدين متتاليين
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.7)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(g.X(1), g.Y(term(1)));
      ctx.lineTo(g.X(2), g.Y(term(1)));
      ctx.lineTo(g.X(2), g.Y(term(2)));
      ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'd = ' + d, g.X(1.5), g.Y(term(1)) + 16, { size: 10.5, color: '#f7b23f', mono: true });

      handles = [{ id: 'd', x: g.X(2), y: g.Y(term(2)), r: 24 }];

      var s8 = 8 * (term(1) + term(8)) / 2;
      LAB.label(ctx, 'aₙ = ' + a1 + ' + (n−1)·' + d, w / 2, h - 20, { size: 13, color: '#eaf1fa', mono: true });

      mT.set(String(term(10)));
      mS.set(String(s8));
      mD.set(String(d));
      note.set(api.t(
        'S₈ = 8×(' + term(1) + ' + ' + term(8) + ')/2 = ' + s8,
        'S₈ = 8×(' + term(1) + ' + ' + term(8) + ')/2 = ' + s8
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        d = Math.max(-5, Math.min(8, Math.round(g.iy(p.y) - a1)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'الفرق ' + LAB.E('d = ' + d) + ': كل حد بيزيد ' + LAB.E(String(d)) + ' عن اللي قبله، فالحد العاشر ' + LAB.E('a₁ + 9d = ' + term(10)) + '. الرسم خط مستقيم لأن الزيادة ثابتة.',
        'Difference ' + LAB.E('d = ' + d) + ': each term is ' + LAB.E(String(d)) + ' more than the one before, so the tenth is ' + LAB.E('a₁ + 9d = ' + term(10)) + '. The graph is a straight line because the step is constant.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
