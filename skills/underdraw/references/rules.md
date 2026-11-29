# The rules of the set

These are the rules every one of the 56 figures was drawn and polished to. A new figure follows all of them.

## Sheet

- Icons are drawn in a 320 × 320 cell, heroes in 960 × 400. The top 34 units hold the title block (name left, readout right); keep shapes and labels below y = 34 and 6 units inside the other edges.
- Centre the figure optically on (160, 160). Measure the bounding box of the solid at rest; if its centre is more than 4 units off, move the geometry or set `offset: [dx, dy]` on the definition.
- Size icons by visual weight against the set: a round figure is about Ø150, a square one about 120 to 170 wide. A small figure next to a big one is a bug.

## Layers

`make` returns paths in five lists, drawn in this order: `fills` (ink), `holes` (paper), `inner` (ink on top of holes), `inholes` (paper on top of inner), `top` (ink). Holes are painted in the paper colour, not cut, so anything under a hole disappears. Use `circCW(c, R) + ' ' + circ(c, r)` for a ring in one path.

Every list, construction and dimensions included, keeps its length between frames: the engine reuses what it drew by position and never removes anything. Use `none0()` for a path that is empty this frame, a zero-length line for a line, and a label of `''` for a dimension.

## Construction

- `circles` and `lines` are the geometry the shape was built from: the circles a curve is an arc of, the tangent a straight edge follows, the axis a part turns on. Draw them; don't invent extra ones for texture.
- No style (`s` left out) draws in when the figure appears: use it for the construction that matters. `s: 'dash'` is a hidden or reference edge. `s: 'axis'` (dash-dot) is a centre line or symmetry axis.
- Construction runs under the solid in line colour and across it in paper colour; you get both for free.
- Every construction circle needs a name (`n: 'Bowl · R36'`); the inspector shows it with its radius.

## Dimensions

- Two to five per icon, up to five on a hero. Each one measures something a reader would want to know: the size, the part that moves, the angle that matters.
- Types: `h` and `v` (with `x1, x2, y` or `y1, y2, x`), `al` aligned between two points (`a, b, o` offset), `r` radius (`c, r, a` angle, `inside`), `a` angle (`c, r, a0, a1, lr` label radius), `note` a leader (`from, to, left`), `txt` free text.
- Every end of a dimension lands on real geometry: an edge of the solid, a tangent extreme, or a construction element. An angle needs both of its rays drawn, as an edge or as a construction line through its centre. Add an extension line rather than letting a dimension float.
- Labels are templates. Write the number you expect (`'Ø140'`, `'R26'`, `'45°'`); the engine replaces it with the measured value and keeps your decimals. Hide a label (`''`) when the value is meaninglessly small.
- Labels sit off the solid, inside the sheet, apart from each other, in every pose of the gesture.

## Gesture

- Icons: `s.k` goes 0 → 1 when the pointer arrives (`s.ek` is it eased); `s.phase` is time spent acting, and it never resets.
- Heroes: `k` and `phase` stay 0. They are steered by the pointer (`s.px`, `s.py`, `s.hover`) and keep state in `s.mem`, advancing it with `s.dt`. Drive anything a hero does on its own from `s.t`: the audit varies `t`, but it can't move the pointer or run `mem` forward, so check those states in screenshots (`#t=3&px=880`).
- Rest (`k = 0`) is the finished icon. The gesture shows one idea: the lock's shackle lifts, the bolt fills, the funnel's stages keep their share. It returns to rest when the pointer leaves.
- Icons set `scrub` on the definition: the phase the gesture reaches at the right edge of the figure (one full cycle), or `'k'` if the gesture is a single rest-to-acting move.
- The readout (`size`) states what changed, in true units: `120 × 174`, `charge 64%`, `N 29° W`. Compute it; don't type it.

## Inspector

List `points` with names for the places someone would point at: centres, tips, corners, the moving part. Keep names short (`'Keyway'`, `'Tip · 48°'`).

## Taste

- One ink, one paper. No gradients, glows, shadows or extra colours.
- Real objects and mechanisms, drawn the way a draftsman would construct them. Gears mesh at their pitch circles; ratios and speeds are the real ones.
- Fewer, truer lines beat more lines. If a dimension or construction line doesn't explain the shape, remove it.
