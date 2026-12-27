LAB.define({
  id: 'sieve', num: 88, category: 'numbertheory',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4h16v16H4z"/><path d="M9 4v16M14.5 4v16M4 9h16M4 14.5h16"/></svg>',
  title: { ar: 'غربال إراتوستينس: منين تعرف الأعداد الأولية', en: 'The sieve of Eratosthenes: how primes surface' },
  subtitle: { ar: 'اشطب مضاعفات كل عدد أولي', en: 'Cross out the multiples of each prime' },
  card: {
    ar: 'دوس «خطوة» عشان تشطب مضاعفات العدد الأولي اللي بعده. اللي بيفضل غير مشطوب هو الأولي.',
    en: 'Press step to cross out the multiples of the next prime. Whatever is never crossed out is prime.'
  },
  fact: {
    ar: 'العدد الأولي ' + LAB.E('p') + ' ماله قواسم غير ' + LAB.E('1') + ' و' + LAB.E('p') + '. الغربال بيشتغل بإنه يشطب مضاعفات ' + LAB.E('2') + ' ثم ' + LAB.E('3') + ' ثم ' + LAB.E('5') + ' … وأي عدد مركّب ' + LAB.E('n') + ' لازم له عامل أولي أصغر من أو يساوي ' + LAB.E('√n') + '، فمش محتاج تفحص أبعد من الجذر. عشان كده عند ' + LAB.E('100') + ' يكفي تشطب بمضاعفات الأعداد الأولية حتى ' + LAB.E('10') + ' بس.',
    en: 'A prime ' + LAB.E('p') + ' has no divisors besides ' + LAB.E('1') + ' and ' + LAB.E('p') + '. The sieve crosses out multiples of ' + LAB.E('2') + ', then ' + LAB.E('3') + ', then ' + LAB.E('5') + ' and so on. Any composite ' + LAB.E('n') + ' has a prime factor at most ' + LAB.E('√n') + ', so there is no need to test beyond the square root. That is why up to ' + LAB.E('100') + ' it suffices to strike multiples of primes up to ' + LAB.E('10') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> شطب بمضاعفات ' + LAB.E('2') + ' بس، وعدّ اللي فاضل — نص الأعداد اختفى في خطوة واحدة.',
    en: '<b>Try this:</b> strike the multiples of ' + LAB.E('2') + ' alone and count what is left: half the numbers vanish in one step.'
  },
  schematic: false,
  source: { label: 'Sieve of Eratosthenes', url: 'https://en.wikipedia.org/wiki/Sieve_of_Eratosthenes' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var N = 60;
    var upto = 2;         // اشتغلنا بمضاعفات الأعداد الأولية حتى ده
    var boxes = [];

    var mP = api.metric({ label: { ar: 'عدد الأولية', en: 'Primes' } });
    var mC = api.metric({ label: { ar: 'مركّبة مشطوبة', en: 'Struck out' } });
    var mN = api.metric({ label: { ar: 'المدى', en: 'Range' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'المدى N', en: 'Range N' }, min: 30, max: 100, step: 10, value: N,
      format: function (v) { return LAB.iso('2..' + v); },
      oninput: function (v) { N = v; upto = 2; draw(); say(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'خطوة: اشطب مضاعفات الأولي التالي', en: 'Step: strike the next prime’s multiples' },
      onclick: function () {
        var p = nextPrime(upto);
        if (p * p > N && p > upto) { upto = p; } else { upto = p; }
        draw(); say();
      }
    });

    function isPrime(n) {
      if (n < 2) return false;
      for (var i = 2; i * i <= n; i++) if (n % i === 0) return false;
      return true;
    }
    function nextPrime(p) {
      var k = p + 1;
      while (!isPrime(k)) k++;
      return k;
    }
    // حالة كل عدد: prime / struck / pending
    function state(n) {
      if (n < 2) return 'none';
      if (isPrime(n)) return 'prime';
      for (var p = 2; p <= upto; p++) {
        if (isPrime(p) && n % p === 0 && n !== p) return 'struck';
      }
      return 'pending';
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var cols = 10;
      var rows = Math.ceil(N / cols);
      var padX = 50, padTop = 44, padBottom = 26;
      var cw = (w - padX * 2) / cols;
      var ch = Math.min(cw, (h - padTop - padBottom) / rows);
      var gx = w / 2 - (cols * cw) / 2 + cw / 2;

      LAB.label(ctx, 'striking multiples of primes up to ' + upto, w / 2, 22,
        { size: 12.5, color: '#93a6c0', mono: true });

      boxes = [];
      for (var n = 1; n <= N; n++) {
        var i = n - 1;
        var col = i % cols, row = Math.floor(i / cols);
        var x = gx + col * cw, y = padTop + row * ch + ch / 2;
        var s = state(n);
        ctx.save();
        ctx.fillStyle = s === 'prime' ? 'rgba(55,214,194,0.22)' : s === 'struck' ? 'rgba(255,125,144,0.10)' : 'rgba(147,166,192,0.10)';
        ctx.strokeStyle = s === 'prime' ? 'rgba(55,214,194,0.85)' : s === 'struck' ? 'rgba(255,125,144,0.45)' : 'rgba(147,166,192,0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - cw / 2 + 4, y - ch / 2 + 4, cw - 8, ch - 8, 7);
        else ctx.rect(x - cw / 2 + 4, y - ch / 2 + 4, cw - 8, ch - 8);
        ctx.fill(); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(n), x, y + 1, {
          size: Math.min(13, ch * 0.42), mono: true,
          color: s === 'prime' ? '#7ff0dd' : s === 'struck' ? 'rgba(255,125,144,0.65)' : '#93a6c0',
          weight: s === 'prime' ? '800' : '600'
        });
        if (s === 'struck') {
          ctx.save();
          ctx.strokeStyle = 'rgba(255,125,144,0.55)'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(x - cw / 2 + 10, y + 6); ctx.lineTo(x + cw / 2 - 10, y - 6); ctx.stroke();
          ctx.restore();
        }
        boxes.push({ id: String(n), x: x, y: y, r: 4, n: n });
      }

      var primes = 0, struck = 0;
      for (var k = 2; k <= N; k++) { var ss = state(k); if (ss === 'prime') primes++; else if (ss === 'struck') struck++; }

      mP.set(String(primes));
      mC.set(String(struck));
      mN.set('2..' + N);
      note.set(api.t(
        'الأعداد الأولية حتى ' + LAB.E(String(N)) + ' عددها ' + LAB.E(String(primes)) + '. جرّب تشطب لحد ما ' + LAB.E(String(upto)) + ' — الباقي غير مشطوب هو الأولي.',
        'There are ' + LAB.E(String(primes)) + ' primes up to ' + LAB.E(String(N)) + '. Keep striking; whatever stays unstruck is prime.'
      ));
    }

    function say() {
      var primes = 0;
      for (var k = 2; k <= N; k++) if (isPrime(k)) primes++;
      api.setTakeaway(api.t(
        'شطبت بمضاعفات الأعداد حتى ' + LAB.E(String(upto)) + '، وفاضل ' + LAB.E(String(primes)) + ' عدد أولي في المدى. لو كملت لحد ' + LAB.E('√' + N + ' ≈ ' + Math.sqrt(N).toFixed(1)) + ' الباقي كله أولي — مش محتاج تفحص أبعد من كده.',
        'Multiples of numbers up to ' + LAB.E(String(upto)) + ' are struck, leaving ' + LAB.E(String(primes)) + ' primes in range. Once you pass ' + LAB.E('√' + N + ' ≈ ' + Math.sqrt(N).toFixed(1)) + ' everything remaining is prime: no need to test further.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
