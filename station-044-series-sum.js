LAB.define({
  id: 'series-sum', num: 44, category: 'logs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20h3v-3h3v-3h3V8h3V5h3"/><path d="M4 20V4"/></svg>',
  title: { ar: 'مجموع المتسلسلة: الدرج اللي بيتبني', en: 'A series sum: the staircase that builds itself' },
  subtitle: { ar: '1+2+…+n = n(n+1)/2', en: '1+2+…+n = n(n+1)/2' },
  card: {
    ar: 'اسحب n وشوف المستطيل بيتكوّن من المجموع مرتين. الصيغة مش حفظ — هي مساحة.',
    en: 'Drag n and watch the rectangle form from two copies of the sum. The formula is not memory work: it is an area.'
  },
  fact: {
    ar: 'مجموع الأعداد من ' + LAB.E('1') + ' لـ' + LAB.E('n') + ' هو ' + LAB.E('n(n+1)/2') + '. الفكرة: خد نسختين من الدرج، اقلب واحدة، تلاقيهم مستطيل ' + LAB.E('n × (n+1)') + '، فالمجموع نص مساحته. مثال: ' + LAB.E('1+2+…+10 = 55') + ' لأن ' + LAB.E('10×11/2 = 55') + '. نفس الحيلة بتشتغل في متسلسلات كتير، وهي أساس فكرة التكامل.',
    en: 'The sum from ' + LAB.E('1') + ' to ' + LAB.E('n') + ' is ' + LAB.E('n(n+1)/2') + '. The idea: take two copies of the staircase, turn one around, and they fill an ' + LAB.E('n × (n+1)') + ' rectangle, so the sum is half its area. For example ' + LAB.E('1+2+…+10 = 55') + ' because ' + LAB.E('10×11/2 = 55') + '. The same trick works for many series and is the seed of the integral.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي n = ' + LAB.E('10') + ' — المجموع ' + LAB.E('55') + '، والمستطيل ' + LAB.E('10 × 11 = 110') + ' بنسختين.',
    en: '<b>Try this:</b> set n = ' + LAB.E('10') + ': the sum is ' + LAB.E('55') + ' and the rectangle is ' + LAB.E('10 × 11 = 110') + ' across two copies.'
  },
  schematic: false,
  source: { label: 'Triangular number; series sum', url: 'https://en.wikipedia.org/wiki/Triangular_number' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var n = 6, showDouble = false;
    var handles = [];

    var mS = api.metric({ label: { ar: 'المجموع', en: 'Sum' } });
    var mF = api.metric({ label: { ar: 'الصيغة', en: 'Formula' } });
    var mR = api.metric({ label: { ar: 'المستطيل', en: 'Rectangle' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'n', en: 'n' }, min: 1, max: 12, step: 1, value: n,
      format: function (v) { return String(v); }, oninput: function (v) { n = v; draw(); say(); }
    });
    api.ui.toggle(api.panel, {
      label: { ar: 'نسختين (المستطيل)', en: 'Two copies (rectangle)' }, value: false,
      onLabel: { ar: 'ظاهر', en: 'shown' }, offLabel: { ar: 'نسخة واحدة', en: 'one copy' },
      onchange: function (v) { showDouble = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var cell = Math.min((w * 0.62) / (n + 1), (h * 0.7) / n);
      var ox = w * 0.12, oy = h * 0.86;

      // الدرج: العمود k فيه k خلية
      for (var k = 1; k <= n; k++) {
        for (var j = 1; j <= k; j++) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(ox + (k - 1) * cell, oy - j * cell, cell - 1, cell - 1);
          ctx.fillStyle = 'rgba(55,214,194,0.28)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(55,214,194,0.55)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
          ctx.restore();
        }
      }

      // النسخة المقلوبة (نفس الدرج مقلوب) لتكوين المستطيل
      if (showDouble) {
        for (var k2 = 1; k2 <= n; k2++) {
          for (var j2 = 1; j2 <= (n - k2 + 1); j2++) {
            ctx.save();
            ctx.beginPath();
            ctx.rect(ox + (k2 - 1) * cell, oy - (k2 + j2) * cell, cell - 1, cell - 1);
            ctx.fillStyle = 'rgba(247,178,63,0.22)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(247,178,63,0.5)';
            ctx.lineWidth = 0.7;
            ctx.stroke();
            ctx.restore();
          }
        }
        ctx.save();
        ctx.strokeStyle = 'rgba(234,241,250,0.7)';
        ctx.lineWidth = 1.6;
        ctx.strokeRect(ox, oy - (n + 1) * cell, n * cell, (n + 1) * cell);
        ctx.restore();
      }

      var sum = n * (n + 1) / 2;
      LAB.label(ctx, '1 + 2 + … + ' + n + ' = ' + sum, w / 2, h * 0.14, { size: 20, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, showDouble ? api.t('المستطيل: ' + n + ' × ' + (n + 1) + ' = ' + (n * (n + 1)) + '، فالمجموع نصه', 'rectangle ' + n + ' × ' + (n + 1) + ' = ' + (n * (n + 1)) + ', so the sum is half')
        : api.t('الدرج: كل عمود أطول من اللي قبله بواحد', 'the staircase: each column is one taller than the last'),
        w / 2, h * 0.22, { size: 12, color: '#93a6c0' });

      mS.set(String(sum));
      mF.set('n(n+1)/2 = ' + n + '×' + (n + 1) + '/2');
      mR.set(String(n * (n + 1)));
      note.set(api.t(
        'المجموع ' + LAB.E(String(sum)) + ' = نصف ' + LAB.E(String(n * (n + 1))),
        'The sum ' + LAB.E(String(sum)) + ' is half of ' + LAB.E(String(n * (n + 1)))
      ));
    }

    function say() {
      var sum = n * (n + 1) / 2;
      api.setTakeaway(api.t(
        'مجموع ' + LAB.E('1…' + n) + ' = ' + LAB.E(String(sum)) + ' = ' + LAB.E(n + '×' + (n + 1) + '/2') + '. نسختين من الدرج بيكوّنوا مستطيلًا، فالمجموع نص مساحته — والزيادة في n بتربّع المجموع تقريبًا.',
        'The sum ' + LAB.E('1…' + n) + ' = ' + LAB.E(String(sum)) + ' = ' + LAB.E(n + '×' + (n + 1) + '/2') + '. Two staircases fill a rectangle, so the sum is half its area, and the total grows roughly with the square of n.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
