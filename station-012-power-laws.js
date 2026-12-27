LAB.define({
  id: 'power-laws', num: 12, category: 'powers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h16"/><path d="M8 8v8M16 8v8"/><path d="M12 6v12"/></svg>',
  title: { ar: 'قوانين الأسس: الضرب = جمع الأسس', en: 'Laws of exponents: multiplying adds the exponents' },
  subtitle: { ar: 'a^m · a^n = a^(m+n)', en: 'a^m · a^n = a^(m+n)' },
  card: {
    ar: 'مش سحر: ' + LAB.E('a^m · a^n') + ' يعني تكرار ' + LAB.E('a') + ' عدد ' + LAB.E('m+n') + ' مرة. اسحب الحد الفاصل وشوف العدّ.',
    en: 'Nothing magic: ' + LAB.E('a^m · a^n') + ' is just ' + LAB.E('a') + ' repeated ' + LAB.E('m+n') + ' times. Drag the divider and count.'
  },
  fact: {
    ar: LAB.E('a^m · a^n = a^(m+n)') + ' لأن الطرفين نفس الشيء: ' + LAB.E('m') + ' نسخة من ' + LAB.E('a') + ' بعدها ' + LAB.E('n') + ' نسخة. ومثلها ' + LAB.E('a^m / a^n = a^(m−n)') + ' (بالقسمة بتطرح)، و' + LAB.E('(a^m)^n = a^(m·n)') + ' (قوة القوة بتضرب). مثال: ' + LAB.E('2^3 · 2^2 = 8 × 4 = 32 = 2^5') + '. القاعدة دي مش اختيار — هي نتيجة مباشرة لتعريف الأس.',
    en: LAB.E('a^m · a^n = a^(m+n)') + ' holds because both sides are the same thing: ' + LAB.E('m') + ' copies of ' + LAB.E('a') + ' followed by ' + LAB.E('n') + ' more. Likewise ' + LAB.E('a^m / a^n = a^(m−n)') + ' for division and ' + LAB.E('(a^m)^n = a^(m·n)') + ' for a power of a power. For example ' + LAB.E('2^3 · 2^2 = 8 × 4 = 32 = 2^5') + '. The law is not a convention: it follows straight from the definition.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي m = ' + LAB.E('2') + ' وn = ' + LAB.E('4') + '. الناتج ' + LAB.E('a^6') + '، ولو ضربت ' + LAB.E('(a^2)^4') + ' تطلع ' + LAB.E('a^8') + ' — مختلفة.',
    en: '<b>Try this:</b> set m = ' + LAB.E('2') + ' and n = ' + LAB.E('4') + ': the product is ' + LAB.E('a^6') + ', while ' + LAB.E('(a^2)^4') + ' is ' + LAB.E('a^8') + '. Different laws, different answers.'
  },
  schematic: false,
  source: { label: 'Exponentiation: laws of exponents', url: 'https://en.wikipedia.org/wiki/Exponentiation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var a = 2, m = 3, n = 2;
    var handles = [];

    var mVal = api.metric({ label: { ar: 'a^m · a^n', en: 'a^m · a^n' } });
    var mSum = api.metric({ label: { ar: 'a^(m+n)', en: 'a^(m+n)' } });
    var mCount = api.metric({ label: { ar: 'عدد العوامل', en: 'Factors' } });
    var mPow = api.metric({ label: { ar: '(a^m)^n', en: '(a^m)^n' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'الأس m', en: 'Exponent m' }, min: 1, max: 6, step: 1, value: m,
      format: function (v) { return String(v); }, oninput: function (v) { m = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الأساس a', en: 'Base a' }, min: 2, max: 10, step: 1, value: a,
      format: function (v) { return String(v); }, oninput: function (v) { a = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var total = m + n;
      var pad = 40;
      var bw = Math.min(52, (w - pad * 2) / total - 8);
      var gap = 8, rowW = total * bw + (total - 1) * gap;
      var x = (w - rowW) / 2, y = h * 0.34, bh = bw;

      for (var i = 0; i < total; i++) {
        var first = i < m;
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, 8); else ctx.rect(x, y, bw, bh);
        ctx.fillStyle = first ? 'rgba(55,214,194,0.18)' : 'rgba(154,140,248,0.20)';
        ctx.fill();
        ctx.strokeStyle = first ? 'rgba(55,214,194,0.8)' : 'rgba(154,140,248,0.85)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, String(a), x + bw / 2, y + bh / 2, { size: Math.min(22, bw * 0.5), weight: '800', mono: true, color: '#eaf1fa' });
        x += bw + gap;
      }

      // أقواس المجموعتين
      var gx = (w - rowW) / 2;
      var mEnd = gx + m * (bw + gap) - gap;
      var nStart = mEnd + gap;
      LAB.label(ctx, 'a^' + m, (gx + mEnd) / 2, y - 18, { size: 13, color: '#37d6c2', mono: true, weight: '800' });
      LAB.label(ctx, 'a^' + n, (nStart + gx + rowW) / 2, y - 18, { size: 13, color: '#9a8cf8', mono: true, weight: '800' });
      LAB.label(ctx, '×', (mEnd + nStart) / 2, y + bh + 20, { size: 15, color: '#93a6c0', mono: true });

      // مقبض الحد الفاصل
      handles = [{ id: 'n', x: mEnd + gap / 2, y: y + bh / 2, r: 22 }];
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.9)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(mEnd + gap / 2, y - 6); ctx.lineTo(mEnd + gap / 2, y + bh + 6); ctx.stroke();
      ctx.restore();

      // المعادلة الناتجة
      LAB.label(ctx, 'a^' + m + ' · a^' + n + '  =  a^' + total + '  =  ' + Math.pow(a, total).toLocaleString('en-US'),
        w / 2, h * 0.78, { size: 17, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, api.t('عدد عوامل a هو m + n', 'the number of a factors is m + n'), w / 2, h * 0.78 + 26, { size: 11.5, color: '#93a6c0' });

      mVal.set(Math.pow(a, m) * Math.pow(a, n) >= 1e15 ? Math.pow(a, m) * Math.pow(a, n) : String(Math.pow(a, m) * Math.pow(a, n)));
      mSum.set(String(Math.pow(a, total)));
      mCount.set(String(total));
      mPow.set(String(Math.pow(Math.pow(a, m), n)));
      note.set(api.t(
        LAB.E(a + '^' + m + ' = ' + Math.pow(a, m)) + ' و' + LAB.E(a + '^' + n + ' = ' + Math.pow(a, n)) + ' ← الضرب ' + LAB.E(String(Math.pow(a, m) * Math.pow(a, n))),
        LAB.E(a + '^' + m + ' = ' + Math.pow(a, m)) + ' and ' + LAB.E(a + '^' + n + ' = ' + Math.pow(a, n)) + ' → product ' + LAB.E(String(Math.pow(a, m) * Math.pow(a, n)))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var total = 6 + 6;
        var bw = Math.min(52, (st.w - 80) / total - 8);
        var rowW = (m + n) * bw + (m + n - 1) * 8;
        var gx = (st.w - rowW) / 2;
        var idx = Math.round((p.x - gx) / (bw + 8));
        n = Math.max(1, Math.min(6, idx - m));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        LAB.E(a + '^' + m + ' · ' + a + '^' + n + ' = ' + a + '^' + (m + n) + ' = ' + Math.pow(a, m + n)) + ' — الضرب جمع الأسس، لكن ' + LAB.E('(' + a + '^' + m + ')^' + n + ' = ' + a + '^' + (m * n) + ' = ' + Math.pow(a, m * n)) + ' — قوة القوة ضرب الأسس. القاعدتان مختلفتان.',
        LAB.E(a + '^' + m + ' · ' + a + '^' + n + ' = ' + a + '^' + (m + n) + ' = ' + Math.pow(a, m + n)) + ' — multiplying adds the exponents, but ' + LAB.E('(' + a + '^' + m + ')^' + n + ' = ' + a + '^' + (m * n) + ' = ' + Math.pow(a, m * n)) + ' — a power of a power multiplies them. Two different laws.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
