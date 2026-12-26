import { newSync } from './sync.js';
// دفتر دکان یک متن JSON است؛ همین شکل هم در تلفون ذخیره می‌شود و هم در فایل پشتیبان.
export const VERSION = 1;
const CUR = ['افغانی', 'یورو', 'دالر', 'تومان', 'کلدار'], UNIT = ['انچ', 'سانتی'];

export const pack = b => JSON.stringify({ app: 'afghan-khayati', v: VERSION, shop: b.shop, orders: [...b.orders.values()], custs: [...b.custs.values()], sync: b.sync });

export function unpack(text) {
  const x = JSON.parse(text);
  if (x?.app !== 'afghan-khayati' || !(x.v <= VERSION) || !Array.isArray(x.orders) || !Array.isArray(x.custs)) throw new Error('not a shop book');
  const byId = l => new Map(l.map(r => [r.id, r]));
  return { shop: x.shop || null, orders: byId(x.orders), custs: byId(x.custs), sync: { ...newSync(), ...x.sync } };
}

const id = s => typeof s === 'string' && /^[\w-]+$/.test(s), str = s => typeof s === 'string', n = v => Number.isFinite(v) && v >= 0;
const obj = o => !!o && typeof o === 'object' && !Array.isArray(o), sizes = m => obj(m) && Object.values(m).every(n);
const okOrder = (o, G) => obj(o) && id(o.id) && n(o.no) && str(o.name) && str(o.phone) && G.includes(o.g) && [0, 1, 2, 3, 4].includes(o.st) && n(o.qty) && n(o.price) && n(o.paid) && /^\d{4}-\d\d-\d\d$/.test(o.due) && sizes(o.m);
const okCust = (c, G) => obj(c) && id(c.id) && str(c.name) && str(c.phone) && obj(c.m) && Object.entries(c.m).every(([g, m]) => G.includes(g) && sizes(m));
const okShop = s => obj(s) && CUR.includes(s.cur) && UNIT.includes(s.unit) && n(s.cap) && Array.isArray(s.off) && s.off.every(d => [0, 1, 2, 3, 4, 5, 6].includes(d));
// یک رکورد که از حساب می‌آید
export const okRecord = (key, r, G) => key === 'shop' ? okShop(r) : r?.id === key.slice(2) && (key[0] === 'o' ? okOrder(r, G) : okCust(r, G));

// فایل پشتیبان از بیرون می‌آید، پس پیش از قبول کردن هر خانه بررسی می‌شود. garments: نام‌های لباس شناخته‌شده
export function unpackFile(text, garments) {
  const b = unpack(text);
  if (![...b.orders.values()].every(o => okOrder(o, garments)) || ![...b.custs.values()].every(c => okCust(c, garments)) || (b.shop && !okShop(b.shop))) throw new Error('bad record');
  return { ...b, sync: newSync() };
}
