LAB.define({
  id: 'variable-box', num: 16, category: 'algebra',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="9" width="7" height="6" rx="1.5"/><path d="M13 12h4"/><path d="M20 9v6"/></svg>',
  title: { ar: 'المتغيّر صندوق: بيدخل رقم ويخرج رقم', en: 'A variable is a box: a number goes in, another comes out' },
  subtitle: { ar: 'التعبير كآلة', en: 'An expression as a machine' },
  card: {
    ar: 'اسحب المدخل x وشوف الآلة بتعمل إيه: تضرب في ' + LAB.E('3') + ' بعدين تجمع ' + LAB.E('2') + '. المتغيّر مجهول في المقدار، مش مجهول في النوع.',
    en: 'Drag the input x and watch the machine: multiply by ' + LAB.E('3') + ', then add ' + LAB.E('2') + '. A variable is unknown in value, not in kind.'
  },
  fact: {
    ar: 'التعبير ' + LAB.E('3x + 2') + ' وصفة: خد ' + LAB.E('x') + '، اضربه في ' + LAB.E('3') + '، وزوّد ' + LAB.E('2') + '. عند ' + LAB.E('x = 4') + ' الناتج ' + LAB.E('14') + '. الـ ' + LAB.E('x') + ' مش «شيء» غامض — هو مكان لرقم، والقوانين العادية شغالة عليه: ' + LAB.E('3(x+1) = 3x + 3') + '. والتعبير نفسه مش معادلة: ' + LAB.E('3x+2') + ' مالوش قيمة واحدة إلا لما تحدد ' + LAB.E('x') + '.',
    en: 'The expression ' + LAB.E('3x + 2') + ' is a recipe: take ' + LAB.E('x') + ', multiply by ' + LAB.E('3') + ', add ' + LAB.E('2') + '. At ' + LAB.E('x = 4') + ' the result is ' + LAB.E('14') + '. The ' + LAB.E('x') + ' is not a mysterious object: it is a place for a number, and ordinary rules apply to it, ' + LAB.E('3(x+1) = 3x + 3') + '. The expression is not an equation either: ' + LAB.E('3x+2') + ' has no single value until ' + LAB.E('x') + ' is chosen.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي x = ' + LAB.E('0') + ' — الناتج ' + LAB.E('2') + '، مش صفر. الحد الثابت بيفضل موجود.',
    en: '<b>Try this:</b> set x = ' + LAB.E('0') + '. The output is ' + LAB.E('2') + ', not zero: the constant term stays.'
  },
  schematic: true,
  source: { label: 'Variable (mathematics); expression evaluation', url: 'https://en.wikipedia.org/wiki/Variable_(mathematics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var x = 4;
    var A = 3, B = 2;
    var handles = [];

    var mX = api.metric({ label: { ar: 'المدخل x', en: 'Input x' } });
    var mY = api.metric({ label: { ar: 'المخرج 3x + 2', en: 'Output 3x + 2' } });
    var mC = api.metric({ label: { ar: '3x', en: '3x' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'المعامل', en: 'Coefficient' }, min: 1, max: 6, step: 1, value: A,
      format: function (v) { return String(v); }, oninput: function (v) { A = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الثابت', en: 'Constant' }, min: -5, max: 8, step: 1, value: B,
      format: function (v) { return String(v); }, oninput: function (v) { B = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // ثلاثة صناديق: مدخل → (×A) → (+B) → مخرج، مرتبة من اليسار لليمين
      var y = h * 0.34, bh = Math.min(64, h * 0.2), bw = Math.min(120, w * 0.18);
      var gap = (w - 3 * bw) / 4;
      var xs = [gap, gap * 2 + bw, gap * 3 + bw * 2];

      function box(i, label, value, color) {
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(xs[i], y, bw, bh, 12); else ctx.rect(xs[i], y, bw, bh);
        ctx.fillStyle = color + '22';
        ctx.fill();
        ctx.strokeStyle = color + 'cc';
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, label, xs[i] + bw / 2, y - 12, { size: 11, color: '#93a6c0' });
        LAB.label(ctx, value, xs[i] + bw / 2, y + bh / 2, { size: Math.min(26, bw * 0.3), color: '#eaf1fa', mono: true, weight: '800' });
      }

      box(0, 'x', String(x), '#37d6c2');
      box(1, '× ' + A, String(A * x), '#f7b23f');
      box(2, '+ ' + B, String(A * x + B), '#5bd97a');

      // أسهم بين الصناديق
      LAB.arrow(ctx, xs[0] + bw + 6, y + bh / 2, xs[1] - 6, y + bh / 2, { color: 'rgba(147,166,192,0.7)', width: 1.8, head: 7 });
      LAB.arrow(ctx, xs[1] + bw + 6, y + bh / 2, xs[2] - 6, y + bh / 2, { color: 'rgba(147,166,192,0.7)', width: 1.8, head: 7 });

      // جدول قيم سريع
      var ty = h * 0.66;
      LAB.label(ctx, api.t('جدول القيم', 'table of values'), w / 2, ty - 16, { size: 11.5, color: '#6b7f99' });
      var cols = [0, 1, 2, 3, 4, 5];
      var cw = Math.min(72, (w - 80) / cols.length);
      var sx = (w - cw * cols.length) / 2;
      cols.forEach(function (c, i) {
        var cx = sx + i * cw + cw / 2;
        LAB.label(ctx, String(c), cx, ty + 6, { size: 11, color: c === x ? '#37d6c2' : '#93a6c0', mono: true, weight: c === x ? '800' : '600' });
        LAB.label(ctx, String(A * c + B), cx, ty + 26, { size: 12, color: c === x ? '#5bd97a' : '#6b7f99', mono: true });
      });

      // مقبض x على شريط
      var barY = h - 24, barX0 = 40, barX1 = w - 40;
      ctx.strokeStyle = 'rgba(120,160,200,0.35)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(barX0, barY); ctx.lineTo(barX1, barY); ctx.stroke();
      var px = barX0 + (x / 6) * (barX1 - barX0);
      LAB.dot(ctx, px, barY, { r: 8, fill: '#37d6c2' });
      handles = [{ id: 'x', x: px, y: barY, r: 26 }];

      mX.set(String(x));
      mY.set(String(A * x + B));
      mC.set(String(A * x));
      note.set(api.t(
        LAB.E(A + '×' + x + ' + ' + B + ' = ' + (A * x) + ' + ' + B + ' = ' + (A * x + B)),
        LAB.E(A + '×' + x + ' + ' + B + ' = ' + (A * x) + ' + ' + B + ' = ' + (A * x + B))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var barX0 = 40, barX1 = st.w - 40;
        x = Math.max(0, Math.min(6, Math.round((p.x - barX0) / (barX1 - barX0) * 6)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'الآلة بتحوّل ' + LAB.E('x = ' + x) + ' إلى ' + LAB.E(A + 'x + ' + B + ' = ' + (A * x + B)) + '. ترتيب العمليات ثابت: الضرب قبل الجمع — لو عكست الترتيب طلعت قيمة مختلفة.',
        'The machine turns ' + LAB.E('x = ' + x) + ' into ' + LAB.E(A + 'x + ' + B + ' = ' + (A * x + B)) + '. The order is fixed: multiply before adding. Reverse it and the value changes.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
