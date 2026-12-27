LAB.define({
  id: 'rotation-matrix', num: 78, category: 'matrices',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4a8 8 0 1 1-8 8"/><path d="M4 12l3-3M4 12l3 3"/></svg>',
  title: { ar: 'مصفوفة الدوران: شكل بيلف', en: 'The rotation matrix: a shape that turns' },
  subtitle: { ar: 'cos و sin في مصفوفة، والمحدد 1', en: 'cos and sin in a matrix, determinant 1' },
  card: {
    ar: 'دوّر الشكل بالمنزلق وشوف أعمدة المصفوفة بتلف معاه. المساحة والأطوال مش بتتغيّر.',
    en: 'Turn the shape with the slider and watch the matrix columns turn with it. Areas and lengths stay fixed.'
  },
  fact: {
    ar: 'الدوران بزاوية ' + LAB.E('θ') + ' هو ' + LAB.E('R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]') + '. محددها ' + LAB.E('cos²θ + sin²θ = 1') + ' دايمًا، وده معناه إن المساحة محفوظة — الدوران حركة صلبة مش تشويه. والدورانين المتتاليين بيجمعوا الزوايا: ' + LAB.E('R(α)·R(β) = R(α + β)') + '، وده بالظبط قانون جمع الجيوب وجيب التمام.',
    en: 'A rotation by ' + LAB.E('θ') + ' is ' + LAB.E('R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]') + '. Its determinant is ' + LAB.E('cos²θ + sin²θ = 1') + ' always, which is why area is preserved: rotation is a rigid motion, not a distortion. Two rotations compose by adding angles, ' + LAB.E('R(α)·R(β) = R(α + β)') + ', which is exactly the sine and cosine addition formulas.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الزاوية ' + LAB.E('90°') + ' — العمود الأول بقى ' + LAB.E('(0, 1)') + ' والتاني ' + LAB.E('(−1, 0)') + '.',
    en: '<b>Try this:</b> at ' + LAB.E('90°') + ' the first column becomes ' + LAB.E('(0, 1)') + ' and the second ' + LAB.E('(−1, 0)') + '.'
  },
  schematic: false,
  source: { label: 'Rotation matrix', url: 'https://en.wikipedia.org/wiki/Rotation_matrix' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var deg = 30;

    var mDet = api.metric({ label: { ar: 'المحدد', en: 'Determinant' } });
    var mC = api.metric({ label: { ar: 'cos θ', en: 'cos θ' } });
    var mS = api.metric({ label: { ar: 'sin θ', en: 'sin θ' } });
    var mArea = api.metric({ label: { ar: 'مساحة الشكل', en: 'Shape area' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية θ', en: 'Angle θ' }, min: 0, max: 360, step: 5, value: deg,
      format: function (v) { return LAB.iso(v + '°'); }, oninput: function (v) { deg = v; draw(); say(); }
    });

    // شكل غير متماثل حتى يبان الدوران (مش مربع)
    var shape = [
      { x: 0, y: 0 }, { x: 2, y: 0 }, { x: 2, y: 1 }, { x: 1, y: 1 }, { x: 1, y: 2 }, { x: 0, y: 2 }
    ];

    function grid() {
      return LAB.grid(st, { xmin: -4, xmax: 4, ymin: -4, ymax: 4, pad: { l: 40, r: 20, t: 22, b: 28 } });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      var g = grid();
      g.clear();
      g.axes({ stepX: 1, stepY: 1, ticks: 8, ticksY: 8 });

      var rad = deg * Math.PI / 180;
      var cs = Math.cos(rad), sn = Math.sin(rad);
      var ox = g.X(0), oy = g.Y(0);

      function rot(p) { return { x: cs * p.x - sn * p.y, y: sn * p.x + cs * p.y }; }

      // الشكل الأصلي باهت
      LAB.poly(ctx, shape.map(function (p) { return { x: g.X(p.x), y: g.Y(p.y) }; }), {
        fill: 'rgba(147,166,192,0.12)', stroke: 'rgba(147,166,192,0.55)', width: 1.4
      });

      var R = shape.map(function (p) { var q = rot(p); return { x: g.X(q.x), y: g.Y(q.y) }; });
      LAB.poly(ctx, R, { fill: 'rgba(154,140,248,0.18)', stroke: 'rgba(154,140,248,0.95)', width: 2.4 });

      // العمودان
      LAB.arrow(ctx, ox, oy, g.X(cs), g.Y(sn), { color: '#37d6c2', width: 3, head: 11 });
      LAB.arrow(ctx, ox, oy, g.X(-sn), g.Y(cs), { color: '#f7b23f', width: 3, head: 11 });
      LAB.label(ctx, 'col 1', g.X(cs) + 30, g.Y(sn) - 12, { size: 11, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.7)' });
      LAB.label(ctx, 'col 2', g.X(-sn) - 30, g.Y(cs) - 12, { size: 11, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.7)' });

      // قوس الزاوية
      ctx.save();
      ctx.strokeStyle = 'rgba(230,240,255,0.55)'; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.arc(ox, oy, 52, 0, -rad, rad > 0); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, deg + '°', ox + 68, oy - 22, { size: 11.5, color: '#eaf1fa', mono: true });

      LAB.label(ctx, 'R = [[' + cs.toFixed(2) + ', ' + (-sn).toFixed(2) + '], [' + sn.toFixed(2) + ', ' + cs.toFixed(2) + ']]',
        w / 2, h - 10, { size: 12.5, color: '#eaf1fa', mono: true, weight: '800' });

      mDet.set((cs * cs + sn * sn).toFixed(3));
      mC.set(cs.toFixed(3));
      mS.set(sn.toFixed(3));
      mArea.set(api.t('ثابتة', 'unchanged'));
      note.set(api.t(
        'المحدد ' + LAB.E('cos² + sin² = 1') + ' مهما كانت الزاوية — فالدوران بيحفظ المساحة والأطوال.',
        'The determinant ' + LAB.E('cos² + sin² = 1') + ' for every angle, so rotation keeps both area and lengths.'
      ));
    }

    function say() {
      var rad = deg * Math.PI / 180;
      api.setTakeaway(api.t(
        'بزاوية ' + LAB.E(deg + '°') + ' العمود الأول ' + LAB.E('(' + Math.cos(rad).toFixed(2) + ', ' + Math.sin(rad).toFixed(2) + ')') + ' والتاني ' + LAB.E('(' + (-Math.sin(rad)).toFixed(2) + ', ' + Math.cos(rad).toFixed(2) + ')') + '. الشكل لفه لكن مساحته زي ما هي — عشان كده محدد الدوران دايمًا ' + LAB.E('1') + '.',
        'At ' + LAB.E(deg + '°') + ' the first column is ' + LAB.E('(' + Math.cos(rad).toFixed(2) + ', ' + Math.sin(rad).toFixed(2) + ')') + ' and the second ' + LAB.E('(' + (-Math.sin(rad)).toFixed(2) + ', ' + Math.cos(rad).toFixed(2) + ')') + '. The shape turned but its area did not change, which is why a rotation matrix always has determinant ' + LAB.E('1') + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
