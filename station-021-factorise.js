LAB.define({
  id: 'factorise', num: 21, category: 'algebra',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M12 3.5v17"/></svg>',
  title: { ar: 'التحليل: رجّع المستطيل لأضلاعه', en: 'Factorising: rebuild the rectangle from its sides' },
  subtitle: { ar: 'من المجموع إلى حاصل الضرب', en: 'From a sum back to a product' },
  card: {
    ar: 'المساحة ' + LAB.E('x² + 5x + 6') + '. اسحب الضلعين لحد ما الخلايا تتطابق — التحليل هو البحث عن الأضلاع.',
    en: 'The area is ' + LAB.E('x² + 5x + 6') + '. Drag the two sides until the cells match: factorising is the search for those sides.'
  },
  fact: {
    ar: 'التحليل عكس فك الأقواس: ' + LAB.E('x² + 5x + 6 = (x + 2)(x + 3)') + ' لأن ' + LAB.E('2 + 3 = 5') + ' (معامل ' + LAB.E('x') + ') و' + LAB.E('2 × 3 = 6') + ' (الحد الثابت). عمليًا بتدوّر على عددين حاصل ضربهما ' + LAB.E('c') + ' ومجموعهما ' + LAB.E('b') + ' في ' + LAB.E('x² + bx + c') + '. ومش كل كثير حدود بيتحلل على الأعداد الصحيحة — ده اللي بيحدد إذا كان قابلًا للتحليل ولا لأ.',
    en: 'Factorising reverses expanding: ' + LAB.E('x² + 5x + 6 = (x + 2)(x + 3)') + ' because ' + LAB.E('2 + 3 = 5') + ' (the ' + LAB.E('x') + ' coefficient) and ' + LAB.E('2 × 3 = 6') + ' (the constant). In practice you look for two numbers with product ' + LAB.E('c') + ' and sum ' + LAB.E('b') + ' in ' + LAB.E('x² + bx + c') + '. Not every polynomial factorises over the integers, and that decides whether it is reducible at all.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الضلعين ' + LAB.E('x+1') + ' و' + LAB.E('x+4') + ': المساحة ' + LAB.E('x² + 5x + 4') + '. لاحظ إن الحد الأوسط هو مجموع الأرقام.',
    en: '<b>Try this:</b> set the sides to ' + LAB.E('x+1') + ' and ' + LAB.E('x+4') + ': the area is ' + LAB.E('x² + 5x + 4') + '. The middle term is the sum of the two numbers.'
  },
  schematic: false,
  source: { label: 'Factorisation of quadratics', url: 'https://en.wikipedia.org/wiki/Factorization' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var p = 2, q = 3;          // (x+p)(x+q)
    var handles = [], box = null;

    var mE = api.metric({ label: { ar: 'الضلعان', en: 'Sides' } });
    var mA = api.metric({ label: { ar: 'المساحة', en: 'Area' } });
    var mM = api.metric({ label: { ar: 'الحد الأوسط', en: 'Middle term' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var px = Math.min((w * 0.6) / 8, (h * 0.66) / 8);
      var ox = w * 0.2, oy = h * 0.84;
      var U = 1;  // وحدة x في الرسم

      function cell(x0, y0, ww, hh, fill, label, color) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(ox + x0 * px, oy - (y0 + hh) * px, ww * px, hh * px);
        ctx.fillStyle = fill; ctx.fill();
        ctx.strokeStyle = 'rgba(120,160,200,0.45)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
        LAB.label(ctx, label, ox + (x0 + ww / 2) * px, oy - (y0 + hh / 2) * px, {
          size: Math.min(14, Math.max(9, Math.min(ww, hh) * px * 0.32)), color: color || '#eaf1fa', mono: true, weight: '800'
        });
      }

      // مربع x² + شريطان + مربع صغير
      cell(0, 0, U, U, 'rgba(55,214,194,0.25)', 'x²');
      cell(U, 0, q, U, 'rgba(247,178,63,0.22)', 'q·x=' + q + 'x');
      cell(0, U, U, p, 'rgba(247,178,63,0.22)', 'p·x=' + p + 'x');
      cell(U, U, q, p, 'rgba(154,140,248,0.25)', 'pq=' + (p * q));

      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.75)'; ctx.lineWidth = 2;
      ctx.strokeRect(ox, oy - (U + p) * px, (U + q) * px, (U + p) * px);
      ctx.restore();

      LAB.label(ctx, 'x + ' + q, ox + (U + q) * px / 2, oy + 16, { size: 11.5, color: '#37d6c2', mono: true });
      LAB.label(ctx, 'x + ' + p, ox - 14, oy - (U + p) * px / 2, { size: 11.5, color: '#37d6c2', mono: true, align: 'right' });

      box = { ox: ox, oy: oy, px: px };
      handles = [
        { id: 'q', x: ox + (U + q) * px, y: oy + 8, r: 20 },
        { id: 'p', x: ox - 8, y: oy - (U + p) * px, r: 20 }
      ];
      handles.forEach(function (hh) { LAB.dot(ctx, hh.x, hh.y, { r: 5, fill: '#37d6c2' }); });

      var b = p + q, c = p * q;
      LAB.label(ctx, 'x² + ' + b + 'x + ' + c + '  =  (x + ' + p + ')(x + ' + q + ')',
        w / 2, h - 18, { size: 16, color: '#eaf1fa', mono: true, weight: '800' });

      mE.set('(x+' + p + ')(x+' + q + ')');
      mA.set('x² + ' + b + 'x + ' + c);
      mM.set(String(b));
      note.set(api.t(
        'المطلوب عددان حاصل ضربهما ' + LAB.E(String(c)) + ' ومجموعهما ' + LAB.E(String(b)) + ' ← ' + LAB.E(p + ' و' + q),
        'Two numbers with product ' + LAB.E(String(c)) + ' and sum ' + LAB.E(String(b)) + ' → ' + LAB.E(p + ' and ' + q)
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p2) {
        if (!box) return;
        if (id === 'q') q = Math.max(1, Math.min(6, Math.round((p2.x - box.ox) / box.px) - 1));
        else p = Math.max(1, Math.min(6, Math.round((box.oy - p2.y) / box.px) - 1));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var b = p + q, c = p * q;
      api.setTakeaway(api.t(
        'المساحة ' + LAB.E('x² + ' + b + 'x + ' + c) + ' اتقسمت لمربع ' + LAB.E('x²') + ' وشريطين ' + LAB.E('(' + b + ')x') + ' ومربع ' + LAB.E(String(c)) + '. الأضلاع ' + LAB.E('(x + ' + p + ')') + ' و' + LAB.E('(x + ' + q + ')') + ' — والتحليل هو إيجادهم من المجموع.',
        'The area ' + LAB.E('x² + ' + b + 'x + ' + c) + ' splits into one ' + LAB.E('x²') + ' square, two strips ' + LAB.E('(' + b + ')x') + ' and a ' + LAB.E(String(c)) + ' square. The sides are ' + LAB.E('(x + ' + p + ')') + ' and ' + LAB.E('(x + ' + q + ')') + ', and factorising is finding them from the sum.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
