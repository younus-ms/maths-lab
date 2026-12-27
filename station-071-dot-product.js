LAB.define({
  id: 'dot-product', num: 71, category: 'vectors',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18L14 8M4 18h14"/><path d="M9 18a5 5 0 0 0 1.6-3.6"/></svg>',
  title: { ar: 'الضرب القياسي: إسقاط وميل', en: 'The dot product: projection and angle' },
  subtitle: { ar: 'u·v = |u||v|cos θ', en: 'u·v = |u||v|cos θ' },
  card: {
    ar: 'اسحب المتجهين وشوف الإسقاط بيتغيّر. لما يكونوا متعامدين الضرب القياسي بيبقى صفر بالظبط.',
    en: 'Drag the vectors and watch the projection change. When they are perpendicular the dot product is exactly zero.'
  },
  fact: {
    ar: LAB.E('u·v = |u||v|cos θ = u₁v₁ + u₂v₂') + '. الرقم الناتج بيقيس «قد إيه الاتنين في نفس الاتجاه»: موجب لو الزاوية حادة، صفر لو متعامدين، سالب لو منفرجة. ومنه نحسب الزاوية: ' + LAB.E('cos θ = u·v / (|u||v|)') + '. والقيمة ' + LAB.E('|u|cos θ') + ' هي طول إسقاط ' + LAB.E('u') + ' على اتجاه ' + LAB.E('v') + '.',
    en: LAB.E('u·v = |u||v|cos θ = u₁v₁ + u₂v₂') + '. The resulting number measures how much the two agree in direction: positive for an acute angle, zero when perpendicular, negative when obtuse. It gives the angle back: ' + LAB.E('cos θ = u·v / (|u||v|)') + '. And ' + LAB.E('|u|cos θ') + ' is the length of the projection of ' + LAB.E('u') + ' onto ' + LAB.E('v') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي ' + LAB.E('u = (3, 1)') + ' و' + LAB.E('v = (−1, 3)') + ' — الضرب صفر، والمتجهان متعامدان.',
    en: '<b>Try this:</b> set ' + LAB.E('u = (3, 1)') + ' and ' + LAB.E('v = (−1, 3)') + ': the product is zero and the vectors are perpendicular.'
  },
  schematic: false,
  source: { label: 'Dot product', url: 'https://en.wikipedia.org/wiki/Dot_product' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var u = { x: 3, y: 1 }, v = { x: 1, y: 3 };
    var handles = [];

    var mDot = api.metric({ label: { ar: 'u·v', en: 'u·v' } });
    var mAng = api.metric({ label: { ar: 'الزاوية', en: 'Angle' } });
    var mProj = api.metric({ label: { ar: 'الإسقاط', en: 'Projection' } });
    var note = api.ui.note(api.panel, '');

    function grid() {
      return LAB.grid(st, { xmin: -3, xmax: 6, ymin: -3, ymax: 6, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });

      var ox = g.X(0), oy = g.Y(0);
      var dot = u.x * v.x + u.y * v.y;
      var lu = Math.hypot(u.x, u.y), lv = Math.hypot(v.x, v.y);
      var cos = (lu && lv) ? dot / (lu * lv) : 0;
      cos = Math.max(-1, Math.min(1, cos));
      var ang = Math.acos(cos) * 180 / Math.PI;
      var projLen = lu * cos;

      // إسقاط u على اتجاه v: نقطة القدم
      var ux = lv ? v.x / lv : 1, uy = lv ? v.y / lv : 0;
      var foot = { x: ox + ux * projLen * g.unitX(), y: oy - uy * projLen * g.unitY() };

      // خط الإسقاط المتقطع
      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,0.85)'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(g.X(u.x), g.Y(u.y)); ctx.lineTo(foot.x, foot.y); ctx.stroke();
      ctx.restore();

      // امتداد اتجاه v باهت
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.35)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + ux * (Math.abs(projLen) + 0.6) * g.unitX(), oy - uy * (Math.abs(projLen) + 0.6) * g.unitY()); ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(v.x), g.Y(v.y), { color: '#f7b23f', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, g.X(u.x), g.Y(u.y), { color: '#37d6c2', width: 3, head: 11 });
      LAB.dot(ctx, foot.x, foot.y, { r: 6, fill: '#9a8cf8' });

      LAB.label(ctx, 'v', g.X(v.x) + 14, g.Y(v.y) - 12, { size: 13, color: '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.65)' });
      LAB.label(ctx, 'u', g.X(u.x) + 12, g.Y(u.y) - 12, { size: 13, color: '#37d6c2', mono: true, weight: '800', bg: 'rgba(4,10,18,0.65)' });

      // قوس الزاوية
      ctx.save();
      ctx.strokeStyle = 'rgba(230,240,255,0.8)'; ctx.lineWidth = 1.6;
      var a1 = Math.atan2(-(v.y), v.x), a2 = Math.atan2(-(u.y), u.x);
      ctx.beginPath(); ctx.arc(ox, oy, 40, Math.min(a1, a2), Math.max(a1, a2)); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, ang.toFixed(1) + '°', ox + 54, oy - 16, { size: 11.5, color: '#eaf1fa', mono: true });

      LAB.label(ctx, 'u·v = ' + u.x + '×' + v.x + ' + ' + u.y + '×' + v.y + ' = ' + dot,
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true });

      handles = [
        { id: 'u', x: g.X(u.x), y: g.Y(u.y), r: 26 },
        { id: 'v', x: g.X(v.x), y: g.Y(v.y), r: 26 }
      ];

      mDot.set(String(dot));
      mAng.set(ang.toFixed(1) + '°');
      mProj.set(LAB.nice(projLen, 2));
      note.set(Math.abs(dot) < 0.001
        ? api.t('الضرب صفر ← المتجهان متعامدان تمامًا.', 'Zero product: the vectors are exactly perpendicular.')
        : api.t('الإسقاط ' + LAB.E(LAB.nice(projLen, 2)) + ' على اتجاه v.', 'The projection onto v is ' + LAB.E(LAB.nice(projLen, 2)) + '.'));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var gx = Math.max(-2, Math.min(5, Math.round(g.ix(p.x))));
        var gy = Math.max(-2, Math.min(5, Math.round(g.iy(p.y))));
        if (gx === 0 && gy === 0) return;
        if (id === 'u') u = { x: gx, y: gy }; else v = { x: gx, y: gy };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var dot = u.x * v.x + u.y * v.y;
      var lu = Math.hypot(u.x, u.y), lv = Math.hypot(v.x, v.y);
      var cos = (lu && lv) ? Math.max(-1, Math.min(1, dot / (lu * lv))) : 0;
      var ang = Math.acos(cos) * 180 / Math.PI;
      api.setTakeaway(api.t(
        'الزاوية ' + LAB.E(ang.toFixed(1) + '°') + ' والضرب القياسي ' + LAB.E(String(dot)) + '. ' +
          (dot === 0 ? 'صفر يعني تعامد — وهي أسرع طريقة لاختبار التعامد.' :
            dot > 0 ? 'موجب: نفس الاتجاه عمومًا، والإسقاط ' + LAB.E(LAB.nice(lu * cos, 2)) + '.' :
              'سالب: اتجاهان متضادان، والإسقاط سالب لأن ' + LAB.E('u') + ' بيبعد عن اتجاه ' + LAB.E('v') + '.'),
        'Angle ' + LAB.E(ang.toFixed(1) + '°') + ' and dot product ' + LAB.E(String(dot)) + '. ' +
          (dot === 0 ? 'Zero means perpendicular, the quickest perpendicularity test there is.' :
            dot > 0 ? 'Positive: broadly the same direction, with projection ' + LAB.E(LAB.nice(lu * cos, 2)) + '.' :
              'Negative: opposing directions, and the projection is negative because ' + LAB.E('u') + ' leans away from ' + LAB.E('v') + '.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
