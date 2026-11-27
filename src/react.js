'use client';
/*
 * React components for every figure. Each renders a <div> that fills its parent's width at the
 * figure's aspect ratio (1:1, or 12:5 for heroes), takes the figure options plus any <div>
 * attribute; a ref points at that <div>. Server rendering outputs a placeholder of the right
 * size, and the drawing starts once the component mounts in the browser.
 */
import { createElement, forwardRef, useEffect, useRef } from 'react';
import { mount, figures } from './index.js';

const OPTIONS = ['play', 'scrub', 'theme', 'caption', 'inspect', 'intro', 'demo', 'label', 'title'];

function component(def, displayName) {
  const C = forwardRef(function UnderdrawFigure(props, ref) {
    const { figure, onRead, style, ...rest } = props;
    const d = figure || def;
    const host = useRef(null), handle = useRef(null), read = useRef(onRead);
    read.current = onRead;
    const opts = {};
    for (const k of OPTIONS) { opts[k] = rest[k]; delete rest[k]; }
    if (rest['aria-label'] !== undefined && opts.label === undefined) opts.label = rest['aria-label'];
    useEffect(() => {
      handle.current = mount(host.current, d, { ...opts, onRead: t => read.current && read.current(t) });
      return () => { handle.current.destroy(); handle.current = null; };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [d]);
    useEffect(() => { if (handle.current) handle.current.update(opts); }, OPTIONS.map(k => opts[k]));
    const setRef = node => { host.current = node; if (typeof ref === 'function') ref(node); else if (ref) ref.current = node; };
    return createElement('div', { ...rest, ref: setRef, style: { aspectRatio: `${d.width || 320} / ${d.height || 320}`, ...style } });
  });
  C.displayName = displayName;
  return C;
}

/** Draws any figure definition, including your own: <Figure figure={myFigure} />. */
export const Figure = component(null, 'Figure');
export const Upload = component(figures.find(f => f.id === 'upload'), 'Upload');
export const Lock = component(figures.find(f => f.id === 'lock'), 'Lock');
export const Pin = component(figures.find(f => f.id === 'pin'), 'Pin');
export const Gear = component(figures.find(f => f.id === 'gear'), 'Gear');
export const Message = component(figures.find(f => f.id === 'message'), 'Message');
export const Search = component(figures.find(f => f.id === 'search'), 'Search');
export const Gauge = component(figures.find(f => f.id === 'gauge'), 'Gauge');
export const Sync = component(figures.find(f => f.id === 'sync'), 'Sync');
export const Plug = component(figures.find(f => f.id === 'plug'), 'Plug');
export const Chart = component(figures.find(f => f.id === 'chart'), 'Chart');
export const Spark = component(figures.find(f => f.id === 'spark'), 'Spark');
export const Clock = component(figures.find(f => f.id === 'clock'), 'Clock');
export const Card = component(figures.find(f => f.id === 'card'), 'Card');
export const Bell = component(figures.find(f => f.id === 'bell'), 'Bell');
export const Globe = component(figures.find(f => f.id === 'globe'), 'Globe');
export const Database = component(figures.find(f => f.id === 'database'), 'Database');
export const Cursor = component(figures.find(f => f.id === 'cursor'), 'Cursor');
export const Page = component(figures.find(f => f.id === 'page'), 'Page');
export const Shield = component(figures.find(f => f.id === 'shield'), 'Shield');
export const Users = component(figures.find(f => f.id === 'users'), 'Users');
export const Workflow = component(figures.find(f => f.id === 'workflow'), 'Workflow');
export const Toggle = component(figures.find(f => f.id === 'toggle'), 'Toggle');
export const Calendar = component(figures.find(f => f.id === 'calendar'), 'Calendar');
export const Donut = component(figures.find(f => f.id === 'donut'), 'Donut');
export const Key = component(figures.find(f => f.id === 'key'), 'Key');
export const Bolt = component(figures.find(f => f.id === 'bolt'), 'Bolt');
export const Funnel = component(figures.find(f => f.id === 'funnel'), 'Funnel');
export const Code = component(figures.find(f => f.id === 'code'), 'Code');
export const Rocket = component(figures.find(f => f.id === 'rocket'), 'Rocket');
export const Receipt = component(figures.find(f => f.id === 'receipt'), 'Receipt');
export const Agent = component(figures.find(f => f.id === 'agent'), 'Agent');
export const Trend = component(figures.find(f => f.id === 'trend'), 'Trend');
export const Layers = component(figures.find(f => f.id === 'layers'), 'Layers');
export const Video = component(figures.find(f => f.id === 'video'), 'Video');
export const Puzzle = component(figures.find(f => f.id === 'puzzle'), 'Puzzle');
export const Support = component(figures.find(f => f.id === 'support'), 'Support');
export const Laptop = component(figures.find(f => f.id === 'laptop'), 'Laptop');
export const Phone = component(figures.find(f => f.id === 'phone'), 'Phone');
export const Terminal = component(figures.find(f => f.id === 'terminal'), 'Terminal');
export const Server = component(figures.find(f => f.id === 'server'), 'Server');
export const Branch = component(figures.find(f => f.id === 'branch'), 'Branch');
export const Hub = component(figures.find(f => f.id === 'hub'), 'Hub');
export const Mail = component(figures.find(f => f.id === 'mail'), 'Mail');
export const Hourglass = component(figures.find(f => f.id === 'hourglass'), 'Hourglass');
export const Signal = component(figures.find(f => f.id === 'signal'), 'Signal');
export const Folder = component(figures.find(f => f.id === 'folder'), 'Folder');
export const Compass = component(figures.find(f => f.id === 'compass'), 'Compass');
export const Check = component(figures.find(f => f.id === 'check'), 'Check');
export const Warning = component(figures.find(f => f.id === 'warning'), 'Warning');
export const Muted = component(figures.find(f => f.id === 'muted'), 'Muted');
export const Drive = component(figures.find(f => f.id === 'drive'), 'Drive');
export const Aperture = component(figures.find(f => f.id === 'aperture'), 'Aperture');
export const Tape = component(figures.find(f => f.id === 'tape'), 'Tape');
export const Engine = component(figures.find(f => f.id === 'engine'), 'Engine');
export const Planetary = component(figures.find(f => f.id === 'planetary'), 'Planetary');
export const Rack = component(figures.find(f => f.id === 'rack'), 'Rack');
