import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/700.css';
import '@fontsource/vazirmatn/800.css';
import '@fontsource/gulzar/400.css';
import './style.css';
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { App } from '@capacitor/app';
import { back, refresh, start } from './app.js';

if (Capacitor.isNativePlatform()) {
  // بالای صفحه همیشه رنگ تیره دارد، پس ساعت و بتری سفید باشد
  SystemBars.setStyle({ style: SystemBarsStyle.Dark }).catch(() => {});
  App.addListener('backButton', () => { if (!back()) App.minimizeApp(); });
  App.addListener('resume', refresh);
} else if (import.meta.env.PROD) {
  // نسخهٔ وب: بدون انترنت هم باز شود و مرورگر دفتر را پاک نکند
  navigator.serviceWorker?.register('/sw.js').catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
}
start();
