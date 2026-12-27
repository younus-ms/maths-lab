LAB.define({
  id: 'tangent', num: 57, category: 'circles',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="12" r="6"/><path d="M3 20L21 4"/></svg>',
  title: { ar: 'المماس: عمودي على نصف القطر', en: 'A tangent is perpendicular to the radius' },
  subtitle: { ar: 'ولماذا يلمس مرة واحدة', en: 'And why it touches only once' },
  card: {
    ar: 'حرّك نقطة التماس. المماس دايمًا عمودي على نصف القطر عند نقطة التماس — وده اللي بيخليه يلمس مرة واحدة بس.',
    en: 'Move the point of contact. The tangent is always perpendicular to the radius there, which is why it touches exactly once.'
  },
  fact: {
    ar: 'المماس للدائرة عمودي على نصف القطر عند نقطة التماس. لو مش عمودي، الخط هيدخل الدائرة ويقطعها في نقطتين — يعني قاطعًا مش مماسًا. ومن ده: طول المماس من نقطة خارجية = ' + LAB.E('√(d² − r²)') + '، ومماسّان من نفس النقطة متساويان في الطول. ده أساس حساب المسافات والزوايا في المساحية والرسم الهندسي.',
    en: 'A tangent is perpendicular to the radius at the point of contact. If it were not, the line would enter the circle and cut it twice, making it a secant. From this: the tangent length from an external point is ' + LAB.E('√(d² − r²)') + ', and the two tangents from one point are equal. It underlies surveying and technical drawing.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك النقطة حوالين الدائرة — الزاوية بين نصف القطر والمماس بتفضل ' + LAB.E('90°') + '.',
    en: '<b>Try this:</b> move the point around the circle: the angle between radius and tangent stays ' + LAB.E('90°') + '.'
  },
  schematic: false,
  source: { label: 'Tangent lines to circles', url: 'https://en.wikipedia.org/wiki/Tangent_lines_to_circles' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var ang = 40, d = 1.8;      // موضع النقطة الخارجية على الشعاع
    var handles = [];

    var mT = api.metric({ label: { ar: 'زاوية التماس', en: 'Contact angle' }, unit: '°' });
    var mL = api.metric({ label: { ar: 'طول المماس', en: 'Tangent length' } });
    var mM = api.metric({ label: { ar: 'الحالة', en: 'Status' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'موضع النقطة الخارجية d', en: 'External distance d' }, min: 1.1, max: 2.6, step: 0.1, value: d,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { d = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.24, h * 0.34);
      var cx = w * 0.42, cy = h * 0.52;
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.75)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      var a = ang * Math.PI / 180;
      var T = { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
      var P = { x: cx + d * R * Math.cos(a), y: cy + d * R * Math.sin(a) };

      // نصف القطر
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.95)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(T.x, T.y); ctx.stroke();
      ctx.restore();

      // المماس: عمودي على نصف القطر عند T
      var tx = -Math.sin(a), ty = Math.cos(a);
      var L = R * 1.5;
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(T.x - tx * L, T.y - ty * L); ctx.lineTo(T.x + tx * L, T.y + ty * L); ctx.stroke();
      ctx.restore();

      // الزاوية القائمة عند نقطة التماس
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.85)'; ctx.lineWidth = 1.3;
      var s = 13;
      ctx.beginPath();
      ctx.moveTo(T.x - tx * s, T.y - ty * s);
      ctx.lineTo(T.x - tx * s - Math.cos(a) * s, T.y - ty * s - Math.sin(a) * s);
      ctx.lineTo(T.x - Math.cos(a) * s, T.y - Math.sin(a) * s);
      ctx.stroke();
      ctx.restore();

      // النقطة الخارجية والمماس الثاني
      var half = Math.acos(R / (d * R));
      var a2 = a - half;
      var T2 = { x: cx + R * Math.cos(a2), y: cy + R * Math.sin(a2) };
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(247,178,63,0.55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(T2.x, T2.y); ctx.stroke();
      ctx.restore();

      LAB.dot(ctx, cx, cy, { r: 4, fill: '#eaf1fa' });
      LAB.dot(ctx, T.x, T.y, { r: 6, fill: '#f7b23f' });
      LAB.dot(ctx, P.x, P.y, { r: 6, fill: '#9a8cf8' });
      LAB.label(ctx, api.t('نقطة التماس', 'contact'), T.x + 12, T.y + 18, { size: 10.5, color: '#f7b23f' });
      LAB.label(ctx, 'd = ' + d.toFixed(1), (cx + P.x) / 2, (cy + P.y) / 2 + 14, { size: 10.5, color: '#9a8cf8', mono: true });

      handles = [{ id: 'a', x: T.x, y: T.y, r: 26 }];

      var len = Math.sqrt(Math.max(0, d * d - 1));
      LAB.label(ctx, api.t('طول المماس من النقطة', 'tangent length from the point') + ' = ' + len.toFixed(3),
        w / 2, h - 18, { size: 12.5, color: '#eaf1fa', mono: true });

      mT.set('90'); mL.set((+len.toFixed(3)).toString());
      mM.set(api.t('مماس', 'tangent'));
      note.set(api.t(
        LAB.E('√(d² − r²) = √(' + (d * d).toFixed(2) + ' − 1) = ' + len.toFixed(3)),
        LAB.E('√(d² − r²) = √(' + (d * d).toFixed(2) + ' − 1) = ' + len.toFixed(3))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var cx = st.w * 0.42, cy = st.h * 0.52;
        var deg = Math.atan2(p.y - cy, p.x - cx) * 180 / Math.PI;
        ang = Math.round(deg);
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var len = Math.sqrt(Math.max(0, d * d - 1));
      api.setTakeaway(api.t(
        'المماس عمودي على نصف القطر دايمًا (' + LAB.E('90°') + '). طوله من النقطة ' + LAB.E(len.toFixed(3)) + '، ونفس الطول من الناحية التانية — المماسّان من نقطة واحدة متساويان.',
        'The tangent is always perpendicular to the radius (' + LAB.E('90°') + '). Its length from the point is ' + LAB.E(len.toFixed(3)) + ', and the same on the other side: the two tangents from one point are equal.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
