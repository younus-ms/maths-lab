LAB.define({
  id: 'negative-product', num: 4, category: 'numbers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/><path d="M11 4h2M4 11v2"/></svg>',
  title: { ar: 'سالب × سالب = موجب: المستطيل اللي بيتقلب مرتين', en: 'Negative × negative: the rectangle that flips twice' },
  subtitle: { ar: 'الضرب كمساحة موجّهة', en: 'Multiplication as signed area' },
  card: {
    ar: 'اسحب عرض المستطيل وارتفاعه لناحية السالب. المستطيل بيتقلب مربع لربع، والإشارة بتتحدد بعدد الاتجاهات السالبة.',
    en: 'Drag the rectangle width and height into the negative side. It flips quadrant, and the sign is decided by how many negative directions you crossed.'
  },
  fact: {
    ar: 'الضرب مساحة مستطيل طوله ' + LAB.E('a') + ' وعرضه ' + LAB.E('b') + '. لو واحد سالب، المستطيل في ربع سالب فالمساحة ' + LAB.E('ab < 0') + '. ولو الاتنين سالبين، المستطيل بيرجع للربع الموجب: ' + LAB.E('(−2) × (−3) = +6') + '. الحساب متّسق مع التوزيع: ' + LAB.E('(−2)(−3) + (−2)(3) = (−2)(0) = 0') + '، فـ' + LAB.E('(−2)(−3)') + ' لازم يساوي ' + LAB.E('+6') + '.',
    en: 'Multiplication is the area of a rectangle with sides ' + LAB.E('a') + ' and ' + LAB.E('b') + '. One negative side puts it in a negative quadrant, so ' + LAB.E('ab < 0') + '. Two negative sides bring it back to the positive quadrant: ' + LAB.E('(−2) × (−3) = +6') + '. This is forced by distributivity: ' + LAB.E('(−2)(−3) + (−2)(3) = (−2)(0) = 0') + ', so ' + LAB.E('(−2)(−3)') + ' must be ' + LAB.E('+6') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي العرض ' + LAB.E('−4') + ' والارتفاع ' + LAB.E('3') + ' — المساحة سالبة. بعدين اسحب الارتفاع لـ' + LAB.E('−3') + ' — المساحة بقت موجبة.',
    en: '<b>Try this:</b> set the width to ' + LAB.E('−4') + ' and the height to ' + LAB.E('3') + ' for a negative area, then drag the height to ' + LAB.E('−3') + ' and watch it turn positive.'
  },
  schematic: false,
  source: { label: 'Negative numbers: multiplication and signed area', url: 'https://en.wikipedia.org/wiki/Negative_number' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = -2, b = 3;
    var handles = [];
    var g;

    var mP = api.metric({ label: { ar: 'العرض a', en: 'Width a' } });
    var mA = api.metric({ label: { ar: 'الارتفاع b', en: 'Height b' } });
    var mR = api.metric({ label: { ar: 'a × b', en: 'a × b' } });
    var mS = api.metric({ label: { ar: 'المساحة |ab|', en: 'Area |ab|' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -6, xmax: 6, ymin: -6, ymax: 6, pad: { l: 34, r: 34, t: 14, b: 30 } });
      g.clear();
      g.axes({ ticks: 6, ticksY: 6 });

      var o = g.X(0), oy = g.Y(0);
      var px = g.X(a), py = g.Y(b);
      var pos = (a * b) > 0;

      // المستطيل الموجّه
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.min(o, px), Math.min(oy, py), Math.abs(px - o), Math.abs(py - oy));
      ctx.fillStyle = pos ? 'rgba(91,217,122,0.20)' : 'rgba(239,100,114,0.20)';
      ctx.fill();
      ctx.strokeStyle = pos ? 'rgba(91,217,122,0.85)' : 'rgba(239,100,114,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // مقابض العرض والارتفاع
      LAB.dot(ctx, px, oy, { r: 8, fill: '#37d6c2' });
      LAB.dot(ctx, o, py, { r: 8, fill: '#9a8cf8' });
      LAB.label(ctx, 'a = ' + a, px, oy + (b > 0 ? 20 : -20), { size: 12, color: '#37d6c2', mono: true, weight: '800' });
      LAB.label(ctx, 'b = ' + b, o + (a > 0 ? 34 : -34), py, { size: 12, color: '#9a8cf8', mono: true, weight: '800' });

      // التعبير في وسط المستطيل
      LAB.label(ctx, '(' + a + ') × (' + b + ') = ' + (a * b), (o + px) / 2, (oy + py) / 2, {
        size: Math.min(22, Math.abs(px - o) * 0.16 + 10), weight: '800', mono: true,
        color: pos ? '#5bd97a' : '#ef6472', bg: 'rgba(4,10,18,0.55)'
      });

      // وسوم الأرباع
      LAB.label(ctx, '+', g.X(3.6), g.Y(3.6), { size: 18, color: 'rgba(91,217,122,0.45)', mono: true });
      LAB.label(ctx, '−', g.X(-3.6), g.Y(3.6), { size: 18, color: 'rgba(239,100,114,0.45)', mono: true });
      LAB.label(ctx, '−', g.X(-3.6), g.Y(-3.6), { size: 18, color: 'rgba(239,100,114,0.45)', mono: true });
      LAB.label(ctx, '+', g.X(3.6), g.Y(-3.6), { size: 18, color: 'rgba(91,217,122,0.45)', mono: true });

      handles = [{ id: 'a', x: px, y: oy, r: 26 }, { id: 'b', x: o, y: py, r: 26 }];

      mP.set(String(a)); mA.set(String(b));
      mR.set(String(a * b)); mR.tone(pos ? '#5bd97a' : '#ef6472');
      mS.set(String(Math.abs(a * b)));
      note.set(api.t(
        'اتجاهات سالبة: ' + (a < 0 ? 1 : 0) + ' + ' + (b < 0 ? 1 : 0) + ' = ' + ((a < 0 ? 1 : 0) + (b < 0 ? 1 : 0)) + ' ← الإشارة ' + (pos ? '+' : '−'),
        'Negative directions: ' + (a < 0 ? 1 : 0) + ' + ' + (b < 0 ? 1 : 0) + ' = ' + ((a < 0 ? 1 : 0) + (b < 0 ? 1 : 0)) + ' → sign ' + (pos ? '+' : '−')
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (id === 'a') a = Math.max(-6, Math.min(6, Math.round(g.ix(p.x))));
        else b = Math.max(-6, Math.min(6, Math.round(g.iy(p.y))));
        if (a === 0) a = 1;
        if (b === 0) b = 1;
        draw();
      },
      onUp: function () { say(); }
    });

    function say() {
      var neg = (a < 0 ? 1 : 0) + (b < 0 ? 1 : 0);
      api.setTakeaway(api.t(
        neg === 0
          ? 'اتنين موجبين ← مساحة موجبة ' + LAB.E(a + ' × ' + b + ' = ' + (a * b)) + '.'
          : neg === 1
            ? 'اتجاه سالب واحد ← المساحة سالبة ' + LAB.E('(' + a + ') × (' + b + ') = ' + (a * b)) + ': المستطيل في ربع سالب.'
            : 'اتجاهين سالبين ← سالب × سالب = موجب ' + LAB.E('(' + a + ') × (' + b + ') = ' + (a * b)) + ': التقلّب حصل مرتين فاتلغى.',
        neg === 0
          ? 'Two positive sides give a positive area: ' + LAB.E(a + ' × ' + b + ' = ' + (a * b)) + '.'
          : neg === 1
            ? 'One negative direction gives a negative area, ' + LAB.E('(' + a + ') × (' + b + ') = ' + (a * b)) + ': the rectangle sits in a negative quadrant.'
            : 'Two negative directions: negative × negative = positive, ' + LAB.E('(' + a + ') × (' + b + ') = ' + (a * b)) + '. The flip happened twice and cancelled.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
