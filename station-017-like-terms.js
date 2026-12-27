LAB.define({
  id: 'like-terms', num: 17, category: 'algebra',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="4" width="6" height="6" rx="1.2"/><rect x="11" y="4" width="6" height="6" rx="1.2"/><rect x="7" y="14" width="10" height="6" rx="1.2"/></svg>',
  title: { ar: 'الحدود المتشابهة: اسحب واجمع', en: 'Like terms: drag them together and add' },
  subtitle: { ar: 'المعاملات بتتجمع، الرمز بيفضل', en: 'Coefficients add, the letter stays' },
  card: {
    ar: 'كل بلاطة فيها ' + LAB.E('x') + ' أو رقم. اسحبها للسلة الصح: ' + LAB.E('3x + 2x + 4') + ' بيبقى ' + LAB.E('5x + 4') + '.',
    en: 'Each tile is either an ' + LAB.E('x') + ' or a number. Drag it into the right bin: ' + LAB.E('3x + 2x + 4') + ' becomes ' + LAB.E('5x + 4') + '.'
  },
  fact: {
    ar: 'الحدود المتشابهة هي اللي ليها نفس المتغيّر بنفس الأس. ' + LAB.E('3x + 2x = 5x') + ' لأن ' + LAB.E('3') + ' نسخ من ' + LAB.E('x') + ' و' + LAB.E('2') + ' نسخ تبقى ' + LAB.E('5') + ' نسخ — زي ' + LAB.E('3 تفاحات + 2 تفاحة = 5 تفاحات') + '. لكن ' + LAB.E('3x + 4') + ' ما يتجمعوش: ' + LAB.E('x') + ' و' + LAB.E('4') + ' مش زي بعض. و' + LAB.E('2x + 3x²') + ' كذلك مختلفان لأن الأس مختلف.',
    en: 'Like terms share the same variable with the same exponent. ' + LAB.E('3x + 2x = 5x') + ' because ' + LAB.E('3') + ' copies of ' + LAB.E('x') + ' plus ' + LAB.E('2') + ' copies make ' + LAB.E('5') + ' copies, exactly like ' + LAB.E('3 apples + 2 apples = 5 apples') + '. But ' + LAB.E('3x + 4') + ' does not combine: ' + LAB.E('x') + ' and ' + LAB.E('4') + ' are different kinds. So do ' + LAB.E('2x + 3x²') + ', whose exponents differ.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> اسحب كل البلاطات للسلة الصح. النتيجة لازم تكون ' + LAB.E('5x + 4') + '.',
    en: '<b>Try this:</b> drag every tile into its bin. The result must read ' + LAB.E('5x + 4') + '.'
  },
  schematic: false,
  source: { label: 'Like terms; combining terms', url: 'https://en.wikipedia.org/wiki/Like_terms' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52 });
    // بلاطات البداية: 3x و 2x و 4 وحدات
    var tiles = [
      { id: 0, kind: 'x', n: 1 }, { id: 1, kind: 'x', n: 1 }, { id: 2, kind: 'x', n: 1 },
      { id: 3, kind: 'x', n: 1 }, { id: 4, kind: 'x', n: 1 },
      { id: 5, kind: 'c', n: 1 }, { id: 6, kind: 'c', n: 1 }, { id: 7, kind: 'c', n: 1 }, { id: 8, kind: 'c', n: 1 }
    ];
    var pos = {}, place = {}, bins = {}, dragId = null, dragXY = null;

    var mX = api.metric({ label: { ar: 'مجموع x', en: 'x total' } });
    var mC = api.metric({ label: { ar: 'مجموع الأرقام', en: 'number total' } });
    var mR = api.metric({ label: { ar: 'التعبير', en: 'Expression' } });
    var note = api.ui.note(api.panel, '');
    api.ui.button(api.panel, {
      label: { ar: 'إعادة الخلط', en: 'Scatter again' },
      onclick: function () { initPositions(); draw(); say(); }
    });

    function initPositions() {
      pos = {}; place = {};
      tiles.forEach(function (t, i) {
        pos[t.id] = { x: 60 + (i % 5) * 78, y: 50 + Math.floor(i / 5) * 64 };
        place[t.id] = 'pool';
      });
    }

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // منطقة الخلط أعلى، وسلتان أسفل
      var binY = h * 0.62, binH = h * 0.3;
      bins = {
        x: { x: 24, y: binY, w: (w - 60) / 2, h: binH },
        c: { x: 36 + (w - 60) / 2, y: binY, w: (w - 60) / 2, h: binH }
      };
      [['x', 'rgba(55,214,194,0.10)', 'rgba(55,214,194,0.6)', api.t('حدود x', 'x terms')],
       ['c', 'rgba(247,178,63,0.10)', 'rgba(247,178,63,0.6)', api.t('أرقام ثابتة', 'constants')]].forEach(function (b) {
        var r = bins[b[0]];
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(r.x, r.y, r.w, r.h, 12); else ctx.rect(r.x, r.y, r.w, r.h);
        ctx.fillStyle = b[1]; ctx.fill();
        ctx.strokeStyle = b[2]; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.restore();
        LAB.label(ctx, b[3], r.x + r.w / 2, r.y + 16, { size: 12, color: b[2] });
      });

      // البلاطات
      tiles.forEach(function (t) {
        var p = (dragId === t.id && dragXY) ? dragXY : pos[t.id];
        var isX = t.kind === 'x';
        var bw = isX ? 58 : 46, bh = 40;
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(p.x - bw / 2, p.y - bh / 2, bw, bh, 9); else ctx.rect(p.x - bw / 2, p.y - bh / 2, bw, bh);
        ctx.fillStyle = isX ? 'rgba(55,214,194,0.22)' : 'rgba(247,178,63,0.22)';
        ctx.fill();
        ctx.strokeStyle = isX ? 'rgba(55,214,194,0.85)' : 'rgba(247,178,63,0.85)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
        LAB.label(ctx, isX ? 'x' : '1', p.x, p.y, { size: 18, weight: '800', mono: true, color: isX ? '#8ff0e2' : '#ffd58a' });
      });

      var nx = tiles.filter(function (t) { return t.kind === 'x' && place[t.id] === 'x'; }).length;
      var nc = tiles.filter(function (t) { return t.kind === 'c' && place[t.id] === 'c'; }).length;
      var expr = (nx ? nx + 'x' : '') + (nx && nc ? ' + ' : '') + (nc ? nc : '');
      LAB.label(ctx, expr || '—', w / 2, h * 0.52, { size: 22, weight: '800', mono: true, color: '#eaf1fa' });
      LAB.label(ctx, api.t('النتيجة لحد الآن', 'result so far'), w / 2, h * 0.52 - 24, { size: 11, color: '#6b7f99' });

      mX.set(String(nx)); mC.set(String(nc)); mR.set(expr || '—');
      note.set(api.t(
        'المعاملات بتتجمع: ' + LAB.E(nx + 'x + ' + nc), 'Coefficients add: ' + LAB.E(nx + 'x + ' + nc)
      ));
    }

    LAB.drag(st, {
      handles: function () {
        return tiles.map(function (t) {
          var p = pos[t.id];
          return { id: t.id, x: p.x, y: p.y, r: 34 };
        });
      },
      onDown: function (id, p) { dragId = id; dragXY = { x: p.x, y: p.y }; },
      onMove: function (id, p) { dragXY = { x: p.x, y: p.y }; draw(); },
      onUp: function (id, p) {
        var t = tiles[id];
        var target = null;
        Object.keys(bins).forEach(function (k) {
          var r = bins[k];
          if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) target = k;
        });
        if (target) {
          // البلاطة بتاخد مكانها في السلة أو ترجع للخلط لو السلة غلط
          if (target === t.kind) {
            place[id] = target;
            var same = tiles.filter(function (q) { return place[q.id] === target; });
            var idx = same.indexOf(t);
            var r = bins[target];
            pos[id] = { x: r.x + 46 + (idx % 6) * 52, y: r.y + 56 + Math.floor(idx / 6) * 46 };
          } else {
            place[id] = 'pool';
            pos[id] = { x: p.x, y: Math.min(h0() * 0.55, Math.max(40, p.y)) };
          }
        } else {
          place[id] = 'pool';
          pos[id] = { x: Math.max(40, Math.min(st.w - 40, p.x)), y: Math.max(34, Math.min(st.h * 0.55, p.y)) };
        }
        dragId = null; dragXY = null;
        draw(); say();
      }
    });

    function h0() { return st.h; }

    function say() {
      var nx = tiles.filter(function (t) { return t.kind === 'x' && place[t.id] === 'x'; }).length;
      var nc = tiles.filter(function (t) { return t.kind === 'c' && place[t.id] === 'c'; }).length;
      var done = nx + nc === tiles.length;
      api.setTakeaway(api.t(
        done
          ? 'خلصت: ' + LAB.E('3x + 2x + 4 = ' + nx + 'x + ' + nc) + '. المعاملات اتجمعت والرمز فضل زي ما هو.'
          : 'فيه ' + LAB.E(String(tiles.length - nx - nc)) + ' بلاطة لسه في الخلط. المتشابه بيتجمع مع المتشابه فقط: ' + LAB.E('x') + ' مع ' + LAB.E('x') + '، والرقم مع الرقم.',
        done
          ? 'Done: ' + LAB.E('3x + 2x + 4 = ' + nx + 'x + ' + nc) + '. The coefficients added and the letter stayed put.'
          : LAB.E(String(tiles.length - nx - nc)) + ' tiles are still in the pool. Only like terms combine: ' + LAB.E('x') + ' with ' + LAB.E('x') + ', numbers with numbers.'
      ));
    }

    initPositions();
    st.paint(draw);
    draw(); say();
  }
});
