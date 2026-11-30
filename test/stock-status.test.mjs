import test from 'node:test';
import assert from 'node:assert/strict';
import { stockServiceStatus } from '../src/shared/stockStatus.js';
const magnific = { name: 'Magnific', enabled: true, signIn: true, signedIn: true, costsCredits: true, costAccepted: false };

test('a signed-in Magnific account needs activation, not another sign-in', () => {
  const status = stockServiceStatus(magnific);
  assert.equal(status.state, 'activation');
  assert.match(status.label, /Signed in/);
  assert.match(status.reason, /Enable stock tools/);
  assert.equal(stockServiceStatus({ ...magnific, costAccepted: true }).state, 'ready');
});

test('connection instructions follow the missing prerequisite', () => {
  assert.equal(stockServiceStatus({ ...magnific, signedIn: false }).state, 'sign-in');
  assert.equal(stockServiceStatus({ ...magnific, enabled: false }).state, 'disabled');
  assert.equal(stockServiceStatus({ ...magnific, approvalRequired: true }).state, 'approval');
  const keySource = { name: 'Pixabay', enabled: true, requiresKey: true, hasKey: false };
  assert.equal(stockServiceStatus(keySource).state, 'key');
  assert.equal(stockServiceStatus({ ...keySource, hasKey: true }).state, 'ready');
  assert.equal(stockServiceStatus({ name: 'Openverse', enabled: true }).state, 'ready');
});
