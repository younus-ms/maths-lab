LAB.define({
  id: 'fraction-equivalence', num: 5, category: 'fractions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="6" width="18" height="6" rx="1.5"/><path d="M9 6v6M15 6v6"/><rect x="3" y="15" width="18" height="6" rx="1.5"/><path d="M7.5 15v6M12 15v6M16.5 15v6"/></svg>',
  title: { ar: 'الكسور المتكافئة: نفس النقطة على خط الأعداد', en: 'Equivalent fractions: one point, many names' },
  subtitle: { ar: 'التبسيط والتوسيع', en: 'Simplifying and expanding' },
  card: {
    ar: 'اسحب حد التظليل على الشريط، وغيّر عدد الأجزاء. الكسر بيتغيّر شكله وبيفضل على نفس النقطة؟ ده التكافؤ.',
    en: 'Drag the shaded edge along the bar and change how many parts it is cut into. When the name changes but the point stays put, that is equivalence.'
  },
  fact: {
    ar: 'الكسر ' + LAB.E('n/d') + ' هو عدد واحد: النقطة اللي على بعد ' + LAB.E('n') + ' خطوة من ' + LAB.E('d') + ' خطوات متساوية. فـ' + LAB.E('3/4 = 6/8 = 9/12') + ' لأنك بتضرب البسط والمقام في نفس العدد ' + LAB.E('(×2, ×3)') + '، والنقطة ما بتتحركش. أبسط صورة لما ' + LAB.E('gcd(n,d) = 1') + '، و' + LAB.E('3/4') + ' أبسط صورة لأن ' + LAB.E('gcd(3,4)=1') + '.',
    en: 'The fraction ' + LAB.E('n/d') + ' is one number: the point reached after ' + LAB.E('n') + ' steps of size ' + LAB.E('1/d') + '. So ' + LAB.E('3/4 = 6/8 = 9/12') + ' because you multiply numerator and denominator by the same number ' + LAB.E('(×2, ×3)') + ' and the point does not move. The simplest form has ' + LAB.E('gcd(n,d) = 1') + '; ' + LAB.E('3/4') + ' is simplest because ' + LAB.E('gcd(3,4)=1') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الكسر ' + LAB.E('2/3') + '، بعدين غيّر عدد الأجزاء لـ' + LAB.E('9') + ' واسحب لحد ' + LAB.E('6/9') + ' — نفس النقطة.',
    en: '<b>Try this:</b> set ' + LAB.E('2/3') + ', change the number of parts to ' + LAB.E('9') + ' and drag to ' + LAB.E('6/9') + ': the same point.'
  },
  schematic: false,
  source: { label: 'Equivalent fractions; greatest common divisor', url: 'https://en.wikipedia.org/wiki/Fraction' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    var n = 3, d = 4;
    var handles = [], bar = { x0: 0, x1: 0, y: 0, h: 0 };

    var mF = api.metric({ label: { ar: 'الكسر', en: 'Fraction' } });
    var mV = api.metric({ label: { ar: 'القيمة', en: 'Value' }, unit: '' });
    var mS = api.metric({ label: { ar: 'أبسط صورة', en: 'Simplest form' } });
    var mK = api.metric({ label: { ar: 'مكافئ بـ', en: 'Equivalent names' } });
    var note = api.ui.note(api.panel, '');

    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الأجزاء d', en: 'Parts d' }, min: 2, max: 12, step: 1, value: d,
      format: function (v) { return String(v); },
      oninput: function (v) { d = v; n = Math.min(n, d); draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x0 = 40, x1 = w - 40;
      var yBar = h * 0.26, bh = Math.min(52, h * 0.16);
      bar = { x0: x0, x1: x1, y: yBar, h: bh };

      // الشريط مقسوم إلى d جزء، n منها مظللة.
      var seg = (x1 - x0) / d;
      for (var i = 0; i < d; i++) {
        var sx = x0 + i * seg;
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(sx + 1, yBar, seg - 2, bh, 5); else ctx.rect(sx + 1, yBar, seg - 2, bh);
        ctx.fillStyle = i < n ? 'rgba(247,178,63,0.28)' : 'rgba(12,20,33,0.85)';
        ctx.fill();
        ctx.strokeStyle = i < n ? 'rgba(247,178,63,0.85)' : 'rgba(36,55,79,1)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }
      LAB.label(ctx, n + '/' + d, x0 + n * seg, yBar - 14, { size: 13, color: '#f7b23f', mono: true, weight: '800' });
      LAB.label(ctx, api.t('الجزء المظلل', 'shaded part'), x0, yBar - 14, { size: 11, color: '#6b7f99', align: 'left' });

      // خط الأعداد 0..1 بعلامات عند كل 1/d
      var ly = h * 0.66;
      ctx.strokeStyle = 'rgba(150,185,220,0.6)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x0, ly); ctx.lineTo(x1, ly); ctx.stroke();
      for (var k = 0; k <= d; k++) {
        var tx = x0 + k * seg;
        ctx.strokeStyle = 'rgba(120,160,200,0.4)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(tx, ly - 5); ctx.lineTo(tx, ly + 5); ctx.stroke();
      }
      LAB.label(ctx, '0', x0, ly + 20, { size: 11, color: '#93a6c0', mono: true });
      LAB.label(ctx, '1', x1, ly + 20, { size: 11, color: '#93a6c0', mono: true });

      // النقطة + الكسور المكافئة (علامات باهتة على نفس الموضع)
      var px = x0 + n * seg;
      LAB.dot(ctx, px, ly, { r: 8, fill: '#37d6c2' });

      var eq = [];
      for (var m = 1; m * d <= 24; m++) eq.push((n * m) + '/' + (d * m));
      var eqTxt = eq.join('  =  ');
      LAB.label(ctx, eqTxt, w / 2, ly + 46, { size: 13, color: '#93a6c0', mono: true });
      LAB.label(ctx, api.t('نفس النقطة بأسماء مختلفة', 'the same point, different names'), w / 2, ly + 68, { size: 11, color: '#6b7f99' });

      handles = [{ id: 'n', x: px, y: yBar + bh / 2, r: 26 }];

      var g0 = gcd(n, d);
      mF.set(n + '/' + d);
      mV.set((n / d).toFixed(3));
      mS.set((n / g0) + '/' + (d / g0));
      mK.set(String(eq.length));
      note.set(api.t(
        'ضربنا البسط والمقام في ' + LAB.E('2') + ' ← ' + LAB.E((n * 2) + '/' + (d * 2)) + '، والقيمة زي ما هي.',
        'Multiplying numerator and denominator by ' + LAB.E('2') + ' gives ' + LAB.E((n * 2) + '/' + (d * 2)) + ', same value.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var seg = (bar.x1 - bar.x0) / d;
        var v = Math.round((p.x - bar.x0) / seg);
        n = Math.max(0, Math.min(d, v));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var g0 = gcd(n, d);
      var same = (n === 0) ? api.t('الكسر صفر', 'the fraction is zero') : '';
      api.setTakeaway(api.t(
        'الكسر ' + LAB.E(n + '/' + d) + ' = ' + LAB.E((n / d).toFixed(3)) + '، وأبسط صورة ' + LAB.E((n / g0) + '/' + (d / g0)) + '. كل الأسماء المكافئة ' + LAB.E(n + '/' + d + ' = ' + (n * 2) + '/' + (d * 2) + ' = ' + (n * 3) + '/' + (d * 3)) + ' هي نفس النقطة بالظبط.' + (same ? ' ' + same + '.' : ''),
        'The fraction ' + LAB.E(n + '/' + d) + ' = ' + LAB.E((n / d).toFixed(3)) + ' and simplifies to ' + LAB.E((n / g0) + '/' + (d / g0)) + '. Every equivalent name ' + LAB.E(n + '/' + d + ' = ' + (n * 2) + '/' + (d * 2) + ' = ' + (n * 3) + '/' + (d * 3)) + ' is exactly the same point.' + (same ? ' ' + same + '.' : '')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
