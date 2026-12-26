// نگهداری دفتر در حافظهٔ خود تلفون (در مرورگر: localStorage)
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { pack, unpack } from './backup.js';
import { newSync } from './sync.js';

const KEY = 'book';

export async function loadBook() {
  const { value } = await Preferences.get({ key: KEY });
  return value ? unpack(value) : { shop: null, orders: new Map(), custs: new Map(), sync: newSync() };
}

// ذخیره‌ها پشت سر هم می‌روند تا نوشتهٔ کهنه روی نو ننشیند
let last = Promise.resolve();
export function saveBook(book) {
  const value = pack(book);
  const p = last.then(() => Preferences.set({ key: KEY, value }));
  last = p.catch(() => {});
  return p;
}

export async function shareBackup(book, name) {
  const data = pack({ ...book, sync: undefined });
  if (Capacitor.isNativePlatform()) {
    const { uri } = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache, encoding: Encoding.UTF8 });
    await Share.share({ files: [uri] }).catch(e => { if (!/cancel/i.test(e?.message)) throw e; });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
