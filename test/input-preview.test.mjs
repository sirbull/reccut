import test from 'node:test';
import assert from 'node:assert/strict';
import { createInputPreview } from '../src/renderer/recorder/inputPreview.js';

test('preview highlights simultaneous physical keys and releases each independently', () => {
  const target = new EventTarget();
  let enabled = true, keyboard = 'half', updates = 0;
  const preview = createInputPreview({ target, enabled: () => enabled, keyboard: () => keyboard, onChange: () => updates++ });
  const send = (type, code, props = {}) => target.dispatchEvent(Object.assign(new Event(type), { code, ...props }));
  try {
    send('keydown', 'KeyW'); send('keydown', 'KeyD');
    assert.deepEqual([...preview.held], ['W', 'D']);
    send('keydown', 'KeyW', { repeat: true });
    assert.equal(updates, 2);
    send('keyup', 'KeyW');
    assert.deepEqual([...preview.held], ['D']);
    send('keydown', 'KeyJ');
    assert.deepEqual([...preview.held], ['D'], 'the unselected half stays dark');
    keyboard = 'full';
    send('keydown', 'KeyJ'); send('keydown', 'ArrowLeft');
    assert.deepEqual([...preview.held], ['D', 'J', 'ArrowLeft']);
    send('blur');
    assert.equal(preview.held.size, 0, 'switching apps cannot leave keys stuck');
    enabled = false;
    send('keydown', 'KeyW');
    assert.equal(preview.held.size, 0, 'preview is inactive while recording or outside the Record room');
  } finally { preview.dispose(); }
});

test('preview respects both modifier keys, focus changes and private text fields', () => {
  const target = new EventTarget();
  const preview = createInputPreview({ target, enabled: () => true, keyboard: () => 'full', onChange() {} });
  const send = (type, code) => target.dispatchEvent(Object.assign(new Event(type), { code }));
  const originalDocument = globalThis.document;
  globalThis.document = { activeElement: { tagName: 'BODY' }, hasFocus: () => true, querySelector: () => null };
  try {
    send('keydown', 'ShiftLeft'); send('keydown', 'ShiftRight'); send('keyup', 'ShiftLeft');
    assert.deepEqual([...preview.held], ['Shift']);
    send('keyup', 'ShiftRight');
    assert.equal(preview.held.size, 0);
    send('keydown', 'KeyA'); send('focusin');
    assert.equal(preview.held.size, 0);
    document.activeElement = { tagName: 'INPUT', type: 'password' };
    send('keydown', 'KeyW');
    assert.equal(preview.held.size, 0, 'text entry is never collected by the preview');
    document.activeElement = { tagName: 'BODY' };
    document.querySelector = () => ({});
    send('keydown', 'KeyW');
    assert.equal(preview.held.size, 0, 'dialogs keep their keyboard');
  } finally {
    preview.dispose();
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  }
});
