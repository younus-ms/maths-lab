LAB.define({
  id: 'parallel-lines', num: 46, category: 'geometry',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 8h18M3 16h18"/><path d="M8 3l8 18"/></svg>',
  title: { ar: 'القاطع والخطان المتوازيان', en: 'A transversal across parallel lines' },
  subtitle: { ar: 'الزوايا المتبادلة والمتناظرة', en: 'Alternate and corresponding angles' },
  card: {
    ar: 'حرّك القاطع وشوف الزوايا بتتغيّر مع بعض. طالما الخطين متوازيين، فيه زوايا بتفضل متساوية دايمًا.',
    en: 'Move the transversal and watch the angles change together. While the lines are parallel, certain pairs stay equal.'
  },
  fact: {
    ar: 'لما قاطع يقطع خطين متوازيين: الزوايا المتناظرة متساوية، والزوايا المتبادلة متساوية، والداخلية على نفس الناحية مجموعها ' + LAB.E('180°') + '. والعكس صحيح: لو الزوايا المتناظرة متساوية فالخطان متوازيان. التوازي مش شكل — هو علاقة بين الزوايا، وده اللي بيبني كل براهين الهندسة الإقليدية تقريبًا.',
    en: 'When a transversal cuts two parallel lines: corresponding angles are equal, alternate angles are equal, and interior angles on the same side sum to ' + LAB.E('180°') + '. The converse holds too: equal corresponding angles mean the lines are parallel. Parallelism is not a shape but a relation between angles, and it underpins almost every Euclidean proof.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك القاطع — الزاوية ' + LAB.E('α') + ' و' + LAB.E('β') + ' بيفضلوا متساويين. لو خلّيت الخطين مش متوازيين، الاتساوي بيختفي.',
    en: '<b>Try this:</b> move the transversal: ' + LAB.E('α') + ' and ' + LAB.E('β') + ' stay equal. Make the lines non-parallel and the equality disappears.'
  },
  schematic: false,
  source: { label: 'Parallel lines; transversal angles', url: 'https://en.wikipedia.org/wiki/Parallel_postulate' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var slope = 0.6;      // ميل القاطع
    var parallel = true;
    var offset = 0.18;    // إزاحة الخط الثاني عند عدم التوازي
    var handles = [];

    var mA = api.metric({ label: { ar: 'الزاوية α', en: 'Angle α' }, unit: '°' });
    var mB = api.metric({ label: { ar: 'الزاوية β', en: 'Angle β' }, unit: '°' });
    var mD = api.metric({ label: { ar: 'الفرق', en: 'Difference' }, unit: '°' });
    var note = api.ui.note(api.panel, '');

    api.ui.toggle(api.panel, {
      label: { ar: 'الخطان متوازيان', en: 'Lines parallel' }, value: true,
      onLabel: { ar: 'متوازيان', en: 'parallel' }, offLabel: { ar: 'مائلان', en: 'tilted' },
      onchange: function (v) { parallel = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var y1 = h * 0.36, y2 = h * 0.64 + (parallel ? 0 : offset * h);
      // الخطين
      ctx.strokeStyle = 'rgba(147,166,192,0.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(20, y1); ctx.lineTo(w - 20, y1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, y2); ctx.lineTo(w - 20, y2); ctx.stroke();

      // القاطع: خط يمر بمركز اللوحة بميل slope
      var cx = w / 2, cy = (y1 + y2) / 2;
      function Xat(y) { return cx + (y - cy) / slope; }
      ctx.strokeStyle = 'rgba(247,178,63,0.9)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(Xat(10), 10); ctx.lineTo(Xat(h - 10), h - 10); ctx.stroke();

      var xa = Xat(y1), xb = Xat(y2);
      var ang = Math.atan(slope) * 180 / Math.PI;
      var a = ang;                     // الزاوية الحادة عند التقاطع الأول
      var b = parallel ? a : a + (offset * 60);

      // قوسا الزاويتين
      function arc(x, y, deg, color, label) {
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x, y, 38, -Math.PI / 2 - (deg * Math.PI / 180), -Math.PI / 2);
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, label, x + 54, y - 22, { size: 12, color: color, mono: true, weight: '800' });
      }
      arc(xa, y1, a, '#37d6c2', 'α ' + a.toFixed(1) + '°');
      arc(xb, y2, b, '#9a8cf8', 'β ' + b.toFixed(1) + '°');

      handles = [{ id: 'slope', x: Xat(h * 0.2), y: h * 0.2, r: 26 }];
      LAB.dot(ctx, Xat(h * 0.2), h * 0.2, { r: 6, fill: '#f7b23f' });

      LAB.label(ctx, parallel ? api.t('الخطان متوازيان: α = β', 'parallel: α = β') : api.t('الخطان غير متوازيين: α ≠ β', 'not parallel: α ≠ β'),
        w / 2, h - 22, { size: 14, color: parallel ? '#5bd97a' : '#ef6472', weight: '700' });

      mA.set(a.toFixed(1)); mB.set(b.toFixed(1));
      mD.set(Math.abs(a - b).toFixed(1));
      mD.tone(Math.abs(a - b) < 0.05 ? '#5bd97a' : '#ef6472');
      note.set(api.t(
        'α وβ زاويتان متناظرتان — متساويتان فقط لو الخطين متوازيين.',
        'α and β are corresponding angles: equal only when the lines are parallel.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var cx = st.w / 2, cy = st.h / 2;
        slope = Math.max(0.2, Math.min(2.5, (p.y - cy) / Math.max(1, p.x - cx)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var ang = Math.atan(slope) * 180 / Math.PI;
      api.setTakeaway(api.t(
        'زاوية القاطع ' + LAB.E(ang.toFixed(1) + '°') + '. ' + (parallel
          ? 'الخطان متوازيان فكل الزوايا المتناظرة متساوية، والمتبادلة كذلك، والداخلية على نفس الناحية مجموعها ' + LAB.E('180°') + '.'
          : 'الخطان مش متوازيين، فالزوايا المتناظرة مش متساوية — والتوازي هو اللي بيخلق الاتساوي، مش العكس.'),
        'Transversal angle ' + LAB.E(ang.toFixed(1) + '°') + '. ' + (parallel
          ? 'The lines are parallel, so corresponding and alternate angles are equal and same-side interior angles add to ' + LAB.E('180°') + '.'
          : 'The lines are not parallel, so corresponding angles differ: parallelism is what creates the equality, not the other way round.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
