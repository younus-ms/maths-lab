LAB.define({
  id: 'inscribed-angle', num: 55, category: 'circles',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M6 16l6-9 6 9"/></svg>',
  title: { ar: 'الزاوية المحيطية: نص المركزية', en: 'The inscribed angle: half the central one' },
  subtitle: { ar: 'نفس القوس، زاويتان', en: 'One arc, two angles' },
  card: {
    ar: 'حرّك الرأس على الدائرة. الزاوية المحيطية ما بتتغيّرش طالما بتقابل نفس القوس — وهي دايمًا نص الزاوية المركزية.',
    en: 'Move the vertex around the circle. The inscribed angle does not change while it subtends the same arc, and it is always half the central angle.'
  },
  fact: {
    ar: 'الزاوية المحيطية اللي بتقابل قوسًا = نصف الزاوية المركزية على نفس القوس. فلو المركزية ' + LAB.E('80°') + ' فالمحيطية ' + LAB.E('40°') + '. ونتيجة مهمة: الزاوية المحيطية على القطر قائمة (' + LAB.E('90°') + ') لأن المركزية ' + LAB.E('180°') + '. والزوايا المحيطية على نفس القوس متساوية مهما تحرّك رأسها — وده اللي بيبني نظرية «النقاط الأربع على دائرة واحدة».',
    en: 'An inscribed angle equals half the central angle on the same arc: a central ' + LAB.E('80°') + ' gives an inscribed ' + LAB.E('40°') + '. A key consequence: the angle in a semicircle is right (' + LAB.E('90°') + ') because the central angle is ' + LAB.E('180°') + '. Inscribed angles on the same arc are equal wherever the vertex sits, which is what makes four points concyclic.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب الرأس على القوس التاني — الزاوية ثابتة. وحرّك القوس لـ' + LAB.E('180°') + ' ← المحيطية ' + LAB.E('90°') + '.',
    en: '<b>Try this:</b> drag the vertex along the far arc: the angle does not move. Widen the arc to ' + LAB.E('180°') + ' and the inscribed angle becomes ' + LAB.E('90°') + '.'
  },
  schematic: false,
  source: { label: 'Inscribed angle theorem', url: 'https://en.wikipedia.org/wiki/Inscribed_angle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var arc = 100;      // الزاوية المركزية
    var vPos = 0.5;     // موضع الرأس على القوس الآخر (0..1)
    var handles = [];

    var mI = api.metric({ label: { ar: 'المحيطية', en: 'Inscribed' }, unit: '°' });
    var mC = api.metric({ label: { ar: 'المركزية', en: 'Central' }, unit: '°' });
    var mR = api.metric({ label: { ar: 'النسبة', en: 'Ratio' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'القوس (الزاوية المركزية)', en: 'Arc (central angle)' }, min: 20, max: 340, step: 10, value: arc,
      format: function (v) { return LAB.iso(v + '°'); }, oninput: function (v) { arc = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.3, h * 0.38);
      var cx = w / 2, cy = h * 0.52;
      var A = { x: cx + R, y: cy };
      var B = { x: cx + R * Math.cos(arc * Math.PI / 180), y: cy + R * Math.sin(arc * Math.PI / 180) };
      // الرأس على القوس المقابل: الزاوية من A إلى B عبر الجزء الآخر
      var vAng = arc * Math.PI / 180 + vPos * (2 * Math.PI - arc * Math.PI / 180);
      var V = { x: cx + R * Math.cos(vAng), y: cy + R * Math.sin(vAng) };

      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.7)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // القوس المميز
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, arc * Math.PI / 180); ctx.stroke();
      ctx.restore();

      // الزاوية المركزية
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.8)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(A.x, A.y); ctx.moveTo(cx, cy); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.restore();

      // الزاوية المحيطية
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(V.x, V.y); ctx.lineTo(A.x, A.y); ctx.moveTo(V.x, V.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.restore();

      LAB.dot(ctx, cx, cy, { r: 4, fill: '#eaf1fa' });
      LAB.dot(ctx, V.x, V.y, { r: 7, fill: '#37d6c2' });
      LAB.dot(ctx, A.x, A.y, { r: 5, fill: '#f7b23f' });
      LAB.dot(ctx, B.x, B.y, { r: 5, fill: '#f7b23f' });

      LAB.label(ctx, arc + '°', cx, cy - 16, { size: 12.5, color: '#f7b23f', mono: true, weight: '800' });
      LAB.label(ctx, (arc / 2) + '°', V.x, V.y + (V.y > cy ? 20 : -20), { size: 13, color: '#37d6c2', mono: true, weight: '800' });

      handles = [{ id: 'v', x: V.x, y: V.y, r: 26 }];

      LAB.label(ctx, api.t('المحيطية = نصف المركزية', 'inscribed = half the central'), w / 2, h - 18, { size: 12.5, color: '#93a6c0' });

      mI.set((arc / 2).toFixed(1)); mC.set(arc.toFixed(1)); mR.set('0.500');
      note.set(api.t(
        LAB.E((arc / 2) + '° = ' + arc + '° / 2'), LAB.E((arc / 2) + '° = ' + arc + '° / 2')
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var cx = st.w / 2, cy = st.h * 0.52;
        var a = Math.atan2(p.y - cy, p.x - cx);
        if (a < 0) a += Math.PI * 2;
        var start = arc * Math.PI / 180;
        if (a < start) a += Math.PI * 2;
        vPos = Math.max(0.02, Math.min(0.98, (a - start) / (Math.PI * 2 - start)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'المركزية ' + LAB.E(arc + '°') + ' والمحيطية ' + LAB.E((arc / 2) + '°') + ' على نفس القوس. حرّك الرأس كما تشاء — النسبة ' + LAB.E('0.5') + ' ثابتة، وده البرهان العملي للنظرية.',
        'Central ' + LAB.E(arc + '°') + ' and inscribed ' + LAB.E((arc / 2) + '°') + ' on the same arc. Move the vertex anywhere: the ratio stays ' + LAB.E('0.5') + ', which is the theorem in action.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
