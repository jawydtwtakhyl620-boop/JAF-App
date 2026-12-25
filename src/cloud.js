// حساب اختیاری با Firebase. SDK فقط وقتی می‌آید که کسی حساب داشته باشد یا بخواهد بسازد.
import fileConfig from './firebase-config.js';
import { claim, item, merge, newSync } from './sync.js';

const config = import.meta.env.VITE_FIREBASE ? JSON.parse(import.meta.env.VITE_FIREBASE) : fileConfig;
export const enabled = !!config;
export const state = { user: null, note: '' };

let F, A, auth, db, stop = null, host, flushing = false, again = false;
// host: { book(), save(), changed(), account(), otherAccount(), valid(key, rec) }
export const attach = h => { host = h; if (enabled && h.book().sync.on) ready().catch(() => note('انترنت نیست؛ تغییرها بعداً می‌رود.')); };
const note = t => { state.note = t; host.account(); };
const items = uid => F.collection(db, 'shops', uid, 'items');

let boot;
function ready() {
  return boot ??= (async () => {
    const [app, a, f] = await Promise.all([import('firebase/app'), import('firebase/auth'), import('firebase/firestore')]);
    A = a; F = f;
    const x = app.initializeApp(config);
    auth = A.initializeAuth(x, { persistence: [A.indexedDBLocalPersistence, A.browserLocalPersistence] });
    auth.languageCode = 'fa';
    db = F.getFirestore(x);
    if (import.meta.env.VITE_FIREBASE_EMULATOR) { A.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(db, '127.0.0.1', 8085); }
    A.onAuthStateChanged(auth, onUser);
    await auth.authStateReady();
  })().catch(e => { boot = null; throw e; });
}

function onUser(u) {
  stop?.(); stop = null; state.user = u;
  const b = host.book();
  if (!u) return note('');
  if (b.sync.uid && b.sync.uid !== u.uid) { note(''); return host.otherAccount(); }
  if (!b.sync.uid) claim(b, u.uid);
  b.sync.on = true; host.save(); listen(u.uid);
}

function listen(uid) {
  note('در حال یکی کردن دفتر…');
  // یک دقیقه عقب‌تر، تا چیزی در مرز زمان جا نماند؛ تکراری‌ها را t رد می‌کند
  const from = F.Timestamp.fromMillis(Math.max(0, host.book().sync.cur - 60000));
  stop = F.onSnapshot(F.query(items(uid), F.where('s', '>=', from), F.orderBy('s')), snap => {
    const b = host.book(); let changed = false, moved = false;
    for (const c of snap.docChanges()) {
      if (c.type === 'removed' || c.doc.metadata.hasPendingWrites) continue;
      const x = c.doc.data(), s = x.s?.toMillis() || 0;
      if (merge(b, c.doc.id, x, host.valid)) changed = true;
      if (s > b.sync.cur) { b.sync.cur = s; moved = true; }
    }
    if (changed || moved) host.save();
    if (changed) host.changed();
    if (!snap.metadata.fromCache) flush();
  }, () => note('یکی کردن دفتر قطع شد. اپ را دوباره باز کن.'));
}

export async function flush() {
  if (!stop || !state.user) return;
  if (flushing) { again = true; return; }
  flushing = true;
  const uid = state.user.uid;
  try {
    do {
      again = false;
      const b = host.book(), keys = Object.keys(b.sync.dirty).slice(0, 200);
      if (keys.length) note('در حال فرستادن…');
      await Promise.all(keys.map(async key => {
        const x = item(b, key), ref = F.doc(items(uid), key);
        try { await F.setDoc(ref, { ...x, s: F.serverTimestamp() }); }
        catch (e) {
          // قانون سرور نوشتهٔ کهنه را رد می‌کند؛ آن وقت نسخهٔ سرور را بگیر
          if (e.code !== 'permission-denied') throw e;
          const cur = await F.getDoc(ref);
          if (!cur.exists() || cur.data().t <= x.t) throw e;
          if (merge(b, key, cur.data(), host.valid)) host.changed();
        }
        if (item(b, key).t === x.t) delete b.sync.dirty[key];
      }));
      if (keys.length) host.save(true);
      if (Object.keys(b.sync.dirty).length) again = true;
    } while (again && stop);
    note('دفتر در حساب نگه داشته شد.');
  } catch { note('بعضی تغییرها به حساب نرفت؛ با تغییر بعدی دوباره امتحان می‌شود.'); }
  finally { flushing = false; }
}

const FA = { 'auth/invalid-email': 'ایمیل درست نیست.', 'auth/email-already-in-use': 'این ایمیل حساب دارد. «ورود» را بزن.', 'auth/weak-password': 'رمز باید کم از کم ۶ حرف باشد.', 'auth/invalid-credential': 'ایمیل یا رمز درست نیست.', 'auth/wrong-password': 'رمز درست نیست.', 'auth/user-not-found': 'ایمیل یا رمز درست نیست.', 'auth/missing-password': 'رمز را بنویس.', 'auth/too-many-requests': 'زیاد امتحان شد. چند دقیقه بعد دوباره بزن.', 'auth/network-request-failed': 'انترنت نیست.' };
const run = async f => { try { await ready(); return await f(); } catch (e) { throw new Error(FA[e?.code] || 'نشد. انترنت را ببین و دوباره امتحان کن.'); } };

export const signIn = (email, pass) => run(() => A.signInWithEmailAndPassword(auth, email, pass));
export const signUp = (email, pass) => run(async () => { const r = await A.createUserWithEmailAndPassword(auth, email, pass); A.sendEmailVerification(r.user).catch(() => {}); });
export const resetPass = email => run(() => A.sendPasswordResetEmail(auth, email));
export const signOut = () => run(async () => { const b = host.book(); if (b.sync.uid === state.user?.uid) { b.sync.on = false; host.save(true); } await A.signOut(auth); });
// حساب دیگر: دفتر این تلفون خالی می‌شود و دفتر آن حساب می‌آید
export function adopt() { const b = host.book(); b.shop = null; b.orders.clear(); b.custs.clear(); b.sync = newSync(); onUser(state.user); }

export const removeAccount = pass => run(async () => {
  const u = state.user;
  await A.reauthenticateWithCredential(u, A.EmailAuthProvider.credential(u.email, pass));
  stop?.(); stop = null;
  for (;;) {
    const s = await F.getDocsFromServer(F.query(items(u.uid), F.limit(300)));
    if (s.empty) break;
    const w = F.writeBatch(db); s.docs.forEach(d => w.delete(d.ref)); await w.commit();
  }
  await A.deleteUser(u);
  host.book().sync = newSync(); host.save(true); note('');
});
