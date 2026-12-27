LAB.define({
  id: 'circle-area', num: 60, category: 'solids',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 12L19 8"/></svg>',
  title: { ar: 'مساحة الدائرة: القطاعات بتتحوّل لمستطيل', en: 'Circle area: the sectors become a rectangle' },
  subtitle: { ar: 'πr² من نصف محيط × نصف قطر', en: 'πr² from half the circumference × r' },
  card: {
    ar: 'قطّع الدائرة لقطاعات ورتّبها في صف. كل ما القطاعات تكتر، الشكل يقرب من مستطيل أبعاده ' + LAB.E('πr') + ' و' + LAB.E('r') + '.',
    en: 'Cut the circle into sectors and line them up. The more sectors, the closer it comes to a rectangle of sides ' + LAB.E('πr') + ' and ' + LAB.E('r') + '.'
  },
  fact: {
    ar: 'مساحة الدائرة ' + LAB.E('πr²') + '، والمحيط ' + LAB.E('2πr') + '. القطع والترتيب بيوضحوا السبب: نص القطاعات فوق ونص تحت بيكوّنوا مستطيلًا عرضه نصف المحيط (' + LAB.E('πr') + ') وطوله ' + LAB.E('r') + '، فالمساحة ' + LAB.E('πr × r = πr²') + '. و' + LAB.E('π') + ' مش رقم مخترع: هو نسبة المحيط للقطر في أي دائرة، وقيمته ' + LAB.E('3.14159…') + '.',
    en: 'A circle has area ' + LAB.E('πr²') + ' and circumference ' + LAB.E('2πr') + '. The cutting shows why: half the sectors above and half below form a rectangle of width half the circumference (' + LAB.E('πr') + ') and height ' + LAB.E('r') + ', so the area is ' + LAB.E('πr × r = πr²') + '. And ' + LAB.E('π') + ' is not invented: it is the circumference-to-diameter ratio of any circle, about ' + LAB.E('3.14159…') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> زوّد عدد القطاعات — الشكل بيقرب من مستطيل، والمساحة بتفضل ' + LAB.E('πr²') + '.',
    en: '<b>Try this:</b> raise the number of sectors: the shape approaches a rectangle and the area stays ' + LAB.E('πr²') + '.'
  },
  schematic: false,
  source: { label: 'Area of a disk', url: 'https://en.wikipedia.org/wiki/Area_of_a_circle' },

  init: (function () {
    return function (api) {
      var st = api.stage({ ratio: 0.56 });
      var n = 8, r = 1;
      var handles = [];

      var mA = api.metric({ label: { ar: 'المساحة', en: 'Area' } });
      var mC = api.metric({ label: { ar: 'المحيط', en: 'Circumference' } });
      var mN = api.metric({ label: { ar: 'القطاعات', en: 'Sectors' } });
      var note = api.ui.note(api.panel, '');

      api.ui.slider(api.panel, {
        label: { ar: 'عدد القطاعات', en: 'Sectors' }, min: 4, max: 40, step: 2, value: n,
        format: function (v) { return String(v); }, oninput: function (v) { n = v; draw(); say(); }
      });

      function draw() {
        var ctx = st.ctx, w = st.w, h = st.h;
        ctx.clearRect(0, 0, w, h);
        var bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        // القطاعات مرتبة كأسنان داخل شريط ارتفاعه r وعرضه πr:
        // الصف العلوي رأسه على قاعدة الشريط ويفتح لأعلى، والسفلي رأسه على قمته ويفتح لأسفل،
        // ومتزحزح نصف قطاع عشان الأسنان تتعشّق — فالمساحة الكلية = πr × r.
        var R = Math.min(h * 0.34, w * 0.12);
        var half = n / 2;
        var segW = (Math.PI * R) / half;
        var bandW = Math.PI * R;
        var ox = w * 0.5 - bandW / 2, yB = h * 0.58, yT = yB - R;
        var ang = 2 * Math.PI / n;

        for (var i = 0; i < n; i++) {
          var up = i < half;
          var x = ox + (i % half) * segW + (up ? 0 : segW / 2);
          var y = up ? yB : yT;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(up ? -Math.PI / 2 : Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, R, -ang / 2, ang / 2);
          ctx.closePath();
          ctx.fillStyle = i % 2 ? 'rgba(55,214,194,0.30)' : 'rgba(55,214,194,0.18)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(55,214,194,0.6)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
          ctx.restore();
        }

        // المستطيل المكافئ: πr عرضًا وr ارتفاعًا
        ctx.save();
        ctx.setLineDash([6, 5]);
        ctx.strokeStyle = 'rgba(247,178,63,0.9)';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(ox, yT, bandW, R);
        ctx.restore();
        LAB.label(ctx, 'πr', ox + bandW / 2, yT - 16, { size: 12, color: '#f7b23f', mono: true });
        LAB.label(ctx, 'r', ox - 12, yT + R / 2, { size: 12, color: '#f7b23f', mono: true, align: 'right' });

        LAB.label(ctx, api.t('قطاعات مرتبة ≈ مستطيل πr × r', 'sectors lined up ≈ a πr × r rectangle'), w / 2, h - 18, {
          size: 12, color: '#93a6c0'
        });

        var area = Math.PI * r * r;
        mA.set(area.toFixed(4));
        mC.set((2 * Math.PI * r).toFixed(4));
        mN.set(String(n));
        note.set(api.t(
          'كل ما n يكبر، الحواف المائلة بتقل والتقريب بيتحسّن.',
          'As n grows the slanted edges shrink and the approximation improves.'
        ));
      }

      function say() {
        api.setTakeaway(api.t(
          'المساحة ' + LAB.E('πr² = π ≈ 3.1416') + ' والمحيط ' + LAB.E('2π ≈ 6.2832') + ' عند نصف قطر 1. الترتيب بيوضح إن المساحة = نصف المحيط × نصف القطر — والنتيجة ثابتة مهما كان عدد القطاعات.',
          'Area ' + LAB.E('πr² = π ≈ 3.1416') + ' and circumference ' + LAB.E('2π ≈ 6.2832') + ' at radius 1. The arrangement shows area = half the circumference × radius, and the result does not depend on how many sectors you cut.'
        ));
      }

      st.paint(draw);
      draw(); say();
    };
  })()
});
