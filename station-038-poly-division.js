LAB.define({
  id: 'poly-division', num: 38, category: 'polynomials',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h8M4 12h8M4 17h5"/><path d="M16 6v12M13 12h6"/></svg>',
  title: { ar: 'قسمة كثيرات الحدود: الباقي بيقول الجذر', en: 'Polynomial division: the remainder reveals the root' },
  subtitle: { ar: 'نظرية الباقي', en: 'The remainder theorem' },
  card: {
    ar: 'اسحب r وشوف الباقي بيتغيّر. الباقي بيساوي صفر بالظبط لما r يبقى جذرًا.',
    en: 'Drag r and watch the remainder change. It hits zero exactly when r is a root.'
  },
  fact: {
    ar: 'قسمة ' + LAB.E('p(x)') + ' على ' + LAB.E('(x − r)') + ' بتدي ' + LAB.E('p(x) = (x − r)q(x) + p(r)') + ': الباقي هو ' + LAB.E('p(r)') + ' نفسه. فلو ' + LAB.E('p(r) = 0') + ' فـ' + LAB.E('(x − r)') + ' عامل، والعكس. وده اللي بيخلي التعويض السريع بديلًا عن القسمة المطولة — تحسب ' + LAB.E('p(r)') + ' وتعرف الباقي على طول.',
    en: 'Dividing ' + LAB.E('p(x)') + ' by ' + LAB.E('(x − r)') + ' gives ' + LAB.E('p(x) = (x − r)q(x) + p(r)') + ': the remainder is ' + LAB.E('p(r)') + ' itself. So ' + LAB.E('p(r) = 0') + ' exactly when ' + LAB.E('(x − r)') + ' is a factor. That is why fast substitution replaces long division: evaluate ' + LAB.E('p(r)') + ' and you have the remainder.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> p(x) = x³ − 2x² − 5x + 6. جرّب r = ' + LAB.E('1') + ' و' + LAB.E('2') + ' و' + LAB.E('−2') + ' — كلهم بيدّوا باقي صفر.',
    en: '<b>Try this:</b> p(x) = x³ − 2x² − 5x + 6. Try r = ' + LAB.E('1') + ', ' + LAB.E('2') + ' and ' + LAB.E('−2') + ': each gives remainder zero.'
  },
  schematic: false,
  source: { label: 'Polynomial remainder theorem', url: 'https://en.wikipedia.org/wiki/Polynomial_remainder_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    // p(x) = x³ − 2x² − 5x + 6
    var coef = [1, -2, -5, 6];
    var r = 1;
    var handles = [];

    var mR = api.metric({ label: { ar: 'الباقي p(r)', en: 'Remainder p(r)' } });
    var mQ = api.metric({ label: { ar: 'خارج القسمة', en: 'Quotient' } });
    var mF = api.metric({ label: { ar: 'عامل؟', en: 'Factor?' } });
    var note = api.ui.note(api.panel, '');

    function pv(x) { return ((coef[0] * x + coef[1]) * x + coef[2]) * x + coef[3]; }

    // قسمة تركيبية: معاملات خارج القسمة والباقي
    function synth(x) {
      var out = [coef[0]];
      for (var i = 1; i < coef.length; i++) out.push(coef[i] + out[i - 1] * x);
      return { q: out.slice(0, -1), rem: out[out.length - 1] };
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var s = synth(r);
      LAB.label(ctx, 'p(x) = x³ − 2x² − 5x + 6', w / 2, h * 0.14, { size: 18, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, '÷ (x − ' + r + ')', w / 2, h * 0.26, { size: 16, color: '#93a6c0', mono: true });

      // جدول القسمة التركيبية
      var cols = ['1', '−2', '−5', '6'];
      var cw = Math.min(74, (w - 120) / 4);
      var x0 = (w - cw * 4) / 2, y = h * 0.40;
      cols.forEach(function (c, i) {
        LAB.label(ctx, c, x0 + i * cw + cw / 2, y, { size: 15, color: '#93a6c0', mono: true });
      });
      LAB.label(ctx, String(r), x0 - 28, y + 30, { size: 14, color: '#f7b23f', mono: true, weight: '800' });
      s.q.forEach(function (c, i) {
        LAB.label(ctx, String(c), x0 + i * cw + cw / 2, y + 30, { size: 15, color: '#37d6c2', mono: true, weight: '800' });
      });
      LAB.label(ctx, 'الباقي ' + s.rem, x0 + 3.5 * cw + cw / 2, y + 60, {
        size: 16, color: Math.abs(s.rem) < 1e-9 ? '#5bd97a' : '#ef6472', mono: true, weight: '800'
      });

      // خارج القسمة مكتوبًا
      var qTxt = s.q.map(function (c, i) {
        var deg = s.q.length - 1 - i;
        if (c === 0) return '';
        var term = (Math.abs(c) === 1 && deg > 0 ? '' : c) + (deg === 0 ? '' : deg === 1 ? 'x' : 'x^' + deg);
        return (i > 0 && c > 0 ? ' + ' : i > 0 ? ' − ' : c < 0 ? '−' : '') + (i > 0 ? Math.abs(c) === 1 && deg > 0 ? '' : (deg === 0 ? Math.abs(c) : Math.abs(c)) : '') + (deg === 0 ? '' : deg === 1 ? 'x' : 'x^' + deg);
      }).join('');
      LAB.label(ctx, 'q(x) = ' + (qTxt || '0'), w / 2, h * 0.66, { size: 14, color: '#eaf1fa', mono: true });
      LAB.label(ctx, 'p(x) = (x − ' + r + ')·q(x) + ' + s.rem, w / 2, h * 0.78, { size: 13.5, color: '#93a6c0', mono: true });

      // خط أعداد صغير لـ r
      var bx0 = 60, bx1 = w - 60, by = h - 26;
      ctx.strokeStyle = 'rgba(150,185,220,0.45)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(bx0, by); ctx.lineTo(bx1, by); ctx.stroke();
      for (var v = -3; v <= 4; v++) {
        var px = bx0 + (v + 3) / 7 * (bx1 - bx0);
        LAB.label(ctx, String(v), px, by + 14, { size: 9.5, color: '#6b7f99', mono: true });
      }
      var rx = bx0 + (r + 3) / 7 * (bx1 - bx0);
      LAB.dot(ctx, rx, by, { r: 7, fill: '#f7b23f' });
      handles = [{ id: 'r', x: rx, y: by, r: 24 }];

      mR.set(String(+s.rem.toFixed(3)));
      mR.tone(Math.abs(s.rem) < 1e-9 ? '#5bd97a' : '#ef6472');
      mQ.set(s.q.join(','));
      mF.set(Math.abs(s.rem) < 1e-9 ? api.t('أيوة', 'yes') : api.t('لأ', 'no'));
      mF.tone(Math.abs(s.rem) < 1e-9 ? '#5bd97a' : '#93a6c0');
      note.set(api.t(
        'p(' + r + ') = ' + (+pv(r).toFixed(3)) + ' — وده بالظبط الباقي.',
        'p(' + r + ') = ' + (+pv(r).toFixed(3)) + ', exactly the remainder.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, pt) {
        var bx0 = 60, bx1 = st.w - 60;
        r = Math.max(-3, Math.min(4, Math.round((pt.x - bx0) / (bx1 - bx0) * 7 - 3)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rem = pv(r);
      api.setTakeaway(api.t(
        'عند ' + LAB.E('r = ' + r) + ' الباقي ' + LAB.E((+rem.toFixed(3)).toString()) + '. ' +
        (Math.abs(rem) < 1e-9 ? 'الباقي صفر ← ' + LAB.E('(x − ' + r + ')') + ' عامل، و' + LAB.E(String(r)) + ' جذر.' : 'الباقي مش صفر ← ' + LAB.E('(x − ' + r + ')') + ' مش عامل.'),
        'At ' + LAB.E('r = ' + r) + ' the remainder is ' + LAB.E((+rem.toFixed(3)).toString()) + '. ' +
        (Math.abs(rem) < 1e-9 ? 'Zero remainder, so ' + LAB.E('(x − ' + r + ')') + ' is a factor and ' + LAB.E(String(r)) + ' is a root.' : 'A non-zero remainder, so ' + LAB.E('(x − ' + r + ')') + ' is not a factor.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
