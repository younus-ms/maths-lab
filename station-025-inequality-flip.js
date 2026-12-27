LAB.define({
  id: 'inequality-flip', num: 25, category: 'equations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8l10 4-10 4"/><path d="M17 6v12"/></svg>',
  title: { ar: 'المتباينة: القسمة على سالب بتقلب الاتجاه', en: 'Inequalities: dividing by a negative flips the sign' },
  subtitle: { ar: 'ليه الاتجاه بيتقلب؟', en: 'Why the direction reverses' },
  card: {
    ar: 'اسحب معامل الـ ' + LAB.E('x') + ' للناحية السالبة وشوف علامة المتباينة بتتقلب — وعلى خط الأعداد المجال بيتقلب معاها.',
    en: 'Drag the coefficient into the negative and watch the inequality sign flip, with the solution set flipping on the number line.'
  },
  fact: {
    ar: 'اضرب أو اقسم متباينة على عدد سالب، لازم تقلب الإشارة: ' + LAB.E('−2x > 6') + ' ← اقسم على ' + LAB.E('−2') + ' ← ' + LAB.E('x < −3') + '. السبب إن الضرب في سالب بيعكس الترتيب: ' + LAB.E('2 < 5') + ' لكن ' + LAB.E('−2 > −5') + '. لو نسيت القلب، الحل بيطلع معكوس تمامًا — غلط صامت لأن العملية نفسها شكلها صح.',
    en: 'Multiplying or dividing an inequality by a negative number flips the sign: ' + LAB.E('−2x > 6') + ', divide by ' + LAB.E('−2') + ', ' + LAB.E('x < −3') + '. The reason is that multiplying by a negative reverses order: ' + LAB.E('2 < 5') + ' but ' + LAB.E('−2 > −5') + '. Forget the flip and the solution comes out exactly reversed — a silent error, because the step itself looks right.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي المعامل ' + LAB.E('−2') + ' والثابت ' + LAB.E('6') + '، وبعدين غيّر المعامل لـ' + LAB.E('2') + ' — الاتجاه بيفضل زي ما هو.',
    en: '<b>Try this:</b> set the coefficient to ' + LAB.E('−2') + ' and the constant to ' + LAB.E('6') + ', then change the coefficient to ' + LAB.E('2') + ': the direction no longer flips.'
  },
  schematic: false,
  source: { label: 'Inequality (mathematics)', url: 'https://en.wikipedia.org/wiki/Inequality_(mathematics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var a = -2, c = 6;      // a·x > c
    var handles = [];

    var mI = api.metric({ label: { ar: 'المتباينة', en: 'Inequality' } });
    var mS = api.metric({ label: { ar: 'الحل', en: 'Solution' } });
    var mF = api.metric({ label: { ar: 'اتقلبت؟', en: 'Flipped?' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'المعامل a', en: 'Coefficient a' }, min: -4, max: 4, step: 1, value: a,
      format: function (v) { return LAB.iso(String(v)); },
      oninput: function (v) { a = v === 0 ? 1 : v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الثابت c', en: 'Constant c' }, min: -8, max: 8, step: 1, value: c,
      format: function (v) { return LAB.iso(String(v)); },
      oninput: function (v) { c = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var flip = a < 0;
      var bound = c / a;                  // نقطة الحد
      var dir = (a > 0) ? '>' : '<';      // الاتجاه بعد القسمة

      LAB.label(ctx, (a === 1 ? 'x' : a === -1 ? '−x' : a + 'x') + ' > ' + c, w / 2, h * 0.16, {
        size: Math.min(34, w * 0.06), color: '#eaf1fa', mono: true, weight: '800'
      });
      LAB.label(ctx, api.t('اقسم على ' + a + ' ← ', 'divide by ' + a + ' → ') + 'x ' + dir + ' ' + (+bound.toFixed(3)),
        w / 2, h * 0.28, { size: 18, color: flip ? '#ef6472' : '#5bd97a', mono: true, weight: '800' });
      if (flip) {
        LAB.label(ctx, api.t('الإشارة اتقلبت لأن القسمة على سالب', 'the sign flipped because we divided by a negative'),
          w / 2, h * 0.37, { size: 12, color: '#ef6472' });
      }

      // خط الأعداد والمجال
      var x0 = 50, x1 = w - 50, y = h * 0.62;
      var LO = -10, HI = 10;
      function X(v) { return x0 + (v - LO) / (HI - LO) * (x1 - x0); }
      ctx.strokeStyle = 'rgba(150,185,220,0.55)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
      for (var v = LO; v <= HI; v += 2) {
        LAB.label(ctx, String(v), X(v), y + 16, { size: 10, color: '#6b7f99', mono: true });
        ctx.strokeStyle = 'rgba(120,160,200,0.3)';
        ctx.beginPath(); ctx.moveTo(X(v), y - 4); ctx.lineTo(X(v), y + 4); ctx.stroke();
      }

      // تظليل الحل
      var from = dir === '>' ? Math.max(LO, bound) : LO;
      var to = dir === '>' ? HI : Math.min(HI, bound);
      ctx.save();
      ctx.strokeStyle = flip ? 'rgba(239,100,114,0.85)' : 'rgba(91,217,122,0.85)';
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(X(from), y); ctx.lineTo(X(to), y); ctx.stroke();
      ctx.restore();
      LAB.dot(ctx, X(bound), y, { r: 7, fill: flip ? '#ef6472' : '#5bd97a', ring: '#fff' });
      LAB.label(ctx, 'x = ' + (+bound.toFixed(2)), X(bound), y - 22, { size: 12, color: '#eaf1fa', mono: true, weight: '800' });

      // مقبض المعامل (سحبه يغيّر الإشارة)
      handles = [{ id: 'a', x: X(bound), y: y, r: 24 }];

      mI.set((a === 1 ? 'x' : a + 'x') + '>' + c);
      mS.set('x' + dir + (+bound.toFixed(2)));
      mF.set(api.t(flip ? 'أيوة' : 'لأ', flip ? 'yes' : 'no'));
      mF.tone(flip ? '#ef6472' : '#5bd97a');
      note.set(api.t(
        'حدّ الحل ' + LAB.E('x = c/a = ' + c + '/' + a + ' = ' + (+bound.toFixed(3))),
        'The boundary is ' + LAB.E('x = c/a = ' + c + '/' + a + ' = ' + (+bound.toFixed(3)))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 50, x1 = st.w - 50;
        var v = Math.round(-10 + (p.x - x0) / (x1 - x0) * 20);
        // تحريك المقبض بيغيّر الثابت (نقطة الحد)
        c = Math.max(-8, Math.min(8, Math.round(v * a)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var flip = a < 0;
      var bound = c / a;
      var dir = (a > 0) ? '>' : '<';
      api.setTakeaway(api.t(
        LAB.E((a === 1 ? 'x' : a + 'x') + ' > ' + c) + ' ← ' + LAB.E('x ' + dir + ' ' + (+bound.toFixed(2))) +
        (flip ? ' — الإشارة اتقلبت لأن ' + LAB.E(String(a)) + ' سالب. لو ما قلبتش كنت هتطلع الحل المعكوس بالظبط.' : ' — الإشارة ما اتقلبتش لأن ' + LAB.E(String(a)) + ' موجب.'),
        LAB.E((a === 1 ? 'x' : a + 'x') + ' > ' + c) + ' → ' + LAB.E('x ' + dir + ' ' + (+bound.toFixed(2))) +
        (flip ? ': the sign flipped because ' + LAB.E(String(a)) + ' is negative. Without the flip you would get the exact opposite set.' : ': no flip, because ' + LAB.E(String(a)) + ' is positive.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
