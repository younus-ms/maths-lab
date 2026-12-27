LAB.define({
  id: 'piecewise', num: 34, category: 'functions',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18h7"/><path d="M11 10h9"/><path d="M11 18v-8"/></svg>',
  title: { ar: 'الدالة متعددة القواعد: القاعدة بتتغيّر مع x', en: 'A piecewise function: the rule changes with x' },
  subtitle: { ar: 'الانقطاع والقفزة', en: 'Breaks and jumps' },
  card: {
    ar: 'اسحب x عبر نقطة التغيير وشوف القاعدة بتتبدّل، والقيمة ممكن تقفز.',
    en: 'Drag x across the switch point and watch the rule change; the value may jump.'
  },
  fact: {
    ar: 'الدالة ممكن تتعرف بقواعد مختلفة على مجالات مختلفة: ' + LAB.E('f(x) = x²') + ' لو ' + LAB.E('x < 1') + '، و' + LAB.E('f(x) = 2x − 1') + ' لو ' + LAB.E('x ≥ 1') + '. عند نقطة التغيير لازم نحدد أي قاعدة تنطبق — وهنا التانية. لو القيمتين متساويتين عند النقطة الدالة متصلة، وإلا فيها قفزة. المتّجه بيقف عند حدوده، والفاتورة بتتغيّر عند شرائح معينة — نفس الفكرة.',
    en: 'A function can be defined by different rules on different domains: ' + LAB.E('f(x) = x²') + ' for ' + LAB.E('x < 1') + ' and ' + LAB.E('f(x) = 2x − 1') + ' for ' + LAB.E('x ≥ 1') + '. At the switch point you must say which rule applies — here the second. Equal values there mean a continuous function; otherwise there is a jump. Tax brackets and shipping tiers are the same idea.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك x حوالين ' + LAB.E('1') + ': من الشمال القيمة تقرب من ' + LAB.E('1') + '، ومن اليمين ' + LAB.E('1') + ' — الدالة متصلة هنا.',
    en: '<b>Try this:</b> move x around ' + LAB.E('1') + ': from the left the value approaches ' + LAB.E('1') + ', from the right it is ' + LAB.E('1') + '. This one is continuous.'
  },
  schematic: false,
  source: { label: 'Piecewise function', url: 'https://en.wikipedia.org/wiki/Piecewise_function' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var x = 1.5, sw = 1;
    var handles = [], g;

    var mX = api.metric({ label: { ar: 'x', en: 'x' } });
    var mV = api.metric({ label: { ar: 'f(x)', en: 'f(x)' } });
    var mR = api.metric({ label: { ar: 'القاعدة', en: 'Rule' } });
    var mC = api.metric({ label: { ar: 'عند نقطة التغيير', en: 'At the switch' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'نقطة التغيير', en: 'Switch point' }, min: 0, max: 4, step: 1, value: sw,
      format: function (v) { return String(v); }, oninput: function (v) { sw = v; draw(); say(); }
    });

    function f(t) { return t < sw ? t * t : 2 * t - 1; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      g = LAB.grid(st, { xmin: -1, xmax: 6, ymin: -2, ymax: 10, pad: { l: 34, r: 22, t: 14, b: 28 } });
      g.clear(); g.axes({ ticks: 6, ticksY: 6 });

      // القاعدتان مرسومتان بقطعتين
      LAB.curve(g, function (t) { return t < sw ? t * t : NaN; }, { color: '#37d6c2', width: 2.8 });
      LAB.curve(g, function (t) { return t >= sw ? 2 * t - 1 : NaN; }, { color: '#f7b23f', width: 2.8 });

      // نقطة التغيير
      var leftV = sw * sw, rightV = 2 * sw - 1;
      LAB.dot(ctx, g.X(sw), g.Y(leftV), { r: 5, fill: 'rgba(55,214,194,0.9)', ring: '#fff' });
      LAB.dot(ctx, g.X(sw), g.Y(rightV), { r: 7, fill: '#f7b23f' });
      ctx.save();
      ctx.setLineDash([3, 4]);
      ctx.strokeStyle = 'rgba(147,166,192,0.5)';
      ctx.beginPath(); ctx.moveTo(g.X(sw), g.Y(-2)); ctx.lineTo(g.X(sw), g.Y(10)); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'x = ' + sw, g.X(sw), g.Y(9.2), { size: 11, color: '#93a6c0', mono: true });

      // النقطة الحالية
      LAB.dot(ctx, g.X(x), g.Y(f(x)), { r: 8, fill: '#5bd97a' });
      LAB.label(ctx, '(' + (+x.toFixed(2)) + ', ' + (+f(x).toFixed(2)) + ')', g.X(x), g.Y(f(x)) - 16, {
        size: 11.5, color: '#5bd97a', mono: true, bg: 'rgba(4,10,18,0.7)'
      });

      handles = [{ id: 'x', x: g.X(x), y: g.Y(0), r: 22 }];
      LAB.dot(ctx, g.X(x), g.Y(0), { r: 6, fill: '#5bd97a' });

      var jump = Math.abs(leftV - rightV) > 1e-9;
      LAB.label(ctx, jump ? api.t('فيه قفزة ' + Math.abs(leftV - rightV).toFixed(2), 'a jump of ' + Math.abs(leftV - rightV).toFixed(2))
        : api.t('متصلة عند نقطة التغيير', 'continuous at the switch'),
        w / 2, h - 20, { size: 12.5, color: jump ? '#ef6472' : '#5bd97a' });

      mX.set((+x.toFixed(2)).toString());
      mV.set((+f(x).toFixed(2)).toString());
      mR.set(x < sw ? 'x²' : '2x − 1');
      mC.set(jump ? api.t('قفزة', 'jump') : api.t('متصلة', 'continuous'));
      mC.tone(jump ? '#ef6472' : '#5bd97a');
      note.set(api.t(
        'من الشمال ' + LAB.E(leftV.toFixed(2)) + ' ومن اليمين ' + LAB.E(rightV.toFixed(2)),
        'From the left ' + LAB.E(leftV.toFixed(2)) + ', from the right ' + LAB.E(rightV.toFixed(2))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!g) return;
        x = Math.max(-0.8, Math.min(5.8, Math.round(g.ix(p.x) * 10) / 10));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var leftV = sw * sw, rightV = 2 * sw - 1;
      api.setTakeaway(api.t(
        'عند ' + LAB.E('x = ' + (+x.toFixed(1))) + ' القاعدة ' + LAB.E(x < sw ? 'x²' : '2x − 1') + ' والمخرج ' + LAB.E((+f(x).toFixed(2)).toString()) + '. ' +
        (Math.abs(leftV - rightV) < 1e-9 ? 'القاعدتان بتتقابلوا عند نفس القيمة، فالدالة متصلة.' : 'القاعدتان بتدّيوا قيمتين مختلفتين عند ' + LAB.E(String(sw)) + '، فالدالة فيها قفزة.'),
        'At ' + LAB.E('x = ' + (+x.toFixed(1))) + ' the rule is ' + LAB.E(x < sw ? 'x²' : '2x − 1') + ' and the output is ' + LAB.E((+f(x).toFixed(2)).toString()) + '. ' +
        (Math.abs(leftV - rightV) < 1e-9 ? 'The two rules meet at the same value, so the function is continuous.' : 'The rules disagree at ' + LAB.E(String(sw)) + ', so the function jumps.')
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
