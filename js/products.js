/* =========================================================================
   PRODUCTS  —  Add, edit or remove products here
   لیست محصولات — برای محصول جدید یک بلاک { ... } را کاپی کنید

   id        unique number
   category  men | women | kids | shoes | accessories
   type      default artwork: shirt | tshirt | hoodie | pants | dress | jacket | shoes | hat | bag | scarf
   price     price in CONFIG.baseCurrency (USD)
   oldPrice  previous price to show a discount (0 = no discount)
   name / description   text per language (missing languages fall back to English)
   sizes     available sizes
   colors    color keys (black, white, gray, navy, blue, red, green, beige, brown, pink, olive, yellow, cream, lilac)
   images    optional real photos, e.g. ["images/shirt-1.jpg"] — first one is the cover
   stock     quantity available (0 = sold out)
   isNew     true / false
   ========================================================================= */
const PRODUCTS = [
  {
    id: 1, category: "men", type: "shirt", price: 49, oldPrice: 65, stock: 40, isNew: false,
    sizes: ["S", "M", "L", "XL", "XXL"], colors: ["white", "blue", "black"], images: [],
    name: { en: "Classic Oxford Shirt", fa: "پیراهن کلاسیک آکسفورد", ar: "قميص أكسفورد كلاسيكي", es: "Camisa Oxford clásica", fr: "Chemise Oxford classique", de: "Klassisches Oxford-Hemd" },
    description: {
      en: "Tailored fit shirt in breathable 100% cotton. Perfect for office and evening.",
      fa: "پیراهن با فیت دقیق از ۱۰۰٪ نخ پنبه قابل تنفس. مناسب دفتر و مهمانی.",
      ar: "قميص بقصة مفصلة من القطن 100٪ القابل للتنفس. مثالي للعمل والمساء.",
      es: "Camisa de corte entallado en algodón 100% transpirable. Perfecta para la oficina y la noche.",
      fr: "Chemise coupe ajustée en coton 100 % respirant. Parfaite pour le bureau et le soir.",
      de: "Tailliertes Hemd aus atmungsaktiver 100 % Baumwolle. Ideal für Büro und Abend."
    }
  },
  {
    id: 2, category: "men", type: "tshirt", price: 22, oldPrice: 0, stock: 80, isNew: true,
    sizes: ["S", "M", "L", "XL"], colors: ["black", "gray", "navy", "white"], images: [],
    name: { en: "Essential Crew T-Shirt", fa: "تی‌شرت یقه‌گرد ساده", ar: "تيشيرت أساسي برقبة دائرية", es: "Camiseta básica cuello redondo", fr: "T-shirt col rond essentiel", de: "Basic Rundhals-T-Shirt" },
    description: {
      en: "Soft heavyweight cotton tee with a relaxed fit. An everyday essential.",
      fa: "تی‌شرت نخی ضخیم و نرم با فیت راحت. ضروری برای هر روز.",
      ar: "تيشيرت قطني ناعم وثقيل بقصة مريحة. أساسي لكل يوم.",
      es: "Camiseta de algodón grueso y suave con ajuste relajado. Imprescindible a diario.",
      fr: "T-shirt en coton épais et doux, coupe décontractée. Un essentiel du quotidien.",
      de: "Weiches, schweres Baumwoll-Shirt mit lockerer Passform. Ein Alltags-Essential."
    }
  },
  {
    id: 3, category: "men", type: "pants", price: 69, oldPrice: 89, stock: 30, isNew: false,
    sizes: ["28", "30", "32", "34", "36", "38"], colors: ["blue", "black"], images: [],
    name: { en: "Slim Stretch Jeans", fa: "جین اسلیم کش‌دار", ar: "جينز ضيق مرن", es: "Vaqueros slim elásticos", fr: "Jean slim stretch", de: "Slim Stretch-Jeans" },
    description: {
      en: "Premium denim with a touch of stretch for all-day comfort.",
      fa: "جین درجه یک با کمی کش برای راحتی در تمام روز.",
      ar: "دنيم فاخر مع لمسة من المرونة لراحة طوال اليوم.",
      es: "Denim premium con un toque elástico para comodidad todo el día.",
      fr: "Denim premium légèrement stretch pour un confort toute la journée.",
      de: "Premium-Denim mit etwas Stretch für Komfort den ganzen Tag."
    }
  },
  {
    id: 4, category: "men", type: "jacket", price: 159, oldPrice: 199, stock: 12, isNew: true,
    sizes: ["M", "L", "XL", "XXL"], colors: ["black", "olive"], images: [],
    name: { en: "Weatherproof Parka", fa: "پارکای ضد آب", ar: "باركا مقاوم للطقس", es: "Parka impermeable", fr: "Parka imperméable", de: "Wetterfester Parka" },
    description: {
      en: "Insulated, wind- and water-resistant parka built for cold winters.",
      fa: "پارکای عایق، ضد باد و ضد آب برای زمستان‌های سرد.",
      ar: "باركا معزول ومقاوم للرياح والماء مصمم للشتاء البارد.",
      es: "Parka aislante, resistente al viento y al agua, para inviernos fríos.",
      fr: "Parka isolante, coupe-vent et déperlante, pour les hivers froids.",
      de: "Isolierter, wind- und wasserabweisender Parka für kalte Winter."
    }
  },
  {
    id: 5, category: "men", type: "hoodie", price: 55, oldPrice: 0, stock: 45, isNew: false,
    sizes: ["S", "M", "L", "XL"], colors: ["gray", "navy", "brown"], images: [],
    name: { en: "Fleece Pullover Hoodie", fa: "هودی فلیس", ar: "هودي صوف", es: "Sudadera con capucha de forro polar", fr: "Sweat à capuche molletonné", de: "Fleece-Kapuzenpullover" },
    description: {
      en: "Brushed fleece hoodie with kangaroo pocket. Cozy and durable.",
      fa: "هودی فلیس نرم با جیب جلو. گرم و بادوام.",
      ar: "هودي من الصوف المصقول مع جيب أمامي. دافئ ومتين.",
      es: "Sudadera de forro cepillado con bolsillo canguro. Cálida y duradera.",
      fr: "Sweat molletonné brossé avec poche kangourou. Douillet et résistant.",
      de: "Gebürsteter Fleece-Hoodie mit Kängurutasche. Gemütlich und robust."
    }
  },
  {
    id: 6, category: "women", type: "dress", price: 119, oldPrice: 149, stock: 18, isNew: true,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["red", "green", "black"], images: [],
    name: { en: "Satin Evening Dress", fa: "پیراهن مجلسی ساتن", ar: "فستان سهرة ساتان", es: "Vestido de noche de satén", fr: "Robe de soirée en satin", de: "Satin-Abendkleid" },
    description: {
      en: "Elegant flowing satin dress for weddings, parties and special nights.",
      fa: "پیراهن ساتن شیک و روان برای عروسی، مهمانی و شب‌های خاص.",
      ar: "فستان ساتان أنيق وانسيابي للأعراس والحفلات والليالي الخاصة.",
      es: "Elegante vestido de satén fluido para bodas, fiestas y noches especiales.",
      fr: "Robe en satin fluide et élégante pour mariages, fêtes et soirées.",
      de: "Elegantes, fließendes Satinkleid für Hochzeiten, Partys und besondere Abende."
    }
  },
  {
    id: 7, category: "women", type: "jacket", price: 129, oldPrice: 0, stock: 20, isNew: false,
    sizes: ["XS", "S", "M", "L"], colors: ["beige", "brown"], images: [],
    name: { en: "Belted Trench Coat", fa: "بارانی کمربنددار", ar: "معطف ترنش بحزام", es: "Gabardina con cinturón", fr: "Trench ceinturé", de: "Trenchcoat mit Gürtel" },
    description: {
      en: "Timeless trench coat in water-repellent cotton blend.",
      fa: "بارانی ماندگار از پارچه نخی ضد آب.",
      ar: "معطف ترنش خالد من مزيج قطني طارد للماء.",
      es: "Gabardina atemporal en mezcla de algodón repelente al agua.",
      fr: "Trench intemporel en coton mélangé déperlant.",
      de: "Zeitloser Trenchcoat aus wasserabweisendem Baumwollmix."
    }
  },
  {
    id: 8, category: "women", type: "tshirt", price: 39, oldPrice: 0, stock: 35, isNew: true,
    sizes: ["XS", "S", "M", "L"], colors: ["white", "lilac", "cream"], images: [],
    name: { en: "Silky Everyday Blouse", fa: "بلوز ابریشمی روزمره", ar: "بلوزة حريرية يومية", es: "Blusa sedosa diaria", fr: "Blouse soyeuse quotidienne", de: "Seidige Alltagsbluse" },
    description: {
      en: "Lightweight blouse with a soft drape. Pairs with anything.",
      fa: "بلوز سبک با افتادگی نرم. با هر لباسی ست می‌شود.",
      ar: "بلوزة خفيفة بانسدال ناعم. تتناسب مع كل شيء.",
      es: "Blusa ligera de caída suave. Combina con todo.",
      fr: "Blouse légère au tombé fluide. Se marie avec tout.",
      de: "Leichte Bluse mit weichem Fall. Passt zu allem."
    }
  },
  {
    id: 9, category: "women", type: "pants", price: 59, oldPrice: 79, stock: 0, isNew: false,
    sizes: ["XS", "S", "M", "L", "XL"], colors: ["black", "cream"], images: [],
    name: { en: "Wide-Leg Trousers", fa: "پتلون دم‌گشاد", ar: "بنطال واسع الساق", es: "Pantalón de pierna ancha", fr: "Pantalon large", de: "Hose mit weitem Bein" },
    description: {
      en: "High-waisted wide-leg trousers with a clean, modern line.",
      fa: "پتلون فاق‌بلند دم‌گشاد با خطوط تمیز و مدرن.",
      ar: "بنطال واسع بخصر عالٍ بخطوط عصرية نظيفة.",
      es: "Pantalón de tiro alto y pierna ancha con línea moderna.",
      fr: "Pantalon large taille haute à la ligne moderne et épurée.",
      de: "Hoch geschnittene Hose mit weitem Bein und klarer, moderner Linie."
    }
  },
  {
    id: 10, category: "women", type: "scarf", price: 25, oldPrice: 35, stock: 60, isNew: false,
    sizes: ["One size"], colors: ["pink", "blue", "beige"], images: [],
    name: { en: "Soft Modal Scarf", fa: "شال نرم مودال", ar: "وشاح مودال ناعم", es: "Pañuelo suave de modal", fr: "Foulard doux en modal", de: "Weicher Modal-Schal" },
    description: {
      en: "Feather-light scarf in breathable modal fabric.",
      fa: "شال بسیار سبک از پارچه مودال قابل تنفس.",
      ar: "وشاح خفيف كالريشة من قماش المودال القابل للتنفس.",
      es: "Pañuelo ligerísimo en tejido de modal transpirable.",
      fr: "Foulard ultra-léger en modal respirant.",
      de: "Federleichter Schal aus atmungsaktivem Modal."
    }
  },
  {
    id: 11, category: "kids", type: "tshirt", price: 29, oldPrice: 39, stock: 50, isNew: true,
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"], colors: ["yellow", "blue"], images: [],
    name: { en: "Kids Cotton Set", fa: "ست نخی بچگانه", ar: "طقم قطني للأطفال", es: "Conjunto infantil de algodón", fr: "Ensemble enfant en coton", de: "Kinder-Baumwollset" },
    description: {
      en: "T-shirt and shorts set in organic cotton, gentle on sensitive skin.",
      fa: "ست تی‌شرت و شلوارک از پنبه ارگانیک، ملایم برای پوست حساس.",
      ar: "طقم تيشيرت وشورت من القطن العضوي، لطيف على البشرة الحساسة.",
      es: "Conjunto de camiseta y pantalón corto en algodón orgánico, suave con la piel.",
      fr: "Ensemble t-shirt et short en coton bio, doux pour les peaux sensibles.",
      de: "T-Shirt- und Shorts-Set aus Bio-Baumwolle, sanft zu empfindlicher Haut."
    }
  },
  {
    id: 12, category: "kids", type: "jacket", price: 65, oldPrice: 0, stock: 15, isNew: false,
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"], colors: ["red", "navy"], images: [],
    name: { en: "Kids Puffer Jacket", fa: "کاپشن پفی بچگانه", ar: "جاكيت منفوخ للأطفال", es: "Chaqueta acolchada infantil", fr: "Doudoune enfant", de: "Kinder-Steppjacke" },
    description: {
      en: "Warm, lightweight puffer jacket with a water-resistant shell.",
      fa: "کاپشن پفی گرم و سبک با رویه ضد آب.",
      ar: "جاكيت منفوخ دافئ وخفيف بطبقة خارجية مقاومة للماء.",
      es: "Chaqueta acolchada cálida y ligera con exterior resistente al agua.",
      fr: "Doudoune chaude et légère avec extérieur déperlant.",
      de: "Warme, leichte Steppjacke mit wasserabweisender Außenhülle."
    }
  },
  {
    id: 13, category: "shoes", type: "shoes", price: 89, oldPrice: 110, stock: 25, isNew: true,
    sizes: ["EU 39", "EU 40", "EU 41", "EU 42", "EU 43", "EU 44", "EU 45"], colors: ["white", "black"], images: [],
    name: { en: "Everyday Sneakers", fa: "کفش اسپورت روزمره", ar: "حذاء رياضي يومي", es: "Zapatillas diarias", fr: "Baskets du quotidien", de: "Alltags-Sneaker" },
    description: {
      en: "Cushioned sneakers with a clean leather-look upper.",
      fa: "کفش اسپورت با زیره نرم و رویه شبیه چرم.",
      ar: "حذاء رياضي مبطن بجزء علوي أنيق بمظهر الجلد.",
      es: "Zapatillas acolchadas con empeine de aspecto piel.",
      fr: "Baskets amorties avec tige effet cuir épurée.",
      de: "Gepolsterte Sneaker mit schlichtem Obermaterial in Lederoptik."
    }
  },
  {
    id: 14, category: "shoes", type: "shoes", price: 139, oldPrice: 0, stock: 10, isNew: false,
    sizes: ["EU 40", "EU 41", "EU 42", "EU 43", "EU 44"], colors: ["brown", "black"], images: [],
    name: { en: "Leather Derby Shoes", fa: "کفش چرمی دربی", ar: "حذاء ديربي جلدي", es: "Zapatos Derby de piel", fr: "Derbies en cuir", de: "Derby-Schuhe aus Leder" },
    description: {
      en: "Full-grain leather derby shoes, hand-finished.",
      fa: "کفش دربی از چرم طبیعی با پرداخت دستی.",
      ar: "حذاء ديربي من الجلد الطبيعي الكامل بلمسات يدوية.",
      es: "Zapatos Derby de piel plena, acabados a mano.",
      fr: "Derbies en cuir pleine fleur, finitions main.",
      de: "Derby-Schuhe aus Vollnarbenleder, handveredelt."
    }
  },
  {
    id: 15, category: "accessories", type: "bag", price: 79, oldPrice: 99, stock: 22, isNew: true,
    sizes: ["One size"], colors: ["brown", "black", "cream"], images: [],
    name: { en: "Structured Tote Bag", fa: "کیف دستی فرم‌دار", ar: "حقيبة يد منظمة", es: "Bolso tote estructurado", fr: "Sac cabas structuré", de: "Strukturierte Tote Bag" },
    description: {
      en: "Roomy tote with inner pockets — fits a laptop and daily essentials.",
      fa: "کیف جادار با جیب‌های داخلی — لپ‌تاپ و وسایل روزانه جا می‌شود.",
      ar: "حقيبة واسعة بجيوب داخلية — تتسع للحاسوب والأغراض اليومية.",
      es: "Tote amplio con bolsillos interiores: cabe un portátil y lo esencial.",
      fr: "Cabas spacieux avec poches intérieures — pour ordinateur et essentiels.",
      de: "Geräumige Tasche mit Innenfächern — passt für Laptop und Alltägliches."
    }
  },
  {
    id: 16, category: "accessories", type: "hat", price: 19, oldPrice: 0, stock: 100, isNew: false,
    sizes: ["One size"], colors: ["gray", "black", "red"], images: [],
    name: { en: "Ribbed Wool Beanie", fa: "کلاه بافت پشمی", ar: "قبعة صوف محبوكة", es: "Gorro de lana acanalado", fr: "Bonnet en laine côtelé", de: "Gerippte Wollmütze" },
    description: {
      en: "Warm merino-blend beanie with a classic ribbed knit.",
      fa: "کلاه گرم از پشم مرینو با بافت کلاسیک.",
      ar: "قبعة دافئة من مزيج المرينو بحياكة كلاسيكية.",
      es: "Gorro cálido de mezcla merino con punto acanalado clásico.",
      fr: "Bonnet chaud en mérinos mélangé, maille côtelée classique.",
      de: "Warme Mütze aus Merino-Mix mit klassischem Rippstrick."
    }
  }
];

/* Color swatches (keys are translated in i18n.js) */
const COLORS = {
  black: "#1d1d1f", white: "#f5f5f5", gray: "#8e939b", navy: "#1f2d4d", blue: "#4a74a8",
  red: "#b3263a", green: "#13715b", beige: "#d8c3a5", brown: "#6e4b33", pink: "#e3a5b6",
  olive: "#5b6b3a", yellow: "#f2c94c", cream: "#ece2cf", lilac: "#b9a3d6"
};
const CATEGORIES = ["all", "men", "women", "kids", "shoes", "accessories"];
