LAB.define({
  id: 'circle-parts', num: 54, category: 'circles',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 12h8"/><path d="M7 17l10-10"/></svg>',
  title: { ar: 'أجزاء الدائرة: نصف القطر والوتر والقوس', en: 'Parts of a circle: radius, chord, arc' },
  subtitle: { ar: 'الزاوية المركزية تقيس القوس', en: 'The central angle measures the arc' },
  card: {
    ar: 'اسحب النقطتين على الدائرة: الوتر والقوس والزاوية المركزية بيتغيّروا مع بعض.',
    en: 'Drag the two points around the circle: the chord, the arc and the central angle move together.'
  },
  fact: {
    ar: 'الدائرة كلها ' + LAB.E('360°') + '، والقوس بيتقاس بالزاوية المركزية اللي بتقابله. طول القوس = ' + LAB.E('(θ/360)·2πr') + '، ومساحة القطاع = ' + LAB.E('(θ/360)·πr²') + '. والوتر هو القطعة المستقيمة بين النقطتين — دايمًا أقصر من القوس اللي بيوصل بينهم. وأطول وتر هو القطر (' + LAB.E('2r') + ') وبيقطع المركز.',
    en: 'A full circle is ' + LAB.E('360°') + ' and an arc is measured by the central angle that subtends it. Arc length is ' + LAB.E('(θ/360)·2πr') + ' and sector area is ' + LAB.E('(θ/360)·πr²') + '. The chord is the straight segment between the points, always shorter than the arc joining them. The longest chord is the diameter (' + LAB.E('2r') + '), passing through the centre.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الزاوية ' + LAB.E('180°') + ' — الوتر بيبقى قطرًا والقوس نصف الدائرة.',
    en: '<b>Try this:</b> set the angle to ' + LAB.E('180°') + ': the chord becomes a diameter and the arc a semicircle.'
  },
  schematic: false,
  source: { label: 'Circle: arc, chord, central angle', url: 'https://en.wikipedia.org/wiki/Circle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var ang = 110, r = 1;
    var handles = [];

    var mT = api.metric({ label: { ar: 'الزاوية المركزية', en: 'Central angle' }, unit: '°' });
    var mA = api.metric({ label: { ar: 'طول القوس', en: 'Arc length' } });
    var mC = api.metric({ label: { ar: 'الوتر', en: 'Chord' } });
    var mS = api.metric({ label: { ar: 'مساحة القطاع', en: 'Sector area' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الزاوية المركزية', en: 'Central angle' }, min: 5, max: 355, step: 5, value: ang,
      format: function (v) { return LAB.iso(v + '°'); }, oninput: function (v) { ang = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.3, h * 0.4);
      var cx = w / 2, cy = h * 0.5;
      var rad = ang * Math.PI / 180;
      var A = { x: cx + R * Math.cos(0), y: cy };
      var B = { x: cx + R * Math.cos(rad), y: cy + R * Math.sin(rad) };

      // الدائرة
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.7)';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // القطاع
      ctx.save();
      ctx.fillStyle = 'rgba(247,178,63,0.16)';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, R, 0, rad);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // نصف القطران والوتر
      ctx.save();
      ctx.strokeStyle = 'rgba(55,214,194,0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(A.x, A.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.strokeStyle = 'rgba(154,140,248,0.95)';
      ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.restore();

      LAB.dot(ctx, cx, cy, { r: 4, fill: '#eaf1fa' });
      LAB.dot(ctx, A.x, A.y, { r: 6, fill: '#37d6c2' });
      LAB.dot(ctx, B.x, B.y, { r: 6, fill: '#37d6c2' });

      // قوس الزاوية
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 42, 0, rad); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, ang + '°', cx + 62, cy + 24, { size: 13, color: '#f7b23f', mono: true, weight: '800' });

      LAB.label(ctx, 'r', (cx + A.x) / 2, cy - 12, { size: 11, color: '#37d6c2', mono: true });
      LAB.label(ctx, api.t('وتر', 'chord'), (A.x + B.x) / 2 + 12, (A.y + B.y) / 2 - 12, { size: 10.5, color: '#9a8cf8' });

      handles = [{ id: 'ang', x: B.x, y: B.y, r: 26 }];

      var arcLen = rad * r, chord = 2 * Math.sin(rad / 2) * r, sector = rad / 2 * r * r;
      LAB.label(ctx, api.t('القوس أطول من الوتر دايمًا', 'the arc is always longer than the chord'), w / 2, h - 18, {
        size: 12, color: '#93a6c0'
      });

      mT.set(String(ang));
      mA.set((+arcLen.toFixed(3)).toString());
      mC.set((+chord.toFixed(3)).toString());
      mS.set((+sector.toFixed(3)).toString());
      note.set(api.t(
        'القطاع ' + LAB.E((ang / 360).toFixed(3)) + ' من الدائرة ← ' + LAB.E('θ/360 = ' + (ang / 360).toFixed(3)),
        'The sector is ' + LAB.E((ang / 360).toFixed(3)) + ' of the circle → ' + LAB.E('θ/360 = ' + (ang / 360).toFixed(3))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var cx = st.w / 2, cy = st.h * 0.5;
        var deg = Math.atan2(p.y - cy, p.x - cx) * 180 / Math.PI;
        if (deg < 0) deg += 360;
        ang = Math.max(5, Math.min(355, Math.round(deg / 5) * 5));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rad = ang * Math.PI / 180;
      api.setTakeaway(api.t(
        'الزاوية ' + LAB.E(ang + '°') + ': القوس ' + LAB.E((+(rad).toFixed(3)).toString()) + ' والوتر ' + LAB.E((+(2 * Math.sin(rad / 2)).toFixed(3)).toString()) + ' (بنصف قطر 1). القوس أطول لأن المسار منحني، والوتر مستقيم.',
        'Angle ' + LAB.E(ang + '°') + ': arc ' + LAB.E((+(rad).toFixed(3)).toString()) + ' and chord ' + LAB.E((+(2 * Math.sin(rad / 2)).toFixed(3)).toString()) + ' for radius 1. The arc is longer because it curves while the chord goes straight.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
