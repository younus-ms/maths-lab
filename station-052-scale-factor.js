LAB.define({
  id: 'scale-factor', num: 52, category: 'pythagoras',
  icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="10" width="6" height="6"/><rect x="12" y="4" width="9" height="12"/></svg>',
  title: { ar: 'معامل التكبير: الطول ×k، المساحة ×k²، الحجم ×k³', en: 'Scale factor: length ×k, area ×k², volume ×k³' },
  subtitle: { ar: 'ليه الحيوانات الكبيرة أبطأ', en: 'Why big animals are slower' },
  card: {
    ar: 'كبّر المكعب. الطول بيتضاعف ببساطة، لكن المساحة والحجم بيكبروا أسرع بكتير — وده مش تفصيلة، ده قانون.',
    en: 'Scale the cube. Length doubles simply; area and volume grow much faster. That is not a detail, it is a law.'
  },
  fact: {
    ar: 'لو كبّرت شكلًا بمعامل ' + LAB.E('k') + ': الأطوال بتتضرب في ' + LAB.E('k') + '، والمساحات في ' + LAB.E('k²') + '، والحجوم في ' + LAB.E('k³') + '. فمضاعفة الحجم محتاجة أطوالًا أكبر بـ' + LAB.E('1.26') + ' مرة (' + LAB.E('∛2') + ') ومساحة أكبر بـ' + LAB.E('1.59') + '. وده اللي بيفسّر إن الحيوان الكبير بيولّد حرارة أقل نسبيًا ويفقدها أبطأ، وإن المكعب الكبير بيبرد أبطأ.',
    en: 'Scaling a shape by ' + LAB.E('k') + ' multiplies lengths by ' + LAB.E('k') + ', areas by ' + LAB.E('k²') + ' and volumes by ' + LAB.E('k³') + '. Doubling the volume needs lengths ' + LAB.E('1.26') + ' times larger (' + LAB.E('∛2') + ') and area ' + LAB.E('1.59') + ' times larger. That is why a large animal generates relatively less heat and loses it more slowly, and why a big cube cools more slowly.'
  },
  tryThis: {
    ar: '<b>جرّب:</b> خلّي k = ' + LAB.E('2') + ': الطول ×' + LAB.E('2') + '، المساحة ×' + LAB.E('4') + '، الحجم ×' + LAB.E('8') + '.',
    en: '<b>Try this:</b> set k = ' + LAB.E('2') + ': length ×' + LAB.E('2') + ', area ×' + LAB.E('4') + ', volume ×' + LAB.E('8') + '.'
  },
  schematic: false,
  source: { label: 'Scaling; square–cube law', url: 'https://en.wikipedia.org/wiki/Square%E2%80%93cube_law' },

  init: function (api) {
    var st = api.stage({ ratio: 0.52 });
    var k = 1;
    var handles = [];

    var mL = api.metric({ label: { ar: 'الطول', en: 'Length' } });
    var mA = api.metric({ label: { ar: 'المساحة', en: 'Area' } });
    var mV = api.metric({ label: { ar: 'الحجم', en: 'Volume' } });
    var note = api.ui.note(api.panel, '');

    api.ui.slider(api.panel, {
      label: { ar: 'معامل التكبير k', en: 'Scale k' }, min: 0.5, max: 2.5, step: 0.1, value: k,
      format: function (v) { return LAB.iso(v.toFixed(1)); }, oninput: function (v) { k = v; draw(); say(); }
    });

    function draw() {
      var ctx = st.ctx, w = st.w, h = st.h;
      ctx.clearRect(0, 0, w, h);
      var bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#060c16'); bg.addColorStop(1, '#03060c');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

      // ثلاثة أشرطة: طول، مساحة، حجم — بمقياس نسبي
      var items = [
        { label: api.t('الطول', 'length'), v: k, max: 2.5, color: 'rgba(55,214,194,0.6)' },
        { label: api.t('المساحة', 'area'), v: k * k, max: 6.25, color: 'rgba(247,178,63,0.6)' },
        { label: api.t('الحجم', 'volume'), v: k * k * k, max: 15.6, color: 'rgba(239,100,114,0.6)' }
      ];
      var x0 = 110, x1 = w - 60;
      items.forEach(function (it, i) {
        var y = h * (0.22 + i * 0.24);
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x0, y, Math.max(2, (it.v / it.max) * (x1 - x0)), 30, 8);
        else ctx.rect(x0, y, Math.max(2, (it.v / it.max) * (x1 - x0)), 30);
        ctx.fillStyle = it.color; ctx.fill();
        ctx.restore();
        LAB.label(ctx, it.label, x0 - 12, y + 15, { size: 12, color: '#93a6c0', align: 'right' });
        LAB.label(ctx, '×' + (+it.v.toFixed(2)), x0 + (it.v / it.max) * (x1 - x0) + 14, y + 15, {
          size: 13, color: '#eaf1fa', mono: true, align: 'left', weight: '800'
        });
      });

      LAB.label(ctx, api.t('كل شريط بنسبة إلى قيمته عند k = 1', 'each bar relative to its value at k = 1'),
        w / 2, h - 20, { size: 11.5, color: '#6b7f99' });

      mL.set('×' + (+k.toFixed(2)));
      mA.set('×' + (+(k * k).toFixed(2)));
      mV.set('×' + (+(k * k * k).toFixed(2)));
      note.set(api.t(
        'k = ' + LAB.E(k.toFixed(1)) + ' ← ' + LAB.E('k² = ' + (k * k).toFixed(2)) + ' و' + LAB.E('k³ = ' + (k * k * k).toFixed(2)),
        'k = ' + LAB.E(k.toFixed(1)) + ' → ' + LAB.E('k² = ' + (k * k).toFixed(2)) + ' and ' + LAB.E('k³ = ' + (k * k * k).toFixed(2))
      ));
    }

    function say() {
      api.setTakeaway(api.t(
        'معامل ' + LAB.E(k.toFixed(1)) + ': الطول ×' + LAB.E((+k.toFixed(2)).toString()) + '، المساحة ×' + LAB.E((+(k * k).toFixed(2)).toString()) + '، الحجم ×' + LAB.E((+(k * k * k).toFixed(2)).toString()) + '. الحجم بيكبر بأسرع — ولذلك الكائن الكبير بيحتاج بنية مختلفة مش مجرد نسخة أكبر.',
        'Factor ' + LAB.E(k.toFixed(1)) + ': length ×' + LAB.E((+k.toFixed(2)).toString()) + ', area ×' + LAB.E((+(k * k).toFixed(2)).toString()) + ', volume ×' + LAB.E((+(k * k * k).toFixed(2)).toString()) + '. Volume runs away fastest, which is why a large creature needs a different structure, not just a bigger copy.'
      ));
    }

    st.paint(draw);
    draw(); say();
  }
});
