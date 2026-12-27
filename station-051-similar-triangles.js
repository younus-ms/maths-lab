LAB.define({
  id: 'similar-triangles', num: 51, category: 'pythagoras',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 20l5-9 6 9z"/><path d="M14 20l3-6 4 6z"/></svg>',
  title: { ar: 'المثلثات المتشابهة: نفس الشكل، مقاس مختلف', en: 'Similar triangles: same shape, different size' },
  subtitle: { ar: 'الزوايا متساوية والنسب ثابتة', en: 'Equal angles, constant ratios' },
  card: {
    ar: 'كبّر المثلث الصغير وشوف النسب بين الأضلاع بتفضل زي ما هي. التشابه مش تطابق — الشكل واحد والمقاس بيتغيّر.',
    en: 'Scale the small triangle and watch the side ratios stay put. Similarity is not congruence: one shape, changing size.'
  },
  fact: {
    ar: 'المثلثان متشابهان لو زواياهم متساوية، وساعتها أضلاعهم متناسبة: ' + LAB.E('a/a′ = b/b′ = c/c′ = k') + '. ومنه ' + LAB.E('المساحة تتغيّر بـ k²') + '. حالات التشابه: ' + LAB.E('AA') + ' و' + LAB.E('SSS') + ' و' + LAB.E('SAS') + ' بالنسب. التشابه هو أساس قياس المسافات اللي مش بتتقاس — ارتفاع جبل، أو بعد نجم، أو طول نهر.',
    en: 'Triangles are similar when their angles are equal, and then their sides are proportional: ' + LAB.E('a/a′ = b/b′ = c/c′ = k') + '. Areas then scale by ' + LAB.E('k²') + '. The criteria are ' + LAB.E('AA') + ', ' + LAB.E('SSS') + ' and ' + LAB.E('SAS') + ' in ratio. Similarity is how we measure distances we cannot reach: a mountain, a star, a river.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي k = ' + LAB.E('2') + ' — الأضلاع بتتضاعف والمساحة بتبقى أربعة أضعاف.',
    en: '<b>Try this:</b> set k = ' + LAB.E('2') + ': the sides double and the area becomes four times larger.'
  },
  schematic: false,
  source: { label: 'Similarity (geometry)', url: 'https://en.wikipedia.org/wiki/Similarity_(geometry)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var k = 1.6;
    var handles = [];

    var mK = api.metric({ label: { ar: 'معامل التشابه k', en: 'Scale k' } });
    var mR = api.metric({ label: { ar: 'النسب', en: 'Ratios' } });
    var mA = api.metric({ label: { ar: 'نسبة المساحتين', en: 'Area ratio' } });
    var note = api.ui.note(api.panel, '');

    // مثلث أصلي بأطوال 3, 4, 5 (قائم)
    var base = [{ x: 0, y: 0 }, { x: 3, y: 0 }, { x: 0, y: 4 }];

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var unit = Math.min((w * 0.3) / 5, (h * 0.5) / (4 * 1.6));
      var ox = w * 0.16, oy = h * 0.78;

      function tri(scale, oxx, color, name) {
        var pts = base.map(function (p) { return { x: oxx + p.x * unit * scale, y: oy - p.y * unit * scale }; });
        LAB.poly(ctx, pts, { fill: color + '26', stroke: color, width: 2.2 });
        LAB.label(ctx, name, pts[0].x + 26, pts[0].y - 10, { size: 11.5, color: color, mono: true, weight: '800' });
        return pts;
      }

      var A = tri(1, ox, '#37d6c2', api.t('الأصلي', 'original'));
      var B = tri(k, ox + 3 * unit + 40, '#f7b23f', api.t('المشابه', 'similar'));

      // تسميات الأضلاع
      LAB.label(ctx, '3', (A[0].x + A[1].x) / 2, A[0].y + 14, { size: 10.5, color: '#37d6c2', mono: true });
      LAB.label(ctx, '4', A[0].x - 12, (A[0].y + A[2].y) / 2, { size: 10.5, color: '#37d6c2', mono: true, align: 'right' });
      LAB.label(ctx, '5', (A[1].x + A[2].x) / 2 + 12, (A[1].y + A[2].y) / 2, { size: 10.5, color: '#37d6c2', mono: true });
      LAB.label(ctx, (+(3 * k).toFixed(2)), (B[0].x + B[1].x) / 2, B[0].y + 14, { size: 10.5, color: '#f7b23f', mono: true });
      LAB.label(ctx, (+(4 * k).toFixed(2)), B[0].x - 12, (B[0].y + B[2].y) / 2, { size: 10.5, color: '#f7b23f', mono: true, align: 'right' });
      LAB.label(ctx, (+(5 * k).toFixed(2)), (B[1].x + B[2].x) / 2 + 14, (B[1].y + B[2].y) / 2, { size: 10.5, color: '#f7b23f', mono: true });

      handles = [{ id: 'k', x: B[1].x, y: B[1].y, r: 26 }];
      LAB.dot(ctx, B[1].x, B[1].y, { r: 6, fill: '#f7b23f' });

      LAB.label(ctx, 'k = ' + k.toFixed(2) + '  ·  ' + api.t('الزوايا زي ما هي', 'angles unchanged'),
        w / 2, h - 20, { size: 13, color: '#eaf1fa' });

      mK.set(k.toFixed(2));
      mR.set('3:' + (3 * k).toFixed(1) + ' = 4:' + (4 * k).toFixed(1));
      mA.set('k² = ' + (k * k).toFixed(2));
      note.set(api.t(
        'كل ضلع اتحوّل بنفس المعامل ' + LAB.E(k.toFixed(2)) + '، والزوايا ما اتغيّرتش.',
        'Every side scaled by ' + LAB.E(k.toFixed(2)) + ' and no angle changed.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var unit = Math.min((st.w * 0.3) / 5, (st.h * 0.5) / (4 * 1.6));
        var oxx = st.w * 0.16 + 3 * unit + 40;
        k = Math.max(0.5, Math.min(2.4, Math.round(((p.x - oxx) / unit) * 10) / 30));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'k = ' + LAB.E(k.toFixed(2)) + ': الأضلاع ' + LAB.E('3 → ' + (3 * k).toFixed(2)) + ' و' + LAB.E('4 → ' + (4 * k).toFixed(2)) + ' و' + LAB.E('5 → ' + (5 * k).toFixed(2)) + '، والنسب متساوية. المساحة بقت ' + LAB.E((k * k).toFixed(2)) + ' أضعاف — لأن المساحة بُعدين، فبتكبر بمربع المعامل.',
        'k = ' + LAB.E(k.toFixed(2)) + ': the sides go ' + LAB.E('3 → ' + (3 * k).toFixed(2)) + ', ' + LAB.E('4 → ' + (4 * k).toFixed(2)) + ', ' + LAB.E('5 → ' + (5 * k).toFixed(2)) + ' with equal ratios. The area becomes ' + LAB.E((k * k).toFixed(2)) + ' times larger, because area is two-dimensional and scales with the square.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
