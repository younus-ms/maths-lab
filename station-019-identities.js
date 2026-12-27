LAB.define({
  id: 'identities', num: 19, category: 'algebra',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M11 4v16M4 11h16"/><path d="M6 19l2-2"/></svg>',
  title: { ar: 'المتطابقة: (a+b)² مش a² + b²', en: 'The identity: (a+b)² is not a² + b²' },
  subtitle: { ar: 'مربع المجموع بالمساحات', en: 'The square of a sum, by area' },
  card: {
    ar: 'المربع الكبير ضلعه ' + LAB.E('a+b') + '. اسحب a وb وشوف الخليتين الناقصتين في الحكاية الشائعة.',
    en: 'The big square has side ' + LAB.E('a+b') + '. Drag a and b and watch the two cells the common mistake leaves out.'
  },
  fact: {
    ar: LAB.E('(a+b)² = a² + 2ab + b²') + '. الغلط الشائع ' + LAB.E('(a+b)² = a² + b²') + ' بيسيب مستطيلين مساحة كل واحد ' + LAB.E('ab') + '. بالمثل ' + LAB.E('(a−b)² = a² − 2ab + b²') + '، و' + LAB.E('a² − b² = (a−b)(a+b)') + '. مثال: ' + LAB.E('(3+2)² = 25') + ' بينما ' + LAB.E('3² + 2² = 13') + ' — الفرق 12 = ' + LAB.E('2×3×2') + '.',
    en: LAB.E('(a+b)² = a² + 2ab + b²') + '. The common error ' + LAB.E('(a+b)² = a² + b²') + ' leaves out two rectangles of area ' + LAB.E('ab') + ' each. Likewise ' + LAB.E('(a−b)² = a² − 2ab + b²') + ' and ' + LAB.E('a² − b² = (a−b)(a+b)') + '. For example ' + LAB.E('(3+2)² = 25') + ' while ' + LAB.E('3² + 2² = 13') + ', a gap of 12 = ' + LAB.E('2×3×2') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = b = ' + LAB.E('3') + '. الخليتين المتساويتين بيبقوا مربعين، والفرق بين ' + LAB.E('(a+b)²') + ' و' + LAB.E('a²+b²') + ' بيوصل أقصاه.',
    en: '<b>Try this:</b> set a = b = ' + LAB.E('3') + '. The two rectangles become squares and the gap between ' + LAB.E('(a+b)²') + ' and ' + LAB.E('a²+b²') + ' is at its widest.'
  },
  schematic: false,
  source: { label: 'Square of a sum (binomial identity)', url: 'https://en.wikipedia.org/wiki/Square_(algebra)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var a = 3, b = 2;
    var handles = [], box = null;

    var mT = api.metric({ label: { ar: '(a+b)²', en: '(a+b)²' } });
    var mW = api.metric({ label: { ar: 'a² + b²', en: 'a² + b²' } });
    var mG = api.metric({ label: { ar: 'الفرق 2ab', en: 'Gap 2ab' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var px = Math.min((w * 0.56) / 9, (h * 0.68) / 9);
      var ox = w * 0.2, oy = h * 0.84;
      var s = a + b;

      function cell(x0, y0, ww, hh, fill, label, strong) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(ox + x0 * px, oy - (y0 + hh) * px, ww * px, hh * px);
        ctx.fillStyle = fill; ctx.fill();
        ctx.strokeStyle = strong ? 'rgba(247,178,63,0.85)' : 'rgba(120,160,200,0.45)';
        ctx.lineWidth = strong ? 2 : 1;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, label, ox + (x0 + ww / 2) * px, oy - (y0 + hh / 2) * px, {
          size: Math.min(15, Math.max(9, Math.min(ww, hh) * px * 0.3)), color: '#eaf1fa', mono: true, weight: '800'
        });
      }

      cell(0, 0, a, a, 'rgba(55,214,194,0.25)', 'a²=' + (a * a));
      cell(a, 0, b, a, 'rgba(247,178,63,0.22)', 'ab=' + (a * b), true);
      cell(0, a, a, b, 'rgba(247,178,63,0.22)', 'ab=' + (a * b), true);
      cell(a, a, b, b, 'rgba(154,140,248,0.22)', 'b²=' + (b * b));

      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.75)';
      ctx.lineWidth = 2;
      ctx.strokeRect(ox, oy - s * px, s * px, s * px);
      ctx.restore();

      LAB.label(ctx, 'a=' + a, ox + a * px / 2, oy + 16, { size: 11, color: '#37d6c2', mono: true });
      LAB.label(ctx, 'b=' + b, ox + (a + b / 2) * px, oy + 16, { size: 11, color: '#9a8cf8', mono: true });
      LAB.label(ctx, 'a', ox - 12, oy - a * px / 2, { size: 11, color: '#37d6c2', mono: true, align: 'right' });
      LAB.label(ctx, 'b', ox - 12, oy - (a + b / 2) * px, { size: 11, color: '#9a8cf8', mono: true, align: 'right' });

      box = { ox: ox, oy: oy, px: px };
      handles = [
        { id: 'a', x: ox + a * px, y: oy + 8, r: 20 },
        { id: 'b', x: ox + (a + b) * px, y: oy + 8, r: 20 }
      ];
      handles.forEach(function (hh) { LAB.dot(ctx, hh.x, hh.y, { r: 5, fill: '#37d6c2' }); });

      var tot = s * s, wrong = a * a + b * b, gap = tot - wrong;
      LAB.label(ctx, '(a+b)² = ' + tot + '   |   a² + b² = ' + wrong + '   |   الفرق ' + gap,
        w / 2, h - 20, { size: 13.5, color: '#eaf1fa', mono: true });

      mT.set(String(tot)); mW.set(String(wrong)); mG.set(String(gap));
      note.set(api.t(
        'الفرق ' + LAB.E(String(gap)) + ' = ' + LAB.E('2ab = 2×' + a + '×' + b),
        'The gap ' + LAB.E(String(gap)) + ' = ' + LAB.E('2ab = 2×' + a + '×' + b)
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!box) return;
        var v = (p.x - box.ox) / box.px;
        if (id === 'a') a = Math.max(1, Math.min(6, Math.round(v)));
        else b = Math.max(1, Math.min(6, Math.round(v) - a));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var s = a + b, tot = s * s, wrong = a * a + b * b, gap = tot - wrong;
      api.setTakeaway(api.t(
        LAB.E('(' + a + '+' + b + ')² = ' + tot) + ' و' + LAB.E(a + '² + ' + b + '² = ' + wrong) + '. الفرق ' + LAB.E(String(gap)) + ' هو المستطيلين ' + LAB.E('2ab = ' + (2 * a * b)) + ' اللي الحكاية الشائعة بتسيبهم.',
        LAB.E('(' + a + '+' + b + ')² = ' + tot) + ' against ' + LAB.E(a + '² + ' + b + '² = ' + wrong) + '. The gap ' + LAB.E(String(gap)) + ' is the two rectangles ' + LAB.E('2ab = ' + (2 * a * b)) + ' that the common mistake omits.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
