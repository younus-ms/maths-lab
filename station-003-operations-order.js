LAB.define({
  id: 'operations-order', num: 3, category: 'numbers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 7h5M7.5 4.5v5M14 6.5h5M14 9.5h5M5 17h14"/></svg>',
  title: { ar: 'ترتيب العمليات: نفس الأرقام، نتيجة مختلفة', en: 'Order of operations: same numbers, different answer' },
  subtitle: { ar: 'أولوية الضرب والقوس', en: 'Precedence, brackets and evaluation order' },
  card: {
    ar: 'دوس على العملية اللي عايز تنفّذها الأول وشوف الناتج بيتغيّر. التعبير ' + LAB.E('2 + 3 × 4 − 5') + ' لوحده مش له معنى واحد.',
    en: 'Tap the operation you want to run first and watch the answer move. On its own the expression ' + LAB.E('2 + 3 × 4 − 5') + ' has no single value.'
  },
  fact: {
    ar: 'الاتفاق الرياضي: الأقواس، ثم الأسس، ثم الضرب والقسمة من الشمال لليمين، ثم الجمع والطرح. فـ' + LAB.E('2 + 3 × 4 − 5 = 9') + '. لكن ' + LAB.E('(2 + 3) × 4 − 5 = 15') + '، و' + LAB.E('2 + 3 × (4 − 5) = −1') + '. نفس الأرقام ونفس العمليات — الاختلاف في الترتيب فقط. الترتيب مش «تحسين»، هو تعريف يمنع الغموض.',
    en: 'The agreed convention is brackets, then powers, then multiply and divide left to right, then add and subtract. So ' + LAB.E('2 + 3 × 4 − 5 = 9') + '. But ' + LAB.E('(2 + 3) × 4 − 5 = 15') + ' and ' + LAB.E('2 + 3 × (4 − 5) = −1') + ': the same numbers and operations, only the order changed. The convention is a definition that removes ambiguity, not an optimisation.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> نفّذ الجمع الأول (يطلع ' + LAB.E('15') + ')، بعدين اضغط «إعادة» ونفّذ الضرب الأول (يطلع ' + LAB.E('9') + ').',
    en: '<b>Try this:</b> run the addition first and you get ' + LAB.E('15') + '; press reset and run the multiplication first and you get ' + LAB.E('9') + '.'
  },
  schematic: false,
  source: { label: 'Order of operations', url: 'https://en.wikipedia.org/wiki/Order_of_operations' },

  init: function (api) {
    var st = api.stage({ ratio: 0.5 });
    var START = [2, '+', 3, '×', 4, '−', 5];
    var tokens = [], steps = [], hoverOp = -1, boxes = [];

    var mCur = api.metric({ label: { ar: 'القيمة الآن', en: 'Value now' } });
    var mSteps = api.metric({ label: { ar: 'خطوات', en: 'Steps' } });
    var mStd = api.metric({ label: { ar: 'بالترتيب القياسي', en: 'Standard order' } });
    var mDiff = api.metric({ label: { ar: 'الفرق', en: 'Difference' } });

    var note = api.ui.note(api.panel, '');
    api.ui.button(api.panel, {
      label: { ar: 'إعادة', en: 'Reset' },
      onclick: function () { reset(); }
    });

    function reset() {
      tokens = START.map(function (t) { return typeof t === 'number' ? { n: t } : { op: t }; });
      steps = [];
      draw(); say();
    }

    // الترتيب القياسي: الضرب والقسمة أولًا ثم الجمع والطرح، من الشمال لليمين.
    function standard() {
      var t = START.slice();
      for (var i = 1; i < t.length - 1; i++) {
        if (t[i] === '×' || t[i] === '÷') {
          var r = t[i] === '×' ? t[i - 1] * t[i + 1] : t[i - 1] / t[i + 1];
          t.splice(i - 1, 3, r); i = 0;
        }
      }
      for (var j = 1; j < t.length - 1; j++) {
        var v = t[j] === '+' ? t[j - 1] + t[j + 1] : t[j - 1] - t[j + 1];
        t.splice(j - 1, 3, v); j = 0;
      }
      return t[0];
    }
    var STD = standard();

    function apply(opIndex) {
      var l = tokens[opIndex - 1], r = tokens[opIndex + 1], op = tokens[opIndex].op;
      if (!l || !r || l.n == null || r.n == null) return;
      var res;
      if (op === '+') res = l.n + r.n;
      else if (op === '−') res = l.n - r.n;
      else if (op === '×') res = l.n * r.n;
      else res = l.n / r.n;
      steps.push(l.n + ' ' + op + ' ' + r.n + ' = ' + res);
      tokens.splice(opIndex - 1, 3, { n: res, done: true });
      draw(); say();
    }

    function current() { return tokens.length === 1 ? tokens[0].n : null; }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // صف الرموز: كل رقم/عملية في صندوق. العرض محسوب من عدد الرموز.
      var bw = Math.min(74, (w - 40) / Math.max(tokens.length, 1) - 8);
      var gap = 8, totalW = tokens.length * bw + (tokens.length - 1) * gap;
      var x = (w - totalW) / 2, y = h * 0.3, bh = Math.min(58, bw * 0.9);
      boxes = [];
      tokens.forEach(function (t, i) {
        var isOp = t.op != null;
        var isHover = hoverOp === i && isOp;
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, 10); else ctx.rect(x, y, bw, bh);
        ctx.fillStyle = isOp ? (isHover ? 'rgba(247,178,63,0.28)' : 'rgba(247,178,63,0.10)') : 'rgba(55,214,194,0.10)';
        ctx.fill();
        ctx.strokeStyle = isOp ? 'rgba(247,178,63,' + (isHover ? '0.95' : '0.45') + ')' : 'rgba(55,214,194,0.45)';
        ctx.lineWidth = isHover ? 2 : 1.4;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, isOp ? t.op : String(t.n), x + bw / 2, y + bh / 2, {
          size: Math.min(28, bw * 0.5), weight: '800', mono: true,
          color: isOp ? '#f7b23f' : '#eaf1fa'
        });
        boxes.push({ i: i, x: x, y: y, w: bw, h: bh });
        x += bw + gap;
      });

      // خطوات التنفيذ
      var sy = y + bh + 34;
      if (!steps.length) {
        LAB.label(ctx, api.t('دوس على عملية لتنفيذها', 'Tap an operator to run it'), w / 2, sy, { size: 12.5, color: '#6b7f99' });
      } else {
        steps.forEach(function (s, i) {
          LAB.label(ctx, (i + 1) + ')  ' + s, w / 2, sy + i * 20, { size: 13, color: i === steps.length - 1 ? '#37d6c2' : '#93a6c0', mono: true });
        });
      }

      // النتيجة النهائية
      var cur = current();
      if (cur != null) {
        LAB.label(ctx, api.t('الناتج', 'Result') + ': ' + cur, w / 2, h - 30, {
          size: 20, weight: '800', mono: true, color: cur === STD ? '#5bd97a' : '#ef6472'
        });
      } else {
        LAB.label(ctx, api.t('التعبير لسه ما اتقفلش', 'The expression is still open'), w / 2, h - 26, { size: 12, color: '#6b7f99' });
      }

      mCur.set(cur == null ? '—' : String(cur));
      mSteps.set(String(steps.length));
      mStd.set(String(STD));
      mDiff.set(cur == null ? '—' : String(cur - STD));
      mDiff.tone(cur == null ? '' : (cur === STD ? '#5bd97a' : '#ef6472'));
    }

    LAB.drag(st, {
      handles: function () { return []; },
      onMiss: function (p) {
        for (var i = 0; i < boxes.length; i++) {
          var b = boxes[i];
          if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
            if (tokens[b.i].op != null) apply(b.i);
            return;
          }
        }
      },
      onHover: function (p) {
        var found = -1;
        for (var i = 0; i < boxes.length; i++) {
          var b = boxes[i];
          if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h && tokens[b.i].op != null) found = i;
        }
        if (found !== hoverOp) { hoverOp = found; draw(); }
      }
    });

    function say() {
      var cur = current();
      if (cur == null) {
        api.setTakeaway(api.t(
          'كل عملية بتنفّذها بتقلّل عدد الرموز واحد. النتيجة النهائية بتعتمد على مين اتنفّذ الأول.',
          'Each operation you run removes one operator. The final value depends on which operation ran first.'
        ));
        note.set(api.t('الترتيب القياسي بيدي ' + LAB.E(String(STD)) + '.', 'The standard order gives ' + LAB.E(String(STD)) + '.'));
        return;
      }
      var ok = cur === STD;
      api.setTakeaway(api.t(
        ok
          ? 'وصلت لنفس نتيجة الترتيب القياسي ' + LAB.E(String(STD)) + ' — ده اللي الاتفاق بيضمنه.'
          : 'الترتيب اللي مشيت بيه بيدي ' + LAB.E(String(cur)) + '، والترتيب القياسي بيدي ' + LAB.E(String(STD)) + '. الفرق ' + LAB.E(String(cur - STD)) + ' — وده بالظبط سبب وجود الاتفاق.',
        ok
          ? 'You landed on the standard value ' + LAB.E(String(STD)) + ', which is what the convention guarantees.'
          : 'Your order gives ' + LAB.E(String(cur)) + ' while the standard order gives ' + LAB.E(String(STD)) + ': a difference of ' + LAB.E(String(cur - STD)) + ', and that is exactly why the convention exists.'
      ));
      note.set(api.t(
        'خطواتك: ' + steps.map(function (s) { return LAB.E(s); }).join(' ← '),
        'Your steps: ' + steps.map(function (s) { return LAB.E(s); }).join(' → ')
      ));
    }

    st.paint(draw);
    reset();
  }
});
