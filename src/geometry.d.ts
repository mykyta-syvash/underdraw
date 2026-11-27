/* Geometry helpers for building your own figures. Points are [x, y]; angles are degrees; paths are SVG path strings. */
type Pt = [number, number];
export const D: number;
export function R2(n: number): number;
export function clamp(v: number, a?: number, b?: number): number;
export function back(t: number): number;
export function pt(p: Pt): string;
/** The point at radius r and angle a (degrees) from o. */
export function P(o: Pt, r: number, a: number): Pt;
export function add(a: Pt, b: Pt, k?: number): Pt;
export function unit(a: Pt, b: Pt): Pt;
export function angOf(c: Pt, p: Pt): number;
/** A circle path, counter-clockwise; circCW winds the other way, for rings with nonzero fill. */
export function circ(c: Pt, r: number): string;
export function circCW(c: Pt, r: number): string;
/** A rounded rectangle path. */
export function rr(x: number, y: number, w: number, h: number, r: number): string;
export function poly(points: Pt[]): string;
/** Offsets a polygon: positive d moves inward for clockwise polygons. */
export function inset(points: Pt[], d: number): Pt[];
/** A capsule from a point along a direction. */
export function capDir(from: Pt, u: Pt, length: number, width: number): string;
export function arcTo(c: Pt, r: number, p0: Pt, p1: Pt, sweep?: 0 | 1): string;
export function inter(a: { c: Pt; r: number }, b: { c: Pt; r: number }): Pt;
export function rnd(a: number, b: number): number;
/** A degenerate path at the origin, for a slot that is empty this frame. */
export function none0(): string;
export function clipRR(x: number, y: number, w: number, h: number, r: number, lo: number, hi: number): string;
/** A stroke of width w along a polyline, as a filled path. */
export function band(points: Pt[], w: number): string;
export function arcPts(c: Pt, r: number, a0: number, a1: number, n: number): Pt[];
export function ezs(t: number): number;
export function oneShot(k: number): number;
export function polyPath(points: Pt[]): (u: number) => Pt;
export function clipBelow(points: Pt[], y: number): Pt[];
export function roundPoly(points: Pt[], r: number): string;
export function cornerC(points: Pt[], i: number, r: number): Pt;
export function jigEdge(p0: Pt, p1: Pt, type: number, d?: number): Pt[];
/** A spur gear (negative m for internal teeth). */
export function gearShape(c: Pt, z: number, r: number, m: number, th: number): string;
