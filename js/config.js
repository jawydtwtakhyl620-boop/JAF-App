/* =========================================================================
   STORE CONFIGURATION  —  Edit this file with your own information
   تنظیمات فروشگاه — معلومات خودتان را اینجا بنویسید
   ========================================================================= */
const CONFIG = {
  // Store name shown in the logo (leave as is or put your brand later)
  storeName: "STORE",

  // Contact
  whatsapp: "10000000000",          // international format, digits only (e.g. 447700900123)
  email: "orders@example.com",       // orders can also be sent here
  phone: "+1 000 000 0000",
  address: "Your street, City, Country",
  hours: "Mon–Sat, 9:00–20:00",
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tiktok: "https://tiktok.com/"
  },

  // Languages: first one is the fallback. The site auto-detects the visitor's language.
  languages: [
    { code: "en", name: "English", dir: "ltr" },
    { code: "fa", name: "فارسی", dir: "rtl" },
    { code: "ar", name: "العربية", dir: "rtl" },
    { code: "es", name: "Español", dir: "ltr" },
    { code: "fr", name: "Français", dir: "ltr" },
    { code: "de", name: "Deutsch", dir: "ltr" }
  ],

  // All product prices in products.js are written in this currency.
  baseCurrency: "USD",

  // Exchange rates: 1 USD = rate. Update these from time to time.
  currencies: {
    USD: 1, EUR: 0.92, GBP: 0.79, CAD: 1.37, AUD: 1.52, AED: 3.67, SAR: 3.75,
    TRY: 34.5, INR: 84, PKR: 280, AFN: 70, JPY: 150, CNY: 7.2
  },

  // Shipping (in base currency)
  shipping: {
    standard: 9.99,
    express: 24.99,
    freeOver: 100          // free standard shipping above this subtotal
  },

  // Payment methods offered at checkout (keys must exist in i18n: pay_cod, pay_bank, pay_card)
  payments: ["pay_card", "pay_bank", "pay_cod"]
};

/* ISO 3166 country codes — names are shown automatically in the visitor's language */
const COUNTRY_CODES = ("AF AX AL DZ AS AD AO AI AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BA BW BR BN BG BF BI " +
  "CV KH CM CA KY CF TD CL CN CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF " +
  "GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR XK KW KG " +
  "LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG " +
  "MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RE RO RU RW KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA SS " +
  "ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TC TV UG UA AE GB US UY UZ VU VA VE VN VG VI YE ZM ZW").split(" ");
