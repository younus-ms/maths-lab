LAB.define({
  id: 'system-two-lines', num: 26, category: 'equations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20L20 4"/><path d="M4 6l16 14"/></svg>',
  title: { ar: 'نظام معادلتين: نقطة تقاطع الخطين', en: 'Two equations, one point: where the lines cross' },
  subtitle: { ar: 'الحل المشترك', en: 'The shared solution' },
  card: {
    ar: 'اسحب الخطين. نقطة تقاطعهم هي الحل الوحيد اللي بيرضي المعادلتين مع بعض.',
    en: 'Drag the two lines. Their crossing point is the one pair that satisfies both equations at once.'
  },
  fact: {
    ar: 'معادلتان خطيتان = خطان. الحل المشترك هو نقطة تقاطعهما، ولو الخطين متوازيين مفيش حل، ولو منطبقين فيه عدد لا نهائي. جبريًا: ' + LAB.E('y = m₁x + b₁') + ' و' + LAB.E('y = m₂x + b₂') + ' ← ' + LAB.E('x = (b₂ − b₁)/(m₁ − m₂)') + '. المقام بصفر لما ' + LAB.E('m₁ = m₂') + ' — وده بالظبط معنى التوازي.',
    en: 'Two linear equations are two lines. The shared solution is their intersection; parallel lines give none and coincident lines give infinitely many. Algebraically ' + LAB.E('y = m₁x + b₁') + ' and ' + LAB.E('y = m₂x + b₂') + ' give ' + LAB.E('x = (b₂ − b₁)/(m₁ − m₂)') + '. The denominator vanishes when ' + LAB.E('m₁ = m₂') + ', which is exactly what parallel means.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الميلين متساويين — الخطين بيتوازوا ومفيش حل. التقاطع بيختفي.',
    en: '<b>Try this:</b> make the two slopes equal. The lines become parallel, the crossing disappears, and the system has no solution.'
  },
  schematic: false,
  source: { label: 'System of linear equations', url: 'https://en.wikipedia.org/wiki/System_of_linear_equations' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var m1 = 1, b1 = 1, m2 = -1, b2 = 5;
    var handles = [], g;

    var mX = api.metric({ label: { ar: 'x', en: 'x' } });
    var mY = api.metric({ label: { ar: 'y', en: 'y' } });
    var mS = api.metric({ label: { ar: 'الحالة', en: 'System' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -8, xmax: 8, ymin: -6, ymax: 10, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 8, ticksY: 8 });

      function line(m, b, color) {
        LAB.curve(g, function (x) { return m * x + b; }, { color: color, width: 2.6 });
      }
      line(m1, b1, '#37d6c2');
      line(m2, b2, '#f7b23f');

      // نقطة التقاطع
      var den = m1 - m2;
      var hasSol = Math.abs(den) > 1e-9;
      var x = hasSol ? (b2 - b1) / den : NaN;
      var y = hasSol ? m1 * x + b1 : NaN;
      if (hasSol && x >= g.xmin && x <= g.xmax && y >= g.ymin && y <= g.ymax) {
        LAB.dot(ctx, g.X(x), g.Y(y), { r: 8, fill: '#5bd97a' });
        LAB.label(ctx, '(' + (+x.toFixed(2)) + ', ' + (+y.toFixed(2)) + ')', g.X(x), g.Y(y) - 18, {
          size: 12.5, color: '#5bd97a', mono: true, weight: '800', bg: 'rgba(4,10,18,0.75)'
        });
      } else if (!hasSol) {
        LAB.label(ctx, api.t('الخطان متوازيان — مفيش حل', 'the lines are parallel: no solution'), w / 2, h * 0.5, {
          size: 15, color: '#ef6472', weight: '800'
        });
      }

      // مقابض: ميل كل خط وتقاطعه
      handles = [
        { id: 'm1', x: g.X(4), y: g.Y(m1 * 4 + b1), r: 22 },
        { id: 'm2', x: g.X(-4), y: g.Y(m2 * -4 + b2), r: 22 },
        { id: 'b1', x: g.X(0), y: g.Y(b1), r: 18 },
        { id: 'b2', x: g.X(0), y: g.Y(b2), r: 18 }
      ];
      LAB.dot(ctx, handles[0].x, handles[0].y, { r: 6, fill: '#37d6c2' });
      LAB.dot(ctx, handles[1].x, handles[1].y, { r: 6, fill: '#f7b23f' });

      LAB.label(ctx, 'y = ' + m1 + 'x + ' + b1, g.X(-6.4), g.Y(9.2), { size: 12, color: '#37d6c2', mono: true, align: 'left' });
      LAB.label(ctx, 'y = ' + m2 + 'x + ' + b2, g.X(-6.4), g.Y(8.2), { size: 12, color: '#f7b23f', mono: true, align: 'left' });

      mX.set(hasSol ? (+x.toFixed(2)).toString() : '—');
      mY.set(hasSol ? (+y.toFixed(2)).toString() : '—');
      mS.set(api.t(hasSol ? 'حل واحد' : 'مفيش حل', hasSol ? 'one solution' : 'no solution'));
      mS.tone(hasSol ? '#5bd97a' : '#ef6472');
      note.set(api.t(
        hasSol ? LAB.E('x = (b₂ − b₁)/(m₁ − m₂) = ' + (+x.toFixed(3))) : LAB.E('m₁ = m₂ ← المقام صفر'),
        hasSol ? LAB.E('x = (b₂ − b₁)/(m₁ − m₂) = ' + (+x.toFixed(3))) : LAB.E('m₁ = m₂ → the denominator is zero')
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        if (id === 'm1') m1 = Math.max(-4, Math.min(4, Math.round((g.iy(p.y) - b1) / 4 * 2) / 2));
        else if (id === 'm2') m2 = Math.max(-4, Math.min(4, Math.round((g.iy(p.y) - b2) / -4 * 2) / 2));
        else if (id === 'b1') b1 = Math.max(-6, Math.min(9, Math.round(g.iy(p.y))));
        else b2 = Math.max(-6, Math.min(9, Math.round(g.iy(p.y))));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var den = m1 - m2;
      if (Math.abs(den) < 1e-9) {
        api.setTakeaway(api.t(
          'الميلين متساويين (' + LAB.E('m = ' + m1) + ') فالخطان متوازيان ومفيش نقطة مشتركة. جبريًا المقام ' + LAB.E('m₁ − m₂ = 0') + ' — ومفيش قسمة على صفر.',
          'The slopes are equal (' + LAB.E('m = ' + m1) + '), so the lines are parallel with no shared point. Algebraically ' + LAB.E('m₁ − m₂ = 0') + ', and division by zero is undefined.'
        ));
        return;
      }
      var x = (b2 - b1) / den, y = m1 * x + b1;
      api.setTakeaway(api.t(
        'التقاطع عند ' + LAB.E('(' + (+x.toFixed(2)) + ', ' + (+y.toFixed(2)) + ')') + ' — وده الحل الوحيد اللي بيرضي المعادلتين: عوّضه في التانية ' + LAB.E(m2 + '×' + (+x.toFixed(2)) + ' + ' + b2 + ' = ' + (+y.toFixed(2))),
        'The lines cross at ' + LAB.E('(' + (+x.toFixed(2)) + ', ' + (+y.toFixed(2)) + ')') + ', the only pair that satisfies both: check it in the second equation, ' + LAB.E(m2 + '×' + (+x.toFixed(2)) + ' + ' + b2 + ' = ' + (+y.toFixed(2)))
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
