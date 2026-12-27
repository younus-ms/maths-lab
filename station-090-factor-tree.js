LAB.define({
  id: 'factor-tree', num: 90, category: 'numbertheory',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4v6M12 10l-5 5M12 10l5 5"/><circle cx="12" cy="3.5" r="1.6"/></svg>',
  title: { ar: 'شجرة العوامل: كل عدد مركّب بيتفكك', en: 'The factor tree: every composite splits' },
  subtitle: { ar: 'التحليل إلى عوامل أولية', en: 'Prime factorisation' },
  card: {
    ar: 'اسحب العدد وشوف شجرة عوامله بتتبني — الفروع بتفضل تتفرّع لحد ما كل ورقة تبقى عددًا أوليًا.',
    en: 'Slide the number and watch its factor tree build: branches keep splitting until every leaf is prime.'
  },
  fact: {
    ar: 'كل عدد صحيح أكبر من ' + LAB.E('1') + ' بيتحلل لعوامل أولية بطريقة وحيدة (نظرية التحليل الأساسية): ' + LAB.E('n = p₁^a₁ · p₂^a₂ · …') + '. ومن الأسس نحسب عدد القواسم: ' + LAB.E('(a₁ + 1)(a₂ + 1)…') + '، لأن كل قاسم بياخد أس من ' + LAB.E('0') + ' لحد ' + LAB.E('aᵢ') + ' لكل عامل. الترتيب اللي بتفكك بيه مش مهم — النتيجة واحدة دايمًا، وده اللي بيخلي التحليل أداة موثوقة.',
    en: 'Every integer above ' + LAB.E('1') + ' factors into primes in exactly one way (the fundamental theorem of arithmetic): ' + LAB.E('n = p₁^a₁ · p₂^a₂ · …') + '. The exponents give the divisor count, ' + LAB.E('(a₁ + 1)(a₂ + 1)…') + ', because each divisor picks an exponent from ' + LAB.E('0') + ' to ' + LAB.E('aᵢ') + ' for every prime. The order you split in does not matter: the result is always the same, which is what makes factorisation dependable.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> جرّب ' + LAB.E('72 = 2³ · 3²') + ' — عدد القواسم ' + LAB.E('(3+1)(2+1) = 12') + '.',
    en: '<b>Try this:</b> try ' + LAB.E('72 = 2³ · 3²') + ', whose divisor count is ' + LAB.E('(3+1)(2+1) = 12') + '.'
  },
  schematic: false,
  source: { label: 'Fundamental theorem of arithmetic', url: 'https://en.wikipedia.org/wiki/Fundamental_theorem_of_arithmetic' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var n = 72;

    var mFac = api.metric({ label: { ar: 'التحليل', en: 'Factorisation' } });
    var mDiv = api.metric({ label: { ar: 'عدد القواسم', en: 'Divisors' } });
    var mLeaves = api.metric({ label: { ar: 'أوراق الشجرة', en: 'Leaves' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'العدد n', en: 'Number n' }, min: 12, max: 120, step: 1, value: n,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { n = v; draw(); say(); }
    });

    function factor(nn) {
      var out = {}, x = nn;
      for (var p = 2; p * p <= x; p++) {
        while (x % p === 0) { out[p] = (out[p] || 0) + 1; x /= p; }
      }
      if (x > 1) out[x] = (out[x] || 0) + 1;
      return out;
    }
    function smallestFactor(x) {
      for (var p = 2; p * p <= x; p++) if (x % p === 0) return p;
      return x;
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // بناء الشجرة: كل عقدة = {v, children}
      function build(v) {
        var f = smallestFactor(v);
        if (f === v) return { v: v, leaf: true };
        return { v: v, children: [build(f), build(v / f)] };
      }
      var root = build(n);
      var leaves = [];

      // تخطيط بسيط: عرض الأوراق بالترتيب، والأب في متوسط أولاده
      var order = [];
      (function walk(node) {
        if (node.leaf) { node.slot = order.length; order.push(node); return; }
        node.children.forEach(walk);
        node.slot = (node.children[0].slot + node.children[1].slot) / 2;
      })(root);

      var slots = order.length;
      var top = 54, bottom = h - 74;
      var depthMax = (function d(node) { return node.leaf ? 0 : 1 + Math.max(d(node.children[0]), d(node.children[1])); })(root);
      var unitX = (w - 120) / Math.max(1, slots - 1 || 1);
      var x0 = 60;

      function pos(node, depth) {
        return { x: x0 + node.slot * unitX, y: top + depth * ((bottom - top) / Math.max(1, depthMax)) };
      }

      function paint(node, depth) {
        var p = pos(node, depth);
        if (!node.leaf) {
          node.children.forEach(function (c) {
            var q = pos(c, depth + 1);
            ctx.save();
            ctx.strokeStyle = 'rgba(147,166,192,0.55)'; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            ctx.restore();
            paint(c, depth + 1);
          });
        }
        var isPrime = node.leaf;
        LAB.dot(ctx, p.x, p.y, { r: isPrime ? 17 : 15, fill: isPrime ? 'rgba(55,214,194,0.9)' : 'rgba(154,140,248,0.85)' });
        LAB.label(ctx, String(node.v), p.x, p.y + 1, { size: 12, color: '#04121a', mono: true, weight: '800' });
        if (isPrime) leaves.push(node.v);
      }
      paint(root, 0);

      var F = factor(n);
      var txt = Object.keys(F).sort(function (a, b) { return a - b; })
        .map(function (p) { return p + (F[p] > 1 ? '^' + F[p] : ''); }).join(' · ');
      var divs = Object.keys(F).reduce(function (acc, p) { return acc * (F[p] + 1); }, 1);

      LAB.label(ctx, n + ' = ' + txt, w / 2, h - 44, { size: 15, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, 'divisors: (' + Object.keys(F).sort(function (a, b) { return a - b; }).map(function (p) { return F[p] + 1; }).join(')(') + ') = ' + divs,
        w / 2, h - 18, { size: 12.5, color: '#5bd97a', mono: true });

      mFac.set(txt);
      mDiv.set(String(divs));
      mLeaves.set(String(leaves.length));
      note.set(api.t(
        'الأوراق كلها أعداد أولية، وحاصل ضربها ' + LAB.E(String(n)) + '. ترتيب التفكيك مش بيغيّر النتيجة.',
        'Every leaf is prime and their product is ' + LAB.E(String(n)) + '. The order of splitting never changes the answer.'
      ));
    }

    function say() {
      var F = factor(n);
      var divs = Object.keys(F).reduce(function (acc, p) { return acc * (F[p] + 1); }, 1);
      var isPrime = Object.keys(F).length === 1 && F[n] === 1;
      api.setTakeaway(api.t(
        isPrime
          ? LAB.E(String(n)) + ' عدد أولي — الشجرة بتقف عنده على طول لأنه مالوش عوامل غير نفسه و' + LAB.E('1') + '.'
          : LAB.E(String(n)) + ' بيتحلل لـ' + LAB.E(Object.keys(F).sort(function (a, b) { return a - b; }).map(function (p) { return p + (F[p] > 1 ? '^' + F[p] : ''); }).join(' · ')) + '، وعدد قواسمه ' + LAB.E(String(divs)) + ' محسوب من الأسس: ' + LAB.E(Object.keys(F).sort(function (a, b) { return a - b; }).map(function (p) { return '(' + F[p] + '+1)'; }).join('') ) + '.',
        isPrime
          ? LAB.E(String(n)) + ' is prime, so the tree stops immediately: it has no factors besides itself and ' + LAB.E('1') + '.'
          : LAB.E(String(n)) + ' factors as ' + LAB.E(Object.keys(F).sort(function (a, b) { return a - b; }).map(function (p) { return p + (F[p] > 1 ? '^' + F[p] : ''); }).join(' · ')) + ' and has ' + LAB.E(String(divs)) + ' divisors, counted from the exponents.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
