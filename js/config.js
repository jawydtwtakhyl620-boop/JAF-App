/* =========================================================================
   STORE CONFIGURATION  —  Edit this file with your own information
   تنظیمات فروشگاه — معلومات خودتان را اینجا بنویسید
   ========================================================================= */
const CONFIG = {
  // Store name shown in the logo (leave as is or put your brand later)
  storeName: "JAFMark",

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
    { code: "de", name: "Deutsch", dir: "ltr" },
    { code: "it", name: "Italiano", dir: "ltr" },
    { code: "pt", name: "Português", dir: "ltr" },
    { code: "tr", name: "Türkçe", dir: "ltr" },
    { code: "ru", name: "Русский", dir: "ltr" },
    { code: "zh", name: "中文", dir: "ltr" },
    { code: "ja", name: "日本語", dir: "ltr" },
    { code: "ko", name: "한국어", dir: "ltr" },
    { code: "hi", name: "हिन्दी", dir: "ltr" }
  ],

  // All product prices in products.js are written in this currency.
  baseCurrency: "USD",

  // Exchange rates: 1 USD = rate. Update these from time to time.
  currencies: {
    // Americas
    USD: 1, CAD: 1.37, MXN: 18.2, BRL: 5.6, ARS: 980, CLP: 940, COP: 4150,
    // Europe
    EUR: 0.92, GBP: 0.79, CHF: 0.88, SEK: 10.6, NOK: 10.9, DKK: 6.9, PLN: 3.95, CZK: 23.2, HUF: 365, RON: 4.6, TRY: 34.5, RUB: 97, UAH: 41.5,
    // Asia & Middle East
    CNY: 7.2, JPY: 150, KRW: 1380, INR: 84, PKR: 280, BDT: 120, AFN: 70, SGD: 1.34, HKD: 7.8, TWD: 32.2, MYR: 4.4, IDR: 15700,
    THB: 34.5, PHP: 57, VND: 25000, KZT: 480, AED: 3.67, SAR: 3.75, QAR: 3.64, KWD: 0.31,
    // Oceania & Africa
    AUD: 1.52, NZD: 1.66, ZAR: 18.1, EGP: 48.5, NGN: 1600
  },

  // Shipping prices per region (in base currency).
  // enabled: false  → customers from that region cannot order (country is hidden at checkout).
  shippingZones: {
    europe:      { enabled: true, standard: 9.99,  express: 24.99, freeOver: 100 },
    americas:    { enabled: true, standard: 9.99,  express: 24.99, freeOver: 100 },
    asia:        { enabled: true, standard: 12.99, express: 29.99, freeOver: 120 },
    middle_east: { enabled: true, standard: 12.99, express: 29.99, freeOver: 120 },
    oceania:     { enabled: true, standard: 14.99, express: 34.99, freeOver: 150 },
    africa:      { enabled: true, standard: 14.99, express: 34.99, freeOver: 150 }
  },

  // Payment methods offered at checkout (keys must exist in i18n: pay_cod, pay_bank, pay_card)
  payments: ["pay_card", "pay_bank", "pay_cod"]
};

/* Which region each country belongs to (used for shipping prices) */
const REGIONS = {
  europe: "AL AD AT BY BE BA BG HR CY CZ DK EE FO FI FR DE GI GR GG HU IS IE IM IT JE XK LV LI LT LU MT MD MC ME NL MK NO PL PT RO RU SM RS SK SI ES SE CH UA GB VA AX",
  americas: "US CA MX AG AI AW BS BB BZ BM VG KY CR CU CW DM DO SV GL GD GP GT HT HN JM MQ MS NI PA PR KN LC MF PM VC SX TT TC VI AR BO BR CL CO EC FK GF GY PY PE SR UY VE",
  asia: "AF AM AZ BD BT BN KH CN GE HK IN ID JP KZ KP KR KG LA MO MY MV MN MM NP PK PH SG LK TW TJ TH TL TM UZ VN",
  middle_east: "AE BH IQ IR IL JO KW LB OM PS QA SA SY TR YE EG",
  oceania: "AS AU CK FJ PF GU KI MH FM NR NC NZ PW PG WS SB TO TV VU"
  // every other country → africa
};

/* Default currency for each country (auto-selected for visitors) */
const COUNTRY_CURRENCY = {
  US: "USD", CA: "CAD", MX: "MXN", BR: "BRL", AR: "ARS", CL: "CLP", CO: "COP",
  GB: "GBP", CH: "CHF", LI: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", TR: "TRY", RU: "RUB", UA: "UAH",
  DE: "EUR", FR: "EUR", ES: "EUR", IT: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", IE: "EUR", PT: "EUR", FI: "EUR", GR: "EUR", LU: "EUR",
  SK: "EUR", SI: "EUR", EE: "EUR", LV: "EUR", LT: "EUR", HR: "EUR", CY: "EUR", MT: "EUR", MC: "EUR",
  CN: "CNY", JP: "JPY", KR: "KRW", IN: "INR", PK: "PKR", BD: "BDT", AF: "AFN", SG: "SGD", HK: "HKD", TW: "TWD", MY: "MYR", ID: "IDR",
  TH: "THB", PH: "PHP", VN: "VND", KZ: "KZT", AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD",
  AU: "AUD", NZ: "NZD", ZA: "ZAR", EG: "EGP", NG: "NGN"
};

/* ISO 3166 country codes — names are shown automatically in the visitor's language */
const COUNTRY_CODES = ("AF AX AL DZ AS AD AO AI AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BA BW BR BN BG BF BI " +
  "CV KH CM CA KY CF TD CL CN CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF " +
  "GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR XK KW KG " +
  "LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG " +
  "MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RE RO RU RW KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA SS " +
  "ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TC TV UG UA AE GB US UY UZ VU VA VE VN VG VI YE ZM ZW").split(" ");
