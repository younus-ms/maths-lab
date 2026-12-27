LAB.define({
  id: 'inverse-function', num: 32, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20L20 4"/><path d="M8 16l4-8 4 8"/></svg>',
  title: { ar: 'الدالة العكسية: انعكاس حول y = x', en: 'The inverse function: a mirror about y = x' },
  subtitle: { ar: 'العكس بيرجّع المدخل', en: 'The inverse undoes the function' },
  card: {
    ar: 'اسحب النقطة على المنحنى وشوف صورتها على الانعكاس. العكس بياخد المخرج ويرجّعه مدخل.',
    en: 'Drag the point on the curve and watch its mirror image. The inverse takes the output and hands back the input.'
  },
  fact: {
    ar: 'الدالة العكسية ' + LAB.E('f⁻¹') + ' بترجّع اللي عملته ' + LAB.E('f') + ': ' + LAB.E('f⁻¹(f(x)) = x') + '. ورسمها هو انعكاس رسم ' + LAB.E('f') + ' حول الخط ' + LAB.E('y = x') + '. عند ' + LAB.E('f(x) = 2x + 1') + ' العكس ' + LAB.E('f⁻¹(y) = (y − 1)/2') + '. ولازم ' + LAB.E('f') + ' تكون واحد-لواحد، وإلا العكس مش دالة (مثال: ' + LAB.E('x²') + ' مش واحد-لواحد على كل الأعداد).',
    en: 'The inverse ' + LAB.E('f⁻¹') + ' undoes ' + LAB.E('f') + ': ' + LAB.E('f⁻¹(f(x)) = x') + '. Its graph is the reflection of ' + LAB.E('f') + ' about ' + LAB.E('y = x') + '. For ' + LAB.E('f(x) = 2x + 1') + ' the inverse is ' + LAB.E('f⁻¹(y) = (y − 1)/2') + '. And ' + LAB.E('f') + ' must be one-to-one, or the inverse is not a function (for instance ' + LAB.E('x²') + ' fails on all numbers).'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('x = 2') + ': ' + LAB.E('f(2) = 5') + '، والعكس بيرجّع ' + LAB.E('f⁻¹(5) = 2') + '.',
    en: '<b>Try this:</b> at ' + LAB.E('x = 2') + ', ' + LAB.E('f(2) = 5') + ', and the inverse returns ' + LAB.E('f⁻¹(5) = 2') + '.'
  },
  schematic: false,
  source: { label: 'Inverse function', url: 'https://en.wikipedia.org/wiki/Inverse_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var x = 2;
    var handles = [], g;

    var mF = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mI = api.metric({ label: { ar: 'f⁻¹(f(x))', en: 'f⁻¹(f(x))' } });
    var mT = api.metric({ label: { ar: 'الدالة', en: 'Function' } });
    var note = api.ui.note(api.panel, '');

    function f(t) { return 2 * t + 1; }
    function inv(t) { return (t - 1) / 2; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -5, xmax: 8, ymin: -5, ymax: 8, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 6, ticksY: 6 });

      // خط الانعكاس y = x
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(147,166,192,0.6)';
      ctx.beginPath(); ctx.moveTo(g.X(-5), g.Y(-5)); ctx.lineTo(g.X(8), g.Y(8)); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'y = x', g.X(6.6), g.Y(6.9), { size: 11, color: '#93a6c0', mono: true });

      LAB.curve(g, f, { color: '#37d6c2', width: 2.6 });
      LAB.curve(g, inv, { color: '#f7b23f', width: 2.6 });

      var y = f(x);
      // نقطة على f ونقطتها العكسية
      LAB.dot(ctx, g.X(x), g.Y(y), { r: 7, fill: '#37d6c2' });
      LAB.dot(ctx, g.X(y), g.Y(x), { r: 7, fill: '#f7b23f' });
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(234,241,250,0.45)';
      ctx.beginPath(); ctx.moveTo(g.X(x), g.Y(y)); ctx.lineTo(g.X(y), g.Y(x)); ctx.stroke();
      ctx.restore();

      LAB.label(ctx, '(' + x + ', ' + y + ')', g.X(x), g.Y(y) - 16, { size: 11.5, color: '#37d6c2', mono: true });
      LAB.label(ctx, '(' + y + ', ' + x + ')', g.X(y), g.Y(x) + 18, { size: 11.5, color: '#f7b23f', mono: true });

      handles = [{ id: 'x', x: g.X(x), y: g.Y(y), r: 24 }];

      LAB.label(ctx, 'f(x) = 2x + 1', g.X(-4.6), g.Y(7.4), { size: 12.5, color: '#37d6c2', mono: true, align: 'left' });
      LAB.label(ctx, 'f⁻¹(y) = (y − 1)/2', g.X(0.6), g.Y(-4.4), { size: 12.5, color: '#f7b23f', mono: true, align: 'left' });

      mF.set(String(y)); mI.set((+inv(y).toFixed(3)).toString());
      mT.set('2x+1');
      note.set(api.t(
        'f(' + x + ') = ' + y + ' ← f⁻¹(' + y + ') = ' + (+inv(y).toFixed(2)),
        'f(' + x + ') = ' + y + ' → f⁻¹(' + y + ') = ' + (+inv(y).toFixed(2))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        x = Math.max(-4, Math.min(3, Math.round(g.ix(p.x) * 2) / 2));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'f(' + x + ') = ' + f(x) + ' والعكس بيرجّع ' + LAB.E('f⁻¹(' + f(x) + ') = ' + x) + '. الرسمان انعكاس أحدهما للآخر حول ' + LAB.E('y = x') + ' — تبديل الإحداثيين هو كل الفكرة.',
        'f(' + x + ') = ' + f(x) + ' and the inverse returns ' + LAB.E('f⁻¹(' + f(x) + ') = ' + x) + '. The two graphs mirror each other about ' + LAB.E('y = x') + ': swapping the coordinates is the whole idea.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
