LAB.define({
  id: 'percent-change', num: 99, category: 'percent',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 19L19 5"/><circle cx="7" cy="7" r="2.4"/><circle cx="17" cy="17" r="2.4"/></svg>',
  title: { ar: 'النسبة المئوية: الزيادة والتغيير', en: 'Percentages: increase and percent change' },
  subtitle: { ar: 'من أي أساس بنحسب؟', en: 'Which base are we measuring from?' },
  card: {
    ar: 'حرّك النسبة والأساس وشوف القيمة والتغيير. جرّب زيادة 20% ثم خصم 20% — مش بترجع لنفس الرقم.',
    en: 'Move the percentage and the base to see the amount and the change. Try +20% then −20%: you do not land back where you started.'
  },
  fact: {
    ar: 'زيادة ' + LAB.E('p%') + ' على أساس ' + LAB.E('N') + ' تعني الضرب في ' + LAB.E('(1 + p/100)') + '، والخصم يعني الضرب في ' + LAB.E('(1 − p/100)') + '. ولهذا الزيادة ثم الخصم بنفس النسبة مش بترجع الأصل: ' + LAB.E('1.2 × 0.8 = 0.96') + '، أي خسارة ' + LAB.E('4%') + '. والتغيير المئوي نفسه ' + LAB.E('(الجديد − القديم) / القديم × 100') + ' — الأساس هو القديم، وده اللي بيتغيّر حسب اتجاه السؤال. و«النسبة من كام» بتنحل بالقسمة، مش بالضرب.',
    en: 'A ' + LAB.E('p%') + ' increase on a base ' + LAB.E('N') + ' multiplies by ' + LAB.E('(1 + p/100)') + '; a discount multiplies by ' + LAB.E('(1 − p/100)') + '. That is why an increase then the same percentage decrease does not return to the start: ' + LAB.E('1.2 × 0.8 = 0.96') + ', a ' + LAB.E('4%') + ' loss. Percent change itself is ' + LAB.E('(new − old) / old × 100') + ', with the old value as the base, which changes depending on which direction you ask. And “percent of what” is answered by dividing, not multiplying.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> +20% ثم −20% على 100: بتوصل ' + LAB.E('96') + ' مش ' + LAB.E('100') + '.',
    en: '<b>Try this:</b> +20% then −20% on 100 lands at ' + LAB.E('96') + ', not ' + LAB.E('100') + '.'
  },
  schematic: false,
  source: { label: 'Percentage; relative change', url: 'https://en.wikipedia.org/wiki/Relative_change_and_difference' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    var p = 20, base = 250, dir = 1;

    var mAmount = api.metric({ label: { ar: 'القيمة الجديدة', en: 'New value' } });
    var mDiff = api.metric({ label: { ar: 'التغيير', en: 'Change' } });
    var mBack = api.metric({ label: { ar: 'للرجوع', en: 'To return' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'النسبة p', en: 'Percent p' }, min: 1, max: 100, step: 1, value: p,
      format: function (v) { return LAB.iso(v + '%'); }, oninput: function (v) { p = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الأساس N', en: 'Base N' }, min: 50, max: 1000, step: 10, value: base,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { base = v; draw(); say(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'الاتجاه', en: 'Direction' },
      options: [
        { value: 1, label: api.t('زيادة', 'increase') },
        { value: -1, label: api.t('خصم', 'decrease') }
      ],
      value: dir,
      onchange: function (v) { dir = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var factor = 1 + dir * p / 100;
      var value = base * factor;
      var change = value - base;

      var barW = w * 0.62, barH = 46;
      var bx = w / 2 - barW / 2, by = 74;
      var maxV = Math.max(base, value) * 1.08;

      // شريط الأساس
      ctx.save();
      ctx.fillStyle = 'rgba(147,166,192,0.22)';
      ctx.fillRect(bx, by, barW * (base / maxV), barH);
      ctx.restore();
      LAB.label(ctx, 'base ' + base, bx + barW * (base / maxV) + 44, by + barH / 2,
        { size: 12, color: '#93a6c0', mono: true });

      // شريط القيمة الجديدة
      ctx.save();
      ctx.fillStyle = dir > 0 ? 'rgba(91,217,122,0.35)' : 'rgba(255,125,144,0.32)';
      ctx.fillRect(bx, by + barH + 26, barW * (value / maxV), barH);
      ctx.restore();
      LAB.label(ctx, 'new ' + LAB.nice(value, 2), bx + barW * (value / maxV) + 52, by + barH * 1.5 + 26,
        { size: 12, color: dir > 0 ? '#5bd97a' : '#ff7d90', mono: true });

      // الجزء المتغيّر
      var x1 = bx + Math.min(base, value) / maxV * barW;
      var x2 = bx + Math.max(base, value) / maxV * barW;
      ctx.save();
      ctx.fillStyle = dir > 0 ? 'rgba(91,217,122,0.75)' : 'rgba(255,125,144,0.7)';
      ctx.fillRect(x1, by + barH + 26, x2 - x1, barH);
      ctx.restore();
      LAB.label(ctx, (change >= 0 ? '+' : '') + LAB.nice(change, 2), (x1 + x2) / 2, by + barH + 26 + barH + 18,
        { size: 13, color: dir > 0 ? '#5bd97a' : '#ff7d90', mono: true, weight: '800' });

      LAB.label(ctx, base + ' × (1 ' + (dir > 0 ? '+' : '−') + ' ' + p + '/100) = ' + base + ' × ' + factor.toFixed(2) + ' = ' + LAB.nice(value, 2),
        w / 2, h - 44, { size: 13.5, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, 'to undo: divide by ' + factor.toFixed(2) + ', i.e. ' + ((1 / factor - 1) * 100).toFixed(1) + '% ' + (dir > 0 ? 'decrease' : 'increase'),
        w / 2, h - 18, { size: 12, color: '#9a8cf8', mono: true });

      mAmount.set(LAB.nice(value, 2));
      mDiff.set((change >= 0 ? '+' : '') + LAB.nice(change, 2));
      mBack.set(((1 / factor - 1) * 100).toFixed(1) + '%');
      note.set(api.t(
        'التغيير المئوي هنا ' + LAB.E((change / base * 100).toFixed(1) + '%') + ' لأن الأساس هو ' + LAB.E(String(base)) + '.',
        'The percent change here is ' + LAB.E((change / base * 100).toFixed(1) + '%') + ' because the base is ' + LAB.E(String(base)) + '.'
      ));
    }

    function say() {
      var factor = 1 + dir * p / 100;
      var value = base * factor;
      api.setTakeaway(api.t(
        (dir > 0 ? 'زيادة ' : 'خصم ') + LAB.E(p + '%') + ' على ' + LAB.E(String(base)) + ' تدّي ' + LAB.E(LAB.nice(value, 2)) + '. ' +
          'ولو رجعت عكست نفس النسبة على الناتج مش هتوصل ' + LAB.E(String(base)) + ': محتاج ' + LAB.E(Math.abs((1 / factor - 1) * 100).toFixed(1) + '%') + ' في الاتجاه العكسي، لأن الأساس اتغيّر.',
        (dir > 0 ? 'A ' : 'A ') + LAB.E(p + '%') + (dir > 0 ? ' increase' : ' decrease') + ' on ' + LAB.E(String(base)) + ' gives ' + LAB.E(LAB.nice(value, 2)) + '. ' +
          'Reversing the same percentage on the result does not bring you back to ' + LAB.E(String(base)) + ': you need ' + LAB.E(Math.abs((1 / factor - 1) * 100).toFixed(1) + '%') + ' the other way, because the base moved.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
