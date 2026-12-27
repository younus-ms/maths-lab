LAB.define({
  id: 'triangle-ratios', num: 64, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19h16L4 6z"/><path d="M8 19v-6"/></svg>',
  title: { ar: 'قصّ المثلث: النسب ما بتتغيّرش', en: 'Cut the triangle: the ratios do not move' },
  subtitle: { ar: 'sin وcos وtan من الأضلاع', en: 'sin, cos and tan from the sides' },
  card: {
    ar: 'كبّر المثلث أو صغّره بنفس الزاوية: النسب بين الأضلاع ثابتة. الزاوية هي اللي بتحددها، مش المقاس.',
    en: 'Grow or shrink the triangle at the same angle: the side ratios stay fixed. The angle decides them, not the size.'
  },
  fact: {
    ar: 'في المثلث القائم: ' + LAB.E('sin θ = المقابل/الوتر') + '، و' + LAB.E('cos θ = المجاور/الوتر') + '، و' + LAB.E('tan θ = المقابل/المجاور') + '. النسب دي ثابتة لأي مثلث بنفس الزاوية لأن المثلثات كلها متشابهة — الأضلاع بتتغيّر والنسب لأ. وده اللي بيخلي الجداول والآلات الحاسبة ممكنة: زاوية واحدة بتحدد الأرقام كلها.',
    en: 'In a right triangle ' + LAB.E('sin θ = opposite/hypotenuse') + ', ' + LAB.E('cos θ = adjacent/hypotenuse') + ' and ' + LAB.E('tan θ = opposite/adjacent') + '. The ratios are fixed for any triangle with that angle, because all such triangles are similar: the sides change, the ratios do not. That is what makes tables and calculators possible: one angle determines every number.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('30°') + ': ' + LAB.E('sin = 0.5') + ' دايمًا، مهما كبّرت المثلث. الضلع المقابل بيبقى نص الوتر بالظبط.',
    en: '<b>Try this:</b> at ' + LAB.E('30°') + ', ' + LAB.E('sin = 0.5') + ' at every size: the opposite side is exactly half the hypotenuse.'
  },
  schematic: false,
  source: { label: 'Trigonometric ratios in a right triangle', url: 'https://en.wikipedia.org/wiki/Trigonometric_functions' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var deg = 30, scale = 1;
    var handles = [];

    var mS = api.metric({ label: { ar: 'sin θ', en: 'sin θ' } });
    var mC = api.metric({ label: { ar: 'cos θ', en: 'cos θ' } });
    var mT = api.metric({ label: { ar: 'tan θ', en: 'tan θ' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'مقاس المثلث', en: 'Triangle size' }, min: 0.5, max: 2, step: 0.1, value: scale,
      format: function (v) { return '×' + LAB.iso(v.toFixed(1)); }, oninput: function (v) { scale = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var rad = deg * Math.PI / 180;
      var hyp = 3.2 * scale;
      var opp = Math.sin(rad) * hyp, adj = Math.cos(rad) * hyp;
      var unit = Math.min((w * 0.6) / 6.4, (h * 0.66) / 3.6);

      var ox = w * 0.16, oy = h * 0.82;
      var A = { x: ox, y: oy };
      var B = { x: ox + adj * unit, y: oy };
      var C = { x: B.x, y: oy - opp * unit };

      LAB.poly(ctx, [A, B, C], { fill: 'rgba(55,214,194,0.16)', stroke: 'rgba(55,214,194,0.95)', width: 2.4 });
      // الزاوية القائمة
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.7)'; ctx.lineWidth = 1.3;
      ctx.strokeRect(B.x - 12, B.y - 12, 12, 12);
      ctx.restore();

      // الزاوية θ عند A
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(A.x, A.y, 40, -rad, 0); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, deg + '°', A.x + 54, A.y - 16, { size: 13, color: '#f7b23f', mono: true, weight: '800' });

      LAB.label(ctx, api.t('المقابل', 'opposite') + ' ' + opp.toFixed(2), C.x + 12, (B.y + C.y) / 2, { size: 11, color: '#9a8cf8', mono: true, align: 'left' });
      LAB.label(ctx, api.t('المجاور', 'adjacent') + ' ' + adj.toFixed(2), (A.x + B.x) / 2, A.y + 16, { size: 11, color: '#37d6c2', mono: true });
      LAB.label(ctx, api.t('الوتر', 'hypotenuse') + ' ' + hyp.toFixed(2), (A.x + C.x) / 2 - 10, (A.y + C.y) / 2 - 12, { size: 11, color: '#eaf1fa', mono: true });

      handles = [{ id: 'a', x: C.x, y: C.y, r: 26 }];
      LAB.dot(ctx, C.x, C.y, { r: 7, fill: '#f7b23f' });

      LAB.label(ctx, 'sin = ' + Math.sin(rad).toFixed(4) + '   cos = ' + Math.cos(rad).toFixed(4) + '   tan = ' + Math.tan(rad).toFixed(4),
        w / 2, h - 18, { size: 13, color: '#eaf1fa', mono: true });

      mS.set(Math.sin(rad).toFixed(4));
      mC.set(Math.cos(rad).toFixed(4));
      mT.set(Math.tan(rad).toFixed(4));
      note.set(api.t(
        'المقاس اتحوّل ' + LAB.E('×' + scale.toFixed(1)) + ' والنسب ما اتغيّرتش — الزاوية هي اللي بتحدد.',
        'The size changed by ' + LAB.E('×' + scale.toFixed(1)) + ' and the ratios did not: the angle decides them.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var ox = st.w * 0.16, oy = st.h * 0.82;
        var unit = Math.min((st.w * 0.6) / 6.4, (st.h * 0.66) / 3.6);
        var dy = oy - p.y, dx = p.x - ox;
        var rad = Math.atan2(dy, Math.max(dx, 1));
        deg = Math.max(5, Math.min(85, Math.round(rad * 180 / Math.PI)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rad = deg * Math.PI / 180;
      api.setTakeaway(api.t(
        'الزاوية ' + LAB.E(deg + '°') + ': ' + LAB.E('sin = ' + Math.sin(rad).toFixed(4)) + ' و' + LAB.E('cos = ' + Math.cos(rad).toFixed(4)) + ' و' + LAB.E('tan = ' + Math.tan(rad).toFixed(4)) + '. غيّر المقاس كما تشاء — الأرقام دي مرتبطة بالزاوية وحدها.',
        'Angle ' + LAB.E(deg + '°') + ': ' + LAB.E('sin = ' + Math.sin(rad).toFixed(4)) + ', ' + LAB.E('cos = ' + Math.cos(rad).toFixed(4)) + ', ' + LAB.E('tan = ' + Math.tan(rad).toFixed(4)) + '. Change the size freely: these numbers belong to the angle alone.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
