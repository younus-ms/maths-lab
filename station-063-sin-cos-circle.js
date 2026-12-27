LAB.define({
  id: 'sin-cos-circle', num: 63, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 12l5.6-5.6"/><path d="M17.6 6.4V12"/></svg>',
  title: { ar: 'الجيب وجيب التمام على دائرة الوحدة', en: 'Sine and cosine on the unit circle' },
  subtitle: { ar: 'الإحداثيان، مش أرقام غامضة', en: 'Coordinates, not mysterious numbers' },
  card: {
    ar: 'حرّك النقطة على الدائرة: الإحداثي الأفقي هو ' + LAB.E('cos') + ' والرأسي هو ' + LAB.E('sin') + '. خلاص.',
    en: 'Drag the point around the circle: the horizontal coordinate is ' + LAB.E('cos') + ' and the vertical is ' + LAB.E('sin') + '. That is all.'
  },
  fact: {
    ar: 'على دائرة نصف قطرها ' + LAB.E('1') + '، أي نقطة إحداثياتها ' + LAB.E('(cos θ, sin θ)') + '. فـ' + LAB.E('cos') + ' و' + LAB.E('sin') + ' مش تعريفات منفصلة — هما إسقاطا النقطة على المحورين. والدورة كاملة ' + LAB.E('360°') + ' = ' + LAB.E('2π') + ' راديان. ومن ده تطلع المتطابقة ' + LAB.E('sin²θ + cos²θ = 1') + ' مباشرة من معادلة الدائرة ' + LAB.E('x² + y² = 1') + '.',
    en: 'On a circle of radius ' + LAB.E('1') + ' every point is ' + LAB.E('(cos θ, sin θ)') + '. So ' + LAB.E('cos') + ' and ' + LAB.E('sin') + ' are not separate definitions: they are the point’s projections on the axes. A full turn is ' + LAB.E('360°') + ' = ' + LAB.E('2π') + ' radians. From this, ' + LAB.E('sin²θ + cos²θ = 1') + ' drops straight out of the circle equation ' + LAB.E('x² + y² = 1') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('90°') + ': ' + LAB.E('cos = 0') + ' و' + LAB.E('sin = 1') + '. عند ' + LAB.E('45°') + ' الاتنين ' + LAB.E('0.707') + '.',
    en: '<b>Try this:</b> at ' + LAB.E('90°') + ', ' + LAB.E('cos = 0') + ' and ' + LAB.E('sin = 1') + '; at ' + LAB.E('45°') + ' both are ' + LAB.E('0.707') + '.'
  },
  schematic: false,
  source: { label: 'Unit circle; trigonometric functions', url: 'https://en.wikipedia.org/wiki/Unit_circle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.7 });
    var deg = 35;
    var handles = [], g;

    var mS = api.metric({ label: { ar: 'sin θ', en: 'sin θ' } });
    var mC = api.metric({ label: { ar: 'cos θ', en: 'cos θ' } });
    var mT = api.metric({ label: { ar: 'tan θ', en: 'tan θ' } });
    var mI = api.metric({ label: { ar: 'sin² + cos²', en: 'sin² + cos²' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -1.4, xmax: 1.4, ymin: -1.4, ymax: 1.4, pad: { l: 30, r: 16, t: 14, b: 26 } });
      g.clear(); g.axes({ stepX: 0.5, stepY: 0.5, ticks: 4 });

      var R = g.unitX();
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.8)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(g.X(0), g.Y(0), R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      var rad = deg * Math.PI / 180;
      var px = Math.cos(rad), py = Math.sin(rad);
      var P = { x: g.X(px), y: g.Y(py) };

      // نصف القطر
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(0)); ctx.lineTo(P.x, P.y); ctx.stroke();
      ctx.restore();

      // إسقاط cos (أفقي) و sin (رأسي)
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.95)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(g.X(0), g.Y(0)); ctx.lineTo(P.x, g.Y(0)); ctx.stroke();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)';
      ctx.beginPath(); ctx.moveTo(P.x, g.Y(0)); ctx.lineTo(P.x, P.y); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'cos ' + px.toFixed(3), g.X(px / 2), g.Y(0) + 16, { size: 11, color: '#37d6c2', mono: true });
      LAB.label(ctx, 'sin ' + py.toFixed(3), P.x + 30, g.Y(py / 2), { size: 11, color: '#f7b23f', mono: true });

      LAB.dot(ctx, P.x, P.y, { r: 8, fill: '#9a8cf8' });
      LAB.label(ctx, deg + '°', g.X(0) + 30, g.Y(0) - 14, { size: 11.5, color: '#9a8cf8', mono: true });

      handles = [{ id: 'a', x: P.x, y: P.y, r: 28 }];

      mS.set(py.toFixed(3)); mC.set(px.toFixed(3));
      mT.set(Math.abs(px) < 1e-9 ? '—' : (py / px).toFixed(3));
      mI.set((py * py + px * px).toFixed(6));
      note.set(api.t(
        LAB.E('cos² + sin² = ' + (py * py + px * px).toFixed(6)) + ' — دايمًا 1',
        LAB.E('cos² + sin² = ' + (py * py + px * px).toFixed(6)) + ' — always 1'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        var rad = Math.atan2(g.iy(p.y), g.ix(p.x));
        if (rad < 0) rad += Math.PI * 2;
        deg = Math.round(rad * 180 / Math.PI);
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rad = deg * Math.PI / 180;
      api.setTakeaway(api.t(
        'عند ' + LAB.E(deg + '°') + ': النقطة ' + LAB.E('(' + Math.cos(rad).toFixed(3) + ', ' + Math.sin(rad).toFixed(3) + ')') + '. ' + LAB.E('cos') + ' هو الإحداثي الأفقي و' + LAB.E('sin') + ' الرأسي، ومجموع مربعاتهم ' + LAB.E('1') + ' لأن النقطة على دائرة الوحدة.',
        'At ' + LAB.E(deg + '°') + ' the point is ' + LAB.E('(' + Math.cos(rad).toFixed(3) + ', ' + Math.sin(rad).toFixed(3) + ')') + '. ' + LAB.E('cos') + ' is the horizontal coordinate and ' + LAB.E('sin') + ' the vertical one; their squares sum to ' + LAB.E('1') + ' because the point lies on the unit circle.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
