LAB.define({
  id: 'area-rect', num: 58, category: 'solids',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="6" width="16" height="12" rx="1"/><path d="M4 10h16M4 14h16M10 6v12M15 6v12"/></svg>',
  title: { ar: 'المساحة: ليه الطول × العرض', en: 'Area: why length times width' },
  subtitle: { ar: 'عدّ المربعات', en: 'Counting unit squares' },
  card: {
    ar: 'اسحب الأبعاد وعدّ المربعات. حاصل الضرب مش قاعدة محفوظة — هو عدد المربعات اللي بتدخل.',
    en: 'Drag the sides and count the squares. The product is not a memorised rule: it is how many unit squares fit.'
  },
  fact: {
    ar: 'مساحة المستطيل = ' + LAB.E('الطول × العرض') + ' لأن المستطيل بيتقسّم لمربعات وحدة: ' + LAB.E('4') + ' صفوف في ' + LAB.E('3') + ' أعمدة = ' + LAB.E('12') + ' مربعًا. وده بيفسّر ليه ضعف الطول = ضعف المساحة، وليه الوحدات مربعة (سم²) مش خطية (سم). وأي شكل تاني بيتقاس بمقارنته بمربعات الوحدة أو بتفكيكه لمستطيلات ومثلثات.',
    en: 'A rectangle’s area is ' + LAB.E('length × width') + ' because it splits into unit squares: ' + LAB.E('4') + ' rows of ' + LAB.E('3') + ' make ' + LAB.E('12') + ' squares. That explains why doubling a side doubles the area, and why the unit is squared (cm²) rather than linear (cm). Any other shape is measured by comparison with unit squares or by cutting it into rectangles and triangles.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضاعف الطول بس — المساحة بتتضاعف. ضاعف الاتنين — بتبقى أربعة أضعاف.',
    en: '<b>Try this:</b> double only the length and the area doubles; double both and it becomes four times larger.'
  },
  schematic: false,
  source: { label: 'Area of a rectangle', url: 'https://en.wikipedia.org/wiki/Area' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var L = 6, W = 4;
    var handles = [], box = null;

    var mA = api.metric({ label: { ar: 'المساحة', en: 'Area' } });
    var mP = api.metric({ label: { ar: 'المحيط', en: 'Perimeter' } });
    var mS = api.metric({ label: { ar: 'عدد المربعات', en: 'Unit squares' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var unit = Math.min((w * 0.6) / 12, (h * 0.66) / 8);
      var ox = w * 0.16, oy = h * 0.84;

      // مربعات الوحدة
      for (var i = 0; i < L; i++) {
        for (var j = 0; j < W; j++) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(ox + i * unit, oy - (j + 1) * unit, unit - 1, unit - 1);
          ctx.fillStyle = (i + j) % 2 ? 'rgba(55,214,194,0.20)' : 'rgba(55,214,194,0.30)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(55,214,194,0.5)';
          ctx.lineWidth = 0.7;
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.save();
      ctx.strokeStyle = 'rgba(234,241,250,0.85)'; ctx.lineWidth = 2;
      ctx.strokeRect(ox, oy - W * unit, L * unit, W * unit);
      ctx.restore();

      LAB.label(ctx, L + ' × ' + W + ' = ' + (L * W) + ' مربعًا', ox + L * unit / 2, oy - W * unit / 2, {
        size: Math.min(22, L * unit * 0.16), color: '#eaf1fa', mono: true, weight: '800'
      });
      LAB.label(ctx, 'الطول = ' + L, ox + L * unit / 2, oy + 18, { size: 12, color: '#93a6c0', mono: true });
      LAB.label(ctx, 'العرض = ' + W, ox - 14, oy - W * unit / 2, { size: 12, color: '#93a6c0', mono: true, align: 'right' });

      box = { ox: ox, oy: oy, unit: unit };
      handles = [
        { id: 'L', x: ox + L * unit, y: oy, r: 22 },
        { id: 'W', x: ox, y: oy - W * unit, r: 22 }
      ];
      LAB.dot(ctx, ox + L * unit, oy, { r: 6, fill: '#37d6c2' });
      LAB.dot(ctx, ox, oy - W * unit, { r: 6, fill: '#37d6c2' });

      mA.set(String(L * W));
      mP.set(String(2 * (L + W)));
      mS.set(String(L * W));
      note.set(api.t(
        'الوحدات مربعة: ' + LAB.E(L * W + ' سم²') + ' مش ' + LAB.E(L + W + ' سم') + '.',
        'The unit is squared: ' + LAB.E(L * W + ' cm²') + ', not ' + LAB.E(L + W + ' cm') + '.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!box) return;
        if (id === 'L') L = Math.max(1, Math.min(12, Math.round((p.x - box.ox) / box.unit)));
        else W = Math.max(1, Math.min(8, Math.round((box.oy - p.y) / box.unit)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'المساحة ' + LAB.E(L + ' × ' + W + ' = ' + (L * W)) + ' مربع وحدة، والمحيط ' + LAB.E('2×(' + L + '+' + W + ') = ' + (2 * (L + W))) + ' وحدة طول. الاتنين بيقيسوا حاجات مختلفة بوحدات مختلفة.',
        'The area is ' + LAB.E(L + ' × ' + W + ' = ' + (L * W)) + ' unit squares, while the perimeter is ' + LAB.E('2×(' + L + '+' + W + ') = ' + (2 * (L + W))) + ' unit lengths. Two different measurements in two different units.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
