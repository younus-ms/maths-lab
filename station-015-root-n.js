LAB.define({
  id: 'root-n', num: 15, category: 'powers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 14l4-6 4 12 4-14 4 8"/></svg>',
  title: { ar: 'الجذر النوني: بنقترب خطوة خطوة', en: 'The nth root: closing in one step at a time' },
  subtitle: { ar: 'طريقة نيوتن', en: "Newton's method, visible" },
  card: {
    ar: 'مفيش زر بيعطي ' + LAB.E('∛100') + ' بالظبط. المحطة بتحسبه بتقريب متكرر — دوس «خطوة» وشوف الرقم بيثبت.',
    en: 'No button gives ' + LAB.E('∛100') + ' exactly. This station computes it by repeated approximation: press step and watch the number settle.'
  },
  fact: {
    ar: 'الجذر النوني ' + LAB.E('x = N^(1/n)') + ' هو حل ' + LAB.E('x^n = N') + '. طريقة نيوتن بتبدأ بتخمين ' + LAB.E('x₀') + ' وتكرر ' + LAB.E('x ← ((n−1)x + N/x^(n−1))/n') + '، وكل خطوة بتقرب للناتج بسرعة. مثال: ' + LAB.E('∛100 = 4.641588…') + '، وثلاث خطوات من تخمين ' + LAB.E('5') + ' بتدّي دقة عالية. الطريقة نفسها هي اللي الآلة الحاسبة بتستخدمها.',
    en: 'The nth root ' + LAB.E('x = N^(1/n)') + ' solves ' + LAB.E('x^n = N') + '. Newton\'s method starts from a guess ' + LAB.E('x₀') + ' and repeats ' + LAB.E('x ← ((n−1)x + N/x^(n−1))/n') + '; each step closes in fast. For example ' + LAB.E('∛100 = 4.641588…') + ', and three steps from a guess of ' + LAB.E('5') + ' already reach high accuracy. This is the same method a calculator uses.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي N = ' + LAB.E('100') + ' وn = ' + LAB.E('3') + '، ودوس «خطوة» ثلاث مرات — الرقم بيثبت على ' + LAB.E('4.6416') + '.',
    en: '<b>Try this:</b> set N = ' + LAB.E('100') + ' and n = ' + LAB.E('3') + ', then press step three times: the value settles at ' + LAB.E('4.6416') + '.'
  },
  schematic: false,
  source: { label: 'nth root; Newton’s method', url: 'https://en.wikipedia.org/wiki/Nth_root' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52 });
    var N = 100, n = 3, x = 5, iters = [];

    var mX = api.metric({ label: { ar: 'التقريب الحالي', en: 'Current guess' } });
    var mF = api.metric({ label: { ar: 'x^n − N', en: 'x^n − N' } });
    var mI = api.metric({ label: { ar: 'خطوات', en: 'Steps' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'Error' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'العدد N', en: 'Number N' }, min: 2, max: 300, step: 1, value: N,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { N = v; reset(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'درجة الجذر n', en: 'Root degree n' },
      options: [{ value: 2, label: { ar: 'تربيعي', en: 'square' } }, { value: 3, label: { ar: 'تكعيبي', en: 'cube' } }],
      value: 3, onchange: function (v) { n = v; reset(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'خطوة', en: 'Step' },
      onclick: function () {
        var f = Math.pow(x, n) - N;
        x = ((n - 1) * x + N / Math.pow(x, n - 1)) / n;
        iters.push({ from: x, f: f });
        draw(); say();
      }
    });
    api.ui.button(api.panel, {
      label: { ar: 'إعادة', en: 'Reset' },
      onclick: function () { reset(); }
    });

    function reset() {
      // تخمين ابتدائي قريب: الجذر الصحيح مقرّبًا + 2، بدل نصف N (اللي بيطلع بعيد جدًا
      // فيخلي مقياس الرسم غير مفيد).
      x = Math.max(1, Math.round(Math.pow(N, 1 / n)) + 2);
      iters = [];
      draw(); say();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // مقياس الرسم مربوط بـ N لا بقيمة x^n، حتى لا ينهار المنحنى لو التخمين بعيد.
      var root0 = Math.pow(N, 1 / n);
      var xmax = Math.max(root0 * 2.4, 6);
      var ytop = Math.max(N * 1.5, Math.min(Math.pow(x, n) * 1.1, N * 6));
      var g = LAB.grid(st, { xmin: 0, xmax: xmax, ymin: -N * 0.9, ymax: ytop, pad: { l: 52, r: 16, t: 14, b: 30 } });
      g.axes({ ticks: 6, ticksY: 4 });

      function f(t) { return Math.pow(t, n) - N; }
      LAB.curve(g, f, { color: '#f7b23f', width: 2.6 });

      // خط الصفر (المحلول) ونقطة التقريب الحالية
      var root = Math.pow(N, 1 / n);
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(91,217,122,0.7)';
      ctx.beginPath(); ctx.moveTo(g.X(root), g.Y(0)); ctx.lineTo(g.X(root), g.Y(f(root) - 1)); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'x = ' + (+root.toFixed(4)), g.X(root), g.Y(0) + 30, { size: 11, color: '#5bd97a', mono: true });

      var fx = f(x);
      LAB.dot(ctx, g.X(x), g.Y(fx), { r: 7, fill: '#37d6c2' });
      LAB.label(ctx, 'x = ' + (+x.toFixed(4)), g.X(x), g.Y(fx) - 14, { size: 11.5, color: '#37d6c2', mono: true, weight: '800' });

      // مماس نيوتن عند النقطة الحالية
      var slope = n * Math.pow(x, n - 1);
      var x2 = x + (0 - fx) / slope;
      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,0.85)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(g.X(x), g.Y(fx));
      ctx.lineTo(g.X(x2), g.Y(0));
      ctx.stroke();
      ctx.restore();
      LAB.label(ctx, api.t('المماس يقطع المحور عند', 'tangent meets the axis at') + ' ' + (+x2.toFixed(3)),
        g.X(x2), g.Y(0) - 26, { size: 10.5, color: '#9a8cf8', mono: true });

      // سجل الخطوات
      var ly = h - 54;
      var txt = iters.slice(-3).map(function (t, i) { return (+t.from.toFixed(4)); }).join('  →  ');
      LAB.label(ctx, txt ? api.t('الخطوات: ', 'steps: ') + txt : api.t('لسه ما دُستش خطوة', 'no step taken yet'),
        w / 2, ly, { size: 11.5, color: '#93a6c0', mono: true });

      mX.set((+x.toFixed(6)).toString());
      mF.set((+fx.toFixed(4)).toString());
      mI.set(String(iters.length));
      mE.set(Math.abs(x - root).toExponential(2));
      note.set(api.t(
        LAB.E('x^' + n + ' = ' + Math.pow(x, n).toFixed(3)) + ' والمطلوب ' + LAB.E(String(N)) + ' ← الفرق ' + LAB.E(fx.toFixed(3)),
        LAB.E('x^' + n + ' = ' + Math.pow(x, n).toFixed(3)) + ' against ' + LAB.E(String(N)) + ' → difference ' + LAB.E(fx.toFixed(3))
      ));
    }

    function say() {
      var root = Math.pow(N, 1 / n);
      var err = Math.abs(x - root);
      api.setTakeaway(api.t(
        err < 1e-6
          ? 'التقريب وصل ' + LAB.E((+x.toFixed(8)).toString()) + ' — نفس قيمة ' + LAB.E(n === 3 ? '∛' : '√') + LAB.E(String(N)) + ' اللي الآلة الحاسبة بتديها.'
          : 'التقريب الحالي ' + LAB.E((+x.toFixed(4)).toString()) + ' بعيد عن الحل ' + LAB.E((+root.toFixed(4)).toString()) + ' بمقدار ' + LAB.E(err.toExponential(2)) + '. كل خطوة بتضرب عدد الأرقام الصح تقريبًا في ' + LAB.E('2') + '.',
        err < 1e-6
          ? 'The approximation reached ' + LAB.E((+x.toFixed(8)).toString()) + ', the same value a calculator gives for ' + LAB.E((n === 3 ? '∛' : '√') + String(N)) + '.'
          : 'The current guess ' + LAB.E((+x.toFixed(4)).toString()) + ' sits ' + LAB.E(err.toExponential(2)) + ' away from the root ' + LAB.E((+root.toFixed(4)).toString()) + '. Each step roughly doubles the number of correct digits.'
      ));
    }

    st.paint(draw);
    reset();
  }
});
