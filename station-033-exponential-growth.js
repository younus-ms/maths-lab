LAB.define({
  id: 'exponential-growth', num: 33, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20h16"/><path d="M4 18c6 0 8-2 9-6s2-7 6-9"/></svg>',
  title: { ar: 'النمو الأُسّي: الضرب مقابل الجمع', en: 'Exponential growth: multiplying instead of adding' },
  subtitle: { ar: '2^x مقابل 2x', en: '2^x versus 2x' },
  card: {
    ar: 'حرّك الأساس وشوف المنحنى بيسبق الخط المستقيم. النمو الأُسّي بيضرب في كل خطوة، والخطي بيجمع.',
    en: 'Move the base and watch the curve leave the straight line behind. Exponential growth multiplies each step; linear growth adds.'
  },
  fact: {
    ar: 'النمو الأُسّي ' + LAB.E('y = a·b^x') + ' بيضرب في ' + LAB.E('b') + ' كل خطوة، والخطي ' + LAB.E('y = mx + c') + ' بيجمع نفس المقدار. عند ' + LAB.E('b = 2') + ': ' + LAB.E('2^x') + ' بتدي ' + LAB.E('1, 2, 4, 8, 16, 32') + ' بينما ' + LAB.E('2x') + ' بتدي ' + LAB.E('0, 2, 4, 6, 8, 10') + '. في الأول الخطي بيكسب، وبعدين الأُسّي بيسبقه وما بيرجعش. وزمن المضاعفة ' + LAB.E('= ln2/ln b') + '.',
    en: 'Exponential growth ' + LAB.E('y = a·b^x') + ' multiplies by ' + LAB.E('b') + ' each step; linear growth ' + LAB.E('y = mx + c') + ' adds a fixed amount. With ' + LAB.E('b = 2') + ', ' + LAB.E('2^x') + ' gives ' + LAB.E('1, 2, 4, 8, 16, 32') + ' while ' + LAB.E('2x') + ' gives ' + LAB.E('0, 2, 4, 6, 8, 10') + '. At first the line leads; later the curve passes it and never returns. The doubling time is ' + LAB.E('ln2/ln b') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الأساس ' + LAB.E('1.5') + ' — النمو أبطأ بكتير، وزمن المضاعفة يقرب من ' + LAB.E('1.7') + ' خطوة.',
    en: '<b>Try this:</b> set the base to ' + LAB.E('1.5') + ': growth slows sharply and the doubling time rises to about ' + LAB.E('1.7') + ' steps.'
  },
  schematic: false,
  source: { label: 'Exponential growth', url: 'https://en.wikipedia.org/wiki/Exponential_growth' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var b = 2;
    var handles = [], g;

    var mB = api.metric({ label: { ar: 'الأساس b', en: 'Base b' } });
    var mD = api.metric({ label: { ar: 'زمن المضاعفة', en: 'Doubling time' } });
    var mC = api.metric({ label: { ar: 'عند x = 6', en: 'At x = 6' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الأساس b', en: 'Base b' }, min: 1.1, max: 2.5, step: 0.1, value: b,
      format: function (v) { return LAB.iso(v.toFixed(1)); },
      oninput: function (v) { b = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var top = Math.pow(b, 6);
      g = LAB.grid(st, { xmin: -0.5, xmax: 6.5, ymin: -4, ymax: Math.max(20, top * 1.15), pad: { l: 46, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 6, ticksY: 5 });

      LAB.curve(g, function (x) { return Math.pow(b, x); }, { color: '#37d6c2', width: 2.8 });
      LAB.curve(g, function (x) { return 2 * x; }, { color: 'rgba(247,178,63,0.9)', width: 2.2, dash: [6, 4] });

      // مقارنة عند x = 6
      var ex = Math.pow(b, 6), lin = 12;
      LAB.dot(ctx, g.X(6), g.Y(ex), { r: 6, fill: '#37d6c2' });
      LAB.dot(ctx, g.X(6), g.Y(lin), { r: 6, fill: '#f7b23f' });
      LAB.label(ctx, 'b^6 = ' + (+ex.toFixed(1)), g.X(6) - 8, g.Y(ex) - 14, { size: 11, color: '#37d6c2', mono: true, align: 'right' });
      LAB.label(ctx, '2x = 12', g.X(6) - 8, g.Y(lin) + 16, { size: 11, color: '#f7b23f', mono: true, align: 'right' });

      // جدول سريع
      LAB.label(ctx, 'x:     0    1    2    3    4    5    6', 26, 22, { size: 11, color: '#6b7f99', mono: true, align: 'left' });
      var row = [0, 1, 2, 3, 4, 5, 6].map(function (k) { return Math.pow(b, k); })
        .map(function (v) { return v < 1000 ? String(+v.toFixed(1)) : Math.round(v); }).join('  ');
      LAB.label(ctx, 'b^x:  ' + row, 26, 42, { size: 11, color: '#eaf1fa', mono: true, align: 'left' });

      mB.set(b.toFixed(1));
      mD.set((Math.log(2) / Math.log(b)).toFixed(2));
      mC.set((+ex.toFixed(1)).toString());
      note.set(api.t(
        'كل خطوة بتضرب في ' + LAB.E(b.toFixed(1)) + ': ' + LAB.E('b^(x+1) = ' + b.toFixed(1) + '·b^x'),
        'Each step multiplies by ' + LAB.E(b.toFixed(1)) + ': ' + LAB.E('b^(x+1) = ' + b.toFixed(1) + '·b^x')
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function () { }
    });

    function say() {
      api.setTakeaway(api.t(
        'الأساس ' + LAB.E(b.toFixed(1)) + ': عند ' + LAB.E('x = 6') + ' القيمة ' + LAB.E((+Math.pow(b, 6).toFixed(1)).toString()) + ' مقابل ' + LAB.E('12') + ' للخطي. الفرق مش في السرعة، الفرق في نوع العملية: ضرب متكرر مقابل جمع متكرر.',
        'Base ' + LAB.E(b.toFixed(1)) + ': at ' + LAB.E('x = 6') + ' the value is ' + LAB.E((+Math.pow(b, 6).toFixed(1)).toString()) + ' against ' + LAB.E('12') + ' for the linear one. The difference is not speed but the operation: repeated multiplication against repeated addition.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
