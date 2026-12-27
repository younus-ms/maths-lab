LAB.define({
  id: 'vector-components', num: 72, category: 'vectors',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20h10M4 20V8"/><path d="M4 20L14 8"/></svg>',
  title: { ar: 'الطول والاتجاه: تحليل المتجه', en: 'Length and direction: resolving a vector' },
  subtitle: { ar: 'من (x, y) إلى (r, θ) والعكس', en: 'From (x, y) to (r, θ) and back' },
  card: {
    ar: 'اسحب رأس السهم وشوف مكوّنيه الأفقي والرأسي بيتغيّروا مع الطول والزاوية.',
    en: 'Drag the arrow tip and watch its two components move with the length and the angle.'
  },
  fact: {
    ar: 'المتجه له تمثيلان: ' + LAB.E('(x, y)') + ' بالمكوّنات، و' + LAB.E('(r, θ)') + ' بالطول والزاوية. التحويل: ' + LAB.E('r = √(x² + y²)') + ' و' + LAB.E('θ = atan2(y, x)') + '، والعكس ' + LAB.E('x = r·cos θ') + ' و' + LAB.E('y = r·sin θ') + '. المكوّنان هما ساقا مثلث قائم وطوله هو الوتر — نفس فيثاغورس. و' + LAB.E('atan2') + ' بتستخدم إشارتي ' + LAB.E('x') + ' و' + LAB.E('y') + ' لتحدد الربع، مش قسمة بس.',
    en: 'A vector has two descriptions: ' + LAB.E('(x, y)') + ' by components, and ' + LAB.E('(r, θ)') + ' by length and angle. Converting: ' + LAB.E('r = √(x² + y²)') + ' and ' + LAB.E('θ = atan2(y, x)') + '; back again ' + LAB.E('x = r·cos θ') + ' and ' + LAB.E('y = r·sin θ') + '. The components are the legs of a right triangle whose hypotenuse is the length, so this is Pythagoras again. And ' + LAB.E('atan2') + ' uses the signs of both ' + LAB.E('x') + ' and ' + LAB.E('y') + ' to pick the quadrant, not a plain division.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الرأس للربع التاني — الطول نفسه والزاوية بقت أكبر من ' + LAB.E('90°') + '.',
    en: '<b>Try this:</b> drag into the second quadrant: the same length, but the angle is now past ' + LAB.E('90°') + '.'
  },
  schematic: false,
  source: { label: 'Polar coordinate system', url: 'https://en.wikipedia.org/wiki/Polar_coordinate_system' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var p = { x: 3, y: 2 };
    var handles = [];

    var mR = api.metric({ label: { ar: 'الطول r', en: 'Length r' } });
    var mA = api.metric({ label: { ar: 'الزاوية θ', en: 'Angle θ' } });
    var mX = api.metric({ label: { ar: 'x', en: 'x' } });
    var mY = api.metric({ label: { ar: 'y', en: 'y' } });
    var note = api.ui.note(api.panel, '');

    function grid() {
      return LAB.grid(st, { xmin: -5, xmax: 5, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 20, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 10, ticksY: 8 });

      var ox = g.X(0), oy = g.Y(0);
      var r = Math.hypot(p.x, p.y);
      var ang = Math.atan2(p.y, p.x) * 180 / Math.PI;

      // المكوّنان: خط أفقي وخط رأسي
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.55)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(g.X(p.x), oy); ctx.stroke();
      ctx.strokeStyle = 'rgba(247,178,63,0.55)';
      ctx.beginPath(); ctx.moveTo(g.X(p.x), oy); ctx.lineTo(g.X(p.x), g.Y(p.y)); ctx.stroke();
      ctx.restore();

      LAB.arrow(ctx, ox, oy, g.X(p.x), g.Y(p.y), { color: '#9a8cf8', width: 3.4, head: 12 });
      LAB.dot(ctx, g.X(p.x), g.Y(p.y), { r: 8, fill: '#9a8cf8' });

      // قوس الزاوية
      var a = Math.atan2(-p.y, p.x);
      ctx.save();
      ctx.strokeStyle = 'rgba(230,240,255,0.75)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(ox, oy, 44, Math.min(0, a), Math.max(0, a)); ctx.stroke();
      ctx.restore();

      LAB.label(ctx, 'x = ' + p.x, (ox + g.X(p.x)) / 2, oy + 16, { size: 11.5, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, 'y = ' + p.y, g.X(p.x) + 26, (oy + g.Y(p.y)) / 2, { size: 11.5, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, 'r = ' + r.toFixed(2), (ox + g.X(p.x)) / 2 + 10, (oy + g.Y(p.y)) / 2 - 14,
        { size: 12.5, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.75)' });
      LAB.label(ctx, ang.toFixed(1) + '°', ox + 58, oy - 20, { size: 11.5, color: '#eaf1fa', mono: true });

      LAB.label(ctx, '(x, y) = (' + p.x + ', ' + p.y + ')     (r, θ) = (' + r.toFixed(2) + ', ' + ang.toFixed(1) + '°)',
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true });

      handles = [{ id: 'p', x: g.X(p.x), y: g.Y(p.y), r: 28 }];

      mR.set(r.toFixed(2));
      mA.set(ang.toFixed(1) + '°');
      mX.set(String(p.x));
      mY.set(String(p.y));
      note.set(api.t(
        'المكوّنان ساقا مثلث قائم والطول هو الوتر: ' + LAB.E('√(' + p.x * p.x + ' + ' + p.y * p.y + ') = ' + r.toFixed(2)) + '.',
        'The components are the legs of a right triangle and the length is the hypotenuse: ' + LAB.E('√(' + p.x * p.x + ' + ' + p.y * p.y + ') = ' + r.toFixed(2)) + '.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, q) {
        var g = grid();
        var gx = Math.max(-4, Math.min(4, Math.round(g.ix(q.x))));
        var gy = Math.max(-3, Math.min(3, Math.round(g.iy(q.y))));
        if (gx === 0 && gy === 0) return;
        p = { x: gx, y: gy };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var r = Math.hypot(p.x, p.y);
      var ang = Math.atan2(p.y, p.x) * 180 / Math.PI;
      var quad = p.x > 0 ? (p.y >= 0 ? 1 : 4) : (p.y >= 0 ? 2 : 3);
      api.setTakeaway(api.t(
        'الطول ' + LAB.E(r.toFixed(2)) + ' والزاوية ' + LAB.E(ang.toFixed(1) + '°') + ' في الربع ' + LAB.E(String(quad)) + '. لاحظ إن الزاوية بتتحسب من المحور ' + LAB.E('x') + ' الموجب عكس عقارب الساعة، وإن ' + LAB.E('atan2') + ' بتعرف الربع من إشارتين ' + LAB.E('x') + ' و' + LAB.E('y') + ' — قسمة ' + LAB.E('y/x') + ' لوحدها بتخلط بين الربع الأول والتالت.',
        'Length ' + LAB.E(r.toFixed(2)) + ', angle ' + LAB.E(ang.toFixed(1) + '°') + ' in quadrant ' + LAB.E(String(quad)) + '. The angle is measured counter-clockwise from the positive ' + LAB.E('x') + ' axis, and ' + LAB.E('atan2') + ' knows the quadrant from the signs of both ' + LAB.E('x') + ' and ' + LAB.E('y') + '; a bare ' + LAB.E('y/x') + ' confuses the first quadrant with the third.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
