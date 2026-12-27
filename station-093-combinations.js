LAB.define({
  id: 'combinations', num: 93, category: 'combinatorics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 18L12 4l6 14z"/><path d="M8.5 13h7"/></svg>',
  title: { ar: 'التوافيق: الترتيب مش مهم', en: 'Combinations: order does not matter' },
  subtitle: { ar: 'nCr = n! / (r!(n−r)!) — صف باسكال', en: 'nCr = n! / (r!(n−r)!) — a Pascal row' },
  card: {
    ar: 'غيّر n وr وشوف كل الاختيارات بتتولّد بدون ترتيب. الصف اللي تحت هو صف باسكال اللي بيجمع التوافيق.',
    en: 'Change n and r to generate every unordered selection, with the Pascal row underneath adding them up.'
  },
  fact: {
    ar: 'عدد اختيار ' + LAB.E('r') + ' عنصر من ' + LAB.E('n') + ' بدون ترتيب هو ' + LAB.E('C(n, r) = n!/(r!(n−r)!)') + '، وهو عدد التبديلات مقسومًا على ' + LAB.E('r!') + ' لأن كل مجموعة من ' + LAB.E('r') + ' عنصر بتترتب بـ' + LAB.E('r!') + ' طريقة. وله متطابقة الجمع: ' + LAB.E('C(n, r) = C(n−1, r−1) + C(n−1, r)') + ' — أي اختيار إما فيه العنصر الأخير أو لأ، وده اللي بيبني مثلث باسكال. ولاحظ التماثل ' + LAB.E('C(n, r) = C(n, n−r)') + ': اختيار اللي تدخله زي اختيار اللي تسيبه.',
    en: 'Choosing ' + LAB.E('r') + ' of ' + LAB.E('n') + ' without order gives ' + LAB.E('C(n, r) = n!/(r!(n−r)!)') + ', the permutation count divided by ' + LAB.E('r!') + ' because each set of ' + LAB.E('r') + ' items can be ordered ' + LAB.E('r!') + ' ways. It obeys ' + LAB.E('C(n, r) = C(n−1, r−1) + C(n−1, r)') + ': a selection either includes the last item or it does not, which is what builds Pascal’s triangle. Note the symmetry ' + LAB.E('C(n, r) = C(n, n−r)') + ': choosing who is in is the same as choosing who is out.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ' + LAB.E('C(6, 2) = 15') + ' و' + LAB.E('C(6, 4) = 15') + ' — التماثل بيشتغل.',
    en: '<b>Try this:</b> ' + LAB.E('C(6, 2) = 15') + ' and ' + LAB.E('C(6, 4) = 15') + ': the symmetry holds.'
  },
  schematic: false,
  source: { label: 'Combination', url: 'https://en.wikipedia.org/wiki/Combination' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var n = 6, r = 2;

    var mCount = api.metric({ label: { ar: 'C(n, r)', en: 'C(n, r)' } });
    var mSym = api.metric({ label: { ar: 'C(n, n−r)', en: 'C(n, n−r)' } });
    var mRow = api.metric({ label: { ar: 'صف باسكال', en: 'Pascal row' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'عدد العناصر n', en: 'Items n' }, min: 3, max: 8, step: 1, value: n,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { n = v; if (r > n) r = n; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'حجم المجموعة r', en: 'Group size r' }, min: 1, max: 8, step: 1, value: r,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { r = Math.min(v, n); draw(); say(); }
    });

    function C(a, b) {
      if (b < 0 || b > a) return 0;
      b = Math.min(b, a - b);
      var res = 1;
      for (var i = 0; i < b; i++) res = res * (a - i) / (i + 1);
      return Math.round(res);
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // كل الاختيارات الممكنة من n عنصر بحجم r (n ≤ 8 فالمجموع ≤ 70)
      var items = [];
      for (var i = 0; i < n; i++) items.push(String.fromCharCode(65 + i));
      var combos = [];
      (function rec(start, cur) {
        if (cur.length === r) { combos.push(cur.slice()); return; }
        for (var j = start; j < n; j++) { cur.push(items[j]); rec(j + 1, cur); cur.pop(); }
      })(0, []);

      var cols = Math.min(10, Math.max(4, Math.ceil(Math.sqrt(combos.length))));
      var cw = Math.min(76, (w - 80) / cols);
      var ch = 28;
      var gx = w / 2 - (cols * cw) / 2 + cw / 2;
      var gy = 56;
      combos.forEach(function (c, idx) {
        var col = idx % cols, row = Math.floor(idx / cols);
        var x = gx + col * cw, y = gy + row * ch;
        ctx.save();
        ctx.fillStyle = 'rgba(55,214,194,0.12)';
        ctx.strokeStyle = 'rgba(55,214,194,0.5)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - cw / 2 + 3, y - 11, cw - 6, 22, 6);
        else ctx.rect(x - cw / 2 + 3, y - 11, cw - 6, 22);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, '{' + c.join('') + '}', x, y + 1, { size: 11.5, color: '#cfe0f5', mono: true });
      });

      // صف باسكال
      var rowVals = [];
      for (var k = 0; k <= n; k++) rowVals.push(C(n, k));
      var barY = h - 52;
      var bw = Math.min(46, (w - 80) / (n + 1));
      var bx = w / 2 - ((n + 1) * bw) / 2 + bw / 2;
      rowVals.forEach(function (v, k) {
        var x = bx + k * bw;
        var on = (k === r);
        LAB.label(ctx, String(v), x, barY, {
          size: on ? 15 : 12.5, color: on ? '#f7b23f' : '#9a8cf8', mono: true, weight: on ? '800' : '600'
        });
        if (on) {
          ctx.save();
          ctx.strokeStyle = 'rgba(247,178,63,0.8)'; ctx.lineWidth = 1.6;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x - bw / 2 + 4, barY - 16, bw - 8, 32, 7); else ctx.rect(x - bw / 2 + 4, barY - 16, bw - 8, 32);
          ctx.stroke();
          ctx.restore();
        }
      });
      LAB.label(ctx, 'Pascal row n = ' + n + '  (sum ' + Math.pow(2, n) + ')', w / 2, barY + 26,
        { size: 11.5, color: '#93a6c0', mono: true });

      mCount.set(String(C(n, r)));
      mSym.set(String(C(n, n - r)));
      mRow.set(rowVals.join(' '));
      note.set(api.t(
        'المجموعات المعروضة ' + LAB.E(String(combos.length)) + '، ومجموع الصف ' + LAB.E(String(Math.pow(2, n))) + ' = ' + LAB.E('2^' + n) + ' — كل المجموعات الجزئية.',
        'There are ' + LAB.E(String(combos.length)) + ' selections shown, and the row sums to ' + LAB.E(String(Math.pow(2, n))) + ' = ' + LAB.E('2^' + n) + ': all subsets.'
      ));
    }

    function say() {
      api.setTakeaway(api.t(
        'عدد اختيار ' + LAB.E(String(r)) + ' من ' + LAB.E(String(n)) + ' بدون ترتيب ' + LAB.E(String(C(n, r))) + '، ونفس العدد لو اخترت ' + LAB.E(String(n - r)) + ' (' + LAB.E(String(C(n, n - r))) + '). ولو كان الترتيب مهم كان العدد ' + LAB.E(String(C(n, r) * (function f(x) { var p = 1; for (var i = 2; i <= x; i++) p *= i; return p; })(r))) + '.',
        'Choosing ' + LAB.E(String(r)) + ' of ' + LAB.E(String(n)) + ' without order gives ' + LAB.E(String(C(n, r))) + ', the same as choosing ' + LAB.E(String(n - r)) + ' (' + LAB.E(String(C(n, n - r))) + '). If order mattered the count would be ' + LAB.E(String(C(n, r) * (function f(x) { var p = 1; for (var i = 2; i <= x; i++) p *= i; return p; })(r))) + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
