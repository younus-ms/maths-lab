LAB.define({
  id: 'pythagoras-proof', num: 53, category: 'pythagoras',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="16"/><path d="M4 20l7-7M20 20l-7-7M4 4l7 7M20 4l-7 7"/></svg>',
  title: { ar: 'برهان فيثاغورس: نفس المربع بطريقتين', en: 'A proof of Pythagoras: one square, counted twice' },
  subtitle: { ar: 'المساحة هي البرهان', en: 'The area is the proof' },
  card: {
    ar: 'مربع واحد، أربع مثلثات، ومساحة فاضية في النص. احسب الفاضي بطريقتين توصل لنفس النتيجة.',
    en: 'One square, four triangles and an empty middle. Count the empty part two ways and you land on the same result.'
  },
  fact: {
    ar: 'مربع ضلعه ' + LAB.E('(a + b)') + ' فيه أربع مثلثات قائمة مساحة كل واحد ' + LAB.E('ab/2') + '. الفاضي في النص مربع ضلعه ' + LAB.E('c') + '. فـ' + LAB.E('(a+b)² − 4(ab/2) = c²') + '، وبفك القوس: ' + LAB.E('a² + 2ab + b² − 2ab = a² + b² = c²') + '. البرهان مش حساب طويل — هو عدّ نفس المساحة مرتين. ده برهان هندي قديم (بهاسكارا) وأبسط برهان معروف للنظرية.',
    en: 'A square of side ' + LAB.E('(a + b)') + ' holds four right triangles of area ' + LAB.E('ab/2') + ' each. The empty middle is a square of side ' + LAB.E('c') + '. So ' + LAB.E('(a+b)² − 4(ab/2) = c²') + ', and expanding gives ' + LAB.E('a² + 2ab + b² − 2ab = a² + b² = c²') + '. The proof is not long algebra: it counts one area twice. This is the old Indian (Bhaskara) proof, the simplest known.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = b — المثلثات تبقى متساوية الأضلاع والفاضي في النص يبقى أكبر نسبة.',
    en: '<b>Try this:</b> set a = b: the triangles become isosceles and the empty middle takes its largest share.'
  },
  schematic: false,
  source: { label: 'Pythagorean theorem: rearrangement proofs', url: 'https://en.wikipedia.org/wiki/Pythagorean_theorem' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var a = 3, b = 4;
    var handles = [];

    var mF = api.metric({ label: { ar: 'الفاضي', en: 'Empty area' } });
    var mC = api.metric({ label: { ar: 'c²', en: 'c²' } });
    var mA = api.metric({ label: { ar: 'a² + b²', en: 'a² + b²' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var S = a + b;
      var unit = Math.min((w * 0.5) / S, (h * 0.72) / S);
      var ox = w * 0.24, oy = h * 0.84;
      var X = function (t) { return ox + t * unit; };
      var Y = function (t) { return oy - t * unit; };

      // المربع الكبير
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.7)';
      ctx.lineWidth = 2;
      ctx.strokeRect(X(0), Y(S), S * unit, S * unit);
      ctx.restore();

      // أربع مثلثات في الأركان (نفس الترتيب في برهان بهاسكارا)
      var tris = [
        [{ x: 0, y: 0 }, { x: a, y: 0 }, { x: 0, y: b }],
        [{ x: S, y: 0 }, { x: S, y: a }, { x: S - b, y: 0 }],
        [{ x: S, y: S }, { x: S - a, y: S }, { x: S, y: S - b }],
        [{ x: 0, y: S }, { x: 0, y: S - a }, { x: b, y: S }]
      ];
      tris.forEach(function (t) {
        var pts = t.map(function (p) { return { x: X(p.x), y: Y(p.y) }; });
        LAB.poly(ctx, pts, { fill: 'rgba(55,214,194,0.22)', stroke: 'rgba(55,214,194,0.9)', width: 1.8 });
      });

      // المربع الداخلي المائل (c²)
      var inner = [{ x: a, y: 0 }, { x: S, y: a }, { x: S - a, y: S }, { x: 0, y: S - a }]
        .map(function (p) { return { x: X(p.x), y: Y(p.y) }; });
      LAB.poly(ctx, inner, { fill: 'rgba(247,178,63,0.18)', stroke: 'rgba(247,178,63,0.95)', width: 2.2 });
      var c2 = a * a + b * b;
      LAB.label(ctx, 'c² = ' + c2, (inner[0].x + inner[2].x) / 2, (inner[0].y + inner[2].y) / 2, {
        size: 15, color: '#f7b23f', mono: true, weight: '800'
      });

      // أسماء الأضلاع
      LAB.label(ctx, 'a', X(a / 2), Y(0) + 14, { size: 11, color: '#93a6c0', mono: true });
      LAB.label(ctx, 'b', X(0) - 12, Y(b / 2), { size: 11, color: '#93a6c0', mono: true, align: 'right' });

      var empty = S * S - 4 * (a * b / 2);
      LAB.label(ctx, '(a+b)² − 2ab = ' + (S * S) + ' − ' + (2 * a * b) + ' = ' + empty, w / 2, h - 22, {
        size: 14, color: '#eaf1fa', mono: true
      });

      handles = [
        { id: 'a', x: X(a), y: Y(0), r: 22 },
        { id: 'b', x: X(0), y: Y(b), r: 22 }
      ];
      LAB.dot(ctx, X(a), Y(0), { r: 5, fill: '#37d6c2' });
      LAB.dot(ctx, X(0), Y(b), { r: 5, fill: '#37d6c2' });

      mF.set(String(empty)); mC.set(String(c2)); mA.set(String(a * a + b * b));
      note.set(api.t(
        'الفاضي ' + LAB.E(String(empty)) + ' و' + LAB.E('a² + b² = ' + (a * a + b * b)) + ' — نفس العدد.',
        'The empty area is ' + LAB.E(String(empty)) + ' and ' + LAB.E('a² + b² = ' + (a * a + b * b)) + ': the same number.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var S = a + b;
        var unit = Math.min((st.w * 0.5) / S, (st.h * 0.72) / S);
        var ox = st.w * 0.24, oy = st.h * 0.84;
        if (id === 'a') a = Math.max(1, Math.min(6, Math.round((p.x - ox) / unit)));
        else b = Math.max(1, Math.min(6, Math.round((oy - p.y) / unit)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var S = a + b;
      var empty = S * S - 2 * a * b;
      api.setTakeaway(api.t(
        'المساحة الفاضية ' + LAB.E(String(empty)) + ' = ' + LAB.E('a² + b² = ' + (a * a + b * b)) + ' = ' + LAB.E('c²') + '. البرهان: نفس المربع اتحسب مرتين — مرة كـ' + LAB.E('(a+b)²') + ' ناقص المثلثات، ومرة كـ' + LAB.E('c²') + '.',
        'The empty area ' + LAB.E(String(empty)) + ' = ' + LAB.E('a² + b² = ' + (a * a + b * b)) + ' = ' + LAB.E('c²') + '. The proof counts one square twice: once as ' + LAB.E('(a+b)²') + ' minus the triangles, once as ' + LAB.E('c²') + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
