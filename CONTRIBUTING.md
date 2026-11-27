# Contributing

Thanks for helping. Underdraw is a designed set, so new figures and changes to existing ones go through the same rules the set was drawn to: [`skills/underdraw/references/rules.md`](./skills/underdraw/references/rules.md).

## Setup

```sh
npm install
npm run lab      # every figure at http://127.0.0.1:5195/lab/, with a theme and pointer switch
```

## Before a pull request

```sh
npm test         # every figure in seven poses: finite geometry, labels that match what they measure
npm run audit    # in headless Chrome: dimensions on real geometry, labels off the solid and apart
```

Both must pass. For a visual change, attach a screenshot of the figure at rest and mid-gesture, in both themes.

## A new figure

Add `src/figures/<id>.js` exporting a definition (see any existing figure), import it in `src/index.js`, add its component in `src/react.js` and its types in `src/index.d.ts` and `src/react.d.ts`. Open an issue first if you are not sure the figure belongs in the set; a figure that only one product needs is better drawn with `mount()` in that product.
