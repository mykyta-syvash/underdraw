---
name: underdraw
description: Draws a new Underdraw figure, an animated drafting illustration that keeps its construction visible and measures itself as it moves, on the Underdraw engine and to the rules of Mykyta Syvash's set. Use when someone asks for an Underdraw figure, types /underdraw <idea>, or wants a drafting or blueprint style animated icon, feature illustration, empty state or hero for a product page.
---

# Underdraw: draw a new figure

Underdraw is a set of drafting figures designed by Mykyta Syvash, and an engine anyone can draw new figures on. You are adding one figure to that set. It must look like it was drawn by the same hand as the other 56: same grid, same layers, same restraint, every number true.

Read `references/rules.md` before drawing. Read `references/contract.md` for the exact shape of a figure. `references/example-lock.js` (an icon) and `references/example-hero-drive.js` (a hero) are real figures from the set: match their density and their tone.

## Steps

1. **Concepts.** Offer two or three concepts for the idea, each in three lines: what the figure is at rest, the one gesture, and what its readout says (`"gap 18"`, `"conv 12%"`). Prefer a real object or mechanism whose geometry can be constructed from circles, tangents and straight lines. Ask the person to pick one. If they said "just draw it", pick the strongest and say which.
2. **Draw.** Write the figure definition as `const figure = { id, name, kind, width, height, label, gesture, make }` in plain JavaScript, using the helpers on `Underdraw.geometry` (`const { P, rr, circ, circCW, poly, capDir, arcTo, inset, band, roundPoly, gearShape, clamp, ezs } = Underdraw.geometry;`). An icon is 320 × 320; a hero is 960 × 400. `make(s)` is a pure function of the gesture state.
3. **Build the page.** Copy `assets/template.html` to `underdraw-<id>.html`. Replace `/*__UNDERDRAW__*/` with the full contents of `assets/underdraw.iife.js`, and `/*__FIGURE__*/` with your figure definition. The page needs nothing else and opens from disk.
4. **Check.** Open the page with `#check` in a real browser (headless Chrome is fine: `--headless=new --dump-dom "file:///…/underdraw-<id>.html#check"`) and read the JSON in `<pre id="audit">`. `truth` lists dimensions that float off the geometry or numbers that don't match; `layout` lists labels on the solid, outside the sheet or overlapping, and shapes too close to the frame. Fix every entry and check again until `ok` is `true`. Then look at it: take a screenshot at rest and one mid-gesture (`k: 1`), in both themes, and fix anything that reads badly even if the audit passes.
5. **Hand over** the file, with one line on the gesture and one on what the dimensions measure. Credit stays as it is in the template: the set and its rules are Mykyta Syvash's.

## What makes a figure belong

- At rest it is a complete, good-looking icon. The gesture tells the story; it never completes a broken rest state.
- One gesture, one idea. The readout (`size`) names what changes, in true units.
- The construction is the drawing's own: the circles and lines the shape was actually built from, not decoration.
- Two to four dimensions, each measuring something a reader would care about. Labels are templates; the engine prints the measured value.
- Nothing is typed that could be measured. If the figure shows a number (a percentage, rpm, a count), compute it from the geometry or from the model the geometry draws.

If the idea can't be drawn honestly in this language (a person's face, a brand logo, a photo), say so and offer the nearest object that can.
