LAB.define({
  id: 'power-set', num: 84, category: 'sets',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 6h6v4H4zM14 6h6v4h-6zM4 14h6v4H4zM14 14h6v4h-6z"/></svg>',
  title: { ar: 'كل المجموعات الجزئية: 2ⁿ', en: 'All subsets: 2ⁿ of them' },
  subtitle: { ar: 'كل عنصر إما داخل أو خارج', en: 'Each element is in or out' },
  card: {
    ar: 'غيّر عدد العناصر وشوف كل التوليفات الممكنة بتتولّد — العدد بيتضاعف مع كل عنصر جديد.',
    en: 'Change how many elements there are and every combination is generated: the count doubles with each new element.'
  },
  fact: {
    ar: 'مجموعة من ' + LAB.E('n') + ' عنصر ليها ' + LAB.E('2ⁿ') + ' مجموعة جزئية، لأن كل عنصر عنده قرارين: يدخل أو ما يدخلش، والقرارات مستقلة فيتضاعف العدد. والمجموعات الجزئية اللي حجمها ' + LAB.E('k') + ' عددها ' + LAB.E('C(n, k)') + '، ومجموعهم على كل ' + LAB.E('k') + ' يساوي ' + LAB.E('2ⁿ') + ' — وده صف في مثلث باسكال. لاحظ إن المجموعة الفاضية والمجموعة كلها محسوبين كمان.',
    en: 'A set of ' + LAB.E('n') + ' elements has ' + LAB.E('2ⁿ') + ' subsets, because each element faces two independent decisions, in or out, and the counts multiply. The subsets of size ' + LAB.E('k') + ' number ' + LAB.E('C(n, k)') + ', and summing over all ' + LAB.E('k') + ' gives ' + LAB.E('2ⁿ') + ', which is a row of Pascal’s triangle. The empty set and the whole set are both included.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('n = 3') + ' فيه ' + LAB.E('8') + ' مجموعات: واحدة فاضية، 3 مفردة، 3 ثنائية، وواحدة كاملة.',
    en: '<b>Try this:</b> at ' + LAB.E('n = 3') + ' there are ' + LAB.E('8') + ' subsets: one empty, three singletons, three pairs and the whole set.'
  },
  schematic: false,
  source: { label: 'Power set', url: 'https://en.wikipedia.org/wiki/Power_set' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var n = 3;
    var letters = ['a', 'b', 'c', 'd', 'e', 'f'];

    var mCount = api.metric({ label: { ar: 'عدد المجموعات', en: 'Subsets' } });
    var mAll = api.metric({ label: { ar: '2ⁿ', en: '2ⁿ' } });
    var mRow = api.metric({ label: { ar: 'أحجام', en: 'By size' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'عدد العناصر n', en: 'Elements n' }, min: 1, max: 5, step: 1, value: n,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { n = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var total = Math.pow(2, n);
      var perSize = [];
      for (var k = 0; k <= n; k++) perSize.push(0);
      var subs = [];
      for (var mask = 0; mask < total; mask++) {
        var s = [];
        for (var i = 0; i < n; i++) if (mask & (1 << i)) s.push(letters[i]);
        subs.push(s);
        perSize[s.length]++;
      }

      // العناصر نفسها
      LAB.label(ctx, 'set = {' + letters.slice(0, n).join(', ') + '}', w / 2, 24,
        { size: 15, color: '#eaf1fa', mono: true, weight: '800' });

      // شبكة المجموعات الجزئية
      var cols = total <= 8 ? 4 : (total <= 16 ? 4 : 8);
      var cellW = Math.min(120, (w - 80) / cols);
      var barTop = h - 70;
      var rows = Math.ceil(total / cols);
      var cellH = Math.min(46, (barTop - 70) / rows);
      var gx = w / 2 - (cols * cellW) / 2 + cellW / 2;
      // توسيط شبكة المجموعات رأسيًا بين العنوان وأعمدة التوزيع
      var gy = 62 + cellH / 2 + Math.max(0, ((barTop - 62) - rows * cellH) / 2);
      subs.forEach(function (s, idx) {
        var col = idx % cols, row = Math.floor(idx / cols);
        var x = gx + col * cellW, y = gy + row * cellH;
        var txt = s.length ? '{' + s.join(',') + '}' : '∅';
        ctx.save();
        ctx.fillStyle = s.length === 0 ? 'rgba(147,166,192,0.16)' : 'rgba(55,214,194,0.14)';
        ctx.strokeStyle = s.length === 0 ? 'rgba(147,166,192,0.5)' : 'rgba(55,214,194,0.6)';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x - cellW / 2 + 6, y - 13, cellW - 12, 26, 7) : ctx.rect(x - cellW / 2 + 6, y - 13, cellW - 12, 26);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, txt, x, y + 1, { size: 12, color: '#cfe0f5', mono: true });
      });

      // توزيع الأحجام (صف باسكال)
      var barY = h - 34;
      var maxK = Math.max.apply(null, perSize);
      for (var kk = 0; kk <= n; kk++) {
        var bx = w / 2 + (kk - n / 2) * 64;
        var bh = maxK ? (perSize[kk] / maxK) * 30 : 0;
        ctx.save();
        ctx.fillStyle = 'rgba(154,140,248,0.55)';
        ctx.fillRect(bx - 18, barY - bh, 36, bh);
        ctx.restore();
        LAB.label(ctx, String(perSize[kk]), bx, barY - bh - 10, { size: 11, color: '#9a8cf8', mono: true, weight: '800' });
        LAB.label(ctx, 'k=' + kk, bx, barY + 12, { size: 10.5, color: '#93a6c0', mono: true });
      }

      mCount.set(String(total));
      mAll.set('2^' + n + ' = ' + total);
      mRow.set(perSize.join(' + '));
      note.set(api.t(
        'المجموعات اللي حجمها ' + LAB.E('k') + ' عددها ' + LAB.E('C(' + n + ', ' + Math.floor(n / 2) + ') = ' + perSize[Math.floor(n / 2)]) + ' — أكبر عمود في التوزيع.',
        'The subsets of size ' + LAB.E('k') + ' peak at ' + LAB.E('C(' + n + ', ' + Math.floor(n / 2) + ') = ' + perSize[Math.floor(n / 2)]) + ', the tallest bar in the distribution.'
      ));
    }

    function say() {
      var total = Math.pow(2, n);
      api.setTakeaway(api.t(
        'عند ' + LAB.E('n = ' + n) + ' فيه ' + LAB.E(String(total)) + ' مجموعة جزئية، وضفنا عنصر واحد ضاعف العدد من ' + LAB.E(String(total / 2)) + ' لـ' + LAB.E(String(total)) + '. مجموع الأعمدة = ' + LAB.E(String(total)) + '، وهو نفس ' + LAB.E('2ⁿ') + '.',
        'At ' + LAB.E('n = ' + n) + ' there are ' + LAB.E(String(total)) + ' subsets, and adding one element doubled the count from ' + LAB.E(String(total / 2)) + ' to ' + LAB.E(String(total)) + '. The bars sum to ' + LAB.E(String(total)) + ', which is ' + LAB.E('2ⁿ') + ' again.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
