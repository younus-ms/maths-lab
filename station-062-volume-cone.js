LAB.define({
  id: 'volume-cone', num: 62, category: 'solids',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4l7 15H5z"/><ellipse cx="12" cy="19" rx="7" ry="2.2"/></svg>',
  title: { ar: 'المخروط والكرة: ثلث وأربعة أثلاث', en: 'Cone and sphere: a third, and four thirds' },
  subtitle: { ar: '1/3 من الأسطوانة، 4/3 من المكعب', en: '⅓ of a cylinder, 4/3 of a cube' },
  card: {
    ar: 'املأ الأسطوانة بالمخروط أو الكرة. النسب ثابتة مهما كبّرت — ' + LAB.E('1/3') + ' و' + LAB.E('2/3') + '.',
    en: 'Fill the cylinder with the cone or the sphere. The ratios never change with size: ' + LAB.E('1/3') + ' and ' + LAB.E('2/3') + '.'
  },
  fact: {
    ar: 'حجم المخروط = ' + LAB.E('⅓ πr²h') + ' وحجم الكرة = ' + LAB.E('4/3 πr³') + '، وحجم الأسطوانة ' + LAB.E('πr²h') + '. فالمخروط بالضبط ثلث الأسطوانة اللي بنفس القاعدة والارتفاع، والكرة اللي نصف قطرها ' + LAB.E('r') + ' بتساوي ثلثي الأسطوانة اللي ارتفاعها ' + LAB.E('2r') + '. النسب دي أثبتها أرخميدس، ولسه بتستخدم في كل حساب حجم حقيقي.',
    en: 'A cone holds ' + LAB.E('⅓ πr²h') + ', a sphere ' + LAB.E('4/3 πr³') + ', and a cylinder ' + LAB.E('πr²h') + '. The cone is exactly one third of the cylinder with the same base and height, and a sphere of radius ' + LAB.E('r') + ' is two thirds of the cylinder of height ' + LAB.E('2r') + '. Archimedes proved these ratios, and every real volume calculation still uses them.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> كبّر نصف القطر — المخروط بيفضل ' + LAB.E('1/3') + ' من الأسطوانة بالظبط، والكرة ' + LAB.E('2/3') + '.',
    en: '<b>Try this:</b> raise the radius: the cone stays exactly ' + LAB.E('1/3') + ' of the cylinder and the sphere ' + LAB.E('2/3') + '.'
  },
  schematic: false,
  source: { label: 'Cone and sphere volume; Archimedes', url: 'https://en.wikipedia.org/wiki/Sphere' },

  init: function (api) {
    var st = api.stage({ ratio: 0.62 });
    var r = 1.4, h = 3;
    var handles = [];

    var mV = api.metric({ label: { ar: 'المخروط', en: 'Cone' } });
    var mS = api.metric({ label: { ar: 'الكرة', en: 'Sphere' } });
    var mC = api.metric({ label: { ar: 'الأسطوانة', en: 'Cylinder' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'نصف القطر r', en: 'Radius r' }, min: 0.5, max: 2.5, step: 0.1, value: r,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { r = v; draw(); say(); }
    });
    api.ui.slider(api.panel, {
      label: { ar: 'الارتفاع h', en: 'Height h' }, min: 1, max: 5, step: 0.5, value: h,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { h = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, hh = st.h;
      ctx.clearRect(0, 0, w, hh);
      var bg = ctx.createLinearGradient(0, 0, 0, hh);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, hh);

      var unit = Math.min((w * 0.2) / 2.6, (hh * 0.5) / 5);
      var baseY = hh * 0.82;
      var cx1 = w * 0.22, cx2 = w * 0.5, cx3 = w * 0.78;

      // الأسطوانة (مرجع)
      ctx.save();
      ctx.fillStyle = 'rgba(147,166,192,0.12)';
      ctx.strokeStyle = 'rgba(147,166,192,0.6)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.rect(cx3 - r * unit, baseY - h * unit, 2 * r * unit, h * unit);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx3, baseY - h * unit, r * unit, r * unit * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      LAB.label(ctx, api.t('الأسطوانة', 'cylinder'), cx3, baseY + 22, { size: 11, color: '#93a6c0' });

      // المخروط
      ctx.save();
      ctx.fillStyle = 'rgba(55,214,194,0.25)';
      ctx.strokeStyle = 'rgba(55,214,194,0.95)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx1, baseY - h * unit);
      ctx.lineTo(cx1 + r * unit, baseY);
      ctx.lineTo(cx1 - r * unit, baseY);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, api.t('المخروط', 'cone'), cx1, baseY + 22, { size: 11, color: '#37d6c2' });
      LAB.label(ctx, '⅓', cx1, baseY - h * unit / 2, { size: 16, color: '#37d6c2', mono: true, weight: '800' });

      // الكرة
      ctx.save();
      ctx.fillStyle = 'rgba(247,178,63,0.22)';
      ctx.strokeStyle = 'rgba(247,178,63,0.95)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(cx2, baseY - r * unit, r * unit, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
      LAB.label(ctx, api.t('الكرة', 'sphere'), cx2, baseY + 22, { size: 11, color: '#f7b23f' });
      LAB.label(ctx, '⅔', cx2, baseY - r * unit, { size: 16, color: '#f7b23f', mono: true, weight: '800' });

      var cyl = Math.PI * r * r * h;
      var cone = cyl / 3;
      var sph = 4 / 3 * Math.PI * r * r * r;
      LAB.label(ctx, 'πr²h = ' + cyl.toFixed(3) + '   ·   cone = ' + cone.toFixed(3) + '   ·   sphere = ' + sph.toFixed(3),
        w / 2, hh - 18, { size: 12, color: '#eaf1fa', mono: true });

      mV.set(cone.toFixed(3)); mS.set(sph.toFixed(3)); mC.set(cyl.toFixed(3));
      note.set(api.t(
        'المخروط = ' + LAB.E('1/3') + ' الأسطوانة = ' + LAB.E(cone.toFixed(3)),
        'Cone = ' + LAB.E('1/3') + ' of the cylinder = ' + LAB.E(cone.toFixed(3))
      ));
    }

    function say() {
      var cyl = Math.PI * r * r * h;
      api.setTakeaway(api.t(
        'نصف القطر ' + LAB.E(r.toFixed(1)) + ' والارتفاع ' + LAB.E(h.toFixed(1)) + ': الأسطوانة ' + LAB.E(cyl.toFixed(2)) + '، المخروط ' + LAB.E((cyl / 3).toFixed(2)) + ' (الثلث بالظبط)، والكرة ' + LAB.E((4 / 3 * Math.PI * Math.pow(r, 3)).toFixed(2)) + '. النسب ثابتة مهما كبّرت.',
        'Radius ' + LAB.E(r.toFixed(1)) + ' and height ' + LAB.E(h.toFixed(1)) + ': cylinder ' + LAB.E(cyl.toFixed(2)) + ', cone ' + LAB.E((cyl / 3).toFixed(2)) + ' (exactly a third), sphere ' + LAB.E((4 / 3 * Math.PI * Math.pow(r, 3)).toFixed(2)) + '. The ratios hold at any size.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
