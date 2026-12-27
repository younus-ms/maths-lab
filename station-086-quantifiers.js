LAB.define({
  id: 'quantifiers', num: 86, category: 'sets',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 6h14M8 12h8M11 18h2"/></svg>',
  title: { ar: '«لكل» و«يوجد»: مثال واحد يكفي', en: '“For all” and “there exists”: one case can break it' },
  subtitle: { ar: '∀ و∃ وطريقة إسقاط العبارة', en: '∀, ∃, and how a claim falls' },
  card: {
    ar: 'اختار عبارة وحرّك n على خط الأعداد. لو لقيت حالة واحدة بتكسرها، العبارة «لكل» سقطت.',
    en: 'Pick a claim and slide n along the number line: one failing case is enough to break a “for all” claim.'
  },
  fact: {
    ar: 'العبارة ' + LAB.E('∀n P(n)') + ' صحيحة فقط لو كل الحالات صحيحة، وكسرها بمثال واحد مضاد. أما ' + LAB.E('∃n P(n)') + ' فمثال واحد صحيح يكفي لإثباتها. عشان كده إثبات «لكل» لازم برهان عام مش أمثلة، وتكذيبها يكفي فيه مثال. وفي المقابل ' + LAB.E('∀n (n² − n)') + ' زوجي دايمًا لأن ' + LAB.E('n² − n = n(n − 1)') + ' حاصل ضرب عددين متتاليين وأحدهما زوجي بالضرورة — البرهان مش اختبار حالات.',
    en: 'The statement ' + LAB.E('∀n P(n)') + ' holds only when every case holds, and a single counterexample breaks it. ' + LAB.E('∃n P(n)') + ', by contrast, needs only one true case. That is why proving “for all” needs a general argument rather than examples, while disproving it needs just one. Meanwhile ' + LAB.E('∀n (n² − n)') + ' is always even because ' + LAB.E('n² − n = n(n − 1)') + ' is a product of consecutive integers, one of which must be even: a proof, not a case check.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عبارة ' + LAB.E('n² > n') + ' بتفشل عند ' + LAB.E('n = 0') + ' و' + LAB.E('n = 1') + ' — مثال واحد كفاية.',
    en: '<b>Try this:</b> the claim ' + LAB.E('n² > n') + ' fails at ' + LAB.E('n = 0') + ' and ' + LAB.E('n = 1') + '; one case is enough.'
  },
  schematic: false,
  source: { label: 'Quantifier (logic)', url: 'https://en.wikipedia.org/wiki/Quantifier_(logic)' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    var n = 3;
    var claim = 0;
    var handles = [];

    var mVal = api.metric({ label: { ar: 'قيمة العبارة', en: 'Claim value' } });
    var mStatus = api.metric({ label: { ar: 'الحالة', en: 'Status' } });
    var mBad = api.metric({ label: { ar: 'حالات كاسرة', en: 'Failing cases' } });
    var note = api.ui.note(api.panel, '');

    var claims = [
      { id: 'sq', ar: 'n² > n', en: 'n² > n', f: function (x) { return x * x > x; } },
      { id: 'even', ar: 'n² − n زوجي', en: 'n² − n is even', f: function (x) { return (x * x - x) % 2 === 0; } },
      { id: 'pos', ar: 'n + 3 > n', en: 'n + 3 > n', f: function (x) { return x + 3 > x; } },
      { id: 'cube', ar: 'n³ ≥ n²', en: 'n³ ≥ n²', f: function (x) { return x * x * x >= x * x; } }
    ];

    api.ui.segmented(api.panel, {
      label: { ar: 'العبارة', en: 'Claim' },
      options: claims.map(function (c, i) { return { value: i, label: c.ar }; }),
      value: claim,
      onchange: function (v) { claim = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var C = claims[claim];
      var x0 = 60, x1 = w - 60, y0 = h * 0.55;
      var lo = -4, hi = 6;
      var sx = function (v) { return x0 + (v - lo) / (hi - lo) * (x1 - x0); };

      // خط الأعداد
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
      ctx.restore();

      var bad = 0;
      for (var v = lo; v <= hi; v++) {
        var ok = C.f(v);
        if (!ok) bad++;
        LAB.dot(ctx, sx(v), y0, { r: 9, fill: ok ? 'rgba(91,217,122,0.9)' : '#ff7d90' });
        LAB.label(ctx, String(v), sx(v), y0 + 26, { size: 11, color: '#93a6c0', mono: true });
        LAB.label(ctx, ok ? 'T' : 'F', sx(v), y0 - 24, { size: 11, color: ok ? '#5bd97a' : '#ff7d90', mono: true, weight: '800' });
      }

      // المؤشر الحالي
      LAB.arrow(ctx, sx(n), y0 - 58, sx(n), y0 - 12, { color: '#9a8cf8', width: 3, head: 10 });
      LAB.label(ctx, 'n = ' + n, sx(n), y0 - 72, { size: 13, color: '#9a8cf8', mono: true, weight: '800', bg: 'rgba(4,10,18,0.8)' });

      LAB.label(ctx, '∀n : ' + C.ar + '   ?', w / 2, 30, { size: 16, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, bad === 0 ? 'holds for every n in −4..6' : bad + ' counterexample(s) in −4..6',
        w / 2, 58, { size: 12.5, color: bad === 0 ? '#5bd97a' : '#ff7d90', mono: true, weight: '700' });

      handles = [{ id: 'n', x: sx(n), y: y0, r: 30 }];

      mVal.set(C.f(n) ? api.t('صحيحة', 'true') : api.t('خطأ', 'false'));
      mStatus.set(bad === 0 ? api.t('صحيحة في المدى', 'holds in range') : api.t('مكسورة', 'broken'));
      mBad.set(String(bad));
      note.set(api.t(
        'الدايرة الخضراء حالة صحيحة والحمراء كاسرة. حرّك n وشوف العبارة بتفضل صحيحة ولا لأ.',
        'Green dots are true cases and red ones break the claim. Slide n and see whether the claim survives.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 60, x1 = st.w - 60, lo = -4, hi = 6;
        var v = Math.round(lo + (p.x - x0) / (x1 - x0) * (hi - lo));
        n = Math.max(lo, Math.min(hi, v));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var C = claims[claim];
      var bad = [];
      for (var v = -4; v <= 6; v++) if (!C.f(v)) bad.push(v);
      api.setTakeaway(api.t(
        bad.length === 0
          ? 'العبارة «لكل n» صحيحة على كل القيم من ' + LAB.E('−4') + ' لـ' + LAB.E('6') + '. لكن ده مش برهان — البرهان لازم يغطي كل الأعداد. عند ' + LAB.E('n = ' + n) + ' القيمة ' + LAB.E(C.f(n) ? 'صحيحة' : 'خطأ') + '.'
          : 'العبارة سقطت عند ' + LAB.E(bad.join(', ')) + '. مثال واحد مضاد كفاية لتكذيب «لكل»، وده اللي بيميّزها عن «يوجد» اللي محتاجة مثال واحد للتصديق.',
        bad.length === 0
          ? 'The “for all” claim holds across ' + LAB.E('−4') + ' to ' + LAB.E('6') + ', but that is not a proof: a proof must cover every integer. At ' + LAB.E('n = ' + n) + ' the value is ' + LAB.E(C.f(n) ? 'true' : 'false') + '.'
          : 'The claim fails at ' + LAB.E(bad.join(', ')) + '. One counterexample is enough to refute “for all”, which is the asymmetry with “there exists”, where one example proves it.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
