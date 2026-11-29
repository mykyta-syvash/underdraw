# Changelog

## 0.1.3

- Construction lines are drawn in full at any size. Chrome measures the draw-in dash in screen pixels, so a figure shown larger than its viewBox showed only part of each line (about two thirds at 1.5×), and extension lines stopped short of their dimensions.
- `roundPoly` rounds corners in either winding; counter-clockwise points used to give notched corners.
- `audit()` measures the solid from its ink only, so a large hole no longer reads as a shape near the frame.
- The skill: a build script for the page, a check command that works as written, still frames by hash for screenshots (`#theme=light&k=1`, `#t=3&px=880` for heroes), page-ready examples, and a complete list of helpers.

## 0.1.2

- A new README, built around the idea, with a hero animation.
- Clearer comments and error messages. No changes to the figures or the API.

## 0.1.1

- `demo` option: with `intro`, play the gesture once after the draw-in (default `true`); turn it off for grids.

## 0.1.0

The first release: 56 figures designed by Mykyta Syvash, 50 icons and 6 heroes, on one engine.

- Figures: Features (18), SaaS (18), Devtools and infrastructure (6), Empty states (8), Heroes (6).
- Every dimension's number is measured from the line it labels, on every frame.
- Options: `play`, `scrub`, `theme`, `caption`, `inspect`, `intro`, `label`, `title`, `onRead`.
- `mount()` and `underdraw/geometry` for figures of your own, `audit()` to check them in a browser.
- React components in `underdraw/react`, a script-tag bundle in `dist/underdraw.iife.js`.
- The `underdraw` skill for coding agents.
