// npm run firebase : پروژهٔ Firebase را می‌سازد، روشن می‌کند و سایت را نشر می‌کند.
// اگر در نیمه ایستاد، دوباره زدنش از همان‌جا ادامه می‌دهد.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const TOOL = process.env.FIREBASE_BIN ? [process.env.FIREBASE_BIN] : ['npx', '--yes', 'firebase-tools@16'];
const say = t => console.log('\n▶ ' + t);
const stop = t => { console.error('\n✖ ' + t); process.exit(1); };
const run = (...a) => spawnSync(TOOL[0], [...TOOL.slice(1), ...a], { stdio: 'inherit' }).status === 0;
function ask(...a) {
  const r = spawnSync(TOOL[0], [...TOOL.slice(1), ...a, '--json'], { encoding: 'utf8', stdio: ['inherit', 'pipe', 'inherit'] });
  let x; try { x = JSON.parse(r.stdout.slice(r.stdout.indexOf('{'))); } catch { /* پایین گفته می‌شود */ }
  if (r.status !== 0 || x?.status !== 'success') stop('Firebase جواب درست نداد' + (x?.error ? ': ' + (x.error.message || x.error) : '') + '\n  دوباره بزن: npm run firebase');
  return x.result;
}
const json = f => JSON.parse(readFileSync(f, 'utf8')), save = (f, x) => writeFileSync(f, JSON.stringify(x, null, 2) + '\n');

say('ورود به حساب گوگل (مرورگر باز می‌شود)');
if (!run('login')) stop('ورود نشد.');

let id = existsSync('.firebaserc') ? json('.firebaserc').projects?.default : '';
if (!id) {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const a = (await rl.question('\nمعلومات کجا نگه داشته شود؟ بعداً عوض نمی‌شود.\n  1) هند (نزدیک افغانستان)\n  2) اروپا\nنمبر را بنویس و Enter بزن [1]: ')).trim();
  rl.close();
  const fb = json('firebase.json'); fb.firestore.location = a === '2' || a === '۲' ? 'eur3' : 'asia-south1'; save('firebase.json', fb);
  const want = 'afghan-khayati-' + randomBytes(3).toString('hex');
  say('ساختن پروژهٔ ' + want);
  if (!run('projects:create', want, '--display-name', 'Afghan Khayati', '--non-interactive')) stop('پروژه ساخته نشد. اگر بار اول است، یک بار https://console.firebase.google.com را باز کن، شرایط گوگل را قبول کن، و دوباره بزن: npm run firebase');
  id = want; save('.firebaserc', { projects: { default: id } });
}

say('گرفتن تنظیم اپ');
if (!ask('apps:list', 'WEB', '--project', id).length) ask('apps:create', 'WEB', 'Afghan Khayati', '--project', id);
const { appId } = ask('apps:list', 'WEB', '--project', id)[0];
const { sdkConfig } = ask('apps:sdkconfig', 'WEB', appId, '--project', id);
if (!sdkConfig?.apiKey) stop('تنظیم اپ نیامد. دوباره بزن: npm run firebase');
const f = 'src/firebase-config.js', src = readFileSync(f, 'utf8');
writeFileSync(f, src.slice(0, src.indexOf('export default')) + 'export default ' + JSON.stringify(sdkConfig, null, 2) + ';\n');

say('ساختن سایت');
if (spawnSync('npx', ['vite', 'build'], { stdio: 'inherit' }).status !== 0) stop('سایت ساخته نشد.');

say('روشن کردن حساب، دیتابیس و سایت');
if (!run('deploy', '--only', 'auth,firestore,hosting', '--project', id)) stop('کامل نشد. یک دقیقه صبر کن و دوباره بزن: npm run firebase');

console.log(`
✔ تمام شد!
  سایت:          https://${id}.web.app
  حریم خصوصی:   https://${id}.web.app/privacy.html

این را به Claude بفرست تا فایل اندروید را بسازد (راز نیست):
${JSON.stringify(sdkConfig, null, 2)}
`);
