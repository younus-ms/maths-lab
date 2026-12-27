LAB.define({
  id: 'place-value', num: 1, category: 'numbers',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20V5M4 20h16"/><rect x="7.5" y="11" width="3" height="6" rx="1"/><rect x="12.5" y="7" width="3" height="10" rx="1"/><rect x="17" y="13" width="3" height="4" rx="1"/></svg>',
  title: { ar: 'قيمة المكان: الرقم بيغيّر قيمته لما يتحرك', en: 'Place value: a digit is worth whatever its column says' },
  subtitle: { ar: 'النظام العشري ووزن الخانة', en: 'Base ten and positional weight' },
  card: {
    ar: 'نفس الرقم «5» يساوي 5 أو 50 أو 500 حسب عموده. اسحب رقمًا من عمود لعمود وشوف العدد كله بيتغيّر.',
    en: 'The same digit "5" is worth 5, 50 or 500 depending on its column. Drag a digit between columns and watch the whole number change.'
  },
  fact: {
    ar: 'العدد ' + LAB.E('3,057') + ' مش رقم واحد: ده أربع أرقام، كل واحد له وزن. ' + LAB.E('3×1,000 + 0×100 + 5×10 + 7×1 = 3,057') + '. لما الرقم يتحرك عمود لليسار قيمته تتضرب في ' + LAB.E('10') + '، ولليمين تنقسم على ' + LAB.E('10') + '. والصفر مش فراغ: ' + LAB.E('305') + ' و' + LAB.E('3,005') + ' مختلفين لأن الصفر بيثبّت الخانة الفاضية.',
    en: 'The number ' + LAB.E('3,057') + ' is not one digit but four, each with its own weight: ' + LAB.E('3×1,000 + 0×100 + 5×10 + 7×1 = 3,057') + '. Move a digit one column left and its value is multiplied by ' + LAB.E('10') + '; one column right and it is divided by ' + LAB.E('10') + '. Zero is not emptiness: ' + LAB.E('305') + ' and ' + LAB.E('3,005') + ' differ because a zero holds an empty column open.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب الـ' + LAB.E('5') + ' من العشرات للمئات. قيمته تتغيّر من ' + LAB.E('50') + ' لـ' + LAB.E('500') + '، والعدد كله يزيد ' + LAB.E('450') + '.',
    en: '<b>Try this:</b> drag the ' + LAB.E('5') + ' from the tens column to the hundreds. Its value goes from ' + LAB.E('50') + ' to ' + LAB.E('500') + ' and the whole number rises by ' + LAB.E('450') + '.'
  },
  schematic: false,
  source: { label: 'Positional notation (base ten)', url: 'https://en.wikipedia.org/wiki/Positional_notation' },

  init: function (api) {
    var st = api.stage({ ratio: 0.46 });
    // الأعمدة من اليسار (الآلاف) لليمين (الآحاد)، وقيمة كل خانة.
    var COLS = [
      { v: 1000, ar: 'آلاف', en: 'thousands' },
      { v: 100, ar: 'مئات', en: 'hundreds' },
      { v: 10, ar: 'عشرات', en: 'tens' },
      { v: 1, ar: 'آحاد', en: 'units' }
    ];
    var digits = [3, 0, 5, 7];
    var drag = null;          // {from, x, y} أثناء السحب
    var hoverCol = -1;
    var last = { d: 5, from: 2, to: 2 };   // آخر حركة: {d, from, to} — البداية على رقم 5 في العشرات
    var boxes = [];           // مراكز الأعمدة بالبكسل، تُحدَّث في كل رسم

    var mN = api.metric({ label: { ar: 'العدد', en: 'The number' } });
    var mD = api.metric({ label: { ar: 'الرقم', en: 'Digit' } });
    var mV = api.metric({ label: { ar: 'قيمته الآن', en: 'Its value now' } });
    var mF = api.metric({ label: { ar: 'معامل التغيّر', en: 'Change factor' } });

    var note = api.ui.note(api.panel, '');
    api.ui.button(api.panel, {
      label: { ar: 'إرجاع الأرقام', en: 'Reset the digits' },
      onclick: function () { digits = [3, 0, 5, 7]; last = null; draw(); }
    });

    function total() { return digits.reduce(function (s, d, i) { return s + d * COLS[i].v; }, 0); }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var pad = 18;
      var colW = (w - pad * 2) / COLS.length;
      boxes = [];
      var top = h * 0.30, boxH = Math.min(84, h * 0.30);

      // العدد كاملًا في الأعلى (اتجاه LTR لأنه رقم).
      LAB.label(ctx, total().toLocaleString('en-US'), w / 2, h * 0.15, {
        size: Math.min(38, w * 0.075), color: '#eaf1fa', weight: '800', mono: true
      });
      LAB.label(ctx, api.t('العدد الحالي', 'current number'), w / 2, h * 0.15 - Math.min(34, w * 0.07), { size: 11, color: '#6b7f99' });

      for (var i = 0; i < COLS.length; i++) {
        var cx = pad + colW * (i + 0.5);
        boxes.push({ i: i, cx: cx, cy: top + boxH / 2 });
        var isHover = hoverCol === i;
        // صندوق الخانة
        ctx.save();
        ctx.beginPath();
        var bx = cx - colW * 0.34, bw = colW * 0.68;
        if (ctx.roundRect) ctx.roundRect(bx, top, bw, boxH, 12); else ctx.rect(bx, top, bw, boxH);
        ctx.fillStyle = isHover ? 'rgba(55,214,194,0.13)' : 'rgba(12,20,33,0.9)';
        ctx.fill();
        ctx.strokeStyle = isHover ? 'rgba(55,214,194,0.75)' : 'rgba(36,55,79,1)';
        ctx.lineWidth = isHover ? 2 : 1.4;
        ctx.stroke();
        ctx.restore();

        // الرقم داخل الخانة (يُخفى الرقم المسحوب من خانته أثناء السحب)
        if (!(drag && drag.from === i)) {
          LAB.label(ctx, String(digits[i]), cx, top + boxH / 2, {
            size: Math.min(44, colW * 0.34), color: digits[i] ? '#eaf1fa' : '#3d5570', weight: '800', mono: true
          });
        }
        // اسم الخانة وقيمتها
        LAB.label(ctx, api.t(COLS[i].ar, COLS[i].en), cx, top + boxH + 18, { size: 12, color: '#93a6c0' });
        LAB.label(ctx, (COLS[i].v).toLocaleString('en-US'), cx, top + boxH + 36, { size: 11, color: '#6b7f99', mono: true });
        LAB.label(ctx, '= ' + (digits[i] * COLS[i].v).toLocaleString('en-US'), cx, top + boxH + 54, { size: 11, color: digits[i] ? '#f7b23f' : '#3d5570', mono: true });
      }

      // الرقم المسحوب يتبع المؤشر
      if (drag) {
        LAB.label(ctx, String(digits[drag.from]), drag.x, drag.y, {
          size: 40, color: '#37d6c2', weight: '800', mono: true, bg: 'rgba(4,10,18,0.85)'
        });
      }

      // سطر التفسير أسفل اللوحة
      var txt;
      if (last && last.from === last.to) {
        txt = api.t(
          'الرقم ' + last.d + ' في خانة ' + COLS[last.to].ar + ' = ' + (last.d * COLS[last.to].v).toLocaleString('en-US') + ' — اسحبه لخانة تانية',
          'Digit ' + last.d + ' in the ' + COLS[last.to].en + ' column = ' + (last.d * COLS[last.to].v).toLocaleString('en-US') + ' — drag it to another column'
        );
      } else if (last) {
        var f = COLS[last.from].v, t = COLS[last.to].v;
        txt = api.t(
          'الرقم ' + last.d + ': من ' + f.toLocaleString('en-US') + ' إلى ' + t.toLocaleString('en-US') + ' — قيمته ' + (last.d * f).toLocaleString('en-US') + ' ← ' + (last.d * t).toLocaleString('en-US'),
          'Digit ' + last.d + ': from ' + f.toLocaleString('en-US') + ' to ' + t.toLocaleString('en-US') + ' — value ' + (last.d * f).toLocaleString('en-US') + ' → ' + (last.d * t).toLocaleString('en-US')
        );
      } else {
        txt = api.t('اسحب أي رقم لخانة تانية', 'Drag any digit to another column');
      }
      LAB.label(ctx, txt, w / 2, h - 22, { size: 12.5, color: last ? '#37d6c2' : '#6b7f99' });

      // البطاقات
      mN.set(total().toLocaleString('en-US'));
      if (last) {
        var fv = COLS[last.from].v, tv = COLS[last.to].v;
        mD.set(String(last.d));
        mV.set((last.d * tv).toLocaleString('en-US'));
        var k = tv / fv;
        mF.set(k > 1 ? '×' + k : (k < 1 ? '÷' + (1 / k) : '×1'));
      } else {
        mD.set('—'); mV.set('—'); mF.set('—');
      }
    }

    LAB.drag(st, {
      handles: function () {
        return boxes.filter(function (b) { return digits[b.i] !== 0; }).map(function (b) {
          return { id: b.i, x: b.cx, y: b.cy, r: 34 };
        });
      },
      onDown: function (id, p) { drag = { from: id, x: p.x, y: p.y }; hoverCol = id; draw(); },
      onMove: function (id, p) {
        drag.x = p.x; drag.y = p.y;
        hoverCol = nearest(p.x);
        draw();
      },
      onUp: function (id, p) {
        var to = nearest(p.x);
        var d = digits[drag.from];
        drag = null; hoverCol = -1;
        if (to !== id && d !== 0) {
          digits[id] = 0;           // الخانة القديمة تفضل فاضية
          digits[to] = d;           // الرقم ياخد الخانة الجديدة
          last = { d: d, from: id, to: to };
        }
        draw();
        say();
      }
    });

    function nearest(x) {
      var best = 0, bd = 1e9;
      for (var i = 0; i < boxes.length; i++) {
        var d = Math.abs(boxes[i].cx - x);
        if (d < bd) { bd = d; best = i; }
      }
      return best;
    }

    // الخلاصة: تتغيّر حسب آخر حركة.
    function say() {
      if (!last) {
        api.setTakeaway(api.t(
          'كل خانة وزنها ' + LAB.E('10') + ' أضعاف اللي على يمينها. الحركة عمود واحد = ضرب أو قسمة على ' + LAB.E('10') + '.',
          'Each column weighs ' + LAB.E('10') + '× the one to its right, so one column of movement is a multiply or divide by ' + LAB.E('10') + '.'
        ));
        note.set(api.t('العدد = مجموع (الرقم × وزن خانته).', 'The number = Σ (digit × column weight).'));
        return;
      }
      var f = COLS[last.from].v, t = COLS[last.to].v;
      if (last.from === last.to) {
        api.setTakeaway(api.t(
          'الرقم ' + last.d + ' في خانة ' + COLS[last.to].ar + ' قيمته ' + LAB.E(String(last.d * t)) + '، والعدد كله ' + LAB.E(total().toLocaleString('en-US')) + '. اسحبه لخانة تانية وشوف الفرق.',
          'The digit ' + last.d + ' in the ' + COLS[last.to].en + ' column is worth ' + LAB.E(String(last.d * t)) + ', and the whole number is ' + LAB.E(total().toLocaleString('en-US')) + '. Drag it to another column to see the difference.'
        ));
        note.set(api.t(
          'العدد = ' + LAB.E('3×1,000 + 0×100 + 5×10 + 7×1') + '.',
          'The number = ' + LAB.E('3×1,000 + 0×100 + 5×10 + 7×1') + '.'
        ));
        return;
      }
      var dir = t > f ? api.t('يسار', 'left') : api.t('يمين', 'right');
      var factor = t > f ? '×' + (t / f) : '÷' + (f / t);
      api.setTakeaway(api.t(
        'الرقم ' + last.d + ' اتحرك ' + dir + '، فقيمته اتغيّرت ' + LAB.E(factor) + ': من ' + LAB.E(String(last.d * f)) + ' لـ' + LAB.E(String(last.d * t)) + '. العدد بقى ' + LAB.E(total().toLocaleString('en-US')) + '.',
        'The digit ' + last.d + ' moved ' + dir + ', so its value changed by ' + LAB.E(factor) + ': from ' + LAB.E(String(last.d * f)) + ' to ' + LAB.E(String(last.d * t)) + '. The number is now ' + LAB.E(total().toLocaleString('en-US')) + '.'
      ));
      note.set(api.t(
        'قيمة الخانة القديمة ' + LAB.E(String(last.d * f)) + ' + الجديدة ' + LAB.E(String(last.d * t)) + '.',
        'Old column value ' + LAB.E(String(last.d * f)) + ', new column value ' + LAB.E(String(last.d * t)) + '.'
      ));
    }

    st.paint(draw);
    draw();
    say();
  }
});
