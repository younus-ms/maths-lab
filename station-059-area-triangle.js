LAB.define({
  id: 'area-triangle', num: 59, category: 'solids',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 18h16L12 5z"/><path d="M12 18V5"/></svg>',
  title: { ar: 'مساحة المثلث: نص متوازي الأضلاع', en: 'Triangle area: half a parallelogram' },
  subtitle: { ar: '½ × القاعدة × الارتفاع', en: '½ × base × height' },
  card: {
    ar: 'اسحب الرأس أفقيًا: المساحة ما بتتغيّرش. اسحبه رأسيًا: بتتغيّر. الارتفاع هو اللي يهم، مش شكل الضلعين.',
    en: 'Drag the apex sideways: the area does not change. Drag it vertically and it does. The height matters, not the slant of the sides.'
  },
  fact: {
    ar: 'مساحة المثلث = ' + LAB.E('½ × القاعدة × الارتفاع') + '، لأن نسختين من المثلث بيكوّنوا متوازي أضلاع مساحته ' + LAB.E('القاعدة × الارتفاع') + '. والارتفاع عمودي على القاعدة دايمًا، مش طول الضلع. ولذلك المثلثات اللي ليها نفس القاعدة ونفس الارتفاع مساحتها متساوية مهما اختلف شكلها — حتى لو الرأس اتحرك أفقيًا.',
    en: 'A triangle’s area is ' + LAB.E('½ × base × height') + ', because two copies make a parallelogram of area ' + LAB.E('base × height') + '. The height is perpendicular to the base, not the slant side. That is why triangles sharing a base and height have equal areas whatever their shape, even when the apex slides sideways.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حرّك الرأس يمين وشمال على نفس الارتفاع — المساحة ثابتة. غيّر الارتفاع — بتتغيّر.',
    en: '<b>Try this:</b> slide the apex left and right at the same height: the area holds. Change the height and it moves.'
  },
  schematic: false,
  source: { label: 'Area of a triangle', url: 'https://en.wikipedia.org/wiki/Triangle' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var base = 6, apexX = 4, height = 4;
    var handles = [], box = null;

    var mA = api.metric({ label: { ar: 'المساحة', en: 'Area' } });
    var mH = api.metric({ label: { ar: 'الارتفاع', en: 'Height' } });
    var mP = api.metric({ label: { ar: 'المساحة ×2', en: 'Double area' } });
    var note = api.ui.note(api.panel, '');

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var unit = Math.min((w * 0.6) / 10, (h * 0.6) / 7);
      var ox = w * 0.16, oy = h * 0.84;
      var A = { x: ox, y: oy }, B = { x: ox + base * unit, y: oy };
      var C = { x: ox + apexX * unit, y: oy - height * unit };

      // متوازي الأضلاع المكافئ (نسختان)
      var D = { x: B.x + (C.x - A.x), y: B.y + (C.y - A.y) };
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = 'rgba(247,178,63,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.lineTo(D.x, D.y); ctx.lineTo(C.x, C.y);
      ctx.closePath(); ctx.stroke();
      ctx.restore();

      LAB.poly(ctx, [A, B, C], { fill: 'rgba(55,214,194,0.22)', stroke: 'rgba(55,214,194,0.95)', width: 2.4 });

      // الارتفاع
      ctx.save();
      ctx.strokeStyle = 'rgba(154,140,248,0.95)'; ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(C.x, C.y); ctx.lineTo(C.x, A.y); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, 'h = ' + height, C.x + 14, (C.y + A.y) / 2, { size: 11.5, color: '#9a8cf8', mono: true });
      LAB.label(ctx, 'b = ' + base, (A.x + B.x) / 2, A.y + 16, { size: 11.5, color: '#93a6c0', mono: true });

      box = { ox: ox, oy: oy, unit: unit };
      handles = [
        { id: 'apex', x: C.x, y: C.y, r: 26 },
        { id: 'base', x: B.x, y: B.y, r: 22 }
      ];
      LAB.dot(ctx, C.x, C.y, { r: 7, fill: '#37d6c2' });
      LAB.dot(ctx, B.x, B.y, { r: 6, fill: '#93a6c0' });

      var area = 0.5 * base * height;
      LAB.label(ctx, '½ × ' + base + ' × ' + height + ' = ' + area, w / 2, h - 18, { size: 15, color: '#eaf1fa', mono: true, weight: '800' });

      mA.set((+area.toFixed(2)).toString());
      mH.set(String(height));
      mP.set(String(base * height));
      note.set(api.t(
        'متوازي الأضلاع = ' + LAB.E(base + ' × ' + height + ' = ' + (base * height)) + '، والمثلث نصفه.',
        'The parallelogram is ' + LAB.E(base + ' × ' + height + ' = ' + (base * height)) + ' and the triangle is half of it.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onMove: function (id, p) {
        if (!box) return;
        if (id === 'apex') {
          apexX = Math.max(-1, Math.min(9, Math.round((p.x - box.ox) / box.unit)));
          height = Math.max(1, Math.min(6, Math.round((box.oy - p.y) / box.unit)));
        } else {
          base = Math.max(1, Math.min(10, Math.round((p.x - box.ox) / box.unit)));
        }
        draw(); say();
      },
      onUp: function () { say(); }
    });

    function say() {
      var area = 0.5 * base * height;
      api.setTakeaway(api.t(
        'المساحة ' + LAB.E('½ × ' + base + ' × ' + height + ' = ' + area) + '. الرأس اتحرك أفقيًا لـ' + LAB.E(String(apexX)) + ' والمساحة ما اتغيّرتش — لأن الارتفاع ما اتغيّرش. الشكل مش هو اللي بيحدد المساحة.',
        'The area is ' + LAB.E('½ × ' + base + ' × ' + height + ' = ' + area) + '. The apex sits at ' + LAB.E(String(apexX)) + ' and the area is unaffected, because the height did not change. Shape does not set area; base and height do.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
