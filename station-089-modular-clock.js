LAB.define({
  id: 'modular-clock', num: 89, category: 'numbertheory',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 12l4-3"/></svg>',
  title: { ar: 'الحساب النمطي: الساعة اللي بتلف', en: 'Modular arithmetic: the clock that wraps' },
  subtitle: { ar: 'a mod m — الباقي بعد ما تلف', en: 'a mod m: the remainder after wrapping' },
  card: {
    ar: 'حرّك المؤشر على ساعة بـ m خانة وشوف الباقي والقيمة المكافئة بتتغيّروا — نفس النقطة بتقبل أعداد كتير.',
    en: 'Move the hand around a clock with m marks and watch the remainder and the equivalence class change: one position accepts many numbers.'
  },
  fact: {
    ar: 'الباقي ' + LAB.E('a mod m') + ' هو اللي بيفضل بعد ما تشيل أكبر مضاعف لـ' + LAB.E('m') + '. وبنقول ' + LAB.E('a ≡ b (mod m)') + ' لو الفرق بينهم بيقبل القسمة على ' + LAB.E('m') + ' — يعني بيقفوا على نفس الخانة. الجمع والضرب بيمشوا مع النمط: ' + LAB.E('(a + b) mod m') + ' و' + LAB.E('(a·b) mod m') + ' بيعتمدوا على البواقي بس. عشان كده ساعات العالم مبنية على ' + LAB.E('mod 12') + '، والتشفير الحديث على حساب نمطي بأعداد كبيرة.',
    en: 'The remainder ' + LAB.E('a mod m') + ' is what is left after removing the largest multiple of ' + LAB.E('m') + '. We write ' + LAB.E('a ≡ b (mod m)') + ' when their difference is divisible by ' + LAB.E('m') + ', meaning they land on the same mark. Addition and multiplication respect the modulus, so ' + LAB.E('(a + b) mod m') + ' and ' + LAB.E('(a·b) mod m') + ' depend only on the remainders. That is why clocks run on ' + LAB.E('mod 12') + ' and modern cryptography runs on modular arithmetic with huge numbers.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('m = 12') + ' الـ' + LAB.E('15') + ' و' + LAB.E('3') + ' على نفس الخانة، لأن ' + LAB.E('15 − 3 = 12') + ' من مضاعفات ' + LAB.E('12') + '.',
    en: '<b>Try this:</b> at ' + LAB.E('m = 12') + ' the numbers ' + LAB.E('15') + ' and ' + LAB.E('3') + ' share a mark, since ' + LAB.E('15 − 3 = 12') + ' is a multiple of ' + LAB.E('12') + '.'
  },
  schematic: false,
  source: { label: 'Modular arithmetic', url: 'https://en.wikipedia.org/wiki/Modular_arithmetic' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = 15, m = 12;
    var handles = [];

    var mRem = api.metric({ label: { ar: 'a mod m', en: 'a mod m' } });
    var mQ = api.metric({ label: { ar: 'خارج القسمة', en: 'Quotient' } });
    var mEq = api.metric({ label: { ar: 'مكافئات', en: 'Same mark' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'العدد a', en: 'Number a' }, min: 0, max: 48, step: 1, value: a,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { a = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'المعامل m', en: 'Modulus m' }, min: 3, max: 12, step: 1, value: m,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { m = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.26, h * 0.36);
      var cx = w * 0.5, cy = h * 0.5;
      var rem = a % m;

      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.65)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // الخانات
      for (var k = 0; k < m; k++) {
        var ang = -Math.PI / 2 + (k / m) * Math.PI * 2;
        var x = cx + R * Math.cos(ang), y = cy + R * Math.sin(ang);
        var on = (k === rem);
        LAB.dot(ctx, x, y, { r: on ? 13 : 7, fill: on ? '#f7b23f' : 'rgba(147,166,192,0.55)' });
        LAB.label(ctx, String(k), cx + (R + 30) * Math.cos(ang), cy + (R + 30) * Math.sin(ang),
          { size: on ? 13 : 11, color: on ? '#f7b23f' : '#93a6c0', mono: true, weight: on ? '800' : '600' });
      }

      // المؤشر
      var ta = -Math.PI / 2 + (rem / m) * Math.PI * 2;
      LAB.arrow(ctx, cx, cy, cx + (R - 16) * Math.cos(ta), cy + (R - 16) * Math.sin(ta), { color: '#9a8cf8', width: 3.4, head: 12 });
      LAB.dot(ctx, cx, cy, { r: 6, fill: '#eaf1fa' });

      LAB.label(ctx, a + ' = ' + Math.floor(a / m) + ' × ' + m + ' + ' + rem, w / 2, h - 44,
        { size: 14, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, a + ' mod ' + m + ' = ' + rem, w / 2, h - 18,
        { size: 14, color: '#f7b23f', mono: true, weight: '800' });

      handles = [{ id: 'a', x: cx + (R - 16) * Math.cos(ta), y: cy + (R - 16) * Math.sin(ta), r: 34 }];

      mRem.set(String(rem));
      mQ.set(String(Math.floor(a / m)));
      mEq.set(a + ', ' + (a + m) + ', ' + (a + 2 * m));
      note.set(api.t(
        'كل الأعداد ' + LAB.E(mEqValue(a, m)) + ' بتقف على نفس الخانة ' + LAB.E(String(rem)) + '.',
        'All of ' + LAB.E(mEqValue(a, m)) + ' land on the same mark ' + LAB.E(String(rem)) + '.'
      ));
    }

    function mEqValue(x, mm) {
      var r = x % mm;
      return (r) + ', ' + (r + mm) + ', ' + (r + 2 * mm);
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var R = Math.min(st.w * 0.26, st.h * 0.36);
        var cx = st.w * 0.5, cy = st.h * 0.5;
        var ang = Math.atan2(p.y - cy, p.x - cx) + Math.PI / 2;
        if (ang < 0) ang += Math.PI * 2;
        var k = Math.round((ang / (Math.PI * 2)) * m) % m;
        a = k + Math.floor(a / m) * m;
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rem = a % m;
      api.setTakeaway(api.t(
        'الباقي ' + LAB.E(String(rem)) + ' لأن ' + LAB.E(a + ' = ' + Math.floor(a / m) + ' × ' + m + ' + ' + rem) + '. وأي عدد ' + LAB.E(rem + ' + ' + m + 'k') + ' بيقف على نفس الخانة — الخانة بتمثّل مجموعة أعداد مش عدد واحد.',
        'The remainder is ' + LAB.E(String(rem)) + ' because ' + LAB.E(a + ' = ' + Math.floor(a / m) + ' × ' + m + ' + ' + rem) + '. Any number of the form ' + LAB.E(rem + ' + ' + m + 'k') + ' shares that mark, so a mark represents a whole class of numbers, not one.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
