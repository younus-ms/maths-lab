LAB.define({
  id: 'permutations', num: 92, category: 'combinatorics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h6M4 12h6M4 18h6"/><path d="M16 5v14M13 8l3-3 3 3"/></svg>',
  title: { ar: 'التبديلات: الترتيب بيفرق', en: 'Permutations: order matters' },
  subtitle: { ar: 'nPr = n! / (n − r)!', en: 'nPr = n! / (n − r)!' },
  card: {
    ar: 'اختار عدد العناصر وعدد الخانات — وشوف كل ترتيب ممكن بيتولّد. كل خانة بتاخد عنصرًا واحدًا وكل عنصر بيتستخدم مرة.',
    en: 'Pick how many items and how many slots: every arrangement is generated, with each item used once per arrangement.'
  },
  fact: {
    ar: 'عدد ترتيب ' + LAB.E('r') + ' عنصر من ' + LAB.E('n') + ' هو ' + LAB.E('nPr = n(n−1)…(n−r+1) = n!/(n−r)!') + '. الحساب بمبدأ العدّ: الخانة الأولى فيها ' + LAB.E('n') + ' اختيار، والتانية ' + LAB.E('n−1') + ' لأن عنصرًا استُخدم، وهكذا. لو ' + LAB.E('r = n') + ' بنحصل على ' + LAB.E('n!') + ' — كل التبديلات. والفرق عن التوافيق إن الترتيب هنا بيفرق: ' + LAB.E('AB') + ' و' + LAB.E('BA') + ' ترتيبان مختلفان.',
    en: 'The number of ordered arrangements of ' + LAB.E('r') + ' items from ' + LAB.E('n') + ' is ' + LAB.E('nPr = n(n−1)…(n−r+1) = n!/(n−r)!') + '. The counting rule gives it: the first slot has ' + LAB.E('n') + ' options, the second ' + LAB.E('n−1') + ' because one item is used, and so on. When ' + LAB.E('r = n') + ' this is ' + LAB.E('n!') + ', all permutations. Unlike combinations, order matters here: ' + LAB.E('AB') + ' and ' + LAB.E('BA') + ' are different arrangements.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('n = 5') + ' و' + LAB.E('r = 2') + ' الجواب ' + LAB.E('20') + '، ولو ' + LAB.E('r = 5') + ' الجواب ' + LAB.E('120') + '.',
    en: '<b>Try this:</b> with ' + LAB.E('n = 5') + ' and ' + LAB.E('r = 2') + ' the answer is ' + LAB.E('20') + '; with ' + LAB.E('r = 5') + ' it is ' + LAB.E('120') + '.'
  },
  schematic: false,
  source: { label: 'Permutation', url: 'https://en.wikipedia.org/wiki/Permutation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var n = 5, r = 3;

    var mCount = api.metric({ label: { ar: 'عدد التبديلات', en: 'Permutations' } });
    var mExpr = api.metric({ label: { ar: 'الصيغة', en: 'Expression' } });
    var mFact = api.metric({ label: { ar: 'n!', en: 'n!' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'عدد العناصر n', en: 'Items n' }, min: 3, max: 7, step: 1, value: n,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { n = v; if (r > n) r = n; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'عدد الخانات r', en: 'Slots r' }, min: 1, max: 7, step: 1, value: r,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { r = Math.min(v, n); draw(); say(); }
    });

    function perm(x, y) { var p = 1; for (var i = 0; i < y; i++) p *= (x - i); return p; }
    function fact(x) { var p = 1; for (var i = 2; i <= x; i++) p *= i; return p; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // الخانات
      var slotW = Math.min(84, (w - 100) / r);
      var sx = w / 2 - (r * slotW) / 2 + slotW / 2;
      var sy = h * 0.26;
      for (var i = 0; i < r; i++) {
        var x = sx + i * slotW;
        ctx.save();
        ctx.fillStyle = 'rgba(154,140,248,0.14)';
        ctx.strokeStyle = 'rgba(154,140,248,0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - slotW / 2 + 6, sy - 24, slotW - 12, 48, 10);
        else ctx.rect(x - slotW / 2 + 6, sy - 24, slotW - 12, 48);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(n - i), x, sy + 1, { size: 17, color: '#eaf1fa', mono: true, weight: '800' });
        LAB.label(ctx, 'slot ' + (i + 1), x, sy + 40, { size: 10.5, color: '#93a6c0', mono: true });
      }

      // العناصر المتاحة
      var items = [];
      for (var k = 0; k < n; k++) items.push(String.fromCharCode(65 + k));
      var iw = Math.min(52, (w - 120) / n);
      var ix = w / 2 - (n * iw) / 2 + iw / 2;
      var iy = h * 0.66;
      items.forEach(function (it, i) {
        var x = ix + i * iw;
        LAB.dot(ctx, x, iy, { r: 17, fill: 'rgba(55,214,194,0.85)' });
        LAB.label(ctx, it, x, iy + 1, { size: 13, color: '#04121a', mono: true, weight: '800' });
      });
      LAB.label(ctx, 'items: ' + items.join(' ') + '   ·   choose ' + r + ' in order', w / 2, h - 54,
        { size: 12.5, color: '#93a6c0', mono: true });

      var total = perm(n, r);
      LAB.label(ctx, n + ' × ' + (n - 1) + (r > 2 ? ' × ' + (n - 2) : '') + (r > 3 ? ' × …' : '') + ' = ' + total,
        w / 2, h - 26, { size: 18, color: '#eaf1fa', mono: true, weight: '800' });

      mCount.set(String(total));
      mExpr.set('nPr(' + n + ',' + r + ')');
      mFact.set(String(fact(n)));
      note.set(api.t(
        'الخانة الأولى ' + LAB.E(String(n)) + ' اختيار، والتانية ' + LAB.E(String(n - 1)) + ' … لأن كل عنصر بيتستخدم مرة واحدة في الترتيب.',
        'The first slot has ' + LAB.E(String(n)) + ' options and the second ' + LAB.E(String(n - 1)) + ': each item is used once per arrangement.'
      ));
    }

    function say() {
      var total = perm(n, r);
      api.setTakeaway(api.t(
        'عدد الترتيبات ' + LAB.E(String(total)) + ' = ' + LAB.E(n + '! / ' + (n - r) + '!') + '. لو كان الترتيب مش مهم كنا هنقسم على ' + LAB.E(String(fact(r))) + ' ونوصل ' + LAB.E(String(Math.round(total / fact(r)))) + ' — وده عدد التوافيق.',
        'There are ' + LAB.E(String(total)) + ' arrangements, which is ' + LAB.E(n + '! / ' + (n - r) + '!') + '. If order did not matter we would divide by ' + LAB.E(String(fact(r))) + ' to get ' + LAB.E(String(Math.round(total / fact(r)))) + ', the number of combinations.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
