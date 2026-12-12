// ======================================================
//  لیست محصولات — برای اضافه کردن لباس جدید، یک بلاک { ... } کاپی کنید
//
//  id        : شماره یکتا (تکراری نباشد)
//  name      : نام لباس
//  category  : men | women | kids | shoes | accessories
//  type      : شکل تصویر پیش‌فرض: shirt | tshirt | pants | dress | jacket | shoes | hat | bag | scarf | hoodie
//  price     : قیمت فعلی (افغانی)
//  oldPrice  : قیمت قبلی برای تخفیف (اختیاری — اگر تخفیف نیست 0 بگذارید)
//  sizes     : سایزهای موجود
//  colors    : رنگ‌ها { name: "نام", hex: "#کد رنگ" }
//  image     : عکس واقعی (اختیاری) — عکس را در پوشه images بگذارید و مثلاً "images/shirt1.jpg" بنویسید
//  stock     : تعداد موجود (0 = تمام شده)
//  isNew     : لباس جدید است؟ true / false
//  description: توضیح کوتاه
// ======================================================
const PRODUCTS = [
  { id: 1, name: "پیراهن رسمی مردانه", category: "men", type: "shirt", price: 1200, oldPrice: 1500,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: [{ name: "سفید", hex: "#f4f4f4" }, { name: "آبی روشن", hex: "#9cc3e6" }, { name: "سیاه", hex: "#222" }],
    image: "", stock: 25, isNew: false, material: "۱۰۰٪ نخ پنبه",
    description: "پیراهن رسمی با پارچه نخی نرم و دوخت تمیز، مناسب دفتر و مهمانی." },
  { id: 2, name: "تی‌شرت ساده مردانه", category: "men", type: "tshirt", price: 550, oldPrice: 0,
    sizes: ["S", "M", "L", "XL"], colors: [{ name: "سیاه", hex: "#222" }, { name: "خاکستری", hex: "#8a8f98" }, { name: "سرمه‌ای", hex: "#1f2d4d" }],
    image: "", stock: 40, isNew: true, material: "نخ پنبه",
    description: "تی‌شرت روزمره، راحت و قابل شستشو در ماشین." },
  { id: 3, name: "پتلون جین مردانه", category: "men", type: "pants", price: 1600, oldPrice: 1900,
    sizes: ["30", "32", "34", "36", "38"], colors: [{ name: "آبی جین", hex: "#3b5b8c" }, { name: "سیاه", hex: "#2a2a2a" }],
    image: "", stock: 18, isNew: false, material: "جین کش‌دار",
    description: "پتلون جین با فیت راحت و پارچه با کیفیت." },
  { id: 4, name: "کاپشن زمستانی مردانه", category: "men", type: "jacket", price: 3800, oldPrice: 4500,
    sizes: ["M", "L", "XL", "XXL"], colors: [{ name: "سیاه", hex: "#1c1c1c" }, { name: "زیتونی", hex: "#5b6b3a" }],
    image: "", stock: 10, isNew: true, material: "ضد آب با آستر گرم",
    description: "کاپشن گرم و سبک برای زمستان سرد، ضد باد و ضد آب." },
  { id: 5, name: "هودی اسپورت", category: "men", type: "hoodie", price: 1400, oldPrice: 0,
    sizes: ["S", "M", "L", "XL"], colors: [{ name: "خاکستری", hex: "#9aa0a6" }, { name: "سرمه‌ای", hex: "#22304f" }, { name: "قهوه‌ای", hex: "#7a5236" }],
    image: "", stock: 22, isNew: false, material: "پنبه و پلی‌استر",
    description: "هودی نرم با کلاه و جیب جلو، مناسب ورزش و روزمره." },

  { id: 6, name: "پیراهن مجلسی زنانه", category: "women", type: "dress", price: 2900, oldPrice: 3500,
    sizes: ["S", "M", "L", "XL"], colors: [{ name: "قرمز", hex: "#b3263a" }, { name: "سبز زمردی", hex: "#13715b" }, { name: "سیاه", hex: "#1d1d1d" }],
    image: "", stock: 12, isNew: true, material: "حریر و ساتن",
    description: "پیراهن مجلسی بلند با طراحی شیک برای عروسی و مهمانی." },
  { id: 7, name: "مانتو روزمره زنانه", category: "women", type: "jacket", price: 2200, oldPrice: 0,
    sizes: ["S", "M", "L", "XL"], colors: [{ name: "کرم", hex: "#d9c7a7" }, { name: "قهوه‌ای", hex: "#6e4b33" }],
    image: "", stock: 15, isNew: false, material: "کتان",
    description: "مانتو سبک و راحت برای بیرون و کار روزانه." },
  { id: 8, name: "شال نخی زنانه", category: "women", type: "scarf", price: 450, oldPrice: 600,
    sizes: ["فری سایز"], colors: [{ name: "صورتی", hex: "#e3a5b6" }, { name: "آبی", hex: "#5b84b1" }, { name: "بژ", hex: "#d8c3a5" }],
    image: "", stock: 50, isNew: false, material: "نخ نرم",
    description: "شال سبک و نرم با رنگ‌های متنوع." },
  { id: 9, name: "بلوز زنانه", category: "women", type: "tshirt", price: 900, oldPrice: 0,
    sizes: ["S", "M", "L"], colors: [{ name: "سفید", hex: "#f6f6f6" }, { name: "یاسی", hex: "#b9a3d6" }],
    image: "", stock: 20, isNew: true, material: "ویسکوز",
    description: "بلوز ساده و شیک، قابل ست با هر شلوار و دامن." },
  { id: 10, name: "پتلون زنانه", category: "women", type: "pants", price: 1300, oldPrice: 1500,
    sizes: ["S", "M", "L", "XL"], colors: [{ name: "سیاه", hex: "#1f1f1f" }, { name: "کرم", hex: "#d9c7a7" }],
    image: "", stock: 0, isNew: false, material: "پارچه کش‌دار",
    description: "پتلون راسته با فیت راحت." },

  { id: 11, name: "ست لباس بچگانه", category: "kids", type: "tshirt", price: 800, oldPrice: 1000,
    sizes: ["۲ سال", "۴ سال", "۶ سال", "۸ سال"], colors: [{ name: "زرد", hex: "#f2c94c" }, { name: "آبی", hex: "#56a0d3" }],
    image: "", stock: 30, isNew: true, material: "پنبه نرم مخصوص کودک",
    description: "ست تی‌شرت و شلوارک، نرم و مناسب پوست حساس کودک." },
  { id: 12, name: "پیراهن دخترانه", category: "kids", type: "dress", price: 1100, oldPrice: 0,
    sizes: ["۳ سال", "۵ سال", "۷ سال", "۹ سال"], colors: [{ name: "صورتی", hex: "#f19cb7" }, { name: "سفید", hex: "#f7f7f7" }],
    image: "", stock: 14, isNew: false, material: "نخ و تور",
    description: "پیراهن زیبای دخترانه برای مهمانی و عید." },
  { id: 13, name: "کاپشن بچگانه", category: "kids", type: "jacket", price: 1800, oldPrice: 2200,
    sizes: ["۴ سال", "۶ سال", "۸ سال", "۱۰ سال"], colors: [{ name: "قرمز", hex: "#c0392b" }, { name: "سرمه‌ای", hex: "#22304f" }],
    image: "", stock: 9, isNew: false, material: "ضد آب",
    description: "کاپشن گرم بچگانه برای روزهای سرد." },

  { id: 14, name: "بوت اسپورت", category: "shoes", type: "shoes", price: 2400, oldPrice: 2800,
    sizes: ["39", "40", "41", "42", "43", "44"], colors: [{ name: "سفید", hex: "#eeeeee" }, { name: "سیاه", hex: "#202020" }],
    image: "", stock: 16, isNew: true, material: "رویه چرم مصنوعی، زیره لاستیکی",
    description: "بوت سبک و راحت برای پیاده‌روی و ورزش." },
  { id: 15, name: "بوت رسمی چرمی", category: "shoes", type: "shoes", price: 3200, oldPrice: 0,
    sizes: ["40", "41", "42", "43", "44"], colors: [{ name: "قهوه‌ای", hex: "#5a3a22" }, { name: "سیاه", hex: "#151515" }],
    image: "", stock: 8, isNew: false, material: "چرم طبیعی",
    description: "بوت رسمی چرمی با دوخت دستی." },

  { id: 16, name: "کلاه زمستانی", category: "accessories", type: "hat", price: 350, oldPrice: 0,
    sizes: ["فری سایز"], colors: [{ name: "خاکستری", hex: "#8a8f98" }, { name: "سیاه", hex: "#222" }, { name: "قرمز", hex: "#a8323e" }],
    image: "", stock: 60, isNew: false, material: "بافت پشمی",
    description: "کلاه بافتنی گرم و نرم." },
  { id: 17, name: "کیف دستی زنانه", category: "accessories", type: "bag", price: 1700, oldPrice: 2100,
    sizes: ["فری سایز"], colors: [{ name: "قهوه‌ای", hex: "#7a4e2d" }, { name: "سیاه", hex: "#1b1b1b" }, { name: "کرم", hex: "#d8c3a5" }],
    image: "", stock: 11, isNew: true, material: "چرم مصنوعی با کیفیت",
    description: "کیف دستی شیک با جای کافی برای وسایل روزانه." }
];

const CATEGORIES = [
  { id: "all", name: "همه" },
  { id: "men", name: "مردانه" },
  { id: "women", name: "زنانه" },
  { id: "kids", name: "بچگانه" },
  { id: "shoes", name: "بوت و کفش" },
  { id: "accessories", name: "اکسسوری" }
];
