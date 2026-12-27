LAB.define({
  id: 'integer-line', num: 2, category: 'numbers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 12h18"/><path d="M6 9v6M12 9v6M18 9v6"/><circle cx="9" cy="12" r="2.2" fill="currentColor" stroke="none"/></svg>',
  title: { ar: 'خط الأعداد: الحركة شمال وشمال', en: 'The number line: moving left and right' },
  subtitle: { ar: 'الأعداد السالبة والمسافة', en: 'Negative numbers and distance' },
  card: {
    ar: 'الطرح هو حركة على الخط. اسحب النقطتين وشوف المسافة بينهما بتساوي |a − b| دايمًا، حتى لو النقطتين على طرفين.',
    en: 'Subtraction is movement on the line. Drag the two points and the distance between them stays |a − b|, even when they sit on opposite sides of zero.'
  },
  fact: {
    ar: 'الخط ممتد في الاتجاهين: يمين موجب، وشمال سالب. ' + LAB.E('3 + (−5) = −2') + ' يعني من ' + LAB.E('3') + ' خمس خطوات شمال. والمسافة بين أي نقطتين ' + LAB.E('|a − b|') + '، فالمسافة بين ' + LAB.E('3') + ' و' + LAB.E('−5') + ' هي ' + LAB.E('8') + ' مش ' + LAB.E('−2') + '. ' + LAB.E('|a|') + ' هي المسافة من الصفر.',
    en: 'The line runs both ways: right is positive, left is negative. ' + LAB.E('3 + (−5) = −2') + ' means five steps left from ' + LAB.E('3') + '. The distance between two points is ' + LAB.E('|a − b|') + ', so the distance from ' + LAB.E('3') + ' to ' + LAB.E('−5') + ' is ' + LAB.E('8') + ', not ' + LAB.E('−2') + '. And ' + LAB.E('|a|') + ' is the distance from zero.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = ' + LAB.E('−4') + ' وb = ' + LAB.E('6') + '. المسافة ' + LAB.E('10') + '، والمجموع ' + LAB.E('2') + ' — رقمين مختلفين تمامًا.',
    en: '<b>Try this:</b> set a = ' + LAB.E('−4') + ' and b = ' + LAB.E('6') + '. The distance is ' + LAB.E('10') + ' and the sum is ' + LAB.E('2') + ': two completely different numbers.'
  },
  schematic: false,
  source: { label: 'Number line; absolute value', url: 'https://en.wikipedia.org/wiki/Number_line' },

  init: function (api) {
    var st = api.stage({ ratio: 0.42 });
    var LO = -10, HI = 10;
    var a = 3, b = -5;
    var handles = [];
    var hover = null;

    var mA = api.metric({ label: { ar: 'النقطة a', en: 'Point a' } });
    var mB = api.metric({ label: { ar: 'النقطة b', en: 'Point b' } });
    var mD = api.metric({ label: { ar: 'المسافة |a − b|', en: 'Distance |a − b|' } });
    var mS = api.metric({ label: { ar: 'المجموع a + b', en: 'Sum a + b' } });
    var mM = api.metric({ label: { ar: 'المنتصف', en: 'Midpoint' } });

    var note = api.ui.note(api.panel, '');
    var showMove = true;
    api.ui.toggle(api.panel, {
      label: { ar: 'سهم الحركة b − a', en: 'Movement arrow b − a' },
      value: true,
      onLabel: { ar: 'ظاهر', en: 'Shown' }, offLabel: { ar: 'مخفي', en: 'Hidden' },
      onchange: function (v) { showMove = v; draw(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x0 = 34, x1 = w - 34, y = h * 0.52;
      function X(v) { return x0 + (v - LO) / (HI - LO) * (x1 - x0); }

      // الخط والعلامات
      ctx.strokeStyle = 'rgba(150,185,220,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      for (var v = LO; v <= HI; v++) {
        var px = X(v);
        var big = v % 5 === 0;
        ctx.strokeStyle = big ? 'rgba(150,185,220,0.65)' : 'rgba(120,160,200,0.3)';
        ctx.lineWidth = big ? 1.6 : 1;
        ctx.beginPath(); ctx.moveTo(px, y - (big ? 8 : 4)); ctx.lineTo(px, y + (big ? 8 : 4)); ctx.stroke();
        if (big) {
          LAB.label(ctx, String(v), px, y + 24, { size: 11, color: '#93a6c0', mono: true });
        }
      }
      LAB.label(ctx, '0', X(0), y + 24, { size: 11, color: '#6b7f99', mono: true });

      // المسافة بين النقطتين كشريط
      var pa = X(a), pb = X(b);
      ctx.strokeStyle = 'rgba(247,178,63,0.85)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(pa, y - 26); ctx.lineTo(pb, y - 26); ctx.stroke();
      LAB.label(ctx, '|a − b| = ' + Math.abs(a - b), (pa + pb) / 2, y - 44, {
        size: 13, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)'
      });

      // سهم الحركة من a إلى b (الطرح = حركة)
      if (showMove) {
        LAB.arrow(ctx, pa, y + 34, pb, y + 34, { color: 'rgba(55,214,194,0.85)', width: 2, head: 8 });
        LAB.label(ctx, 'b − a = ' + (b - a), (pa + pb) / 2, y + 52, { size: 12, color: '#37d6c2', mono: true });
      }

      // النقطتان
      [['a', a, pa, '#37d6c2'], ['b', b, pb, '#9a8cf8']].forEach(function (q) {
        var on = hover === q[0];
        LAB.dot(ctx, q[2], y, { r: on ? 9 : 7, fill: q[3] });
        LAB.label(ctx, q[0] + ' = ' + q[1], q[2], y - 12, { size: 12, color: q[3], mono: true, weight: '800' });
        LAB.label(ctx, '|' + q[0] + '| = ' + Math.abs(q[1]), q[2], y + 78, { size: 11, color: '#6b7f99', mono: true });
      });

      handles = [
        { id: 'a', x: pa, y: y, r: 26 },
        { id: 'b', x: pb, y: y, r: 26 }
      ];

      mA.set(String(a)); mB.set(String(b));
      mD.set(String(Math.abs(a - b)));
      mS.set(String(a + b));
      mM.set(((a + b) / 2).toFixed(1));

      note.set(api.t(
        'من ' + LAB.E(String(a)) + ' لـ' + LAB.E(String(b)) + ': حركة ' + LAB.E(String(b - a)) + ' (' + (b - a >= 0 ? api.t('يمين', 'right') : api.t('شمال', 'left')) + ').',
        'From ' + LAB.E(String(a)) + ' to ' + LAB.E(String(b)) + ': a move of ' + LAB.E(String(b - a)) + ' (' + (b - a >= 0 ? 'right' : 'left') + ').'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onHover: function (p) {
        var hh = null;
        handles.forEach(function (q) { if (Math.hypot(q.x - p.x, q.y - p.y) < q.r) hh = q.id; });
        if (hh !== hover) { hover = hh; draw(); }
      },
      onMove: function (id, p) {
        var x0 = 34, x1 = st.w - 34;
        var v = Math.round(LO + (p.x - x0) / (x1 - x0) * (HI - LO));
        v = Math.max(LO, Math.min(HI, v));
        if (id === 'a') a = v; else b = v;
        draw();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'المسافة ' + LAB.E('|a − b| = ' + Math.abs(a - b)) + ' دايمًا موجبة، والمجموع ' + LAB.E('a + b = ' + (a + b)) + ' بيحمل الإشارة. الطرح حركة على الخط، مش عدد سالب بالضرورة.',
        'The distance ' + LAB.E('|a − b| = ' + Math.abs(a - b)) + ' is always positive; the sum ' + LAB.E('a + b = ' + (a + b)) + ' carries the sign. Subtraction is movement on the line, not automatically a negative number.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
