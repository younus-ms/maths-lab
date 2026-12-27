LAB.define({
  id: 'volume-prism', num: 61, category: 'solids',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/></svg>',
  title: { ar: 'الحجم: طبقات مكدّسة', en: 'Volume: layers stacked up' },
  subtitle: { ar: 'مساحة القاعدة × الارتفاع', en: 'Base area × height' },
  card: {
    ar: 'غيّر مساحة القاعدة وارتفاع الموشور. الحجم هو عدد المكعبات اللي بتدخل — طبقة فوق طبقة.',
    en: 'Change the base area and the height. Volume is how many unit cubes fit, layer upon layer.'
  },
  fact: {
    ar: 'حجم الموشور = ' + LAB.E('مساحة القاعدة × الارتفاع') + '. الفكرة إن كل طبقة فيها عدد ثابت من المكعبات، فالحجم = عدد الطبقات × مكعبات الطبقة. وده بيمتد للمخروط والهرم بمعامل ' + LAB.E('1/3') + '، وللكرة بمعامل مختلف. الوحدات مكعبة (' + LAB.E('سم³') + ') لأن الحجم بُعد تالت.',
    en: 'A prism’s volume is ' + LAB.E('base area × height') + '. Each layer holds a fixed number of cubes, so volume = layers × cubes per layer. The same idea extends to cones and pyramids with a factor of ' + LAB.E('1/3') + ' and to spheres with another factor. The unit is cubic (' + LAB.E('cm³') + ') because volume is three-dimensional.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> ضاعف الارتفاع — الحجم بيتضاعف. ضاعف ضلع القاعدة — الحجم بيبقى أربعة أضعاف.',
    en: '<b>Try this:</b> double the height and the volume doubles; double the base side and it becomes four times larger.'
  },
  schematic: true,
  source: { label: 'Volume of a prism', url: 'https://en.wikipedia.org/wiki/Volume' },

  init: function (api) {
    var st = api.stage({ ratio: 0.66 });
    var side = 2, height = 3;
    var handles = [];

    var mV = api.metric({ label: { ar: 'الحجم', en: 'Volume' } });
    var mB = api.metric({ label: { ar: 'مساحة القاعدة', en: 'Base area' } });
    var mL = api.metric({ label: { ar: 'الطبقات', en: 'Layers' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'ضلع القاعدة', en: 'Base side' }, min: 1, max: 4, step: 1, value: side,
      format: function (v) { return String(v); }, oninput: function (v) { side = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الارتفاع', en: 'Height' }, min: 1, max: 6, step: 1, value: height,
      format: function (v) { return String(v); }, oninput: function (v) { height = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var unit = Math.min((w * 0.34) / 4, (h * 0.5) / 6);
      var ox = w * 0.3, oy = h * 0.8;
      var skew = unit * 0.6;

      // طبقات: كل طبقة مربع بإزاحة رأسية وميل بسيط
      for (var L = 0; L < height; L++) {
        var y = oy - L * unit;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ox, y);
        ctx.lineTo(ox + side * unit, y);
        ctx.lineTo(ox + side * unit + skew, y - skew);
        ctx.lineTo(ox + skew, y - skew);
        ctx.closePath();
        ctx.fillStyle = L % 2 ? 'rgba(55,214,194,0.18)' : 'rgba(55,214,194,0.28)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(55,214,194,0.7)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
        // الوجه الجانبي
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(ox + side * unit, y);
        ctx.lineTo(ox + side * unit, y - unit);
        ctx.lineTo(ox + side * unit + skew, y - unit - skew);
        ctx.lineTo(ox + side * unit + skew, y - skew);
        ctx.closePath();
        ctx.fillStyle = 'rgba(154,140,248,0.16)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(154,140,248,0.5)';
        ctx.stroke();
        ctx.restore();
      }

      handles = [{ id: 'h', x: ox + side * unit + skew, y: oy - height * unit - skew, r: 24 }];
      LAB.dot(ctx, handles[0].x, handles[0].y, { r: 6, fill: '#37d6c2' });

      LAB.label(ctx, 'القاعدة ' + side + '×' + side + ' = ' + (side * side), ox + side * unit / 2, oy + 18, { size: 11.5, color: '#93a6c0', mono: true });
      LAB.label(ctx, 'الارتفاع ' + height, ox - 16, oy - height * unit / 2, { size: 11.5, color: '#93a6c0', mono: true, align: 'right' });

      var vol = side * side * height;
      LAB.label(ctx, (side * side) + ' × ' + height + ' = ' + vol + ' مكعب', w / 2, h - 18, { size: 15, color: '#eaf1fa', mono: true, weight: '800' });

      mV.set(String(vol)); mB.set(String(side * side)); mL.set(String(height));
      note.set(api.t(
        'كل طبقة ' + LAB.E(side + '×' + side + ' = ' + (side * side)) + ' مكعب، و' + LAB.E(String(height)) + ' طبقة.',
        'Each layer holds ' + LAB.E(side + '×' + side + ' = ' + (side * side)) + ' cubes, across ' + LAB.E(String(height)) + ' layers.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        var unit = Math.min((st.w * 0.34) / 4, (st.h * 0.5) / 6);
        var oy = st.h * 0.8;
        height = Math.max(1, Math.min(6, Math.round((oy - p.y) / unit)));
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      api.setTakeaway(api.t(
        'الحجم ' + LAB.E(side + '² × ' + height + ' = ' + (side * side * height)) + ' مكعب وحدة. المساحة بُعدين والحجم تلاتة، فمضاعفة كل ضلع بتضرب الحجم في ' + LAB.E('8') + ' مش ' + LAB.E('2') + '.',
        'Volume ' + LAB.E(side + '² × ' + height + ' = ' + (side * side * height)) + ' unit cubes. Area is two-dimensional and volume three, so doubling every side multiplies volume by ' + LAB.E('8') + ', not ' + LAB.E('2') + '.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
