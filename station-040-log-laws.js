LAB.define({
  id: 'log-laws', num: 40, category: 'logs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 18h6M3 6h6M15 18h6M15 6h6"/><path d="M9 12h6"/></svg>',
  title: { ar: 'قوانين اللوغاريتم: الضرب بيبقى جمع', en: 'Log laws: multiplication becomes addition' },
  subtitle: { ar: 'log(mn) = log m + log n', en: 'log(mn) = log m + log n' },
  card: {
    ar: 'غيّر m وn وشوف الأطوال بتتجمع. اللوغاريتم بيقيس «كام رقم في الطول»، فبيحوّل الضرب لجمع.',
    en: 'Change m and n and watch the lengths add. A logarithm measures how many digits long a number is, so it turns products into sums.'
  },
  fact: {
    ar: LAB.E('log(m·n) = log m + log n') + '، و' + LAB.E('log(m/n) = log m − log n') + '، و' + LAB.E('log(m^k) = k·log m') + '. القوانين دي هي اللي كانت بتخلي جداول اللوغاريتمات تحسب الضرب الكبير بالجمع، وهي نفسها اللي بتبني السلم اللوغاريتمي ومقياس الديسيبل. مثال: ' + LAB.E('log₁₀(100×1000) = 2 + 3 = 5') + '، و' + LAB.E('100,000 = 10⁵') + '.',
    en: LAB.E('log(m·n) = log m + log n') + ', ' + LAB.E('log(m/n) = log m − log n') + ' and ' + LAB.E('log(m^k) = k·log m') + '. These laws let logarithm tables multiply large numbers by adding, and they build log scales and the decibel. For example ' + LAB.E('log₁₀(100×1000) = 2 + 3 = 5') + ', and ' + LAB.E('100,000 = 10⁵') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي m = ' + LAB.E('100') + ' وn = ' + LAB.E('1000') + ': ' + LAB.E('2 + 3 = 5') + '، والضرب ' + LAB.E('100,000') + ' طوله ' + LAB.E('5') + '.',
    en: '<b>Try this:</b> set m = ' + LAB.E('100') + ' and n = ' + LAB.E('1000') + ': ' + LAB.E('2 + 3 = 5') + ', and the product ' + LAB.E('100,000') + ' has log ' + LAB.E('5') + '.'
  },
  schematic: false,
  source: { label: 'Logarithm: identities', url: 'https://en.wikipedia.org/wiki/Logarithm' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var m = 100, n = 1000;
    var handles = [];

    var mL = api.metric({ label: { ar: 'log m + log n', en: 'log m + log n' } });
    var mP = api.metric({ label: { ar: 'log(m·n)', en: 'log(m·n)' } });
    var mD = api.metric({ label: { ar: 'log(m/n)', en: 'log(m/n)' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'm', en: 'm' }, min: 1, max: 1000, step: 1, value: m,
      format: function (v) { return LAB.iso(LAB.fmt(v)); }, oninput: function (v) { m = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'n', en: 'n' }, min: 1, max: 1000, step: 1, value: n,
      format: function (v) { return LAB.iso(LAB.fmt(v)); }, oninput: function (v) { n = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var lm = Math.log10(m), ln = Math.log10(n), lp = Math.log10(m * n);
      var x0 = 90, maxLen = w - x0 - 40, unit = maxLen / 6;   // 6 = أقصى لوغاريتم (10^6)

      function bar(y, len, color, label, value) {
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x0, y, Math.max(2, len * unit), 34, 8); else ctx.rect(x0, y, Math.max(2, len * unit), 34);
        ctx.fillStyle = color; ctx.fill();
        ctx.restore();
        LAB.label(ctx, label, x0 - 12, y + 17, { size: 11.5, color: '#93a6c0', mono: true, align: 'right' });
        LAB.label(ctx, (+value.toFixed(3)).toString(), x0 + len * unit + 12, y + 17, { size: 12.5, color: '#eaf1fa', mono: true, align: 'left', weight: '800' });
      }

      bar(h * 0.2, lm, 'rgba(55,214,194,0.45)', 'log m', lm);
      bar(h * 0.4, ln, 'rgba(154,140,248,0.45)', 'log n', ln);
      bar(h * 0.62, lm + ln, 'rgba(247,178,63,0.5)', 'log m + log n', lm + ln);
      bar(h * 0.84, lp, 'rgba(91,217,122,0.5)', 'log(m·n)', lp);

      // خط الدليل: طول المجموع = طول الضرب
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(234,241,250,0.5)';
      ctx.beginPath();
      ctx.moveTo(x0 + (lm + ln) * unit, h * 0.62);
      ctx.lineTo(x0 + (lm + ln) * unit, h * 0.84 + 34);
      ctx.stroke();
      ctx.restore();

      handles = [];
      mL.set((+lm.toFixed(3)) + ' + ' + (+ln.toFixed(3)));
      mP.set((+lp.toFixed(3)).toString());
      mD.set((+(lm - ln).toFixed(3)).toString());
      note.set(api.t(
        'log₁₀(' + LAB.fmt(m) + '×' + LAB.fmt(n) + ') = ' + (+lp.toFixed(3)) + ' = ' + (+lm.toFixed(3)) + ' + ' + (+ln.toFixed(3)),
        'log₁₀(' + LAB.fmt(m) + '×' + LAB.fmt(n) + ') = ' + (+lp.toFixed(3)) + ' = ' + (+lm.toFixed(3)) + ' + ' + (+ln.toFixed(3))
      ));
    }

    function say() {
      var lm = Math.log10(m), ln = Math.log10(n), lp = Math.log10(m * n);
      api.setTakeaway(api.t(
        'الضرب ' + LAB.E(LAB.fmt(m) + ' × ' + LAB.fmt(n) + ' = ' + LAB.fmt(m * n)) + ' طوله اللوغاريتمي ' + LAB.E((+lp.toFixed(3)).toString()) + '، وهو بالظبط مجموع الطولين ' + LAB.E((+lm.toFixed(3)) + ' + ' + (+ln.toFixed(3))) + '. الضرب في العالم الحقيقي = جمع في سلم اللوغاريتم.',
        'The product ' + LAB.E(LAB.fmt(m) + ' × ' + LAB.fmt(n) + ' = ' + LAB.fmt(m * n)) + ' has log ' + LAB.E((+lp.toFixed(3)).toString()) + ', exactly the sum of the two lengths ' + LAB.E((+lm.toFixed(3)) + ' + ' + (+ln.toFixed(3))) + '. Multiplication in the real world is addition on the log scale.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
