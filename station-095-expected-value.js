LAB.define({
  id: 'expected-value', num: 95, category: 'combinatorics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18h16"/><path d="M7 18V9M12 18V4M17 18v-6"/></svg>',
  title: { ar: 'القيمة المتوقعة: متوسط على المدى الطويل', en: 'Expected value: the long-run average' },
  subtitle: { ar: 'Σ (قيمة × احتمالها)', en: 'Σ (value × its probability)' },
  card: {
    ar: 'غيّر احتمالات الجوايز وشوف القيمة المتوقعة بتتغيّر — وهي اللي بيقترب منها متوسط الجوائز لو لعبت مرات كثيرة.',
    en: 'Change the prize probabilities and watch the expected value move: it is what the average prize approaches over many plays.'
  },
  fact: {
    ar: 'القيمة المتوقعة ' + LAB.E('E = Σ xᵢ·pᵢ') + ': كل قيمة مضروبة في احتمالها، والمجموع. وهي مش القيمة اللي «هتحصل عليها» — ممكن متحصلش عليها أبدًا (زي ' + LAB.E('3.5') + ' في النرد) — لكنها متوسط النتائج لو كررت التجربة مرات كثيرة. ومن هنا حساب اللعبة العادلة: لو سعر اللعب أكبر من ' + LAB.E('E') + ' فاللعبة في مصلحة صاحبها على المدى الطويل.',
    en: 'The expected value is ' + LAB.E('E = Σ xᵢ·pᵢ') + ': each value times its probability, summed. It is not a value you will ever receive (a die’s mean is ' + LAB.E('3.5') + ') but the average outcome over many repeats. That is how a fair game is judged: if the price of playing exceeds ' + LAB.E('E') + ', the game favours its owner in the long run.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الاحتمالات متساوية — ' + LAB.E('E') + ' بتبقى متوسط القيم بالظبط.',
    en: '<b>Try this:</b> make the probabilities equal and ' + LAB.E('E') + ' becomes exactly the average of the values.'
  },
  schematic: false,
  source: { label: 'Expected value', url: 'https://en.wikipedia.org/wiki/Expected_value' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var vals = [0, 2, 5, 20];
    var probs = [0.5, 0.3, 0.15, 0.05];
    var played = 0, total = 0;

    var mE = api.metric({ label: { ar: 'القيمة المتوقعة', en: 'Expected value' } });
    var mAvg = api.metric({ label: { ar: 'متوسط اللعب', en: 'Average so far' } });
    var mFair = api.metric({ label: { ar: 'سعر عادل', en: 'Fair price' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'احتمال الجايزة الكبيرة', en: 'Probability of the big prize' }, min: 0, max: 0.5, step: 0.01, value: probs[3],
      format: function (v) { return LAB.iso((v * 100).toFixed(0) + '%'); },
      oninput: function (v) {
        probs[3] = v;
        var rest = 1 - v;
        probs[0] = rest * 0.55; probs[1] = rest * 0.32; probs[2] = rest * 0.13;
        draw(); say();
      }
    });
    api.ui.button(api.panel, {
      label: { ar: 'العب 100 مرة', en: 'Play 100 times' },
      onclick: function () {
        for (var i = 0; i < 100; i++) {
          var u = Math.random(), acc = 0, v = vals[0];
          for (var k = 0; k < vals.length; k++) { acc += probs[k]; if (u <= acc) { v = vals[k]; break; } }
          total += v; played++;
        }
        draw(); say();
      }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var E = vals.reduce(function (a, v, i) { return a + v * probs[i]; }, 0);
      var maxV = Math.max.apply(null, vals);
      var baseY = h - 74, maxH = h * 0.5;
      var bw = Math.min(74, (w - 120) / vals.length);
      var bx = w / 2 - (vals.length * bw) / 2 + bw / 2;

      vals.forEach(function (v, i) {
        var x = bx + i * bw;
        var bh = (v / maxV) * maxH;
        ctx.save();
        ctx.fillStyle = 'rgba(55,214,194,0.7)';
        ctx.fillRect(x - bw / 2 + 8, baseY - bh, bw - 16, bh);
        ctx.restore();
        LAB.label(ctx, String(v), x, baseY - bh - 14, { size: 13, color: '#7ff0dd', mono: true, weight: '800' });
        LAB.label(ctx, (probs[i] * 100).toFixed(0) + '%', x, baseY + 14, { size: 11.5, color: '#93a6c0', mono: true });
        LAB.label(ctx, 'p' + (i + 1), x, baseY + 32, { size: 10.5, color: '#5d6f88', mono: true });
      });

      // خط القيمة المتوقعة
      var ey = baseY - (E / maxV) * maxH;
      ctx.save();
      ctx.strokeStyle = '#f7b23f'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath(); ctx.moveTo(bx - bw / 2, ey); ctx.lineTo(bx + (vals.length - 1) * bw + bw / 2, ey); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'E = ' + E.toFixed(2), bx + (vals.length - 1) * bw + bw / 2 - 46, ey - 14,
        { size: 13, color: '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.75)' });

      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.6)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(bx - bw / 2, baseY); ctx.lineTo(bx + (vals.length - 1) * bw + bw / 2, baseY); ctx.stroke();
      ctx.restore();

      LAB.label(ctx, 'E = ' + vals.map(function (v, i) { return v + '×' + (probs[i]).toFixed(2); }).join(' + ') + ' = ' + E.toFixed(3),
        w / 2, h - 16, { size: 12.5, color: '#eaf1fa', mono: true });

      mE.set(E.toFixed(2));
      mAvg.set(played ? (total / played).toFixed(2) : '—');
      mFair.set(E.toFixed(2));
      note.set(api.t(
        'المجموع ' + LAB.E(probs.reduce(function (a, p) { return a + p; }, 0).toFixed(2)) + ' — لازم يساوي ' + LAB.E('1') + '، وإلا فالاحتمالات مش كاملة.',
        'The probabilities sum to ' + LAB.E(probs.reduce(function (a, p) { return a + p; }, 0).toFixed(2)) + ', which must equal ' + LAB.E('1') + '; anything else means the list is incomplete.'
      ));
    }

    function say() {
      var E = vals.reduce(function (a, v, i) { return a + v * probs[i]; }, 0);
      var avg = played ? total / played : 0;
      api.setTakeaway(api.t(
        'القيمة المتوقعة ' + LAB.E(E.toFixed(2)) + '، ومتوسط ' + LAB.E(String(played)) + ' لعبة طلع ' + LAB.E(played ? avg.toFixed(2) : '—') + '. ' +
          (played > 0 ? 'المتوسط بيقرب من ' + LAB.E('E') + ' كل ما لعبت أكتر، زي ما بيحصل مع النرد.' : 'العب 100 مرة وشوف المتوسط بيروح فين.'),
        'The expected value is ' + LAB.E(E.toFixed(2)) + ' and the average over ' + LAB.E(String(played)) + ' plays is ' + LAB.E(played ? avg.toFixed(2) : '—') + '. ' +
          (played > 0 ? 'The average drifts toward ' + LAB.E('E') + ' as plays accumulate, just as with dice.' : 'Play 100 times and watch where the average lands.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
