LAB.define({
  id: 'roots-unity', num: 82, category: 'complex',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="20" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="4" r="1.6" fill="currentColor"/><circle cx="4" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="20" r="1.6" fill="currentColor"/></svg>',
  title: { ar: 'جذور الوحدة: تقسيم الدائرة بالتساوي', en: 'Roots of unity: dividing the circle evenly' },
  subtitle: { ar: 'حلول zⁿ = 1 على دائرة الوحدة', en: 'The solutions of zⁿ = 1 on the unit circle' },
  card: {
    ar: 'غيّر n وشوف الجذور بتتقسم على الدائرة بزوايا متساوية. كلهم طولهم 1 وضربهم بيعطي 1.',
    en: 'Change n and the roots space themselves evenly around the circle: all of modulus 1, multiplying to 1.'
  },
  fact: {
    ar: 'حلول ' + LAB.E('zⁿ = 1') + ' هي ' + LAB.E('z = cos(2πk/n) + i·sin(2πk/n)') + ' لـ' + LAB.E('k = 0, 1, …, n − 1') + '. عددها ' + LAB.E('n') + ' بالظبط، وكلها على دائرة الوحدة بزوايا متساوية ' + LAB.E('360°/n') + '. وده نتيجة مباشرة لقاعدة الضرب: ' + LAB.E('zⁿ') + ' بيضرب الطول في نفسه ' + LAB.E('n') + ' مرات (فيفضل 1) وبيجمع الزاوية ' + LAB.E('n') + ' مرات (فلازم تساوي مضاعف ' + LAB.E('360°') + '). فحل المعادلة بقة تقسيم دائرة.',
    en: 'The solutions of ' + LAB.E('zⁿ = 1') + ' are ' + LAB.E('z = cos(2πk/n) + i·sin(2πk/n)') + ' for ' + LAB.E('k = 0, 1, …, n − 1') + '. There are exactly ' + LAB.E('n') + ' of them, all on the unit circle at equal angles of ' + LAB.E('360°/n') + '. This follows straight from the multiplication rule: raising to ' + LAB.E('n') + ' multiplies the modulus by itself ' + LAB.E('n') + ' times (so it stays 1) and adds the argument ' + LAB.E('n') + ' times (so it must be a multiple of ' + LAB.E('360°') + '). Solving the equation becomes dividing the circle.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('n = 2') + ' الجذرين ' + LAB.E('1') + ' و' + LAB.E('−1') + '. عند ' + LAB.E('n = 3') + ' مثلث متساوي الأضلاع.',
    en: '<b>Try this:</b> at ' + LAB.E('n = 2') + ' the roots are ' + LAB.E('1') + ' and ' + LAB.E('−1') + '; at ' + LAB.E('n = 3') + ' they form an equilateral triangle.'
  },
  schematic: false,
  source: { label: 'Root of unity', url: 'https://en.wikipedia.org/wiki/Root_of_unity' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64 });
    var n = 5;

    var mN = api.metric({ label: { ar: 'عدد الجذور', en: 'Number of roots' } });
    var mStep = api.metric({ label: { ar: 'الزاوية بينهم', en: 'Angle step' } });
    var mSum = api.metric({ label: { ar: 'مجموع الجذور', en: 'Sum of roots' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'n', en: 'n' }, min: 2, max: 12, step: 1, value: n,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { n = v; draw(); say(); }
    });

    function grid() {
      return LAB.grid(st, { xmin: -1.4, xmax: 1.4, ymin: -1.4, ymax: 1.4, pad: { l: 40, r: 20, t: 22, b: 30 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 0.5, stepY: 0.5, ticks: 6, ticksY: 6 });
      var ox = g.X(0), oy = g.Y(0);
      var R = g.unitX();

      // دائرة الوحدة
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.65)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(ox, oy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      var pts = [];
      for (var k = 0; k < n; k++) {
        var a = 2 * Math.PI * k / n;
        pts.push({ x: ox + R * Math.cos(a), y: oy - R * Math.sin(a), a: a });
      }

      // مضلّع منتظم بين الجذور
      LAB.poly(ctx, pts, { fill: 'rgba(154,140,248,0.14)', stroke: 'rgba(154,140,248,0.8)', width: 2 });

      // أنصاف الأقطار
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.55)'; ctx.lineWidth = 1.3;
      pts.forEach(function (p) {
        ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(p.x, p.y); ctx.stroke();
      });
      ctx.restore();

      pts.forEach(function (p, i) {
        LAB.dot(ctx, p.x, p.y, { r: i === 0 ? 8 : 6, fill: i === 0 ? '#f7b23f' : '#9a8cf8' });
      });

      LAB.label(ctx, '1', ox + R + 16, oy + 2, { size: 12, color: '#f7b23f', mono: true, weight: '800' });
      LAB.label(ctx, 'z^' + n + ' = 1  →  ' + n + ' roots, step ' + (360 / n).toFixed(1) + '°',
        w / 2, 14, { size: 12.5, color: '#eaf1fa', mono: true, weight: '800' });

      mN.set(String(n));
      mStep.set((360 / n).toFixed(1) + '°');
      mSum.set('0');
      note.set(api.t(
        'كل الجذور على دائرة الوحدة طولها ' + LAB.E('1') + '، ومجموعهم صفر دايمًا (ما عدا ' + LAB.E('n = 1') + ').',
        'Every root has modulus ' + LAB.E('1') + ', and their sum is always zero (except at ' + LAB.E('n = 1') + ').'
      ));
    }

    function say() {
      var step = 360 / n;
      api.setTakeaway(api.t(
        'عند ' + LAB.E('n = ' + n) + ' فيه ' + LAB.E(String(n)) + ' جذور بزاوية ' + LAB.E(step.toFixed(1) + '°') + ' بين كل واحد واللي بعده، بيرسموا مضلع منتظم. الضرب في أحدهم بيلف النقطة لمكان الجذر اللي بعده — عشان كده تكرار الضرب ' + LAB.E(String(n)) + ' مرات بيرجعك لـ' + LAB.E('1') + '.',
        'At ' + LAB.E('n = ' + n) + ' there are ' + LAB.E(String(n)) + ' roots spaced ' + LAB.E(step.toFixed(1) + '°') + ' apart, forming a regular polygon. Multiplying by one of them turns you to the next root, which is why repeating the multiplication ' + LAB.E(String(n)) + ' times brings you back to ' + LAB.E('1') + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
