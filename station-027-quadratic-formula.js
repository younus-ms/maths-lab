LAB.define({
  id: 'quadratic-formula', num: 27, category: 'equations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 19c5 0 5-14 9-14s4 14 9 14"/><path d="M4 15h16"/></svg>',
  title: { ar: 'الصيغة التربيعية: المميز بيقول لك كام جذر', en: 'The quadratic formula: the discriminant counts the roots' },
  subtitle: { ar: 'Δ = b² − 4ac', en: 'Δ = b² − 4ac' },
  card: {
    ar: 'اسحب رأس القطع المكافئ وغيّر الانحناء. شوف متى يقطع المحور مرتين، ومتى يلمسه، ومتى ما يقربلوش.',
    en: 'Drag the vertex and change the curvature. Watch when the parabola cuts the axis twice, touches it once, or misses it.'
  },
  fact: {
    ar: 'حلول ' + LAB.E('ax² + bx + c = 0') + ' هي ' + LAB.E('x = (−b ± √(b² − 4ac)) / 2a') + '. والمميز ' + LAB.E('Δ = b² − 4ac') + ' بيحدد العدد: ' + LAB.E('Δ > 0') + ' جذران حقيقيان، ' + LAB.E('Δ = 0') + ' جذر مكرر واحد، ' + LAB.E('Δ < 0') + ' مفيش جذر حقيقي. والرأس عند ' + LAB.E('x = −b/2a') + '. مثال: ' + LAB.E('x² − 5x + 6 = 0') + ' ← ' + LAB.E('Δ = 1') + ' ← ' + LAB.E('x = 2') + ' أو ' + LAB.E('x = 3') + '.',
    en: 'The solutions of ' + LAB.E('ax² + bx + c = 0') + ' are ' + LAB.E('x = (−b ± √(b² − 4ac)) / 2a') + '. The discriminant ' + LAB.E('Δ = b² − 4ac') + ' decides how many: ' + LAB.E('Δ > 0') + ' two real roots, ' + LAB.E('Δ = 0') + ' one repeated root, ' + LAB.E('Δ < 0') + ' no real root. The vertex sits at ' + LAB.E('x = −b/2a') + '. For example ' + LAB.E('x² − 5x + 6 = 0') + ' has ' + LAB.E('Δ = 1') + ' and roots ' + LAB.E('x = 2') + ', ' + LAB.E('x = 3') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = ' + LAB.E('1') + ' وc = ' + LAB.E('9') + ' وارفع b من ' + LAB.E('0') + ' لـ' + LAB.E('6') + ': Δ بيمر من سالب لصفر لموجب.',
    en: '<b>Try this:</b> set a = ' + LAB.E('1') + ' and c = ' + LAB.E('9') + ', then raise b from ' + LAB.E('0') + ' to ' + LAB.E('6') + ': Δ crosses from negative through zero to positive.'
  },
  schematic: false,
  source: { label: 'Quadratic equation; discriminant', url: 'https://en.wikipedia.org/wiki/Quadratic_formula' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = 1, b = -5, c = 6;
    var handles = [], g;

    var mD = api.metric({ label: { ar: 'المميز Δ', en: 'Discriminant Δ' } });
    var mR = api.metric({ label: { ar: 'الجذور', en: 'Roots' } });
    var mV = api.metric({ label: { ar: 'الرأس', en: 'Vertex' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'معامل الانحناء a', en: 'Curvature a' }, min: -2, max: 2, step: 1, value: a,
      format: function (v) { return v === 0 ? '0' : String(v); },
      oninput: function (v) { a = v === 0 ? 1 : v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الثابت c', en: 'Constant c' }, min: -8, max: 8, step: 1, value: c,
      format: function (v) { return LAB.iso(String(v)); },
      oninput: function (v) { c = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -6, xmax: 8, ymin: -10, ymax: 12, pad: { l: 36, r: 20, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 7, ticksY: 6 });

      LAB.curve(g, function (x) { return a * x * x + b * x + c; }, { color: '#37d6c2', width: 2.6 });

      var D = b * b - 4 * a * c;
      var vx = -b / (2 * a), vy = a * vx * vx + b * vx + c;

      // الرأس
      LAB.dot(ctx, g.X(vx), g.Y(vy), { r: 7, fill: '#f7b23f' });
      LAB.label(ctx, '(' + (+vx.toFixed(2)) + ', ' + (+vy.toFixed(2)) + ')', g.X(vx), g.Y(vy) - 16, {
        size: 11.5, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)'
      });

      // الجذور
      var roots = [];
      if (D > 0) {
        roots = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)];
      } else if (Math.abs(D) < 1e-9) {
        roots = [vx];
      }
      roots.forEach(function (r) {
        LAB.dot(ctx, g.X(r), g.Y(0), { r: 6, fill: '#5bd97a' });
        LAB.label(ctx, 'x = ' + (+r.toFixed(2)), g.X(r), g.Y(0) + 20, { size: 11, color: '#5bd97a', mono: true });
      });

      // مقبض الرأس: السحب أفقيًا يغيّر b، ورأسيًا يغيّر c
      handles = [{ id: 'v', x: g.X(vx), y: g.Y(vy), r: 26 }];

      // المعادلة والمميز
      var sign = function (v) { return (v >= 0 ? '+ ' : '− ') + Math.abs(v); };
      LAB.label(ctx, 'y = ' + (a === 1 ? '' : a === -1 ? '−' : a) + 'x² ' + sign(b) + 'x ' + sign(c),
        w / 2, h * 0.12, { size: 17, color: '#eaf1fa', mono: true, weight: '800' });
      var verdict = D > 1e-9 ? api.t('جذران حقيقيان', 'two real roots')
        : Math.abs(D) <= 1e-9 ? api.t('جذر مكرر واحد', 'one repeated root')
          : api.t('مفيش جذر حقيقي', 'no real root');
      LAB.label(ctx, 'Δ = ' + (+D.toFixed(2)) + '  ·  ' + verdict, w / 2, h - 20, {
        size: 14, color: D > 0 ? '#5bd97a' : Math.abs(D) <= 1e-9 ? '#f7b23f' : '#ef6472', mono: false, weight: '700'
      });

      mD.set((+D.toFixed(2)).toString());
      mD.tone(D > 0 ? '#5bd97a' : Math.abs(D) <= 1e-9 ? '#f7b23f' : '#ef6472');
      mR.set(D > 0 ? roots.map(function (r) { return +r.toFixed(2); }).join(' , ')
        : Math.abs(D) <= 1e-9 ? (+vx.toFixed(2)).toString() : '—');
      mV.set('(' + (+vx.toFixed(2)) + ', ' + (+vy.toFixed(2)) + ')');
      note.set(api.t(
        LAB.E('Δ = b² − 4ac = ' + (b * b) + ' − ' + (4 * a * c) + ' = ' + (+D.toFixed(2))),
        LAB.E('Δ = b² − 4ac = ' + (b * b) + ' − ' + (4 * a * c) + ' = ' + (+D.toFixed(2)))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        var vx = g.ix(p.x), vy = g.iy(p.y);
        // الرأس عند −b/2a ← b = −2a·vx ؛ و c من قيمة الرأس: vy = c − a·vx²
        b = Math.round(-2 * a * vx);
        c = Math.round(vy + a * vx * vx);
        b = Math.max(-12, Math.min(12, b));
        c = Math.max(-8, Math.min(8, c));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var D = b * b - 4 * a * c;
      if (D > 1e-9) {
        var r1 = (-b - Math.sqrt(D)) / (2 * a), r2 = (-b + Math.sqrt(D)) / (2 * a);
        api.setTakeaway(api.t(
          LAB.E('Δ = ' + (+D.toFixed(2)) + ' > 0') + ' فالجذرين ' + LAB.E('x = ' + (+r1.toFixed(2))) + ' و' + LAB.E('x = ' + (+r2.toFixed(2))) + ' — والقطع بيقطع المحور مرتين.',
          LAB.E('Δ = ' + (+D.toFixed(2)) + ' > 0') + ', so the roots are ' + LAB.E('x = ' + (+r1.toFixed(2))) + ' and ' + LAB.E('x = ' + (+r2.toFixed(2))) + ', and the parabola cuts the axis twice.'
        ));
      } else if (Math.abs(D) <= 1e-9) {
        api.setTakeaway(api.t(
          LAB.E('Δ = 0') + ' فالجذر واحد مكرر عند ' + LAB.E('x = ' + (+(-b / (2 * a)).toFixed(2))) + ' — القطع بيلمس المحور عند الرأس بالظبط.',
          LAB.E('Δ = 0') + ', so there is one repeated root at ' + LAB.E('x = ' + (+(-b / (2 * a)).toFixed(2))) + ': the parabola touches the axis exactly at the vertex.'
        ));
      } else {
        api.setTakeaway(api.t(
          LAB.E('Δ = ' + (+D.toFixed(2)) + ' < 0') + ' فمفيش جذر حقيقي: القطع كله فوق المحور (أو كله تحته) وما بيقطعوش.',
          LAB.E('Δ = ' + (+D.toFixed(2)) + ' < 0') + ', so there is no real root: the parabola stays entirely above (or below) the axis.'
        ));
      }
    }

    st.paint(draw);
    draw(); say();
  }
});
