LAB.define({
  id: 'log-scale', num: 41, category: 'logs',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20h16"/><path d="M4 16h3M9 12h3M14 8h3M19 4h1"/></svg>',
  title: { ar: 'السلم اللوغاريتمي: مسافات متساوية، أضعاف متساوية', en: 'A log scale: equal steps, equal ratios' },
  subtitle: { ar: 'ليه 1 و10 و100 على نفس المسافة', en: 'Why 1, 10 and 100 sit equally far apart' },
  card: {
    ar: 'بدّل بين السلم الخطي واللوغاريتمي: نفس الأرقام بتترتب بشكل مختلف تمامًا.',
    en: 'Switch between a linear and a log scale: the same numbers arrange completely differently.'
  },
  fact: {
    ar: 'في السلم الخطي المسافة بتقيس الفرق، وفي اللوغاريتمي بتقيس النسبة. فـ' + LAB.E('1, 10, 100, 1,000') + ' في اللوغاريتمي على مسافات متساوية لأن كل خطوة ضرب في ' + LAB.E('10') + '. ده اللي بيخلي الأرقام الصغيرة تبان، ولذلك الديسيبل ودرجة الحموضة ومقياس الزلازل كلها لوغاريتمية. النمو الأُسّي بيبان خطًّا مستقيمًا على سلم لوغاريتمي.',
    en: 'On a linear scale distance measures difference; on a log scale it measures ratio. So ' + LAB.E('1, 10, 100, 1,000') + ' are evenly spaced on a log scale, each step a factor of ' + LAB.E('10') + '. That is what lets small values stay visible, and why decibels, pH and earthquake magnitude are logarithmic. Exponential growth appears as a straight line on a log scale.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> بدّل للسلم اللوغاريتمي — المسافة بين ' + LAB.E('1') + ' و' + LAB.E('10') + ' بتبقى زي المسافة بين ' + LAB.E('100') + ' و' + LAB.E('1,000') + '.',
    en: '<b>Try this:</b> switch to the log scale: the gap from ' + LAB.E('1') + ' to ' + LAB.E('10') + ' becomes the same as from ' + LAB.E('100') + ' to ' + LAB.E('1,000') + '.'
  },
  schematic: false,
  source: { label: 'Logarithmic scale', url: 'https://en.wikipedia.org/wiki/Logarithmic_scale' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var isLog = false;
    var handles = [];

    var mS = api.metric({ label: { ar: 'السلم', en: 'Scale' } });
    var mG = api.metric({ label: { ar: 'مسافة 1→10', en: 'Gap 1→10' } });
    var mH = api.metric({ label: { ar: 'مسافة 100→1000', en: 'Gap 100→1000' } });
    var note = api.ui.note(api.panel, '');

    api.ui.segmented(api.panel, {
      label: { ar: 'نوع السلم', en: 'Scale type' },
      options: [{ value: 'lin', label: { ar: 'خطي', en: 'linear' } }, { value: 'log', label: { ar: 'لوغاريتمي', en: 'log' } }],
      value: 'lin', onchange: function (v) { isLog = (v === 'log'); draw(); say(); }
    });

    var marks = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var x0 = 50, x1 = w - 50, y = h * 0.52;
      function X(v) {
        if (isLog) return x0 + (Math.log10(v) / 3) * (x1 - x0);
        return x0 + (v / 1000) * (x1 - x0);
      }

      ctx.strokeStyle = 'rgba(150,185,220,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();

      marks.forEach(function (v) {
        var px = X(v);
        ctx.strokeStyle = 'rgba(120,160,200,0.5)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, y - 6); ctx.lineTo(px, y + 6); ctx.stroke();
        LAB.label(ctx, String(v), px, y + 22, { size: 10, color: '#93a6c0', mono: true });
      });

      // المسافتان المرجعيتان
      function span(a, b, color, dy) {
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(X(a), y + dy); ctx.lineTo(X(b), y + dy); ctx.stroke();
        ctx.restore();
      }
      span(1, 10, 'rgba(55,214,194,0.85)', -34);
      span(100, 1000, 'rgba(247,178,63,0.85)', -54);
      LAB.label(ctx, '1 → 10', (X(1) + X(10)) / 2, y - 48, { size: 10, color: '#37d6c2', mono: true });
      LAB.label(ctx, '100 → 1000', (X(100) + X(1000)) / 2, y - 68, { size: 10, color: '#f7b23f', mono: true });

      LAB.label(ctx, isLog ? api.t('سلم لوغاريتمي: خطوات متساوية = أضعاف متساوية', 'log scale: equal steps, equal ratios')
        : api.t('سلم خطي: خطوات متساوية = فروق متساوية', 'linear scale: equal steps, equal differences'),
        w / 2, h - 24, { size: 13, color: '#eaf1fa' });

      var gap1 = Math.abs(X(10) - X(1)), gap2 = Math.abs(X(1000) - X(100));
      mS.set(isLog ? api.t('لوغاريتمي', 'log') : api.t('خطي', 'linear'));
      mG.set(Math.round(gap1) + 'px');
      mH.set(Math.round(gap2) + 'px');
      note.set(api.t(
        'النسبة بين المسافتين: ' + LAB.E((gap1 / gap2).toFixed(2)),
        'Ratio of the two gaps: ' + LAB.E((gap1 / gap2).toFixed(2))
      ));
    }

    function say() {
      api.setTakeaway(api.t(
        isLog ? 'على السلم اللوغاريتمي المسافتين متساويتين لأن ' + LAB.E('10/1 = 1000/100 = 10') + ' — النسبة هي اللي بتتقاس، مش الفرق.'
          : 'على السلم الخطي المسافة بين ' + LAB.E('100') + ' و' + LAB.E('1000') + ' أكبر 11 مرة من المسافة بين ' + LAB.E('1') + ' و' + LAB.E('10') + ' — الفرق هو اللي بتتقاس.',
        isLog ? 'On the log scale the two gaps are equal because ' + LAB.E('10/1 = 1000/100 = 10') + ': the ratio is measured, not the difference.'
          : 'On the linear scale the gap from ' + LAB.E('100') + ' to ' + LAB.E('1000') + ' is eleven times the gap from ' + LAB.E('1') + ' to ' + LAB.E('10') + ': the difference is what gets measured.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
