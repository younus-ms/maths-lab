LAB.define({
  id: 'chord-distance', num: 56, category: 'circles',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M5 8h14"/><path d="M12 12v-4"/></svg>',
  title: { ar: 'الوتر والمسافة من المركز', en: 'The chord and its distance from the centre' },
  subtitle: { ar: 'نصف الوتر² + d² = r²', en: 'half-chord² + d² = r²' },
  card: {
    ar: 'اسحب الوتر ناحية المركز وبعيدًا عنه. كل ما يقرب من المركز يطول — والعلاقة بينهم فيثاغورس.',
    en: 'Drag the chord toward and away from the centre. The closer it gets, the longer it is, and the relation is Pythagoras.'
  },
  fact: {
    ar: 'العمود من المركز على الوتر ينصّفه دايمًا. فبيتكوّن مثلث قائم أضلاعه: نصف الوتر، والمسافة ' + LAB.E('d') + '، ونصف القطر ' + LAB.E('r') + '. ومنه ' + LAB.E('(c/2)² + d² = r²') + '. أطول وتر هو اللي ' + LAB.E('d = 0') + ' وطوله ' + LAB.E('2r') + ' (القطر). وكل ما ' + LAB.E('d') + ' يكبر ' + LAB.E('c') + ' يصغر.',
    en: 'The perpendicular from the centre to a chord always bisects it, forming a right triangle with the half-chord, the distance ' + LAB.E('d') + ' and the radius ' + LAB.E('r') + ': ' + LAB.E('(c/2)² + d² = r²') + '. The longest chord has ' + LAB.E('d = 0') + ' and length ' + LAB.E('2r') + ' (the diameter). As ' + LAB.E('d') + ' grows, ' + LAB.E('c') + ' shrinks.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي d = ' + LAB.E('0') + ' — الوتر بيبقى قطرًا بطول ' + LAB.E('2r') + '. وسحب الوتر بعيد يقرّبه من الصفر.',
    en: '<b>Try this:</b> set d = ' + LAB.E('0') + ': the chord becomes a diameter of length ' + LAB.E('2r') + '. Pull it far away and its length heads to zero.'
  },
  schematic: false,
  source: { label: 'Chord (geometry): perpendicular from the centre', url: 'https://en.wikipedia.org/wiki/Chord_(geometry)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var d = 0.5, r = 1;
    var handles = [];

    var mC = api.metric({ label: { ar: 'طول الوتر', en: 'Chord' } });
    var mD = api.metric({ label: { ar: 'المسافة d', en: 'Distance d' } });
    var mV = api.metric({ label: { ar: '(c/2)² + d²', en: '(c/2)² + d²' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'المسافة من المركز d', en: 'Distance d' }, min: 0, max: 0.95, step: 0.05, value: d,
      format: function (v) { return LAB.iso(v.toFixed(2)); }, oninput: function (v) { d = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.3, h * 0.4);
      var cx = w / 2, cy = h * 0.5;
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.7)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      var half = Math.sqrt(Math.max(0, 1 - d * d)) * R;
      var yy = cy - d * R;
      // الوتر
      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,0.95)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - half, yy); ctx.lineTo(cx + half, yy); ctx.stroke();
      ctx.restore();

      // العمود من المركز
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.95)'; ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, yy); ctx.stroke();
      // نصف القطر إلى طرف الوتر
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(55,214,194,0.95)';
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + half, yy); ctx.stroke();
      ctx.restore();

      // الزاوية القائمة
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.7)'; ctx.lineWidth = 1.2;
      ctx.strokeRect(cx, yy, 12, 12);
      ctx.restore();

      LAB.dot(ctx, cx, cy, { r: 5, fill: '#eaf1fa' });
      LAB.label(ctx, 'd = ' + d.toFixed(2), cx - 14, (cy + yy) / 2, { size: 11, color: '#f7b23f', mono: true, align: 'right' });
      LAB.label(ctx, 'r = 1', (cx + cx + half) / 2, (cy + yy) / 2 - 12, { size: 11, color: '#37d6c2', mono: true });
      LAB.label(ctx, 'c/2 = ' + Math.sqrt(Math.max(0, 1 - d * d)).toFixed(3), cx + half / 2, yy - 14, { size: 11, color: '#9a8cf8', mono: true });

      handles = [{ id: 'd', x: cx, y: yy, r: 24 }];

      var chord = 2 * Math.sqrt(Math.max(0, 1 - d * d));
      LAB.label(ctx, 'c = ' + chord.toFixed(3) + '   ·   (c/2)² + d² = ' + (Math.pow(chord / 2, 2) + d * d).toFixed(3) + ' = r²',
        w / 2, h - 18, { size: 13, color: '#eaf1fa', mono: true });

      mC.set((+chord.toFixed(3)).toString());
      mD.set(d.toFixed(2));
      mV.set((Math.pow(chord / 2, 2) + d * d).toFixed(3));
      note.set(api.t(
        'الوتر دايمًا ' + LAB.E('≤ 2r') + '، والمساواة عند ' + LAB.E('d = 0') + ' فقط.',
        'The chord is always ' + LAB.E('≤ 2r') + ', with equality only at ' + LAB.E('d = 0') + '.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var cy = st.h * 0.5;
        var R = Math.min(st.w * 0.3, st.h * 0.4);
        d = Math.max(0, Math.min(0.95, Math.round(((cy - p.y) / R) * 20) / 20));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var chord = 2 * Math.sqrt(Math.max(0, 1 - d * d));
      api.setTakeaway(api.t(
        'عند ' + LAB.E('d = ' + d.toFixed(2)) + ' الوتر ' + LAB.E(chord.toFixed(3)) + '، و' + LAB.E('(c/2)² + d² = ' + (Math.pow(chord / 2, 2) + d * d).toFixed(3)) + ' = ' + LAB.E('r²') + '. العمود من المركز ينصّف الوتر، فبيتكوّن مثلث قائم مباشرة.',
        'At ' + LAB.E('d = ' + d.toFixed(2)) + ' the chord is ' + LAB.E(chord.toFixed(3)) + ' and ' + LAB.E('(c/2)² + d² = ' + (Math.pow(chord / 2, 2) + d * d).toFixed(3)) + ' = ' + LAB.E('r²') + '. The perpendicular from the centre bisects the chord, producing a right triangle at once.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
