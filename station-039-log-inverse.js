LAB.define({
  id: 'log-inverse', num: 39, category: 'logs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19h16"/><path d="M4 19c0-10 6-14 16-14"/></svg>',
  title: { ar: 'اللوغاريتم: عكس الأس', en: 'A logarithm is the inverse of a power' },
  subtitle: { ar: 'log_b(x) = y يعني b^y = x', en: 'log_b(x) = y means b^y = x' },
  card: {
    ar: 'اسحب النقطة على المنحنى: كل y لوغاريتم، وكل x قوة. الاتنين نفس الجملة مكتوبة باتجاهين.',
    en: 'Drag the point on the curve: y is the logarithm, x is the power. The same statement, written two ways.'
  },
  fact: {
    ar: LAB.E('log_b(x) = y') + ' سؤال: «أرفع ' + LAB.E('b') + ' لأس كام عشان أوصل لـ' + LAB.E('x') + '؟». فـ' + LAB.E('log₂(8) = 3') + ' لأن ' + LAB.E('2³ = 8') + '. واللوغاريتم معرّف للموجب فقط (' + LAB.E('x > 0') + ')، وبيمر بـ' + LAB.E('(1, 0)') + ' دايمًا لأن ' + LAB.E('b⁰ = 1') + '. والأساس ' + LAB.E('e') + ' هو اللوغاريتم الطبيعي ' + LAB.E('ln') + '.',
    en: LAB.E('log_b(x) = y') + ' asks: to what power do I raise ' + LAB.E('b') + ' to reach ' + LAB.E('x') + '? So ' + LAB.E('log₂(8) = 3') + ' because ' + LAB.E('2³ = 8') + '. A logarithm is defined for positive inputs only (' + LAB.E('x > 0') + ') and always passes through ' + LAB.E('(1, 0)') + ' because ' + LAB.E('b⁰ = 1') + '. Base ' + LAB.E('e') + ' gives the natural logarithm ' + LAB.E('ln') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('x = 8') + ' والأساس ' + LAB.E('2') + ': ' + LAB.E('log₂8 = 3') + '. غيّر الأساس لـ' + LAB.E('4') + ' ← ' + LAB.E('1.5') + '.',
    en: '<b>Try this:</b> at ' + LAB.E('x = 8') + ' with base ' + LAB.E('2') + ', ' + LAB.E('log₂8 = 3') + '. Switch the base to ' + LAB.E('4') + ' and it becomes ' + LAB.E('1.5') + '.'
  },
  schematic: false,
  source: { label: 'Logarithm', url: 'https://en.wikipedia.org/wiki/Logarithm' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var b = 2, x = 8;
    var handles = [], g;

    var mL = api.metric({ label: { ar: 'log_b(x)', en: 'log_b(x)' } });
    var mP = api.metric({ label: { ar: 'b^y', en: 'b^y' } });
    var mB = api.metric({ label: { ar: 'الأساس', en: 'Base' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'الأساس', en: 'Base' },
      options: [{ value: 2, label: { ar: '2', en: '2' } }, { value: 10, label: { ar: '10', en: '10' } }, { value: Math.E, label: { ar: 'e', en: 'e' } }],
      value: 2, onchange: function (v) { b = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -1, xmax: 10, ymin: -2, ymax: 4, pad: { l: 38, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 5, ticksY: 6 });

      LAB.curve(g, function (t) { return t > 0 ? Math.log(t) / Math.log(b) : NaN; }, { color: '#37d6c2', width: 2.8 });

      // النقطة (x, log_b x)
      var y = Math.log(x) / Math.log(b);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(247,178,63,0.55)';
      ctx.beginPath(); ctx.moveTo(g.X(x), g.Y(0)); ctx.lineTo(g.X(x), g.Y(y)); ctx.lineTo(g.X(0), g.Y(y)); ctx.stroke();
      ctx.restore();
      LAB.dot(ctx, g.X(x), g.Y(y), { r: 8, fill: '#f7b23f' });
      LAB.label(ctx, '(' + (+x.toFixed(1)) + ', ' + (+y.toFixed(3)) + ')', g.X(x), g.Y(y) - 16, {
        size: 11.5, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)'
      });

      // نقطة (1,0)
      LAB.dot(ctx, g.X(1), g.Y(0), { r: 5, fill: 'rgba(147,166,192,0.8)' });
      LAB.label(ctx, '(1, 0)', g.X(1), g.Y(0) + 16, { size: 10, color: '#93a6c0', mono: true });

      handles = [{ id: 'x', x: g.X(x), y: g.Y(y), r: 24 }];

      var baseName = Math.abs(b - Math.E) < 1e-9 ? 'ln' : 'log' + (b === 2 ? '₂' : b === 10 ? '₁₀' : '');
      LAB.label(ctx, baseName + '(x)', g.X(8.2), g.Y(3.4), { size: 13, color: '#eaf1fa', mono: true, align: 'left', weight: '800' });

      mL.set((+y.toFixed(3)).toString());
      mP.set((+Math.pow(b, y).toFixed(3)).toString());
      mB.set(b === Math.E ? 'e' : String(b));
      note.set(api.t(
        LAB.E((b === Math.E ? 'e' : b) + '^' + (+y.toFixed(3)) + ' = ' + (+x.toFixed(1))) + ' ← نفس الجملة',
        LAB.E((b === Math.E ? 'e' : b) + '^' + (+y.toFixed(3)) + ' = ' + (+x.toFixed(1))) + ' — the same statement'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        x = Math.max(0.2, Math.min(10, Math.round(g.ix(p.x) * 10) / 10));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var y = Math.log(x) / Math.log(b);
      api.setTakeaway(api.t(
        LAB.E((b === Math.E ? 'e' : b) + '^' + (+y.toFixed(3)) + ' = ' + (+x.toFixed(1))) + ' و' + LAB.E('log(' + (+x.toFixed(1)) + ') = ' + (+y.toFixed(3))) + ' جملة واحدة باتجاهين. اللوغاريتم بيحوّل الضرب لجمع، ولذلك بيستخدم في المقاييس الواسعة.',
        LAB.E((b === Math.E ? 'e' : b) + '^' + (+y.toFixed(3)) + ' = ' + (+x.toFixed(1))) + ' and ' + LAB.E('log(' + (+x.toFixed(1)) + ') = ' + (+y.toFixed(3))) + ' say the same thing in two directions. Logarithms turn multiplication into addition, which is why they serve wide scales.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
