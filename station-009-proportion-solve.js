LAB.define({
  id: 'proportion-solve', num: 9, category: 'fractions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="6" width="7" height="12" rx="1.5"/><rect x="13.5" y="6" width="7" height="12" rx="1.5"/><path d="M10.5 12h3"/></svg>',
  title: { ar: 'التناسب: الطرف المجهول', en: 'Proportion: the unknown side' },
  subtitle: { ar: 'الضرب التبادلي', en: 'Cross multiplication' },
  card: {
    ar: 'مستطيلان متشابهان: ' + LAB.E('a/b = c/x') + '. اسحب عرض التاني وشوف x بيتحرك معاه — والضرب التبادلي بيتساوى دايمًا.',
    en: 'Two similar rectangles with ' + LAB.E('a/b = c/x') + '. Drag the second one and x follows, while the cross products stay equal.'
  },
  fact: {
    ar: 'التناسب ' + LAB.E('a/b = c/x') + ' يعني النسبتين متساويتين، ومنه ' + LAB.E('a·x = b·c') + ' فـ' + LAB.E('x = bc/a') + '. ده مش «حيلة»: لو ضربت الطرفين في ' + LAB.E('bx') + ' الاتنين بيتحولوا لنفس الشكل. مثال: ' + LAB.E('2/3 = 4/x') + ' ← ' + LAB.E('2x = 12') + ' ← ' + LAB.E('x = 6') + '. ولو a = 0 التناسب مش معرّف، لأن القسمة على صفر ممنوعة.',
    en: 'The proportion ' + LAB.E('a/b = c/x') + ' says two ratios are equal, so ' + LAB.E('a·x = b·c') + ' and ' + LAB.E('x = bc/a') + '. That is not a trick: multiplying both sides by ' + LAB.E('bx') + ' makes them the same statement. For example ' + LAB.E('2/3 = 4/x') + ' gives ' + LAB.E('2x = 12') + ' and ' + LAB.E('x = 6') + '. With a = 0 the proportion is undefined, since division by zero is not allowed.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي c = ' + LAB.E('a') + ' — المستطيلان يبقوا متطابقين وx = b بالظبط.',
    en: '<b>Try this:</b> set c = ' + LAB.E('a') + '. The rectangles become identical and x = b exactly.'
  },
  schematic: false,
  source: { label: 'Proportionality; cross multiplication', url: 'https://en.wikipedia.org/wiki/Proportionality_(mathematics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    var a = 2, b = 3, c = 4;
    var handles = [];

    var mX = api.metric({ label: { ar: 'المجهول x', en: 'Unknown x' } });
    var mC1 = api.metric({ label: { ar: 'a · x', en: 'a · x' } });
    var mC2 = api.metric({ label: { ar: 'b · c', en: 'b · c' } });
    var mK = api.metric({ label: { ar: 'معامل التكبير', en: 'Scale factor' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الارتفاع b', en: 'Height b' }, min: 1, max: 6, step: 1, value: b,
      format: function (v) { return String(v); }, oninput: function (v) { b = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x = b * c / a;
      // مقياس مشترك حتى يدخل المستطيلان في اللوحة
      var maxW = Math.max(a, c) + 1, maxH = Math.max(b, x) + 1;
      var availW = (w - 90) / 2, availH = h * 0.62;
      var s = Math.min(availW / maxW, availH / maxH);
      var baseY = h * 0.80;

      function rect(ox, wUnits, hUnits, color, labelTop) {
        var rw = wUnits * s, rh = hUnits * s;
        ctx.save();
        ctx.beginPath();
        ctx.rect(ox, baseY - rh, rw, rh);
        ctx.fillStyle = color; ctx.fill();
        ctx.strokeStyle = color.replace(/0\.\d+\)/, '0.95)'); ctx.lineWidth = 1.8; ctx.stroke();
        ctx.restore();
        LAB.label(ctx, labelTop, ox + rw / 2, baseY - rh - 14, { size: 12.5, color: '#eaf1fa', mono: true, weight: '800' });
        // أسماء الأضلاع
        LAB.label(ctx, String(wUnits), ox + rw / 2, baseY + 14, { size: 12, color: '#93a6c0', mono: true });
        LAB.label(ctx, String(+hUnits.toFixed(2)), ox - 12, baseY - rh / 2, { size: 12, color: '#93a6c0', mono: true, align: 'right' });
        return { x: ox, y: baseY - rh, w: rw, h: rh };
      }

      var r1 = rect(w * 0.06, a, b, 'rgba(55,214,194,0.22)', a + ' × ' + b);
      var r2 = rect(w * 0.56, c, x, 'rgba(247,178,63,0.22)', c + ' × ' + LAB.nice(x));

      // خط التناسب
      LAB.label(ctx, 'a / b  =  c / x', w / 2, h * 0.10, { size: 17, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, a + '/' + b + '  =  ' + c + '/' + (+LAB.nice(x)), w / 2, h * 0.10 + 22, { size: 13, color: '#93a6c0', mono: true });

      // مقبض عرض المستطيل التاني
      handles = [{ id: 'c', x: r2.x + r2.w, y: baseY - r2.h / 2, r: 26 }];
      LAB.dot(ctx, r2.x + r2.w, baseY - r2.h / 2, { r: 7, fill: '#f7b23f' });

      mX.set(LAB.nice(x));
      mC1.set(LAB.nice(a*x));
      mC2.set((b * c).toFixed(2));
      mK.set(LAB.nice(c/a,3));
      note.set(api.t(
        LAB.E('x = b·c/a = ' + b + '×' + c + '/' + a + ' = ' + LAB.nice(x)),
        LAB.E('x = b·c/a = ' + b + '×' + c + '/' + a + ' = ' + LAB.nice(x))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x = b * c / a;
        var maxW = Math.max(a, c) + 1, maxH = Math.max(b, x) + 1;
        var s = Math.min((st.w - 90) / 2 / maxW, st.h * 0.62 / maxH);
        var ox = st.w * 0.56;
        var v = (p.x - ox) / s;
        c = Math.max(1, Math.min(12, Math.round(v)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var x = b * c / a;
      api.setTakeaway(api.t(
        LAB.E(a + '/' + b + ' = ' + c + '/' + LAB.nice(x)) + ' ← ' + LAB.E(a + ' × ' + LAB.nice(x) + ' = ' + b + ' × ' + c + ' = ' + LAB.nice(a*x)) + '. الضرب التبادلي بيتساوى دايمًا، وده اللي بيخلي التناسب معادلة قابلة للحل.',
        LAB.E(a + '/' + b + ' = ' + c + '/' + LAB.nice(x)) + ' gives ' + LAB.E(a + ' × ' + LAB.nice(x) + ' = ' + b + ' × ' + c + ' = ' + LAB.nice(a*x)) + '. The cross products are always equal, which is what makes a proportion solvable.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
