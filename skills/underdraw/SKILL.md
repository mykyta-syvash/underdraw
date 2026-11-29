---
name: underdraw
description: Draws a new Underdraw figure, an animated drafting illustration that keeps its construction visible and measures itself as it moves, on the Underdraw engine and to the rules of Mykyta Syvash's set. Use when someone asks for an Underdraw figure, types /underdraw <idea>, or wants a drafting or blueprint style animated icon, feature illustration, empty state or hero for a product page.
---

# Underdraw: draw a new figure

Underdraw is a set of drafting figures designed by Mykyta Syvash, and an engine anyone can draw new figures on. You are adding one figure to that set. It must look like it was drawn by the same hand as the other 56: same grid, same layers, same restraint, every number true.

Read `references/rules.md` before drawing. Read `references/contract.md` for the exact shape of a figure. `references/example-lock.js` (an icon) and `references/example-hero-drive.js` (a hero) are real figures from the set: match their density and their tone.

## Steps

1. **Concepts.** Offer two or three concepts for the idea, each in three lines: what the figure is at rest, the one gesture, and what its readout says (`"gap 18"`, `"conv 12%"`). Prefer a real object or mechanism whose geometry can be constructed from circles, tangents and straight lines. Ask the person to pick one. If they said "just draw it", pick the strongest and say which.
2. **Draw.** Write the figure to `figure.js` as a plain script, with no `import` or `export`. Take the helpers from the bundle (`const { P, R2, add, unit, angOf, rr, circ, circCW, poly, roundPoly, inset, capDir, band, arcTo, arcPts, gearShape, none0, clamp, ezs, back } = Underdraw.geometry;`; every helper in `references/contract.md` is there), then define `const figure = { id, name, kind, width, height, scrub, label, gesture, make }`. Helper functions can sit between the two. An icon is 320 × 320 and answers hover; a hero is 960 × 400 and is steered by the pointer. `make(s)` is a pure function of the gesture state. Both files in `references/` are written this way.
3. **Build the page.** `node <this skill's folder>/assets/build.mjs figure.js underdraw-<id>.html`. It puts `assets/underdraw.iife.js` and your figure into `assets/template.html`; the page needs nothing else and opens from disk. Without Node, replace `/*__UNDERDRAW__*/` and `/*__FIGURE__*/` as plain text (Python's `str.replace` is fine). Don't use `sed` or JavaScript's `String.replace`: the bundle contains `$$` and `&`, which they rewrite. Don't paste the 100 KB bundle through your own output.
4. **Check.** Use headless Chrome or Chromium (`google-chrome` or `chromium` on Linux, `chrome.exe` on Windows, `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` on macOS) with an absolute file URL (`file:///C:/…` on Windows).
   - `chrome --headless=new --dump-dom "file:///…/underdraw-<id>.html#check"` prints the page with the audit as JSON in `<pre id="audit">`. `truth` lists dimensions whose ends float off the geometry and angles missing a ray. `layout` lists labels on the solid, in the title block, outside the sheet or overlapping, and icons too close to the frame. `center` is how far the solid sits from the middle of the sheet. Fix every entry, bring an icon's `center` within 4 units (move the geometry or set `offset`; a hero is balanced by eye with its notes and dimensions), and check again until `ok` is `true`. Labels on dimensions are rewritten from the geometry, so they can't disagree with it; numbers in notes and in the readout are not checked, so compute them.
   - Then look at it. Any hash draws a still frame with no intro: `chrome --headless=new --window-size=800,820 --screenshot=rest-dark.png "file:///…/underdraw-<id>.html#theme=dark"`. An icon acting: `#theme=light&k=1&phase=0.4`. A hero three seconds after the pointer arrived near its right edge: `#theme=dark&t=3&px=880`, in a 1300 × 620 window. Look at rest and acting in both themes, and fix anything that reads badly even if the audit passes. If you can't view images, say so when you hand over.
5. **Hand over** the file, with one line on the gesture and one on what the dimensions measure. Credit stays as it is in the template: the set and its rules are Mykyta Syvash's.

## What makes a figure belong

- At rest it is a complete, good-looking icon. The gesture tells the story; it never completes a broken rest state.
- One gesture, one idea. The readout (`size`) names what changes, in true units.
- The construction is the drawing's own: the circles and lines the shape was actually built from, not decoration.
- Two to five dimensions, each measuring something a reader would care about. Labels are templates; the engine prints the measured value.
- Nothing is typed that could be measured. If the figure shows a number (a percentage, rpm, a count), compute it from the geometry or from the model the geometry draws.

If the idea can't be drawn honestly in this language (a person's face, a brand logo, a photo), say so and offer the nearest object that can.
