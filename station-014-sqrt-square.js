LAB.define({
  id: 'sqrt-square', num: 14, category: 'powers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M8 20v2M4 16h-2"/></svg>',
  title: { ar: 'الجذر التربيعي: المساحة بتحدد الضلع', en: 'Square root: the area decides the side' },
  subtitle: { ar: 'عكس التربيع', en: 'The inverse of squaring' },
  card: {
    ar: 'اسحب ضلع المربع وشوف المساحة، وبعدين حدّد مساحة مطلوبة ودوّر على الضلع اللي بيطلعها.',
    en: 'Drag the side and watch the area; then set a target area and hunt for the side that produces it.'
  },
  fact: {
    ar: LAB.E('√A') + ' هو الضلع اللي مساحته ' + LAB.E('A') + ': ' + LAB.E('(√A)² = A') + '. فـ' + LAB.E('√49 = 7') + ' لأن ' + LAB.E('7² = 49') + '. والجذر التربيعي لعدد موجب دايمًا موجب (الدالة معرّفة على ' + LAB.E('A ≥ 0') + ' فقط)، و' + LAB.E('√2 = 1.414…') + ' عدد غير نسبي: مفيش كسر بيطلعه بالظبط. تربيع الجذر بيرجّعك لنفس العدد: ' + LAB.E('(√A)² = A') + '.',
    en: LAB.E('√A') + ' is the side whose square has area ' + LAB.E('A') + ': ' + LAB.E('(√A)² = A') + '. So ' + LAB.E('√49 = 7') + ' because ' + LAB.E('7² = 49') + '. A square root of a positive number is always positive (the function is defined for ' + LAB.E('A ≥ 0') + ' only), and ' + LAB.E('√2 = 1.414…') + ' is irrational: no fraction gives it exactly. Squaring the root returns the number: ' + LAB.E('(√A)² = A') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حدّد المساحة ' + LAB.E('50') + ' ودوّر على الضلع — ' + LAB.E('7.07') + '، لأن ' + LAB.E('7² = 49') + ' و' + LAB.E('8² = 64') + '.',
    en: '<b>Try this:</b> set the target area to ' + LAB.E('50') + ' and hunt for the side: ' + LAB.E('7.07') + ', since ' + LAB.E('7² = 49') + ' and ' + LAB.E('8² = 64') + '.'
  },
  schematic: false,
  source: { label: 'Square root', url: 'https://en.wikipedia.org/wiki/Square_root' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var side = 5, target = 50;
    var handles = [], sq = null;

    var mS = api.metric({ label: { ar: 'الضلع s', en: 'Side s' } });
    var mA = api.metric({ label: { ar: 'المساحة s²', en: 'Area s²' } });
    var mT = api.metric({ label: { ar: 'المطلوب √A', en: 'Target √A' } });
    var mE = api.metric({ label: { ar: 'الخطأ', en: 'Error' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'المساحة المطلوبة A', en: 'Target area A' }, min: 1, max: 144, step: 1, value: target,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { target = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var maxS = 13;
      var px = Math.min((w * 0.5) / maxS, (h * 0.66) / maxS);
      var ox = w * 0.16, oy = h * 0.78;

      // المربع الحالي
      ctx.save();
      ctx.beginPath();
      ctx.rect(ox, oy - side * px, side * px, side * px);
      ctx.fillStyle = 'rgba(239,100,114,0.18)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(239,100,114,0.9)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      // شبكة الوحدات داخل المربع عند الأعداد الصحيحة الصغيرة
      if (side <= maxS) {
        ctx.strokeStyle = 'rgba(239,100,114,0.22)';
        ctx.lineWidth = 0.8;
        for (var i = 1; i < Math.round(side); i++) {
          ctx.beginPath(); ctx.moveTo(ox + i * px, oy - side * px); ctx.lineTo(ox + i * px, oy); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(ox, oy - i * px); ctx.lineTo(ox + side * px, oy - i * px); ctx.stroke();
        }
      }
      LAB.label(ctx, 's = ' + (+side.toFixed(2)), ox + side * px / 2, oy - side * px - 16, { size: 13, color: '#ef6472', mono: true, weight: '800' });
      LAB.label(ctx, 's² = ' + (+(side * side).toFixed(2)), ox + side * px / 2, oy - side * px / 2, { size: 14, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, 's', ox - 12, oy - side * px / 2, { size: 12, color: '#93a6c0', mono: true, align: 'right' });
      LAB.label(ctx, 's', ox + side * px / 2, oy + 16, { size: 12, color: '#93a6c0', mono: true });

      // المربع المطلوب (خط متقطع) للمقارنة
      var want = Math.sqrt(target);
      ctx.save();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = 'rgba(247,178,63,0.85)';
      ctx.lineWidth = 1.8;
      ctx.strokeRect(ox, oy - want * px, want * px, want * px);
      ctx.restore();
      LAB.label(ctx, api.t('المطلوب', 'target') + ' ' + (+want.toFixed(3)), ox + want * px + 46, oy - want * px + 14, { size: 11.5, color: '#f7b23f', mono: true });

      // محور القيم
      var ax = w * 0.72;
      LAB.label(ctx, api.t('المساحة', 'area') + ' A = ' + target, ax, h * 0.2, { size: 12, color: '#93a6c0' });
      LAB.label(ctx, '√A = ' + (+want.toFixed(4)), ax, h * 0.2 + 22, { size: 16, color: '#f7b23f', mono: true, weight: '800' });
      LAB.label(ctx, api.t('ضلعك', 'your side') + ' = ' + (+side.toFixed(3)), ax, h * 0.2 + 52, { size: 13, color: '#37d6c2', mono: true });
      var err = side - want;
      LAB.label(ctx, (err >= 0 ? '+' : '') + (+err.toFixed(3)), ax, h * 0.2 + 78, {
        size: 15, mono: true, weight: '800', color: Math.abs(err) < 0.05 ? '#5bd97a' : '#ef6472'
      });
      LAB.label(ctx, api.t('الفرق', 'difference'), ax, h * 0.2 + 100, { size: 11, color: '#6b7f99' });

      sq = { ox: ox, oy: oy, px: px };
      handles = [{ id: 's', x: ox + side * px, y: oy, r: 26 }];
      LAB.dot(ctx, ox + side * px, oy, { r: 7, fill: '#37d6c2' });

      mS.set((+side.toFixed(3)).toString());
      mA.set((+(side * side).toFixed(3)).toString());
      mT.set((+want.toFixed(4)).toString());
      mE.set((err >= 0 ? '+' : '') + (+err.toFixed(3)));
      mE.tone(Math.abs(err) < 0.05 ? '#5bd97a' : '#ef6472');
      note.set(api.t(
        'الضلع اللي مساحته ' + LAB.E(String(target)) + ' هو ' + LAB.E('√' + target + ' = ' + (+want.toFixed(4))),
        'The side whose area is ' + LAB.E(String(target)) + ' is ' + LAB.E('√' + target + ' = ' + (+want.toFixed(4)))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!sq) return;
        side = Math.max(0.5, Math.min(13, (p.x - sq.ox) / sq.px));
        side = Math.round(side * 20) / 20;
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var want = Math.sqrt(target);
      var err = side - want;
      api.setTakeaway(api.t(
        Math.abs(err) < 0.05
          ? 'ضلعك ' + LAB.E((+side.toFixed(3)).toString()) + ' مساحته ' + LAB.E((+(side * side).toFixed(2)).toString()) + ' — قريب جدًا من ' + LAB.E(String(target)) + '. الجذر هو الضلع، والمساحة هي المربع.'
          : 'ضلعك ' + LAB.E((+side.toFixed(3)).toString()) + ' مساحته ' + LAB.E((+(side * side).toFixed(2)).toString()) + '، والمساحة المطلوبة ' + LAB.E(String(target)) + ' بتدّي ضلعًا ' + LAB.E((+want.toFixed(3)).toString()) + '. المساحة بتنمو مع مربع الضلع، فضعف الضلع = أربعة أضعاف المساحة.',
        Math.abs(err) < 0.05
          ? 'Your side ' + LAB.E((+side.toFixed(3)).toString()) + ' gives area ' + LAB.E((+(side * side).toFixed(2)).toString()) + ', very close to ' + LAB.E(String(target)) + '. The root is the side; the area is the square.'
          : 'Your side ' + LAB.E((+side.toFixed(3)).toString()) + ' gives area ' + LAB.E((+(side * side).toFixed(2)).toString()) + ', while area ' + LAB.E(String(target)) + ' needs side ' + LAB.E((+want.toFixed(3)).toString()) + '. Area grows with the square of the side: doubling the side quadruples the area.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
