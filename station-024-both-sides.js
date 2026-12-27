LAB.define({
  id: 'both-sides', num: 24, category: 'equations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 9h6M14 9h6M4 15h6M14 15h6"/><path d="M12 6v12"/></svg>',
  title: { ar: 'المجهول على الطرفين: لمّ الـ x في ناحية', en: 'The unknown on both sides: gather the x on one side' },
  subtitle: { ar: 'اطرح 3x من الناحيتين', en: 'Subtract 3x from both sides' },
  card: {
    ar: 'المعادلة ' + LAB.E('3x + 2 = x + 8') + '. اسحب كتلة الـ x من ناحية للناحية التانية وشوف إزاي بتتحول.',
    en: 'The equation ' + LAB.E('3x + 2 = x + 8') + '. Drag an x-block across and watch it change sign.'
  },
  fact: {
    ar: 'لما ' + LAB.E('x') + ' يظهر في الناحيتين، لازم يتلمّ في ناحية: ' + LAB.E('3x + 2 = x + 8') + ' ← اطرح ' + LAB.E('x') + ' من الاتنين ← ' + LAB.E('2x + 2 = 8') + ' ← ' + LAB.E('2x = 6') + ' ← ' + LAB.E('x = 3') + '. الطرح من الناحيتين هو نفس «نقل الحد بإشارة معاكسة» — مش قاعدة منفصلة، هو نفس العملية مكتوبة باختصار.',
    en: 'When ' + LAB.E('x') + ' appears on both sides, gather it on one: ' + LAB.E('3x + 2 = x + 8') + ', subtract ' + LAB.E('x') + ' from both, ' + LAB.E('2x + 2 = 8') + ', then ' + LAB.E('2x = 6') + ' and ' + LAB.E('x = 3') + '. Subtracting from both sides is what "move it across with the opposite sign" means — the same operation, written shorter.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب كتلة ' + LAB.E('x') + ' من اليمين للشمال — بتتحول لـ' + LAB.E('−x') + '، وتبقى ' + LAB.E('2x + 2 = 8') + '.',
    en: '<b>Try this:</b> drag the ' + LAB.E('x') + ' block from the right to the left: it becomes ' + LAB.E('−x') + ' and the equation reads ' + LAB.E('2x + 2 = 8') + '.'
  },
  schematic: true,
  source: { label: 'Linear equation with variables on both sides', url: 'https://en.wikipedia.org/wiki/Linear_equation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.48 });
    // 3x + 2 = x + 8
    var lx = 3, lc = 2, rx = 1, rc = 8;
    var handles = [], dragId = null, dragXY = null;

    var mL = api.metric({ label: { ar: 'اليسار', en: 'Left' } });
    var mR = api.metric({ label: { ar: 'اليمين', en: 'Right' } });
    var mX = api.metric({ label: { ar: 'x', en: 'x' } });
    var note = api.ui.note(api.panel, '');
    api.ui.button(api.panel, {
      label: { ar: 'إعادة', en: 'Reset' },
      onclick: function () { lx = 3; lc = 2; rx = 1; rc = 8; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var y = h * 0.36, bh = Math.min(58, h * 0.18);
      function block(x, label, color, id) {
        var bw = Math.min(150, w * 0.22);
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - bw / 2, y, bw, bh, 10); else ctx.rect(x - bw / 2, y, bw, bh);
        ctx.fillStyle = color + '22'; ctx.fill();
        ctx.strokeStyle = color + 'cc'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.restore();
        LAB.label(ctx, label, x, y + bh / 2, { size: Math.min(22, bw * 0.18), color: '#eaf1fa', mono: true, weight: '800' });
        return { id: id, x: x, y: y + bh / 2 };
      }

      var lxPos = w * 0.28, rxPos = w * 0.72;
      function side(x, xs, cs, name) {
        var parts = [];
        if (xs !== 0) parts.push((xs === 1 ? '' : xs === -1 ? '−' : xs) + 'x');
        if (cs !== 0) parts.push((parts.length ? (cs > 0 ? ' + ' : ' − ') : (cs < 0 ? '−' : '')) + Math.abs(cs));
        LAB.label(ctx, parts.join('') || '0', x, y + bh / 2, {
          size: 26, color: '#eaf1fa', mono: true, weight: '800'
        });
        LAB.label(ctx, name, x, y + bh + 20, { size: 10.5, color: '#6b7f99' });
      }
      side(lxPos, lx, lc, api.t('الناحية اليسرى', 'left side'));
      side(rxPos, rx, rc, api.t('الناحية اليمنى', 'right side'));
      LAB.label(ctx, '=', w / 2, y + bh / 2, { size: 26, color: '#93a6c0', mono: true });

      // مقبض كتلة x في الناحية اليمنى (لو موجودة)
      handles = [];
      if (rx !== 0) handles.push({ id: 'rx', x: rxPos, y: y + bh / 2, r: 40 });
      if (dragXY) {
        LAB.label(ctx, (rx === 1 ? 'x' : rx + 'x'), dragXY.x, dragXY.y, { size: 22, color: '#f7b23f', mono: true, weight: '800', bg: 'rgba(4,10,18,0.85)' });
      }

      // سطر الحل التدريجي
      var gathered = (rx === 0);
      var eq = (lx === 1 ? 'x' : lx + 'x') + (lc ? (lc > 0 ? ' + ' + lc : ' − ' + (-lc)) : '') + ' = ' + (rx === 0 ? String(rc) : (rx === 1 ? 'x' : rx + 'x') + (rc ? (rc > 0 ? ' + ' + rc : ' − ' + (-rc)) : ''));
      LAB.label(ctx, eq, w / 2, h * 0.72, { size: 20, color: gathered ? '#5bd97a' : '#eaf1fa', mono: true, weight: '800' });
      if (gathered) {
        LAB.label(ctx, 'x = ' + ((rc - lc) / lx).toFixed(3), w / 2, h * 0.86, { size: 22, color: '#5bd97a', mono: true, weight: '800' });
      } else {
        LAB.label(ctx, api.t('لسه x في الناحيتين', 'x is still on both sides'), w / 2, h * 0.86, { size: 12, color: '#6b7f99' });
      }

      mL.set(lx + 'x' + (lc >= 0 ? '+' : '') + lc);
      mR.set(rx + 'x' + (rc >= 0 ? '+' : '') + rc);
      mX.set(gathered ? ((rc - lc) / lx).toFixed(3) : '—');
      note.set(api.t(
        'اسحب كتلة ' + LAB.E('x') + ' للناحية التانية — بتتحول بإشارة معاكسة.',
        'Drag the ' + LAB.E('x') + ' block across; it arrives with the opposite sign.'
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onDown: function (id, p) { dragId = id; dragXY = { x: p.x, y: p.y }; },
      onMove: function (id, p) { dragXY = { x: p.x, y: p.y }; draw(); },
      onUp: function (id, p) {
        if (p.x < st.w * 0.5 && rx !== 0) {
          lx = lx - rx;
          rx = 0;
        }
        dragId = null; dragXY = null;
        draw(); say();
      }
    });

    function say() {
      if (rx === 0) {
        var x = (rc - lc) / lx;
        api.setTakeaway(api.t(
          'اتلمّت في ناحية: ' + LAB.E((lx === 1 ? 'x' : lx + 'x') + ' = ' + (rc - lc)) + ' ← ' + LAB.E('x = ' + (+x.toFixed(3))) + '. الطرح من الناحيتين هو اللي عمل ده، مش «نقل» سحري.',
          'Gathered on one side: ' + LAB.E((lx === 1 ? 'x' : lx + 'x') + ' = ' + (rc - lc)) + ' → ' + LAB.E('x = ' + (+x.toFixed(3))) + '. Subtracting from both sides did it, not a magic move.'
        ));
      } else {
        api.setTakeaway(api.t(
          'المجهول في الناحيتين: ' + LAB.E(lx + 'x') + ' يسار و' + LAB.E(rx + 'x') + ' يمين. اسحب كتلة الـ' + LAB.E('x') + ' للناحية اليسرى.',
          'The unknown sits on both sides: ' + LAB.E(lx + 'x') + ' left and ' + LAB.E(rx + 'x') + ' right. Drag the ' + LAB.E('x') + ' block to the left.'
        ));
      }
    }

    st.paint(draw);
    draw(); say();
  }
});
