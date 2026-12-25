// یکی کردن دفتر چند تلفون. هر چیز یک کلید دارد: shop، o_<سفارش>، c_<مشتری>
// و یک شمارهٔ t که با هر تغییر بزرگ‌تر می‌شود؛ t بزرگ‌تر برنده است.
export const newSync = () => ({ uid: '', on: false, cur: 0, dirty: {}, del: {}, shopT: 0 });
const list = (b, key) => (key[0] === 'o' ? b.orders : b.custs), id = key => key.slice(2);

export const tOf = (b, key) => key === 'shop' ? b.sync.shopT : list(b, key).get(id(key))?.t || b.sync.del[key] || 0;
export const keysOf = b => [...(b.shop ? ['shop'] : []), ...[...b.orders.keys()].map(k => 'o_' + k), ...[...b.custs.keys()].map(k => 'c_' + k)];

function set(b, key, rec, t) {
  if (key === 'shop') { b.shop = rec; b.sync.shopT = t; return; }
  if (rec) { list(b, key).set(id(key), { ...rec, t }); delete b.sync.del[key]; }
  else { list(b, key).delete(id(key)); if (b.sync.uid) b.sync.del[key] = t; }
}
// تغییر در همین تلفون؛ rec = null یعنی پاک کردن
export function put(b, key, rec, now = Date.now()) {
  set(b, key, rec, Math.max(now, tOf(b, key) + 1));
  if (b.sync.uid) b.sync.dirty[key] = 1;
}
// آنچه به سرور می‌رود
export function item(b, key) {
  const rec = key === 'shop' ? b.shop : list(b, key).get(id(key));
  return { t: tOf(b, key), d: rec ? JSON.stringify(rec) : '' };
}
// آنچه از سرور می‌آید؛ true اگر دفتر عوض شد
export function merge(b, key, { t, d }, valid) {
  if (!/^(shop|[oc]_[\w-]+)$/.test(key) || !Number.isFinite(t) || t <= tOf(b, key)) return false;
  let rec = null;
  if (d) { try { rec = JSON.parse(d); } catch { return false; } if (!valid(key, rec)) return false; }
  if (key === 'shop' && !rec) return false;
  set(b, key, rec, t);
  delete b.sync.dirty[key];
  return true;
}
// دفتر این تلفون به یک حساب وصل می‌شود و همه‌اش باید بالا برود
export function claim(b, uid) {
  b.sync = { ...newSync(), uid, on: true, shopT: b.shop ? b.sync.shopT || 1 : 0 };
  for (const k of keysOf(b)) { if (k !== 'shop' && !tOf(b, k)) list(b, k).get(id(k)).t = 1; b.sync.dirty[k] = 1; }
}
// برگرداندن پشتیبان: هر چه در فایل نیست پاک می‌شود
export function replaceAll(b, from, now = Date.now()) {
  const keep = new Set(keysOf(from));
  for (const k of keysOf(b)) if (k !== 'shop' && !keep.has(k)) put(b, k, null, now);
  for (const k of keep) put(b, k, k === 'shop' ? from.shop : list(from, k).get(id(k)), now);
}
