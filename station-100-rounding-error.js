LAB.define({
  id: 'rounding-error', num: 100, category: 'percent',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18h16"/><path d="M9 18V8M15 18v-6"/><path d="M4 8h16" stroke-dasharray="3 3"/></svg>',
  title: { ar: 'التقريب والخطأ: الحد اللي بتقف عنده', en: 'Rounding and error: the limit you stop at' },
  subtitle: { ar: 'الخطأ الأقصى نصف خطوة التقريب', en: 'The largest error is half a rounding step' },
  card: {
    ar: 'حرّك القيمة وغيّر خطوة التقريب — وشوف الخطأ المطلق والنسبي، وامتى تتجمع الأخطاء لما تجمع أعداد مقرّبة.',
    en: 'Move the value, change the rounding step, and watch the absolute and relative error, plus how errors pile up when rounded numbers are summed.'
  },
  fact: {
    ar: 'التقريب لأقرب خطوة ' + LAB.E('h') + ' بيضمن إن الخطأ المطلق ' + LAB.E('|x − round(x)| ≤ h/2') + '. والخطأ النسبي ' + LAB.E('|x − round(x)| / |x|') + ' هو اللي يهم في القياسات: خطأ ' + LAB.E('0.5') + ' في ' + LAB.E('1000') + ' تافه، وفي ' + LAB.E('2') + ' كارثة. وعند جمع أعداد مقرّبة، الأخطاء بتتجمع في أسوأ الحالات خطيًا مع عدد الأعداد — فتقريب كل حد على حدة ثم الجمع مش نفس تقريب المجموع، وده سبب اختلاف النتائج في الحسابات الطويلة.',
    en: 'Rounding to the nearest step ' + LAB.E('h') + ' guarantees an absolute error of at most ' + LAB.E('h/2') + '. The relative error ' + LAB.E('|x − round(x)| / |x|') + ' is what matters in measurements: an error of ' + LAB.E('0.5') + ' is negligible in ' + LAB.E('1000') + ' and disastrous in ' + LAB.E('2') + '. When rounded numbers are added, errors accumulate at worst linearly in the count, so rounding each term and then summing is not the same as rounding the sum: that is why long calculations drift.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قرّب عشرة أعداد لخطوة ' + LAB.E('1') + ' ثم اجمعهم — شوف الفرق عن المجموع الحقيقي.',
    en: '<b>Try this:</b> round ten numbers to a step of ' + LAB.E('1') + ' and add them: compare with the true sum.'
  },
  schematic: false,
  source: { label: 'Rounding; approximation error', url: 'https://en.wikipedia.org/wiki/Rounding' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var x = 3.14159;
    var h = 0.1;
    var demo = false;

    var mRounded = api.metric({ label: { ar: 'المقرّب', en: 'Rounded' } });
    var mAbs = api.metric({ label: { ar: 'الخطأ المطلق', en: 'Absolute error' } });
    var mRel = api.metric({ label: { ar: 'الخطأ النسبي', en: 'Relative error' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'القيمة', en: 'Value' }, min: 0, max: 10, step: 0.001, value: x,
      format: function (v) { return LAB.iso(v.toFixed(3)); }, oninput: function (v) { x = v; draw(); say(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'خطوة التقريب', en: 'Rounding step' },
      options: [
        { value: 10, label: '10' }, { value: 1, label: '1' },
        { value: 0.1, label: '0.1' }, { value: 0.01, label: '0.01' }
      ],
      value: h,
      onchange: function (v) { h = v; draw(); say(); }
    });

    function roundTo(v, step) { return Math.round(v / step) * step; }

    function draw() {
      var ctx = st.ctx, w = st.w, hh = st.h;
      ctx.clearRect(0, 0, w, hh);
      var bg = ctx.createLinearGradient(0, 0, 0, hh);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, hh);

      var r = roundTo(x, h);
      var err = x - r;

      // خط الأعداد حول x: من r - 2h إلى r + 2h
      var lo = r - 2 * h, hi = r + 2 * h;
      var x0 = 70, x1 = w - 70, y0 = hh * 0.34;
      var sx = function (v) { return x0 + (v - lo) / (hi - lo) * (x1 - x0); };

      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
      ctx.restore();

      // حدود الخانات (منتصف المسافة بين قيم التقريب)
      for (var k = -2; k <= 2; k++) {
        var v = r + k * h;
        if (v < lo - 1e-9 || v > hi + 1e-9) continue;
        LAB.dot(ctx, sx(v), y0, { r: k === 0 ? 9 : 5, fill: k === 0 ? '#37d6c2' : 'rgba(147,166,192,0.6)' });
        LAB.label(ctx, LAB.nice(v, 4), sx(v), y0 + 26, { size: 10.5, color: '#93a6c0', mono: true });
        if (k < 2) {
          var mid = sx(v + h / 2);
          ctx.save();
          ctx.strokeStyle = 'rgba(255,125,144,0.45)'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 4]);
          ctx.beginPath(); ctx.moveTo(mid, y0 - 26); ctx.lineTo(mid, y0 + 12); ctx.stroke();
          ctx.restore();
        }
      }

      // القيمة الحقيقية
      LAB.arrow(ctx, sx(x), y0 - 62, sx(x), y0 - 14, { color: '#f7b23f', width: 3, head: 10 });
      LAB.label(ctx, 'x = ' + x.toFixed(3), sx(x), y0 - 76, { size: 13, color: '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.8)' });

      // قوس الخطأ
      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx(r), y0 - 6); ctx.lineTo(sx(r), y0 - 34); ctx.lineTo(sx(x), y0 - 34); ctx.lineTo(sx(x), y0 - 6); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'error ' + err.toFixed(4), (sx(r) + sx(x)) / 2, y0 - 48,
        { size: 12, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.8)' });

      // تجميع الأخطاء
      var sumTrue = 0, sumRounded = 0;
      for (var i = 0; i < 10; i++) {
        var v2 = 1 + i * 0.87 + 0.37;
        sumTrue += v2;
        sumRounded += roundTo(v2, h);
      }
      var drift = sumRounded - sumTrue;
      LAB.label(ctx, 'sum of 10 rounded: ' + sumRounded.toFixed(3) + '   true: ' + sumTrue.toFixed(3) + '   drift: ' + (drift >= 0 ? '+' : '') + drift.toFixed(3),
        w / 2, hh - 40, { size: 12.5, color: '#eaf1fa', mono: true, weight: '700' });
      LAB.label(ctx, 'max |error| ≤ h/2 = ' + (h / 2).toFixed(3) + '   ·   max drift ≤ 10 × h/2 = ' + (10 * h / 2).toFixed(3),
        w / 2, hh - 16, { size: 12, color: '#93a6c0', mono: true });

      mRounded.set(LAB.nice(r, 4));
      mAbs.set(Math.abs(err).toFixed(4));
      mRel.set((Math.abs(err) / Math.abs(x) * 100).toFixed(2) + '%');
      note.set(api.t(
        'كل قيمة تقع بين خطين متقطعين بتقرّب لنفس النقطة — والخطأ ما بيعدّيش ' + LAB.E((h / 2).toFixed(3)) + '.',
        'Every value between two dashed marks rounds to the same point, and the error never exceeds ' + LAB.E((h / 2).toFixed(3)) + '.'
      ));
    }

    function say() {
      var r = roundTo(x, h);
      var err = Math.abs(x - r);
      api.setTakeaway(api.t(
        'الخطأ ' + LAB.E(err.toFixed(4)) + ' أقل من نصف الخطوة ' + LAB.E((h / 2).toFixed(3)) + '، ونسبيًا ' + LAB.E((err / Math.abs(x) * 100).toFixed(2) + '%') + '. ولو جمعت عشرة أعداد مقرّبة، الخطأ ممكن يوصل ' + LAB.E((10 * h / 2).toFixed(2)) + ' — عشان كده بنقرّب في آخر الحساب مش في أوله.',
        'The error is ' + LAB.E(err.toFixed(4)) + ', under half a step (' + LAB.E((h / 2).toFixed(3)) + '), which is ' + LAB.E((err / Math.abs(x) * 100).toFixed(2) + '%') + ' relatively. Adding ten rounded numbers can drift by up to ' + LAB.E((10 * h / 2).toFixed(2)) + ', which is why rounding belongs at the end of a calculation, not the start.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
