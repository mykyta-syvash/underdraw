/*
 * underdraw: drafting figures for the web. Each figure shows the geometry it is built from and
 * dimensions that measure themselves, live. Zero dependencies.
 *
 *   import { gear } from 'underdraw';
 *   const figure = gear(element, { play: true });
 *   figure.update({ theme: 'dark' });
 *   figure.destroy();
 */
import { mount } from './engine.js';
import uploadDef from './figures/upload.js';
import lockDef from './figures/lock.js';
import pinDef from './figures/pin.js';
import gearDef from './figures/gear.js';
import messageDef from './figures/message.js';
import searchDef from './figures/search.js';
import gaugeDef from './figures/gauge.js';
import syncDef from './figures/sync.js';
import plugDef from './figures/plug.js';
import chartDef from './figures/chart.js';
import sparkDef from './figures/spark.js';
import clockDef from './figures/clock.js';
import cardDef from './figures/card.js';
import bellDef from './figures/bell.js';
import globeDef from './figures/globe.js';
import databaseDef from './figures/database.js';
import cursorDef from './figures/cursor.js';
import pageDef from './figures/page.js';
import shieldDef from './figures/shield.js';
import usersDef from './figures/users.js';
import workflowDef from './figures/workflow.js';
import toggleDef from './figures/toggle.js';
import calendarDef from './figures/calendar.js';
import donutDef from './figures/donut.js';
import keyDef from './figures/key.js';
import boltDef from './figures/bolt.js';
import funnelDef from './figures/funnel.js';
import codeDef from './figures/code.js';
import rocketDef from './figures/rocket.js';
import receiptDef from './figures/receipt.js';
import agentDef from './figures/agent.js';
import trendDef from './figures/trend.js';
import layersDef from './figures/layers.js';
import videoDef from './figures/video.js';
import puzzleDef from './figures/puzzle.js';
import supportDef from './figures/support.js';
import laptopDef from './figures/laptop.js';
import phoneDef from './figures/phone.js';
import terminalDef from './figures/terminal.js';
import serverDef from './figures/server.js';
import branchDef from './figures/branch.js';
import hubDef from './figures/hub.js';
import mailDef from './figures/mail.js';
import hourglassDef from './figures/hourglass.js';
import signalDef from './figures/signal.js';
import folderDef from './figures/folder.js';
import compassDef from './figures/compass.js';
import checkDef from './figures/check.js';
import warningDef from './figures/warning.js';
import mutedDef from './figures/muted.js';
import driveDef from './figures/drive.js';
import apertureDef from './figures/aperture.js';
import tapeDef from './figures/tape.js';
import engineDef from './figures/engine.js';
import planetaryDef from './figures/planetary.js';
import rackDef from './figures/rack.js';

export { mount, DEFAULTS, CSS } from './engine.js';
export { measure, trueLabel } from './measure.js';
export { audit } from './audit.js';

/** Every figure definition, heroes first. Pass one to mount() or use it to build a gallery. */
export const figures = [driveDef, apertureDef, tapeDef, engineDef, planetaryDef, rackDef, uploadDef, lockDef, pinDef, gearDef, messageDef, searchDef, gaugeDef, syncDef, plugDef, chartDef, sparkDef, clockDef, cardDef, bellDef, globeDef, databaseDef, cursorDef, pageDef, shieldDef, usersDef, workflowDef, toggleDef, calendarDef, donutDef, keyDef, boltDef, funnelDef, codeDef, rocketDef, receiptDef, agentDef, trendDef, layersDef, videoDef, puzzleDef, supportDef, laptopDef, phoneDef, terminalDef, serverDef, branchDef, hubDef, mailDef, hourglassDef, signalDef, folderDef, compassDef, checkDef, warningDef, mutedDef];

const bind = def => (element, options) => mount(element, def, options);
/** A cloud built from three circles, with an arrow through it. The arrow lifts out of the cloud and settles back. */
export const upload = bind(uploadDef);
/** A padlock with a keyhole. The shackle lifts and swings open; the height re-measures from 152 to 174. */
export const lock = bind(lockDef);
/** A map pin cut from a circle and two tangents. The pin drops onto its point and the tip angle follows. */
export const pin = bind(pinDef);
/** An eight-tooth gear with four bolt holes. The gear turns; the 45° pitch and the bolt circle turn with it. */
export const gear = bind(gearDef);
/** A speech bubble with three dots. The dots hop in turn, the way someone types. */
export const message = bind(messageDef);
/** A magnifier: a ring and a handle at 45°. The lens circles over what it is looking for. */
export const search = bind(searchDef);
/** A dial with a needle at 30%. The needle sweeps up the scale; the angle reads the value. */
export const gauge = bind(gaugeDef);
/** Two arrows chasing each other round a circle. The arrows turn; each still spans 130°. */
export const sync = bind(syncDef);
/** A plug on its cord and a wall socket. The plug slides in; the gap closes to zero and reads live. */
export const plug = bind(plugDef);
/** Five bars on a baseline. The bars grow in turn; the tallest is measured. */
export const chart = bind(chartDef);
/** A four-point spark drawn from four arcs, and a small one. The spark breathes; the arc radius follows. */
export const spark = bind(sparkDef);
/** A clock face at 10:10. The hands run; the angle between them is measured. */
export const clock = bind(clockDef);
/** A payment card with a chip. The card flips to its back; the width foreshortens and re-measures. */
export const card = bind(cardDef);
/** A notification bell. The bell swings on its pivot and the clapper strikes. */
export const bell = bind(bellDef);
/** A globe of meridians and parallels. The globe turns; the readout gives the longitude. */
export const globe = bind(globeDef);
/** A stack of three discs. The discs part; the gaps between them are measured. */
export const database = bind(databaseDef);
/** A selected card with handles, and two cursors. A guest cursor resizes the selection; width and height follow. */
export const cursor = bind(cursorDef);
/** A page with a folded corner and lines of text. The lines type in; the readout counts characters. */
export const page = bind(pageDef);
/** A shield with a check. A scan sweeps the shield, then it reads verified. */
export const shield = bind(shieldDef);
/** Three avatars and an invite button. A fourth seat joins the team. */
export const users = bind(usersDef);
/** A trigger, a condition and two outcomes. A token runs the flow and takes the if or the else. */
export const workflow = bind(workflowDef);
/** A feature-flag switch. The flag flips off and on. */
export const toggle = bind(toggleDef);
/** A month view of November with today marked. A booking moves from date to date. */
export const calendar = bind(calendarDef);
/** A donut chart of four plans. The shares rebalance and always sum to 100. */
export const donut = bind(donutDef);
/** An API key with three teeth. The teeth are cut one by one. */
export const key = bind(keyDef);
/** A lightning bolt. The bolt fills with charge; the level is measured. */
export const bolt = bind(boltDef);
/** A four-stage funnel. Dots fall through; each stage keeps its true share. */
export const funnel = bind(funnelDef);
/** Braces around lines of code. The lines type in and the caret follows. */
export const code = bind(codeDef);
/** A rocket on its pad. The rocket lifts off; the altitude re-measures. */
export const rocket = bind(rocketDef);
/** A receipt in a printer slot. The receipt prints out of the slot. */
export const receipt = bind(receiptDef);
/** A prompt bar over a layout. The prompt is sent and the layout builds from its wireframe. */
export const agent = bind(agentDef);
/** A rising line chart with a tooltip. The line draws to the latest value. */
export const trend = bind(trendDef);
/** Three stacked layers. The stack spreads; the gaps are measured. */
export const layers = bind(layersDef);
/** A video player with a play button. It plays; the progress bar and the time move together. */
export const video = bind(videoDef);
/** Two puzzle pieces joined. One piece comes out; the gap is measured. */
export const puzzle = bind(puzzleDef);
/** A headset with a microphone boom. A call starts and the voice bars move. */
export const support = bind(supportDef);
/** A laptop, front view, lid open at 105°. The lid closes flat and opens again. */
export const laptop = bind(laptopDef);
/** A phone with a feed on screen. The feed scrolls. */
export const phone = bind(phoneDef);
/** A terminal window. Commands run line by line. */
export const terminal = bind(terminalDef);
/** A rack of three servers. The load bars rise and fall. */
export const server = bind(serverDef);
/** A feature branch beside main. CI runs and the branch merges back. */
export const branch = bind(branchDef);
/** A hub with six integrations. The integrations sync one by one. */
export const hub = bind(hubDef);
/** A closed envelope. The flap opens on an empty envelope: 0. */
export const mail = bind(mailDef);
/** An hourglass with 70% of its sand left. The sand runs out. */
export const hourglass = bind(hourglassDef);
/** A full wifi signal. The bars drop away to none. */
export const signal = bind(signalDef);
/** A folder. The folder opens on nothing: 0 files. */
export const folder = bind(folderDef);
/** A compass with its needle. The needle hunts for north; the bearing reads N/E/W. */
export const compass = bind(compassDef);
/** A check in a disc. The check draws in. */
export const check = bind(checkDef);
/** An equilateral warning sign. The sign shakes and retries. */
export const warning = bind(warningDef);
/** A bell with a slash. The bell rings, then the slash crosses it out. */
export const muted = bind(mutedDef);
/** A train of four spur gears, Z12 to Z10. The pointer sets the speed; each rpm follows the tooth counts. */
export const drive = bind(driveDef);
/** A seven-blade iris beside an f-stop scale. The pointer picks a stop, from f/1.4 to f/16; the opening is measured. */
export const aperture = bind(apertureDef);
/** A clear cassette whose tape packs keep their area as they wind. The pointer shuttles the tape; the counter and the pack radii follow. */
export const tape = bind(tapeDef);
/** A horizontal steam engine with its flywheel. The pointer sets the rpm; the stroke and rod length stay true. */
export const engine = bind(engineDef);
/** A planetary gear set: sun Z12, three planets, ring Z36. The pointer drives the sun; the carrier turns at a true 4:1. */
export const planetary = bind(planetaryDef);
/** A rack and pinion over a scale. The pointer moves the carriage; the pinion rolls without slipping. */
export const rack = bind(rackDef);
