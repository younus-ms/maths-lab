LAB.define({
  id: 'expression-eval', num: 20, category: 'algebra',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h6M4 17h6"/><path d="M14 12h6"/><path d="M17 9v6"/></svg>',
  title: { ar: 'التعويض في تعبير: الإشارة هي اللي بتوقعك', en: 'Substituting into an expression: the sign is where people slip' },
  subtitle: { ar: 'الأقواس والأسس والسالب', en: 'Brackets, powers and negatives' },
  card: {
    ar: 'اسحب x على السالب وشوف التعبير بيتغيّر إزاي، خطوة بخطوة، مع الإشارات.',
    en: 'Drag x into the negatives and watch the expression change step by step, signs and all.'
  },
  fact: {
    ar: 'التعويض لازم يمشي بترتيب العمليات: ' + LAB.E('2(x − 3) + x²') + ' عند ' + LAB.E('x = −2') + ' بتبقى ' + LAB.E('2(−5) + 4 = −10 + 4 = −6') + '. غلطتين شائعتين: نسيان إن ' + LAB.E('x²') + ' موجبة دايمًا للعدد السالب (' + LAB.E('(−2)² = 4') + ' مش ' + LAB.E('−4') + ')، وإن ' + LAB.E('−3 − 2 = −5') + ' لأن الطرح سالب. القوس بيحمي الإشارة من الضياع.',
    en: 'Substitution follows the order of operations: ' + LAB.E('2(x − 3) + x²') + ' at ' + LAB.E('x = −2') + ' gives ' + LAB.E('2(−5) + 4 = −10 + 4 = −6') + '. Two common slips: forgetting that ' + LAB.E('x²') + ' is positive for a negative input (' + LAB.E('(−2)² = 4') + ', not ' + LAB.E('−4') + '), and mishandling ' + LAB.E('−3 − 2 = −5') + '. The bracket protects the sign.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي x = ' + LAB.E('−2') + ' — الناتج ' + LAB.E('−6') + '. ولو نسيت الأس وقلبت الإشارة هتطلع ' + LAB.E('−14') + ' بالغلط.',
    en: '<b>Try this:</b> set x = ' + LAB.E('−2') + ' for a result of ' + LAB.E('−6') + '. Drop the square and flip the sign by mistake and you would get ' + LAB.E('−14') + '.'
  },
  schematic: false,
  source: { label: 'Substitution; order of operations', url: 'https://en.wikipedia.org/wiki/Expression_(mathematics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var x = -2;
    var handles = [];

    var mV = api.metric({ label: { ar: 'قيمة التعبير', en: 'Value' } });
    var mB = api.metric({ label: { ar: '2(x − 3)', en: '2(x − 3)' } });
    var mS = api.metric({ label: { ar: 'x²', en: 'x²' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'القيمة x', en: 'Value x' }, min: -5, max: 5, step: 1, value: x,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { x = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var inner = x - 3, twice = 2 * inner, sq = x * x, total = twice + sq;

      // أربعة أسطر: التعبير، بعد الأقواس، بعد التربيع، الناتج
      var lines = [
        { t: '2(x − 3) + x²', c: '#eaf1fa', s: 20, y: 0.16 },
        { t: '2(' + x + ' − 3) + (' + x + ')²', c: '#93a6c0', s: 17, y: 0.31 },
        { t: '2(' + inner + ') + ' + sq, c: '#f7b23f', s: 17, y: 0.46 },
        { t: twice + ' + ' + sq + ' = ' + total, c: total < 0 ? '#ef6472' : '#5bd97a', s: 22, y: 0.63 }
      ];
      lines.forEach(function (L) {
        LAB.label(ctx, L.t, w / 2, h * L.y, { size: L.s, color: L.c, mono: true, weight: L.s > 18 ? '800' : '600' });
      });
      LAB.label(ctx, api.t('التعبير', 'expression'), w * 0.14, h * 0.16, { size: 10.5, color: '#6b7f99' });
      LAB.label(ctx, api.t('بعد التعويض', 'after substitution'), w * 0.18, h * 0.31, { size: 10.5, color: '#6b7f99' });
      LAB.label(ctx, api.t('بعد حساب الأقواس والأس', 'after brackets and the power'), w * 0.26, h * 0.46, { size: 10.5, color: '#6b7f99' });
      LAB.label(ctx, api.t('الناتج', 'result'), w * 0.12, h * 0.63, { size: 10.5, color: '#6b7f99' });

      // خط أعداد صغير أسفل مع موضع x
      var ly = h * 0.84, x0 = 60, x1 = w - 60;
      ctx.strokeStyle = 'rgba(150,185,220,0.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(x0, ly); ctx.lineTo(x1, ly); ctx.stroke();
      for (var v = -5; v <= 5; v++) {
        var px = x0 + (v + 5) / 10 * (x1 - x0);
        ctx.strokeStyle = 'rgba(120,160,200,0.4)';
        ctx.beginPath(); ctx.moveTo(px, ly - 4); ctx.lineTo(px, ly + 4); ctx.stroke();
        LAB.label(ctx, String(v), px, ly + 16, { size: 10, color: '#6b7f99', mono: true });
      }
      var xp = x0 + (x + 5) / 10 * (x1 - x0);
      LAB.dot(ctx, xp, ly, { r: 8, fill: '#37d6c2' });
      handles = [{ id: 'x', x: xp, y: ly, r: 26 }];

      mV.set(String(total)); mV.tone(total < 0 ? '#ef6472' : '#5bd97a');
      mB.set(String(twice)); mS.set(String(sq));
      note.set(api.t(
        LAB.E('x² = (' + x + ')² = ' + sq) + ' — دايمًا موجب للعدد السالب.',
        LAB.E('x² = (' + x + ')² = ' + sq) + ' — always positive for a negative input.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 60, x1 = st.w - 60;
        x = Math.max(-5, Math.min(5, Math.round((p.x - x0) / (x1 - x0) * 10 - 5)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var total = 2 * (x - 3) + x * x;
      api.setTakeaway(api.t(
        'عند ' + LAB.E('x = ' + x) + ': ' + LAB.E('2(' + (x - 3) + ') + ' + (x * x) + ' = ' + total) + '. القوس اتشال الأول، والتربيع بعدين، والإشارة محفوظة طول الطريق.',
        'At ' + LAB.E('x = ' + x) + ': ' + LAB.E('2(' + (x - 3) + ') + ' + (x * x) + ' = ' + total) + '. The bracket is resolved first, the square next, and the sign is carried through.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
