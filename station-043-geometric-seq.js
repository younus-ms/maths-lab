LAB.define({
  id: 'geometric-seq', num: 43, category: 'logs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="14" width="4" height="4"/><rect x="8" y="10" width="6" height="8"/><rect x="15" y="4" width="6" height="14"/></svg>',
  title: { ar: 'المتتابعة الهندسية: النسبة مش الفرق', en: 'Geometric sequence: a ratio, not a difference' },
  subtitle: { ar: 'aₙ = a₁·r^(n−1)', en: 'aₙ = a₁·r^(n−1)' },
  card: {
    ar: 'اسحب النسبة r: فوق الواحد الحدود بتكبر بسرعة، وتحته بتصغر وتقرب من الصفر.',
    en: 'Drag the ratio r: above one the terms explode, below one they shrink toward zero.'
  },
  fact: {
    ar: 'المتتابعة الهندسية بتضرب في نفس النسبة كل مرة: ' + LAB.E('aₙ = a₁·r^(n−1)') + '. ' + LAB.E('3, 6, 12, 24') + ' نسبتها ' + LAB.E('2') + '. ومجموعها ' + LAB.E('Sₙ = a₁(1 − rⁿ)/(1 − r)') + ' لما ' + LAB.E('r ≠ 1') + '. ولو ' + LAB.E('|r| < 1') + ' المجموع اللانهائي بيتقارب على ' + LAB.E('a₁/(1 − r)') + ' — وده أساس الفائدة المركبة والتقسيط.',
    en: 'A geometric sequence multiplies by the same ratio each time: ' + LAB.E('aₙ = a₁·r^(n−1)') + '. ' + LAB.E('3, 6, 12, 24') + ' has ratio ' + LAB.E('2') + '. Its sum is ' + LAB.E('Sₙ = a₁(1 − rⁿ)/(1 − r)') + ' for ' + LAB.E('r ≠ 1') + '. When ' + LAB.E('|r| < 1') + ' the infinite sum converges to ' + LAB.E('a₁/(1 − r)') + ', which underlies compound interest and instalments.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي r = ' + LAB.E('0.5') + ': الحدود بتصغر، والمجموع اللانهائي يقرب من ضعف الحد الأول.',
    en: '<b>Try this:</b> set r = ' + LAB.E('0.5') + ': the terms shrink and the infinite sum approaches twice the first term.'
  },
  schematic: false,
  source: { label: 'Geometric progression', url: 'https://en.wikipedia.org/wiki/Geometric_progression' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var a1 = 3, r = 2, N = 8;
    var handles = [], g;

    var mT = api.metric({ label: { ar: 'الحد الثامن', en: '8th term' } });
    var mS = api.metric({ label: { ar: 'مجموع 8', en: 'Sum of 8' } });
    var mI = api.metric({ label: { ar: 'المجموع اللانهائي', en: 'Infinite sum' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'النسبة r', en: 'Ratio r' }, min: 0.3, max: 2.5, step: 0.1, value: r,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { r = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الحد الأول a₁', en: 'First term a₁' }, min: 1, max: 6, step: 1, value: a1,
      format: function (v) { return String(v); }, oninput: function (v) { a1 = v; draw(); say(); }
    });

    function term(n) { return a1 * Math.pow(r, n - 1); }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var top = Math.max(term(N), a1) * 1.15;
      g = LAB.grid(st, { xmin: 0, xmax: N + 1, ymin: 0, ymax: top, pad: { l: 46, r: 22, t: 16, b: 28 } });
      g.clear(); g.axes({ ticks: N, ticksY: 5 });

      // أعمدة الحدود (نمو هندسي)
      var bw = Math.min(34, (w - 90) / N * 0.6);
      for (var n = 1; n <= N; n++) {
        var v = term(n);
        var px = g.X(n), py = g.Y(v);
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(px - bw / 2, py, bw, g.Y(0) - py, 4); else ctx.rect(px - bw / 2, py, bw, g.Y(0) - py);
        ctx.fillStyle = 'rgba(154,140,248,0.35)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(154,140,248,0.9)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, v < 100 ? (+v.toFixed(1)) : Math.round(v), px, py - 10, { size: 9.5, color: '#c9c2ff', mono: true });
      }

      handles = [{ id: 'r', x: g.X(N), y: g.Y(term(N)), r: 22 }];

      var sN = Math.abs(r - 1) < 1e-9 ? a1 * N : a1 * (1 - Math.pow(r, N)) / (1 - r);
      var inf = Math.abs(r) < 1 ? a1 / (1 - r) : null;
      LAB.label(ctx, 'aₙ = ' + a1 + '·' + r.toFixed(1) + '^(n−1)', w / 2, h - 20, { size: 13, color: '#eaf1fa', mono: true });

      mT.set((+term(N).toFixed(2)).toString());
      mS.set((+sN.toFixed(2)).toString());
      mI.set(inf == null ? api.t('متباعد', 'diverges') : (+inf.toFixed(2)).toString());
      note.set(api.t(
        'S₈ = ' + a1 + '·(1 − ' + r.toFixed(1) + '⁸)/(1 − ' + r.toFixed(1) + ') = ' + (+sN.toFixed(2)),
        'S₈ = ' + a1 + '·(1 − ' + r.toFixed(1) + '⁸)/(1 − ' + r.toFixed(1) + ') = ' + (+sN.toFixed(2))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        var v = g.iy(p.y);
        r = Math.max(0.3, Math.min(2.5, Math.round(v / a1 * 10) / 10));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var inf = Math.abs(r) < 1 ? a1 / (1 - r) : null;
      api.setTakeaway(api.t(
        'النسبة ' + LAB.E(r.toFixed(1)) + ': ' + (r > 1 ? 'الحدود بتكبر — كل حد ' + LAB.E(r.toFixed(1)) + ' أضعاف اللي قبله، والمجموع بيتباعد.' : r < 1 ? 'الحدود بتصغر، والمجموع اللانهائي بيتقارب على ' + LAB.E((+inf.toFixed(2)).toString()) + '.' : 'النسبة 1 فالمتتابعة ثابتة.'),
        'Ratio ' + LAB.E(r.toFixed(1)) + ': ' + (r > 1 ? 'the terms grow, each one ' + LAB.E(r.toFixed(1)) + ' times the last, and the sum diverges.' : r < 1 ? 'the terms shrink and the infinite sum converges to ' + LAB.E((+inf.toFixed(2)).toString()) + '.' : 'a ratio of 1 keeps the sequence constant.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
