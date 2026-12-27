LAB.define({
  id: 'fraction-divide', num: 7, category: 'fractions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="7" width="18" height="4" rx="1.2"/><path d="M7 7v4M11 7v4M15 7v4"/><path d="M8 16h3M15 16h3M12 13v6"/></svg>',
  title: { ar: 'القسمة على كسر: كام مرة يدخل؟', en: 'Dividing by a fraction: how many fit?' },
  subtitle: { ar: 'المقلوب والضرب', en: 'The reciprocal, and why we flip' },
  card: {
    ar: 'القسمة سؤال «كام مرة؟». عندك ' + LAB.E('3/4') + ' وعايز تعرف كام مرة يدخل فيها ' + LAB.E('1/4') + ': اسحب مقاس المقسوم عليه وشوف العدّ.',
    en: 'Division asks "how many fit". You hold ' + LAB.E('3/4') + ' and want to know how many ' + LAB.E('1/4') + ' pieces go into it: drag the divisor size and watch the count.'
  },
  fact: {
    ar: LAB.E('(a/b) ÷ (c/d) = (a/b) × (d/c) = ad/bc') + '. السبب إن القسمة على ' + LAB.E('c/d') + ' بتسأل: كام قطعة من مقاس ' + LAB.E('c/d') + ' تدخل في ' + LAB.E('a/b') + '؟ ولو ضربت في المقلوب ' + LAB.E('d/c') + ' فأنت بتحوّل المقاس لوحدة. مثال: ' + LAB.E('(3/4) ÷ (1/4) = 3') + '، و' + LAB.E('(3/4) ÷ (1/2) = 3/2 = 1.5') + ': قطعة أكبر تدخل مرات أقل.',
    en: LAB.E('(a/b) ÷ (c/d) = (a/b) × (d/c) = ad/bc') + '. Dividing by ' + LAB.E('c/d') + ' asks how many pieces of size ' + LAB.E('c/d') + ' fit inside ' + LAB.E('a/b') + '; multiplying by the reciprocal ' + LAB.E('d/c') + ' rescales to unit size. For example ' + LAB.E('(3/4) ÷ (1/4) = 3') + ' and ' + LAB.E('(3/4) ÷ (1/2) = 3/2 = 1.5') + ': a bigger piece fits fewer times.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي المقسوم عليه ' + LAB.E('2/4') + ' بدل ' + LAB.E('1/4') + ' — العدد بينزل للنص، لأن كل قطعة بقت ضعف الحجم.',
    en: '<b>Try this:</b> change the divisor to ' + LAB.E('2/4') + ' instead of ' + LAB.E('1/4') + '. The count halves, because each piece is now twice the size.'
  },
  schematic: false,
  source: { label: 'Division of fractions; reciprocal', url: 'https://en.wikipedia.org/wiki/Fraction' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var a = 3, b = 4, c = 1, d = 4;
    var handles = [];

    var mQ = api.metric({ label: { ar: 'الناتج', en: 'Result' } });
    var mN = api.metric({ label: { ar: 'كام مرة', en: 'How many fit' } });
    var mR = api.metric({ label: { ar: 'المقلوب d/c', en: 'Reciprocal d/c' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'بسط المقسوم عليه c', en: 'Divisor numerator c' }, min: 1, max: 6, step: 1, value: c,
      format: function (v) { return String(v); }, oninput: function (v) { c = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'مقام المقسوم عليه d', en: 'Divisor denominator d' }, min: 2, max: 8, step: 1, value: d,
      format: function (v) { return String(v); }, oninput: function (v) { d = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x0 = 40, x1 = w - 40, unit = x1 - x0;
      var bh = Math.min(40, h * 0.12);

      // شريط المقسوم a/b
      var y1 = h * 0.18;
      for (var i = 0; i < b; i++) {
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x0 + i * unit / b + 1, y1, unit / b - 2, bh, 4); else ctx.rect(x0 + i * unit / b + 1, y1, unit / b - 2, bh);
        ctx.fillStyle = i < a ? 'rgba(55,214,194,0.28)' : 'rgba(12,20,33,0.85)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(36,55,79,1)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
      }
      LAB.label(ctx, a + '/' + b, x0 + a * unit / b, y1 - 14, { size: 13, color: '#37d6c2', mono: true, weight: '800' });
      LAB.label(ctx, api.t('المقسوم', 'dividend'), x0, y1 - 14, { size: 11, color: '#6b7f99', align: 'left' });

      // المقسوم عليه: قطعة واحدة بمقاس c/d، ومتكررة تحتها على نفس طول المقسوم
      var size = (c / d) * unit;
      var y2 = y1 + bh + 46;
      var count = 0, x = x0;
      while (x + size <= x0 + (a / b) * unit + 1e-6 && count < 40) {
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x + 1, y2, size - 2, bh, 4); else ctx.rect(x + 1, y2, size - 2, bh);
        ctx.fillStyle = count % 2 ? 'rgba(154,140,248,0.22)' : 'rgba(154,140,248,0.34)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(154,140,248,0.85)'; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(count + 1), x + size / 2, y2 + bh / 2, { size: 12, color: '#c9c2ff', mono: true });
        x += size; count++;
      }
      // الجزء الباقي (لو فيه) بلون باهت
      var rem = (a / b) * unit - count * size;
      if (rem > 1) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(x + 1, y2, rem - 1, bh);
        ctx.fillStyle = 'rgba(239,100,114,0.12)';
        ctx.fill();
        ctx.restore();
        LAB.label(ctx, '+' + (rem / unit).toFixed(2), x + rem / 2, y2 + bh + 16, { size: 11, color: '#ef6472', mono: true });
      }
      LAB.label(ctx, c + '/' + d, x0 + size / 2, y2 - 14, { size: 13, color: '#9a8cf8', mono: true, weight: '800' });
      LAB.label(ctx, api.t('المقسوم عليه', 'divisor'), x0, y2 - 14, { size: 11, color: '#6b7f99', align: 'left' });

      // السطر الحسابي
      var q = (a / b) / (c / d);
      LAB.label(ctx, '(' + a + '/' + b + ') ÷ (' + c + '/' + d + ') = ' + (a / b).toFixed(3) + ' ÷ ' + (c / d).toFixed(3) + ' = ' + q.toFixed(3),
        w / 2, h - 26, { size: 13, color: '#eaf1fa', mono: true });

      handles = [{ id: 'a', x: x0 + a * unit / b, y: y1 + bh / 2, r: 24 }];

      mQ.set(q.toFixed(3));
      mN.set(String(count) + (rem > 1 ? ' +' : ''));
      mR.set(d + '/' + c);
      note.set(api.t(
        LAB.E('(' + a + '/' + b + ') × (' + d + '/' + c + ') = ' + (a * d) + '/' + (b * c)),
        LAB.E('(' + a + '/' + b + ') × (' + d + '/' + c + ') = ' + (a * d) + '/' + (b * c))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 40, x1 = st.w - 40, unit = x1 - x0;
        a = Math.max(1, Math.min(b, Math.round((p.x - x0) / (unit / b))));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var q = (a / b) / (c / d);
      api.setTakeaway(api.t(
        'قطعة بمقاس ' + LAB.E(c + '/' + d) + ' تدخل في ' + LAB.E(a + '/' + b) + ' عدد ' + LAB.E(q.toFixed(2)) + ' مرة. والضرب في المقلوب ' + LAB.E(d + '/' + c) + ' بيدي نفس الناتج: ' + LAB.E((a * d) + '/' + (b * c) + ' = ' + q.toFixed(2)) + '.',
        'A piece of size ' + LAB.E(c + '/' + d) + ' fits ' + LAB.E(q.toFixed(2)) + ' times into ' + LAB.E(a + '/' + b) + '. Multiplying by the reciprocal ' + LAB.E(d + '/' + c) + ' gives the same answer: ' + LAB.E((a * d) + '/' + (b * c) + ' = ' + q.toFixed(2)) + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
