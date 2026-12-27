LAB.define({
  id: 'complex-multiply', num: 80, category: 'complex',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 12h8"/><path d="M12 12L6 6"/><circle cx="12" cy="12" r="2"/></svg>',
  title: { ar: 'ضرب الأعداد المركبة: لف وتمدد', en: 'Multiplying complex numbers: turn and stretch' },
  subtitle: { ar: 'الزوايا بتتجمع والأطوال بتتضرب', en: 'Angles add, lengths multiply' },
  card: {
    ar: 'اسحب العدد الثاني وشوف حاصل الضرب بيلف بمقدار زاوية الأول ويتمدّد بمعامل طوله.',
    en: 'Drag the second number and watch the product turn by the first one’s angle and stretch by its length.'
  },
  fact: {
    ar: 'الضرب ' + LAB.E('(a + bi)(c + di) = (ac − bd) + (ad + bc)i') + '، والقاعدة الهندسية: ' + LAB.E('|z₁z₂| = |z₁||z₂|') + ' و' + LAB.E('arg(z₁z₂) = arg z₁ + arg z₂') + '. يعني الضرب في ' + LAB.E('i') + ' دوران ' + LAB.E('90°') + '، والضرب في ' + LAB.E('−1') + ' دوران ' + LAB.E('180°') + ' — وده اللي بيخلي ' + LAB.E('i² = −1') + ' طبيعي: دورانين ' + LAB.E('90°') + ' = دوران ' + LAB.E('180°') + '.',
    en: 'The product ' + LAB.E('(a + bi)(c + di) = (ac − bd) + (ad + bc)i') + ' has a geometric rule: ' + LAB.E('|z₁z₂| = |z₁||z₂|') + ' and ' + LAB.E('arg(z₁z₂) = arg z₁ + arg z₂') + '. Multiplying by ' + LAB.E('i') + ' is a ' + LAB.E('90°') + ' turn, and by ' + LAB.E('−1') + ' a ' + LAB.E('180°') + ' turn, which is why ' + LAB.E('i² = −1') + ' is natural: two ' + LAB.E('90°') + ' turns make a half turn.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي ' + LAB.E('z₂ = i') + ' — حاصل الضرب بيلف ' + LAB.E('90°') + ' بنفس الطول.',
    en: '<b>Try this:</b> set ' + LAB.E('z₂ = i') + ' and the product turns ' + LAB.E('90°') + ' with the same length.'
  },
  schematic: false,
  source: { label: 'Complex number — multiplication', url: 'https://en.wikipedia.org/wiki/Complex_number#Geometric_interpretation_of_the_operations' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64 });
    var z1 = { re: 1.5, im: 1 }, z2 = { re: 1.5, im: -0.5 };
    var handles = [];

    var mProd = api.metric({ label: { ar: 'حاصل الضرب', en: 'Product' } });
    var mMod = api.metric({ label: { ar: '|z₁z₂|', en: '|z₁z₂|' } });
    var mArg = api.metric({ label: { ar: 'الزاوية', en: 'Angle' } });
    var note = api.ui.note(api.panel, '');

    function grid() {
      return LAB.grid(st, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 30 } });
    }

    function arg(z) { return Math.atan2(z.im, z.re) * 180 / Math.PI; }
    function fmt(z) { return '(' + LAB.nice(z.re, 2) + (z.im < 0 ? ' − ' : ' + ') + LAB.nice(Math.abs(z.im), 2) + 'i)'; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });
      var ox = g.X(0), oy = g.Y(0);

      var prod = {
        re: z1.re * z2.re - z1.im * z2.im,
        im: z1.re * z2.im + z1.im * z2.re
      };

      // دائرة الوحدة للمرجع
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.30)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(ox, oy, g.unitX(), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(z1.re), g.Y(z1.im), { color: '#37d6c2', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, g.X(z2.re), g.Y(z2.im), { color: '#f7b23f', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, g.X(prod.re), g.Y(prod.im), { color: '#9a8cf8', width: 4, head: 13 });

      // قوسا الزاويتين: زاوية z2 ثم إضافة زاوية z1
      var a2 = Math.atan2(-z2.im, z2.re);
      var a1 = Math.atan2(-z1.im, z1.re);
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.75)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(ox, oy, 40, Math.min(0, a2), Math.max(0, a2)); ctx.stroke();
      ctx.strokeStyle = 'rgba(154,140,248,0.85)';
      ctx.beginPath(); ctx.arc(ox, oy, 58, Math.min(a2, a2 + a1), Math.max(a2, a2 + a1)); ctx.stroke();
      ctx.restore();

      LAB.label(ctx, 'z₁ ' + fmt(z1), g.X(z1.re) + 56, g.Y(z1.im) - 14, { size: 11.5, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.72)' });
      LAB.label(ctx, 'z₂ ' + fmt(z2), g.X(z2.re) + 56, g.Y(z2.im) + 16, { size: 11.5, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.72)' });
      LAB.label(ctx, 'z₁z₂ ' + fmt(prod), g.X(prod.re) - 62, g.Y(prod.im) - 16,
        { size: 12, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.78)' });

      handles = [
        { id: 'z1', x: g.X(z1.re), y: g.Y(z1.im), r: 26 },
        { id: 'z2', x: g.X(z2.re), y: g.Y(z2.im), r: 26 }
      ];

      mProd.set(fmt(prod));
      mMod.set(LAB.nice(Math.hypot(prod.re, prod.im), 2));
      mArg.set(arg(prod).toFixed(1) + '°');
      note.set(api.t(
        'الزوايا اتجمعت: ' + LAB.E(LAB.nice(arg(z1), 1) + '° + ' + LAB.nice(arg(z2), 1) + '° = ' + LAB.nice(arg(z1) + arg(z2), 1) + '°') + '، والطول اتضرب.',
        'The angles added: ' + LAB.E(LAB.nice(arg(z1), 1) + '° + ' + LAB.nice(arg(z2), 1) + '° = ' + LAB.nice(arg(z1) + arg(z2), 1) + '°') + ', and the lengths multiplied.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var re = Math.round(g.ix(p.x) * 2) / 2;
        var im = Math.round(g.iy(p.y) * 2) / 2;
        re = Math.max(-3, Math.min(3, re));
        im = Math.max(-3, Math.min(3, im));
        if (re === 0 && im === 0) return;
        if (id === 'z1') z1 = { re: re, im: im }; else z2 = { re: re, im: im };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var prod = { re: z1.re * z2.re - z1.im * z2.im, im: z1.re * z2.im + z1.im * z2.re };
      api.setTakeaway(api.t(
        'حاصل الضرب ' + LAB.E(fmt(prod)) + ' طوله ' + LAB.E(LAB.nice(Math.hypot(prod.re, prod.im), 2)) + ' = ' + LAB.E(LAB.nice(Math.hypot(z1.re, z1.im), 2)) + ' × ' + LAB.E(LAB.nice(Math.hypot(z2.re, z2.im), 2)) + '، وزاويته مجموع الزاويتين. الضرب مش بيكبّر العدد وخلاص — بيلفه كمان.',
        'The product ' + LAB.E(fmt(prod)) + ' has length ' + LAB.E(LAB.nice(Math.hypot(prod.re, prod.im), 2)) + ' = ' + LAB.E(LAB.nice(Math.hypot(z1.re, z1.im), 2)) + ' × ' + LAB.E(LAB.nice(Math.hypot(z2.re, z2.im), 2)) + ', and its angle is the sum of the two angles. Multiplication does not just enlarge a number; it turns it.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
