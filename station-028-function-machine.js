LAB.define({
  id: 'function-machine', num: 28, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="8" y="8" width="8" height="8" rx="2"/><path d="M2 12h6M16 12h6"/></svg>',
  title: { ar: 'الدالة: مدخل واحد، مخرج واحد', en: 'A function: one input, one output' },
  subtitle: { ar: 'الجدول والرسم من نفس القاعدة', en: 'Table and graph from the same rule' },
  card: {
    ar: 'اسحب المدخل على المحور وشوف المخرج. كل مدخل له مخرج واحد بالظبط — دي كل حكاية الدالة.',
    en: 'Drag the input along the axis and watch the output. Each input has exactly one output: that is the whole idea.'
  },
  fact: {
    ar: 'الدالة قاعدة بتربط كل مدخل بمخرج واحد. ' + LAB.E('f(x) = x² − 2') + ' يعني: خد ' + LAB.E('x') + '، ربّعه، اطرح ' + LAB.E('2') + '. عند ' + LAB.E('f(3) = 7') + ' و' + LAB.E('f(−3) = 7') + ' كذلك — مدخلان مختلفان بنفس المخرج مسموح. اللي مش مسموح: مدخل واحد بمخرجين. وده اختبار الخط الرأسي على الرسم.',
    en: 'A function is a rule binding every input to one output. ' + LAB.E('f(x) = x² − 2') + ' means: take ' + LAB.E('x') + ', square it, subtract ' + LAB.E('2') + '. So ' + LAB.E('f(3) = 7') + ' and ' + LAB.E('f(−3) = 7') + ' — two different inputs may share an output. What is forbidden is one input with two outputs, which is the vertical line test on the graph.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب x لـ' + LAB.E('3') + ' و' + LAB.E('−3') + ': نفس المخرج ' + LAB.E('7') + '. الدالة مش خط واحد-لواحد، لكنها دالة.',
    en: '<b>Try this:</b> drag x to ' + LAB.E('3') + ' and to ' + LAB.E('−3') + ': the same output ' + LAB.E('7') + '. The function is not one-to-one, but it is still a function.'
  },
  schematic: false,
  source: { label: 'Function (mathematics)', url: 'https://en.wikipedia.org/wiki/Function_(mathematics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var x = 1;
    var kind = 'quad';
    var handles = [], g;

    var mF = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mT = api.metric({ label: { ar: 'القاعدة', en: 'Rule' } });
    var mV = api.metric({ label: { ar: 'اختبار الخط الرأسي', en: 'Vertical line test' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'القاعدة', en: 'Rule' },
      options: [
        { value: 'quad', label: { ar: 'x² − 2', en: 'x² − 2' } },
        { value: 'line', label: { ar: '2x + 1', en: '2x + 1' } },
        { value: 'abs', label: { ar: '|x| − 1', en: '|x| − 1' } }
      ],
      value: kind,
      onchange: function (v) { kind = v; draw(); say(); }
    });

    function f(t) {
      if (kind === 'quad') return t * t - 2;
      if (kind === 'line') return 2 * t + 1;
      return Math.abs(t) - 1;
    }
    function rule() {
      return kind === 'quad' ? 'f(x) = x² − 2' : kind === 'line' ? 'f(x) = 2x + 1' : 'f(x) = |x| − 1';
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -5, xmax: 5, ymin: -4, ymax: 8, pad: { l: 38, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 5, ticksY: 6 });

      LAB.curve(g, f, { color: '#37d6c2', width: 2.6 });

      // نقطة المدخل الحالية وخط رأسي وهمي
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(247,178,63,0.55)';
      ctx.beginPath(); ctx.moveTo(g.X(x), g.Y(g.ymin)); ctx.lineTo(g.X(x), g.Y(g.ymax)); ctx.stroke();
      ctx.restore();
      LAB.dot(ctx, g.X(x), g.Y(f(x)), { r: 8, fill: '#f7b23f' });
      LAB.label(ctx, '(' + x + ', ' + f(x) + ')', g.X(x), g.Y(f(x)) - 16, {
        size: 12, color: '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.7)'
      });

      // جدول صغير للقيم
      var cols = [-3, -2, -1, 0, 1, 2, 3];
      var cw = Math.min(58, (w - 90) / cols.length);
      var sx = (w - cw * cols.length) / 2, ty = h - 46;
      LAB.label(ctx, api.t('جدول القيم', 'table'), w / 2, ty - 18, { size: 10.5, color: '#6b7f99' });
      cols.forEach(function (c, i) {
        var cx = sx + i * cw + cw / 2;
        LAB.label(ctx, String(c), cx, ty, { size: 10.5, color: c === x ? '#f7b23f' : '#93a6c0', mono: true });
        LAB.label(ctx, String(f(c)), cx, ty + 17, { size: 11, color: c === x ? '#f7b23f' : '#6b7f99', mono: true });
      });

      // مقبض المدخل على المحور
      handles = [{ id: 'x', x: g.X(x), y: g.Y(0), r: 22 }];
      LAB.dot(ctx, g.X(x), g.Y(0), { r: 6, fill: '#37d6c2' });

      LAB.label(ctx, rule(), g.X(-4.6), g.Y(7.2), { size: 13, color: '#eaf1fa', mono: true, align: 'left', weight: '800' });

      mF.set(String(f(x)));
      mT.set(kind === 'quad' ? 'x²−2' : kind === 'line' ? '2x+1' : '|x|−1');
      mV.set(api.t('ناجح', 'passes'));
      mV.tone('#5bd97a');
      note.set(api.t(
        'f(' + x + ') = ' + f(x) + ' — مخرج واحد لكل مدخل.',
        'f(' + x + ') = ' + f(x) + ' — one output for each input.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        x = Math.max(-5, Math.min(5, Math.round(g.ix(p.x) * 2) / 2));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'عند ' + LAB.E('x = ' + x) + ' المخرج ' + LAB.E('f(x) = ' + f(x)) + '. جرّب مدخلًا تاني بنفس المخرج — ده مسموح. اللي مش مسموح مدخل بمخرجين، ولذلك كل خط رأسي بيقطع الرسم مرة واحدة.',
        'At ' + LAB.E('x = ' + x) + ' the output is ' + LAB.E('f(x) = ' + f(x)) + '. Another input with the same output is fine. One input with two outputs is not, which is why every vertical line meets the graph once.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
