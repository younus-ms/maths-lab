// ==========================================================================
// مختبر الرياضيات — المحرّك الأساسي (core)
// مسؤول عن خمسة أشياء فقط:
//   1) تسجيل المحطات (كل محطة ملف مستقل يسجّل نفسه عبر LAB.define).
//   2) اللغة: عربي/إنجليزي مع حفظ اختيار المستخدم على جهازه.
//   3) التنقّل بين الصفحة الرئيسية والمحطات عبر الـ hash في العنوان (#/s3).
//   4) المكوّنات المشتركة: المنزلقات، بطاقات الأرقام، ولوحة الرسم canvas.
//   5) أدوات رياضية مشتركة: شبكة إحداثيات، رسم دالة، إيجاد الجذور والقيم
//      الصغرى/العظمى عدديًا، السحب بالماوس/الإصبع، الأسهم والمتجهات.
// كل محطة تستقبل كائن api وتبني داخله واجهتها ورسمها بنفسها.
// ==========================================================================
(function () {
  'use strict';

  var LAB = (window.LAB = window.LAB || { stations: [] });
  LAB.define = function (s) { LAB.stations.push(s); };

  var LS_LANG = 'mlab.lang';
  var DEFAULT_LANG = 'ar';
  // اللغة الحالية: ?lang=ar|en في العنوان، وإلا المحفوظ على الجهاز، وإلا العربية.
  LAB.lang = (function () {
    try {
      var forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'ar' || forced === 'en') return forced;
    } catch (e) {}
    try { return localStorage.getItem(LS_LANG) || DEFAULT_LANG; } catch (e) { return DEFAULT_LANG; }
  })();
  LAB.t = function (ar, en) { return LAB.lang === 'ar' ? ar : en; };
  LAB.pick = function (o) {
    if (o == null) return '';
    if (typeof o === 'string') return o;
    return o[LAB.lang] != null ? o[LAB.lang] : o.en;
  };
  // تنسيق الأرقام: فاصلة آلاف وعدد منازل عشرية محدد.
  LAB.fmt = function (v, d) {
    if (v == null || isNaN(v) || !isFinite(v)) return '—';
    var n = Number(v);
    var s = (d == null) ? String(Math.round(n)) : n.toFixed(d);
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  // عزل ثنائي الاتجاه: أي رقم أو تعبير رياضي داخل جملة عربية يُغلَّف بـ LRI/PDI
  // (U+2066 / U+2069) حتى يظهر ترتيبه صحيحًا داخل واجهة RTL.
  LAB.iso = function (s) { return '\u2066' + s + '\u2069'; };
  LAB.num = function (v, d) { return LAB.iso(LAB.fmt(v, d)); };
  // رقم «نظيف»: يشيل الأصفار الزائدة بعد العلامة العشرية (36.00 ← 36، 6.50 ← 6.5).
  // يُستخدم في النصوص المعروضة حتى لا تظهر أرقام مضلّلة الدقة.
  LAB.nice = function (v, maxDec) {
    if (v == null || !isFinite(v)) return '—';
    var s = Number(v).toFixed(maxDec == null ? 3 : maxDec);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s;
  };
  // تعبير رياضي داخل نص HTML: span باتجاه LTR وخط أحادي المسافة.
  LAB.E = function (s) { return '<span class="expr" dir="ltr">' + s + '</span>'; };

  // تصنيفات المحطات. كل محطة تعلن تصنيفها في تعريفها (category)،
  // والفهرس يستخدم هذه القائمة للفلترة والعرض.
  LAB.CATS = [
    { id: 'numbers',    ar: 'الأعداد والعمليات',   en: 'Numbers & operations',   color: '#37d6c2' },
    { id: 'fractions',  ar: 'الكسور والنسب',        en: 'Fractions & ratios',     color: '#f7b23f' },
    { id: 'powers',     ar: 'الأسس والجذور',        en: 'Powers & roots',         color: '#ef6472' },
    { id: 'algebra',    ar: 'الجبر',                en: 'Algebra',                color: '#9a8cf8' },
    { id: 'equations',  ar: 'المعادلات والمتباينات', en: 'Equations & inequalities', color: '#5bd97a' },
    { id: 'functions',  ar: 'الدوال والرسم البياني', en: 'Functions & graphs',     color: '#4aa8e0' },
    { id: 'polynomials',ar: 'كثيرات الحدود',        en: 'Polynomials',            color: '#e28bd0' },
    { id: 'logs',       ar: 'اللوغاريتمات والمتتابعات', en: 'Logs, sequences & series', color: '#c9a227' },
    { id: 'geometry',   ar: 'الهندسة الإقليدية',    en: 'Euclidean geometry',     color: '#7fc9a6' },
    { id: 'pythagoras', ar: 'فيثاغورس والتشابه',    en: 'Pythagoras & similarity',color: '#f08a5d' },
    { id: 'circles',    ar: 'الدوائر',              en: 'Circles',                color: '#6fa8ff' },
    { id: 'solids',     ar: 'المساحات والحجوم',     en: 'Area & volume',          color: '#b5c7a3' },
    { id: 'trig',       ar: 'حساب المثلثات',        en: 'Trigonometry',           color: '#f4d35e' },
    { id: 'vectors',    ar: 'المتجهات',             en: 'Vectors',                color: '#63d2b0' },
    { id: 'matrices',   ar: 'المصفوفات والمحددات',  en: 'Matrices & determinants',color: '#b08cff' },
    { id: 'complex',    ar: 'الأعداد المركبة',      en: 'Complex numbers',        color: '#ff8fab' },
    { id: 'sets',       ar: 'المجموعات والمنطق',    en: 'Sets & logic',           color: '#8fd694' },
    { id: 'numbertheory', ar: 'نظرية الأعداد',      en: 'Number theory',          color: '#f2a65a' },
    { id: 'combinatorics', ar: 'التوفيقات والاحتمال', en: 'Combinatorics & probability', color: '#5fb0e8' },
    { id: 'graphs',     ar: 'نظرية المخططات',       en: 'Graph theory',           color: '#c084fc' },
    { id: 'percent',    ar: 'النسب المئوية والتقريب', en: 'Percentages, rounding & error', color: '#ffa94d' }
  ];
  LAB.cat = function (id) {
    for (var i = 0; i < LAB.CATS.length; i++) if (LAB.CATS[i].id === id) return LAB.CATS[i];
    return { id: id || '', ar: '', en: '', color: '#93a6c0' };
  };

  var ICON = {
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.1.9 1.8V17h5.2v-1.3c0-.7.3-1.3.9-1.8A6 6 0 0 0 12 3z"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/></svg>'
  };
  LAB.ICON = ICON;

  var app = document.getElementById('app');
  var rafId = null;
  var cleanupFns = [];
  var stageRefs = [];

  // تنظيف كامل قبل الانتقال لمحطة أخرى: إيقاف حلقة الرسم، فصل ResizeObserver،
  // وتنفيذ أي دالة تنظيف سجّلتها المحطة (مثل مستمع لوحة المفاتيح).
  function stopAll() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    stageRefs.forEach(function (fn) { try { fn(); } catch (e) {} });
    stageRefs = [];
    cleanupFns.forEach(function (fn) { try { fn(); } catch (e) {} });
    cleanupFns = [];
  }

  /* ---------------- controls ---------------- */
  function ctl(panel, label) {
    var d = document.createElement('div');
    d.className = 'ctl';
    d.innerHTML = '<div class="ctl-head"><span class="ctl-label">' + label + '</span><span class="ctl-val"></span></div>';
    panel.appendChild(d);
    return d;
  }

  var ui = {
    // منزلق: عنوان + قيمة حالية + شريط سحب. اتجاه الشريط LTR دائمًا
    // حتى لا ينقلب سلوك السحب في الواجهة العربية.
    slider: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var valEl = d.querySelector('.ctl-val');
      var inp = document.createElement('input');
      inp.type = 'range';
      inp.className = 'range';
      inp.min = o.min; inp.max = o.max; inp.step = o.step == null ? 1 : o.step;
      inp.value = o.value;
      inp.style.direction = 'ltr';
      d.appendChild(inp);
      var fmt = o.format || function (v) { return LAB.iso(LAB.fmt(v, o.digits)); };
      function show() { valEl.innerHTML = fmt(Number(inp.value)); }
      inp.addEventListener('input', function () { show(); if (o.oninput) o.oninput(Number(inp.value)); });
      show();
      return {
        input: inp,
        set: function (v) { inp.value = v; show(); },
        get value() { return Number(inp.value); }
      };
    },
    // أزرار اختيار (segmented): خيار واحد ظاهر كـ«مفعّل».
    segmented: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var btns = o.options.map(function (op) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'seg-btn';
        b.textContent = LAB.pick(op.label);
        b.addEventListener('click', function () {
          btns.forEach(function (x) { x.classList.remove('on'); });
          b.classList.add('on');
          if (o.onchange) o.onchange(op.value);
        });
        seg.appendChild(b);
        return b;
      });
      d.appendChild(seg);
      if (o.value != null) {
        var i = o.options.map(function (x) { return x.value; }).indexOf(o.value);
        if (i >= 0) btns[i].classList.add('on');
      }
      return {
        select: function (v) {
          btns.forEach(function (x) { x.classList.remove('on'); });
          var i = o.options.map(function (x) { return x.value; }).indexOf(v);
          if (i >= 0) btns[i].classList.add('on');
        }
      };
    },
    // مفتاح تشغيل/إيقاف بنص مختلف لكل حالة.
    toggle: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var seg = document.createElement('div');
      seg.className = 'seg';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn';
      var offLabel = LAB.pick(o.offLabel || { ar: 'متوقف', en: 'Off' });
      var onLabel = LAB.pick(o.onLabel || { ar: 'مفعّل', en: 'On' });
      var state = !!o.value;
      function paint() { b.textContent = state ? onLabel : offLabel; b.classList.toggle('on', state); }
      b.addEventListener('click', function () { state = !state; paint(); if (o.onchange) o.onchange(state); });
      seg.appendChild(b);
      d.appendChild(seg);
      paint();
      return { get value() { return state; }, set: function (v) { state = !!v; paint(); } };
    },
    // حقل نص قصير.
    text: function (panel, o) {
      var d = ctl(panel, LAB.pick(o.label));
      var inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'search';
      inp.style.width = '100%';
      inp.value = o.value || '';
      inp.maxLength = o.maxLength || 24;
      inp.addEventListener('input', function () { if (o.oninput) o.oninput(inp.value); });
      d.appendChild(inp);
      return { el: inp, get value() { return inp.value; }, set: function (v) { inp.value = v; } };
    },
    // زر تنفيذ فعل. يُعيد مقبضًا لتغيير النص لاحقًا.
    button: function (panel, o) {
      var d = document.createElement('div');
      d.className = 'ctl';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = LAB.pick(o.label);
      b.addEventListener('click', function () { if (o.onclick) o.onclick(b); });
      d.appendChild(b);
      panel.appendChild(d);
      return { el: b, setLabel: function (html) { b.innerHTML = html; } };
    },
    // صندوق قراءة حيّ داخل لوحة التحكم: نص يُحدَّث من المحطة (مثل: قيمة التعويض).
    note: function (panel, html) {
      var d = document.createElement('div');
      d.className = 'note';
      d.innerHTML = html || '';
      panel.appendChild(d);
      return { el: d, set: function (h) { d.innerHTML = h; } };
    }
  };
  LAB.ui = ui;

  /* ---------------- stage ---------------- */
  // لوحة الرسم: canvas بعرض الحاوية، وارتفاع = العرض × النسبة، ودقة مضاعفة
  // على شاشات retina، وإعادة رسم عند تغيّر الحجم.
  function makeStage(host, o) {
    o = o || {};
    var cv = document.createElement('canvas');
    cv.className = 'cv';
    host.appendChild(cv);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0;
    var ratio = o.ratio || 0.58;
    var api = {
      ctx: ctx, canvas: cv,
      get w() { return W; }, get h() { return H; },
      fit: fit, redraw: fit,
      // المحطة تسجّل دالة الرسم هنا حتى يُعاد الرسم تلقائيًا بعد أي تغيير في
      // مقاس اللوحة (تغيير حجم النافذة أو أول قياس بعد تحميل الصفحة).
      paint: function (fn) { api._paint = fn; }
    };
    function fit() {
      var r = host.getBoundingClientRect();
      W = Math.max(300, Math.round(r.width));
      H = Math.max(180, Math.round(W * ratio));
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      cv.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (api._paint) { try { api._paint(); } catch (e) { console.error(e); } }
      if (o.onResize) o.onResize(W, H);
      if (o.onDraw) o.onDraw(ctx, W, H);
    }
    var ro = new ResizeObserver(function () { fit(); });
    ro.observe(host);
    stageRefs.push(function () { ro.disconnect(); });
    fit();
    return api;
  }

  // بطاقة رقم واحدة (metric): عنوان + قيمة + وحدة. القيمة تُغلَّف بـ LRI/PDI
  // حتى تظهر الأرقام والوحدات بترتيب صحيح داخل واجهة RTL.
  function makeMetric(host, o) {
    var tile = document.createElement('div');
    tile.className = 'metric';
    tile.innerHTML = '<div class="m-val"><span class="m-num">—</span><span class="m-unit"></span></div><div class="m-lab"></div>';
    host.appendChild(tile);
    var numEl = tile.querySelector('.m-num');
    var unitEl = tile.querySelector('.m-unit');
    tile.querySelector('.m-lab').textContent = LAB.pick(o.label);
    if (o.unit) unitEl.textContent = LAB.pick(o.unit);
    return {
      el: tile,
      set: function (v, unit) { numEl.textContent = '\u2066' + v + '\u2069'; if (unit != null) unitEl.textContent = unit; },
      tone: function (color) { numEl.style.color = color || ''; }
    };
  }

  /* ---------------- maths helpers ---------------- */

  // خطوة «لطيفة» للشبكة: 1 أو 2 أو 5 مضروبة في قوة عشرة.
  LAB.niceStep = function (range, target) {
    var raw = Math.abs(range) / (target || 6);
    if (!raw || !isFinite(raw)) return 1;
    var p = Math.pow(10, Math.floor(Math.log10(raw)));
    var n = raw / p;
    var m = n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10;
    return m * p;
  };

  // شبكة إحداثيات: تحوّل إحداثيات رياضية (x,y) إلى بكسل والعكس،
  // وترسم الشبكة والمحاور والعلامات. كل محطة رسم تستخدمها.
  LAB.grid = function (st, o) {
    o = o || {};
    var g = {
      st: st, o: o,
      xmin: o.xmin == null ? -5 : o.xmin, xmax: o.xmax == null ? 5 : o.xmax,
      ymin: o.ymin == null ? -3 : o.ymin, ymax: o.ymax == null ? 3 : o.ymax
    };
    var pad = o.pad || { l: 44, r: 18, t: 16, b: 32 };
    g.box = function () { return { x0: pad.l, y0: pad.t, x1: st.w - pad.r, y1: st.h - pad.b }; };
    g.X = function (x) { var b = g.box(); return b.x0 + (x - g.xmin) / (g.xmax - g.xmin) * (b.x1 - b.x0); };
    g.Y = function (y) { var b = g.box(); return b.y1 - (y - g.ymin) / (g.ymax - g.ymin) * (b.y1 - b.y0); };
    g.ix = function (px) { var b = g.box(); return g.xmin + (px - b.x0) / (b.x1 - b.x0) * (g.xmax - g.xmin); };
    g.iy = function (py) { var b = g.box(); return g.ymin + (b.y1 - py) / (b.y1 - b.y0) * (g.ymax - g.ymin); };
    g.unitX = function () { var b = g.box(); return (b.x1 - b.x0) / (g.xmax - g.xmin); };
    g.unitY = function () { var b = g.box(); return (b.y1 - b.y0) / (g.ymax - g.ymin); };
    g.clear = function (bg) {
      var ctx = st.ctx;
      ctx.clearRect(0, 0, st.w, st.h);
      if (bg !== false) {
        var grd = ctx.createLinearGradient(0, 0, 0, st.h);
        grd.addColorStop(0, o.bgTop || '#060c16'); grd.addColorStop(1, o.bgBottom || '#03060c');
        ctx.fillStyle = grd; ctx.fillRect(0, 0, st.w, st.h);
      }
    };
    // المحاور والشبكة. o.grid = false يخفي الشبكة، o.labels = false يخفي الأرقام.
    g.axes = function (opt) {
      opt = opt || {};
      var ctx = st.ctx, b = g.box();
      var sx = opt.stepX || LAB.niceStep(g.xmax - g.xmin, opt.ticks || 6);
      var sy = opt.stepY || LAB.niceStep(g.ymax - g.ymin, opt.ticksY || 5);
      ctx.save();
      ctx.lineWidth = 1;
      if (opt.grid !== false) {
        ctx.strokeStyle = opt.gridColor || 'rgba(120,160,200,0.13)';
        var x, y;
        for (x = Math.ceil(g.xmin / sx) * sx; x <= g.xmax + 1e-9; x += sx) {
          var px = g.X(x);
          ctx.beginPath(); ctx.moveTo(px, b.y0); ctx.lineTo(px, b.y1); ctx.stroke();
        }
        for (y = Math.ceil(g.ymin / sy) * sy; y <= g.ymax + 1e-9; y += sy) {
          var py = g.Y(y);
          ctx.beginPath(); ctx.moveTo(b.x0, py); ctx.lineTo(b.x1, py); ctx.stroke();
        }
      }
      // المحاور نفسها أغمق وأسمك.
      ctx.strokeStyle = opt.axisColor || 'rgba(150,185,220,0.55)';
      ctx.lineWidth = 1.4;
      if (g.ymin <= 0 && g.ymax >= 0) {
        var y0 = g.Y(0);
        ctx.beginPath(); ctx.moveTo(b.x0, y0); ctx.lineTo(b.x1, y0); ctx.stroke();
      }
      if (g.xmin <= 0 && g.xmax >= 0) {
        var x0 = g.X(0);
        ctx.beginPath(); ctx.moveTo(x0, b.y0); ctx.lineTo(x0, b.y1); ctx.stroke();
      }
      if (opt.labels !== false) {
        ctx.fillStyle = 'rgba(147,166,192,0.85)';
        ctx.direction = 'ltr';
        ctx.font = '11px ui-monospace,Menlo,Consolas,monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        for (x = Math.ceil(g.xmin / sx) * sx; x <= g.xmax + 1e-9; x += sx) {
          if (Math.abs(x) < 1e-9) continue;
          ctx.fillText('\u2066' + String(+x.toFixed(4)) + '\u2069', g.X(x), (g.ymin <= 0 && g.ymax >= 0 ? g.Y(0) : b.y1) + 4);
        }
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        for (y = Math.ceil(g.ymin / sy) * sy; y <= g.ymax + 1e-9; y += sy) {
          if (Math.abs(y) < 1e-9) continue;
          ctx.fillText('\u2066' + String(+y.toFixed(4)) + '\u2069', (g.xmin <= 0 && g.xmax >= 0 ? g.X(0) : b.x0) - 6, g.Y(y));
        }
      }
      ctx.restore();
    };
    return g;
  };

  // رسم دالة y = f(x) على الشبكة. تُقطع عند القيم غير المعرّفة أو اللانهائية
  // (فرع آخر من المنحنى) بدلًا من وصلها بخط كاذب.
  LAB.curve = function (g, f, opt) {
    opt = opt || {};
    var ctx = g.st.ctx, n = opt.n || 700;
    var b = g.box();
    ctx.save();
    ctx.beginPath();
    ctx.rect(b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0);
    ctx.clip();
    ctx.beginPath();
    var started = false;
    for (var i = 0; i <= n; i++) {
      var x = g.xmin + (g.xmax - g.xmin) * i / n;
      var y = f(x);
      if (y == null || !isFinite(y)) { started = false; continue; }
      var py = g.Y(y);
      if (py < b.y0 - 4000 || py > b.y1 + 4000) { started = false; continue; }
      var px = g.X(x);
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = opt.color || '#37d6c2';
    ctx.lineWidth = opt.width || 2.4;
    ctx.lineJoin = 'round';
    if (opt.dash) ctx.setLineDash(opt.dash);
    ctx.stroke();
    ctx.restore();
  };

  // رسم منطقة تحت المنحنى بين a و b (للتكاملات والاحتمالات والمساحات).
  LAB.area = function (g, f, a, b, opt) {
    opt = opt || {};
    var ctx = g.st.ctx, n = opt.n || 260, box = g.box();
    ctx.save();
    ctx.beginPath();
    ctx.rect(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
    ctx.clip();
    ctx.beginPath();
    ctx.moveTo(g.X(a), g.Y(0));
    for (var i = 0; i <= n; i++) {
      var x = a + (b - a) * i / n;
      var y = f(x);
      if (!isFinite(y)) y = 0;
      ctx.lineTo(g.X(x), g.Y(y));
    }
    ctx.lineTo(g.X(b), g.Y(0));
    ctx.closePath();
    ctx.fillStyle = opt.color || 'rgba(55,214,194,0.20)';
    ctx.fill();
    ctx.restore();
  };

  // جذور f على [a,b] عدديًا: مسح ثم تنصيف. تُستخدم لإظهار تقاطعات المحور.
  LAB.roots = function (f, a, b, n) {
    n = n || 600;
    var out = [], prevX = a, prevY = f(a);
    for (var i = 1; i <= n; i++) {
      var x = a + (b - a) * i / n, y = f(x);
      if (isFinite(prevY) && isFinite(y)) {
        if (Math.abs(prevY) < 1e-12) out.push(prevX);
        else if (prevY * y < 0) {
          var lo = prevX, hi = x, flo = prevY;
          for (var k = 0; k < 60; k++) {
            var mid = (lo + hi) / 2, fm = f(mid);
            if (flo * fm <= 0) hi = mid; else { lo = mid; flo = fm; }
          }
          out.push((lo + hi) / 2);
        }
      }
      prevX = x; prevY = y;
    }
    // إزالة الجذور المتكررة القريبة جدًا.
    var uniq = [];
    out.forEach(function (r) { if (!uniq.some(function (q) { return Math.abs(q - r) < 1e-4; })) uniq.push(r); });
    return uniq;
  };

  // القيم الصغرى/العظمى على [a,b]: تغيّر إشارة المشتقة العددية ثم تنصيف.
  LAB.extrema = function (f, a, b, n) {
    n = n || 900;
    var h = (b - a) / 1e5, out = [];
    function d(x) { return (f(x + h) - f(x - h)) / (2 * h); }
    var prevX = a, prevD = d(a);
    for (var i = 1; i <= n; i++) {
      var x = a + (b - a) * i / n, dd = d(x);
      if (isFinite(prevD) && isFinite(dd) && prevD * dd < 0) {
        var lo = prevX, hi = x, dlo = prevD;
        for (var k = 0; k < 60; k++) {
          var mid = (lo + hi) / 2, dm = d(mid);
          if (dlo * dm <= 0) hi = mid; else { lo = mid; dlo = dm; }
        }
        var xr = (lo + hi) / 2;
        out.push({ x: xr, y: f(xr), kind: dd > 0 ? 'min' : 'max' });
      }
      prevX = x; prevD = dd;
    }
    return out;
  };

  // سحب بالماوس أو الإصبع على اللوحة. المحطة تعطي قائمة المقابض الحالية
  // (مراكزها بالبكسل) وتردّ على onDown/onMove/onUp بمعرّف المقبض.
  LAB.drag = function (st, o) {
    var cv = st.canvas, cur = null;
    function loc(e) {
      var r = cv.getBoundingClientRect();
      return { x: (e.clientX - r.left) * (st.w / r.width), y: (e.clientY - r.top) * (st.h / r.height) };
    }
    function find(p) {
      var hs = o.handles ? o.handles() : [], best = null, bd = 1e9;
      for (var i = 0; i < hs.length; i++) {
        var d = Math.hypot(hs[i].x - p.x, hs[i].y - p.y);
        if (d <= (hs[i].r || 22) && d < bd) { bd = d; best = hs[i]; }
      }
      return best;
    }
    function down(e) {
      var p = loc(e), h = find(p);
      if (!h) { if (o.onMiss) o.onMiss(p); return; }
      cur = h.id;
      try { cv.setPointerCapture(e.pointerId); } catch (err) {}
      cv.style.cursor = 'grabbing';
      if (o.onDown) o.onDown(h.id, p);
      e.preventDefault();
    }
    function move(e) {
      var p = loc(e);
      if (cur == null) {
        cv.style.cursor = find(p) ? 'grab' : (o.cursor || 'default');
        if (o.onHover) o.onHover(p);
        return;
      }
      if (o.onMove) o.onMove(cur, p);
      e.preventDefault();
    }
    function up(e) {
      if (cur == null) return;
      var id = cur; cur = null;
      cv.style.cursor = 'grab';
      if (o.onUp) o.onUp(id, loc(e));
    }
    cv.addEventListener('pointerdown', down);
    cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cleanupFns.push(function () {
      cv.removeEventListener('pointerdown', down);
      cv.removeEventListener('pointermove', move);
      cv.removeEventListener('pointerup', up);
      cv.removeEventListener('pointercancel', up);
    });
    return { get active() { return cur; } };
  };

  // سهم متجه من (x1,y1) إلى (x2,y2) مع رأس.
  LAB.arrow = function (ctx, x1, y1, x2, y2, o) {
    o = o || {};
    var col = o.color || '#37d6c2', w = o.width || 2.2, head = o.head || 9;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(ang - 0.42), y2 - head * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - head * Math.cos(ang + 0.42), y2 - head * Math.sin(ang + 0.42));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  };

  // نص على اللوحة. العربية تُرسم كما هي، والأرقام/التعبيرات تُرسم منفصلة
  // باتجاه LTR حتى لا يختلط ترتيبها مع الجملة العربية.
  LAB.label = function (ctx, s, x, y, o) {
    o = o || {};
    ctx.save();
    // اتجاه الرسم LTR دائمًا: النصوص العربية تُشكَّل تلقائيًا، لكن التعبيرات
    // الرقمية (3/4 = 6/8) كانت تنعكس لأن اللوحة ترث اتجاه الصفحة RTL.
    ctx.direction = 'ltr';
    // أي نص من غير حروف عربية (أرقام وتعبيرات) يُعزل بـ LRI/PDI حتى لا يعيد
    // محرك الاتجاه ترتيب الإشارة السالبة أو الأقواس داخل صفحة RTL.
    if (!/[\u0600-\u06FF]/.test(s)) s = '\u2066' + s + '\u2069';
    var size = o.size || 12;
    ctx.font = (o.weight || '600') + ' ' + size + 'px ' + (o.mono ? 'ui-monospace,Menlo,Consolas,monospace' : '"Noto Kufi Arabic","Segoe UI",system-ui,sans-serif');
    ctx.fillStyle = o.color || '#cfe0f5';
    ctx.textAlign = o.align || 'center';
    ctx.textBaseline = o.baseline || 'middle';
    if (o.bg) {
      var m = ctx.measureText(s);
      var padx = 5, pady = 3;
      var w = m.width + padx * 2, h = size + pady * 2;
      var bx = ctx.textAlign === 'right' ? x - w : ctx.textAlign === 'left' ? x : x - w / 2;
      var by = ctx.textBaseline === 'top' ? y : ctx.textBaseline === 'bottom' ? y - h : y - h / 2;
      ctx.fillStyle = o.bg;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, w, h, 5); else ctx.rect(bx, by, w, h);
      ctx.fill();
      ctx.fillStyle = o.color || '#cfe0f5';
    }
    ctx.fillText(s, x, y);
    ctx.restore();
  };

  // نقطة مع إطار.
  LAB.dot = function (ctx, x, y, o) {
    o = o || {};
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, o.r || 5, 0, Math.PI * 2);
    ctx.fillStyle = o.fill || '#37d6c2'; ctx.fill();
    if (o.ring !== false) { ctx.strokeStyle = o.ring || 'rgba(255,255,255,.75)'; ctx.lineWidth = o.lw || 1.5; ctx.stroke(); }
    ctx.restore();
  };

  // مضلّع مغلق أو مفتوح.
  LAB.poly = function (ctx, pts, o) {
    o = o || {};
    if (!pts.length) return;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    if (o.close !== false) ctx.closePath();
    if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
    if (o.stroke !== false) { ctx.strokeStyle = o.stroke || '#37d6c2'; ctx.lineWidth = o.width || 2; ctx.stroke(); }
    ctx.restore();
  };

  /* ---------------- chrome ---------------- */
  function headerHTML() {
    return '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="brand" href="#/" style="color:inherit"><span class="dot"></span>' +
      '<span><span class="bt">' + LAB.t('مختبر الرياضيات', 'Maths Lab') + '</span>' +
      '<span class="bs">' + LAB.t('١٠٠ محطة · تفاعلية', '100 STATIONS · INTERACTIVE') + '</span></span></a>' +
      '<span class="spacer"></span>' +
      '<div class="langswitch">' +
      '<button data-lang="ar" class="' + (LAB.lang === 'ar' ? 'on' : '') + '">عربي</button>' +
      '<button data-lang="en" class="' + (LAB.lang === 'en' ? 'on' : '') + '">EN</button>' +
      '</div></div></header>';
  }

  var indexFilter = { q: '', cat: '' };

  function cardHTML(s) {
    var c = LAB.cat(s.category);
    return '<a class="fact-card" href="#/s' + s.num + '" data-cat="' + (s.category || '') + '">' +
      '<div class="fc-top"><span class="fc-num">' + (s.num < 10 ? '00' + s.num : s.num < 100 ? '0' + s.num : s.num) + '</span>' +
      '<span class="fc-icon" style="color:' + c.color + ';background:' + c.color + '18;border-color:' + c.color + '38">' + (s.icon || ICON.spark) + '</span></div>' +
      '<h3>' + LAB.pick(s.title) + '</h3>' +
      '<p>' + LAB.pick(s.card) + '</p>' +
      '<span class="go"><span class="dot" style="background:' + c.color + '"></span>' + LAB.pick(c) + ' ' + ICON.next + '</span></a>';
  }

  // الفهرس: يُبنى مرة واحدة عند عرض الصفحة الرئيسية، والفلترة تتحكم في إظهار
  // البطاقات عبر سمة data-cat ونص البحث — بدون أي رسم لمحطة غير مفتوحة.
  function applyFilter() {
    var q = (indexFilter.q || '').trim().toLowerCase();
    var cat = indexFilter.cat || '';
    var shown = 0;
    var cards = app.querySelectorAll('.fact-card');
    for (var i = 0; i < cards.length; i++) {
      var el = cards[i];
      var okCat = !cat || el.getAttribute('data-cat') === cat;
      var okQ = !q || el.getAttribute('data-search').indexOf(q) >= 0;
      var vis = okCat && okQ;
      el.style.display = vis ? '' : 'none';
      if (vis) shown++;
    }
    var counter = document.getElementById('idxCount');
    if (counter) counter.textContent = shown + ' / ' + LAB.stations.length;
    var empty = document.getElementById('idxEmpty');
    if (empty) empty.style.display = shown ? 'none' : '';
  }

  function homeHTML() {
    var list = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; });
    var cards = list.map(function (s) {
      var html = cardHTML(s);
      var search = (LAB.pick(s.title) + ' ' + LAB.pick(s.card) + ' ' + (s.title.en || '') + ' ' + (s.card.en || '')).toLowerCase();
      return html.replace('<a class="fact-card"', '<a data-search="' + search.replace(/"/g, '&quot;') + '" class="fact-card"');
    }).join('');

    var chips = '<button class="chip' + (indexFilter.cat ? '' : ' on') + '" data-cat="">' +
      LAB.t('الكل', 'All') + '</button>' +
      LAB.CATS.map(function (c) {
        return '<button class="chip' + (indexFilter.cat === c.id ? ' on' : '') + '" data-cat="' + c.id + '" style="--c:' + c.color + '">' +
          LAB.pick(c) + '</button>';
      }).join('');

    return '<main class="wrap">' +
      '<section class="hero">' +
      '<span class="kicker">' + LAB.t('١٠٠ محطة · محاكاة تفاعلية', '100 STATIONS · INTERACTIVE') + '</span>' +
      '<h1>' + LAB.t('مئة فكرة رياضية… <em>تلعبها بإيدك</em>', 'A hundred maths ideas… <em>you play with them</em>') + '</h1>' +
      '<p class="lead">' + LAB.t(
        'كل محطة فكرة رياضية بتتحرّك: تسحب حدًّا في معادلة والميزان يفضل متوازن، تقصّ مثلثًا والنسب تفضل ثابتة، تركّب مصفوفة والشكل يتغيّر، ترسم دالة وتشوف جذورها ونقاط تحوّلها. الأرقام كلها محسوبة على الشاشة، مش محفوظة كصورة.',
        'Every station is a maths idea you move: drag a term across an equation and the balance holds, cut a triangle and the ratios stay constant, multiply a matrix and watch the shape shift, plot a function and see its roots and turning points. Every number is computed on screen, never a stored picture.') + '</p>' +
      '</section>' +
      '<section class="idxbar">' +
      '<input id="idxSearch" class="search" type="search" placeholder="' + LAB.t('ابحث في المحطات…', 'Search stations…') + '" value="' + (indexFilter.q || '').replace(/"/g, '&quot;') + '">' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="idxcount" id="idxCount">' + LAB.stations.length + ' / ' + LAB.stations.length + '</div>' +
      '</section>' +
      '<section class="grid">' + cards + '</section>' +
      '<p class="idxempty" id="idxEmpty" style="display:none">' + LAB.t('مفيش محطة بالاسم ده. جرّب كلمة تانية.', 'No station matches that. Try another word.') + '</p>' +
      '<footer class="footer"><div class="cols"><span><b>' + LAB.t('مختبر الرياضيات', 'Maths Lab') + '</b> — ' +
      LAB.t('أداة تدريس، مش بديل عن الكتاب.', 'a teaching tool, not a textbook.') + '</span>' +
      '<span>' + LAB.t('كل الأشكال محسوبة على الشاشة · المبسّط مذكور في سطر المصدر', 'every drawing is computed live · simplifications are named in the source line') + '</span></div></footer>' +
      '</main>';
  }

  function bindIndex() {
    var input = document.getElementById('idxSearch');
    if (input) {
      input.addEventListener('input', function () { indexFilter.q = input.value; applyFilter(); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; indexFilter.q = ''; applyFilter(); } });
    }
    app.querySelectorAll('.chip').forEach(function (b) {
      b.addEventListener('click', function () {
        indexFilter.cat = b.getAttribute('data-cat');
        app.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        applyFilter();
      });
    });
    applyFilter();
  }

  function byNum(n) {
    for (var i = 0; i < LAB.stations.length; i++) if (LAB.stations[i].num === n) return LAB.stations[i];
    return null;
  }

  // بناء صفحة المحطة: الترقيم، العنوان، الجملة العلمية، لوحة الرسم،
  // بطاقات الأرقام، لوحة التحكم، «الخلاصة»، سطر المصدر، وأزرار التنقل.
  function stationHTML(num) {
    var s = byNum(num);
    if (!s) return '';
    var total = LAB.stations.length;
    var rail = LAB.stations.slice().sort(function (a, b) { return a.num - b.num; }).map(function (x) {
      return '<a href="#/s' + x.num + '" class="' + (x.num === num ? 'on' : '') + '" title="' + LAB.pick(x.title) + '">' + x.num + '</a>';
    }).join('');
    var c = LAB.cat(s.category);

    return '<div class="wrap"><nav class="rail">' + rail + '</nav></div>' +
      '<main class="wrap station">' +
      '<div class="eyebrow"><span>' + LAB.t('المحطة', 'STATION') + ' ' + num + ' / ' + total + '</span>' +
      '<span class="pill" style="background:' + c.color + '18;border-color:' + c.color + '55;color:' + c.color + '">' + LAB.pick(c) + '</span>' +
      (s.schematic ? '<span class="pill">' + LAB.t('رسم توضيحي', 'schematic') + '</span>' : '') +
      '<span>' + LAB.pick(s.subtitle || { ar: '', en: '' }) + '</span></div>' +
      '<h1>' + LAB.pick(s.title) + '</h1>' +
      '<p class="fact">' + LAB.pick(s.fact) + '</p>' +
      '<div class="station-grid">' +
      '<section class="card stage-card"><div class="stage"></div>' +
      '<div class="stage-note"><span>' + LAB.t('اسحب النقاط أو حرّك المتغيّر وشوف الشكل بيتغيّر', 'Drag the points or move the control and watch the picture change') + '</span>' +
      '<span class="badge">' + LAB.t('محسوب لحظيًا', 'computed live') + '</span></div>' +
      '<div class="metrics"></div></section>' +
      '<aside class="card controls"><h2>' + LAB.t('لوحة التحكم', 'CONTROLS') + '</h2><div class="panel"></div>' +
      '<div class="hint">' + LAB.pick(s.tryThis || { ar: '', en: '' }) + '</div></aside>' +
      '</div>' +
      '<div class="takeaway"><div class="tk">' + ICON.spark + '</div><div class="tx"></div></div>' +
      '<div class="station-foot">' +
      '<span>' + LAB.t('المرجع', 'Reference') + ': <a href="' + s.source.url + '" target="_blank" rel="noopener">' + s.source.label + '</a></span>' +
      '<span>' + LAB.pick(s.simplified || { ar: 'الرسم مبسّط، والقيم محسوبة بالمعادلات المعروضة', en: 'the drawing is simplified; values are computed from the stated formulas' }) + '</span>' +
      '</div>' +
      '<div class="navrow">' +
      '<button class="navbtn" id="prevBtn"' + (num <= 1 ? ' disabled' : '') + '>' + ICON.back + LAB.t('المحطة السابقة', 'Previous') + '</button>' +
      '<button class="navbtn" id="allBtn">' + ICON.grid + LAB.t('كل المحطات', 'All stations') + '</button>' +
      '<button class="navbtn" id="nextBtn"' + (num >= total ? ' disabled' : '') + '>' + LAB.t('المحطة التالية', 'Next') + ICON.next + '</button>' +
      '</div></main>';
  }

  // تشغيل المحطة: تجهيز كائن api، ثم نداء s.init(api).
  // أي خطأ داخل محطة لا يُسقط التطبيق كله، بل يظهر مكان اللوحة فقط.
  function initStation(num) {
    var s = byNum(num);
    var stageEl = app.querySelector('.stage');
    var panelEl = app.querySelector('.panel');
    var metricsEl = app.querySelector('.metrics');
    var takeEl = app.querySelector('.takeaway .tx');
    var api = {
      t: LAB.t, pick: LAB.pick, fmt: LAB.fmt, num: num, station: s, ui: ui,
      iso: LAB.iso, num_: LAB.num, E: LAB.E, cat: LAB.cat,
      panel: panelEl,
      stage: function (o) { return makeStage(stageEl, o); },
      metric: function (o) { return makeMetric(metricsEl, o); },
      setTakeaway: function (html) { takeEl.innerHTML = html; },
      anim: function (fn) {
        if (rafId) cancelAnimationFrame(rafId);
        var last = 0;
        // حلقة الرسم: requestAnimationFrame مع فرق زمني بالثواني (محدود بـ 0.05)
        // حتى لا تقفز الحركة بعد تجميد التبويب.
        function step(ts) {
          var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0.016;
          last = ts;
          try { fn(dt, ts / 1000); } catch (e) { console.error(e); cancelAnimationFrame(rafId); return; }
          rafId = requestAnimationFrame(step);
        }
        rafId = requestAnimationFrame(step);
      },
      onCleanup: function (fn) { cleanupFns.push(fn); }
    };
    try {
      s.init(api);
    } catch (err) {
      console.error('station init failed', err);
      stageEl.innerHTML = '<div style="padding:32px;color:#ef6472;font-size:14px">' +
        LAB.t('المحطة لم تُحمّل. افتح الـ console.', 'Station failed to load. Check the console.') + '</div>';
    }
  }

  // التوجيه: يقرأ العنوان (#/s3)، يعيد بناء الصفحة، يضبط اتجاه المستند،
  // ويربط أزرار اللغة والتنقل.
  function render() {
    stopAll();
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    var num = m ? Number(m[1]) : 0;
    document.documentElement.lang = LAB.lang;
    document.documentElement.dir = LAB.lang === 'ar' ? 'rtl' : 'ltr';
    app.innerHTML = headerHTML() + (num ? stationHTML(num) : homeHTML());

    app.querySelectorAll('.langswitch button').forEach(function (b) {
      b.addEventListener('click', function () {
        var l = b.getAttribute('data-lang');
        if (l === LAB.lang) return;
        LAB.lang = l;
        try { localStorage.setItem(LS_LANG, l); } catch (e) {}
        render();
      });
    });

    if (num) {
      var s = byNum(num);
      document.title = (s ? LAB.pick(s.title) : '') + ' · ' + LAB.t('مختبر الرياضيات', 'Maths Lab');
      initStation(num);
      var railEl = app.querySelector('.rail');
      var onEl = app.querySelector('.rail a.on');
      if (railEl && onEl) { try { onEl.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch (e) {} }
      var prev = document.getElementById('prevBtn');
      var next = document.getElementById('nextBtn');
      var all = document.getElementById('allBtn');
      if (prev) prev.addEventListener('click', function () { location.hash = '#/s' + (num - 1); });
      if (next) next.addEventListener('click', function () { location.hash = '#/s' + (num + 1); });
      if (all) all.addEventListener('click', function () { location.hash = '#/'; });
    } else {
      document.title = LAB.t('مختبر الرياضيات', 'Maths Lab');
      bindIndex();
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  // اختصار لوحة المفاتيح: سهم يمين/شمال للتنقل، مع تجاهله أثناء الكتابة.
  window.addEventListener('keydown', function (e) {
    var m = /^#\/s(\d+)$/.exec(location.hash || '');
    if (!m) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    var n = Number(m[1]);
    if (e.key === 'ArrowRight' && n < LAB.stations.length) location.hash = '#/s' + (n + 1);
    if (e.key === 'ArrowLeft' && n > 1) location.hash = '#/s' + (n - 1);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
  else render();
})();
