LAB.define({
  id: 'logic-gates', num: 85, category: 'sets',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 7h6a5 5 0 0 1 0 10H4z"/><path d="M14 12h6"/></svg>',
  title: { ar: 'المنطق: الربط والفصل والنفي', en: 'Logic: AND, OR, NOT' },
  subtitle: { ar: 'جدول الحقيقة من مفاتيح حقيقية · AND · OR · XOR · NAND', en: 'A truth table from real switches' },
  card: {
    ar: 'بدّل المفتاحين p وq وشوف اللمبة بتولّع امتى في كل بوابة — والصف الحالي بيتعلّم في الجدول.',
    en: 'Toggle p and q and watch the lamp light for each gate, with the current row highlighted in the truth table.'
  },
  fact: {
    ar: 'الربط ' + LAB.E('p ∧ q') + ' صحيح فقط لو الاتنين صحيحين، والفصل ' + LAB.E('p ∨ q') + ' صحيح لو واحد منهم على الأقل، والنفي ' + LAB.E('¬p') + ' بيقلب القيمة. وفي «أو الحصرية» ' + LAB.E('p ⊕ q') + ' صحيحة لو واحد بس. كل دالة منطقية ممكن تتكتب بـ' + LAB.E('AND') + ' و' + LAB.E('NOT') + ' بس (قانون دي مورجان: ' + LAB.E('¬(p ∧ q) = ¬p ∨ ¬q') + ')، وده أساس إن الدواير الرقمية بتُبنى من بوابة واحدة.',
    en: 'Conjunction ' + LAB.E('p ∧ q') + ' is true only when both are true, disjunction ' + LAB.E('p ∨ q') + ' when at least one is, and negation ' + LAB.E('¬p') + ' flips the value. Exclusive or ' + LAB.E('p ⊕ q') + ' is true when exactly one is. Every logical function can be written with just ' + LAB.E('AND') + ' and ' + LAB.E('NOT') + ' (De Morgan: ' + LAB.E('¬(p ∧ q) = ¬p ∨ ¬q') + '), which is why digital circuits can be built from one gate type.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> قارن ' + LAB.E('OR') + ' بـ' + LAB.E('XOR') + ' — بيفترقوا في صف واحد بس: لما الاتنين صحيحين.',
    en: '<b>Try this:</b> compare ' + LAB.E('OR') + ' with ' + LAB.E('XOR') + ': they differ in exactly one row, when both are true.'
  },
  schematic: false,
  source: { label: 'Truth table; Boolean algebra', url: 'https://en.wikipedia.org/wiki/Truth_table' },

  init: function (api) {
    var st = api.stage({ ratio: 0.58 });
    var p = true, q = false;
    var gate = 'and';

    var mOut = api.metric({ label: { ar: 'الناتج', en: 'Output' } });
    var mOnes = api.metric({ label: { ar: 'صفوف صحيحة', en: 'True rows' } });
    var mName = api.metric({ label: { ar: 'البوابة', en: 'Gate' } });
    var note = api.ui.note(api.panel, '');

    api.ui.toggle(api.panel, {
      label: { ar: 'المتغيّر p', en: 'Variable p' }, value: p,
      onLabel: { ar: 'صحيح', en: 'true' }, offLabel: { ar: 'خطأ', en: 'false' },
      onchange: function (v) { p = v; draw(); say(); }
    });
    api.ui.toggle(api.panel, {
      label: { ar: 'المتغيّر q', en: 'Variable q' }, value: q,
      onLabel: { ar: 'صحيح', en: 'true' }, offLabel: { ar: 'خطأ', en: 'false' },
      onchange: function (v) { q = v; draw(); say(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'البوابة', en: 'Gate' },
      options: [
        { value: 'and', label: 'AND' },
        { value: 'or', label: 'OR' },
        { value: 'xor', label: 'XOR' },
        { value: 'nand', label: 'NAND' }
      ],
      value: gate,
      onchange: function (v) { gate = v; draw(); say(); }
    });

    function out(a, b, g) {
      if (g === 'and') return a && b;
      if (g === 'or') return a || b;
      if (g === 'xor') return a !== b;
      return !(a && b);
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var rows = [[false, false], [false, true], [true, false], [true, true]];
      var tableX = w * 0.56, tableY = 54, rowH = 34;

      // رسم المفتاحين والبوابة واللمبة
      var cx = w * 0.24;
      var py = 90, qy = 170, ly = 130;
      ctx.save();
      ctx.strokeStyle = 'rgba(147,166,192,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(60, py); ctx.lineTo(cx - 40, py); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(60, qy); ctx.lineTo(cx - 40, qy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 40, ly); ctx.lineTo(cx + 130, ly); ctx.stroke();
      ctx.restore();

      // المفتاحان
      [[p, py, 'p'], [q, qy, 'q']].forEach(function (row) {
        var on = row[0], y = row[1];
        ctx.save();
        ctx.strokeStyle = on ? '#5bd97a' : 'rgba(147,166,192,0.6)';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cx - 40, y); ctx.lineTo(cx - 14, y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 14, y); ctx.lineTo(cx + 40, y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 14, y); ctx.lineTo(cx + 10, y - (on ? 2 : 20)); ctx.stroke();
        ctx.restore();
        LAB.label(ctx, row[2] + ' = ' + (on ? 'true' : 'false'), 62, y - 16, { size: 11.5, color: on ? '#5bd97a' : '#93a6c0', mono: true });
      });

      // البوابة
      ctx.save();
      ctx.fillStyle = 'rgba(154,140,248,0.18)'; ctx.strokeStyle = 'rgba(154,140,248,0.95)'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(cx - 30, 110, 60, 60, 10); else ctx.rect(cx - 30, 110, 60, 60);
      ctx.fill(); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, gate.toUpperCase(), cx, ly, { size: 14, color: '#eaf1fa', mono: true, weight: '800' });

      // اللمبة
      var res = out(p, q, gate);
      LAB.dot(ctx, cx + 150, ly, { r: 16, fill: res ? '#f7b23f' : 'rgba(147,166,192,0.35)' });
      if (res) {
        ctx.save();
        ctx.globalAlpha = 0.25; ctx.fillStyle = '#f7b23f';
        ctx.beginPath(); ctx.arc(cx + 150, ly, 30, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      LAB.label(ctx, res ? '1' : '0', cx + 150, ly + 1, { size: 13, color: res ? '#04121a' : '#93a6c0', mono: true, weight: '800' });

      // جدول الحقيقة
      LAB.label(ctx, 'p   q   ' + gate.toUpperCase() + '(p, q)', tableX, tableY - 22, { size: 12, color: '#93a6c0', mono: true });
      rows.forEach(function (r, i) {
        var y = tableY + i * rowH;
        var val = out(r[0], r[1], gate);
        var cur = (r[0] === p && r[1] === q);
        ctx.save();
        ctx.fillStyle = cur ? 'rgba(154,140,248,0.22)' : 'rgba(147,166,192,0.06)';
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(tableX - 44, y - 14, 176, 28, 6); else ctx.rect(tableX - 44, y - 14, 176, 28);
        ctx.fill();
        ctx.restore();
        LAB.label(ctx, (r[0] ? 'T' : 'F') + '    ' + (r[1] ? 'T' : 'F') + '     ' + (val ? 'T' : 'F'),
          tableX + 40, y, { size: 12.5, color: cur ? '#eaf1fa' : '#cfe0f5', mono: true, weight: cur ? '800' : '600' });
      });

      LAB.label(ctx, 'p ∧ q = ' + (out(p, q, 'and') ? '1' : '0') + '     p ∨ q = ' + (out(p, q, 'or') ? '1' : '0') +
        '     p ⊕ q = ' + (out(p, q, 'xor') ? '1' : '0') + '     ¬p = ' + (p ? '0' : '1'),
        w / 2, h - 16, { size: 12, color: '#eaf1fa', mono: true });

      mOut.set(res ? '1' : '0');
      mOnes.set(String(rows.filter(function (r) { return out(r[0], r[1], gate); }).length) + ' / 4');
      mName.set(gate.toUpperCase());
      note.set(api.t(
        'الحالة الحالية: ' + LAB.E('p = ' + (p ? '1' : '0') + '، q = ' + (q ? '1' : '0')) + ' → ' + LAB.E(gate.toUpperCase() + ' = ' + (res ? '1' : '0')) + '.',
        'Current state: ' + LAB.E('p = ' + (p ? '1' : '0') + ', q = ' + (q ? '1' : '0')) + ' → ' + LAB.E(gate.toUpperCase() + ' = ' + (res ? '1' : '0')) + '.'
      ));
    }

    function say() {
      var res = out(p, q, gate);
      var msg = {
        and: ['AND صحيحة فقط لما الاتنين صحيحين، فأي مفتاح مفتوح بيطفي اللمبة.', 'AND is true only when both are true, so either switch off kills the lamp.'],
        or: ['OR صحيحة لو واحد على الأقل صحيح — اللمبة بتحتاج مفتاح واحد بس.', 'OR is true when at least one is true: the lamp needs only one switch.'],
        xor: ['XOR صحيحة لو واحد بس صحيح — لما الاتنين يولّعوا، اللمبة بتنطفي.', 'XOR is true when exactly one is true; when both are on, the lamp goes out.'],
        nand: ['NAND هي عكس AND: بتنطفي بس لما الاتنين صحيحين. وهي بوابة كاملة لوحدها.', 'NAND is AND inverted: it goes dark only when both are true, and it is functionally complete on its own.']
      }[gate];
      api.setTakeaway(api.t(
        msg[0] + ' الناتج دلوقتي ' + LAB.E(res ? '1' : '0') + '.',
        msg[1] + ' The output is ' + LAB.E(res ? '1' : '0') + ' right now.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
