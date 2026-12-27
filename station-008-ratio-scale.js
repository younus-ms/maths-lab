LAB.define({
  id: 'ratio-scale', num: 8, category: 'fractions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="7" width="16" height="3.6" rx="1"/><rect x="4" y="13" width="10.5" height="3.6" rx="1"/><path d="M4 4v16"/></svg>',
  title: { ar: 'النسبة والمقياس: وصفتك مضروبة في k', en: 'Ratio and scale: your recipe times k' },
  subtitle: { ar: 'النسبة تفضل ثابتة', en: 'The ratio stays constant' },
  card: {
    ar: 'وصفة بنسبة ' + LAB.E('3:2') + '. اسحب المضاعف k وشوف الكميات بتكبر — والنسبة ما بتتغيّرش.',
    en: 'A recipe in the ratio ' + LAB.E('3:2') + '. Drag the multiplier k: the amounts grow while the ratio does not move.'
  },
  fact: {
    ar: 'النسبة ' + LAB.E('a:b') + ' بتقول العلاقة بين كميتين مش مقدارهما. لو ضربت الاتنين في نفس العدد ' + LAB.E('k') + '، النسبة ما بتتغيّرش: ' + LAB.E('3:2 = 6:4 = 9:6') + '. المقياس على الخريطة نفس الفكرة: ' + LAB.E('1:50,000') + ' يعني ' + LAB.E('1 cm') + ' على الورق = ' + LAB.E('50,000 cm') + ' = ' + LAB.E('500 m') + ' على الأرض. الكسر ' + LAB.E('a/b') + ' هو النسبة في صورة عدد واحد.',
    en: 'A ratio ' + LAB.E('a:b') + ' states the relation between two quantities, not their size. Multiply both by the same ' + LAB.E('k') + ' and the ratio is unchanged: ' + LAB.E('3:2 = 6:4 = 9:6') + '. A map scale is the same idea: ' + LAB.E('1:50,000') + ' means ' + LAB.E('1 cm') + ' on paper is ' + LAB.E('50,000 cm') + ' = ' + LAB.E('500 m') + ' on the ground. The fraction ' + LAB.E('a/b') + ' is the ratio as a single number.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي k = ' + LAB.E('2.5') + '. الكميات ' + LAB.E('7.5') + ' و' + LAB.E('5') + ' — والنسبة لسه ' + LAB.E('3:2') + '.',
    en: '<b>Try this:</b> set k = ' + LAB.E('2.5') + '. The amounts become ' + LAB.E('7.5') + ' and ' + LAB.E('5') + ', and the ratio is still ' + LAB.E('3:2') + '.'
  },
  schematic: false,
  source: { label: 'Ratio and proportion; scale factor', url: 'https://en.wikipedia.org/wiki/Ratio' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var A = 3, B = 2, k = 1;
    var handles = [];

    var mK = api.metric({ label: { ar: 'المضاعف k', en: 'Multiplier k' } });
    var mA = api.metric({ label: { ar: 'المقدار الأول', en: 'First amount' } });
    var mB = api.metric({ label: { ar: 'المقدار الثاني', en: 'Second amount' } });
    var mR = api.metric({ label: { ar: 'النسبة', en: 'Ratio' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x0 = 46, x1 = w - 30;
      var maxV = A * 4;                       // أقصى مقدار ممكن عند k = 4
      var unit = (x1 - x0) / maxV;
      var bh = Math.min(46, h * 0.17);
      var y1 = h * 0.2, y2 = y1 + bh + 30;

      // المقدار الأول
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x0, y1, A * k * unit, bh, 6); else ctx.rect(x0, y1, A * k * unit, bh);
      ctx.fillStyle = 'rgba(55,214,194,0.30)'; ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
      LAB.label(ctx, (A * k).toFixed(2), x0 + A * k * unit + 24, y1 + bh / 2, { size: 13, color: '#37d6c2', mono: true, weight: '800' });
      LAB.label(ctx, api.t('المقدار الأول', 'first amount'), x0, y1 - 12, { size: 11, color: '#6b7f99', align: 'left' });

      // المقدار الثاني
      ctx.save();
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x0, y2, B * k * unit, bh, 6); else ctx.rect(x0, y2, B * k * unit, bh);
      ctx.fillStyle = 'rgba(247,178,63,0.30)'; ctx.fill();
      ctx.strokeStyle = 'rgba(247,178,63,0.9)'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
      LAB.label(ctx, (B * k).toFixed(2), x0 + B * k * unit + 24, y2 + bh / 2, { size: 13, color: '#f7b23f', mono: true, weight: '800' });
      LAB.label(ctx, api.t('المقدار الثاني', 'second amount'), x0, y2 - 12, { size: 11, color: '#6b7f99', align: 'left' });

      // مقبض k عند نهاية المقدار الأول
      handles = [{ id: 'k', x: x0 + A * k * unit, y: y1 + bh / 2, r: 26 }];
      LAB.dot(ctx, x0 + A * k * unit, y1 + bh / 2, { r: 7, fill: '#37d6c2' });

      // جدول المضاعفات
      LAB.label(ctx, api.t('نفس النسبة بمضاعفات مختلفة', 'the same ratio at different multipliers'), w / 2, h - 66, { size: 11.5, color: '#6b7f99' });
      LAB.label(ctx, '3:2  =  6:4  =  9:6  =  12:8', w / 2, h - 44, { size: 14, color: '#93a6c0', mono: true });
      LAB.label(ctx, api.t('النسبة ثابتة دايمًا', 'the ratio never changes'), w / 2, h - 20, { size: 11.5, color: '#5bd97a' });

      mK.set(k.toFixed(2));
      mA.set((A * k).toFixed(2));
      mB.set((B * k).toFixed(2));
      mR.set(A + ' : ' + B);
      note.set(api.t(
        'الكمية = الأساس × ' + LAB.E(k.toFixed(2)) + '، والنسبة ' + LAB.E((A * k).toFixed(1) + ' : ' + (B * k).toFixed(1)) + ' = ' + LAB.E(A + ' : ' + B),
        'Amount = base × ' + LAB.E(k.toFixed(2)) + ', and ' + LAB.E((A * k).toFixed(1) + ' : ' + (B * k).toFixed(1)) + ' = ' + LAB.E(A + ' : ' + B)
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 46, x1 = st.w - 30, unit = (x1 - x0) / (A * 4);
        var v = (p.x - x0) / (A * unit);
        k = Math.max(0.25, Math.min(4, Math.round(v * 4) / 4));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'ضربنا الكميتين في ' + LAB.E(k.toFixed(2)) + ' فبقوا ' + LAB.E((A * k).toFixed(2)) + ' و' + LAB.E((B * k).toFixed(2)) + '، والنسبة لسه ' + LAB.E(A + ':' + B) + '. النسبة بتوصف العلاقة، والمضاعف بيوصف الحجم.',
        'Both amounts were multiplied by ' + LAB.E(k.toFixed(2)) + ' to ' + LAB.E((A * k).toFixed(2)) + ' and ' + LAB.E((B * k).toFixed(2)) + ', and the ratio is still ' + LAB.E(A + ':' + B) + '. The ratio describes the relation; the multiplier describes the size.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
