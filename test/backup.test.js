import test from 'node:test';
import assert from 'node:assert/strict';
import { pack, unpack, unpackFile } from '../src/backup.js';
import { newSync } from '../src/sync.js';

const order = { id: 'a1', no: 101, cid: 'c1', name: 'احمد', phone: '0700555010', g: 'piran', qty: 2, st: 1, price: 1200, paid: 500, due: '2026-12-30', m: { ch: 40 } };
const cust = { id: 'c1', name: 'احمد', phone: '0700555010', m: { piran: { ch: 40 } } };
const shop = { name: 'نمونه', cur: 'افغانی', unit: 'انچ', cap: 3, off: [5] };
const book = (o = {}, s = {}) => ({ sync: newSync(), shop: { ...shop, ...s }, orders: new Map([['a1', { ...order, ...o }]]), custs: new Map([['c1', cust]]) });
const read = b => unpackFile(pack(b), ['piran']);

test('a book survives the round trip', () => {
  assert.deepEqual(read(book()), book());
  assert.deepEqual(unpack(pack(book())), book());
});
test('foreign, broken and newer files are refused', () => {
  for (const t of ['', '{}', '[]', 'null', '{"app":"afghan-khayati","v":99,"orders":[],"custs":[]}']) assert.throws(() => unpackFile(t, ['piran']));
});
test('bad records are refused', () => {
  for (const o of [{ g: 'constructor' }, { st: 9 }, { id: 'a:b' }, { due: 'فردا' }, { paid: '5' }, { m: null }]) assert.throws(() => read(book(o)));
  assert.throws(() => read(book({}, { cur: '<img src=x>' })));
});
