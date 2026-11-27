# underdraw

Fifty-six drafting figures for product sites. Each one keeps its construction in view and measures itself as it moves. For React and for anything with a DOM. Designed by [Mykyta Syvash](https://mykytasyvash.art).

[![npm](https://img.shields.io/npm/v/underdraw)](https://www.npmjs.com/package/underdraw)
[![license](https://img.shields.io/badge/license-MIT-black)](./LICENSE)

Live, with every figure and a theme switch: **[mykytasyvash.art/underdraw](https://mykytasyvash.art/underdraw)**

## Install

```sh
npm i underdraw
```

No dependencies. ESM. React 18 or later is an optional peer, needed only by `underdraw/react`.

## Use

### React

```tsx
import { Lock } from "underdraw/react";

export function Security() {
  return <Lock scrub />;
}
```

A figure fills its parent's width, square for the fifty icons and 12:5 for the six heroes. The entry is a client module, so a Server Component can render it without a `"use client"` of its own. Every component takes the options below plus any `<div>` attribute, and forwards its ref to the `<div>`. On the server it renders the empty box, so nothing shifts when the figure draws.

### Anything else

```ts
import { lock } from "underdraw";

const figure = lock(document.getElementById("lock")!, { play: true });

figure.update({ theme: "dark" });
figure.destroy();
```

`update` changes options on the running figure; `destroy` removes what the figure added. That's the shape of a Svelte action, so `use:lock={{ scrub: true }}` works as it is.

### A script tag

```html
<div id="gear"></div>
<script src="https://cdn.jsdelivr.net/npm/underdraw/dist/underdraw.iife.js"></script>
<script>Underdraw.gear(document.getElementById("gear"), { play: true });</script>
```

## Options

Every figure takes the same options, all optional.

| Option | Type | Default | |
| --- | --- | --- | --- |
| `play` | `boolean` | `false` | Runs the gesture on its own, in a loop, while the figure is on screen. Heroes run their mechanism. |
| `scrub` | `boolean` | `false` | Hands the gesture to the pointer: the left edge is the start, the right edge is the end. |
| `theme` | `"auto" \| "light" \| "dark"` | `"auto"` | `"auto"` follows the page: an ancestor with class `dark` or `light` or a `data-theme`, then the page's `color-scheme`. |
| `caption` | `boolean` | `true` | The title block: the name on the left, the live readout on the right. |
| `inspect` | `boolean` | `true` | A crosshair that snaps to named points and to construction circles, with their radius. |
| `intro` | `boolean` | `true` | Draws the construction in the first time the figure scrolls into view. |
| `demo` | `boolean` | `true` | With `intro`, plays the gesture once after the draw-in. Turn it off for grids, where many figures appear at once. |
| `label` | `string` | a description in English | The accessible name. In React, `aria-label` does the same. |
| `title` | `string` | the figure's name | Replaces the name in the title block. |
| `onRead` | `(text: string) => void` | | The readout, each time it changes: `"120 × 174"`, `"gap 18"`, `"f/2.8 · Ø118"`. |

In `update`, a key set to `undefined` goes back to its default, and a key left out stays as it is.

## Every number is measured

Dimensions on a figure are templates. When the engine draws `{ t: "h", x1: 90, x2: 230, label: "Ø140" }` it replaces the number with the distance it actually spans, so a label can't drift from the geometry, and it re-measures on every frame while the figure moves. `npm run audit` goes further: in a real browser it checks that every dimension starts and ends on an edge of the figure or on its construction, and that no label sits on the solid.

## The figures

**Heroes**, 960 × 400, steered by the pointer:

| Function | Component | What it is | The gesture |
| --- | --- | --- | --- |
| `drive` | `Drive` | A train of four spur gears, Z12 to Z10. | The pointer sets the speed; each rpm follows the tooth counts. |
| `aperture` | `Aperture` | A seven-blade iris beside an f-stop scale. | The pointer picks a stop, f/1.4 to f/16; the opening is measured. |
| `tape` | `Tape` | A clear cassette whose packs keep their area as they wind. | The pointer shuttles the tape; the counter and pack radii follow. |
| `engine` | `Engine` | A horizontal steam engine with its flywheel. | The pointer sets the rpm; stroke and rod length stay true. |
| `planetary` | `Planetary` | Sun Z12, three planets, ring Z36. | The pointer drives the sun; the carrier turns at a true 4:1. |
| `rack` | `Rack` | A rack and pinion over a scale. | The pointer moves the carriage; the pinion rolls without slipping. |

**Features**: `upload`, `lock`, `pin`, `gear`, `message`, `search`, `gauge`, `sync`, `plug`, `chart`, `spark`, `clock`, `card`, `bell`, `globe`, `database`, `cursor`, `page`.

**SaaS**: `shield`, `users`, `workflow`, `toggle`, `calendar`, `donut`, `key`, `bolt`, `funnel`, `code`, `rocket`, `receipt`, `agent`, `trend`, `layers`, `video`, `puzzle`, `support`.

**Devtools and infrastructure**: `laptop`, `phone`, `terminal`, `server`, `branch`, `hub`.

**Empty states**: `mail`, `hourglass`, `signal`, `folder`, `compass`, `check`, `warning`, `muted`.

Each icon is a function of the same name and a component in PascalCase (`hourglass` and `Hourglass`). At rest every one is a finished icon; on hover it acts out one idea, and its readout says what changed. The full list with each gesture is in [`src/index.d.ts`](./src/index.d.ts) and on the site.

## Theme

The figures read these custom properties, set on the figure or on anything above it:

```css
.figures {
  --underdraw-paper: #0a0a0b;  /* the sheet, and the colour holes are cut in */
  --underdraw-ink: #ececea;    /* the solid */
  --underdraw-line: #33333a;   /* construction */
  --underdraw-dim: #4a4a51;    /* dimension lines */
  --underdraw-dim-hot: #8d8d95;/* dimension labels, and lines on hover */
  --underdraw-text: #d9d9d6;   /* the title */
  --underdraw-soft: #6e6e75;   /* the readout */
  --underdraw-select: #0d99ff; /* the inspector */
  --underdraw-font: ui-monospace, monospace;
}
```

`--underdraw-paper` is the one to get right: holes are painted in it, so on a background that isn't `#fafaf8` or `#0a0a0b`, set it to your background. The styles have no specificity, so any rule of yours wins without `!important`.

## Your own figures

Underdraw is an engine as much as a set. A figure is one function that returns its geometry for a moment of its gesture; the engine draws the five layers, the construction above and below the solid, the measured dimensions, the inspector, both themes and the pointer, and runs every figure on the page from one animation loop.

```js
import { mount } from "underdraw";
import { circ, rr } from "underdraw/geometry";

const badge = {
  id: "badge", name: "Badge", kind: "icon", width: 320, height: 320,
  make: ({ ek }) => ({
    name: "Badge", size: `R${Math.round(56 + 16 * ek)}`,
    fills: [circ([160, 160], 56 + 16 * ek)],
    holes: [rr(132, 154, 56, 12, 6)],
    circles: [{ c: [160, 160], r: 72, n: "Reach", s: "dash" }],
    lines: [{ a: [64, 160], b: [256, 160], s: "axis" }],
    dims: [{ t: "r", c: [160, 160], r: 56 + 16 * ek, a: -45, label: "R56" }],
    points: [{ p: [160, 160], n: "Centre" }],
  }),
};

mount(document.getElementById("badge"), badge);
```

In React, `<Figure figure={badge} />`. The `make` state, the frame it returns and the geometry helpers are typed in [`src/index.d.ts`](./src/index.d.ts) and [`src/geometry.d.ts`](./src/geometry.d.ts). The logotype on the site is a figure like this one.

## Draw one with an agent

`underdraw` is also a skill for coding agents. Describe an idea and it draws a new figure to the same rules, on the same engine, and checks it with the same audit before it hands it over.

```sh
npx skills add mykyta-syvash/underdraw
```

```
/underdraw a sales funnel
```

It offers two or three concepts, draws the one you pick and returns `underdraw-<name>.html`: one file that opens from disk. It runs on any agent that reads skills: Claude Code, Cursor, Codex and others.

## Notes

- **Accessibility.** A figure is an image with a description, which you can replace with `label`.
- **Reduced motion.** With `prefers-reduced-motion`, nothing plays on its own, hovering doesn't start a gesture and nothing transitions. Scrub and the inspector still work, because the pointer drives them directly.
- **Performance.** Every figure on a page shares one `requestAnimationFrame` loop. A figure off screen or at rest does no work, and the loop stops when nothing moves.
- **Server rendering.** The functions need a DOM: call them in an effect, in `onMount` or in a script after the element.
- **Shadow DOM.** A figure mounted inside a shadow root styles itself there.

## Develop

```sh
npm test          # every figure, in seven poses: geometry is finite, numbers match
npm run lab       # the lab at http://127.0.0.1:5195/lab/
npm run audit     # truth and layout checks in headless Chrome
npm run build     # dist/underdraw.js and dist/underdraw.iife.js
```

## Why

I'm a product designer. The product sites I keep going back to are devtools like Modal, Linear, Vercel and GitHub, and they explain themselves with drawings that are precise and honest. Most teams can't commission that kind of illustration for every feature, empty state and pricing page, so I drew a set anyone can use. The construction is left in on purpose.

## License

MIT © [Mykyta Syvash](https://mykytasyvash.art)
