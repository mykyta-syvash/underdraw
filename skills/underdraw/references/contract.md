# The figure contract

```js
const figure = {
  id: 'funnel',            // kebab or camel case, unique
  name: 'Funnel',          // shown in the title block
  kind: 'icon',            // 'icon' (320 × 320, answers hover) or 'hero' (960 × 400, steered by the pointer)
  width: 320, height: 320,
  offset: [0, -8],         // optional optical centring, in figure units
  scrub: 3.125,            // phase reached at the right edge in pointer mode, or 'k'
  label: 'A four-stage funnel.',                                // accessible description
  gesture: 'Dots fall through; each stage keeps its true share.', // one line
  make(s) { return frame; },
};
```

## The state `make` receives

| Key | |
| --- | --- |
| `k` | 0 at rest, 1 acting. Moves over half a second. |
| `ek` | `k`, eased. Use it for amplitudes. |
| `phase` | Seconds spent acting (scaled by `ek`). Use it for cycles: `(s.phase * .4) % 1`. |
| `t` | Seconds since the figure started. |
| `dt` | Seconds since the last frame; `0` when the engine draws a still pose. |
| `mem` | An object that survives between frames, for heroes with momentum. |
| `px`, `py`, `hover` | The pointer in figure units while it is over the figure. |

`make` must be a pure function of this state (plus `mem`): the engine calls it for still poses and audits too.

## The frame it returns

```js
{
  name: 'Funnel',
  size: 'conv 12%',                                  // the live readout
  circles: [{ c: [160, 160], r: 70, n: 'Sphere · R70', s: 'dash' }],
  lines: [{ a: [64, 160], b: [256, 160], s: 'axis' }],
  extra: [{ d: 'M…', s: 'dash' }],                   // optional construction paths
  fills: ['M…'], holes: ['M…'], inner: [], inholes: [], top: [],
  dims: [
    { t: 'h', x1: 60, x2: 260, y: 64, label: '200' },
    { t: 'r', c: [160, 160], r: 70, a: -45, label: 'R70' },
    { t: 'a', c: [160, 160], r: 88, a0: -30, a1: 0, label: '30°', lr: 100 },
    { t: 'note', from: [190, 96], to: [236, 82], label: '0 files' },
  ],
  points: [{ p: [160, 160], n: 'Centre' }],
}
```

Angles are in degrees, clockwise from the positive x axis (y points down). `P(c, r, a)` is the point at radius `r` and angle `a` from `c`.

## Geometry helpers (`Underdraw.geometry`)

| Helper | Returns |
| --- | --- |
| `P(c, r, a)`, `add(a, b, k)`, `unit(a, b)`, `angOf(c, p)` | points, vectors, angles |
| `circ(c, r)`, `circCW(c, r)` | a circle path, in either winding (rings: `circCW(c, R) + ' ' + circ(c, r)`) |
| `rr(x, y, w, h, r)` | a rounded rectangle |
| `poly(points)`, `roundPoly(points, r)`, `inset(points, d)` | polygons, rounded or offset |
| `capDir(from, u, length, width)` | a capsule (a stroke with round ends) |
| `band(points, w)` | a polyline stroked to width `w`, as a fill |
| `arcTo(c, r, p0, p1, sweep)`, `arcPts(c, r, a0, a1, n)` | arc segments and points along an arc |
| `gearShape(c, z, r, m, th)` | a spur gear with `z` teeth on pitch radius `r`, module `m` (negative for internal teeth) |
| `clipBelow(points, y)`, `clipRR(…)` | clipped polygons, for fills that rise and fall |
| `clamp`, `ezs` (smoothstep), `oneShot`, `back` | easing |
| `none0()` | an empty path, to keep a slot |
