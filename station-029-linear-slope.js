LAB.define({
  id: 'linear-slope', num: 29, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19L20 5"/><path d="M4 19h16"/></svg>',
  title: { ar: 'الميل: إزاي الخط بيتحرك', en: 'Slope: how fast the line climbs' },
  subtitle: { ar: 'y = mx + b', en: 'y = mx + b' },
  card: {
    ar: 'اسحب الخط من طرفه. الميل = التغيّر في y ÷ التغيّر في x، والتقاطع هو نقطة البداية.',
    en: 'Drag the line by its end. Slope is the change in y over the change in x, and the intercept is where it starts.'
  },
  fact: {
    ar: 'الميل ' + LAB.E('m = Δy/Δx') + ': لما ' + LAB.E('x') + ' يزيد ' + LAB.E('1') + '، ' + LAB.E('y') + ' بيزيد ' + LAB.E('m') + '. الميل السالب يعني الخط نازل، والصفر يعني أفقي، وغير المعرّف يعني رأسي. و' + LAB.E('y = mx + b') + ' بتقطع المحور الرأسي عند ' + LAB.E('b') + '. مثال: ' + LAB.E('m = 2, b = 1') + ' ← ' + LAB.E('y = 2x + 1') + '.',
    en: 'Slope is ' + LAB.E('m = Δy/Δx') + ': when ' + LAB.E('x') + ' rises by ' + LAB.E('1') + ', ' + LAB.E('y') + ' rises by ' + LAB.E('m') + '. A negative slope falls, zero is horizontal, undefined is vertical. And ' + LAB.E('y = mx + b') + ' meets the vertical axis at ' + LAB.E('b') + '. For example ' + LAB.E('m = 2, b = 1') + ' gives ' + LAB.E('y = 2x + 1') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي الميل ' + LAB.E('0') + ' — الخط أفقي و' + LAB.E('y') + ' ثابت عند ' + LAB.E('b') + '.',
    en: '<b>Try this:</b> set the slope to ' + LAB.E('0') + ': the line goes flat and ' + LAB.E('y') + ' stays at ' + LAB.E('b') + '.'
  },
  schematic: false,
  source: { label: 'Slope; linear function', url: 'https://en.wikipedia.org/wiki/Slope' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var m = 2, b = 1;
    var handles = [], g;

    var mM = api.metric({ label: { ar: 'الميل m', en: 'Slope m' } });
    var mB = api.metric({ label: { ar: 'التقاطع b', en: 'Intercept b' } });
    var mZ = api.metric({ label: { ar: 'جذر الخط', en: 'Zero' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -6, xmax: 6, ymin: -6, ymax: 8, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 6, ticksY: 7 });

      LAB.curve(g, function (x) { return m * x + b; }, { color: '#37d6c2', width: 2.8 });

      // مثلث الميل عند نقطة على الخط
      var x0 = 1, y0 = m * x0 + b;
      var x1 = x0 + 2, y1 = m * x1 + b;
      ctx.save();
      ctx.strokeStyle = 'rgba(247,178,63,0.8)';
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(g.X(x0), g.Y(y0));
      ctx.lineTo(g.X(x1), g.Y(y0));
      ctx.lineTo(g.X(x1), g.Y(y1));
      ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'Δx = 2', (g.X(x0) + g.X(x1)) / 2, g.Y(y0) + 14, { size: 10.5, color: '#f7b23f', mono: true });
      LAB.label(ctx, 'Δy = ' + (2 * m), g.X(x1) + 26, (g.Y(y0) + g.Y(y1)) / 2, { size: 10.5, color: '#f7b23f', mono: true });

      LAB.dot(ctx, g.X(0), g.Y(b), { r: 7, fill: '#9a8cf8' });
      LAB.label(ctx, 'b = ' + b, g.X(0) + 24, g.Y(b), { size: 11.5, color: '#9a8cf8', mono: true });

      // مقبض طرف الخط
      var hx = 4, hy = m * hx + b;
      handles = [{ id: 'line', x: g.X(hx), y: g.Y(hy), r: 26 }];
      LAB.dot(ctx, g.X(hx), g.Y(hy), { r: 6, fill: '#37d6c2' });

      LAB.label(ctx, 'y = ' + (m === 0 ? '' : m === 1 ? '' : m === -1 ? '−' : m) + 'x' + (b === 0 ? '' : (b > 0 ? ' + ' + b : ' − ' + (-b))),
        g.X(-5.6), g.Y(7.2), { size: 14, color: '#eaf1fa', mono: true, align: 'left', weight: '800' });

      mM.set(String(m)); mB.set(String(b));
      mZ.set(m === 0 ? '—' : (+((-b) / m).toFixed(2)).toString());
      note.set(api.t(
        'ميل ' + LAB.E(String(m)) + ' يعني كل خطوة ' + LAB.E('1') + ' يمين، ' + LAB.E(String(m)) + ' فوق.',
        'A slope of ' + LAB.E(String(m)) + ' means each step of ' + LAB.E('1') + ' right moves ' + LAB.E(String(m)) + ' up.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        var px = g.ix(p.x), py = g.iy(p.y);
        // السحب يحدد الميل من نقطة التثبيت (0,b)
        var mm = (py - b) / (px === 0 ? 0.001 : px);
        m = Math.max(-4, Math.min(4, Math.round(mm * 2) / 2));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'الميل ' + LAB.E('m = ' + m) + ' والتقاطع ' + LAB.E('b = ' + b) + '. ' + (m === 0 ? 'خط أفقي: y ثابت.' : m > 0 ? 'خط صاعد: كل ' + LAB.E('1') + ' يمين بيطلع ' + LAB.E(String(m)) + '.' : 'خط نازل: كل ' + LAB.E('1') + ' يمين بينزل ' + LAB.E(String(-m)) + '.'),
        'Slope ' + LAB.E('m = ' + m) + ' with intercept ' + LAB.E('b = ' + b) + '. ' + (m === 0 ? 'A flat line: y is constant.' : m > 0 ? 'Rising: every ' + LAB.E('1') + ' right climbs ' + LAB.E(String(m)) + '.' : 'Falling: every ' + LAB.E('1') + ' right drops ' + LAB.E(String(-m)) + '.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
