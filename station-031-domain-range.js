LAB.define({
  id: 'domain-range', num: 31, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 20h18M6 4v16"/><path d="M7 17c3 0 4-10 8-10"/></svg>',
  title: { ar: 'المجال والمدى: إيه اللي يدخل وإيه اللي يطلع', en: 'Domain and range: what goes in, what comes out' },
  subtitle: { ar: 'حدود الدالة', en: 'The limits of a function' },
  card: {
    ar: 'اسحب حدود المجال على المحور الأفقي وشوف المدى بيتغيّر. فيه دالة بتقبل كل الأعداد، وفيه دالة بتقبل بعضها بس.',
    en: 'Drag the domain limits on the horizontal axis and watch the range respond. Some functions accept every number; others do not.'
  },
  fact: {
    ar: 'المجال = كل المدخلات المسموحة، والمدى = كل المخرجات الممكنة. ' + LAB.E('f(x) = √x') + ' مجالها ' + LAB.E('x ≥ 0') + ' فقط، ومداها ' + LAB.E('y ≥ 0') + '. و' + LAB.E('g(x) = 1/x') + ' مجالها كل الأعداد ما عدا ' + LAB.E('0') + '. و' + LAB.E('x²') + ' مجالها كل الأعداد ومداها ' + LAB.E('y ≥ 0') + ' — المجال واسع والمدى محدود.',
    en: 'The domain is every allowed input; the range is every reachable output. ' + LAB.E('f(x) = √x') + ' has domain ' + LAB.E('x ≥ 0') + ' and range ' + LAB.E('y ≥ 0') + '. ' + LAB.E('g(x) = 1/x') + ' accepts every number except ' + LAB.E('0') + '. And ' + LAB.E('x²') + ' has all numbers as domain but only ' + LAB.E('y ≥ 0') + ' as range: wide domain, narrow range.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اختار ' + LAB.E('√x') + ' واسحب الحد الأدنى للمجال تحت الصفر — الدالة بتختفي لأنها مش معرّفة هناك.',
    en: '<b>Try this:</b> pick ' + LAB.E('√x') + ' and drag the domain minimum below zero: the curve vanishes because the function is undefined there.'
  },
  schematic: false,
  source: { label: 'Domain and range of a function', url: 'https://en.wikipedia.org/wiki/Domain_of_a_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var lo = -4, hi = 4;
    var kind = 'sqrt';
    var handles = [], g;

    var mD = api.metric({ label: { ar: 'المجال', en: 'Domain' } });
    var mR = api.metric({ label: { ar: 'المدى', en: 'Range' } });
    var mV = api.metric({ label: { ar: 'القيمة عند الحد', en: 'At the edge' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'الدالة', en: 'Function' },
      options: [
        { value: 'sqrt', label: { ar: '√x', en: '√x' } },
        { value: 'recip', label: { ar: '1/x', en: '1/x' } },
        { value: 'sq', label: { ar: 'x²', en: 'x²' } }
      ],
      value: kind, onchange: function (v) { kind = v; draw(); say(); }
    });

    function f(x) {
      if (kind === 'sqrt') return x < 0 ? NaN : Math.sqrt(x);
      if (kind === 'recip') return Math.abs(x) < 1e-9 ? NaN : 1 / x;
      return x * x;
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -6, xmax: 6, ymin: -4, ymax: 8, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 6, ticksY: 6 });

      // تظليل المجال على المحور الأفقي
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.85)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(g.X(lo), g.Y(0) + 34); ctx.lineTo(g.X(hi), g.Y(0) + 34); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, api.t('المجال', 'domain'), (g.X(lo) + g.X(hi)) / 2, g.Y(0) + 50, { size: 10.5, color: '#37d6c2' });

      LAB.curve(g, f, { color: '#f7b23f', width: 2.6 });

      handles = [
        { id: 'lo', x: g.X(lo), y: g.Y(0) + 34, r: 22 },
        { id: 'hi', x: g.X(hi), y: g.Y(0) + 34, r: 22 }
      ];
      handles.forEach(function (hh) { LAB.dot(ctx, hh.x, hh.y, { r: 6, fill: '#37d6c2' }); });

      // المدى: أقل وأكبر قيمة على المجال
      var mn = Infinity, mx = -Infinity;
      for (var i = 0; i <= 400; i++) {
        var x = lo + (hi - lo) * i / 400;
        var y = f(x);
        if (isFinite(y)) { mn = Math.min(mn, y); mx = Math.max(mx, y); }
      }
      if (!isFinite(mn)) { mn = NaN; mx = NaN; }
      if (isFinite(mn)) {
        ctx.save();
        ctx.strokeStyle = 'rgba(154,140,248,0.85)';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(g.X(5.4), g.Y(Math.max(-3.6, mn))); ctx.lineTo(g.X(5.4), g.Y(Math.min(7.6, mx))); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, api.t('المدى', 'range'), g.X(5.0), g.Y((Math.min(7.6, mx) + Math.max(-3.6, mn)) / 2), { size: 10.5, color: '#9a8cf8', align: 'right' });
      }

      var domTxt = (kind === 'sqrt' ? Math.max(0, lo) : lo) + ' ≤ x ≤ ' + hi;
      if (kind === 'sqrt' && lo < 0) domTxt = '0 ≤ x ≤ ' + hi;
      LAB.label(ctx, domTxt, w / 2, h - 18, { size: 13, color: '#eaf1fa', mono: true });

      mD.set(domTxt);
      mR.set(isFinite(mn) ? (+mn.toFixed(2)) + ' … ' + (+mx.toFixed(2)) : '—');
      mV.set(isFinite(f(hi)) ? (+f(hi).toFixed(2)).toString() : '—');
      note.set(api.t(
        'المدى محسوب من القيم الفعلية على المجال المظلل، مش من شكل المنحنى كله.',
        'The range is computed from the values actually reached on the shaded domain, not from the whole curve.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        var v = Math.round(g.ix(p.x));
        if (id === 'lo') lo = Math.max(-6, Math.min(hi - 0.5, v));
        else hi = Math.min(6, Math.max(lo + 0.5, v));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var noteTxt = kind === 'sqrt' ? api.t('√x مش معرّفة للسالب، فالمجال بيبدأ من الصفر حتى لو سحبت لتحت.', '√x is undefined for negatives, so the domain starts at zero even if you drag lower.')
        : kind === 'recip' ? api.t('1/x مش معرّفة عند الصفر — خط عمودي فاصل.', '1/x is undefined at zero: a vertical break.')
          : api.t('x² بتقبل كل الأعداد لكن مخرجها ما بينزلش تحت الصفر.', 'x² accepts every number but never returns a negative.');
      api.setTakeaway(noteTxt + ' ' + api.t('المجال من المدخلات، والمدى من المخرجات — والاتنين مش نفس الحكاية.', 'The domain comes from inputs, the range from outputs, and they are not the same story.'));
    }

    st.paint(draw);
    draw(); say();
  }
});
