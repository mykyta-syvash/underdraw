# The figure contract

`figure.js` is a plain script: helpers first, then the definition.

```js
const { P, rr, circ, capDir, clamp, ezs } = Underdraw.geometry;

const figure = {
  id: 'funnel',            // kebab or camel case, unique
  name: 'Funnel',          // shown in the title block
  kind: 'icon',            // 'icon' (320 × 320, answers hover) or 'hero' (960 × 400, steered by the pointer)
  width: 320, height: 320,
  offset: [0, -8],         // optional optical centring, in figure units
  scrub: 3.125,            // icons only: phase reached at the right edge in pointer mode, or 'k'
  label: 'A four-stage funnel.',                                // accessible description
  gesture: 'Dots fall through; each stage keeps its true share.', // one line
  make(s) { return frame; },
};
```

## The state `make` receives

| Key | |
| --- | --- |
| `k` | 0 at rest, 1 acting. Moves over half a second. Icons only: it stays 0 on a hero. |
| `ek` | `k`, eased (smoothstep). Use it for amplitudes. |
| `phase` | Seconds spent acting, scaled by `ek`. Use it for cycles: `(s.phase * .4) % 1`. It only grows and never resets, so a move that should replay on every hover belongs on `k`. Stays 0 on a hero. |
| `t` | Seconds since the figure started. A hero's idle motion is best driven from `t`: the audit varies it. |
| `dt` | Seconds since the last frame; `0` when the engine draws a still pose. |
| `mem` | An object that survives between frames, for heroes with momentum. Advance it by `dt`, so a still pose leaves it alone. |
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

Every list keeps its length from frame to frame, construction and dimensions included: the engine reuses what it drew by position and never removes anything. Hold an empty slot with `none0()` for a path, a zero-length line, or a dimension whose label is `''` (its ticks still show, so park it where they read).

## Geometry helpers (`Underdraw.geometry`)

| Helper | Returns |
| --- | --- |
| `P(c, r, a)`, `add(a, b, k = 1)`, `unit(a, b)`, `angOf(c, p)` | points, vectors, angles |
| `R2(n)`, `pt(p)`, `D` | a number rounded to 0.01 for writing into paths, a point as `"x,y"`, degrees to radians |
| `circ(c, r)`, `circCW(c, r)` | a circle path, in either winding (rings: `circCW(c, R) + ' ' + circ(c, r)`) |
| `rr(x, y, w, h, r)` | a rounded rectangle |
| `poly(points)` | a polygon |
| `roundPoly(points, r)` | a polygon with every corner rounded to `r`, in either winding |
| `inset(points, d)` | a polygon offset by `d`: inward for a clockwise (on screen) polygon, outward for negative `d` |
| `capDir(from, u, length, width)` | a capsule (a stroke with round ends) from `from` along the unit vector `u` |
| `band(points, w)` | a polyline stroked to width `w`, as a fill |
| `arcTo(c, r, p0, p1, sweep)` | just the `A…` command from the current point `p0` to `p1` on the circle; `sweep` 1 runs clockwise on screen, 0 anticlockwise |
| `arcPts(c, r, a0, a1, n = 14)` | `n + 1` points along an arc |
| `polyPath(points)` | a function `f(u)` giving the point at fraction `u` along the polyline |
| `inter(a, b)` | the upper intersection of two circles `{ c, r }` |
| `cornerC(points, i, r)` | the centre of the fillet `roundPoly` puts at corner `i` |
| `gearShape(c, z, r, m, th)` | a spur gear with `z` teeth on pitch radius `r`, module `m` (negative for internal teeth), turned `th` degrees |
| `clipBelow(points, y)` | the part of a polygon below `y` |
| `clipRR(x, y, w, h, r, y0, y1)` | the part of a rounded rectangle between `y0` and `y1`, for fills that rise and fall |
| `jigEdge(p0, p1, type, d = 14)` | points along a puzzle-piece edge: `type` > 0 a tab, < 0 a slot, 0 straight |
| `clamp(v, a = 0, b = 1)`, `ezs(t)`, `oneShot(t)`, `back(t)` | clamping; smoothstep; cubic ease in and out; ease out with an overshoot |
| `rnd(a, b)` | a stable pseudo-random number in [0, 1) for a pair of numbers |
| `none0()` | an empty path, to keep a slot |
