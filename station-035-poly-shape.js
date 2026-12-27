LAB.define({
  id: 'poly-shape', num: 35, category: 'polynomials',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 6c5 0 5 12 9 12s4-12 9-12"/></svg>',
  title: { ar: 'شكل كثير الحدود: الدرجة بتحكم الأطراف', en: 'The shape of a polynomial: the degree rules the ends' },
  subtitle: { ar: 'السلوك عند الأطراف', en: 'End behaviour' },
  card: {
    ar: 'غيّر الدرجة وإشارة المعامل الأول. الأطراف بتتجه لنفس الاتجاه أو لاتجاهين مختلفين — والدرجة هي اللي بتحدد.',
    en: 'Change the degree and the sign of the leading term. The two ends head the same way or opposite ways, and the degree decides.'
  },
  fact: {
    ar: 'كثير الحدود من درجة ' + LAB.E('n') + ' طرفاه بيتصرفوا حسب ' + LAB.E('n') + ' وإشارة المعامل الأول. درجة زوجية: الطرفان لنفس الاتجاه (فوق-فوق لو المعامل موجب). درجة فردية: الطرفان متعاكسان. وعدد الجذور الحقيقية ما يزيدش عن ' + LAB.E('n') + '، والمنحنى بيقدر يلف ' + LAB.E('n − 1') + ' مرة على الأكثر. مثال: ' + LAB.E('x²') + ' و' + LAB.E('−x²') + ' الاتنين أطرافهم متساوية الاتجاه لكن معكوسة.',
    en: 'A polynomial of degree ' + LAB.E('n') + ' has ends that follow ' + LAB.E('n') + ' and the sign of its leading coefficient. Even degree: both ends go the same way (both up when the coefficient is positive). Odd degree: the ends go opposite ways. It has at most ' + LAB.E('n') + ' real roots and at most ' + LAB.E('n − 1') + ' turning points. For example ' + LAB.E('x²') + ' and ' + LAB.E('−x²') + ' both have ends pointing the same way, but flipped.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الدرجة ' + LAB.E('3') + ' والمعامل موجب — طرف فوق وطرف تحت. غيّر المعامل لسالب — الاتنين بيتعكسوا.',
    en: '<b>Try this:</b> set the degree to ' + LAB.E('3') + ' with a positive coefficient: one end up, one down. Flip the coefficient and both reverse.'
  },
  schematic: false,
  source: { label: 'Polynomial: degree and end behaviour', url: 'https://en.wikipedia.org/wiki/Polynomial' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var n = 3, sgn = 1;
    var g;

    var mD = api.metric({ label: { ar: 'الدرجة', en: 'Degree' } });
    var mE = api.metric({ label: { ar: 'الأطراف', en: 'Ends' } });
    var mT = api.metric({ label: { ar: 'أقصى عدد تحوّلات', en: 'Max turns' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الدرجة n', en: 'Degree n' }, min: 1, max: 6, step: 1, value: n,
      format: function (v) { return String(v); }, oninput: function (v) { n = v; draw(); say(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'إشارة المعامل الأول', en: 'Leading sign' },
      options: [{ value: 1, label: { ar: 'موجب', en: 'positive' } }, { value: -1, label: { ar: 'سالب', en: 'negative' } }],
      value: 1, onchange: function (v) { sgn = v; draw(); say(); }
    });

    // معاملات ثابتة عشان المنحنى يبان: مجموع بسيط بقوى x
    function f(x) {
      return sgn * (Math.pow(x, n) / Math.pow(3, n - 1) - (n > 1 ? 0.6 * x : 0));
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -4, xmax: 4, ymin: -5, ymax: 5, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 4, ticksY: 5 });
      LAB.curve(g, f, { color: '#37d6c2', width: 2.8 });

      // أسهم الأطراف
      var yl = f(-3.9), yr = f(3.9);
      var cl = Math.max(-4.6, Math.min(4.6, yl)), cr = Math.max(-4.6, Math.min(4.6, yr));
      LAB.arrow(ctx, g.X(-3.6), g.Y(0), g.X(-3.6), g.Y(cl), { color: 'rgba(247,178,63,0.9)', width: 2 });
      LAB.arrow(ctx, g.X(3.6), g.Y(0), g.X(3.6), g.Y(cr), { color: 'rgba(247,178,63,0.9)', width: 2 });
      LAB.label(ctx, cl > 0 ? '↑' : '↓', g.X(-3.6) - 14, g.Y(cl / 2), { size: 16, color: '#f7b23f' });
      LAB.label(ctx, cr > 0 ? '↑' : '↓', g.X(3.6) + 14, g.Y(cr / 2), { size: 16, color: '#f7b23f' });

      var same = (n % 2 === 0);
      LAB.label(ctx, (same ? api.t('طرفان لنفس الاتجاه', 'both ends the same way') : api.t('طرفان متعاكسان', 'ends opposite'))
        + '  ·  ' + (sgn > 0 ? api.t('معامل موجب', 'positive leading') : api.t('معامل سالب', 'negative leading')),
        w / 2, h - 20, { size: 12.5, color: '#93a6c0' });

      mD.set(String(n));
      mE.set(same ? api.t('نفس الاتجاه', 'same way') : api.t('متعاكسان', 'opposite'));
      mT.set(String(n - 1));
      note.set(api.t(
        'الحد الأعلى: ' + LAB.E(n + ' جذور') + ' و' + LAB.E((n - 1) + ' تحوّل') + ' على الأكثر.',
        'At most ' + LAB.E(n + ' real roots') + ' and ' + LAB.E((n - 1) + ' turning points') + '.'
      ));
    }

    function say() {
      var same = (n % 2 === 0);
      api.setTakeaway(api.t(
        'درجة ' + LAB.E(String(n)) + (same ? ' (زوجية)' : ' (فردية)') + ' ومعامل ' + (sgn > 0 ? 'موجب' : 'سالب') + ': ' +
        (same ? 'الطرفان بيتجهوا لنفس الاتجاه — ' + (sgn > 0 ? 'لأعلى' : 'لأسفل') + ' الاتنين.' : 'طرف لأعلى وطرف لأسفل.') +
        ' والدرجة كمان بتحدد أقصى عدد جذور (' + LAB.E(String(n)) + ').',
        'Degree ' + LAB.E(String(n)) + (same ? ' (even)' : ' (odd)') + ' with a ' + (sgn > 0 ? 'positive' : 'negative') + ' leading term: ' +
        (same ? 'both ends head the same way, ' + (sgn > 0 ? 'up' : 'down') + '.' : 'one end up, one end down.') +
        ' The degree also caps the number of real roots at ' + LAB.E(String(n)) + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
