LAB.define({
  id: 'angle-sum', num: 45, category: 'geometry',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 19L12 5l8 14z"/><path d="M12 12v7"/></svg>',
  title: { ar: 'زوايا المثلث: مية وتمانين، دايمًا', en: 'A triangle’s angles: one hundred eighty, always' },
  subtitle: { ar: 'قص الزوايا وترتيبها', en: 'Cut the angles and lay them out' },
  card: {
    ar: 'اسحب رؤوس المثلث وغيّر شكله كله. مجموع الزوايا ما بيتغيّرش — جرّب تكسره.',
    en: 'Drag the vertices and reshape the triangle completely. The angle sum never changes: try to break it.'
  },
  fact: {
    ar: 'مجموع زوايا أي مثلث ' + LAB.E('180°') + '. السبب: خط موازٍ لقاعدة يمر بالرأس المقابل، فالزاويتان الجانبيتان تبادل مع زاويتي القاعدة، والثلاثة بيكوّنوا خطًّا مستقيمًا. وده مش قياس تقريبي — أي مثلث، بأي حجم وبأي شكل. ومنه: زوايا المربع ' + LAB.E('360°') + '، والمضلع ' + LAB.E('n') + ' ضلع مجموعه ' + LAB.E('(n − 2)×180°') + '.',
    en: 'The angles of any triangle sum to ' + LAB.E('180°') + '. The reason: draw a parallel to the base through the opposite vertex; the two outer angles alternate with the base angles, and the three then form a straight line. It is not approximate: every triangle, any size, any shape. From it: a quadrilateral gives ' + LAB.E('360°') + ' and an ' + LAB.E('n') + '-gon gives ' + LAB.E('(n − 2)×180°') + '.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب رأسًا لآخر مكان ممكن — المجموع بيفضل ' + LAB.E('180°') + '، والشكل هو اللي بيتغيّر.',
    en: '<b>Try this:</b> drag a vertex as far as it goes: the sum stays ' + LAB.E('180°') + ' and only the shape changes.'
  },
  schematic: false,
  source: { label: 'Sum of angles of a triangle', url: 'https://en.wikipedia.org/wiki/Sum_of_angles_of_a_triangle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    // رؤوس بإحداثيات بكسل نسبية
    var P = [{ x: 0.18, y: 0.82 }, { x: 0.82, y: 0.82 }, { x: 0.55, y: 0.2 }];
    var handles = [];

    var mA = api.metric({ label: { ar: 'الزاوية A', en: 'Angle A' }, unit: '°' });
    var mB = api.metric({ label: { ar: 'الزاوية B', en: 'Angle B' }, unit: '°' });
    var mC = api.metric({ label: { ar: 'الزاوية C', en: 'Angle C' }, unit: '°' });
    var mS = api.metric({ label: { ar: 'المجموع', en: 'Sum' }, unit: '°' });
    var note = api.ui.note(api.panel, '');

    function angle(i) {
      var a = P[i], b = P[(i + 1) % 3], c = P[(i + 2) % 3];
      var v1 = { x: b.x - a.x, y: b.y - a.y }, v2 = { x: c.x - a.x, y: c.y - a.y };
      var dot = v1.x * v2.x + v1.y * v2.y;
      var m1 = Math.hypot(v1.x, v1.y), m2 = Math.hypot(v2.x, v2.y);
      return Math.acos(Math.max(-1, Math.min(1, dot / (m1 * m2)))) * 180 / Math.PI;
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var pts = P.map(function (p) { return { x: p.x * w, y: p.y * h }; });
      LAB.poly(ctx, pts, { fill: 'rgba(55,214,194,0.14)', stroke: 'rgba(55,214,194,0.9)', width: 2.4 });

      // أقواس الزوايا
      var names = ['A', 'B', 'C'];
      for (var i = 0; i < 3; i++) {
        var a = pts[i];
        var ang = angle(i);
        var start = Math.atan2(pts[(i + 1) % 3].y - a.y, pts[(i + 1) % 3].x - a.x);
        var end = Math.atan2(pts[(i + 2) % 3].y - a.y, pts[(i + 2) % 3].x - a.x);
        ctx.save();
        ctx.strokeStyle = 'rgba(247,178,63,0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(a.x, a.y, Math.min(46, w * 0.05), Math.min(start, end), Math.max(start, end));
        ctx.stroke();
        ctx.restore();
        var mid = (start + end) / 2;
        LAB.label(ctx, names[i] + ' ' + ang.toFixed(1) + '°', a.x + Math.cos(mid) * Math.min(70, w * 0.075),
          a.y + Math.sin(mid) * Math.min(70, w * 0.075), { size: 12, color: '#f7b23f', mono: true, weight: '800' });
      }

      handles = pts.map(function (p, i) { return { id: i, x: p.x, y: p.y, r: 26 }; });
      pts.forEach(function (p) { LAB.dot(ctx, p.x, p.y, { r: 7, fill: '#37d6c2' }); });

      var A = angle(0), B = angle(1), C = angle(2);
      LAB.label(ctx, A.toFixed(1) + '° + ' + B.toFixed(1) + '° + ' + C.toFixed(1) + '° = ' + (A + B + C).toFixed(1) + '°',
        w / 2, h - 22, { size: 15, color: '#eaf1fa', mono: true, weight: '800' });

      mA.set(A.toFixed(1)); mB.set(B.toFixed(1)); mC.set(C.toFixed(1));
      mS.set((A + B + C).toFixed(1));
      note.set(api.t(
        'المجموع ثابت ' + LAB.E('180°') + ' مهما تحرّكت الرؤوس.',
        'The sum stays ' + LAB.E('180°') + ' however the vertices move.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        P[id] = { x: Math.max(0.06, Math.min(0.94, p.x / st.w)), y: Math.max(0.1, Math.min(0.9, p.y / st.h)) };
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var A = angle(0), B = angle(1), C = angle(2);
      api.setTakeaway(api.t(
        'الزوايا ' + LAB.E(A.toFixed(1) + '°, ' + B.toFixed(1) + '°, ' + C.toFixed(1) + '°') + ' مجموعها ' + LAB.E((A + B + C).toFixed(1) + '°') + '. غيّرت الشكل تمامًا والمجموع ما اتغيّرش — لأن البرهان يعتمد على التوازي، مش على شكل معيّن.',
        'The angles ' + LAB.E(A.toFixed(1) + '°, ' + B.toFixed(1) + '°, ' + C.toFixed(1) + '°') + ' sum to ' + LAB.E((A + B + C).toFixed(1) + '°') + '. The shape changed completely and the sum did not, because the proof rests on parallel lines, not on a particular shape.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
