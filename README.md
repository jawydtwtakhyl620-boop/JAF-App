# JAFMark — Online Fashion Store / فروشگاه آنلاین لباس جف مارک

A professional, international online clothing store. No build tools, no server needed — open `index.html` and it works.

یک فروشگاه آنلاین حرفه‌ای و بین‌المللی. هیچ برنامه اضافی لازم نیست — `index.html` را باز کنید.

## Features / امکانات
- 🌍 **14 languages** — English, فارسی, العربية, Español, Français, Deutsch, Italiano, Português, Türkçe, Русский, 中文, 日本語, 한국어, हिन्दी — auto-detected, RTL support
- 💱 **45 currencies** for Europe, the Americas, Asia, Middle East, Oceania and Africa — auto-selected from the visitor's country, formatted the local way
- 🚚 **Worldwide checkout** — all ~250 countries, names shown in the visitor's language
- 📦 **Shipping prices per region** (Europe, Americas, Asia, Middle East, Oceania, Africa) — standard, express and free-shipping threshold for each; any region can be switched off
- 🛍️ Product catalog: categories, search, sort, price filter, in-stock filter, sale & new badges
- 👕 Product page: colors, sizes, quantity, stock level, multiple photos, size guide (US/UK/EU)
- ♥ Wishlist, 🛒 persistent bag with free-shipping progress bar
- 📩 Orders are sent to you by **WhatsApp or Email** (customer chooses) with full details
- Payment options: card (payment link), bank transfer, cash on delivery
- Policies (shipping, returns, privacy, terms), FAQ, contact form, newsletter
- Responsive (phone, tablet, desktop), accessible, fast

## Run on MacBook Air / اجرا روی مک
1. Download the ZIP (GitHub → **Code** → **Download ZIP**) and unzip it.
2. Double-click **`index.html`**. Done!
   (Optional: double-click `start-mac.command` to run it on `http://localhost:8000`.)

## Customize / تنظیمات
| File | What to change |
|---|---|
| `js/config.js` | Store name, **WhatsApp number**, email, phone, address, social links, currencies & exchange rates, shipping prices, payment methods |
| `js/products.js` | Your products: names/descriptions per language, price (USD), old price, sizes, colors, stock, photos |
| `js/config.js` → `shippingZones` | Shipping price per region. Set `enabled: false` to stop selling to a region |
| `js/i18n.js`, `js/i18n-more.js` | All website texts in every language (add a language by copying `en`) |
| `js/products-i18n.js` | Product names/descriptions in Italian, Portuguese, Turkish, Russian, Chinese, Japanese, Korean, Hindi |
| `css/style.css` | Colors and design (top of the file) |
| `images/` | Put product photos here and list them in `images: ["images/my-photo.jpg"]` |

> ⚠️ **Important / مهم:** set your real `whatsapp` and `email` in `js/config.js` — orders are sent there.
> شماره واتساپ و ایمیل واقعی خود را در `js/config.js` بنویسید — سفارش‌ها به آنجا می‌آیند.

## Publish online (free) / آنلاین کردن رایگان
- **Netlify Drop:** go to app.netlify.com/drop and drag the folder in.
- **GitHub Pages:** repository Settings → Pages → choose the branch.
- **Vercel / Cloudflare Pages:** import the repository, no build command.

## Growing later / مراحل بعدی
For automatic card payments and an admin panel, connect a payment provider such as Stripe Payment Links or PayPal
(paste the link into the "card" payment message), or move the catalog to a backend (Firebase, Supabase, Shopify).

## Files
```
index.html          page structure
css/style.css       design
js/config.js        store settings      ← edit
js/products.js      products            ← edit
js/i18n.js          translations (en, fa, ar, es, fr, de)
js/i18n-more.js     translations (it, pt, tr, ru, zh, ja, ko, hi)
js/products-i18n.js product texts in more languages
js/art.js           default product artwork (used when no photo)
js/app.js           store logic (cart, currency, checkout…)
images/             product photos
start-mac.command   optional local server for Mac
```
