LAB.define({
  id: 'polygon-angles', num: 49, category: 'geometry',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 3l8 6-3 10H7L4 9z"/></svg>',
  title: { ar: 'زوايا المضلع: كل مثلث بيضيف مية وتمانين', en: 'Polygon angles: each triangle adds one hundred eighty' },
  subtitle: { ar: '(n − 2) × 180°', en: '(n − 2) × 180°' },
  card: {
    ar: 'زوّد الأضلاع وشوف المثلثات اللي بتتكوّن من رأس واحد. كل مثلث بيضيف ' + LAB.E('180°') + '.',
    en: 'Add sides and watch the triangles fan out from one vertex. Each triangle adds ' + LAB.E('180°') + '.'
  },
  fact: {
    ar: 'من رأس واحد تقدر ترسم ' + LAB.E('n − 3') + ' قطرًا، وتقسم المضلع لـ' + LAB.E('n − 2') + ' مثلث. فمجموع الزوايا الداخلية ' + LAB.E('(n − 2)×180°') + '. مربع: ' + LAB.E('360°') + '، خماسي: ' + LAB.E('540°') + '، سداسي: ' + LAB.E('720°') + '. وكل زاوية في مضلع منتظم = ' + LAB.E('(n−2)×180°/n') + '. والمجموع الخارجي دايمًا ' + LAB.E('360°') + ' لأي مضلع محدب.',
    en: 'From one vertex you can draw ' + LAB.E('n − 3') + ' diagonals, cutting the polygon into ' + LAB.E('n − 2') + ' triangles, so the interior angles sum to ' + LAB.E('(n − 2)×180°') + '. Quadrilateral: ' + LAB.E('360°') + '; pentagon: ' + LAB.E('540°') + '; hexagon: ' + LAB.E('720°') + '. Each angle of a regular polygon is ' + LAB.E('(n−2)×180°/n') + '. The exterior angles always sum to ' + LAB.E('360°') + ' for any convex polygon.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي n = ' + LAB.E('6') + ' — أربع مثلثات و' + LAB.E('720°') + '، وكل زاوية في السداسي المنتظم ' + LAB.E('120°') + '.',
    en: '<b>Try this:</b> set n = ' + LAB.E('6') + ': four triangles, ' + LAB.E('720°') + ' in total, and each angle of a regular hexagon is ' + LAB.E('120°') + '.'
  },
  schematic: false,
  source: { label: 'Polygon: sum of interior angles', url: 'https://en.wikipedia.org/wiki/Polygon' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var n = 5;
    var handles = [];

    var mN = api.metric({ label: { ar: 'عدد الأضلاع', en: 'Sides' } });
    var mS = api.metric({ label: { ar: 'المجموع', en: 'Angle sum' }, unit: '°' });
    var mA = api.metric({ label: { ar: 'الزاوية في المنتظم', en: 'Regular angle' }, unit: '°' });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'عدد الأضلاع n', en: 'Sides n' }, min: 3, max: 10, step: 1, value: n,
      format: function (v) { return String(v); }, oninput: function (v) { n = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w, h) * 0.34;
      var cx = w / 2, cy = h * 0.5;
      var pts = [];
      for (var i = 0; i < n; i++) {
        var ang = -Math.PI / 2 + i * 2 * Math.PI / n;
        pts.push({ x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang) });
      }
      LAB.poly(ctx, pts, { fill: 'rgba(55,214,194,0.12)', stroke: 'rgba(55,214,194,0.9)', width: 2.4 });

      // أقطار من الرأس الأول: تقسم المضلع لمثلثات
      for (var k = 2; k < n - 1; k++) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(247,178,63,0.75)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[k].x, pts[k].y); ctx.stroke();
        ctx.restore();
      }
      // تظليل المثلثات بالتناوب
      for (var t = 1; t < n - 1; t++) {
        if (t % 2 === 0) continue;
        LAB.poly(ctx, [pts[0], pts[t], pts[t + 1]], { fill: 'rgba(247,178,63,0.10)', stroke: false, close: true });
      }
      pts.forEach(function (p) { LAB.dot(ctx, p.x, p.y, { r: 4, fill: '#eaf1fa' }); });

      LAB.label(ctx, (n - 2) + ' × 180° = ' + ((n - 2) * 180) + '°', w / 2, h * 0.1, { size: 20, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, api.t((n - 2) + ' مثلثات من رأس واحد', (n - 2) + ' triangles from one vertex'), w / 2, h * 0.9, { size: 12.5, color: '#93a6c0' });

      mN.set(String(n));
      mS.set(String((n - 2) * 180));
      mA.set(((n - 2) * 180 / n).toFixed(2));
      note.set(api.t(
        'كل زاوية في ' + api.t('المضلع المنتظم', 'the regular polygon') + ' = ' + LAB.E(((n - 2) * 180 / n).toFixed(2) + '°'),
        'Each angle of the regular polygon is ' + LAB.E(((n - 2) * 180 / n).toFixed(2) + '°')
      ));
    }

    function say() {
      api.setTakeaway(api.t(
        'المضلع ' + LAB.E('n = ' + n) + ' بيتقسم لـ' + LAB.E(String(n - 2)) + ' مثلث، فالمجموع ' + LAB.E(((n - 2) * 180) + '°') + '. الزيادة في ضلع واحد بتزوّد ' + LAB.E('180°') + ' بالظبط — كل ضلع جديد بيضيف مثلثًا.',
        'A polygon with ' + LAB.E('n = ' + n) + ' splits into ' + LAB.E(String(n - 2)) + ' triangles, so the sum is ' + LAB.E(((n - 2) * 180) + '°') + '. One more side adds exactly ' + LAB.E('180°') + ', because it adds one triangle.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
