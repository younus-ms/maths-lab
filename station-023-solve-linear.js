LAB.define({
  id: 'solve-linear', num: 23, category: 'equations',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 12h6M14 12h6"/><path d="M12 5v14"/><path d="M9 9l3-3 3 3"/></svg>',
  title: { ar: 'حل معادلة خطية: خطوة واحدة في كل مرة', en: 'Solving a linear equation: one move at a time' },
  subtitle: { ar: 'اطرح ثم اقسم، وكل خطوة مبرَّرة', en: 'Subtract, then divide, each step justified' },
  card: {
    ar: 'اختار العملية الصح في كل خطوة. المحطة بترفض العملية اللي بتكسر التوازن وبتحسب الناتج فورًا.',
    en: 'Pick the right operation at each step. The station rejects a move that breaks the balance and recomputes immediately.'
  },
  fact: {
    ar: 'المعادلة ' + LAB.E('ax + b = c') + ' بتتحل بخطوتين: اطرح ' + LAB.E('b') + ' من الناحيتين (' + LAB.E('ax = c − b') + ')، بعدين اقسم على ' + LAB.E('a') + ' (' + LAB.E('x = (c − b)/a') + '). الحل واحد لأن كل خطوة معادلة مكافئة للأصل. لو ' + LAB.E('a = 0') + ' مفيش حل وحيد: إما مفيش حل أو كل الأعداد حلول.',
    en: 'The equation ' + LAB.E('ax + b = c') + ' takes two moves: subtract ' + LAB.E('b') + ' from both sides (' + LAB.E('ax = c − b') + '), then divide by ' + LAB.E('a') + ' (' + LAB.E('x = (c − b)/a') + '). The solution is unique because every step is an equivalent equation. If ' + LAB.E('a = 0') + ' there is no unique solution: either none or every number works.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> حل ' + LAB.E('2x + 3 = 11') + ' في خطوتين: اطرح ' + LAB.E('3') + '، بعدين اقسم على ' + LAB.E('2') + ' ← ' + LAB.E('x = 4') + '.',
    en: '<b>Try this:</b> solve ' + LAB.E('2x + 3 = 11') + ' in two moves: subtract ' + LAB.E('3') + ', then divide by ' + LAB.E('2') + ' → ' + LAB.E('x = 4') + '.'
  },
  schematic: false,
  source: { label: 'Linear equation', url: 'https://en.wikipedia.org/wiki/Linear_equation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    var a = 2, b = 3, c = 11;
    var steps = [];

    var mEq = api.metric({ label: { ar: 'المعادلة الحالية', en: 'Current equation' } });
    var mX = api.metric({ label: { ar: 'قيمة x', en: 'x' } });
    var mS = api.metric({ label: { ar: 'خطوات', en: 'Steps' } });
    var note = api.ui.note(api.panel, '');

    api.ui.button(api.panel, {
      label: { ar: 'اطرح ' + LAB.E(String(b)) + ' من الناحيتين', en: 'Subtract ' + LAB.E(String(b)) + ' from both sides' },
      onclick: function () {
        if (b === 0) return;
        c = c - b; steps.push('−' + b); b = 0;
        draw(); say();
      }
    });
    api.ui.button(api.panel, {
      label: { ar: 'اقسم الناحيتين على ' + LAB.E(String(a)), en: 'Divide both sides by ' + LAB.E(String(a)) },
      onclick: function () {
        if (b !== 0) { note.set(api.t('لسه فيه ثابت على ناحية x — اطرحه الأول.', 'A constant still sits next to x: subtract it first.')); return; }
        if (a === 0) return;
        c = c / a; steps.push('÷' + a); a = 1;
        draw(); say();
      }
    });
    api.ui.button(api.panel, {
      label: { ar: 'إعادة', en: 'Reset' },
      onclick: function () { a = 2; b = 3; c = 11; steps = []; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var leftTxt = (a === 1 ? 'x' : (a === 0 ? '' : a + 'x')) + (b !== 0 ? (b > 0 ? ' + ' + b : ' − ' + (-b)) : '');
      var solved = (a === 1 && b === 0);
      LAB.label(ctx, leftTxt + '  =  ' + c, w / 2, h * 0.3, {
        size: Math.min(34, w * 0.06), color: solved ? '#5bd97a' : '#eaf1fa', mono: true, weight: '800'
      });
      LAB.label(ctx, api.t('المعادلة', 'equation'), w / 2, h * 0.3 - 34, { size: 11, color: '#6b7f99' });

      // سجل الخطوات
      if (steps.length) {
        LAB.label(ctx, api.t('الخطوات: ', 'steps: ') + steps.join('  →  '), w / 2, h * 0.62, { size: 12.5, color: '#93a6c0', mono: true });
      } else {
        LAB.label(ctx, api.t('اختار العملية الأولى', 'choose the first move'), w / 2, h * 0.62, { size: 12, color: '#6b7f99' });
      }

      if (solved) {
        LAB.label(ctx, api.t('الحل: ', 'solution: ') + 'x = ' + c, w / 2, h * 0.82, { size: 22, color: '#5bd97a', mono: true, weight: '800' });
      } else {
        LAB.label(ctx, 'x = ' + ((c - b) / a).toFixed(3) + ' ' + api.t('لو قسمت دلوقتي', 'if you divided now'), w / 2, h * 0.82, { size: 12.5, color: '#6b7f99', mono: true });
      }

      mEq.set(leftTxt + '=' + c);
      mX.set(solved ? String(c) : ((c - b) / a).toFixed(3));
      mS.set(String(steps.length));
      note.set(api.t(
        'كل خطوة بتعمل نفس العملية على الناحيتين — مفيش حل وسط.',
        'Every step applies the same operation to both sides. There is no shortcut.'
      ));
    }

    function say() {
      if (a === 1 && b === 0) {
        api.setTakeaway(api.t(
          'الحل ' + LAB.E('x = ' + c) + '. تحقق: عوّض في الأصل — ' + LAB.E('2×' + c + ' + 3 = ' + (2 * c + 3)) + '، وده يساوي ' + LAB.E('11') + ' لو ' + LAB.E(String(c)) + ' صح.',
          'The solution is ' + LAB.E('x = ' + c) + '. Check by substituting into the original: ' + LAB.E('2×' + c + ' + 3 = ' + (2 * c + 3)) + '.'
        ));
      } else {
        api.setTakeaway(api.t(
          'لسه محتاج خطوة: ' + (b !== 0 ? 'اشيل الثابت ' + LAB.E(String(b)) + ' بالنطرح من الناحيتين' : 'أقسم على ' + LAB.E(String(a))) + '.',
          'One move left: ' + (b !== 0 ? 'remove the constant ' + LAB.E(String(b)) + ' by subtracting it from both sides' : 'divide both sides by ' + LAB.E(String(a))) + '.'
        ));
      }
    }

    st.paint(draw);
    draw(); say();
  }
});
