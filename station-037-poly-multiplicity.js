LAB.define({
  id: 'poly-multiplicity', num: 37, category: 'polynomials',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 18c4 0 4-12 8-12s4 12 8 12"/><path d="M11 18h2"/></svg>',
  title: { ar: 'تعدّد الجذر: بيقطع ولا بيلمس؟', en: 'Multiplicity: crossing or just touching?' },
  subtitle: { ar: 'قوة العامل (x − r)^k', en: 'The power of the factor (x − r)^k' },
  card: {
    ar: 'غيّر أس العامل وشوف المنحنى عند الجذر: أس فردي بيقطع، وزوجي بيلمس ويرجع.',
    en: 'Change the exponent on the factor and watch the curve at the root: an odd power crosses, an even power touches and turns back.'
  },
  fact: {
    ar: 'لو العامل ' + LAB.E('(x − r)') + ' مرفوع لأس ' + LAB.E('k') + '، فالجذر ' + LAB.E('r') + ' تعدّده ' + LAB.E('k') + '. ' + LAB.E('k') + ' فردي ← المنحنى بيقطع المحور. ' + LAB.E('k') + ' زوجي ← بيلمس المحور ويرجع لنفس الناحية. وكل ما ' + LAB.E('k') + ' يكبر المنحنى بيبقى أفلطح عند الجذر — ده معنى «تعدّد» بشكل محسوس.',
    en: 'When the factor ' + LAB.E('(x − r)') + ' carries exponent ' + LAB.E('k') + ', the root ' + LAB.E('r') + ' has multiplicity ' + LAB.E('k') + '. Odd ' + LAB.E('k') + ': the curve crosses the axis. Even ' + LAB.E('k') + ': it touches and turns back. As ' + LAB.E('k') + ' grows the curve flattens at the root, which is what multiplicity feels like.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي k = ' + LAB.E('2') + ' — لمسة. بعدين k = ' + LAB.E('3') + ' — قطع. الفرق في الأس بس.',
    en: '<b>Try this:</b> set k = ' + LAB.E('2') + ' for a touch, then k = ' + LAB.E('3') + ' for a crossing. Only the exponent changed.'
  },
  schematic: false,
  source: { label: 'Multiplicity of a root', url: 'https://en.wikipedia.org/wiki/Multiplicity_(mathematics)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var k = 2, r = 1;
    var handles = [], g;

    var mK = api.metric({ label: { ar: 'التعدّد k', en: 'Multiplicity k' } });
    var mB = api.metric({ label: { ar: 'السلوك', en: 'Behaviour' } });
    var mF = api.metric({ label: { ar: 'الشكل', en: 'Form' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'التعدّد k', en: 'Multiplicity k' }, min: 1, max: 4, step: 1, value: k,
      format: function (v) { return String(v); }, oninput: function (v) { k = v; draw(); say(); }
    });

    function p(x) { return 0.4 * Math.pow(x - r, k); }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -4, xmax: 6, ymin: -8, ymax: 8, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 5, ticksY: 6 });
      LAB.curve(g, p, { color: '#37d6c2', width: 2.8 });

      LAB.dot(ctx, g.X(r), g.Y(0), { r: 8, fill: '#f7b23f' });
      LAB.label(ctx, 'r = ' + r, g.X(r), g.Y(0) - 22, { size: 11.5, color: '#f7b23f', mono: true, weight: '800' });

      handles = [{ id: 'r', x: g.X(r), y: g.Y(0), r: 24 }];

      var odd = k % 2 === 1;
      LAB.label(ctx, (odd ? api.t('أس فردي: بيقطع المحور', 'odd power: crosses the axis') : api.t('أس زوجي: بيلمس ويرجع', 'even power: touches and turns back')),
        w / 2, h - 20, { size: 13, color: odd ? '#5bd97a' : '#f7b23f' });

      mK.set(String(k));
      mB.set(odd ? api.t('قطع', 'crosses') : api.t('لمس', 'touches'));
      mB.tone(odd ? '#5bd97a' : '#f7b23f');
      mF.set('0.4(x − ' + r + ')^' + k);
      note.set(api.t(
        'العامل ' + LAB.E('(x − ' + r + ')^' + k) + ' بيصفّر المنحنى عند ' + LAB.E(String(r)) + ' بتعدّد ' + LAB.E(String(k)),
        'The factor ' + LAB.E('(x − ' + r + ')^' + k) + ' zeroes the curve at ' + LAB.E(String(r)) + ' with multiplicity ' + LAB.E(String(k))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, pt) {
        if (!g) return;
        r = Math.max(-3, Math.min(5, Math.round(g.ix(pt.x))));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var odd = k % 2 === 1;
      api.setTakeaway(api.t(
        'التعدّد ' + LAB.E(String(k)) + ': ' + (odd ? 'فردي، فالمنحنى بيقطع المحور عند ' + LAB.E(String(r)) + ' وبيكمل.' : 'زوجي، فالمنحنى بيلمس المحور عند ' + LAB.E(String(r)) + ' ويرجع لنفس الناحية.') + ' شكل الجذر هو اللي بيقول التعدّد، مش العدد نفسه.',
        'Multiplicity ' + LAB.E(String(k)) + ': ' + (odd ? 'odd, so the curve crosses at ' + LAB.E(String(r)) + ' and continues.' : 'even, so the curve touches at ' + LAB.E(String(r)) + ' and turns back.') + ' The shape at the root reveals the multiplicity, not the number itself.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
