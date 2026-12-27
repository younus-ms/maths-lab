LAB.define({
  id: 'percent-grid', num: 10, category: 'fractions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9h17M3.5 15h17M9 3.5v17M15 3.5v17"/></svg>',
  title: { ar: 'النسبة المئوية: مئة مربع، منها كام؟', en: 'Percent: a hundred squares, how many?' },
  subtitle: { ar: 'النسبة من مئة', en: 'A ratio out of one hundred' },
  card: {
    ar: 'الشبكة مية مربع بالظبط. اسحب حد التظليل وشوف النسبة، وبعدين شوف نفس النسبة من كمية حقيقية.',
    en: 'The grid is exactly one hundred squares. Drag the shading edge to set the percent, then watch the same percent of a real quantity.'
  },
  fact: {
    ar: 'النسبة المئوية كسر مقامه ' + LAB.E('100') + ' دايمًا: ' + LAB.E('p% = p/100') + '. فـ' + LAB.E('25%') + ' = ' + LAB.E('25/100 = 1/4 = 0.25') + '. ومن كمية ' + LAB.E('N') + ': ' + LAB.E('p% من N = (p/100)·N') + '، مثال ' + LAB.E('15% من 240 = 36') + '. النسبة نفسها مش عدد ثابت — هي علاقة، فـ' + LAB.E('15%') + ' من ' + LAB.E('240') + ' تختلف عن ' + LAB.E('15%') + ' من ' + LAB.E('1,000') + '.',
    en: 'A percentage is a fraction with denominator ' + LAB.E('100') + ': ' + LAB.E('p% = p/100') + '. So ' + LAB.E('25%') + ' = ' + LAB.E('25/100 = 1/4 = 0.25') + '. Of a quantity ' + LAB.E('N') + ', ' + LAB.E('p% of N = (p/100)·N') + ', for example ' + LAB.E('15% of 240 = 36') + '. The percentage alone is a relation, not a fixed amount: ' + LAB.E('15%') + ' of ' + LAB.E('240') + ' differs from ' + LAB.E('15%') + ' of ' + LAB.E('1,000') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي النسبة ' + LAB.E('15%') + ' والكمية ' + LAB.E('240') + '، بعدين غيّر الكمية لـ' + LAB.E('1,000') + ' من غير ما تلمس النسبة.',
    en: '<b>Try this:</b> set ' + LAB.E('15%') + ' of ' + LAB.E('240') + ', then change the quantity to ' + LAB.E('1,000') + ' without touching the percentage.'
  },
  schematic: false,
  source: { label: 'Percentage', url: 'https://en.wikipedia.org/wiki/Percentage' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var p = 15, N = 240;
    var handles = [], cell = 0, gx = 0, gy = 0;

    var mP = api.metric({ label: { ar: 'النسبة', en: 'Percent' }, unit: '%' });
    var mV = api.metric({ label: { ar: 'p% من N', en: 'p% of N' } });
    var mF = api.metric({ label: { ar: 'كسر مكافئ', en: 'Fraction' } });
    var mR = api.metric({ label: { ar: 'الباقي', en: 'Remainder' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الكمية N', en: 'Quantity N' }, min: 40, max: 1000, step: 20, value: N,
      format: function (v) { return LAB.iso(LAB.fmt(v)); }, oninput: function (v) { N = v; draw(); say(); }
    });

    function gcd(x, y) { x = Math.abs(x); y = Math.abs(y); while (y) { var t = y; y = x % y; x = t; } return x || 1; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // شبكة 10×10 في النص الشمال، والشريط على اليمين.
      var side = Math.min(h * 0.78, w * 0.42);
      cell = side / 10;
      gx = 30; gy = (h - side) / 2;
      for (var r = 0; r < 10; r++) {
        for (var cc = 0; cc < 10; cc++) {
          var idx = r * 10 + cc;
          var filled = idx < p;
          ctx.save();
          ctx.beginPath();
          ctx.rect(gx + cc * cell + 1, gy + r * cell + 1, cell - 2, cell - 2);
          ctx.fillStyle = filled ? 'rgba(247,178,63,0.42)' : 'rgba(12,20,33,0.9)';
          ctx.fill();
          ctx.strokeStyle = filled ? 'rgba(247,178,63,0.75)' : 'rgba(30,46,66,1)';
          ctx.lineWidth = 0.8; ctx.stroke();
          ctx.restore();
        }
      }
      LAB.label(ctx, p + ' / 100', gx + side / 2, gy - 16, { size: 15, color: '#f7b23f', mono: true, weight: '800' });

      // مقبض التظليل: عند آخر مربع مظلل
      var lastIdx = Math.max(0, p - 1);
      var lr = Math.floor(lastIdx / 10), lc = lastIdx % 10;
      handles = [{ id: 'p', x: gx + (lc + 1) * cell, y: gy + lr * cell + cell / 2, r: 22 }];
      if (p > 0) LAB.dot(ctx, gx + (lc + 1) * cell, gy + lr * cell + cell / 2, { r: 6, fill: '#f7b23f' });

      // الشريط: النسبة من الكمية
      var bx = gx + side + 54, bw = w - bx - 34;
      var by = gy + side * 0.28, bh = Math.min(40, side * 0.16);
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 8); else ctx.rect(bx, by, bw, bh);
      ctx.fillStyle = 'rgba(12,20,33,0.9)'; ctx.fill();
      ctx.strokeStyle = 'rgba(36,55,79,1)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, bw * p / 100, bh, 8); else ctx.rect(bx, by, bw * p / 100, bh);
      ctx.fillStyle = 'rgba(247,178,63,0.45)'; ctx.fill();
      ctx.restore();

      var val = p / 100 * N;
      LAB.label(ctx, (p) + '%  =  ' + LAB.nice(val,1), bx + bw / 2, by - 16, { size: 13.5, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, api.t('من أصل', 'out of') + ' ' + N.toLocaleString('en-US'), bx + bw / 2, by + bh + 20, { size: 11.5, color: '#93a6c0' });
      LAB.label(ctx, '0', bx, by + bh + 20, { size: 10.5, color: '#6b7f99', mono: true });
      LAB.label(ctx, '100%', bx + bw, by + bh + 20, { size: 10.5, color: '#6b7f99', mono: true });

      // شرح أسفل اللوحة
      LAB.label(ctx, api.t(
        'النسبة كسر مقامه 100 — مش عدد قائم بذاته',
        'a percentage is a fraction over 100, not a number on its own'),
        w / 2, h - 16, { size: 11.5, color: '#6b7f99' });

      var g0 = gcd(p, 100);
      mP.set(String(p));
      mV.set(LAB.nice(val,1));
      mF.set(p === 0 ? '0' : (p / g0) + '/' + (100 / g0));
      mR.set(LAB.nice(N-val,1));
      note.set(api.t(
        LAB.E('(p/100)·N = (' + p + '/100) × ' + N + ' = ' + LAB.nice(val,1)),
        LAB.E('(p/100)·N = (' + p + '/100) × ' + N + ' = ' + LAB.nice(val,1))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p2) {
        var col = Math.floor((p2.x - gx) / cell) + 1;
        var row = Math.floor((p2.y - gy) / cell);
        if (row < 0) row = 0;
        if (row > 9) row = 9;
        col = Math.max(0, Math.min(10, col));
        p = Math.max(0, Math.min(100, row * 10 + col));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var val = p / 100 * N;
      api.setTakeaway(api.t(
        LAB.E(p + '% من ' + N.toLocaleString('en-US') + ' = ' + LAB.nice(val,1)) + '. النسبة نفسها لو غيّرت الكمية تتغيّر قيمتها، لأنها علاقة بين كميتين مش مقدار ثابت.',
        LAB.E(p + '% of ' + N.toLocaleString('en-US') + ' = ' + LAB.nice(val,1)) + '. Change the quantity and the amount changes, because a percentage is a relation between two quantities, not a fixed size.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
