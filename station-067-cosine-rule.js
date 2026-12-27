LAB.define({
  id: 'cosine-rule', num: 67, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19h16L7 7z"/><path d="M7 7v12"/></svg>',
  title: { ar: 'قانون الجيوب التمام: تعميم فيثاغورس', en: 'The cosine rule: Pythagoras, generalised' },
  subtitle: { ar: 'c² = a² + b² − 2ab·cos C', en: 'c² = a² + b² − 2ab·cos C' },
  card: {
    ar: 'اسحب الزاوية بين الضلعين. عند ' + LAB.E('90°') + ' الحد الأخير بيختفي ويرجع فيثاغورس بالظبط.',
    en: 'Drag the angle between the two sides. At ' + LAB.E('90°') + ' the last term vanishes and Pythagoras returns exactly.'
  },
  fact: {
    ar: LAB.E('c² = a² + b² − 2ab·cos C') + '. عند ' + LAB.E('C = 90°') + ' ' + LAB.E('cos C = 0') + ' فتبقى ' + LAB.E('c² = a² + b²') + '. وعند زاوية حادة ' + LAB.E('cos C > 0') + ' فالضلع الثالث أقصر، وعند زاوية منفرجة ' + LAB.E('cos C < 0') + ' فالحد بيزيد والضلع يطول. ففيثاغورس حالة خاصة من القانون ده، مش قانون منفصل.',
    en: LAB.E('c² = a² + b² − 2ab·cos C') + '. At ' + LAB.E('C = 90°') + ' ' + LAB.E('cos C = 0') + ', leaving ' + LAB.E('c² = a² + b²') + '. For an acute angle ' + LAB.E('cos C > 0') + ' so the third side is shorter; for an obtuse angle ' + LAB.E('cos C < 0') + ' the term adds and the side grows. Pythagoras is a special case of this law, not a separate one.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الزاوية ' + LAB.E('90°') + ' — c² بيبقى ' + LAB.E('a² + b²') + ' بالظبط. وخلّيها ' + LAB.E('120°') + ' — c بيطول.',
    en: '<b>Try this:</b> set the angle to ' + LAB.E('90°') + ' and c² equals ' + LAB.E('a² + b²') + ' exactly; set it to ' + LAB.E('120°') + ' and c grows.'
  },
  schematic: false,
  source: { label: 'Law of cosines', url: 'https://en.wikipedia.org/wiki/Law_of_cosines' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = 3, b = 4, C = 90;
    var handles = [];

    var mC = api.metric({ label: { ar: 'الضلع c', en: 'Side c' } });
    var mR = api.metric({ label: { ar: 'c²', en: 'c²' } });
    var mP = api.metric({ label: { ar: 'a² + b²', en: 'a² + b²' } });
    var mK = api.metric({ label: { ar: 'النوع', en: 'Type' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية C', en: 'Angle C' }, min: 20, max: 160, step: 5, value: C,
      format: function (v) { return LAB.iso(v + '°'); }, oninput: function (v) { C = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الضلع a', en: 'Side a' }, min: 1, max: 5, step: 0.5, value: a,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { a = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var rad = C * Math.PI / 180;
      var c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad));
      // المقياس يكبر مع أطول ضلع ممكن (5) حتى يملأ المثلث اللوحة.
      var unit = Math.min((w * 0.62) / 5.6, (h * 0.66) / 5);

      // الرأس C في الأصل، الضلعان a وb منه
      var ox = w * 0.18, oy = h * 0.86;
      var P = { x: ox, y: oy };
      var A1 = { x: ox + b * unit, y: oy };
      var B1 = { x: ox + a * Math.cos(rad) * unit, y: oy - a * Math.sin(rad) * unit };

      LAB.poly(ctx, [P, A1, B1], { fill: 'rgba(55,214,194,0.15)', stroke: 'rgba(55,214,194,0.95)', width: 2.4 });

      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)'; ctx.lineWidth = 2;
      var ar = Math.min(unit * 1.15, 46);
      ctx.beginPath(); ctx.arc(P.x, P.y, ar, -rad, 0); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, C + '°', P.x + ar + 20, P.y - 14, { size: 12.5, color: '#f7b23f', mono: true, weight: '800' });

      // كل تسمية تُزاح للخارج بعيدًا عن مركز المثلث حتى لا تقع على ضلع.
      var G = { x: (P.x + A1.x + B1.x) / 3, y: (P.y + A1.y + B1.y) / 3 };
      function outside(A, B, d) {
        var m = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
        var vx = m.x - G.x, vy = m.y - G.y, L = Math.hypot(vx, vy) || 1;
        return { x: m.x + vx / L * d, y: m.y + vy / L * d };
      }
      var la = outside(P, B1, 24), lb = outside(P, A1, 22), lc = outside(A1, B1, 24);
      LAB.label(ctx, 'a = ' + a.toFixed(1), la.x, la.y, { size: 11.5, color: '#93a6c0', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, 'b = ' + b, lb.x, lb.y, { size: 11.5, color: '#93a6c0', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, 'c = ' + c.toFixed(3), lc.x, lc.y, { size: 12.5, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.7)' });

      LAB.label(ctx, 'c² = ' + (a * a) + ' + ' + (b * b) + ' − 2×' + a + '×' + b + '×cos(' + C + '°) = ' + (c * c).toFixed(3),
        w / 2, h - 18, { size: 12.5, color: '#eaf1fa', mono: true });

      mC.set(c.toFixed(3));
      mR.set((c * c).toFixed(3));
      mP.set(String(a * a + b * b));
      var type = Math.abs(C - 90) < 2 ? api.t('قائم', 'right') : C < 90 ? api.t('حاد', 'acute') : api.t('منفرج', 'obtuse');
      mK.set(type);
      note.set(api.t(
        'cos(' + C + '°) = ' + Math.cos(rad).toFixed(3) + ' ← الحد الأخير ' + (-2 * a * b * Math.cos(rad)).toFixed(2),
        'cos(' + C + '°) = ' + Math.cos(rad).toFixed(3) + ' → the last term is ' + (-2 * a * b * Math.cos(rad)).toFixed(2)
      ));
    }

    function say() {
      var rad = C * Math.PI / 180;
      var c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad));
      api.setTakeaway(api.t(
        C === 90
          ? 'الزاوية ' + LAB.E('90°') + ': ' + LAB.E('cos = 0') + ' فالحد الأخير اختفى، و' + LAB.E('c² = ' + (a * a + b * b) + ' = a² + b²') + ' — فيثاغورس بالظبط.'
          : 'الزاوية ' + LAB.E(C + '°') + ': ' + LAB.E('c² = ' + (c * c).toFixed(3)) + ' مقابل ' + LAB.E('a² + b² = ' + (a * a + b * b)) + '. ' + (C < 90 ? 'حاد فـcos موجب والضلع أقصر.' : 'منفرج فـcos سالب والضلع أطول.'),
        C === 90
          ? 'At ' + LAB.E('90°') + ' ' + LAB.E('cos = 0') + ', the last term vanishes and ' + LAB.E('c² = ' + (a * a + b * b) + ' = a² + b²') + ': Pythagoras exactly.'
          : 'At ' + LAB.E(C + '°') + ', ' + LAB.E('c² = ' + (c * c).toFixed(3)) + ' against ' + LAB.E('a² + b² = ' + (a * a + b * b)) + '. ' + (C < 90 ? 'Acute: cos is positive and the side is shorter.' : 'Obtuse: cos is negative and the side is longer.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
