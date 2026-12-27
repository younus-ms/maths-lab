LAB.define({
  id: 'transform-graph', num: 30, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 17c4 0 4-10 9-10s5 10 9 10"/><path d="M3 7h5M3 7v5"/></svg>',
  title: { ar: 'تحويلات المنحنى: الداخل والخارج', en: 'Graph transformations: inside and outside' },
  subtitle: { ar: 'f(x − a) + b', en: 'f(x − a) + b' },
  card: {
    ar: 'اسحب المنحنى. الحركة جوه القوس بتعمل العكس من اللي متوقع، والحركة بره بتعمل اللي متوقع.',
    en: 'Drag the curve. A change inside the bracket does the opposite of what you expect; a change outside does what you expect.'
  },
  fact: {
    ar: LAB.E('f(x − a)') + ' بيزح المنحنى يمين ' + LAB.E('a') + ' (مش شمال!) لأن المدخل بقى بيحتاج ' + LAB.E('a') + ' زيادة عشان يطلع نفس القيمة. و' + LAB.E('f(x) + b') + ' بيزحه فوق ' + LAB.E('b') + '. الضرب في ' + LAB.E('−1') + ' جوه بيعكس أفقيًا، وبره بيعكس رأسيًا. القاعدة: التغيير الجوهري بيأثر في ' + LAB.E('x') + ' نفسه، فبيشتغل بالعكس.',
    en: LAB.E('f(x − a)') + ' shifts the curve right by ' + LAB.E('a') + ', not left: the input now needs an extra ' + LAB.E('a') + ' to reach the same value. ' + LAB.E('f(x) + b') + ' shifts it up by ' + LAB.E('b') + '. Multiplying by ' + LAB.E('−1') + ' inside reflects horizontally, outside vertically. The rule: a change inside acts on ' + LAB.E('x') + ' itself, so it runs backwards.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = ' + LAB.E('2') + ': المنحنى بيتحرك يمين ' + LAB.E('2') + '. ولو كانت ' + LAB.E('f(x + 2)') + ' كان اتحرك شمال.',
    en: '<b>Try this:</b> set a = ' + LAB.E('2') + ': the curve moves right by ' + LAB.E('2') + '. With ' + LAB.E('f(x + 2)') + ' it would have moved left.'
  },
  schematic: false,
  source: { label: 'Function transformation', url: 'https://en.wikipedia.org/wiki/Function_transformation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = 0, b = 0;
    var handles = [], g;

    var mA = api.metric({ label: { ar: 'الإزاحة الأفقية a', en: 'Shift a' } });
    var mB = api.metric({ label: { ar: 'الإزاحة الرأسية b', en: 'Shift b' } });
    var mR = api.metric({ label: { ar: 'القاعدة', en: 'Rule' } });
    var note = api.ui.note(api.panel, '');

    function base(x) { return 0.5 * x * x - 2; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -8, xmax: 8, ymin: -6, ymax: 10, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 8, ticksY: 8 });

      // المنحنى الأصلي باهت
      LAB.curve(g, base, { color: 'rgba(147,166,192,0.45)', width: 2, dash: [5, 5] });
      LAB.label(ctx, 'f(x)', g.X(-7.4), g.Y(base(-7.4)) - 10, { size: 11, color: '#93a6c0', mono: true, align: 'left' });

      // المنحنى المحوَّل
      LAB.curve(g, function (x) { return base(x - a) + b; }, { color: '#37d6c2', width: 2.8 });

      // الرأس الأصلي والمحوَّل
      var vx = a, vy = base(0) + b;
      LAB.dot(ctx, g.X(0), g.Y(base(0)), { r: 5, fill: 'rgba(147,166,192,0.8)' });
      LAB.dot(ctx, g.X(vx), g.Y(vy), { r: 8, fill: '#37d6c2' });
      LAB.label(ctx, '(' + (+vx.toFixed(1)) + ', ' + (+vy.toFixed(1)) + ')', g.X(vx), g.Y(vy) - 18, {
        size: 11.5, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.7)'
      });

      handles = [{ id: 'v', x: g.X(vx), y: g.Y(vy), r: 28 }];

      var rule = 'g(x) = f(x' + (a === 0 ? '' : (a > 0 ? ' − ' + a : ' + ' + (-a))) + ')' + (b === 0 ? '' : (b > 0 ? ' + ' + b : ' − ' + (-b)));
      LAB.label(ctx, rule, g.X(-7.4), g.Y(9.2), { size: 13, color: '#eaf1fa', mono: true, align: 'left', weight: '800' });

      mA.set(String(a)); mB.set(String(b)); mR.set('f(x' + (a >= 0 ? '−' : '+') + Math.abs(a) + ')');
      note.set(api.t(
        'الرأس اتحرك من ' + LAB.E('(0, −2)') + ' لـ' + LAB.E('(' + (+vx.toFixed(1)) + ', ' + (+vy.toFixed(1)) + ')'),
        'The vertex moved from ' + LAB.E('(0, −2)') + ' to ' + LAB.E('(' + (+vx.toFixed(1)) + ', ' + (+vy.toFixed(1)) + ')')
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        a = Math.max(-6, Math.min(6, Math.round(g.ix(p.x))));
        b = Math.max(-5, Math.min(8, Math.round(g.iy(p.y) - base(0))));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        LAB.E('f(x ' + (a >= 0 ? '− ' + a : '+ ' + (-a)) + ')' + (b === 0 ? '' : b > 0 ? ' + ' + b : ' − ' + (-b))) + ': المنحنى اتحرك ' + LAB.E(String(a)) + ' يمين و' + LAB.E(String(b)) + ' فوق. الجزء الجوهري (الـ' + LAB.E('a') + ') بيتحرك عكس إشارته، والخارجي (' + LAB.E('b') + ') مع إشارته.',
        LAB.E('f(x ' + (a >= 0 ? '− ' + a : '+ ' + (-a)) + ')' + (b === 0 ? '' : b > 0 ? ' + ' + b : ' − ' + (-b))) + ': the curve moved ' + LAB.E(String(a)) + ' right and ' + LAB.E(String(b)) + ' up. The inside change (' + LAB.E('a') + ') moves against its sign; the outside one (' + LAB.E('b') + ') moves with it.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
