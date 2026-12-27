LAB.define({
  id: 'pythagoras', num: 50, category: 'pythagoras',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 19h14M5 19V7"/><path d="M5 19L19 7"/><rect x="5" y="15" width="4" height="4"/></svg>',
  title: { ar: 'فيثاغورس: المربعات على الأضلاع', en: 'Pythagoras: the squares on the sides' },
  subtitle: { ar: 'a² + b² = c²', en: 'a² + b² = c²' },
  card: {
    ar: 'اسحب الضلعين القائمين وشوف مساحة المربعين بتتجمّع تساوي مربع الوتر.',
    en: 'Drag the two legs and watch the two squares add up to the square on the hypotenuse.'
  },
  fact: {
    ar: 'في المثلث القائم: ' + LAB.E('a² + b² = c²') + '، حيث ' + LAB.E('c') + ' الوتر (الضلع المقابل للزاوية القائمة). الشكل بيوضح إن ده مش جبر مجرّد: مساحة المربع على الوتر = مجموع مساحتي المربعين على الضلعين. مثال: ' + LAB.E('3² + 4² = 9 + 16 = 25 = 5²') + '. والعكس صحيح: لو ' + LAB.E('a² + b² = c²') + ' فالزاوية قائمة.',
    en: 'In a right triangle ' + LAB.E('a² + b² = c²') + ', where ' + LAB.E('c') + ' is the hypotenuse, opposite the right angle. The picture shows this is not abstract algebra: the square on the hypotenuse equals the two squares on the legs together. For example ' + LAB.E('3² + 4² = 9 + 16 = 25 = 5²') + '. The converse holds too: if ' + LAB.E('a² + b² = c²') + ', the angle is right.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = b = ' + LAB.E('3') + ': ' + LAB.E('c = √18 = 4.243') + '، ومربع الوتر ضعف مساحة كل مربع.',
    en: '<b>Try this:</b> set a = b = ' + LAB.E('3') + ': ' + LAB.E('c = √18 = 4.243') + ' and the hypotenuse square is twice each leg square.'
  },
  schematic: false,
  source: { label: 'Pythagorean theorem', url: 'https://en.wikipedia.org/wiki/Pythagorean_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var a = 3, b = 4;
    var handles = [];

    var mC = api.metric({ label: { ar: 'الوتر c', en: 'Hypotenuse c' } });
    var mA = api.metric({ label: { ar: 'a² + b²', en: 'a² + b²' } });
    var mS = api.metric({ label: { ar: 'c²', en: 'c²' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var c = Math.hypot(a, b);
      var unit = Math.min((w * 0.42) / (a + b), (h * 0.4) / (a + b));
      var ox = w * 0.28, oy = h * 0.72;

      var P0 = { x: ox, y: oy };                       // الزاوية القائمة
      var P1 = { x: ox + b * unit, y: oy };            // على المحور الأفقي (b)
      var P2 = { x: ox, y: oy - a * unit };            // على المحور الرأسي (a)

      // المثلث
      LAB.poly(ctx, [P0, P1, P2], { fill: 'rgba(55,214,194,0.16)', stroke: 'rgba(55,214,194,0.95)', width: 2.4 });
      // علامة الزاوية القائمة
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.7)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(P0.x, P0.y - 12, 12, 12);
      ctx.restore();

      // المربع على b (تحت)
      ctx.save();
      ctx.fillStyle = 'rgba(247,178,63,0.16)';
      ctx.strokeStyle = 'rgba(247,178,63,0.85)';
      ctx.beginPath();
      ctx.rect(P0.x, P0.y, b * unit, b * unit);
      ctx.fill(); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'b² = ' + (b * b), P0.x + b * unit / 2, P0.y + b * unit / 2, { size: 13, color: '#f7b23f', mono: true, weight: '800' });

      // المربع على a (شمال)
      ctx.save();
      ctx.fillStyle = 'rgba(154,140,248,0.16)';
      ctx.strokeStyle = 'rgba(154,140,248,0.85)';
      ctx.beginPath();
      ctx.rect(P0.x - a * unit, P0.y - a * unit, a * unit, a * unit);
      ctx.fill(); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'a² = ' + (a * a), P0.x - a * unit / 2, P0.y - a * unit / 2, { size: 13, color: '#9a8cf8', mono: true, weight: '800' });

      // المربع على الوتر (مائل)
      var dx = (P2.x - P1.x), dy = (P2.y - P1.y);
      var len = Math.hypot(dx, dy);
      var ux = dx / len, uy = dy / len;
      var nx = -uy, ny = ux;     // عمودي على الوتر، للخارج
      // اختيار الاتجاه الخارجي: بعيدًا عن P0
      var mid = { x: (P1.x + P2.x) / 2, y: (P1.y + P2.y) / 2 };
      if ((mid.x + nx - P0.x) * (mid.x - P0.x) + (mid.y + ny - P0.y) * (mid.y - P0.y) < 0) { nx = -nx; ny = -ny; }
      var Q1 = { x: P1.x + nx * len, y: P1.y + ny * len };
      var Q2 = { x: P2.x + nx * len, y: P2.y + ny * len };
      ctx.save();
      ctx.fillStyle = 'rgba(91,217,122,0.16)';
      ctx.strokeStyle = 'rgba(91,217,122,0.9)';
      ctx.beginPath();
      ctx.moveTo(P1.x, P1.y); ctx.lineTo(Q1.x, Q1.y); ctx.lineTo(Q2.x, Q2.y); ctx.lineTo(P2.x, P2.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'c² = ' + (+(c * c).toFixed(2)), (Q1.x + Q2.x) / 2, (Q1.y + Q2.y) / 2, {
        size: 13, color: '#5bd97a', mono: true, weight: '800'
      });

      // تسميات الأضلاع
      LAB.label(ctx, 'b = ' + b, (P0.x + P1.x) / 2, P0.y + 16, { size: 11.5, color: '#f7b23f', mono: true });
      LAB.label(ctx, 'a = ' + a, P0.x - 14, (P0.y + P2.y) / 2, { size: 11.5, color: '#9a8cf8', mono: true, align: 'right' });
      LAB.label(ctx, 'c = ' + (+c.toFixed(3)), (P1.x + P2.x) / 2 + 18, (P1.y + P2.y) / 2 - 12, { size: 11.5, color: '#5bd97a', mono: true });

      handles = [
        { id: 'a', x: P2.x, y: P2.y, r: 24 },
        { id: 'b', x: P1.x, y: P1.y, r: 24 }
      ];
      LAB.dot(ctx, P2.x, P2.y, { r: 6, fill: '#9a8cf8' });
      LAB.dot(ctx, P1.x, P1.y, { r: 6, fill: '#f7b23f' });

      LAB.label(ctx, a + '² + ' + b + '² = ' + (a * a) + ' + ' + (b * b) + ' = ' + (+(c * c).toFixed(2)) + ' = ' + (+c.toFixed(3)) + '²',
        w / 2, h - 20, { size: 14, color: '#eaf1fa', mono: true });

      mC.set((+c.toFixed(3)).toString());
      mA.set(String(a * a + b * b));
      mS.set((+(c * c).toFixed(2)).toString());
      note.set(api.t(
        'المربع الأخضر مساحته مجموع مساحتي المربعين التانيين — نفس المعادلة.',
        'The green square has the area of the other two combined: the same equation.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var unit = Math.min((st.w * 0.42) / (a + b), (st.h * 0.4) / (a + b));
        var ox = st.w * 0.28, oy = st.h * 0.72;
        if (id === 'a') a = Math.max(1, Math.min(8, Math.round((oy - p.y) / Math.max(unit, 1))));
        else b = Math.max(1, Math.min(8, Math.round((p.x - ox) / Math.max(unit, 1))));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var c = Math.hypot(a, b);
      api.setTakeaway(api.t(
        LAB.E(a + '² + ' + b + '² = ' + (a * a + b * b)) + ' و' + LAB.E('c² = ' + (+(c * c).toFixed(2))) + ' — متساويان. الوتر ' + LAB.E((+c.toFixed(3)).toString()) + ' أطول من كل ضلع، وأقصر من مجموعهما.',
        LAB.E(a + '² + ' + b + '² = ' + (a * a + b * b)) + ' and ' + LAB.E('c² = ' + (+(c * c).toFixed(2))) + ' are equal. The hypotenuse ' + LAB.E((+c.toFixed(3)).toString()) + ' is longer than either leg and shorter than their sum.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
