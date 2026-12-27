LAB.define({
  id: 'linear-system', num: 77, category: 'matrices',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17L21 7M3 7l18 10"/></svg>',
  title: { ar: 'حل منظومة معادلتين: نقطة التقاطع', en: 'Solving a 2×2 system: the crossing point' },
  subtitle: { ar: 'كل معادلة خط، والحل هو نقطة تقاطعهما', en: 'Each equation is a line; the solution is where they cross' },
  card: {
    ar: 'حرّك ميل كل خط وثابته. لو الخطين توازوا مفيش حل، ولو انطبقوا فيه ما لا نهاية.',
    en: 'Change each line’s slope and intercept. Parallel lines give no solution; coincident lines give infinitely many.'
  },
  fact: {
    ar: 'المنظومة ' + LAB.E('a₁x + b₁y = c₁') + ' و' + LAB.E('a₂x + b₂y = c₂') + ' هي تقاطع خطين. الطريقة الجبرية: ' + LAB.E('x = (c₁b₂ − c₂b₁) / D') + ' و' + LAB.E('y = (a₁c₂ − a₂c₁) / D') + ' حيث ' + LAB.E('D = a₁b₂ − a₂b₁') + '. لو ' + LAB.E('D = 0') + ' الخطين متوازيان (أو منطبقان) — مفيش حل وحيد. فالمحدد مش تفصيلة حسابية، هو اللي بيقول لك هل فيه حل أصلًا.',
    en: 'The system ' + LAB.E('a₁x + b₁y = c₁') + ', ' + LAB.E('a₂x + b₂y = c₂') + ' is the crossing of two lines. Algebraically ' + LAB.E('x = (c₁b₂ − c₂b₁) / D') + ' and ' + LAB.E('y = (a₁c₂ − a₂c₁) / D') + ' with ' + LAB.E('D = a₁b₂ − a₂b₁') + '. When ' + LAB.E('D = 0') + ' the lines are parallel (or identical) and there is no unique solution. The determinant is not bookkeeping: it decides whether a solution exists at all.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الميلين متساويين — الخطين بيتوازوا والتقاطع بيختفي.',
    en: '<b>Try this:</b> give both lines the same slope: they become parallel and the crossing disappears.'
  },
  schematic: false,
  source: { label: 'System of linear equations', url: 'https://en.wikipedia.org/wiki/System_of_linear_equations' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var m1 = 1, k1 = 1;      // y = m1 x + k1
    var m2 = -1, k2 = 3;
    var handles = [];

    var mSol = api.metric({ label: { ar: 'الحل', en: 'Solution' } });
    var mDet = api.metric({ label: { ar: 'المحدد D', en: 'Determinant D' } });
    var mKind = api.metric({ label: { ar: 'عدد الحلول', en: 'Solutions' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'ميل الخط الأول', en: 'Slope of line 1' }, min: -3, max: 3, step: 0.5, value: m1,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { m1 = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'ميل الخط التاني', en: 'Slope of line 2' }, min: -3, max: 3, step: 0.5, value: m2,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { m2 = v; draw(); say(); }
    });

    function grid() {
      return LAB.grid(st, { xmin: -5, xmax: 5, ymin: -5, ymax: 6, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 10, ticksY: 11 });

      LAB.curve(g, function (x) { return m1 * x + k1; }, { color: '#37d6c2', width: 2.6 });
      LAB.curve(g, function (x) { return m2 * x + k2; }, { color: '#f7b23f', width: 2.6 });

      var D = m1 - m2;
      if (Math.abs(D) > 1e-9) {
        var xs = (k2 - k1) / D;
        var ys = m1 * xs + k1;
        LAB.dot(ctx, g.X(xs), g.Y(ys), { r: 8, fill: '#9a8cf8' });
        LAB.label(ctx, '(' + xs.toFixed(2) + ', ' + ys.toFixed(2) + ')', g.X(xs) + 54, g.Y(ys) - 18,
          { size: 12.5, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.8)' });
        mSol.set('(' + LAB.nice(xs, 2) + ', ' + LAB.nice(ys, 2) + ')');
        mKind.set('1');
      } else {
        mSol.set('—');
        mKind.set(Math.abs(k1 - k2) < 1e-9 ? '∞' : '0');
        LAB.label(ctx, Math.abs(k1 - k2) < 1e-9 ? 'same line: infinite solutions' : 'parallel: no solution',
          w / 2, h * 0.2, { size: 13, color: '#ff7d90', mono: true, weight: '800', bg: 'rgba(4,10,18,0.8)' });
      }

      LAB.label(ctx, 'y = ' + m1.toFixed(1) + 'x + ' + k1 + '     y = ' + m2.toFixed(1) + 'x + ' + k2,
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true });

      handles = [
        { id: 'k1', x: g.X(0), y: g.Y(k1), r: 24 },
        { id: 'k2', x: g.X(0), y: g.Y(k2), r: 24 }
      ];

      mDet.set(D.toFixed(2));
      note.set(api.t(
        'المعادلتان في الصورة ' + LAB.E('x − y = ' + (-k1)) + ' نمطية: الحد ' + LAB.E('D = m₁ − m₂') + ' هو محدد المعاملات.',
        'In standard form the two equations read ' + LAB.E('x − y = ' + (-k1)) + '; the quantity ' + LAB.E('D = m₁ − m₂') + ' is the determinant of the coefficients.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var kk = Math.max(-4, Math.min(5, Math.round(g.iy(p.y))));
        if (id === 'k1') k1 = kk; else k2 = kk;
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var D = m1 - m2;
      if (Math.abs(D) < 1e-9) {
        api.setTakeaway(api.t(
          'الميلان متساويان فالمحدد صفر: ' + (Math.abs(k1 - k2) < 1e-9 ? 'الخطان منطبقان — كل نقطة عليهما حل.' : 'الخطان متوازيان — مفيش حل.'),
          'Equal slopes give a zero determinant: ' + (Math.abs(k1 - k2) < 1e-9 ? 'the lines coincide, so every point on them solves it.' : 'the lines are parallel, so there is no solution.')
        ));
      } else {
        var xs = (k2 - k1) / D, ys = m1 * xs + k1;
        api.setTakeaway(api.t(
          'الحل الوحيد ' + LAB.E('(' + LAB.nice(xs, 2) + ', ' + LAB.nice(ys, 2) + ')') + ' لأن المحدد ' + LAB.E(D.toFixed(2)) + ' غير صفري. جرّب تقرّب الميلين من بعض: نقطة التقاطع بتهرب لبعيد، ولما يتساووا بتختفي.',
          'The unique solution is ' + LAB.E('(' + LAB.nice(xs, 2) + ', ' + LAB.nice(ys, 2) + ')') + ' because the determinant ' + LAB.E(D.toFixed(2)) + ' is nonzero. Bring the slopes together: the crossing races away, and when they meet it vanishes.'
        ));
      }
    }

    st.paint(draw);
    draw(); say();
  }
});
