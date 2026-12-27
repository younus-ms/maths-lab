LAB.define({
  id: 'identity-pythag', num: 68, category: 'trig',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 12h8M12 12l5.6 5.6"/></svg>',
  title: { ar: 'المتطابقة: sin² + cos² = 1 على الدائرة', en: 'The identity: sin² + cos² = 1 on the circle' },
  subtitle: { ar: 'فيثاغورس جوه دائرة الوحدة', en: 'Pythagoras inside the unit circle' },
  card: {
    ar: 'حرّك الزاوية وشوف المربعين بيتحوّلوا معاها — مجموعهم واحد دايمًا، لأن الوتر واحد.',
    en: 'Move the angle and watch the two squares change: their sum stays one, because the hypotenuse is one.'
  },
  fact: {
    ar: LAB.E('sin²θ + cos²θ = 1') + ' هي معادلة دائرة الوحدة ' + LAB.E('x² + y² = 1') + ' بعد ما تحط ' + LAB.E('x = cos θ') + ' و' + LAB.E('y = sin θ') + '. يعني هي فيثاغورس على مثلث وتَره ' + LAB.E('1') + '. ومنها: ' + LAB.E('tan²θ + 1 = sec²θ') + ' بالقسمة على ' + LAB.E('cos²') + '. المتطابقات مش قواعد تُحفظ — هي أشكال هندسية مكتوبة جبرًا.',
    en: LAB.E('sin²θ + cos²θ = 1') + ' is the unit circle equation ' + LAB.E('x² + y² = 1') + ' with ' + LAB.E('x = cos θ') + ' and ' + LAB.E('y = sin θ') + '. It is Pythagoras on a triangle whose hypotenuse is ' + LAB.E('1') + '. Dividing by ' + LAB.E('cos²') + ' gives ' + LAB.E('tan²θ + 1 = sec²θ') + '. Identities are not rules to memorise: they are geometry written as algebra.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> عند ' + LAB.E('45°') + ' المربعان متساويان (' + LAB.E('0.5') + ' لكل واحد). عند ' + LAB.E('0°') + ' واحد ' + LAB.E('1') + ' والتاني ' + LAB.E('0') + '.',
    en: '<b>Try this:</b> at ' + LAB.E('45°') + ' the squares are equal (' + LAB.E('0.5') + ' each); at ' + LAB.E('0°') + ' one is ' + LAB.E('1') + ' and the other ' + LAB.E('0') + '.'
  },
  schematic: false,
  source: { label: 'Pythagorean trigonometric identity', url: 'https://en.wikipedia.org/wiki/Pythagorean_trigonometric_identity' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var deg = 40;
    var handles = [];

    var mS = api.metric({ label: { ar: 'sin²', en: 'sin²' } });
    var mC = api.metric({ label: { ar: 'cos²', en: 'cos²' } });
    var mT = api.metric({ label: { ar: 'المجموع', en: 'Sum' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.28, h * 0.36);
      var cx = w * 0.42, cy = h * 0.5;
      var rad = deg * Math.PI / 180;
      var sn = Math.sin(rad), cs = Math.cos(rad);

      // الدائرة والمحاور
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.6)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - R * 1.2, cy); ctx.lineTo(cx + R * 1.2, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - R * 1.2); ctx.lineTo(cx, cy + R * 1.2); ctx.stroke();
      ctx.restore();

      var P = { x: cx + cs * R, y: cy - sn * R };

      // المثلث القائم
      LAB.poly(ctx, [{ x: cx, y: cy }, { x: P.x, y: cy }, P], {
        fill: 'rgba(55,214,194,0.16)', stroke: 'rgba(55,214,194,0.9)', width: 2
      });

      // مربع cos² على الضلع الأفقي، ومربع sin² على الضلع الرأسي
      var sw = Math.abs(cs) * R, sh = Math.abs(sn) * R;
      ctx.save();
      ctx.fillStyle = 'rgba(55,214,194,0.20)';
      ctx.strokeStyle = 'rgba(55,214,194,0.7)';
      ctx.beginPath();
      ctx.rect(P.x < cx ? P.x : cx, cy + 8, sw, sw);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(247,178,63,0.20)';
      ctx.strokeStyle = 'rgba(247,178,63,0.7)';
      ctx.beginPath();
      ctx.rect(cx - 8 - sh, P.y < cy ? P.y : cy, sh, sh);
      ctx.fill(); ctx.stroke();
      ctx.restore();

      LAB.label(ctx, 'cos² = ' + (cs * cs).toFixed(3), (P.x < cx ? P.x : cx) + sw / 2, cy + 8 + sw / 2, {
        size: 11, color: '#37d6c2', mono: true, bg: 'rgba(4,10,18,0.6)'
      });
      LAB.label(ctx, 'sin² = ' + (sn * sn).toFixed(3), cx - 8 - sh / 2, (P.y < cy ? P.y : cy) + sh / 2, {
        size: 11, color: '#f7b23f', mono: true, bg: 'rgba(4,10,18,0.6)'
      });

      LAB.dot(ctx, P.x, P.y, { r: 8, fill: '#9a8cf8' });
      LAB.dot(ctx, cx, cy, { r: 4, fill: '#eaf1fa' });
      LAB.label(ctx, deg + '°', cx + 26, cy - 14, { size: 11.5, color: '#9a8cf8', mono: true });

      handles = [{ id: 'a', x: P.x, y: P.y, r: 28 }];

      LAB.label(ctx, 'sin² + cos² = ' + (sn * sn + cs * cs).toFixed(6), w / 2, h - 18, {
        size: 15, color: '#eaf1fa', mono: true, weight: '800'
      });

      mS.set((sn * sn).toFixed(4)); mC.set((cs * cs).toFixed(4));
      mT.set((sn * sn + cs * cs).toFixed(6));
      note.set(api.t(
        'الوتر دائمًا ' + LAB.E('1') + ' لأننا على دائرة الوحدة — فالمجموع ' + LAB.E('1') + ' دايمًا.',
        'The hypotenuse is always ' + LAB.E('1') + ' on the unit circle, so the sum is always ' + LAB.E('1') + '.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var cx = st.w * 0.42, cy = st.h * 0.5;
        var rad = Math.atan2(cy - p.y, p.x - cx);
        if (rad < 0) rad += Math.PI * 2;
        deg = Math.round(rad * 180 / Math.PI);
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var rad = deg * Math.PI / 180;
      var sn = Math.sin(rad), cs = Math.cos(rad);
      api.setTakeaway(api.t(
        'عند ' + LAB.E(deg + '°') + ': ' + LAB.E('sin² = ' + (sn * sn).toFixed(3)) + ' و' + LAB.E('cos² = ' + (cs * cs).toFixed(3)) + ' ومجموعهم ' + LAB.E((sn * sn + cs * cs).toFixed(4)) + '. الاتنين بيتغيّروا والمجموع ثابت — لأن ده مجرد فيثاغورس على وتر طوله ' + LAB.E('1') + '.',
        'At ' + LAB.E(deg + '°') + ': ' + LAB.E('sin² = ' + (sn * sn).toFixed(3)) + ', ' + LAB.E('cos² = ' + (cs * cs).toFixed(3)) + ', sum ' + LAB.E((sn * sn + cs * cs).toFixed(4)) + '. Both change while the sum holds, because this is just Pythagoras with hypotenuse ' + LAB.E('1') + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
