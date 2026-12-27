LAB.define({
  id: 'power-repeat', num: 11, category: 'powers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 19V5h4"/><path d="M14 6l4 6-4 6"/></svg>',
  title: { ar: 'الأس تكرار ضرب: البُعد اللي بيزيد', en: 'An exponent is repeated multiplication: one more dimension' },
  subtitle: { ar: 'القوة كعدد أبعاد', en: 'Powers as dimensions' },
  card: {
    ar: 'اسحب طول الضلع وزوّد الأس: مرة خط، مرة مربع، مرة مكعب. عدد الخلايا هو القوة نفسها.',
    en: 'Drag the side and raise the exponent: a line, then a square, then a cube. The number of cells is the power itself.'
  },
  fact: {
    ar: LAB.E('n^e') + ' معناها ضرب ' + LAB.E('n') + ' في نفسه ' + LAB.E('e') + ' مرة: ' + LAB.E('2^3 = 2×2×2 = 8') + '. وشكليًا دي أبعاد: ' + LAB.E('n^1') + ' خط، ' + LAB.E('n^2') + ' مربع، ' + LAB.E('n^3') + ' مكعب. القوة بتكبر بسرعة لأن كل بُعد بيضرب اللي قبله في ' + LAB.E('n') + ': ' + LAB.E('2^10 = 1,024') + ' و' + LAB.E('2^20 = 1,048,576') + '.',
    en: LAB.E('n^e') + ' means multiplying ' + LAB.E('n') + ' by itself ' + LAB.E('e') + ' times: ' + LAB.E('2^3 = 2×2×2 = 8') + '. Geometrically each exponent adds a dimension: ' + LAB.E('n^1') + ' is a line, ' + LAB.E('n^2') + ' a square, ' + LAB.E('n^3') + ' a cube. Powers grow fast because every dimension multiplies the previous count by ' + LAB.E('n') + ': ' + LAB.E('2^10 = 1,024') + ' and ' + LAB.E('2^20 = 1,048,576') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي n = ' + LAB.E('2') + ' وارفع الأس من ' + LAB.E('1') + ' لـ' + LAB.E('4') + ': الخلايا ' + LAB.E('2, 4, 8, 16') + '.',
    en: '<b>Try this:</b> keep n = ' + LAB.E('2') + ' and raise the exponent from ' + LAB.E('1') + ' to ' + LAB.E('4') + ': the cells go ' + LAB.E('2, 4, 8, 16') + '.'
  },
  schematic: true,
  source: { label: 'Exponentiation', url: 'https://en.wikipedia.org/wiki/Exponentiation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    var n = 3, e = 2;
    var handles = [], box = null;

    var mN = api.metric({ label: { ar: 'الأساس n', en: 'Base n' } });
    var mE = api.metric({ label: { ar: 'الأس e', en: 'Exponent e' } });
    var mV = api.metric({ label: { ar: 'القيمة n^e', en: 'Value n^e' } });
    var mC = api.metric({ label: { ar: 'عدد الخلايا', en: 'Cells drawn' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الأس e', en: 'Exponent e' }, min: 1, max: 4, step: 1, value: e,
      format: function (v) { return String(v); }, oninput: function (v) { e = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var value = Math.pow(n, e);
      // مقياس الرسم: طبقات e، كل طبقة شبكة n×n، مرسومة بإزاحة لتبدو مجسّمة.
      var layers = e;
      var maxCells = 0;
      var side = Math.min((w * 0.62) / (n + layers * 0.55), (h * 0.66) / (n + layers * 0.55));
      var dx = side * 0.5, dy = side * 0.5;
      var ox = w * 0.16, oy = h * 0.30 + (layers - 1) * dy;
      var cellsDrawn = 0;

      for (var L = 0; L < layers; L++) {
        var bx = ox + L * dx, by = oy - L * dy;
        // شبكة n×n لهذه الطبقة
        for (var i = 0; i < n; i++) {
          for (var j = 0; j < n; j++) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(bx + i * side, by + j * side, side - 1, side - 1);
            var shade = 0.10 + 0.16 * (L / Math.max(1, layers - 1));
            ctx.fillStyle = 'rgba(239,100,114,' + shade.toFixed(2) + ')';
            ctx.fill();
            ctx.strokeStyle = 'rgba(239,100,114,0.55)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
            cellsDrawn++;
          }
        }
        ctx.strokeStyle = 'rgba(247,178,63,0.8)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(bx, by, n * side, n * side);
        if (layers > 1) {
          LAB.label(ctx, api.t('طبقة', 'layer') + ' ' + (L + 1), bx + n * side / 2, by - 10, { size: 10.5, color: '#f7b23f' });
        }
      }
      box = { x: ox, y: oy, side: side };

      // النص الحسابي
      var parts = [];
      for (var k = 0; k < Math.min(e, 4); k++) parts.push(String(n));
      LAB.label(ctx, n + '^' + e + '  =  ' + parts.join(' × ') + (e > 4 ? ' × …' : '') + '  =  ' + value.toLocaleString('en-US'),
        w / 2, h - 26, { size: 16, color: '#eaf1fa', mono: true, weight: '800' });

      LAB.label(ctx, api.t('اسحب الضلع لتغيير الأساس', 'drag the side to change the base'), ox, h - 26, { size: 11, color: '#6b7f99', align: 'left' });

      handles = [{ id: 'n', x: ox + n * side, y: oy + n * side, r: 26 }];
      LAB.dot(ctx, ox + n * side, oy + n * side, { r: 7, fill: '#37d6c2' });

      mN.set(String(n)); mE.set(String(e));
      mV.set(value.toLocaleString('en-US'));
      mC.set(String(cellsDrawn));
      note.set(api.t(
        'كل طبقة فيها ' + LAB.E(n + '^2 = ' + (n * n)) + ' خلية، و' + LAB.E(e) + ' طبقات ← ' + LAB.E(n + '^' + e + ' = ' + value.toLocaleString('en-US')),
        'Each layer holds ' + LAB.E(n + '^2 = ' + (n * n)) + ' cells and there are ' + LAB.E(e) + ' layers → ' + LAB.E(n + '^' + e + ' = ' + value.toLocaleString('en-US'))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!box) return;
        var s = (p.x - box.x) / n;
        n = Math.max(2, Math.min(8, Math.round(s)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var v = Math.pow(n, e);
      var dim = [api.t('خط', 'a line'), api.t('مربع', 'a square'), api.t('مكعب', 'a cube'), api.t('أربعة أبعاد', 'four dimensions')][e - 1];
      api.setTakeaway(api.t(
        LAB.E(n + '^' + e + ' = ' + v.toLocaleString('en-US')) + ' — ' + dim + '، وكل بُعد زاد ضرب في ' + LAB.E(String(n)) + '. زيادة الأس بواحد بتضرب القيمة في ' + LAB.E(String(n)) + ' كل مرة.',
        LAB.E(n + '^' + e + ' = ' + v.toLocaleString('en-US')) + ' is ' + dim + ', and each extra dimension multiplies by ' + LAB.E(String(n)) + '. Raising the exponent by one multiplies the value by ' + LAB.E(String(n)) + ' again.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
