LAB.define({
  id: 'scalar-multiple', num: 73, category: 'vectors',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20l6-6M4 20l12-4"/><path d="M14 8l6-2"/></svg>',
  title: { ar: 'الضرب في عدد: تمدد وانعكاس', en: 'Scaling by a number: stretch and flip' },
  subtitle: { ar: 'k·u يغيّر الطول ويقلب الاتجاه لو k سالب', en: 'k·u changes length, and flips when k is negative' },
  card: {
    ar: 'اسحب ' + LAB.E('k') + ' على المسار وشوف المتجه بيطول ويقصر وينقلب. الاتجاه ثابت أو معكوس، مش بيلف.',
    en: 'Slide ' + LAB.E('k') + ' and the vector stretches, shrinks and flips. The direction stays or reverses; it never turns.'
  },
  fact: {
    ar: 'الضرب القياسي ' + LAB.E('k·(x, y) = (kx, ky)') + ' بيغيّر الطول بالمعامل ' + LAB.E('|k|') + ' وبيقلب الاتجاه لو ' + LAB.E('k < 0') + '. المتجه الناتج دايمًا على نفس الخط (أو عكسه)، فمضاعفات المتجه كلها متوازية. والمتجه الوحدوي ' + LAB.E('û = u / |u|') + ' طوله ' + LAB.E('1') + ' — بتحصل عليه بـ' + LAB.E('k = 1/|u|') + '، وهو اللي بيعطي الاتجاه لوحده من غير طول.',
    en: 'Scaling ' + LAB.E('k·(x, y) = (kx, ky)') + ' multiplies the length by ' + LAB.E('|k|') + ' and reverses direction when ' + LAB.E('k < 0') + '. The result always lies on the same line, so all scalar multiples are parallel. The unit vector ' + LAB.E('û = u / |u|') + ' has length ' + LAB.E('1') + ', obtained with ' + LAB.E('k = 1/|u|') + ': it carries the direction with no length attached.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي ' + LAB.E('k = −1') + ' — نفس الطول واتجاه معاكس. وخلّي ' + LAB.E('k = 0') + ' — المتجه بيختفي.',
    en: '<b>Try this:</b> set ' + LAB.E('k = −1') + ' for the same length in the opposite direction, and ' + LAB.E('k = 0') + ' to make the vector vanish.'
  },
  schematic: false,
  source: { label: 'Scalar multiplication (vector)', url: 'https://en.wikipedia.org/wiki/Euclidean_vector#Scalar_multiplication' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var u = { x: 2, y: 1 }, k = 1.5;
    var handles = [];

    var mLen = api.metric({ label: { ar: 'طول k·u', en: '|k·u|' } });
    var mDir = api.metric({ label: { ar: 'الاتجاه', en: 'Direction' } });
    var mUnit = api.metric({ label: { ar: 'المتجه الوحدوي', en: 'Unit vector' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'المعامل k', en: 'Factor k' }, min: -2, max: 3, step: 0.1, value: k,
      format: function (v) { return LAB.iso(v.toFixed(1)); },
      oninput: function (v) { k = v; draw(); say(); }
    });

    function grid() {
      return LAB.grid(st, { xmin: -6, xmax: 6, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 12, ticksY: 8 });

      var ox = g.X(0), oy = g.Y(0);
      var ku = { x: k * u.x, y: k * u.y };
      var lu = Math.hypot(u.x, u.y);
      var unit = { x: u.x / lu, y: u.y / lu };

      // الخط الذي يحمله المتجه
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.30)'; ctx.lineWidth = 1.4; ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(g.X(-unit.x * 6), g.Y(-unit.y * 6));
      ctx.lineTo(g.X(unit.x * 6), g.Y(unit.y * 6));
      ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(u.x), g.Y(u.y), { color: 'rgba(55,214,194,0.85)', width: 2.4, head: 9 });
      LAB.label(ctx, 'u', g.X(u.x) + 12, g.Y(u.y) - 12, { size: 12, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.65)' });

      // المتجه الوحدوي
      LAB.arrow(ctx, ox, oy, ox + unit.x * g.unitX(), oy - unit.y * g.unitY(), { color: '#5bd97a', width: 4, head: 12 });
      LAB.label(ctx, 'û (length 1)', ox + unit.x * g.unitX() + 34, oy - unit.y * g.unitY() + 16,
        { size: 11, color: '#5bd97a', mono: true, bg: 'rgba(4,10,18,0.7)' });

      LAB.arrow(ctx, ox, oy, g.X(ku.x), g.Y(ku.y), { color: k < 0 ? '#ff7d90' : '#f7b23f', width: 3.4, head: 12 });
      LAB.label(ctx, 'k·u', g.X(ku.x) + 16, g.Y(ku.y) + 14,
        { size: 13, color: k < 0 ? '#ff7d90' : '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.7)' });

      handles = [{ id: 'u', x: g.X(u.x), y: g.Y(u.y), r: 26 }];

      LAB.label(ctx, 'k·u = ' + k.toFixed(1) + ' × (' + u.x + ', ' + u.y + ') = (' + ku.x.toFixed(1) + ', ' + ku.y.toFixed(1) + ')',
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true });

      mLen.set(LAB.nice(Math.abs(k) * lu, 2));
      mDir.set(k < 0 ? api.t('معاكس', 'reversed') : k === 0 ? api.t('لا شيء', 'none') : api.t('نفسه', 'same'));
      mUnit.set('(' + unit.x.toFixed(2) + ', ' + unit.y.toFixed(2) + ')');
      note.set(api.t(
        'المتجه الوحدوي ' + LAB.E('u/|u|') + ' طوله ' + LAB.E('1') + ' بالظبط، وهو اللي بيعطي الاتجاه بس.',
        'The unit vector ' + LAB.E('u/|u|') + ' has length exactly ' + LAB.E('1') + ' and carries only the direction.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var g = grid();
        var gx = Math.max(-5, Math.min(5, Math.round(g.ix(p.x))));
        var gy = Math.max(-3, Math.min(3, Math.round(g.iy(p.y))));
        if (gx === 0 && gy === 0) return;
        u = { x: gx, y: gy };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var lu = Math.hypot(u.x, u.y);
      var len = Math.abs(k) * lu;
      api.setTakeaway(api.t(
        'طول ' + LAB.E('k·u') + ' = ' + LAB.E(LAB.nice(len, 2)) + ' يعني ' + LAB.E(LAB.nice(Math.abs(k), 1)) + ' ضعف طول ' + LAB.E('u') + ' (' + LAB.E(LAB.nice(lu, 2)) + '). ' +
          (k < 0 ? 'و' + LAB.E('k') + ' سالب فالاتجاه انعكس 180 درجة.' : 'و' + LAB.E('k') + ' موجب فالاتجاه زي ما هو.'),
        'Length of ' + LAB.E('k·u') + ' is ' + LAB.E(LAB.nice(len, 2)) + ', which is ' + LAB.E(LAB.nice(Math.abs(k), 1)) + ' times the length of ' + LAB.E('u') + ' (' + LAB.E(LAB.nice(lu, 2)) + '). ' +
          (k < 0 ? 'Since ' + LAB.E('k') + ' is negative the direction flipped by 180 degrees.' : 'Since ' + LAB.E('k') + ' is positive the direction is unchanged.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
