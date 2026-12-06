// Boot and the one loop: input is read every frame, the world advances in fixed 1/60 s steps
// (several in a slow frame, none in a fast one), and the renderer paints what is there. The game
// moves between three screens: title, play and game over.
// ?seed=N fixes the random events. ?shot=start|play|survey|station|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets window.__shotReady.
import { BEST_KEY, SHIPS } from './config.js';
import { createRandom } from './random.js';
import { createWorld } from './world.js';
import {
  ACTION_BACK, ACTION_CONFIRM, ACTION_DEEP, ACTION_FLY, ACTION_SCAN, ACTION_SELL, ACTION_SURVEY, createInput,
} from './input.js';
import { createAudio } from './audio.js';
import { createRenderer, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

const MAX_FRAME = 0.25;
const STEP = 1 / 60;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));
const renderer = createRenderer(canvas);
const audio = createAudio();
world.state.seed = seed;

function announce(message) {
  status.textContent = message;
}

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, world);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function hitRegion(x, y) {
  const regs = renderer.getRegions();
  for (let i = regs.length - 1; i >= 0; i--) {
    const r = regs[i];
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r;
  }
  return null;
}

function doAction(action, data) {
  const s = world.state;
  audio.unlock();
  if (s.screen === SCREEN_TITLE) {
    if (action === 'ship') {
      s.shipId = data;
      s.ship = SHIPS.find((sh) => sh.id === data);
      audio.click();
    } else if (action === 'start' || action === ACTION_CONFIRM) {
      audio.fly();
      audio.startPad();
      world.startGame(s.shipId);
      announce(`Playing. Chart the Veil Reach before sol 120.`);
    }
    return;
  }
  if (s.screen === SCREEN_OVER) {
    if (action === ACTION_CONFIRM || action === 'start') {
      world.startGame(s.shipId);
      announce('Playing again.');
    }
    return;
  }
  // Play screen.
  switch (action) {
    case 'system': {
      const route = world.planRoute(data);
      if (route) {
        s.route = route;
        s.targetId = data;
        audio.click();
        announce(`Route to ${route.to.name}: ${route.ly} light years, ${route.net} fuel net, ${route.sols} sols.`);
      }
      break;
    }
    case 'enter-system':
      s.view = 'system';
      s.selectedSite = null;
      audio.click();
      break;
    case 'back-galaxy':
      s.view = 'galaxy';
      s.selectedSite = null;
      audio.click();
      break;
    case 'site':
      s.selectedSite = data;
      audio.click();
      break;
    case 'fly': {
      const dest = s.route ? s.route.to.name : '';
      if (s.route && world.flyTo(s.route.to.id)) {
        audio.fly();
        announce(`Flying to ${dest}.`);
      } else {
        audio.bad();
      }
      break;
    }
    case 'cancel-route':
      s.route = null;
      s.targetId = null;
      audio.click();
      break;
    case 'scan':
      if (s.selectedSite && world.scanSite(s.selectedSite)) audio.scan();
      else audio.bad();
      break;
    case 'survey':
      if (s.selectedSite && world.surveySite(s.selectedSite)) audio.discover();
      else audio.bad();
      break;
    case 'deep':
      if (s.selectedSite && world.deepSurvey(s.selectedSite)) audio.discover();
      else audio.bad();
      break;
    case 'buy-fuel':
      if (world.buyFuel(20)) audio.coin();
      else audio.bad();
      break;
    case 'sell':
      if (world.sellCargo() > 0) audio.coin();
      else audio.bad();
      break;
    case 'deliver':
      if (world.deliverContract(data)) audio.coin();
      else audio.bad();
      break;
    case 'buy-upgrade':
      if (world.buyUpgrade(data)) audio.feat();
      else audio.bad();
      break;
    case ACTION_SCAN:
      if (s.selectedSite && world.scanSite(s.selectedSite)) audio.scan();
      break;
    case ACTION_SURVEY:
      if (s.selectedSite && world.surveySite(s.selectedSite)) audio.discover();
      break;
    case ACTION_DEEP:
      if (s.selectedSite && world.deepSurvey(s.selectedSite)) audio.discover();
      break;
    case ACTION_FLY:
      if (s.route && world.flyTo(s.route.to.id)) audio.fly();
      break;
    case ACTION_SELL:
      if (world.sellCargo() > 0) audio.coin();
      break;
    case ACTION_BACK:
      if (s.view === 'system') {
        s.view = 'galaxy';
        s.selectedSite = null;
      }
      break;
    case ACTION_CONFIRM:
      if (s.view === 'galaxy' && s.route) {
        if (world.flyTo(s.route.to.id)) audio.fly();
      } else if (s.view === 'galaxy') {
        s.view = 'system';
      }
      break;
    default:
      break;
  }
  if (s.screen === SCREEN_OVER) announce(`Season over. Final score ${world.score()}.`);
}

function runGame() {
  const input = createInput(canvas);
  world.state.best = readBest();
  let screen = SCREEN_TITLE;
  let accumulator = 0;
  let last = performance.now();

  // Ship picker keys on the title screen.
  canvas.addEventListener('keydown', (event) => {
    const s = world.state;
    if (s.screen !== SCREEN_TITLE) return;
    const idx = ['1', '2', '3'].indexOf(event.key);
    if (idx >= 0) {
      s.shipId = SHIPS[idx].id;
      s.ship = SHIPS[idx];
      audio.click();
    }
  });

  function frame(now) {
    const dt = Math.min(MAX_FRAME, (now - last) / 1000);
    last = now;
    const s = world.state;
    if (s.screen !== screen) {
      screen = s.screen;
      announce(screen === SCREEN_PLAY ? 'Playing.' : screen === SCREEN_OVER ? `Season over. Score ${world.score()}.` : 'Starfall Chart title screen.');
    }
    const { actions, clicks } = input.read();
    for (const click of clicks) {
      const r = hitRegion(click.x, click.y);
      if (r) doAction(r.action, r.data);
    }
    for (const action of actions) doAction(action, null);
    accumulator += dt;
    while (accumulator >= STEP) {
      world.update(STEP);
      accumulator -= STEP;
    }
    renderer.draw(s, world);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
