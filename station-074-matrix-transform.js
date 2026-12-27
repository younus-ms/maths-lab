LAB.define({
  id: 'matrix-transform', num: 74, category: 'matrices',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20L12 6l8 14z"/><path d="M4 20h16"/></svg>',
  title: { ar: 'المصفوفة تحرّك الشكل', en: 'A matrix moves the shape' },
  subtitle: { ar: 'عمودا المصفوفة هما وجهة المتجهين (1,0) و(0,1)', en: 'The columns are where (1,0) and (0,1) land' },
  card: {
    ar: 'حرّك أعمدة المصفوفة وشوف المربع الوحدوي بيتحوّل لمتوازي أضلاع. مساحته هي قيمة المحدد.',
    en: 'Move the matrix columns and watch the unit square become a parallelogram. Its area is the determinant.'
  },
  fact: {
    ar: 'المصفوفة ' + LAB.E('[[a, b], [c, d]]') + ' بتضرب المتجه: ' + LAB.E('(x, y) → (ax + by, cx + dy)') + '. العمود الأول هو صورة ' + LAB.E('(1, 0)') + ' والثاني صورة ' + LAB.E('(0, 1)') + '، وباقي الشكل بيتحوّل معاهم. المساحة بتتضرب في ' + LAB.E('|ad − bc|') + ' — وهو المحدد. لو المحدد صفر العمودان على خط واحد فالمستوى كله بينضغط على خط وبيضيع بُعد.',
    en: 'The matrix ' + LAB.E('[[a, b], [c, d]]') + ' acts on a vector by ' + LAB.E('(x, y) → (ax + by, cx + dy)') + '. The first column is the image of ' + LAB.E('(1, 0)') + ' and the second of ' + LAB.E('(0, 1)') + ', and the rest of the shape follows. Areas are multiplied by ' + LAB.E('|ad − bc|') + ', the determinant. When the determinant is zero the columns are collinear, the whole plane collapses onto a line, and a dimension is lost.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي العمودين على نفس الخط — المحدد صفر والمربع بيتحوّل لقطعة مستقيمة.',
    en: '<b>Try this:</b> put both columns on one line: the determinant is zero and the square collapses to a segment.'
  },
  schematic: false,
  source: { label: 'Linear map / determinant', url: 'https://en.wikipedia.org/wiki/Determinant' },

  init: function (api) {
    var st = api.stage({ ratio: 0.64 });
    var col1 = { x: 2, y: 0.5 }, col2 = { x: 0.5, y: 2 };
    var handles = [];

    var mDet = api.metric({ label: { ar: 'المحدد', en: 'Determinant' } });
    var mArea = api.metric({ label: { ar: 'مساحة الصورة', en: 'Image area' } });
    var mMap = api.metric({ label: { ar: 'صورة (1,1)', en: 'Image of (1,1)' } });
    var note = api.ui.note(api.panel, '');

    function grid() {
      return LAB.grid(st, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });

      var ox = g.X(0), oy = g.Y(0);
      var det = col1.x * col2.y - col2.x * col1.y;

      // المربع الوحدوي الأصلي
      LAB.poly(ctx, [
        { x: ox, y: oy },
        { x: ox + g.unitX(), y: oy },
        { x: ox + g.unitX(), y: oy - g.unitY() },
        { x: ox, y: oy - g.unitY() }
      ], { fill: 'rgba(147,166,192,0.16)', stroke: 'rgba(147,166,192,0.7)', width: 1.6 });

      // متوازي الأضلاع: صورة المربع
      var P0 = { x: ox, y: oy };
      var P1 = { x: g.X(col1.x), y: g.Y(col1.y) };
      var P2 = { x: g.X(col1.x + col2.x), y: g.Y(col1.y + col2.y) };
      var P3 = { x: g.X(col2.x), y: g.Y(col2.y) };
      LAB.poly(ctx, [P0, P1, P2, P3], {
        fill: det < 0 ? 'rgba(255,125,144,0.18)' : 'rgba(55,214,194,0.18)',
        stroke: det < 0 ? 'rgba(255,125,144,0.95)' : 'rgba(55,214,194,0.95)', width: 2.4
      });

      LAB.arrow(ctx, ox, oy, P1.x, P1.y, { color: '#37d6c2', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, P3.x, P3.y, { color: '#f7b23f', width: 3, head: 11 });
      LAB.dot(ctx, P1.x, P1.y, { r: 7, fill: '#37d6c2' });
      LAB.dot(ctx, P3.x, P3.y, { r: 7, fill: '#f7b23f' });
      LAB.dot(ctx, P2.x, P2.y, { r: 7, fill: '#9a8cf8' });

      LAB.label(ctx, '(1,0)→(' + col1.x + ', ' + col1.y + ')', P1.x + 46, P1.y - 12,
        { size: 11, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, '(0,1)→(' + col2.x + ', ' + col2.y + ')', P3.x - 46, P3.y - 12,
        { size: 11, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)' });

      LAB.label(ctx, 'det = ' + det.toFixed(2) + '   area = ' + Math.abs(det).toFixed(2),
        w / 2, h - 10, { size: 13, color: '#eaf1fa', mono: true, weight: '800' });

      handles = [
        { id: 'c1', x: P1.x, y: P1.y, r: 26 },
        { id: 'c2', x: P3.x, y: P3.y, r: 26 }
      ];

      mDet.set(det.toFixed(2));
      mArea.set(Math.abs(det).toFixed(2));
      mMap.set('(' + LAB.nice(col1.x + col2.x, 1) + ', ' + LAB.nice(col1.y + col2.y, 1) + ')');
      note.set(Math.abs(det) < 0.05
        ? api.t('المحدد صفر ← الشكل انضغط على خط، والمصفوفة مش قابلة للعكس.', 'Zero determinant: the shape collapsed onto a line and the matrix has no inverse.')
        : api.t('مساحة الصورة ' + LAB.E(Math.abs(det).toFixed(2)) + ' ضعف مساحة المربع الأصلي.', 'The image area is ' + LAB.E(Math.abs(det).toFixed(2)) + ' times the original square.'));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var gx = Math.max(-3, Math.min(3, Math.round(g.ix(p.x))));
        var gy = Math.max(-3, Math.min(3, Math.round(g.iy(p.y))));
        if (id === 'c1') col1 = { x: gx, y: gy }; else col2 = { x: gx, y: gy };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var det = col1.x * col2.y - col2.x * col1.y;
      api.setTakeaway(api.t(
        'المحدد ' + LAB.E(det.toFixed(2)) + ': المساحة اتضربت في ' + LAB.E(Math.abs(det).toFixed(2)) + '. ' +
          (det < 0 ? 'الإشارة سالبة معناها إن الاتجاه انعكس (الشكل اتقلب).' : 'الإشارة موجبة فالاتجاه محفوظ.') +
          ' العمودان هما اللي بيحددوا التحويل كله.',
        'Determinant ' + LAB.E(det.toFixed(2)) + ': areas scaled by ' + LAB.E(Math.abs(det).toFixed(2)) + '. ' +
          (det < 0 ? 'The negative sign means orientation flipped, so the shape is mirrored.' : 'The positive sign means orientation is preserved.') +
          ' The two columns alone determine the whole map.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
