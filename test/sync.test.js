import test from 'node:test';
import assert from 'node:assert/strict';
import { claim, item, merge, newSync, put, replaceAll } from '../src/sync.js';

const book = () => ({ shop: null, orders: new Map(), custs: new Map(), sync: newSync() });
const phone = () => { const b = book(); claim(b, 'u'); return b; };
const send = (from, to, key) => merge(to, key, item(from, key), () => true);

test('the later edit wins on both phones', () => {
  const a = phone(), b = phone();
  put(a, 'o_1', { id: '1', st: 0 }, 100); send(a, b, 'o_1');
  put(b, 'o_1', { id: '1', st: 1 }, 50); // ساعت این تلفون عقب است
  assert.equal(send(a, b, 'o_1'), false);
  assert.equal(send(b, a, 'o_1'), true);
  assert.equal(a.orders.get('1').st, 1);
});
test('a deleted order does not come back', () => {
  const a = phone(), b = phone();
  put(a, 'o_1', { id: '1' }, 100); send(a, b, 'o_1');
  put(a, 'o_1', null, 200);
  assert.equal(send(b, a, 'o_1'), false);
  send(a, b, 'o_1');
  assert.equal(a.orders.size + b.orders.size, 0);
});
test('an existing book is queued when it joins an account', () => {
  const a = book(); put(a, 'shop', { name: 'x' }, 5); put(a, 'c_1', { id: '1' }, 5); a.orders.set('9', { id: '9' });
  claim(a, 'u');
  assert.deepEqual(Object.keys(a.sync.dirty).sort(), ['c_1', 'o_9', 'shop']);
  assert.ok(item(a, 'o_9').t > 0);
});
test('restoring a backup removes what the file lacks', () => {
  const a = phone(), f = book(); put(a, 'o_1', { id: '1' }, 5); f.orders.set('2', { id: '2' });
  replaceAll(a, f, 10);
  assert.deepEqual([...a.orders.keys()], ['2']); assert.equal(item(a, 'o_1').d, '');
});
test('bad records and keys from the server are ignored', () => {
  const a = phone();
  assert.equal(merge(a, 'o_1', { t: 5, d: '{bad' }, () => true), false);
  assert.equal(merge(a, '__proto__', { t: 5, d: '{}' }, () => true), false);
  assert.equal(merge(a, 'o_1', { t: 5, d: '{}' }, () => false), false);
});
