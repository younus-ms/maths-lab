LAB.define({
  id: 'sine-rule', num: 66, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19h16L9 6z"/><path d="M9 6v13"/></svg>',
  title: { ar: 'قانون الجيوب: النسبة ثابتة في أي مثلث', en: 'The sine rule: one ratio for any triangle' },
  subtitle: { ar: 'a/sin A = b/sin B = c/sin C', en: 'a/sin A = b/sin B = c/sin C' },
  card: {
    ar: 'اسحب رأس المثلث. كل ضلع مقسوم على جيب الزاوية المقابلة بيفضل نفس الرقم.',
    en: 'Drag a vertex. Each side divided by the sine of its opposite angle stays the same number.'
  },
  fact: {
    ar: LAB.E('a/sin A = b/sin B = c/sin C = 2R') + '، حيث ' + LAB.E('R') + ' نصف قطر الدائرة المحيطة بالمثلث. القانون بيشتغل في أي مثلث (مش قائم بس)، وبيستخدم لما تعرف ضلعًا وزاويتين أو ضلعين وزاوية غير محصورة. مثال: ' + LAB.E('A = 30°') + ' و' + LAB.E('a = 5') + ' ← النسبة ' + LAB.E('10') + '، فلو ' + LAB.E('B = 90°') + ' فـ' + LAB.E('b = 10') + '.',
    en: LAB.E('a/sin A = b/sin B = c/sin C = 2R') + ', where ' + LAB.E('R') + ' is the circumradius. It holds in every triangle, not only right ones, and it is the tool when you know a side with two angles, or two sides and a non-included angle. For example ' + LAB.E('A = 30°') + ' with ' + LAB.E('a = 5') + ' gives ratio ' + LAB.E('10') + ', so ' + LAB.E('B = 90°') + ' forces ' + LAB.E('b = 10') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الرأس — النسب الثلاثة بتفضل متساوية، وده اللي بيخلي القانون أداة قياس.',
    en: '<b>Try this:</b> drag the vertex: all three ratios stay equal, which is what makes the rule a measuring tool.'
  },
  schematic: false,
  source: { label: 'Law of sines', url: 'https://en.wikipedia.org/wiki/Law_of_sines' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var A = 50, B = 70;      // زاويتان بالدرجات
    var handles = [];

    var mR = api.metric({ label: { ar: 'النسبة a/sin A', en: 'Ratio a/sin A' } });
    var mB = api.metric({ label: { ar: 'b/sin B', en: 'b/sin B' } });
    var mC = api.metric({ label: { ar: 'c/sin C', en: 'c/sin C' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية A', en: 'Angle A' }, min: 15, max: 120, step: 5, value: A,
      format: function (v) { return LAB.iso(v + '°'); }, oninput: function (v) { A = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية B', en: 'Angle B' }, min: 15, max: 120, step: 5, value: B,
      format: function (v) { return LAB.iso(v + '°'); }, oninput: function (v) { B = Math.min(v, 175 - A); draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var C = 180 - A - B;
      // أضلاع بالجيوب، مقياسها لتناسب اللوحة
      var sa = Math.sin(A * Math.PI / 180), sb = Math.sin(B * Math.PI / 180), sc = Math.sin(C * Math.PI / 180);
      var k = 1 / Math.max(sa, sb, sc);
      var a = sa * k * 3.4, b = sb * k * 3.4, c = sc * k * 3.4;

      // نضع الضلع c أفقيًا: A على اليسار، B على اليمين، C أعلى
      var unit = Math.min((w * 0.62) / 3.6, (h * 0.62) / 3.6);
      var ox = w * 0.19, oy = h * 0.84;
      var PA = { x: ox, y: oy }, PB = { x: ox + c * unit, y: oy };
      // الرأس C من تقاطع: بُعدها عن A هو b وعن B هو a
      var x = (b * b + c * c - a * a) / (2 * c);
      var y = Math.sqrt(Math.max(0, b * b - x * x));
      var PC = { x: ox + x * unit, y: oy - y * unit };

      LAB.poly(ctx, [PA, PB, PC], { fill: 'rgba(55,214,194,0.14)', stroke: 'rgba(55,214,194,0.95)', width: 2.4 });

      LAB.label(ctx, 'A ' + A + '°', PA.x + 34, PA.y - 16, { size: 11.5, color: '#f7b23f', mono: true });
      LAB.label(ctx, 'B ' + B + '°', PB.x - 34, PB.y - 16, { size: 11.5, color: '#f7b23f', mono: true });
      LAB.label(ctx, 'C ' + C + '°', PC.x, PC.y - 16, { size: 11.5, color: '#f7b23f', mono: true });

      LAB.label(ctx, 'a = ' + a.toFixed(2), (PB.x + PC.x) / 2 + 16, (PB.y + PC.y) / 2, { size: 11, color: '#9a8cf8', mono: true, align: 'left' });
      LAB.label(ctx, 'b = ' + b.toFixed(2), (PA.x + PC.x) / 2 - 16, (PA.y + PC.y) / 2, { size: 11, color: '#9a8cf8', mono: true, align: 'right' });
      LAB.label(ctx, 'c = ' + c.toFixed(2), (PA.x + PB.x) / 2, PA.y + 16, { size: 11, color: '#9a8cf8', mono: true });

      var r1 = a / sa, r2 = b / sb, r3 = c / sc;
      LAB.label(ctx, 'a/sinA = ' + r1.toFixed(3) + '   b/sinB = ' + r2.toFixed(3) + '   c/sinC = ' + r3.toFixed(3),
        w / 2, h - 18, { size: 12.5, color: '#eaf1fa', mono: true });

      mR.set(r1.toFixed(3)); mB.set(r2.toFixed(3)); mC.set(r3.toFixed(3));
      note.set(api.t(
        'الزوايا ' + LAB.E(A + '°, ' + B + '°, ' + C + '°') + ' ومجموعها ' + LAB.E('180°') + '.',
        'Angles ' + LAB.E(A + '°, ' + B + '°, ' + C + '°') + ' summing to ' + LAB.E('180°') + '.'
      ));
    }

    function say() {
      var C = 180 - A - B;
      api.setTakeaway(api.t(
        'الزوايا ' + LAB.E(A + '°, ' + B + '°, ' + C + '°') + ': النسب الثلاثة متساوية (' + LAB.E('≈2.6') + ' هنا). كل ما تعرف زاويتين وضلعًا، تقدر تحسب الباقي — وده استخدام القانون في القياس.',
        'Angles ' + LAB.E(A + '°, ' + B + '°, ' + C + '°') + ': all three ratios are equal (about ' + LAB.E('2.6') + ' here). Given two angles and one side, everything else follows, which is how the rule measures the world.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
