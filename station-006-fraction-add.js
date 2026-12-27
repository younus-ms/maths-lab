LAB.define({
  id: 'fraction-add', num: 6, category: 'fractions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="4.5" rx="1.2"/><rect x="3" y="11" width="18" height="4.5" rx="1.2"/><path d="M12 17v4M10 19h4"/></svg>',
  title: { ar: 'جمع الكسور: لازم نفس المقام', en: 'Adding fractions: the denominators must match' },
  subtitle: { ar: 'المقام المشترك', en: 'A common denominator' },
  card: {
    ar: 'شريطين بأجزاء مختلفة. اسحب التظليل في كل واحد وشوف ليه الجمع مش بيجمع المقامات.',
    en: 'Two bars cut into different numbers of parts. Drag the shading in each and see why adding does not add the denominators.'
  },
  fact: {
    ar: 'الكسر ' + LAB.E('a/b') + ' معناه ' + LAB.E('a') + ' قطعة من مقاس ' + LAB.E('1/b') + '. مش ينفع تجمع قطع بمقاسات مختلفة قبل ما توحّدها: ' + LAB.E('1/2 + 1/3 = 3/6 + 2/6 = 5/6') + '. المقام المشترك الأصغر هو ' + LAB.E('lcm(b,d)') + '. الغلط الشائع ' + LAB.E('1/2 + 1/3 = 2/5') + ' غلط لأن المقام مش مقاس قطعة، هو عدد القطع في الوحدة.',
    en: 'The fraction ' + LAB.E('a/b') + ' means ' + LAB.E('a') + ' pieces of size ' + LAB.E('1/b') + '. Pieces of different sizes cannot be added before they are made the same: ' + LAB.E('1/2 + 1/3 = 3/6 + 2/6 = 5/6') + '. The least common denominator is ' + LAB.E('lcm(b,d)') + '. The common error ' + LAB.E('1/2 + 1/3 = 2/5') + ' fails because a denominator is a piece size, not a count.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي المقامين ' + LAB.E('3') + ' و' + LAB.E('6') + '. المقام المشترك ' + LAB.E('6') + ' — الجزء التاني ما بيتغيّرش، والجمع بيبقى مباشر.',
    en: '<b>Try this:</b> set the denominators to ' + LAB.E('3') + ' and ' + LAB.E('6') + '. The common denominator is ' + LAB.E('6') + ', the second fraction stays as it is, and the addition is direct.'
  },
  schematic: false,
  source: { label: 'Adding fractions; least common multiple', url: 'https://en.wikipedia.org/wiki/Fraction' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = 1, b = 2, c = 1, d = 3;
    var handles = [], bars = [];

    var mSum = api.metric({ label: { ar: 'المجموع', en: 'Sum' } });
    var mLcm = api.metric({ label: { ar: 'المقام المشترك', en: 'Common denominator' } });
    var mDec = api.metric({ label: { ar: 'القيمة', en: 'Value' } });
    var note = api.ui.note(api.panel, '');

    function gcd(x, y) { x = Math.abs(x); y = Math.abs(y); while (y) { var t = y; y = x % y; x = t; } return x || 1; }
    function lcm(x, y) { return x * y / gcd(x, y); }

    api.ui.slider(api.panel, {
      label: { ar: 'مقام الكسر الأول b', en: 'First denominator b' }, min: 2, max: 12, step: 1, value: b,
      format: function (v) { return String(v); }, oninput: function (v) { b = v; a = Math.min(a, b); draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'مقام الكسر الثاني d', en: 'Second denominator d' }, min: 2, max: 12, step: 1, value: d,
      format: function (v) { return String(v); }, oninput: function (v) { d = v; c = Math.min(c, d); draw(); say(); }
    });

    function drawBar(ctx, x0, x1, y, hh, parts, filled, color, label) {
      var seg = (x1 - x0) / parts;
      for (var i = 0; i < parts; i++) {
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x0 + i * seg + 1, y, seg - 2, hh, 4); else ctx.rect(x0 + i * seg + 1, y, seg - 2, hh);
        ctx.fillStyle = i < filled ? color : 'rgba(12,20,33,0.85)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(36,55,79,1)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
      }
      LAB.label(ctx, label, x0 - 8, y + hh / 2, { size: 12, color: '#93a6c0', mono: true, align: 'right' });
      return seg;
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x0 = 96, x1 = w - 26;
      var bh = Math.min(38, h * 0.11);
      var y1 = h * 0.16, y2 = y1 + bh + 22, y3 = y2 + bh + 40;

      var s1 = drawBar(ctx, x0, x1, y1, bh, b, a, 'rgba(247,178,63,0.30)', a + '/' + b);
      var s2 = drawBar(ctx, x0, x1, y2, bh, d, c, 'rgba(154,140,248,0.30)', c + '/' + d);

      LAB.label(ctx, '+', w / 2, (y1 + bh + y2) / 2, { size: 18, color: '#93a6c0', mono: true });

      // شريط الناتج بمقام مشترك
      var L = lcm(b, d);
      var a2 = a * (L / b), c2 = c * (L / d);
      var total = a2 + c2;
      var rows = Math.ceil(total / L) || 1;
      for (var r = 0; r < rows; r++) {
        var filled = Math.min(L, total - r * L);
        drawBar(ctx, x0, x1, y3 + r * (bh + 8), bh, L, filled, 'rgba(91,217,122,0.30)', r === 0 ? total + '/' + L : '');
      }

      LAB.label(ctx, api.t('بالمقام المشترك ' + L, 'over the common denominator ' + L), x0, y3 - 16, { size: 11.5, color: '#5bd97a', align: 'left' });

      handles = [
        { id: 'a', x: x0 + a * s1, y: y1 + bh / 2, r: 24 },
        { id: 'c', x: x0 + c * s2, y: y2 + bh / 2, r: 24 }
      ];

      var g0 = gcd(total, L);
      mSum.set(total + '/' + L);
      mLcm.set(String(L));
      mDec.set((total / L).toFixed(3));
      note.set(api.t(
        LAB.E(a + '/' + b) + ' ← ' + LAB.E(a2 + '/' + L) + ' و' + LAB.E(c + '/' + d) + ' ← ' + LAB.E(c2 + '/' + L),
        LAB.E(a + '/' + b) + ' → ' + LAB.E(a2 + '/' + L) + ' and ' + LAB.E(c + '/' + d) + ' → ' + LAB.E(c2 + '/' + L)
      ));
      return { total: total, L: L, g0: g0 };
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 96, x1 = st.w - 26;
        if (id === 'a') {
          var s1 = (x1 - x0) / b;
          a = Math.max(0, Math.min(b, Math.round((p.x - x0) / s1)));
        } else {
          var s2 = (x1 - x0) / d;
          c = Math.max(0, Math.min(d, Math.round((p.x - x0) / s2)));
        }
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var L = lcm(b, d), a2 = a * (L / b), c2 = c * (L / d), total = a2 + c2, g0 = gcd(total, L);
      var naive = (a + c) + '/' + (b + d);
      api.setTakeaway(api.t(
        LAB.E(a + '/' + b + ' + ' + c + '/' + d + ' = ' + a2 + '/' + L + ' + ' + c2 + '/' + L + ' = ' + total + '/' + L) +
        (g0 > 1 ? ' = ' + LAB.E((total / g0) + '/' + (L / g0)) : '') +
        '. لو جمعت البسط والمقام مباشرة كنت هتطلع ' + LAB.E(naive) + ' — غلط، لأن المقام مقاس مش عدد.',
        LAB.E(a + '/' + b + ' + ' + c + '/' + d + ' = ' + a2 + '/' + L + ' + ' + c2 + '/' + L + ' = ' + total + '/' + L) +
        (g0 > 1 ? ' = ' + LAB.E((total / g0) + '/' + (L / g0)) : '') +
        '. Adding numerators and denominators directly would give ' + LAB.E(naive) + ', which is wrong: the denominator is a size, not a count.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
