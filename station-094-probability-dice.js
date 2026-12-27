LAB.define({
  id: 'probability-dice', num: 94, category: 'combinatorics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.4" fill="currentColor"/><circle cx="15" cy="15" r="1.4" fill="currentColor"/><circle cx="15" cy="9" r="1.4" fill="currentColor"/><circle cx="9" cy="15" r="1.4" fill="currentColor"/></svg>',
  title: { ar: 'الاحتمال: عدّ الحالات ورمي النرد', en: 'Probability: count the cases, then roll' },
  subtitle: { ar: 'الاحتمال النظري مقابل التكرار المشاهد', en: 'Theoretical probability against observed frequency' },
  card: {
    ar: 'اختار شرطًا للنرد وارميه مئات المرات — وشوف التكرار المشاهد بيقرب من الاحتمال النظري كل ما الرميات تزيد.',
    en: 'Pick a condition on the die, roll it hundreds of times, and watch the observed frequency close in on the theoretical probability.'
  },
  fact: {
    ar: 'الاحتمال النظري ' + LAB.E('P = (عدد الحالات المناسبة) / (عدد الحالات الممكنة)') + ' لو كل الحالات متساوية الاحتمال. للنرد المتوازن ' + LAB.E('P(زوجي) = 3/6 = 0.5') + '. والتكرار المشاهد من التجربة بيقترب من النظري كل ما عدد المحاولات زاد (قانون الأعداد الكبيرة) لكنه مش لازم يساويه بالظبط — الفرق بيرجع لصفر بمعدل ' + LAB.E('1/√n') + '، وده اللي بيفسّر إن 10 رميات ممكن تدي 7 صور ومش معناه إن النرد مغشوش.',
    en: 'The theoretical probability ' + LAB.E('P = (favourable outcomes) / (possible outcomes)') + ' holds when outcomes are equally likely. For a fair die ' + LAB.E('P(even) = 3/6 = 0.5') + '. The frequency you actually observe approaches the theoretical value as trials grow (the law of large numbers) but need not equal it: the gap shrinks like ' + LAB.E('1/√n') + ', which is why 10 tosses can give 7 heads without the coin being biased.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ارمي 20 مرة، ثم 500 مرة — شوف المسافة بين العمودين بتقصر.',
    en: '<b>Try this:</b> roll 20 times, then 500, and watch the gap between the bars shrink.'
  },
  schematic: false,
  source: { label: 'Probability; law of large numbers', url: 'https://en.wikipedia.org/wiki/Law_of_large_numbers' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var cond = 0;             // 0 زوجي، 1 أكبر من 4، 2 ستة، 3 فردي
    var hits = 0, rolls = 0;
    var history = [];

    var mTheo = api.metric({ label: { ar: 'النظري', en: 'Theoretical' } });
    var mObs = api.metric({ label: { ar: 'المشاهد', en: 'Observed' } });
    var mN = api.metric({ label: { ar: 'عدد الرميات', en: 'Rolls' } });
    var note = api.ui.note(api.panel, '');

    var conds = [
      { ar: 'زوجي', en: 'even', fav: [2, 4, 6] },
      { ar: 'أكبر من 4', en: 'greater than 4', fav: [5, 6] },
      { ar: 'بالظبط 6', en: 'exactly 6', fav: [6] },
      { ar: 'أولي', en: 'prime', fav: [2, 3, 5] }
    ];

    api.ui.segmented(api.panel, {
      label: { ar: 'الشرط', en: 'Condition' },
      options: conds.map(function (c, i) { return { value: i, label: c.ar }; }),
      value: cond,
      onchange: function (v) { cond = v; hits = 0; rolls = 0; history = []; draw(); say(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ارمِ 20 مرة', en: 'Roll 20 times' },
      onclick: function () { roll(20); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ارمِ 500 مرة', en: 'Roll 500 times' },
      onclick: function () { roll(500); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'ابدأ من جديد', en: 'Reset' },
      onclick: function () { hits = 0; rolls = 0; history = []; draw(); say(); }
    });

    function roll(k) {
      var fav = conds[cond].fav;
      for (var i = 0; i < k; i++) {
        var v = 1 + Math.floor(Math.random() * 6);
        var hit = fav.indexOf(v) >= 0;
        if (hit) hits++;
        rolls++;
        history.push(hit ? 1 : 0);
      }
      draw(); say();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var theo = conds[cond].fav.length / 6;
      var obs = rolls ? hits / rolls : 0;

      // النرد الستة، مع تعليم الوجوه المناسبة
      var faces = [1, 2, 3, 4, 5, 6];
      var fw = Math.min(56, (w - 100) / 6);
      var fx = w / 2 - (6 * fw) / 2 + fw / 2;
      var fy = 74;
      faces.forEach(function (v, i) {
        var x = fx + i * fw;
        var good = conds[cond].fav.indexOf(v) >= 0;
        ctx.save();
        ctx.fillStyle = good ? 'rgba(55,214,194,0.20)' : 'rgba(147,166,192,0.08)';
        ctx.strokeStyle = good ? 'rgba(55,214,194,0.9)' : 'rgba(147,166,192,0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - fw / 2 + 5, fy - 24, fw - 10, 48, 9);
        else ctx.rect(x - fw / 2 + 5, fy - 24, fw - 10, 48);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(v), x, fy + 1, { size: 16, color: good ? '#7ff0dd' : '#93a6c0', mono: true, weight: '800' });
      });
      LAB.label(ctx, 'favourable: ' + conds[cond].fav.join(', ') + ' of 6', w / 2, fy - 46,
        { size: 12, color: '#93a6c0', mono: true });

      // عمودان: نظري ومشاهد
      var baseY = h - 66, maxH = h * 0.36;
      var bw = 66;
      [[theo, 'theoretical', '#9a8cf8', w / 2 - 60], [obs, 'observed', '#f7b23f', w / 2 + 60]].forEach(function (bar) {
        var bh = bar[0] * maxH;
        ctx.save();
        ctx.fillStyle = bar[2];
        ctx.globalAlpha = 0.75;
        ctx.fillRect(bar[3] - bw / 2, baseY - bh, bw, bh);
        ctx.restore();
        LAB.label(ctx, (bar[0] * 100).toFixed(1) + '%', bar[3], baseY - bh - 14, { size: 13, color: bar[2], mono: true, weight: '800' });
        LAB.label(ctx, bar[1], bar[3], baseY + 14, { size: 11, color: '#93a6c0', mono: true });
      });
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.6)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(w / 2 - 110, baseY); ctx.lineTo(w / 2 + 110, baseY); ctx.stroke();
      ctx.restore();

      LAB.label(ctx, 'hits ' + hits + ' / rolls ' + rolls, w / 2, h - 16,
        { size: 13, color: '#eaf1fa', mono: true, weight: '800' });

      mTheo.set((theo * 100).toFixed(1) + '%');
      mObs.set(rolls ? (obs * 100).toFixed(1) + '%' : '—');
      mN.set(String(rolls));
      note.set(rolls
        ? api.t(
          'الفرق بين العمودين ' + LAB.E((Math.abs(obs - theo) * 100).toFixed(1) + ' نقطة') + ' — بيكبر ويصغر عشوائيًا لكنه بيضيق مع زيادة الرميات.',
          'The bars differ by ' + LAB.E((Math.abs(obs - theo) * 100).toFixed(1) + ' points') + ': it wanders, but narrows as rolls pile up.'
        )
        : api.t('لسه مفيش رميات. ابدأ بـ 20 وشوف، ثم زوّد لـ 500.', 'No rolls yet. Start with 20, then push it to 500.'));
    }

    function say() {
      var theo = conds[cond].fav.length / 6;
      var obs = rolls ? hits / rolls : 0;
      api.setTakeaway(api.t(
        'الاحتمال النظري ' + LAB.E(theo.toFixed(3)) + ' من ' + LAB.E(conds[cond].fav.length + '/6') + '، والمشاهد ' + LAB.E(rolls ? obs.toFixed(3) : '—') + '. ' +
          (rolls > 100 ? 'التجربة اتقاربت من النظري، وده معنى قانون الأعداد الكبيرة — مش ضمان إن كل تجربة صغيرة هتطابق.' : 'لسه العينة صغيرة؛ ارمي أكتر وشوف التقارب.'),
        'The theoretical probability is ' + LAB.E(theo.toFixed(3)) + ' from ' + LAB.E(conds[cond].fav.length + '/6') + ', and the observed one is ' + LAB.E(rolls ? obs.toFixed(3) : '—') + '. ' +
          (rolls > 100 ? 'The experiment has closed in on theory, which is what the law of large numbers says, not a promise that every small sample will match.' : 'The sample is still small; roll more and watch it converge.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
