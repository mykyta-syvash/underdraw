<p align="center">
  <img src=".github/hero.gif" width="880" alt="The Underdraw logotype and four figures drawing themselves: construction lines first, then the solid shapes, then live dimensions">
</p>

<h1 align="center">Underdraw</h1>

<p align="center">
  Animated drafting figures for product pages, designed by <a href="https://mykytasyvash.art">Mykyta Syvash</a>.<br>
  The construction stays visible, and every number on a figure is measured, never typed.
</p>

<p align="center">
  <a href="https://mykytasyvash.art/underdraw"><strong>See all 56 live</strong></a> ·
  <a href="https://www.npmjs.com/package/underdraw">npm</a> ·
  MIT
</p>

---

## The idea

A technical drawing earns trust because its numbers are real. Underdraw applies that to product illustration. Each figure is built the way a draftsman sets one out: circles, tangents and axes first, then the solid, then the dimensions. All three layers stay on screen.

It is made first for startups and small teams that explain their product on a new page every week, usually without an illustrator: drop a figure into a feature section, an empty state or a pricing page, and it explains the product the way the best devtools do.

- **Measured, not typed.** A dimension's label is a template. On every frame the engine replaces the number with the length, radius or angle the dimension actually spans, so `Ø140` can only read 140 while the circle is 140 across.
- **Finished at rest.** Without any motion, every figure is a complete icon. Hover adds one idea: a lock opens, a funnel lets dots through, a gear train speeds up at its real ratios.
- **Checked in a browser.** `npm run audit` confirms that every dimension starts and ends on real geometry and that no label sits on the solid shape.

## Install

```sh
npm i underdraw
```

The package has no dependencies. React 18+ is needed only for `underdraw/react`.

## Quick start

**React**

```tsx
import { Lock } from "underdraw/react";

export function Security() {
  return <Lock scrub />;
}
```

**Any page**

```js
import { lock } from "underdraw";

const figure = lock(document.querySelector("#lock"), { play: true });
figure.update({ theme: "dark" });
figure.destroy();
```

**No build step**

```html
<div id="gear"></div>
<script src="https://cdn.jsdelivr.net/npm/underdraw/dist/underdraw.iife.js"></script>
<script>Underdraw.gear(document.getElementById("gear"), { play: true });</script>
```

A figure takes the full width of its container: square for icons, 12:5 for heroes. During server rendering the React components output a placeholder of the right size, and the drawing starts in the browser.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `play` | `false` | The gesture runs by itself while the figure is visible. Heroes run their mechanism. |
| `scrub` | `false` | The pointer drives the gesture: left edge is the start, right edge the end. |
| `theme` | `"auto"` | `"light"`, `"dark"`, or `"auto"`, which reads a `dark`/`light` class or `data-theme` on an ancestor, then the page's colour scheme. |
| `caption` | `true` | The title block: name on the left, live readout on the right. |
| `inspect` | `true` | A crosshair that snaps to named points and to construction circles. |
| `intro` | `true` | Draws the construction in when the figure first appears. |
| `demo` | `true` | After the intro, plays the gesture once. Set `false` in grids. |
| `label` | description | The accessible name (`aria-label` works too in React). |
| `title` | figure name | Replaces the name in the title block. |
| `onRead` | | Called with the readout whenever it changes, for example `"gap 18"`. |

`figure.update()` takes the same keys. Passing `undefined` restores a default.

## Figures

**Heroes** (960 × 400, steered by the pointer): `drive`, `aperture`, `tape`, `engine`, `planetary`, `rack`.

**Features**: `upload`, `lock`, `pin`, `gear`, `message`, `search`, `gauge`, `sync`, `plug`, `chart`, `spark`, `clock`, `card`, `bell`, `globe`, `database`, `cursor`, `page`.

**SaaS**: `shield`, `users`, `workflow`, `toggle`, `calendar`, `donut`, `key`, `bolt`, `funnel`, `code`, `rocket`, `receipt`, `agent`, `trend`, `layers`, `video`, `puzzle`, `support`.

**Devtools**: `laptop`, `phone`, `terminal`, `server`, `branch`, `hub`.

**Empty states**: `mail`, `hourglass`, `signal`, `folder`, `compass`, `check`, `warning`, `muted`.

Functions use the lower-case name, components the capitalised one (`hourglass`, `<Hourglass />`). What each figure shows and does is listed in [`src/index.d.ts`](./src/index.d.ts).

## Colours

| Variable | Used for |
| --- | --- |
| `--underdraw-paper` | the sheet; holes are painted in it, so match it to your background |
| `--underdraw-ink` | the solid shapes |
| `--underdraw-line` | construction lines |
| `--underdraw-dim` / `--underdraw-dim-hot` | dimension lines, and their labels |
| `--underdraw-text` / `--underdraw-soft` | the title and the readout |
| `--underdraw-select` | the inspector |
| `--underdraw-font` | all labels |

Built-in light and dark palettes apply when these are unset. Underdraw's own selectors are wrapped in `:where()`, so your CSS overrides them as written.

## Draw your own figure

The 56 figures run on a public engine. A figure is a single `make(state)` function that returns its geometry for one moment of its gesture. The engine handles the layers, the draw-in, measuring the labels, the inspector, the themes and the pointer.

```js
import { mount } from "underdraw";
import { rr, circ } from "underdraw/geometry";

const toggle = {
  id: "switch", name: "Switch", kind: "icon", width: 320, height: 320,
  make: ({ ek }) => {
    const x = 112 + 96 * ek; // ek goes 0 → 1 on hover
    return {
      name: "Switch", size: ek > 0.5 ? "on" : "off",
      fills: [rr(80, 128, 160, 64, 32)],
      holes: [circ([x, 160], 24)],
      circles: [{ c: [112, 160], r: 32, n: "End", s: "dash" }, { c: [208, 160], r: 32, n: "End", s: "dash" }],
      lines: [{ a: [64, 160], b: [256, 160], s: "axis" }],
      dims: [{ t: "h", x1: 80, x2: 240, y: 104, label: "160" }],
      points: [{ p: [x, 160], n: "Knob" }],
    };
  },
};

mount(document.querySelector("#switch"), toggle);
```

In React: `<Figure figure={toggle} />`. Run `audit(handle)` in the browser to check a figure of your own against the same rules. The logotype on the website is built this way.

## Agent skill

```sh
npx skills add mykyta-syvash/underdraw
```

Then ask your agent for a figure: `/underdraw a sales funnel` in Claude Code, or "draw an Underdraw figure of a sales funnel" in Cursor, Codex or any agent that reads skills. The skill proposes a few concepts, draws the one you choose to the rules of the set, audits it, and returns a single HTML file that works offline.

## Behaviour

- One shared animation loop for the whole page; figures off screen or at rest cost nothing.
- With reduced motion, nothing plays or transitions on its own; scrub and the inspector still respond.
- Each figure is an image with a text description.
- Works inside shadow roots.

## Development

```sh
npm test        # every figure in several poses: valid geometry, honest labels
npm run lab     # all figures at http://127.0.0.1:5195/lab/
npm run audit   # the browser checks, in headless Chrome
npm run build   # dist/underdraw.js and dist/underdraw.iife.js
```

## Background

I'm a product designer. The product sites I return to most are devtools like Modal, Linear, Vercel and GitHub, and they explain themselves with exact drawings. Most teams can't commission that for every page, so I drew a set anyone can use, and left the construction in on purpose.

MIT © [Mykyta Syvash](https://mykytasyvash.art)
