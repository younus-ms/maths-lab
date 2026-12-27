LAB.define({
  id: 'matrix-compose', num: 75, category: 'matrices',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20h8v-8"/><path d="M12 12L20 4"/></svg>',
  title: { ar: 'تركيب تحويلين: الضرب مش تبديلي', en: 'Composing two maps: multiplication is not commutative' },
  subtitle: { ar: 'A ثم B مش زي B ثم A', en: 'A then B is not B then A' },
  card: {
    ar: 'بدّل الترتيب وشوف الشكل بيوصل لمكان مختلف — نفس المصفوفتين ونفس الشكل وناتج مختلف.',
    en: 'Swap the order and the shape lands somewhere else: same two matrices, same shape, different result.'
  },
  fact: {
    ar: 'ضرب المصفوفات يعني «طبّق الأول ثم التاني»، و' + LAB.E('AB ≠ BA') + ' عمومًا. ده مش تفصيلة شكلية: دوران ثم تمدد أفقي مش زي تمدد أفقي ثم دوران. لكن الضرب تجميعي: ' + LAB.E('(AB)C = A(BC)') + '، فتقدر تجمّع التحويلات زي ما تحب من غير ما تغيّر الترتيب. والمحدد بيتضرب: ' + LAB.E('det(AB) = det(A)·det(B)') + '.',
    en: 'Matrix multiplication means "apply the first, then the second", and ' + LAB.E('AB ≠ BA') + ' in general. That is not a technicality: rotate-then-stretch differs from stretch-then-rotate. Multiplication is associative, ' + LAB.E('(AB)C = A(BC)') + ', so you may group transforms freely but not reorder them. Determinants multiply: ' + LAB.E('det(AB) = det(A)·det(B)') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي A دوران ' + LAB.E('90°') + ' وB تمدد أفقي — قارن الشكلين في الترتيبين.',
    en: '<b>Try this:</b> make A a ' + LAB.E('90°') + ' rotation and B a horizontal stretch, then compare the two orders.'
  },
  schematic: false,
  source: { label: 'Matrix multiplication', url: 'https://en.wikipedia.org/wiki/Matrix_multiplication' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64 });
    var A = { a: 0, b: -1, c: 1, d: 0 };   // دوران 90°
    var B = { a: 1.6, b: 0, c: 0, d: 1 };  // تمدد أفقي
    var order = 0;                          // 0: B ثم A ، 1: A ثم B

    var m1 = api.metric({ label: { ar: 'المحصلة', en: 'Composite' } });
    var m2 = api.metric({ label: { ar: 'المحدد', en: 'Determinant' } });
    var m3 = api.metric({ label: { ar: 'صورة (1,0)', en: 'Image of (1,0)' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'الترتيب', en: 'Order' },
      options: [
        { value: 0, label: 'A(B)' },
        { value: 1, label: 'B(A)' }
      ],
      value: order,
      onchange: function (v) { order = v; draw(); say(); }
    });

    function mul(X, Y) {
      return {
        a: X.a * Y.a + X.b * Y.c,
        b: X.a * Y.b + X.b * Y.d,
        c: X.c * Y.a + X.d * Y.c,
        d: X.c * Y.b + X.d * Y.d
      };
    }
    function apply(M, p) { return { x: M.a * p.x + M.b * p.y, y: M.c * p.x + M.d * p.y }; }
    function det(M) { return M.a * M.d - M.b * M.c; }

    function grid() {
      return LAB.grid(st, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });

      var M = order === 0 ? mul(A, B) : mul(B, A);
      var ox = g.X(0), oy = g.Y(0);
      var pts = [
        { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }
      ].map(function (p) { return apply(M, p); });

      // المربع الأصلي باهت
      LAB.poly(ctx, [
        { x: ox, y: oy },
        { x: ox + g.unitX(), y: oy },
        { x: ox + g.unitX(), y: oy - g.unitY() },
        { x: ox, y: oy - g.unitY() }
      ], { fill: 'rgba(147,166,192,0.14)', stroke: 'rgba(147,166,192,0.6)', width: 1.4 });

      LAB.poly(ctx, pts.map(function (p) { return { x: g.X(p.x), y: g.Y(p.y) }; }), {
        fill: 'rgba(55,214,194,0.18)', stroke: 'rgba(55,214,194,0.95)', width: 2.4
      });
      LAB.arrow(ctx, ox, oy, g.X(pts[1].x), g.Y(pts[1].y), { color: '#37d6c2', width: 2.6, head: 10 });
      LAB.arrow(ctx, ox, oy, g.X(pts[3].x), g.Y(pts[3].y), { color: '#f7b23f', width: 2.6, head: 10 });

      LAB.label(ctx, 'A(B) = [[' + M.a.toFixed(1) + ', ' + M.b.toFixed(1) + '], [' + M.c.toFixed(1) + ', ' + M.d.toFixed(1) + ']]',
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true, weight: '800' });

      m1.set(order === 0 ? 'A·B' : 'B·A');
      m2.set(det(M).toFixed(2));
      m3.set('(' + LAB.nice(pts[1].x, 2) + ', ' + LAB.nice(pts[1].y, 2) + ')');
      note.set(api.t(
        'الترتيب الحالي: ' + LAB.E(order === 0 ? 'A ثم B' : 'B ثم A') + '. غيّر الترتيب وشوف الشكل بيتحرك لمكان تاني.',
        'Current order: ' + LAB.E(order === 0 ? 'A then B' : 'B then A') + '. Switch it and the shape lands somewhere else.'
      ));
    }

    function say() {
      var M1 = mul(A, B), M2 = mul(B, A);
      var same = Math.abs(M1.a - M2.a) < 1e-9 && Math.abs(M1.b - M2.b) < 1e-9 &&
                 Math.abs(M1.c - M2.c) < 1e-9 && Math.abs(M1.d - M2.d) < 1e-9;
      api.setTakeaway(api.t(
        same
          ? 'الترتيبان أدّيا لنفس المصفوفة — ده يحصل بس لما التحويلين يتبادلوا (زي تمددين على محورين متعامدين).'
          : 'الترتيبان مختلفان: ' + LAB.E('A·B') + ' صورة ' + LAB.E('(1,0)') + ' فيها ' + LAB.E('(' + LAB.nice(M1.a, 2) + ', ' + LAB.nice(M1.c, 2) + ')') + ' و' + LAB.E('B·A') + ' فيها ' + LAB.E('(' + LAB.nice(M2.a, 2) + ', ' + LAB.nice(M2.c, 2) + ')') + '. الضرب مش تبديلي.',
        same
          ? 'Both orders gave the same matrix, which happens only when the two maps commute (like stretches along perpendicular axes).'
          : 'The orders differ: ' + LAB.E('A·B') + ' sends ' + LAB.E('(1,0)') + ' to ' + LAB.E('(' + LAB.nice(M1.a, 2) + ', ' + LAB.nice(M1.c, 2) + ')') + ' while ' + LAB.E('B·A') + ' sends it to ' + LAB.E('(' + LAB.nice(M2.a, 2) + ', ' + LAB.nice(M2.c, 2) + ')') + '. Multiplication is not commutative.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
