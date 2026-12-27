LAB.define({
  id: 'euclid-gcd', num: 87, category: 'numbertheory',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 16h10M14 16v-8"/></svg>',
  title: { ar: 'خوارزمية إقليدس: القاسم المشترك الأكبر', en: 'Euclid’s algorithm: the greatest common divisor' },
  subtitle: { ar: 'اقسم وخذ الباقي حتى يوصل صفر', en: 'Divide, take the remainder, repeat until zero' },
  card: {
    ar: 'غيّر العددين وشوف خطوات إقليدس بتتنفّذ: كل خطوة بتستبدل الزوج بباقي القسمة، والباقي بيصغر لحد ما يوصل صفر.',
    en: 'Change the two numbers and watch Euclid’s steps run: each step replaces the pair with a remainder, shrinking until it hits zero.'
  },
  fact: {
    ar: 'القاسم المشترك الأكبر ' + LAB.E('gcd(a, b)') + ' هو أكبر عدد يقسم الاتنين. خوارزمية إقليدس: ' + LAB.E('gcd(a, b) = gcd(b, a mod b)') + ' وبتقف لما الباقي يبقى صفر، فالجواب هو آخر باقي غير صفري. السبب إن أي قاسم مشترك لـ' + LAB.E('a') + ' و' + LAB.E('b') + ' بيقسم ' + LAB.E('a − qb') + ' كمان، فمجموعة القواسم المشتركة ما بتتغيّرش. عدد الخطوات صغير جدًا حتى لأعداد ضخمة — عشان كده هي الطريقة العملية.',
    en: 'The greatest common divisor ' + LAB.E('gcd(a, b)') + ' is the largest number dividing both. Euclid’s algorithm uses ' + LAB.E('gcd(a, b) = gcd(b, a mod b)') + ' and stops when the remainder is zero, leaving the last nonzero remainder as the answer. The reason: any common divisor of ' + LAB.E('a') + ' and ' + LAB.E('b') + ' also divides ' + LAB.E('a − qb') + ', so the set of common divisors never changes. The step count stays tiny even for huge numbers, which is why this is the practical method.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي العددين متساويين — الخطوة الأولى بتنتهي فورًا. وخلّيهم أوليين لبعض — آخر باقي بيطلع ' + LAB.E('1') + '.',
    en: '<b>Try this:</b> make the numbers equal and the first step ends at once; make them coprime and the last nonzero remainder is ' + LAB.E('1') + '.'
  },
  schematic: false,
  source: { label: 'Euclidean algorithm', url: 'https://en.wikipedia.org/wiki/Euclidean_algorithm' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var a = 84, b = 36;

    var mG = api.metric({ label: { ar: 'gcd', en: 'gcd' } });
    var mS = api.metric({ label: { ar: 'عدد الخطوات', en: 'Steps' } });
    var mL = api.metric({ label: { ar: 'lcm', en: 'lcm' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'العدد a', en: 'Number a' }, min: 4, max: 200, step: 1, value: a,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { a = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'العدد b', en: 'Number b' }, min: 4, max: 200, step: 1, value: b,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { b = v; draw(); say(); }
    });

    function steps(x, y) {
      var out = [];
      var guard = 0;
      while (y !== 0 && guard++ < 40) {
        var q = Math.floor(x / y), r = x % y;
        out.push({ x: x, y: y, q: q, r: r });
        x = y; y = r;
      }
      return { list: out, gcd: x };
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var S = steps(a, b);
      var rowH = Math.min(38, (h - 90) / Math.max(1, S.list.length + 1));

      LAB.label(ctx, 'a   =   q · b   +   r', w / 2, 26, { size: 14, color: '#93a6c0', mono: true, weight: '800' });

      S.list.forEach(function (s, i) {
        var y = 58 + i * rowH;
        var isLast = i === S.list.length - 1;
        LAB.label(ctx, s.x + ' = ' + s.q + ' × ' + s.y + ' + ' + s.r, w / 2, y, {
          size: 13, color: isLast ? '#f7b23f' : '#cfe0f5', mono: true, weight: isLast ? '800' : '600'
        });
      });
      var yEnd = 58 + S.list.length * rowH;
      LAB.label(ctx, 'remainder 0  →  gcd = ' + S.gcd, w / 2, Math.min(yEnd + 8, h - 34),
        { size: 14, color: '#5bd97a', mono: true, weight: '800' });
      LAB.label(ctx, 'gcd(' + a + ', ' + b + ') = ' + S.gcd + '     lcm = ' + (a * b / S.gcd),
        w / 2, h - 14, { size: 12.5, color: '#eaf1fa', mono: true });

      mG.set(String(S.gcd));
      mS.set(String(S.list.length));
      mL.set(LAB.nice(a * b / S.gcd, 0));
      note.set(api.t(
        'الخطوات ' + LAB.E(String(S.list.length)) + ' فقط، و' + LAB.E('lcm = a·b / gcd = ' + LAB.nice(a * b / S.gcd, 0)) + '.',
        'Just ' + LAB.E(String(S.list.length)) + ' steps, and ' + LAB.E('lcm = a·b / gcd = ' + LAB.nice(a * b / S.gcd, 0)) + '.'
      ));
    }

    function say() {
      var S = steps(a, b);
      api.setTakeaway(api.t(
        'القاسم المشترك الأكبر ' + LAB.E(String(S.gcd)) + ' ظهر بعد ' + LAB.E(String(S.list.length)) + ' خطوة. لاحظ إن الزوج بيصغر بسرعة: ' + LAB.E('(' + a + ', ' + b + ')') + ' ← ' + LAB.E('(' + b + ', ' + (a % b) + ')') + ' ← … — عشان كده الخوارزمية سريعة حتى على أعداد ضخمة.',
        'The gcd ' + LAB.E(String(S.gcd)) + ' appeared after ' + LAB.E(String(S.list.length)) + ' steps. The pair shrinks fast: ' + LAB.E('(' + a + ', ' + b + ')') + ' → ' + LAB.E('(' + b + ', ' + (a % b) + ')') + ' → … which is why the algorithm stays quick even on huge numbers.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
