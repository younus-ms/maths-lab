LAB.define({
  id: 'matrix-inverse', num: 76, category: 'matrices',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h7v12H4zM13 6h7v12h-7z"/><path d="M11 12h2"/></svg>',
  title: { ar: 'المعكوس: رجّع الشكل مكانه', en: 'The inverse: put the shape back' },
  subtitle: { ar: 'M⁻¹ تلغي أثر M', en: 'M⁻¹ undoes M' },
  card: {
    ar: 'شغّل المعكوس وشوف الشكل بيرجع للمربع الأصلي بالظبط — إلا لو المحدد صفر، ساعتها مفيش رجوع.',
    en: 'Switch the inverse on and the shape returns exactly to the original square, unless the determinant is zero, where no return exists.'
  },
  fact: {
    ar: 'معكوس ' + LAB.E('M = [[a, b], [c, d]]') + ' هو ' + LAB.E('M⁻¹ = 1/(ad − bc) · [[d, −b], [−c, a]]') + '. شرط وجوده إن ' + LAB.E('ad − bc ≠ 0') + ': المحدد غير صفري يعني التحويل مش بيضغط المستوى على خط، فكل نقطة ليها أصل واحد. المعكوس هو حل المعادلة ' + LAB.E('M·x = b') + ' كله مرة واحدة: ' + LAB.E('x = M⁻¹b') + '.',
    en: 'The inverse of ' + LAB.E('M = [[a, b], [c, d]]') + ' is ' + LAB.E('M⁻¹ = 1/(ad − bc) · [[d, −b], [−c, a]]') + '. It exists exactly when ' + LAB.E('ad − bc ≠ 0') + ': a nonzero determinant means the map does not crush the plane onto a line, so every point has one preimage. The inverse solves ' + LAB.E('M·x = b') + ' in one step: ' + LAB.E('x = M⁻¹b') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي العمودين على خط واحد (محدد صفر) — الشكل بينضغط ومفيش معكوس.',
    en: '<b>Try this:</b> line the two columns up (determinant zero): the shape collapses and no inverse exists.'
  },
  schematic: false,
  source: { label: 'Invertible matrix', url: 'https://en.wikipedia.org/wiki/Invertible_matrix' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var c1 = { x: 2, y: 0.5 }, c2 = { x: 0.5, y: 2 };
    var useInv = false;
    var handles = [];

    var mDet = api.metric({ label: { ar: 'المحدد', en: 'Determinant' } });
    var mInv = api.metric({ label: { ar: 'المعكوس', en: 'Inverse' } });
    var mState = api.metric({ label: { ar: 'الحالة', en: 'State' } });
    var note = api.ui.note(api.panel, '');

    api.ui.toggle(api.panel, {
      label: { ar: 'طبّق المعكوس', en: 'Apply the inverse' },
      value: useInv,
      onchange: function (v) { useInv = v; draw(); say(); }
    });

    function det() { return c1.x * c2.y - c2.x * c1.y; }
    function apply(p) {
      var d = det();
      var q = { x: c1.x * p.x + c2.x * p.y, y: c1.y * p.x + c2.y * p.y };
      if (!useInv || Math.abs(d) < 1e-6) return q;
      return {
        x: (c2.y * q.x - c2.x * q.y) / d,
        y: (-c1.y * q.x + c1.x * q.y) / d
      };
    }

    function grid() {
      return LAB.grid(st, { xmin: -3, xmax: 4, ymin: -3, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 7, ticksY: 7 });

      var ox = g.X(0), oy = g.Y(0);
      var d = det();

      // المربع الأصلي
      LAB.poly(ctx, [
        { x: ox, y: oy },
        { x: ox + g.unitX(), y: oy },
        { x: ox + g.unitX(), y: oy - g.unitY() },
        { x: ox, y: oy - g.unitY() }
      ], { fill: 'rgba(147,166,192,0.14)', stroke: 'rgba(147,166,192,0.55)', width: 1.4, close: true });

      // الصورة بعد M (ثم المعكوس لو شغّال)
      var pts = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }].map(apply);
      LAB.poly(ctx, pts.map(function (p) { return { x: g.X(p.x), y: g.Y(p.y) }; }), {
        fill: useInv ? 'rgba(91,217,122,0.16)' : 'rgba(55,214,194,0.18)',
        stroke: useInv ? 'rgba(91,217,122,0.95)' : 'rgba(55,214,194,0.95)', width: 2.4
      });
      LAB.arrow(ctx, ox, oy, g.X(pts[1].x), g.Y(pts[1].y), { color: useInv ? '#5bd97a' : '#37d6c2', width: 2.6, head: 10 });
      LAB.arrow(ctx, ox, oy, g.X(pts[3].x), g.Y(pts[3].y), { color: '#f7b23f', width: 2.6, head: 10 });

      if (!useInv) {
        handles = [
          { id: 'c1', x: g.X(c1.x), y: g.Y(c1.y), r: 26 },
          { id: 'c2', x: g.X(c2.x), y: g.Y(c2.y), r: 26 }
        ];
        LAB.dot(ctx, g.X(c1.x), g.Y(c1.y), { r: 7, fill: '#37d6c2' });
        LAB.dot(ctx, g.X(c2.x), g.Y(c2.y), { r: 7, fill: '#f7b23f' });
      } else {
        handles = [];
      }

      var invTxt = Math.abs(d) < 1e-6
        ? 'M⁻¹ does not exist'
        : 'M⁻¹ = ' + (1 / d).toFixed(2) + '·[[' + c2.y.toFixed(1) + ', ' + (-c2.x).toFixed(1) + '], [' + (-c1.y).toFixed(1) + ', ' + c1.x.toFixed(1) + ']]';
      LAB.label(ctx, invTxt, w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true, weight: '800' });

      mDet.set(d.toFixed(2));
      mInv.set(Math.abs(d) < 1e-6 ? '—' : api.t('موجود', 'exists'));
      mState.set(useInv ? api.t('رجعت', 'restored') : api.t('محوّل', 'transformed'));
      note.set(Math.abs(d) < 1e-6
        ? api.t('المحدد صفر: التحويل ضغط المستوى على خط، فمفيش معكوس يرجّعه.', 'Determinant zero: the map crushed the plane onto a line, so nothing can restore it.')
        : api.t('المعكوس موجود، وشغّله بيرجّع كل نقطة لأصلها.', 'The inverse exists, and applying it returns every point to its source.'));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (useInv) return;
        var g = grid();
        var gx = Math.max(-2, Math.min(3, Math.round(g.ix(p.x))));
        var gy = Math.max(-2, Math.min(3, Math.round(g.iy(p.y))));
        if (id === 'c1') c1 = { x: gx, y: gy }; else c2 = { x: gx, y: gy };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var d = det();
      api.setTakeaway(api.t(
        Math.abs(d) < 1e-6
          ? 'المحدد صفر — العمودان متوازيان، والمعلومات ضاعت في اتجاه واحد. مفيش ' + LAB.E('M⁻¹') + ' تلغي التحويل.'
          : 'المحدد ' + LAB.E(d.toFixed(2)) + '، فـ' + LAB.E('M⁻¹') + ' موجودة. ' + (useInv ? 'شغّلت المعكوس فرجع المربع لأصله بالظبط.' : 'شغّل المعكوس وشوف المربع بيرجع.'),
        Math.abs(d) < 1e-6
          ? 'Determinant zero: the columns are parallel and information is lost along one direction, so no ' + LAB.E('M⁻¹') + ' can undo the map.'
          : 'Determinant ' + LAB.E(d.toFixed(2)) + ', so ' + LAB.E('M⁻¹') + ' exists. ' + (useInv ? 'With the inverse applied the square is back exactly where it started.' : 'Turn the inverse on and watch the square return.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
