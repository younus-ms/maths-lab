LAB.define({
  id: 'expand-brackets', num: 18, category: 'algebra',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M10.5 3.5v17M3.5 11.5h17"/></svg>',
  title: { ar: 'فك الأقواس: المستطيل بيقول الناتج', en: 'Expanding brackets: the rectangle tells you the answer' },
  subtitle: { ar: '(a+b)(c+d) كمساحات', en: '(a+b)(c+d) as areas' },
  card: {
    ar: 'اسحب الأضلاع الأربعة وشوف الأربع خلايا: ' + LAB.E('ac') + ' و' + LAB.E('ad') + ' و' + LAB.E('bc') + ' و' + LAB.E('bd') + '. مجموعهم دايمًا يساوي حاصل الضرب.',
    en: 'Drag the four sides and watch the four cells: ' + LAB.E('ac') + ', ' + LAB.E('ad') + ', ' + LAB.E('bc') + ', ' + LAB.E('bd') + '. Their sum always equals the product.'
  },
  fact: {
    ar: LAB.E('(a+b)(c+d) = ac + ad + bc + bd') + ' — كل حد في القوس الأول بيتضرب في كل حد في التاني. الشكل بيوضح السبب: المستطيل الكبير اتقسم أربع خلايا، ومساحته مجموع مساحاتهم. مثال: ' + LAB.E('(x+3)(x+2) = x² + 5x + 6') + '. ولو نسيت حد، الخريطة دي هي اللي بتكشفك.',
    en: LAB.E('(a+b)(c+d) = ac + ad + bc + bd') + ': every term in the first bracket multiplies every term in the second. The picture shows why — the big rectangle splits into four cells and its area is their sum. For example ' + LAB.E('(x+3)(x+2) = x² + 5x + 6') + '. If you skip a term, this map exposes it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = ' + LAB.E('4') + ' وb = ' + LAB.E('3') + ' وc = ' + LAB.E('2') + ' وd = ' + LAB.E('5') + ': ' + LAB.E('7 × 7 = 49') + '، والمجموع ' + LAB.E('8 + 20 + 6 + 15 = 49') + '.',
    en: '<b>Try this:</b> set a = ' + LAB.E('4') + ', b = ' + LAB.E('3') + ', c = ' + LAB.E('2') + ', d = ' + LAB.E('5') + ': ' + LAB.E('7 × 7 = 49') + ' and the four cells sum to ' + LAB.E('8 + 20 + 6 + 15 = 49') + '.'
  },
  schematic: false,
  source: { label: 'Distributive law; expanding products', url: 'https://en.wikipedia.org/wiki/Distributive_property' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var a = 3, b = 2, c = 3, d = 1;
    var handles = [], box = null;

    var mP = api.metric({ label: { ar: 'حاصل الضرب', en: 'Product' } });
    var mS = api.metric({ label: { ar: 'مجموع الخلايا', en: 'Sum of cells' } });
    var mT = api.metric({ label: { ar: 'الحدود', en: 'Terms' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var maxW = 9, maxH = 9;
      var px = Math.min((w * 0.62) / maxW, (h * 0.66) / maxH);
      var ox = w * 0.16, oy = h * 0.82;

      function cell(x0, y0, ww, hh, fill, label) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(ox + x0 * px, oy - (y0 + hh) * px, ww * px, hh * px);
        ctx.fillStyle = fill; ctx.fill();
        ctx.strokeStyle = 'rgba(120,160,200,0.5)'; ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, label, ox + (x0 + ww / 2) * px, oy - (y0 + hh / 2) * px, {
          size: Math.min(15, Math.max(9, Math.min(ww, hh) * px * 0.28)), color: '#eaf1fa', mono: true, weight: '800'
        });
      }

      cell(0, 0, a, c, 'rgba(55,214,194,0.22)', 'ac=' + (a * c));
      cell(a, 0, b, c, 'rgba(55,214,194,0.12)', 'bc=' + (b * c));
      cell(0, c, a, d, 'rgba(247,178,63,0.20)', 'ad=' + (a * d));
      cell(a, c, b, d, 'rgba(247,178,63,0.10)', 'bd=' + (b * d));

      // أسماء الأضلاع
      LAB.label(ctx, 'a=' + a, ox + a * px / 2, oy + 16, { size: 11, color: '#37d6c2', mono: true });
      LAB.label(ctx, 'b=' + b, ox + (a + b / 2) * px, oy + 16, { size: 11, color: '#9a8cf8', mono: true });
      LAB.label(ctx, 'c=' + c, ox - 12, oy - c * px / 2, { size: 11, color: '#37d6c2', mono: true, align: 'right' });
      LAB.label(ctx, 'd=' + d, ox - 12, oy - (c + d / 2) * px, { size: 11, color: '#9a8cf8', mono: true, align: 'right' });

      box = { ox: ox, oy: oy, px: px };
      handles = [
        { id: 'a', x: ox + a * px, y: oy + 8, r: 20 },
        { id: 'b', x: ox + (a + b) * px, y: oy + 8, r: 20 },
        { id: 'c', x: ox - 8, y: oy - c * px, r: 20 },
        { id: 'd', x: ox - 8, y: oy - (c + d) * px, r: 20 }
      ];
      handles.forEach(function (hh) { LAB.dot(ctx, hh.x, hh.y, { r: 5, fill: '#37d6c2' }); });

      var prod = (a + b) * (c + d);
      var sum = a * c + b * c + a * d + b * d;
      LAB.label(ctx, '(' + a + '+' + b + ')(' + c + '+' + d + ') = ' + prod + '  =  ' + (a * c) + ' + ' + (b * c) + ' + ' + (a * d) + ' + ' + (b * d) + ' = ' + sum,
        w / 2, h - 18, { size: 13, color: '#eaf1fa', mono: true });

      mP.set(String(prod)); mS.set(String(sum)); mT.set('4');
      note.set(api.t(
        'المساحة الكلية = ' + LAB.E('(' + (a + b) + ')(' + (c + d) + ') = ' + prod) + ' = مجموع الخلايا ' + LAB.E(String(sum)),
        'Total area = ' + LAB.E('(' + (a + b) + ')(' + (c + d) + ') = ' + prod) + ' = sum of the cells ' + LAB.E(String(sum))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!box) return;
        var vx = (p.x - box.ox) / box.px, vy = (box.oy - p.y) / box.px;
        if (id === 'a') { a = Math.max(1, Math.min(6, Math.round(vx))); }
        else if (id === 'b') { b = Math.max(1, Math.min(6, Math.round(vx) - a)); }
        else if (id === 'c') { c = Math.max(1, Math.min(6, Math.round(vy))); }
        else { d = Math.max(1, Math.min(6, Math.round(vy) - c)); }
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var prod = (a + b) * (c + d);
      var sum = a * c + b * c + a * d + b * d;
      api.setTakeaway(api.t(
        LAB.E('(' + a + '+' + b + ')(' + c + '+' + d + ') = ' + prod) + ' ومجموع الخلايا الأربع ' + LAB.E((a * c) + ' + ' + (b * c) + ' + ' + (a * d) + ' + ' + (b * d) + ' = ' + sum) + '. التساوي مش مصادفة: نفس المساحة محسوبة بطريقتين، ولذلك فك الأقواس لازم يغطي كل الأزواج.',
        LAB.E('(' + a + '+' + b + ')(' + c + '+' + d + ') = ' + prod) + ' and the four cells sum to ' + LAB.E((a * c) + ' + ' + (b * c) + ' + ' + (a * d) + ' + ' + (b * d) + ' = ' + sum) + '. The equality is no coincidence: one area counted two ways, which is why expanding must cover every pair.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
