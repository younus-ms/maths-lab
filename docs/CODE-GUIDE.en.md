# Code guide — Maths Lab

This guide explains every part of the project: what each file does, how to add a station, and the rules
every station follows. The code is plain JavaScript with no external library.

---

## 1. Files

| File | Purpose |
|---|---|
| `template.html` | The single-page template. Three placeholders — `/*{{STYLES}}*/`, `/*{{CORE}}*/`, `/*{{STATIONS}}*/` — are replaced at build time. No external links at all. |
| `styles.css` | All styling: header, index, station page, metric tiles, control panel, plus the maths extras (`.expr`). |
| `core.js` | The engine: station registry, language, routing, controls, the drawing stage, and the shared maths helpers. |
| `station-NNN-*.js` | One station per file. Each calls `LAB.define({...})` once at load. |
| `build.mjs` | Reads the files and merges them into `Maths-Lab.html`. Stations load in alphabetical order, which is why file numbers are zero-padded (`001`…`100`). |
| `docs/` | This guide, the Arabic version, and `STATE.md`. |

Build:

```bash
node build.mjs      # stations: 100 | built: … KB
```

---

## 2. Page lifecycle

1. `core.js` loads first and defines `window.LAB` and `LAB.define`.
2. Each station file registers itself in `LAB.stations`.
3. `render()` reads the hash: `#/` is the index, `#/s12` is station 12.
4. On a station page `initStation(num)` builds the `api` object and calls `s.init(api)`.
5. The station creates its stage and controls, then calls `draw()` once.
6. Any hash change re-runs `render()`; `stopAll()` cancels the animation frame and removes listeners
   before the next page is built.

---

## 3. Registering a station

```js
LAB.define({
  id: 'place-value',
  num: 1,                   // the station number sets its position everywhere
  category: 'numbers',      // one of LAB.CATS
  icon: '<svg …>',          // inline SVG, no external file
  title:  { ar: '…', en: '…' },
  subtitle:{ ar: '…', en: '…' },
  card:   { ar: '…', en: '…' },   // short line in the index
  fact:   { ar: '…', en: '…' },   // the scientific sentence at the top
  tryThis:{ ar: '…', en: '…' },   // "try this" in the control panel
  simplified: { ar: '…', en: '…' }, // optional: what the drawing simplifies
  schematic: false,
  source: { label: '…', url: 'https://…' },
  init: function (api) { … }
});
```

### The `api` object

| Member | Purpose |
|---|---|
| `api.stage({ratio})` | Creates the canvas. `ratio` = height ÷ width. Returns `{ctx, canvas, w, h, paint(fn), redraw()}`. |
| `stage.paint(fn)` | Registers the draw function. The engine re-runs it after any change in stage size — without it the stage stays blank after the first resize. |
| `api.metric({label, unit})` | A number tile. `set(value, unit?)` updates it, `tone(color)` colours it. |
| `api.ui.slider / segmented / toggle / button / text / note` | Control-panel widgets. `note` is a live readout updated with `set(html)`. |
| `api.setTakeaway(html)` | The takeaway line under the station. |
| `api.anim(fn)` | Animation loop (`fn(dt, t)`). |
| `api.onCleanup(fn)` | Runs when leaving the station (for extra listeners). |
| `api.t(ar, en)` / `api.pick({ar, en})` | Language selection. |

---

## 4. Shared maths helpers (`core.js`)

| Function | Purpose |
|---|---|
| `LAB.grid(st, {xmin, xmax, ymin, ymax, pad})` | Coordinate plane. `g.X(x)` / `g.Y(y)` map maths to pixels, `g.ix(px)` / `g.iy(py)` map back, `g.axes()` draws grid and axes, `g.clear()` fills the background. |
| `LAB.curve(g, f, {color, width, n})` | Plots `y = f(x)`, breaking the line at undefined values instead of joining two branches with a false straight line. |
| `LAB.area(g, f, a, b, {color})` | Shades the area under the curve between a and b. |
| `LAB.roots(f, a, b)` | Numeric roots: sign-change scan then 60 bisection steps. |
| `LAB.extrema(f, a, b)` | Turning points from numeric derivative sign changes, refined by bisection. Returns `[{x, y, kind}]`. |
| `LAB.drag(st, {handles, onDown, onMove, onUp, onMiss, onHover})` | Mouse and touch dragging. `handles()` returns `[{id, x, y, r}]` in pixels; `onMiss` handles clicks on empty space (used for tapping tokens). |
| `LAB.arrow(ctx, x1, y1, x2, y2, {color})` | Arrow with a head. |
| `LAB.label(ctx, s, x, y, {size, color, align, mono, bg})` | Canvas text with automatic directional isolation for non-Arabic strings. |
| `LAB.dot(ctx, x, y, {r, fill})` | Dot with a ring — the drag handles. |
| `LAB.poly(ctx, pts, {fill, stroke})` | Polygon. |
| `LAB.nice(v, maxDec)` | Trims trailing zeros (36.00 → 36). |
| `LAB.E(s)` | A maths expression inside HTML text: `<span dir="ltr" class="expr">`. |
| `LAB.iso(s)` / `LAB.num(v, d)` | LTR isolation for a number inside an Arabic sentence. |

---

## 5. The RTL rule — important

The page is Arabic (`dir="rtl"`). Without isolation the bidi algorithm reorders expressions and negative
numbers: `(-2) × (3) = -6` comes out `(2-) × (3) = 6-`, and `3/4 = 6/8` reads backwards.

The fix is applied in two places:

1. **In HTML:** every expression inside Arabic prose is written with `LAB.E('3/4')` or `LAB.num(3057)`.
2. **On the canvas:** `LAB.label` sets `ctx.direction = 'ltr'` and wraps any string with no Arabic
   letters in `U+2066 … U+2069` (LRI/PDI). Grid tick numbers are isolated the same way in `g.axes()`.

Practical rule: **never place a number or formula inside an Arabic sentence without `LAB.E` / `LAB.iso`.**

---

## 6. Adding a station

1. Create `station-NNN-name.js` with the next zero-padded number.
2. Copy the `LAB.define` shape from an existing station; change `num`, `category` and the text.
3. In `init`: constants first, each with a comment naming its source; then `api.stage`; then `draw()`.
4. Register the draw function: `st.paint(draw)` before the first `draw()`.
5. For dragging: keep a `handles` array updated inside `draw()` and use `LAB.drag`.
6. Update `README.md` (station table), `SOURCES.md` (reference and simplification) and `docs/STATE.md`.
7. `node build.mjs`, open the station, and check the drawing and the numbers.

---

## 7. Quality rules

- One interaction the learner drives; the drawing carries the explanation, not a paragraph.
- Every number on screen is computed in code; no stored image of any figure.
- Constants sit at the top of `init`, each with a comment naming where it comes from.
- The takeaway line changes with the state; it is never a fixed sentence.
- `SOURCES.md` names the reference and what the drawing simplifies.
- Every addition passes a visual check: open the station, take a screenshot, confirm no overlapping text
  and no blank stage.
