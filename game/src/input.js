// Keyboard + mouse input: one frame of edges (pressed keys, clicks) for main.js.
// Clicks are reported in canvas pixels; main.js maps them to buttons and map nodes.
export const ACTION_CONFIRM = 'confirm';
export const ACTION_BACK = 'back';
export const ACTION_SCAN = 'scan';
export const ACTION_SURVEY = 'survey';
export const ACTION_DEEP = 'deep';
export const ACTION_FLY = 'fly';
export const ACTION_SELL = 'sell';
export const ACTION_PAUSE = 'pause';

const KEY_ACTIONS = {
  Enter: ACTION_CONFIRM,
  ' ': ACTION_CONFIRM,
  Escape: ACTION_BACK,
  Backspace: ACTION_BACK,
  s: ACTION_SCAN,
  S: ACTION_SCAN,
  e: ACTION_SURVEY,
  E: ACTION_SURVEY,
  d: ACTION_DEEP,
  D: ACTION_DEEP,
  f: ACTION_FLY,
  F: ACTION_FLY,
  v: ACTION_SELL,
  V: ACTION_SELL,
  p: ACTION_PAUSE,
  P: ACTION_PAUSE,
};

export function createInput(canvas) {
  const pressed = new Set(); // keys pressed since last read, consumed once
  const held = new Set();
  const clicks = []; // {x, y} canvas pixels since last read
  const moves = []; // mouse positions for hover

  function toCanvas(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function onKeyDown(event) {
    if (event.repeat) return;
    const action = KEY_ACTIONS[event.key];
    if (action) {
      pressed.add(action);
      event.preventDefault();
    }
    held.add(event.key);
  }

  function onClick(event) {
    clicks.push(toCanvas(event));
  }

  function onMove(event) {
    const p = toCanvas(event);
    moves.push(p);
    if (moves.length > 4) moves.shift();
  }

  canvas.tabIndex = 0;
  canvas.addEventListener('keydown', onKeyDown);
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('mousemove', onMove);

  return {
    // Drain this frame's edges; call once per frame from main.js.
    read() {
      const out = { actions: [...pressed], clicks: clicks.splice(0), mouse: moves[moves.length - 1] || null };
      pressed.clear();
      return out;
    },
    has(action) {
      return pressed.has(action);
    },
  };
}
