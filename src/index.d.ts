/* underdraw */
export interface FigureOptions {
  /** Walks the figure through its gesture on its own, in a loop, while it is on screen. Heroes run their mechanism. Default false. */
  play?: boolean;
  /** The pointer's position across the figure scrubs the gesture, left to right. Default false. */
  scrub?: boolean;
  /** "auto" follows the page: an ancestor with class dark/light or data-theme, then the page's color-scheme. Default "auto". */
  theme?: 'auto' | 'light' | 'dark';
  /** The title block: the figure's name at the left, its live readout at the right. Default true. */
  caption?: boolean;
  /** The inspector: a crosshair that snaps to named points and to construction circles. Default true. */
  inspect?: boolean;
  /** Draws the construction in when the figure first scrolls into view, then plays the gesture once. Default true. */
  intro?: boolean;
  /** With intro, plays the gesture once after the draw-in. Turn it off for grids, where many figures appear at once. Default true. */
  demo?: boolean;
  /** The accessible name. Defaults to a description of the figure in English. */
  label?: string;
  /** Replaces the name in the title block. */
  title?: string;
  /** The live readout, each time it changes: "Ø140 · 63°", "gap 18", "f/2.8 · Ø118". */
  onRead?: (text: string) => void;
}

export interface FigureHandle {
  /** Applies new options to the running figure. Passing undefined restores a default; omitted keys keep their value. */
  update(options: FigureOptions): FigureHandle;
  /** Removes everything the figure added. */
  destroy(): void;
  readonly element: HTMLDivElement;
  readonly readout: string | null;
}

export type Point = [number, number];
export interface Dimension {
  t: 'h' | 'v' | 'al' | 'r' | 'a' | 'note' | 'txt';
  label?: string;
  [key: string]: unknown;
}
/** What a figure's make() returns on every frame. Paths are SVG path strings. */
export interface Frame {
  name: string;
  /** The live readout shown at the right of the title block. */
  size: string;
  circles: { c: Point; r: number; n: string; s?: 'dash' | 'axis' }[];
  lines: { a: Point; b: Point; s?: 'dash' | 'axis' }[];
  extra?: (string | { d: string; s: 'dash' | 'axis' })[];
  fills: string[];
  holes: string[];
  inner?: string[];
  inholes?: string[];
  top?: string[];
  dims: Dimension[];
  points: { p: Point; n: string }[];
}
/** The gesture state a figure is drawn from. */
export interface GestureState {
  /** 0 at rest, 1 acting. */
  k: number;
  /** k, eased. */
  ek: number;
  /** Time spent acting, in seconds. */
  phase: number;
  /** Time since the figure started, in seconds. */
  t: number;
  /** Seconds since the last frame. */
  dt: number;
  /** Scratch memory that persists between frames. */
  mem: Record<string, any>;
  /** The pointer, in figure units, when it is over the figure. */
  px?: number;
  py?: number;
  hover?: boolean;
}
export interface FigureDefinition {
  id: string;
  name: string;
  /** "icon" is 320 × 320 and answers hover; "hero" is 960 × 400 and is steered by the pointer. */
  kind: 'icon' | 'hero';
  width: number;
  height: number;
  /** Optical centring, in figure units. */
  offset?: Point;
  /** For scrub: the phase reached at the right edge, or "k" to scrub the rest-to-acting blend. */
  scrub?: number | 'k';
  label?: string;
  gesture?: string;
  make(state: GestureState): Frame;
}

export type FigureFunction = (element: HTMLElement, options?: FigureOptions) => FigureHandle;
/** Draws a figure definition, your own included, into an element. */
export function mount(element: HTMLElement, figure: FigureDefinition, options?: FigureOptions): FigureHandle;
export const DEFAULTS: Readonly<Required<Omit<FigureOptions, 'label' | 'title' | 'onRead'>>> & Pick<FigureOptions, 'label' | 'title' | 'onRead'>;
export const CSS: string;
/** The length, radius or angle a dimension stands for. */
export function measure(dimension: Dimension): number | null;
/** A dimension's label with its number replaced by the measured value. */
export function trueLabel(dimension: Dimension): string;
export const figures: FigureDefinition[];
/** Checks a mounted figure in a browser: dimensions on real geometry, numbers measured, labels clear of the solid. */
export function audit(handle: FigureHandle): { name: string; truth: string[]; layout: string[]; bbox: number[]; center: number[]; ok: boolean };
/** A cloud built from three circles, with an arrow through it. The arrow lifts out of the cloud and settles back. */
export const upload: FigureFunction;
/** A padlock with a keyhole. The shackle lifts and swings open; the height re-measures from 152 to 174. */
export const lock: FigureFunction;
/** A map pin cut from a circle and two tangents. The pin drops onto its point and the tip angle follows. */
export const pin: FigureFunction;
/** An eight-tooth gear with four bolt holes. The gear turns; the 45° pitch and the bolt circle turn with it. */
export const gear: FigureFunction;
/** A speech bubble with three dots. The dots hop in turn, the way someone types. */
export const message: FigureFunction;
/** A magnifier: a ring and a handle at 45°. The lens circles over what it is looking for. */
export const search: FigureFunction;
/** A dial with a needle at 30%. The needle sweeps up the scale; the angle reads the value. */
export const gauge: FigureFunction;
/** Two arrows chasing each other round a circle. The arrows turn; each still spans 130°. */
export const sync: FigureFunction;
/** A plug on its cord and a wall socket. The plug slides in; the gap closes to zero and reads live. */
export const plug: FigureFunction;
/** Five bars on a baseline. The bars grow in turn; the tallest is measured. */
export const chart: FigureFunction;
/** A four-point spark drawn from four arcs, and a small one. The spark breathes; the arc radius follows. */
export const spark: FigureFunction;
/** A clock face at 10:10. The hands run; the angle between them is measured. */
export const clock: FigureFunction;
/** A payment card with a chip. The card flips to its back; the width foreshortens and re-measures. */
export const card: FigureFunction;
/** A notification bell. The bell swings on its pivot and the clapper strikes. */
export const bell: FigureFunction;
/** A globe of meridians and parallels. The globe turns; the readout gives the longitude. */
export const globe: FigureFunction;
/** A stack of three discs. The discs part; the gaps between them are measured. */
export const database: FigureFunction;
/** A selected card with handles, and two cursors. A guest cursor resizes the selection; width and height follow. */
export const cursor: FigureFunction;
/** A page with a folded corner and lines of text. The lines type in; the readout counts characters. */
export const page: FigureFunction;
/** A shield with a check. A scan sweeps the shield, then it reads verified. */
export const shield: FigureFunction;
/** Three avatars and an invite button. A fourth seat joins the team. */
export const users: FigureFunction;
/** A trigger, a condition and two outcomes. A token runs the flow and takes the if or the else. */
export const workflow: FigureFunction;
/** A feature-flag switch. The flag flips off and on. */
export const toggle: FigureFunction;
/** A month view of November with today marked. A booking moves from date to date. */
export const calendar: FigureFunction;
/** A donut chart of four plans. The shares rebalance and always sum to 100. */
export const donut: FigureFunction;
/** An API key with three teeth. The teeth are cut one by one. */
export const key: FigureFunction;
/** A lightning bolt. The bolt fills with charge; the level is measured. */
export const bolt: FigureFunction;
/** A four-stage funnel. Dots fall through; each stage keeps its true share. */
export const funnel: FigureFunction;
/** Braces around lines of code. The lines type in and the caret follows. */
export const code: FigureFunction;
/** A rocket on its pad. The rocket lifts off; the altitude re-measures. */
export const rocket: FigureFunction;
/** A receipt in a printer slot. The receipt prints out of the slot. */
export const receipt: FigureFunction;
/** A prompt bar over a layout. The prompt is sent and the layout builds from its wireframe. */
export const agent: FigureFunction;
/** A rising line chart with a tooltip. The line draws to the latest value. */
export const trend: FigureFunction;
/** Three stacked layers. The stack spreads; the gaps are measured. */
export const layers: FigureFunction;
/** A video player with a play button. It plays; the progress bar and the time move together. */
export const video: FigureFunction;
/** Two puzzle pieces joined. One piece comes out; the gap is measured. */
export const puzzle: FigureFunction;
/** A headset with a microphone boom. A call starts and the voice bars move. */
export const support: FigureFunction;
/** A laptop, front view, lid open at 105°. The lid closes flat and opens again. */
export const laptop: FigureFunction;
/** A phone with a feed on screen. The feed scrolls. */
export const phone: FigureFunction;
/** A terminal window. Commands run line by line. */
export const terminal: FigureFunction;
/** A rack of three servers. The load bars rise and fall. */
export const server: FigureFunction;
/** A feature branch beside main. CI runs and the branch merges back. */
export const branch: FigureFunction;
/** A hub with six integrations. The integrations sync one by one. */
export const hub: FigureFunction;
/** A closed envelope. The flap opens on an empty envelope: 0. */
export const mail: FigureFunction;
/** An hourglass with 70% of its sand left. The sand runs out. */
export const hourglass: FigureFunction;
/** A full wifi signal. The bars drop away to none. */
export const signal: FigureFunction;
/** A folder. The folder opens on nothing: 0 files. */
export const folder: FigureFunction;
/** A compass with its needle. The needle hunts for north; the bearing reads N/E/W. */
export const compass: FigureFunction;
/** A check in a disc. The check draws in. */
export const check: FigureFunction;
/** An equilateral warning sign. The sign shakes and retries. */
export const warning: FigureFunction;
/** A bell with a slash. The bell rings, then the slash crosses it out. */
export const muted: FigureFunction;
/** A train of four spur gears, Z12 to Z10. The pointer sets the speed; each rpm follows the tooth counts. */
export const drive: FigureFunction;
/** A seven-blade iris beside an f-stop scale. The pointer picks a stop, from f/1.4 to f/16; the opening is measured. */
export const aperture: FigureFunction;
/** A clear cassette whose tape packs keep their area as they wind. The pointer shuttles the tape; the counter and the pack radii follow. */
export const tape: FigureFunction;
/** A horizontal steam engine with its flywheel. The pointer sets the rpm; the stroke and rod length stay true. */
export const engine: FigureFunction;
/** A planetary gear set: sun Z12, three planets, ring Z36. The pointer drives the sun; the carrier turns at a true 4:1. */
export const planetary: FigureFunction;
/** A rack and pinion over a scale. The pointer moves the carriage; the pinion rolls without slipping. */
export const rack: FigureFunction;
