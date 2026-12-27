LAB.define({
  id: 'vector-add', num: 70, category: 'vectors',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20L12 8"/><path d="M12 8l8 4"/></svg>',
  title: { ar: 'جمع المتجهات: قاعدة الرأس بالذيل', en: 'Adding vectors: head to tail' },
  subtitle: { ar: 'الترتيب مش مهم — الناتج واحد', en: 'Order does not matter: same sum' },
  card: {
    ar: 'اسحب المتجهين وشوف مجموعهما بيتكوّن. بدّل الترتيب وهتلاقي نفس المحصلة بالظبط.',
    en: 'Drag the two vectors and watch their sum form. Swap the order and the resultant lands in the same place.'
  },
  fact: {
    ar: 'جمع المتجهات تبديلي: ' + LAB.E('u + v = v + u') + '. هندسيًا السبب هو متوازي الأضلاع: ' + LAB.E('u') + ' ثم ' + LAB.E('v') + ' يوصل لنفس نقطة ' + LAB.E('v') + ' ثم ' + LAB.E('u') + '. والقاعدة الجبرية: ' + LAB.E('(a, b) + (c, d) = (a + c, b + d)') + ' — نجمع المكوّنات كل واحد مع نظيره. والفرق ' + LAB.E('u − v = u + (−v)') + ' هو الجمع مع المتجه المعكوس.',
    en: 'Vector addition is commutative: ' + LAB.E('u + v = v + u') + '. Geometrically that is the parallelogram: going ' + LAB.E('u') + ' then ' + LAB.E('v') + ' ends at the same point as ' + LAB.E('v') + ' then ' + LAB.E('u') + '. Algebraically ' + LAB.E('(a, b) + (c, d) = (a + c, b + d)') + ', adding matching components. And ' + LAB.E('u − v = u + (−v)') + ' is addition with the reversed vector.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي المتجهين على نفس الاتجاه — الأطوال بتتجمع. خلّيهم متعاكسين — بتتطرح.',
    en: '<b>Try this:</b> point both vectors the same way and the lengths add; reverse one and they subtract.'
  },
  schematic: false,
  source: { label: 'Euclidean vector — addition', url: 'https://en.wikipedia.org/wiki/Euclidean_vector#Addition_and_subtraction' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var u = { x: 3, y: 1 }, v = { x: 1, y: 3 };
    var order = 0;
    var handles = [];

    var mU = api.metric({ label: { ar: 'طول u', en: '|u|' } });
    var mV = api.metric({ label: { ar: 'طول v', en: '|v|' } });
    var mS = api.metric({ label: { ar: 'طول المحصلة', en: '|sum|' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'العملية', en: 'Operation' },
      options: [
        { value: 0, label: 'u + v' },
        { value: 1, label: 'v + u' },
        { value: 2, label: 'u − v' }
      ],
      value: order,
      onchange: function (val) { order = val; draw(); say(); }
    });

    function grid() {
      return LAB.grid(st, { xmin: -2, xmax: 6, ymin: -2, ymax: 6, pad: { l: 40, r: 20, t: 24, b: 30 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });

      var sum = order === 2 ? { x: u.x - v.x, y: u.y - v.y } : { x: u.x + v.x, y: u.y + v.y };
      var first = order === 1 ? v : u;
      var second = order === 1 ? u : (order === 2 ? { x: -v.x, y: -v.y } : v);
      var ox = g.X(0), oy = g.Y(0);

      // متوازي الأضلاع باهت
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.28)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(g.X(u.x), g.Y(u.y)); ctx.lineTo(g.X(sum.x), g.Y(sum.y)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(g.X(v.x), g.Y(v.y)); ctx.lineTo(g.X(sum.x), g.Y(sum.y)); ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(first.x), g.Y(first.y), { color: '#37d6c2', width: 3, head: 11 });
      LAB.arrow(ctx, g.X(first.x), g.Y(first.y), g.X(sum.x), g.Y(sum.y), {
        color: order === 2 ? '#ff7d90' : '#f7b23f', width: 3, head: 11
      });
      LAB.arrow(ctx, ox, oy, g.X(sum.x), g.Y(sum.y), { color: '#9a8cf8', width: 4, head: 13 });

      LAB.label(ctx, order === 1 ? 'v' : 'u', g.X(first.x / 2) - 12, g.Y(first.y / 2) - 10,
        { size: 13, color: '#37d6c2', mono: true, weight: '800', bg: 'rgba(4,10,18,0.65)' });
      LAB.label(ctx, order === 2 ? '−v' : (order === 1 ? 'u' : 'v'),
        g.X((first.x + sum.x) / 2) + 10, g.Y((first.y + sum.y) / 2) - 8,
        { size: 13, color: order === 2 ? '#ff7d90' : '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.65)' });
      LAB.label(ctx, order === 2 ? 'u − v' : 'u + v', g.X(sum.x / 2) + 14, g.Y(sum.y / 2) + 16,
        { size: 13, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.65)' });

      handles = [
        { id: 'u', x: g.X(u.x), y: g.Y(u.y), r: 26 },
        { id: 'v', x: g.X(v.x), y: g.Y(v.y), r: 26 }
      ];

      LAB.label(ctx, 'u = (' + u.x + ', ' + u.y + ')   v = (' + v.x + ', ' + v.y + ')   ' +
        (order === 2 ? 'u − v' : 'u + v') + ' = (' + sum.x + ', ' + sum.y + ')',
        w / 2, h - 12, { size: 12.5, color: '#eaf1fa', mono: true });

      mU.set(LAB.nice(Math.hypot(u.x, u.y), 2));
      mV.set(LAB.nice(Math.hypot(v.x, v.y), 2));
      mS.set(LAB.nice(Math.hypot(sum.x, sum.y), 2));
      note.set(api.t(
        'الجمع مكوّن بمكوّن: ' + LAB.E('(' + u.x + ' + ' + v.x + ', ' + u.y + ' + ' + v.y + ')') + '.',
        'Addition works component by component: ' + LAB.E('(' + u.x + ' + ' + v.x + ', ' + u.y + ' + ' + v.y + ')') + '.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var gx = Math.round(g.ix(p.x)), gy = Math.round(g.iy(p.y));
        gx = Math.max(-1, Math.min(5, gx));
        gy = Math.max(-1, Math.min(5, gy));
        if (id === 'u') u = { x: gx, y: gy }; else v = { x: gx, y: gy };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var sum = order === 2 ? { x: u.x - v.x, y: u.y - v.y } : { x: u.x + v.x, y: u.y + v.y };
      var lenU = Math.hypot(u.x, u.y), lenV = Math.hypot(v.x, v.y), lenS = Math.hypot(sum.x, sum.y);
      api.setTakeaway(api.t(
        'المحصلة ' + LAB.E('(' + sum.x + ', ' + sum.y + ')') + ' طولها ' + LAB.E(LAB.nice(lenS, 2)) + '. طولا المتجهين ' + LAB.E(LAB.nice(lenU, 2)) + ' و' + LAB.E(LAB.nice(lenV, 2)) + ' ومجموعهم ' + LAB.E(LAB.nice(lenU + lenV, 2)) + ' — والمحصلة أقصر إلا لو كانوا على نفس الاتجاه. الأطوال مش بتتجمع زي الأعداد.',
        'The resultant ' + LAB.E('(' + sum.x + ', ' + sum.y + ')') + ' has length ' + LAB.E(LAB.nice(lenS, 2)) + '. The lengths are ' + LAB.E(LAB.nice(lenU, 2)) + ' and ' + LAB.E(LAB.nice(lenV, 2)) + ', summing to ' + LAB.E(LAB.nice(lenU + lenV, 2)) + ', yet the resultant is shorter unless they point the same way. Lengths do not add like plain numbers.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
