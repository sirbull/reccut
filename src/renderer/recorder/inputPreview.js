// Focused-window preview only. These presses never enter recording data or IPC.
import { FULL_KEYBOARD_ROWS, KEYBOARD_ROWS } from '../../shared/model.js';
import { commandsBlocked } from '../keyboard.js';

const names = (rows) => new Set(rows.flatMap((row) => row.keys.map(([name]) => name)));
const halfKeys = names(KEYBOARD_ROWS), fullKeys = names(FULL_KEYBOARD_ROWS);
const keyName = (code) => code.replace(/^Key([A-Z])$/, '$1').replace(/^Digit([0-9])$/, '$1')
  .replace(/^(Shift|Control|Alt|Meta)(Left|Right)$/, '$1');

export function createInputPreview({ target, enabled, keyboard, onChange }) {
  const pressed = new Map(), held = new Set();
  const refresh = () => {
    held.clear();
    for (const name of pressed.values()) held.add(name);
    onChange();
  };
  const reset = () => {
    if (!pressed.size) return;
    pressed.clear();
    refresh();
  };
  const down = (event) => {
    if (!enabled() || commandsBlocked(event)) return reset();
    const allowed = keyboard() === 'full' ? fullKeys : halfKeys;
    const name = keyName(event.code || '');
    if (event.repeat || !allowed.has(name) || pressed.has(event.code)) return;
    pressed.set(event.code, name);
    refresh();
  };
  const up = (event) => { if (pressed.delete(event.code)) refresh(); };
  const listeners = { keydown: down, keyup: up, blur: reset, focusin: reset };
  for (const [type, listener] of Object.entries(listeners)) target.addEventListener(type, listener, true);
  return { held, reset, dispose() {
    reset();
    for (const [type, listener] of Object.entries(listeners)) target.removeEventListener(type, listener, true);
  } };
}
