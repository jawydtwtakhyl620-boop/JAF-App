# افغان خیاطی

اپ اندروید و آیفون برای دکان خیاطی: اندازهٔ مشتری، نوبت کار، پول و پیام واتساپ. بدون انترنت کار می‌کند و معلومات در خود تلفون می‌ماند.

```
npm install
npm run dev      # دیدن در مرورگر
npm test
npm run sync     # ساختن و بردن به پروژهٔ android و ios
```

- اندروید: `cd android && ./gradlew assembleDebug` (APK) یا `./gradlew bundleRelease` (فایل Google Play).
- آیفون: روی Mac، `npx cap open ios` و اجرا از Xcode.
- امضای نشر: `android/keystore.properties` با `storeFile`، `storePassword`، `keyAlias`، `keyPassword`. این فایل و کلید در گیت نمی‌روند. کلید را گم نکنید.
- متن‌های فروشگاه: `store/google-play.md`

کد: `src/app.js` صفحه‌ها و سفارش، `src/scene.js` صحنهٔ سه‌بعدی، `src/store.js` ذخیره، `src/backup.js` فایل پشتیبان.
کد پروژه‌های پیشین در تاریخچهٔ گیت است.
