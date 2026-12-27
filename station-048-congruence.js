LAB.define({
  id: 'congruence', num: 48, category: 'geometry',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18l6-12 6 12z"/><path d="M14 18l6-12" stroke-dasharray="3 3"/></svg>',
  title: { ar: 'التطابق: تحريك بلا تغيير', en: 'Congruence: moving without changing' },
  subtitle: { ar: 'الدوران والإزاحة والانعكاس', en: 'Rotation, translation and reflection' },
  card: {
    ar: 'حرّك المثلث ودوّره فوق التاني. لو انطبق تمامًا فهو متطابق — الشكل ما اتغيّرش، مكانه بس.',
    en: 'Move and rotate the triangle onto the other. If it lands exactly, they are congruent: the shape never changed, only its place.'
  },
  fact: {
    ar: 'المثلثان متطابقان لو أمكن تحريك أحدهما (إزاحة + دوران + انعكاس) لينطبق على الآخر. التطابق بيحفظ الأطوال والزوايا والمساحة — الحركة الصلبة مش بتغيّر أي قياس. حالات التطابق: ' + LAB.E('SSS') + ' و' + LAB.E('SAS') + ' و' + LAB.E('ASA') + '. و' + LAB.E('SSA') + ' مش حالة: ممكن تدّي مثلثين مختلفين.',
    en: 'Two triangles are congruent when one can be moved onto the other by translation, rotation and reflection. Congruence preserves lengths, angles and area: a rigid motion changes no measurement. The criteria are ' + LAB.E('SSS') + ', ' + LAB.E('SAS') + ' and ' + LAB.E('ASA') + '. ' + LAB.E('SSA') + ' is not one: it can produce two different triangles.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> لف المثلث المتحرك — المساحة والأطوال ما بتتغيّرش مهما لفّيت.',
    en: '<b>Try this:</b> spin the moving triangle: area and side lengths never change, however far you rotate it.'
  },
  schematic: false,
  source: { label: 'Congruence (geometry)', url: 'https://en.wikipedia.org/wiki/Congruence_(geometry)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    // مثلث ثابت ومثلث متحرك (بإزاحة ودوران)
    var base = [{ x: -1.6, y: 1.2 }, { x: 1.6, y: 1.2 }, { x: 0.4, y: -1.4 }];
    var tx = 2.2, ty = -0.6, rot = 0.4;
    var handles = [];

    var mA = api.metric({ label: { ar: 'المساحة', en: 'Area' } });
    var mP = api.metric({ label: { ar: 'المحيط', en: 'Perimeter' } });
    var mM = api.metric({ label: { ar: 'الحالة', en: 'Status' } });
    var note = api.ui.note(api.panel, '');

    function area(p) {
      return Math.abs((p[1].x - p[0].x) * (p[2].y - p[0].y) - (p[2].x - p[0].x) * (p[1].y - p[0].y)) / 2;
    }
    function perim(p) {
      var s = 0;
      for (var i = 0; i < 3; i++) {
        var j = (i + 1) % 3;
        s += Math.hypot(p[j].x - p[i].x, p[j].y - p[i].y);
      }
      return s;
    }

    function moved() {
      return base.map(function (q) {
        var x = q.x * Math.cos(rot) - q.y * Math.sin(rot);
        var y = q.x * Math.sin(rot) + q.y * Math.cos(rot);
        return { x: x + tx, y: y + ty };
      });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var unit = Math.min(w / 9, h / 5.2);
      function X(x) { return w / 2 + x * unit; }
      function Y(y) { return h / 2 + y * unit; }

      var A = base.map(function (q) { return { x: X(q.x), y: Y(q.y) }; });
      var B = moved().map(function (q) { return { x: X(q.x), y: Y(q.y) }; });

      LAB.poly(ctx, A, { fill: 'rgba(55,214,194,0.18)', stroke: 'rgba(55,214,194,0.9)', width: 2.2 });
      LAB.poly(ctx, B, { fill: 'rgba(247,178,63,0.16)', stroke: 'rgba(247,178,63,0.9)', width: 2.2 });

      // أسماء الرؤوس
      ['A', 'B', 'C'].forEach(function (n, i) {
        LAB.label(ctx, n, A[i].x, A[i].y - 14, { size: 11, color: '#37d6c2', mono: true });
        LAB.label(ctx, n + "'", B[i].x, B[i].y - 14, { size: 11, color: '#f7b23f', mono: true });
      });

      handles = [{ id: 't', x: B[2].x, y: B[2].y, r: 26 }];
      LAB.dot(ctx, B[2].x, B[2].y, { r: 7, fill: '#f7b23f' });

      var sameArea = Math.abs(area(A) - area(B)) < 1e-6;
      LAB.label(ctx, api.t('المساحة والمحيط زي ما هما مهما تحرّك', 'area and perimeter unchanged by the move'),
        w / 2, h - 22, { size: 12.5, color: '#93a6c0' });

      mA.set(area(A).toFixed(2) + ' = ' + area(B).toFixed(2));
      mP.set(perim(A).toFixed(2) + ' = ' + perim(B).toFixed(2));
      mM.set(sameArea ? api.t('متطابقان', 'congruent') : api.t('مختلفان', 'not congruent'));
      mM.tone('#5bd97a');
      note.set(api.t(
        'الدوران ' + LAB.E((rot * 180 / Math.PI).toFixed(0) + '°') + ' والإزاحة ' + LAB.E('(' + tx.toFixed(1) + ', ' + ty.toFixed(1) + ')') + ' — حركة صلبة.',
        'Rotation ' + LAB.E((rot * 180 / Math.PI).toFixed(0) + '°') + ' and translation ' + LAB.E('(' + tx.toFixed(1) + ', ' + ty.toFixed(1) + ')') + ': a rigid motion.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var unit = Math.min(st.w / 9, st.h / 5.2);
        var mx = (p.x - st.w / 2) / unit, my = (p.y - st.h / 2) / unit;
        // السحب يحرّك الرأس الثالث للمثلث المتحرك: نستنتج الإزاحة والدوران منه
        var q = base[2];
        var dx = mx - q.x, dy = my - q.y;
        tx = Math.max(-3, Math.min(3, dx + (Math.abs(rot) > 0.01 ? q.x - q.x * Math.cos(rot) + q.y * Math.sin(rot) : 0)));
        ty = Math.max(-1.6, Math.min(1.6, dy + (Math.abs(rot) > 0.01 ? q.y - q.x * Math.sin(rot) - q.y * Math.cos(rot) : 0)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'المثلثان متطابقان: المساحة ' + LAB.E(area(base.map(function (q) { return { x: q.x, y: q.y }; })).toFixed(2)) + ' والمحيط ' + LAB.E(perim(base).toFixed(2)) + ' ثابتين. الحركة الصلبة بتنقل الشكل بدون ما تغيّر قياساته — وده تعريف التطابق بالظبط.',
        'The triangles are congruent: area ' + LAB.E(area(base).toFixed(2)) + ' and perimeter ' + LAB.E(perim(base).toFixed(2)) + ' stay fixed. A rigid motion moves a shape without changing any measurement, which is exactly what congruence means.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
