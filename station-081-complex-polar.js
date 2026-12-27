LAB.define({
  id: 'complex-polar', num: 81, category: 'complex',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20h16M4 20V4"/><path d="M4 20l9-9"/><path d="M13 11a9 9 0 0 0-3-7"/></svg>',
  title: { ar: 'الصورة القطبية: r(cos θ + i sin θ)', en: 'Polar form: r(cos θ + i sin θ)' },
  subtitle: { ar: 'نفس العدد، وصفان', en: 'One number, two descriptions' },
  card: {
    ar: 'حرّك النقطة وشوف الطول والزاوية بيتغيّروا، والصورة القطبية بتتكتب من الرسم مباشرة.',
    en: 'Move the point and watch the modulus and argument change, with the polar form written straight off the picture.'
  },
  fact: {
    ar: 'كل عدد مركب ' + LAB.E('z = a + bi') + ' ليه صورة قطبية ' + LAB.E('z = r(cos θ + i sin θ)') + ' حيث ' + LAB.E('r = |z|') + ' و' + LAB.E('θ') + ' هي الزاوية مع المحور الحقيقي. الصورة القطبية بتخلّي الضرب والقسمة سهلين: نضرب الأطوال ونجمع الزوايا. والزاوية مش وحيدة — أي زيادة ' + LAB.E('360°') + ' بتدي نفس العدد، فأحيانًا بنقول «الزاوية الأساسية» ونقصد اللي بين ' + LAB.E('−180°') + ' و' + LAB.E('180°') + '.',
    en: 'Every complex number ' + LAB.E('z = a + bi') + ' has a polar form ' + LAB.E('z = r(cos θ + i sin θ)') + ' with ' + LAB.E('r = |z|') + ' and ' + LAB.E('θ') + ' measured from the real axis. Polar form makes multiplication and division easy: multiply the moduli, add the arguments. The argument is not unique, since adding ' + LAB.E('360°') + ' gives the same number, so we often quote the principal argument between ' + LAB.E('−180°') + ' and ' + LAB.E('180°') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي ' + LAB.E('θ = 60°') + ' و' + LAB.E('r = 2') + ' — تطلع ' + LAB.E('1 + 1.73i') + '.',
    en: '<b>Try this:</b> set ' + LAB.E('θ = 60°') + ' and ' + LAB.E('r = 2') + ' to get ' + LAB.E('1 + 1.73i') + '.'
  },
  schematic: false,
  source: { label: 'Complex number — polar form', url: 'https://en.wikipedia.org/wiki/Complex_number#Polar_complex_plane' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64 });
    var z = { re: 2, im: 1.5 };
    var handles = [];

    var mR = api.metric({ label: { ar: 'الطول r', en: 'Modulus r' } });
    var mTh = api.metric({ label: { ar: 'الزاوية θ', en: 'Argument θ' } });
    var mPolar = api.metric({ label: { ar: 'الصورة القطبية', en: 'Polar form' } });
    var note = api.ui.note(api.panel, '');

    function grid() {
      return LAB.grid(st, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 30 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });
      var ox = g.X(0), oy = g.Y(0);

      var r = Math.hypot(z.re, z.im);
      var th = Math.atan2(z.im, z.re);

      // دائرة الطول r
      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,0.35)'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(ox, oy, r * g.unitX(), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // المكوّنان
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.5)'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(g.X(z.re), oy); ctx.stroke();
      ctx.strokeStyle = 'rgba(247,178,63,0.5)';
      ctx.beginPath(); ctx.moveTo(g.X(z.re), oy); ctx.lineTo(g.X(z.re), g.Y(z.im)); ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(z.re), g.Y(z.im), { color: '#9a8cf8', width: 3.4, head: 12 });
      LAB.dot(ctx, g.X(z.re), g.Y(z.im), { r: 8, fill: '#9a8cf8' });

      // قوس الزاوية
      var a = Math.atan2(-z.im, z.re);
      ctx.save();
      ctx.strokeStyle = 'rgba(230,240,255,0.7)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(ox, oy, 46, Math.min(0, a), Math.max(0, a)); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, (th * 180 / Math.PI).toFixed(1) + '°', ox + 62, oy - 20, { size: 11.5, color: '#eaf1fa', mono: true });

      LAB.label(ctx, 'r = ' + r.toFixed(2), (ox + g.X(z.re)) / 2 + 8, (oy + g.Y(z.im)) / 2 - 16,
        { size: 12, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.75)' });
      LAB.label(ctx, 'a = ' + LAB.nice(z.re, 1), (ox + g.X(z.re)) / 2, oy + 16, { size: 11, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, 'b = ' + LAB.nice(z.im, 1), g.X(z.re) + 28, (oy + g.Y(z.im)) / 2, { size: 11, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)' });

      LAB.label(ctx, 'z = ' + r.toFixed(2) + '(cos ' + (th * 180 / Math.PI).toFixed(1) + '° + i·sin ' + (th * 180 / Math.PI).toFixed(1) + '°)',
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true, weight: '800' });

      handles = [{ id: 'z', x: g.X(z.re), y: g.Y(z.im), r: 28 }];

      mR.set(r.toFixed(2));
      mTh.set((th * 180 / Math.PI).toFixed(1) + '°');
      mPolar.set(r.toFixed(2) + '∠' + (th * 180 / Math.PI).toFixed(0) + '°');
      note.set(api.t(
        'المكوّنان ' + LAB.E('(' + LAB.nice(z.re, 1) + ', ' + LAB.nice(z.im, 1) + ')') + ' بيدّوا ' + LAB.E('r = ' + r.toFixed(2)) + ' — نفس الطول اللي على الدائرة المتقطعة.',
        'The components ' + LAB.E('(' + LAB.nice(z.re, 1) + ', ' + LAB.nice(z.im, 1) + ')') + ' give ' + LAB.E('r = ' + r.toFixed(2)) + ', the radius of the dashed circle.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var re = Math.round(g.ix(p.x) * 2) / 2;
        var im = Math.round(g.iy(p.y) * 2) / 2;
        re = Math.max(-3.5, Math.min(3.5, re));
        im = Math.max(-3.5, Math.min(3.5, im));
        if (re === 0 && im === 0) return;
        z = { re: re, im: im };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var r = Math.hypot(z.re, z.im);
      var th = Math.atan2(z.im, z.re) * 180 / Math.PI;
      api.setTakeaway(api.t(
        'العدد ' + LAB.E('(' + LAB.nice(z.re, 1) + ', ' + LAB.nice(z.im, 1) + ')') + ' طوله ' + LAB.E(r.toFixed(2)) + ' وزاويته ' + LAB.E(th.toFixed(1) + '°') + '. أي عدد على نفس الدائرة المتقطعة له نفس الطول وبيختلف في الزاوية بس — والوصفان بيوصفوا نفس النقطة.',
        'The number ' + LAB.E('(' + LAB.nice(z.re, 1) + ', ' + LAB.nice(z.im, 1) + ')') + ' has modulus ' + LAB.E(r.toFixed(2)) + ' and argument ' + LAB.E(th.toFixed(1) + '°') + '. Every number on that dashed circle shares the modulus and differs only in argument, and both descriptions name the same point.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
