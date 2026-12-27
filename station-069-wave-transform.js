LAB.define({
  id: 'wave-transform', num: 69, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/></svg>',
  title: { ar: 'تحويل الموجة: A·sin(Bx + C)', en: 'Transforming the wave: A·sin(Bx + C)' },
  subtitle: { ar: 'السعة والدورة والإزاحة', en: 'Amplitude, period and shift' },
  card: {
    ar: 'غيّر السعة والدورة والإزاحة وشوف الموجة بتتشد وتتضغط وتتحرك — والقيم مقروءة من الرسم نفسه.',
    en: 'Change amplitude, period and shift; the wave stretches, squeezes and slides, with values read off the graph.'
  },
  fact: {
    ar: 'في ' + LAB.E('y = A·sin(Bx + C)') + ': ' + LAB.E('|A|') + ' هي السعة (أقصى ارتفاع)، والدورة ' + LAB.E('2π/|B|') + '، والإزاحة الأفقية ' + LAB.E('−C/B') + '. لو ' + LAB.E('B') + ' كبرت الموجة تتضغط أفقيًا (الدورة تقصر) — عكس المتوقع، لأن ' + LAB.E('B') + ' بتقسم على ' + LAB.E('x') + '.',
    en: 'In ' + LAB.E('y = A·sin(Bx + C)') + ': ' + LAB.E('|A|') + ' is the amplitude, the period is ' + LAB.E('2π/|B|') + ', and the horizontal shift is ' + LAB.E('−C/B') + '. A larger ' + LAB.E('B') + ' squeezes the wave horizontally (shorter period), the opposite of what intuition suggests, because ' + LAB.E('B') + ' divides ' + LAB.E('x') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي ' + LAB.E('B = 2') + ' — الدورة بقت ' + LAB.E('π') + '، يعني موجتين في نفس المساحة.',
    en: '<b>Try this:</b> set ' + LAB.E('B = 2') + ' and the period becomes ' + LAB.E('π') + ': two waves in the same space.'
  },
  schematic: false,
  source: { label: 'Sine wave', url: 'https://en.wikipedia.org/wiki/Sine_wave' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var A = 1, B = 1, C = 0;

    var mA = api.metric({ label: { ar: 'السعة', en: 'Amplitude' } });
    var mP = api.metric({ label: { ar: 'الدورة', en: 'Period' } });
    var mS = api.metric({ label: { ar: 'الإزاحة', en: 'Shift' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'السعة A', en: 'Amplitude A' }, min: -2.5, max: 2.5, step: 0.1, value: A,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { A = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'B (تضغط أفقيًا)', en: 'B (horizontal squeeze)' }, min: 0.5, max: 3, step: 0.1, value: B,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { B = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الإزاحة C', en: 'Phase C' }, min: -3, max: 3, step: 0.1, value: C,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { C = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w;
      var g = LAB.grid(st, {
        xmin: -2 * Math.PI, xmax: 2 * Math.PI, ymin: -3, ymax: 3,
        pad: { l: 46, r: 20, t: 44, b: 34 }
      });
      g.clear();
      g.axes({ stepX: Math.PI, stepY: 1, ticks: 4, ticksY: 6 });

      // الموجة الأصلية باهتة للمقارنة
      LAB.curve(g, function (x) { return Math.sin(x); }, { color: 'rgba(147,166,192,0.45)', width: 1.6, dash: [5, 5] });
      // الموجة المحوّلة
      LAB.curve(g, function (x) { return A * Math.sin(B * x + C); }, { color: '#37d6c2', width: 2.6 });

      // خطا السعة
      var amp = Math.abs(A);
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(g.X(-2 * Math.PI), g.Y(amp)); ctx.lineTo(g.X(2 * Math.PI), g.Y(amp)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(g.X(-2 * Math.PI), g.Y(-amp)); ctx.lineTo(g.X(2 * Math.PI), g.Y(-amp)); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, '+A = ' + amp.toFixed(1), g.X(-2 * Math.PI) + 34, g.Y(amp) - 10, { size: 11, color: '#f7b23f', mono: true });
      LAB.label(ctx, '−A', g.X(-2 * Math.PI) + 16, g.Y(-amp) + 12, { size: 11, color: '#f7b23f', mono: true });

      // علامة الدورة: شريط من صفر الموجة للي بعده، فوق المحور مباشرة
      var per = 2 * Math.PI / Math.abs(B);
      var x0 = -C / B;
      var xa = x0, xb = x0 + per;
      if (xb <= 2 * Math.PI && xa >= -2 * Math.PI) {
        var ybar = g.Y(0) - 16;
        ctx.save();
        ctx.strokeStyle = 'rgba(154,140,248,0.95)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(g.X(xa), ybar - 9); ctx.lineTo(g.X(xa), ybar + 9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(g.X(xb), ybar - 9); ctx.lineTo(g.X(xb), ybar + 9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(g.X(xa), ybar); ctx.lineTo(g.X(xb), ybar); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, 'period = ' + per.toFixed(2), (g.X(xa) + g.X(xb)) / 2, ybar - 16, {
          size: 11, color: '#9a8cf8', mono: true, bg: 'rgba(4,10,18,0.75)'
        });
      }

      LAB.label(ctx, 'y = ' + (A < 0 ? '−' : '') + Math.abs(A).toFixed(1) + '·sin(' + B.toFixed(1) + 'x' +
        (C >= 0 ? ' + ' : ' − ') + Math.abs(C).toFixed(1) + ')',
        w / 2, 20, { size: 13, color: '#eaf1fa', mono: true, weight: '800' });

      mA.set(amp.toFixed(1));
      mP.set(per.toFixed(2));
      mS.set((-C / B).toFixed(2));
      note.set(api.t(
        'الرمادي الباهت هو ' + LAB.E('sin x') + ' للمقارنة. زيادة ' + LAB.E('B') + ' بتقرّب الموجة مش بتباعدها.',
        'The faint grey curve is ' + LAB.E('sin x') + ' for comparison. Raising ' + LAB.E('B') + ' brings the waves closer, not further apart.'
      ));
    }

    function say() {
      var period = 2 * Math.PI / Math.abs(B);
      api.setTakeaway(api.t(
        'السعة ' + LAB.E(Math.abs(A).toFixed(1)) + ' والدورة ' + LAB.E(period.toFixed(2)) + ' والإزاحة ' + LAB.E((-C / B).toFixed(2)) + '. السعة بتحدد الارتفاع، و' + LAB.E('B') + ' بتحدد كم موجة في المسافة، و' + LAB.E('C') + ' بتزحزحها يمين وشمال من غير ما تغيّر شكلها.',
        'Amplitude ' + LAB.E(Math.abs(A).toFixed(1)) + ', period ' + LAB.E(period.toFixed(2)) + ', shift ' + LAB.E((-C / B).toFixed(2)) + '. Amplitude sets the height, ' + LAB.E('B') + ' sets how many waves fit the width, and ' + LAB.E('C') + ' slides it without changing its shape.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
