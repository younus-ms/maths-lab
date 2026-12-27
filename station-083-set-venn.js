LAB.define({
  id: 'set-venn', num: 83, category: 'sets',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/></svg>',
  title: { ar: 'عمليات المجموعات: دوائر فين', en: 'Set operations: the Venn diagram' },
  subtitle: { ar: 'الاتحاد والتقاطع والفرق', en: 'Union, intersection, difference' },
  card: {
    ar: 'اضغط أي عنصر في الشبكة عشان تحطه في A أو B أو في الاتنين، وشوف الحدود بتتحدّث فورًا.',
    en: 'Click any element to place it in A, in B, or in both, and watch the counts update immediately.'
  },
  fact: {
    ar: 'الاتحاد ' + LAB.E('A ∪ B') + ' كل عنصر في واحد منهم على الأقل، والتقاطع ' + LAB.E('A ∩ B') + ' اللي في الاتنين معًا، والفرق ' + LAB.E('A − B') + ' اللي في A ومش في B. وقاعدة العدّ: ' + LAB.E('|A ∪ B| = |A| + |B| − |A ∩ B|') + ' — بنطرح التقاطع لأنه اتعدّ مرتين. لو ' + LAB.E('A ∩ B = ∅') + ' المجموعتان منفصلتان والحد بيختفي.',
    en: 'The union ' + LAB.E('A ∪ B') + ' holds everything in at least one of them, the intersection ' + LAB.E('A ∩ B') + ' what is in both, and the difference ' + LAB.E('A − B') + ' what is in A but not B. Counting gives ' + LAB.E('|A ∪ B| = |A| + |B| − |A ∩ B|') + ': we subtract the intersection because it was counted twice. When ' + LAB.E('A ∩ B = ∅') + ' the sets are disjoint and that term vanishes.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي كل العناصر في التقاطع — ' + LAB.E('|A ∪ B| = |A| = |B|') + '، والحد بيشيل التكرار.',
    en: '<b>Try this:</b> put every element in the intersection so ' + LAB.E('|A ∪ B| = |A| = |B|') + ', with the formula removing the double count.'
  },
  schematic: false,
  source: { label: 'Set (mathematics) — operations', url: 'https://en.wikipedia.org/wiki/Set_(mathematics)#Basic_operations' },

  init: function (api) {
    var st = api.stage({ ratio: 0.56 });
    // عضوية كل عنصر: 0 = خارج، 1 = A فقط، 2 = B فقط، 3 = الاتنين
    var items = [
      { v: 1, m: 1 }, { v: 2, m: 1 }, { v: 3, m: 1 }, { v: 4, m: 3 },
      { v: 5, m: 3 }, { v: 6, m: 2 }, { v: 7, m: 2 }, { v: 8, m: 0 }, { v: 9, m: 0 }
    ];
    var boxes = [];

    var mA = api.metric({ label: { ar: '|A|', en: '|A|' } });
    var mB = api.metric({ label: { ar: '|B|', en: '|B|' } });
    var mI = api.metric({ label: { ar: '|A ∩ B|', en: '|A ∩ B|' } });
    var mU = api.metric({ label: { ar: '|A ∪ B|', en: '|A ∪ B|' } });
    var note = api.ui.note(api.panel, '');

    function counts() {
      var a = 0, b = 0, i = 0;
      items.forEach(function (it) {
        if (it.m === 1 || it.m === 3) a++;
        if (it.m === 2 || it.m === 3) b++;
        if (it.m === 3) i++;
      });
      return { a: a, b: b, i: i, u: a + b - i };
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      boxes = [];
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      var R = Math.min(w * 0.19, h * 0.30);
      var cy = h * 0.44;
      var ax = w * 0.42, bx = w * 0.58;

      ctx.save();
      ctx.fillStyle = 'rgba(55,214,194,0.13)';
      ctx.beginPath(); ctx.arc(ax, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(55,214,194,0.9)'; ctx.lineWidth = 2.2; ctx.stroke();
      ctx.fillStyle = 'rgba(247,178,63,0.13)';
      ctx.beginPath(); ctx.arc(bx, cy, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(247,178,63,0.9)'; ctx.stroke();
      ctx.restore();

      LAB.label(ctx, 'A', ax - R * 0.62, cy - R - 12, { size: 15, color: '#37d6c2', mono: true, weight: '800' });
      LAB.label(ctx, 'B', bx + R * 0.62, cy - R - 12, { size: 15, color: '#f7b23f', mono: true, weight: '800' });

      // مواضع العناصر: منطقة A وحدها، التقاطع، B وحدها، ثم الخارج
      var slot = { 1: [], 3: [], 2: [], 0: [] };
      var i1 = 0, i3 = 0, i2 = 0, i0 = 0;
      items.forEach(function (it, idx) {
        var pos;
        if (it.m === 1) {
          var t = i1++;
          pos = { x: ax - R * 0.46, y: cy - R * 0.5 + (t % 3) * R * 0.5 };
        } else if (it.m === 3) {
          var t3 = i3++;
          pos = { x: (ax + bx) / 2 - 16 + (t3 % 2) * 32, y: cy - R * 0.42 + Math.floor(t3 / 2) * R * 0.5 };
        } else if (it.m === 2) {
          var t2 = i2++;
          pos = { x: bx + R * 0.46, y: cy - R * 0.5 + (t2 % 3) * R * 0.5 };
        } else {
          var t0 = i0++;
          pos = { x: w * 0.5 - 90 + t0 * 34, y: h - 56 };
        }
        LAB.dot(ctx, pos.x, pos.y, { r: 13, fill: it.m === 3 ? '#9a8cf8' : it.m === 1 ? '#37d6c2' : it.m === 2 ? '#f7b23f' : 'rgba(147,166,192,0.55)' });
        LAB.label(ctx, String(it.v), pos.x, pos.y + 1, { size: 11, color: '#04121a', mono: true, weight: '800' });
        boxes.push({ id: String(idx), idx: idx, x: pos.x, y: pos.y, r: 15 });
      });

      var c = counts();
      LAB.label(ctx, '|A ∪ B| = ' + c.a + ' + ' + c.b + ' − ' + c.i + ' = ' + c.u,
        w / 2, h - 18, { size: 14, color: '#eaf1fa', mono: true, weight: '800' });

      mA.set(String(c.a)); mB.set(String(c.b)); mI.set(String(c.i)); mU.set(String(c.u));
      note.set(api.t(
        'العناصر خارج المجموعتين ' + LAB.E(String(items.length - c.u)) + '. اضغط عنصر لتغيير مكانه.',
        'Elements outside both sets: ' + LAB.E(String(items.length - c.u)) + '. Click an element to move it.'
      ));
    }

    // النقر يبدّل العضوية: خارج ← A ← B ← الاتنين ← خارج
    function pick(p) {
      for (var k = 0; k < boxes.length; k++) {
        var b = boxes[k];
        if (Math.hypot(b.x - p.x, b.y - p.y) <= b.r + 6) return boxes[k];
      }
      return null;
    }

    LAB.drag(st, {
      handles: function () { return boxes; },
      onDown: function (id, p) {
        var it = items[Number(id)];
        if (!it) return;
        it.m = (it.m + 1) % 4;
        draw(); say();
      },
      onMove: function () {},
      onUp: function () {}
    });

    function say() {
      var c = counts();
      api.setTakeaway(api.t(
        'الآن ' + LAB.E('|A| = ' + c.a) + ' و' + LAB.E('|B| = ' + c.b) + ' والتقاطع ' + LAB.E(String(c.i)) + '، فالاتحاد ' + LAB.E(String(c.u)) + ' مش ' + LAB.E(String(c.a + c.b)) + ' — العناصر المشتركة اتعدّت مرتين فاتطرحت مرة.',
        'Right now ' + LAB.E('|A| = ' + c.a) + ', ' + LAB.E('|B| = ' + c.b) + ' and the intersection is ' + LAB.E(String(c.i)) + ', so the union is ' + LAB.E(String(c.u)) + ' rather than ' + LAB.E(String(c.a + c.b)) + ': the shared elements were counted twice and subtracted once.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
