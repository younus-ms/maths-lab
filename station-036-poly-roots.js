LAB.define({
  id: 'poly-roots', num: 36, category: 'polynomials',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 19c6 0 5-14 9-14s3 14 9 14"/><path d="M4 19h16"/></svg>',
  title: { ar: 'جذور كثير الحدود: وين بيقطع المحور', en: 'Roots of a polynomial: where it cuts the axis' },
  subtitle: { ar: 'الجذر = عامل', en: 'A root is a factor' },
  card: {
    ar: 'اسحب الجذور على المحور وشوف المنحنى بيتشكّل. كل جذر معناه عامل ' + LAB.E('(x − r)') + ' في التحليل.',
    en: 'Drag the roots along the axis and watch the curve form. Every root is a factor ' + LAB.E('(x − r)') + '.'
  },
  fact: {
    ar: 'لو ' + LAB.E('p(r) = 0') + ' فـ' + LAB.E('(x − r)') + ' عامل في ' + LAB.E('p') + '. فكثير حدود من درجة ' + LAB.E('3') + ' بجذور ' + LAB.E('r₁, r₂, r₃') + ' بيتكتب ' + LAB.E('a(x − r₁)(x − r₂)(x − r₃)') + '. وعدد الجذور الحقيقية ما يزيدش عن الدرجة، لكنه ممكن يقل (الجذور الباقية مركبة). ومجموع الجذور = ' + LAB.E('−b/a') + '، وحاصل ضربهم = ' + LAB.E('−d/a') + ' في التكعيبي.',
    en: 'If ' + LAB.E('p(r) = 0') + ' then ' + LAB.E('(x − r)') + ' is a factor of ' + LAB.E('p') + '. A cubic with roots ' + LAB.E('r₁, r₂, r₃') + ' is ' + LAB.E('a(x − r₁)(x − r₂)(x − r₃)') + '. The number of real roots never exceeds the degree, but it can be fewer (the rest are complex). The roots sum to ' + LAB.E('−b/a') + ' and, for a cubic, multiply to ' + LAB.E('−d/a') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حط جذرين على نفس المكان — المنحنى بيلمس المحور بدل ما يقطعه (جذر مكرر).',
    en: '<b>Try this:</b> put two roots in the same place: the curve touches the axis instead of crossing (a repeated root).'
  },
  schematic: false,
  source: { label: 'Roots of a polynomial; factor theorem', url: 'https://en.wikipedia.org/wiki/Polynomial' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var r = [-3, 1, 3];
    var handles = [], g;

    var mR = api.metric({ label: { ar: 'الجذور', en: 'Roots' } });
    var mF = api.metric({ label: { ar: 'التحليل', en: 'Factorised' } });
    var mV = api.metric({ label: { ar: 'p(0)', en: 'p(0)' } });
    var note = api.ui.note(api.panel, '');

    function p(x) {
      var v = 0.3;
      for (var i = 0; i < r.length; i++) v *= (x - r[i]);
      return v;
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -6, xmax: 6, ymin: -8, ymax: 8, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 6, ticksY: 6 });
      LAB.curve(g, p, { color: '#37d6c2', width: 2.8 });

      // الجذور على المحور
      handles = [];
      r.forEach(function (rv, i) {
        LAB.dot(ctx, g.X(rv), g.Y(0), { r: 8, fill: '#f7b23f' });
        LAB.label(ctx, String(rv), g.X(rv), g.Y(0) - 20, { size: 11, color: '#f7b23f', mono: true, weight: '800' });
        handles.push({ id: i, x: g.X(rv), y: g.Y(0), r: 24 });
      });

      // التحليل
      var fac = '0.3(x ' + r.map(function (v) { return (v >= 0 ? '− ' + v : '+ ' + (-v)); }).join(')(x ') + ')';
      LAB.label(ctx, fac, w / 2, h - 18, { size: 12.5, color: '#eaf1fa', mono: true });

      mR.set(r.slice().sort(function (a, b) { return a - b; }).join(' , '));
      mF.set('3');
      mV.set((+p(0).toFixed(2)).toString());
      note.set(api.t(
        'p(x) = 0.3·(x−r₁)(x−r₂)(x−r₃) — كل جذر بيصفّر حدًّا واحدًا.',
        'p(x) = 0.3·(x−r₁)(x−r₂)(x−r₃) — each root zeroes exactly one factor.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, pt) {
        if (!g) return;
        r[id] = Math.max(-5, Math.min(5, Math.round(g.ix(pt.x) * 2) / 2));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var dup = r.some(function (v, i) { return r.indexOf(v) !== i; });
      api.setTakeaway(api.t(
        'الجذور ' + LAB.E(r.join(' , ')) + '، وكل واحد معناه عامل ' + LAB.E('(x − r)') + '. ' +
        (dup ? 'فيه جذرين على نفس المكان، فالمنحنى بيلمس المحور هناك بدل ما يقطعه.' : 'المنحنى بيقطع المحور عند كل جذر.'),
        'The roots are ' + LAB.E(r.join(' , ')) + ' and each one is a factor ' + LAB.E('(x − r)') + '. ' +
        (dup ? 'Two roots share a place, so the curve touches the axis there instead of crossing.' : 'The curve crosses the axis at each root.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
