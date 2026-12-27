LAB.define({
  id: 'triangle-construct', num: 47, category: 'geometry',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19L11 6l9 13z"/><circle cx="11" cy="6" r="1.6"/><circle cx="4" cy="19" r="1.6"/><circle cx="20" cy="19" r="1.6"/></svg>',
  title: { ar: 'بناء المثلث: إمتى الأضلاع بتحدد الشكل؟', en: 'Constructing a triangle: when do the sides decide the shape?' },
  subtitle: { ar: 'SSS ومتباينة المثلث', en: 'SSS and the triangle inequality' },
  card: {
    ar: 'اسحب الأضلاع الثلاثة. لو أي ضلع أطول من مجموع الاتنين التانيين، المثلث بيقفل ومش بيتكوّن.',
    en: 'Drag the three sides. If one is longer than the other two together, the triangle collapses and cannot close.'
  },
  fact: {
    ar: 'ثلاثة أضلاع بتحدد مثلثًا واحدًا (SSS) بشرط متباينة المثلث: مجموع أي ضلعين أكبر من الثالث. ' + LAB.E('a + b > c') + ' للثلاثة. عند ' + LAB.E('a + b = c') + ' بيتحول لقطعة مستقيمة، وتحته مش بيتكوّن أصلًا. وده اللي بيفسّر ليه المسطرة والفرجار بيقفلوا شكلًا واحدًا، وليه SSS حالة تطابق.',
    en: 'Three sides determine one triangle (SSS) provided the triangle inequality holds: any two sides together exceed the third, ' + LAB.E('a + b > c') + ' for all three. At ' + LAB.E('a + b = c') + ' it degenerates to a segment, and below that no triangle exists. That is why ruler-and-compass constructions close uniquely, and why SSS is a congruence criterion.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي a = ' + LAB.E('3') + ' وb = ' + LAB.E('4') + '، وارفع c لحد ' + LAB.E('7') + ' — المثلث بيتحوّل لخط مستقيم.',
    en: '<b>Try this:</b> set a = ' + LAB.E('3') + ' and b = ' + LAB.E('4') + ', then raise c to ' + LAB.E('7') + ': the triangle flattens into a straight line.'
  },
  schematic: false,
  source: { label: 'Triangle inequality; SSS congruence', url: 'https://en.wikipedia.org/wiki/Triangle_inequality' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var a = 3, b = 4, c = 5;
    var handles = [];

    var mC = api.metric({ label: { ar: 'الحالة', en: 'Status' } });
    var mP = api.metric({ label: { ar: 'المحيط', en: 'Perimeter' } });
    var mA = api.metric({ label: { ar: 'أكبر زاوية', en: 'Largest angle' }, unit: '°' });
    var note = api.ui.note(api.panel, '');

    function valid() { return a + b > c && a + c > b && b + c > a; }

    function geom() {
      // إحداثيات: الضلع c على المحور الأفقي من (0,0) إلى (c,0)، والرأس الثالث من تقاطع دائرتين
      var x = (a * a + c * c - b * b) / (2 * c);
      var y2 = a * a - x * x;
      var y = y2 > 0 ? Math.sqrt(y2) : 0;
      return { x: x, y: y };
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var scale = Math.min((w * 0.62) / Math.max(a, b, c), (h * 0.62) / Math.max(a, b, c, 4));
      var ox = w * 0.5 - c * scale / 2, oy = h * 0.82;
      var g = geom();
      var P0 = { x: ox, y: oy }, P1 = { x: ox + c * scale, y: oy };
      var P2 = { x: ox + g.x * scale, y: oy - g.y * scale };

      var ok = valid();
      LAB.poly(ctx, [P0, P1, P2], {
        fill: ok ? 'rgba(55,214,194,0.16)' : 'rgba(239,100,114,0.16)',
        stroke: ok ? 'rgba(55,214,194,0.9)' : 'rgba(239,100,114,0.9)', width: 2.4
      });

      function sideLabel(p, q, text, color) {
        LAB.label(ctx, text, (p.x + q.x) / 2, (p.y + q.y) / 2 - 12, {
          size: 13, color: color, mono: true, weight: '800', bg: 'rgba(4,10,18,0.7)'
        });
      }
      sideLabel(P0, P1, 'c = ' + c, '#f7b23f');
      sideLabel(P0, P2, 'a = ' + a, '#37d6c2');
      sideLabel(P1, P2, 'b = ' + b, '#9a8cf8');

      handles = [
        { id: 'a', x: P0.x, y: P0.y, r: 22 },
        { id: 'b', x: P1.x, y: P1.y, r: 22 },
        { id: 'c', x: P2.x, y: P2.y, r: 22 }
      ];
      [P0, P1, P2].forEach(function (p) { LAB.dot(ctx, p.x, p.y, { r: 6, fill: '#eaf1fa' }); });

      var msg = ok ? api.t('مثلث صالح', 'valid triangle')
        : (Math.abs(a + b - c) < 1e-9 || Math.abs(a + c - b) < 1e-9 || Math.abs(b + c - a) < 1e-9)
          ? api.t('انطبق على خط مستقيم', 'collapsed to a straight line')
          : api.t('مش بيتكوّن مثلث', 'no triangle exists');
      LAB.label(ctx, msg, w / 2, h * 0.16, { size: 16, color: ok ? '#5bd97a' : '#ef6472', weight: '800' });

      mC.set(msg);
      mC.tone(ok ? '#5bd97a' : '#ef6472');
      mP.set(String(a + b + c));
      // أكبر زاوية من قانون الجيوب التمام
      var big = Math.max(a, b, c);
      var opp = big === c ? [a, b] : big === a ? [b, c] : [a, c];
      var cosA = (opp[0] * opp[0] + opp[1] * opp[1] - big * big) / (2 * opp[0] * opp[1]);
      mA.set(ok ? (Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI).toFixed(1) : '—');
      note.set(api.t(
        'أكبر ضلع ' + LAB.E(String(big)) + '، ومجموع الاتنين التانيين ' + LAB.E(String(a + b + c - big)) + '.',
        'The longest side is ' + LAB.E(String(big)) + ' and the other two sum to ' + LAB.E(String(a + b + c - big)) + '.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var scale = Math.min((st.w * 0.62) / Math.max(a, b, c), (st.h * 0.62) / Math.max(a, b, c, 4));
        var d = Math.hypot(p.x - st.w / 2, p.y - st.h * 0.5) / Math.max(scale, 1);
        if (id === 'a') a = Math.max(1, Math.min(10, Math.round(d)));
        else if (id === 'b') b = Math.max(1, Math.min(10, Math.round(d)));
        else c = Math.max(1, Math.min(10, Math.round(d)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var ok = valid();
      api.setTakeaway(api.t(
        ok
          ? LAB.E(a + ', ' + b + ', ' + c) + ' بيكوّنوا مثلثًا واحدًا، وأكبر زاوية فيه مقابلة لأكبر ضلع. SSS حالة تطابق كاملة.'
          : LAB.E(a + ', ' + b + ', ' + c) + ' مش بيكوّنوا مثلثًا: لازم مجموع أي ضلعين أكبر من الثالث.',
        ok
          ? LAB.E(a + ', ' + b + ', ' + c) + ' determine one triangle, and the largest angle faces the longest side. SSS is a full congruence criterion.'
          : LAB.E(a + ', ' + b + ', ' + c) + ' do not form a triangle: any two sides must exceed the third.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
