LAB.define({
  id: 'negative-exponent', num: 13, category: 'powers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8h16M4 16h10"/><path d="M17 13v6M14 16h6"/></svg>',
  title: { ar: 'الأس السالب: مش عدد سالب، ده مقلوب', en: 'A negative exponent is not a negative number — it is a reciprocal' },
  subtitle: { ar: 'القسمة على الأساس', en: 'Dividing by the base' },
  card: {
    ar: 'انزل بأس واحد وكل مرة اقسم على ' + LAB.E('2') + '. لما الأس يبقى سالب، القيمة بتفضل موجبة وصغيرة.',
    en: 'Step the exponent down and divide by ' + LAB.E('2') + ' each time. Once the exponent goes negative the value stays positive and shrinks.'
  },
  fact: {
    ar: LAB.E('a^(−n) = 1/a^n') + ' لأن كل نقص في الأس بيقسم على ' + LAB.E('a') + ': ' + LAB.E('2^2 = 4') + '، ' + LAB.E('2^1 = 2') + '، ' + LAB.E('2^0 = 1') + '، ' + LAB.E('2^(−1) = 1/2') + '، ' + LAB.E('2^(−2) = 1/4') + '. فـ' + LAB.E('2^(−3) = 0.125') + ' وليس ' + LAB.E('−8') + '. والقيمة تقرب من الصفر لكن ما توصلوش أبدًا.',
    en: LAB.E('a^(−n) = 1/a^n') + ' because each step down divides by ' + LAB.E('a') + ': ' + LAB.E('2^2 = 4') + ', ' + LAB.E('2^1 = 2') + ', ' + LAB.E('2^0 = 1') + ', ' + LAB.E('2^(−1) = 1/2') + ', ' + LAB.E('2^(−2) = 1/4') + '. So ' + LAB.E('2^(−3) = 0.125') + ', not ' + LAB.E('−8') + '. The value approaches zero without ever reaching it.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الأس من ' + LAB.E('3') + ' لـ' + LAB.E('−3') + ' وراقب القيمة: ' + LAB.E('8 → 0.125') + '.',
    en: '<b>Try this:</b> drag the exponent from ' + LAB.E('3') + ' to ' + LAB.E('−3') + ' and watch the value: ' + LAB.E('8 → 0.125') + '.'
  },
  schematic: false,
  source: { label: 'Exponentiation: negative exponents', url: 'https://en.wikipedia.org/wiki/Exponentiation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.48 });
    var e = -1, a = 2;
    var handles = [];

    var mV = api.metric({ label: { ar: 'القيمة', en: 'Value' } });
    var mF = api.metric({ label: { ar: 'ككسر', en: 'As a fraction' } });
    var mR = api.metric({ label: { ar: 'المقلوب', en: 'Reciprocal' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الأس', en: 'Exponent' }, min: -4, max: 4, step: 1, value: e,
      format: function (v) { return String(v); }, oninput: function (v) { e = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الأساس a', en: 'Base a' }, min: 2, max: 5, step: 1, value: a,
      format: function (v) { return String(v); }, oninput: function (v) { a = v; draw(); say(); }
    });

    function val(x) { return Math.pow(a, x); }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // سلم القيم: من -4 إلى 4، كل درجة عمود طوله نسبي للقيمة
      var xs = -4, xe = 4;
      var x0 = 46, x1 = w - 30, base = h * 0.72;
      var step = (x1 - x0) / (xe - xs + 1);
      var maxV = val(4);

      for (var k = xs; k <= xe; k++) {
        var v = val(k);
        var bw = Math.min(46, step * 0.62);
        var bh = Math.max(3, (v / maxV) * (h * 0.42));
        var cx = x0 + (k - xs) * step + step / 2;
        var cur = (k === e);
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(cx - bw / 2, base - bh, bw, bh, 4); else ctx.rect(cx - bw / 2, base - bh, bw, bh);
        ctx.fillStyle = cur ? 'rgba(55,214,194,0.55)' : (k < 0 ? 'rgba(154,140,248,0.28)' : 'rgba(247,178,63,0.28)');
        ctx.fill();
        ctx.strokeStyle = cur ? '#37d6c2' : 'rgba(120,160,200,0.35)';
        ctx.lineWidth = cur ? 2 : 1;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(k), cx, base + 16, { size: 11, color: cur ? '#37d6c2' : '#93a6c0', mono: true });
        LAB.label(ctx, v >= 1 ? String(+v.toFixed(3)) : v.toFixed(3), cx, base - bh - 10, {
          size: 10.5, color: cur ? '#eaf1fa' : '#6b7f99', mono: true
        });
      }
      ctx.strokeStyle = 'rgba(150,185,220,0.5)';
      ctx.beginPath(); ctx.moveTo(x0, base); ctx.lineTo(x1, base); ctx.stroke();

      handles = [{ id: 'e', x: x0 + (e - xs) * step + step / 2, y: base - Math.max(3, (val(e) / maxV) * (h * 0.42)) / 2, r: 24 }];

      LAB.label(ctx, api.t('كل خطوة شمال = قسمة على ' + a, 'each step left divides by ' + a), w / 2, h - 18, { size: 12, color: '#93a6c0' });

      var v = val(e);
      mV.set(v >= 0.001 ? String(+v.toFixed(4)) : v.toExponential(2));
      mF.set(e >= 0 ? String(Math.round(v)) : '1/' + Math.round(val(-e)));
      mR.set(String(+val(-e).toFixed(4)));
      note.set(api.t(
        LAB.E('a^(' + e + ') = 1/a^' + (-e) + ' = 1/' + Math.round(val(-e))),
        LAB.E('a^(' + e + ') = 1/a^' + (-e) + ' = 1/' + Math.round(val(-e)))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var x0 = 46, x1 = st.w - 30, step = (x1 - x0) / 9;
        e = Math.max(-4, Math.min(4, Math.round((p.x - x0) / step - 0.5)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var v = val(e);
      api.setTakeaway(api.t(
        e >= 0
          ? LAB.E(a + '^' + e + ' = ' + (+v.toFixed(4))) + ' — أس موجب، القيمة أكبر من أو تساوي ' + LAB.E('1') + '.'
          : LAB.E(a + '^(' + e + ') = 1/' + Math.round(val(-e)) + ' = ' + (+v.toFixed(4))) + ' — الأس السالب قلب الكسر، والقيمة بين ' + LAB.E('0') + ' و' + LAB.E('1') + '، مش سالبة.',
        e >= 0
          ? LAB.E(a + '^' + e + ' = ' + (+v.toFixed(4))) + ' — a positive exponent gives a value of at least ' + LAB.E('1') + '.'
          : LAB.E(a + '^(' + e + ') = 1/' + Math.round(val(-e)) + ' = ' + (+v.toFixed(4))) + ' — the negative exponent flipped the fraction: the value is between ' + LAB.E('0') + ' and ' + LAB.E('1') + ', never negative.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
