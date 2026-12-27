LAB.define({
  id: 'complex-add', num: 79, category: 'complex',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20L10 10l6 8"/><path d="M4 20h14"/></svg>',
  title: { ar: 'جمع الأعداد المركبة على المستوى', en: 'Adding complex numbers on the plane' },
  subtitle: { ar: 'الجمع = متوازي أضلاع', en: 'Addition is a parallelogram' },
  card: {
    ar: 'اسحب العددين وشوف مجموعهما بيتكوّن هندسيًا — الجزء الحقيقي مع الحقيقي والتخيلي مع التخيلي.',
    en: 'Drag the two numbers and watch the sum form: real parts add with real parts, imaginary with imaginary.'
  },
  fact: {
    ar: 'العدد المركب ' + LAB.E('z = a + bi') + ' هو نقطة ' + LAB.E('(a, b)') + ' في المستوى. الجمع ' + LAB.E('(a + bi) + (c + di) = (a + c) + (b + d)i') + ' جمع متجهات: متوازي أضلاع. لكن ' + LAB.E('|z₁ − z₂|') + ' هي المسافة بين العددين، و' + LAB.E('|z|') + ' هي بعده عن المركز — لأن ' + LAB.E('|a + bi| = √(a² + b²)') + '، نفس فيثاغورس.',
    en: 'The complex number ' + LAB.E('z = a + bi') + ' is the point ' + LAB.E('(a, b)') + ' in the plane. Addition, ' + LAB.E('(a + bi) + (c + di) = (a + c) + (b + d)i') + ', is vector addition: a parallelogram. Meanwhile ' + LAB.E('|z₁ − z₂|') + ' is the distance between the two numbers and ' + LAB.E('|z|') + ' is the distance from the origin, since ' + LAB.E('|a + bi| = √(a² + b²)') + ', again Pythagoras.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي العددين متعاكسين (' + LAB.E('z₂ = −z₁') + ') — المجموع بيقع على المركز.',
    en: '<b>Try this:</b> make them opposites (' + LAB.E('z₂ = −z₁') + ') and the sum lands exactly at the origin.'
  },
  schematic: false,
  source: { label: 'Complex number — addition', url: 'https://en.wikipedia.org/wiki/Complex_number#Addition_and_subtraction' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64 });
    var z1 = { re: 3, im: 2 }, z2 = { re: -1, im: 1 };
    var handles = [];

    var mSum = api.metric({ label: { ar: 'المجموع', en: 'Sum' } });
    var mDist = api.metric({ label: { ar: 'المسافة |z₁−z₂|', en: 'Distance |z₁−z₂|' } });
    var mMod = api.metric({ label: { ar: '|z₁|', en: '|z₁|' } });
    var note = api.ui.note(api.panel, '');

    function grid() {
      return LAB.grid(st, { xmin: -5, xmax: 5, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 30 } });
    }

    function fmt(z) { return '(' + LAB.nice(z.re, 1) + (z.im < 0 ? ' − ' : ' + ') + LAB.nice(Math.abs(z.im), 1) + 'i)'; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 10, ticksY: 8 });
      var ox = g.X(0), oy = g.Y(0);

      var sum = { re: z1.re + z2.re, im: z1.im + z2.im };

      // متوازي الأضلاع
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.35)'; ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(g.X(z1.re), g.Y(z1.im)); ctx.lineTo(g.X(sum.re), g.Y(sum.im)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(g.X(z2.re), g.Y(z2.im)); ctx.lineTo(g.X(sum.re), g.Y(sum.im)); ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(z1.re), g.Y(z1.im), { color: '#37d6c2', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, g.X(z2.re), g.Y(z2.im), { color: '#f7b23f', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, g.X(sum.re), g.Y(sum.im), { color: '#9a8cf8', width: 4, head: 13 });

      LAB.dot(ctx, g.X(z1.re), g.Y(z1.im), { r: 7, fill: '#37d6c2' });
      LAB.dot(ctx, g.X(z2.re), g.Y(z2.im), { r: 7, fill: '#f7b23f' });
      LAB.dot(ctx, g.X(sum.re), g.Y(sum.im), { r: 8, fill: '#9a8cf8' });

      LAB.label(ctx, 'z₁ ' + fmt(z1), g.X(z1.re) + 50, g.Y(z1.im) - 14, { size: 11.5, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.72)' });
      LAB.label(ctx, 'z₂ ' + fmt(z2), g.X(z2.re) - 50, g.Y(z2.im) - 14, { size: 11.5, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.72)' });
      LAB.label(ctx, 'z₁+z₂ ' + fmt(sum), g.X(sum.re) + 62, g.Y(sum.im) + 16, { size: 12, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.75)' });

      LAB.label(ctx, 'real axis', g.X(5) - 44, oy + 14, { size: 10.5, color: '#93a6c0' });
      LAB.label(ctx, 'imaginary axis', ox + 44, g.Y(4) + 8, { size: 10.5, color: '#93a6c0' });

      handles = [
        { id: 'z1', x: g.X(z1.re), y: g.Y(z1.im), r: 26 },
        { id: 'z2', x: g.X(z2.re), y: g.Y(z2.im), r: 26 }
      ];

      var dist = Math.hypot(z1.re - z2.re, z1.im - z2.im);
      mSum.set(fmt(sum));
      mDist.set(LAB.nice(dist, 2));
      mMod.set(LAB.nice(Math.hypot(z1.re, z1.im), 2));
      note.set(api.t(
        'المجموع ' + LAB.E(fmt(sum)) + ' بنفس قاعدة المتجهات: نجمع كل مكوّن مع نظيره.',
        'The sum ' + LAB.E(fmt(sum)) + ' follows the vector rule: add each component to its own kind.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var re = Math.max(-4, Math.min(4, Math.round(g.ix(p.x))));
        var im = Math.max(-3, Math.min(3, Math.round(g.iy(p.y))));
        if (id === 'z1') z1 = { re: re, im: im }; else z2 = { re: re, im: im };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var sum = { re: z1.re + z2.re, im: z1.im + z2.im };
      var dist = Math.hypot(z1.re - z2.re, z1.im - z2.im);
      api.setTakeaway(api.t(
        'المجموع ' + LAB.E(fmt(sum)) + '، والمسافة بين العددين ' + LAB.E(LAB.nice(dist, 2)) + '. لاحظ إن ' + LAB.E('|z₁ + z₂|') + ' (' + LAB.E(LAB.nice(Math.hypot(sum.re, sum.im), 2)) + ') مش مجموع الطولين — نفس اللي حصل مع المتجهات.',
        'The sum is ' + LAB.E(fmt(sum)) + ' and the distance between the numbers is ' + LAB.E(LAB.nice(dist, 2)) + '. Note that ' + LAB.E('|z₁ + z₂|') + ' (' + LAB.E(LAB.nice(Math.hypot(sum.re, sum.im), 2)) + ') is not the sum of the lengths, just as with vectors.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
