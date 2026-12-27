LAB.define({
  id: 'counting-rule', num: 91, category: 'combinatorics',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4v16M4 6h6M4 12h6M4 18h6"/><path d="M14 6h6M14 12h6M14 18h6"/></svg>',
  title: { ar: 'مبدأ العدّ: اضرب الاختيارات', en: 'The counting rule: multiply the choices' },
  subtitle: { ar: 'm اختيار × n اختيار = m·n نتيجة', en: 'm choices × n choices = m·n outcomes' },
  card: {
    ar: 'غيّر عدد البدائل في كل خطوة وشوف الشبكة بتكبر — العدد الكلي حاصل ضرب الاختيارات مش مجموعها.',
    en: 'Change how many options each step has and watch the grid grow: the total is the product of the choices, not the sum.'
  },
  fact: {
    ar: 'لو الخطوة الأولى فيها ' + LAB.E('m') + ' اختيار والتانية ' + LAB.E('n') + ' اختيار مستقل، فالأزواج الممكنة ' + LAB.E('m × n') + '. ولما تزيد خطوة تالتة بـ' + LAB.E('k') + ' اختيار، العدد بيبقى ' + LAB.E('m·n·k') + '. الجمع بيُستخدم لما تكون البدائل من نفس النوع (تختار قميص أو بنطلون)، والضرب لما تكون خطوات متتالية (تختار قميص ثم بنطلون). الخلط بينهم هو أشهر خطأ في العدّ.',
    en: 'If the first step has ' + LAB.E('m') + ' options and the second ' + LAB.E('n') + ' independent ones, there are ' + LAB.E('m × n') + ' pairs. Add a third step with ' + LAB.E('k') + ' options and it becomes ' + LAB.E('m·n·k') + '. Addition applies when the alternatives are of the same kind (a shirt or a pair of trousers); multiplication applies to consecutive steps (a shirt and then trousers). Confusing the two is the classic counting mistake.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي كل خطوة ' + LAB.E('4') + ' اختيارات وضيف خطوة تالتة — العدد بيقفز من ' + LAB.E('16') + ' لـ' + LAB.E('64') + '.',
    en: '<b>Try this:</b> give each step ' + LAB.E('4') + ' options and add a third: the total jumps from ' + LAB.E('16') + ' to ' + LAB.E('64') + '.'
  },
  schematic: false,
  source: { label: 'Rule of product (counting)', url: 'https://en.wikipedia.org/wiki/Rule_of_product' },

  init: function (api) {
    var st = api.stage({ ratio: 0.6 });
    var m = 4, k = 3, steps = 2;

    var mTotal = api.metric({ label: { ar: 'العدد الكلي', en: 'Total outcomes' } });
    var mExpr = api.metric({ label: { ar: 'الصيغة', en: 'Expression' } });
    var mSum = api.metric({ label: { ar: 'لو جمعنا', en: 'If we added' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'اختيارات الخطوة الأولى', en: 'Options in step 1' }, min: 2, max: 6, step: 1, value: m,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { m = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'اختيارات الخطوة الثانية', en: 'Options in step 2' }, min: 2, max: 6, step: 1, value: k,
      format: function (v) { return LAB.iso(String(v)); }, oninput: function (v) { k = v; draw(); say(); }
    });
    api.ui.segmented(api.panel, {
      label: { ar: 'عدد الخطوات', en: 'Number of steps' },
      options: [{ value: 2, label: '2' }, { value: 3, label: '3' }],
      value: steps,
      onchange: function (v) { steps = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var third = steps === 3 ? 2 : 1;   // الخطوة التالتة ثابتة على 2 للتوضيح
      var total = m * k * third;
      var cols = m * k;
      var cellW = Math.min(64, (w - 100) / cols);
      var cellH = Math.min(34, (h - 150) / third);
      var gx = w / 2 - (cols * cellW) / 2 + cellW / 2;
      var gy = 70;

      // صفوف = الخطوة التالتة (لو موجودة)، أعمدة = أزواج الخطوتين الأوليين
      for (var t = 0; t < third; t++) {
        for (var i = 0; i < cols; i++) {
          var x = gx + i * cellW;
          var y = gy + t * (cellH + 10);
          ctx.save();
          ctx.fillStyle = 'rgba(55,214,194,0.13)';
          ctx.strokeStyle = 'rgba(55,214,194,0.55)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x - cellW / 2 + 3, y - cellH / 2 + 3, cellW - 6, cellH - 6, 6);
          else ctx.rect(x - cellW / 2 + 3, y - cellH / 2 + 3, cellW - 6, cellH - 6);
          ctx.fill(); ctx.stroke();
          ctx.restore();
          var a = Math.floor(i / k) + 1, b = (i % k) + 1;
          LAB.label(ctx, String(a) + String(b) + (third === 2 ? String(t + 1) : ''), x, y + 1,
            { size: 11.5, color: '#cfe0f5', mono: true });
        }
      }

      LAB.label(ctx, 'step 1: ' + m + ' options   ·   step 2: ' + k + ' options' + (third === 2 ? '   ·   step 3: 2 options' : ''),
        w / 2, 30, { size: 12.5, color: '#93a6c0', mono: true });

      LAB.label(ctx, m + ' × ' + k + (third === 2 ? ' × 2' : '') + ' = ' + total, w / 2, h - 44,
        { size: 18, color: '#eaf1fa', mono: true, weight: '800' });
      LAB.label(ctx, 'adding instead would give ' + (m + k + (third === 2 ? 2 : 0)) + ' — wrong for steps',
        w / 2, h - 18, { size: 12, color: '#ff7d90', mono: true });

      mTotal.set(String(total));
      mExpr.set(m + '×' + k + (third === 2 ? '×2' : ''));
      mSum.set(String(m + k + (third === 2 ? 2 : 0)));
      note.set(api.t(
        'كل مربع في الشبكة نتيجة ممكنة واحدة. الشبكة بتكبر بالضرب: صفوف × أعمدة.',
        'Every cell in the grid is one possible outcome. The grid grows by multiplication: rows times columns.'
      ));
    }

    function say() {
      var third = steps === 3 ? 2 : 1;
      var total = m * k * third;
      api.setTakeaway(api.t(
        'العدد ' + LAB.E(String(total)) + ' = ' + LAB.E(m + ' × ' + k + (third === 2 ? ' × 2' : '')) + '. لو جمعنا الاختيارات كنا هنطلع ' + LAB.E(String(m + k + (third === 2 ? 2 : 0))) + ' — وده صح بس لما نختار حاجة واحدة من مجموعة واحدة، مش لما نعمل خطوتين متتاليتين.',
        'The total is ' + LAB.E(String(total)) + ' = ' + LAB.E(m + ' × ' + k + (third === 2 ? ' × 2' : '')) + '. Adding the option counts would give ' + LAB.E(String(m + k + (third === 2 ? 2 : 0))) + ', which is right only when picking one item from one group, not when taking two consecutive steps.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
