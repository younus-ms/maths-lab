LAB.define({
  id: 'tan-slope', num: 65, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19h16"/><path d="M4 19L18 6"/><path d="M18 6v13"/></svg>',
  title: { ar: 'الظل: ميل الخط اللي بيعدّي من المركز', en: 'Tangent: the slope of the line through the origin' },
  subtitle: { ar: 'tan θ = sin θ / cos θ', en: 'tan θ = sin θ / cos θ' },
  card: {
    ar: 'حرّك الزاوية وشوف الخط بيتحدّر. الظل هو الميل — ولذلك بينفجر عند ' + LAB.E('90°') + '.',
    en: 'Move the angle and watch the line tilt. Tangent is the slope, which is why it blows up at ' + LAB.E('90°') + '.'
  },
  fact: {
    ar: LAB.E('tan θ = sin θ / cos θ') + ' = الميل. عند ' + LAB.E('45°') + ' الظل ' + LAB.E('1') + ' (ميل 45°)، وعند ' + LAB.E('30°') + ' يكون ' + LAB.E('0.577') + '. وعند ' + LAB.E('90°') + ' ' + LAB.E('cos = 0') + ' فالقسمة على صفر: الظل غير معرّف والخط رأسي. والقيمة بتتكرر كل ' + LAB.E('180°') + ' لأن الميل بيتكرر.',
    en: LAB.E('tan θ = sin θ / cos θ') + ', the slope. At ' + LAB.E('45°') + ' the tangent is ' + LAB.E('1') + ' (a 45° slope); at ' + LAB.E('30°') + ' it is ' + LAB.E('0.577') + '. At ' + LAB.E('90°') + ' ' + LAB.E('cos = 0') + ', so the division fails: the tangent is undefined and the line is vertical. The value repeats every ' + LAB.E('180°') + ' because the slope does.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قرّب الزاوية من ' + LAB.E('90°') + ' — الظل بيكبر بسرعة جدًا. عدّي ' + LAB.E('90°') + ' — بيقفز للناحية السالبة.',
    en: '<b>Try this:</b> approach ' + LAB.E('90°') + ': the tangent races upward. Pass it and the value jumps to the negative side.'
  },
  schematic: false,
  source: { label: 'Tangent (trigonometric function)', url: 'https://en.wikipedia.org/wiki/Trigonometric_functions' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var deg = 30;
    var handles = [], g;

    var mT = api.metric({ label: { ar: 'tan θ', en: 'tan θ' } });
    var mM = api.metric({ label: { ar: 'الميل', en: 'Slope' } });
    var mZ = api.metric({ label: { ar: 'الحالة', en: 'Status' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -2, xmax: 2, ymin: -4, ymax: 4, pad: { l: 34, r: 20, t: 14, b: 26 } });
      g.clear(); g.axes({ stepX: 1, stepY: 2, ticks: 4 });

      var rad = deg * Math.PI / 180;
      var m = Math.tan(rad);
      var vertical = Math.abs(Math.cos(rad)) < 1e-6;

      // الخط من المركز بميل tan
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      if (vertical) { ctx.moveTo(g.X(0), g.Y(-4)); ctx.lineTo(g.X(0), g.Y(4)); }
      else { ctx.moveTo(g.X(-2), g.Y(-2 * m)); ctx.lineTo(g.X(2), g.Y(2 * m)); }
      ctx.stroke();
      ctx.restore();

      // دائرة الوحدة والنقطة
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(g.X(0), g.Y(0), g.unitX(), 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      var P = { x: g.X(Math.cos(rad)), y: g.Y(Math.sin(rad)) };
      LAB.dot(ctx, P.x, P.y, { r: 7, fill: '#37d6c2' });
      LAB.dot(ctx, g.X(0), g.Y(0), { r: 4, fill: '#eaf1fa' });

      // مثلث الميل
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = 'rgba(55,214,194,0.6)';
      ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(P.x, g.Y(0)); ctx.stroke();
      ctx.restore();

      handles = [{ id: 'a', x: P.x, y: P.y, r: 26 }];

      LAB.label(ctx, vertical ? 'tan غير معرّف' : 'tan = ' + m.toFixed(3), w / 2, h - 18, {
        size: 15, color: vertical ? '#ef6472' : '#eaf1fa', mono: true, weight: '800'
      });
      LAB.label(ctx, deg + '°', P.x + 26, P.y - 14, { size: 12, color: '#37d6c2', mono: true });

      mT.set(vertical ? '—' : m.toFixed(3));
      mM.set(vertical ? api.t('رأسي', 'vertical') : m.toFixed(3));
      mZ.set(vertical ? api.t('غير معرّف', 'undefined') : api.t('معرّف', 'defined'));
      mZ.tone(vertical ? '#ef6472' : '#5bd97a');
      note.set(api.t(
        LAB.E('sin/cos = ' + Math.sin(rad).toFixed(3) + '/' + Math.cos(rad).toFixed(3)),
        LAB.E('sin/cos = ' + Math.sin(rad).toFixed(3) + '/' + Math.cos(rad).toFixed(3))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        var rad = Math.atan2(g.iy(p.y), g.ix(p.x));
        var d = rad * 180 / Math.PI;
        if (d < -90) d += 360;
        deg = Math.max(-89, Math.min(89, Math.round(d)));
        if (Math.abs(deg) === 90) deg = 89;
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rad = deg * Math.PI / 180;
      api.setTakeaway(api.t(
        'الزاوية ' + LAB.E(deg + '°') + ' ← الميل ' + LAB.E(Math.tan(rad).toFixed(3)) + '. الظل هو ميل نصف القطر، ولذلك ما بيتعرّفش عند ' + LAB.E('90°') + ' حيث الخط رأسي (الميل غير معرّف).',
        'Angle ' + LAB.E(deg + '°') + ' gives slope ' + LAB.E(Math.tan(rad).toFixed(3)) + '. The tangent is the radius slope, so it is undefined at ' + LAB.E('90°') + ' where the line is vertical.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
