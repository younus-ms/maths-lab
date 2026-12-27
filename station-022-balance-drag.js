LAB.define({
  id: 'balance-drag', num: 22, category: 'equations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4v16M5 8h14"/><path d="M5 8l-2 5h4zM19 8l-2 5h4z"/></svg>',
  title: { ar: 'ميزان المعادلة: اسحب الحد والناحيتين متوازنة', en: 'The equation as a balance: drag a term, both sides stay level' },
  subtitle: { ar: 'ما تعمله في ناحية، اعمله في التانية', en: 'Whatever you do to one side, do to the other' },
  card: {
    ar: 'اسحب أي حد من ناحية الناحية التانية — أو اقسم الناحيتين. الميزان لازم يفضل متوازن، وده اللي بيخلي الحل صحيح.',
    en: 'Drag any term to the other side, or divide both sides. The balance must stay level, and that is what keeps the solution true.'
  },
  fact: {
    ar: 'المعادلة كفتان متساويتان. أي عملية على ناحية لازم تتكرر على التانية: ' + LAB.E('2x + 3 = 11') + ' ← اطرح ' + LAB.E('3') + ' من الاتنين ← ' + LAB.E('2x = 8') + ' ← اقسم على ' + LAB.E('2') + ' ← ' + LAB.E('x = 4') + '. لو عملت العملية في ناحية واحدة بس، الميزان بيتقلب والحل بيبقى غلط — وده بالظبط اللي بيحصل لما حد «ينقل الحد» وينسى يغيّر إشارته.',
    en: 'An equation is a pair of equal pans. Any operation on one side must be repeated on the other: ' + LAB.E('2x + 3 = 11') + ', subtract ' + LAB.E('3') + ' from both, ' + LAB.E('2x = 8') + ', divide both by ' + LAB.E('2') + ', ' + LAB.E('x = 4') + '. Doing it on one side only tips the balance and breaks the solution, which is exactly what happens when someone "moves a term" and forgets to flip its sign.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب ' + LAB.E('+3') + ' من الشمال لليمين — بيتحول ' + LAB.E('−3') + '، واليمين يبقى ' + LAB.E('8') + '.',
    en: '<b>Try this:</b> drag ' + LAB.E('+3') + ' from the left pan to the right. It becomes ' + LAB.E('−3') + ' there and the right side reads ' + LAB.E('8') + '.'
  },
  schematic: true,
  source: { label: 'Equation solving; equivalence of equations', url: 'https://en.wikipedia.org/wiki/Equation_solving' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    // 2x + 3 = 11
    var left = [{ id: 'x', coef: 2 }, { id: 'c', val: 3 }];
    var right = [{ id: 'n', val: 11 }];
    var handles = [], dragTerm = null, dragXY = null;
    var level = 0;   // ميل الميزان (0 = متوازن)

    var mL = api.metric({ label: { ar: 'الناحية اليسرى', en: 'Left side' } });
    var mR = api.metric({ label: { ar: 'الناحية اليمنى', en: 'Right side' } });
    var mX = api.metric({ label: { ar: 'قيمة x', en: 'x' } });
    var mB = api.metric({ label: { ar: 'الحالة', en: 'Balance' } });
    var note = api.ui.note(api.panel, '');
    api.ui.button(api.panel, {
      label: { ar: 'اقسم الناحيتين على 2', en: 'Divide both sides by 2' },
      onclick: function () { divideBoth(); }
    });
    api.ui.button(api.panel, {
      label: { ar: 'إعادة', en: 'Reset' },
      onclick: function () { reset(); }
    });

    function reset() {
      left = [{ id: 'x', coef: 2 }, { id: 'c', val: 3 }];
      right = [{ id: 'n', val: 11 }];
      level = 0; draw(); say();
    }

    function valueOf(side) {
      var v = 0;
      side.forEach(function (t) { v += t.coef != null ? t.coef : t.val; });
      return v;
    }

    function divideBoth() {
      var twoX = left.filter(function (t) { return t.coef != null; })[0];
      if (!twoX || twoX.coef !== 2) return;
      if (left.some(function (t) { return t.coef == null; })) return;   // لسه فيه ثابت
      twoX.coef = 1;
      right = [{ id: 'n', val: valueOf(right) / 2 }];
      level = 0;
      draw(); say();
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var cx = w / 2, pivotY = h * 0.42, armW = w * 0.36;
      // الميزان متوازن بالبناء: كل عملية تتطبّق على الناحيتين، فالذراع أفقي دايمًا.
      var tilt = 0;

      // العمود والقاعدة
      ctx.strokeStyle = 'rgba(147,166,192,0.7)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, pivotY); ctx.lineTo(cx, h * 0.8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 60, h * 0.8); ctx.lineTo(cx + 60, h * 0.8); ctx.stroke();

      // الذراع المائل
      var lx = cx - armW, ly = pivotY + Math.tan(tilt) * armW;
      var rx = cx + armW, ry = pivotY - Math.tan(tilt) * armW;
      ctx.strokeStyle = 'rgba(234,241,250,0.85)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(rx, ry); ctx.stroke();
      LAB.dot(ctx, cx, pivotY, { r: 6, fill: '#f7b23f' });

      // الكفتان
      function pan(x, y, terms, sideName, color) {
        ctx.save();
        ctx.strokeStyle = 'rgba(147,166,192,0.6)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 22); ctx.stroke();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x - 86, y + 22, 172, 46, 10); else ctx.rect(x - 86, y + 22, 172, 46);
        ctx.fillStyle = 'rgba(12,20,33,0.92)'; ctx.fill();
        ctx.strokeStyle = color; ctx.stroke();
        ctx.restore();

        var label = terms.map(function (t) {
          return t.coef != null ? (t.coef === 1 ? 'x' : t.coef + 'x') : String(t.val);
        }).join(' + ').replace(/\+ -/g, '− ');
        LAB.label(ctx, label, x, y + 45, { size: 20, color: '#eaf1fa', mono: true, weight: '800' });
        LAB.label(ctx, sideName, x, y + 80, { size: 10.5, color: '#6b7f99' });
        return { x: x, y: y + 45 };
      }

      var lp = pan(lx, ly, left, api.t('الناحية اليسرى', 'left side'), 'rgba(55,214,194,0.7)');
      var rp = pan(rx, ry, right, api.t('الناحية اليمنى', 'right side'), 'rgba(247,178,63,0.7)');

      // مقبض السحب: الثابت في الناحية اليسرى
      var cterm = left.filter(function (t) { return t.coef == null; })[0];
      handles = [];
      if (cterm) handles.push({ id: 'c', x: lp.x, y: lp.y, r: 46 });
      if (dragTerm && dragXY) {
        LAB.label(ctx, '+ ' + cterm.val, dragXY.x, dragXY.y, { size: 18, color: '#37d6c2', mono: true, weight: '800', bg: 'rgba(4,10,18,0.8)' });
      }

      var eq = left.map(function (t) { return t.coef != null ? (t.coef === 1 ? 'x' : t.coef + 'x') : String(t.val); }).join(' + ')
        + '  =  ' + right.map(function (t) { return String(t.val); }).join(' + ');
      LAB.label(ctx, eq, w / 2, h - 26, { size: 17, color: '#eaf1fa', mono: true, weight: '800' });

      mL.set(left.map(function (t) { return t.coef != null ? (t.coef === 1 ? 'x' : t.coef + 'x') : String(t.val); }).join('+'));
      mR.set(right.map(function (t) { return String(t.val); }).join('+'));
      var xval = null;
      var xs = left.filter(function (t) { return t.coef != null; })[0];
      var consts = left.filter(function (t) { return t.coef == null; });
      if (xs && consts.length === 0) xval = valueOf(right) / xs.coef;
      mX.set(xval == null ? '—' : String(+xval.toFixed(3)));
      var solvedNow = (left.filter(function (t) { return t.coef != null; }).length === 1 &&
                       left.filter(function (t) { return t.coef == null; }).length === 0 &&
                       right.length === 1);
      mB.set(api.t(solvedNow ? 'محلولة' : 'متوازنة', solvedNow ? 'solved' : 'balanced'));
      mB.tone(solvedNow ? '#5bd97a' : '#93a6c0');
      note.set(api.t(
        'اليسار = ' + LAB.E(String(valueOf(left))) + ' واليمين = ' + LAB.E(String(valueOf(right))),
        'Left = ' + LAB.E(String(valueOf(left))) + ', right = ' + LAB.E(String(valueOf(right)))
      ));
    }

    LAB.drag(st, {
      handles: function () { return handles; },
      onDown: function (id, p) { dragTerm = id; dragXY = { x: p.x, y: p.y }; },
      onMove: function (id, p) { dragXY = { x: p.x, y: p.y }; draw(); },
      onUp: function (id, p) {
        // لو اتحرك لناحية اليمين: بيتحوّل بإشارة معاكسة (نفس عملية الطرح من الناحيتين)
        if (p.x > st.w * 0.55) {
          var cterm = left.filter(function (t) { return t.coef == null; })[0];
          if (cterm) {
            left = left.filter(function (t) { return t !== cterm; });
            right.push({ id: 'n', val: -cterm.val });
            // تبسيط اليمين
            var sum = right.reduce(function (s, t) { return s + t.val; }, 0);
            right = [{ id: 'n', val: sum }];
          }
        }
        dragTerm = null; dragXY = null;
        draw(); say();
      }
    });

    function say() {
      var l = valueOf(left), r = valueOf(right);
      var xs = left.filter(function (t) { return t.coef != null; })[0];
      var consts = left.filter(function (t) { return t.coef == null; });
      if (xs && consts.length === 0) {
        var x = r / xs.coef;
        api.setTakeaway(api.t(
          'بقى ' + LAB.E((xs.coef === 1 ? 'x' : xs.coef + 'x') + ' = ' + r) + ' ← ' + LAB.E('x = ' + (+x.toFixed(3))) + '. العملية اتكررت على الناحيتين، فالميزان فضل متوازن والحل صحيح.',
          'Now ' + LAB.E((xs.coef === 1 ? 'x' : xs.coef + 'x') + ' = ' + r) + ' → ' + LAB.E('x = ' + (+x.toFixed(3))) + '. The operation was repeated on both sides, so the balance held and the solution is valid.'
        ));
      } else {
        api.setTakeaway(api.t(
          'لسه فيه ثابت على ناحية الـ' + LAB.E('x') + '. اسحبه للناحية التانية (بيتحول بإشارة معاكسة) أو اقسم الناحيتين.',
          'A constant still sits on the ' + LAB.E('x') + ' side. Drag it across (it flips sign) or divide both sides.'
        ));
      }
    }

    st.paint(draw);
    draw(); say();
  }
});
