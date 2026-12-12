/* =========================================================================
   Product names & descriptions in more languages (it, pt, tr, ru, zh, ja, ko, hi).
   Format:  productId: { lang: [name, description], ... }
   Missing translations automatically fall back to English.
   ========================================================================= */
const PRODUCT_TRANSLATIONS = {
  1: {
    it: ["Camicia Oxford classica", "Camicia sciancrata in cotone 100% traspirante. Perfetta per ufficio e sera."],
    pt: ["Camisa Oxford clássica", "Camisa de corte ajustado em algodão 100% respirável. Perfeita para o trabalho e a noite."],
    tr: ["Klasik Oxford Gömlek", "Nefes alan %100 pamuktan dar kesim gömlek. Ofis ve akşam için ideal."],
    ru: ["Классическая рубашка Оксфорд", "Приталенная рубашка из дышащего 100% хлопка. Для офиса и вечера."],
    zh: ["经典牛津衬衫", "100% 透气纯棉修身衬衫，适合办公与晚间场合。"],
    ja: ["クラシック オックスフォードシャツ", "通気性の良いコットン100%のテーラードシャツ。オフィスにも夜のお出かけにも。"],
    ko: ["클래식 옥스퍼드 셔츠", "통기성 좋은 면 100% 테일러드 핏 셔츠. 출근룩과 저녁 모임에 완벽합니다."],
    hi: ["क्लासिक ऑक्सफ़ोर्ड शर्ट", "साँस लेने योग्य 100% कॉटन की टेलर्ड फिट शर्ट। ऑफिस और शाम के लिए बढ़िया।"]
  },
  2: {
    it: ["T-shirt girocollo essenziale", "T-shirt in cotone pesante e morbido, vestibilità comoda. Un must quotidiano."],
    pt: ["Camiseta gola redonda básica", "Camiseta de algodão encorpado e macio, caimento solto. Essencial no dia a dia."],
    tr: ["Basic Bisiklet Yaka Tişört", "Yumuşak, kalın pamuklu rahat kesim tişört. Her günün vazgeçilmezi."],
    ru: ["Базовая футболка", "Мягкая плотная хлопковая футболка свободного кроя. Must-have на каждый день."],
    zh: ["基础圆领 T 恤", "柔软厚实的纯棉 T 恤，宽松版型，日常必备。"],
    ja: ["エッセンシャル クルーネックTシャツ", "柔らかく厚手のコットンTシャツ。ゆったりシルエットの定番アイテム。"],
    ko: ["에센셜 크루넥 티셔츠", "부드럽고 도톰한 면 소재의 릴랙스 핏 티셔츠. 데일리 필수템."],
    hi: ["बेसिक क्रू टी-शर्ट", "मुलायम मोटे कॉटन की आरामदायक टी-शर्ट। रोज़ के लिए ज़रूरी।"]
  },
  3: {
    it: ["Jeans slim elasticizzati", "Denim premium leggermente elasticizzato per il massimo comfort."],
    pt: ["Jeans slim com elastano", "Jeans premium com toque de elastano para conforto o dia todo."],
    tr: ["Slim Fit Likralı Jean", "Gün boyu konfor için hafif esnek premium denim."],
    ru: ["Джинсы слим со стрейчем", "Премиальный деним с эластаном для комфорта весь день."],
    zh: ["修身弹力牛仔裤", "优质弹力牛仔布，全天舒适。"],
    ja: ["スリム ストレッチジーンズ", "程よいストレッチで一日中快適なプレミアムデニム。"],
    ko: ["슬림 스트레치 청바지", "약간의 신축성으로 하루 종일 편안한 프리미엄 데님."],
    hi: ["स्लिम स्ट्रेच जींस", "पूरे दिन आराम के लिए हल्के स्ट्रेच वाला प्रीमियम डेनिम।"]
  },
  4: {
    it: ["Parka impermeabile", "Parka imbottito, antivento e idrorepellente, per inverni freddi."],
    pt: ["Parka impermeável", "Parka com isolamento térmico, corta-vento e resistente à água para invernos frios."],
    tr: ["Su Geçirmez Parka", "Soğuk kışlar için yalıtımlı, rüzgar ve su geçirmez parka."],
    ru: ["Непромокаемая парка", "Утеплённая ветро- и водостойкая парка для холодной зимы."],
    zh: ["防风防水派克大衣", "保暖防风防水派克大衣，专为寒冬打造。"],
    ja: ["全天候型パーカーコート", "寒い冬のための中綿入り防風・撥水パーカー。"],
    ko: ["방풍 방수 파카", "추운 겨울을 위한 보온·방풍·방수 파카."],
    hi: ["वेदरप्रूफ़ पार्का", "ठंडी सर्दियों के लिए इंसुलेटेड, हवा और पानी रोधी पार्का।"]
  },
  5: {
    it: ["Felpa con cappuccio in pile", "Felpa in pile spazzolato con tasca a marsupio. Calda e resistente."],
    pt: ["Moletom com capuz", "Moletom felpado com bolso canguru. Quentinho e durável."],
    tr: ["Polar Kapüşonlu Sweatshirt", "Kanguru cepli şardonlu polar sweatshirt. Sıcak ve dayanıklı."],
    ru: ["Худи из флиса", "Худи из начёсного флиса с карманом-кенгуру. Тёплое и прочное."],
    zh: ["抓绒连帽卫衣", "磨毛抓绒连帽卫衣，袋鼠口袋，温暖耐穿。"],
    ja: ["フリース プルオーバーパーカー", "カンガルーポケット付きの起毛フリースパーカー。暖かく丈夫。"],
    ko: ["플리스 풀오버 후디", "캥거루 포켓이 있는 기모 플리스 후디. 따뜻하고 튼튼합니다."],
    hi: ["फ़्लीस पुलओवर हुडी", "कंगारू पॉकेट वाली ब्रश्ड फ़्लीस हुडी। गर्म और टिकाऊ।"]
  },
  6: {
    it: ["Abito da sera in raso", "Elegante abito fluido in raso per matrimoni, feste e serate speciali."],
    pt: ["Vestido de festa em cetim", "Vestido de cetim fluido e elegante para casamentos, festas e noites especiais."],
    tr: ["Saten Abiye Elbise", "Düğün, parti ve özel geceler için zarif dökümlü saten elbise."],
    ru: ["Атласное вечернее платье", "Элегантное струящееся платье из атласа для свадеб и праздников."],
    zh: ["缎面晚礼服", "优雅垂坠缎面长裙，适合婚礼、派对与特别之夜。"],
    ja: ["サテン イブニングドレス", "結婚式やパーティー、特別な夜に映えるエレガントなサテンドレス。"],
    ko: ["새틴 이브닝 드레스", "결혼식, 파티, 특별한 밤을 위한 우아한 새틴 드레스."],
    hi: ["सैटिन इवनिंग ड्रेस", "शादी, पार्टी और खास रातों के लिए सुंदर बहने वाली सैटिन ड्रेस।"]
  },
  7: {
    it: ["Trench con cintura", "Trench senza tempo in misto cotone idrorepellente."],
    pt: ["Trench coat com cinto", "Trench coat atemporal em mistura de algodão repelente à água."],
    tr: ["Kemerli Trençkot", "Su itici pamuk karışımlı zamansız trençkot."],
    ru: ["Тренч с поясом", "Вневременной тренч из водоотталкивающей хлопковой смеси."],
    zh: ["系带风衣", "经典防泼水棉混纺风衣。"],
    ja: ["ベルテッド トレンチコート", "撥水コットン混紡のタイムレスなトレンチコート。"],
    ko: ["벨티드 트렌치코트", "발수 면 혼방 소재의 클래식 트렌치코트."],
    hi: ["बेल्ट वाला ट्रेंच कोट", "पानी-रोधी कॉटन मिश्रण का सदाबहार ट्रेंच कोट।"]
  },
  8: {
    it: ["Blusa setosa per tutti i giorni", "Blusa leggera dalla caduta morbida. Si abbina a tutto."],
    pt: ["Blusa acetinada do dia a dia", "Blusa leve com caimento suave. Combina com tudo."],
    tr: ["İpeksi Günlük Bluz", "Yumuşak dökümlü hafif bluz. Her şeyle uyumlu."],
    ru: ["Шелковистая блузка", "Лёгкая блузка с мягкой драпировкой. Сочетается со всем."],
    zh: ["丝滑日常衬衫", "轻盈柔顺垂感衬衫，百搭。"],
    ja: ["シルキー デイリーブラウス", "柔らかな落ち感の軽やかなブラウス。どんなスタイルにも。"],
    ko: ["실키 데일리 블라우스", "부드럽게 떨어지는 가벼운 블라우스. 어디에나 잘 어울립니다."],
    hi: ["सिल्की एवरीडे ब्लाउज़", "मुलायम ड्रेप वाला हल्का ब्लाउज़। हर चीज़ के साथ जँचता है।"]
  },
  9: {
    it: ["Pantaloni a gamba larga", "Pantaloni a vita alta e gamba larga dalla linea pulita e moderna."],
    pt: ["Calça pantalona", "Calça de cintura alta e pernas amplas com linhas modernas."],
    tr: ["Bol Paça Pantolon", "Yüksek bel, modern ve sade çizgili bol paça pantolon."],
    ru: ["Широкие брюки", "Брюки с высокой посадкой и широкими штанинами, чистый современный силуэт."],
    zh: ["阔腿裤", "高腰阔腿裤，线条简洁现代。"],
    ja: ["ワイドレッグパンツ", "ハイウエストのすっきりモダンなワイドパンツ。"],
    ko: ["와이드 레그 팬츠", "깔끔하고 모던한 라인의 하이웨이스트 와이드 팬츠."],
    hi: ["वाइड-लेग ट्राउज़र", "साफ़, आधुनिक लाइन वाली हाई-वेस्ट वाइड-लेग पैंट।"]
  },
  10: {
    it: ["Sciarpa in modal", "Sciarpa leggerissima in modal traspirante."],
    pt: ["Lenço macio de modal", "Lenço levíssimo em tecido modal respirável."],
    tr: ["Yumuşak Modal Şal", "Nefes alan modal kumaştan tüy kadar hafif şal."],
    ru: ["Мягкий шарф из модала", "Невесомый шарф из дышащего модала."],
    zh: ["柔软莫代尔围巾", "透气莫代尔面料，轻如羽毛。"],
    ja: ["ソフト モダールスカーフ", "通気性の良いモダール素材の軽やかなスカーフ。"],
    ko: ["소프트 모달 스카프", "통기성 좋은 모달 소재의 깃털처럼 가벼운 스카프."],
    hi: ["सॉफ्ट मोडल स्कार्फ़", "साँस लेने योग्य मोडल कपड़े का बेहद हल्का स्कार्फ़।"]
  },
  11: {
    it: ["Completo in cotone per bambini", "T-shirt e pantaloncini in cotone biologico, delicati sulla pelle sensibile."],
    pt: ["Conjunto infantil de algodão", "Camiseta e short em algodão orgânico, suaves para pele sensível."],
    tr: ["Çocuk Pamuklu Takım", "Hassas cilde nazik organik pamuk tişört ve şort takımı."],
    ru: ["Детский хлопковый комплект", "Футболка и шорты из органического хлопка, бережные к коже."],
    zh: ["儿童纯棉套装", "有机棉 T 恤和短裤套装，呵护敏感肌肤。"],
    ja: ["キッズ コットンセット", "敏感肌にもやさしいオーガニックコットンのTシャツ＆ショーツ。"],
    ko: ["키즈 코튼 세트", "민감한 피부에도 순한 오가닉 코튼 티셔츠와 반바지 세트."],
    hi: ["बच्चों का कॉटन सेट", "ऑर्गेनिक कॉटन की टी-शर्ट और शॉर्ट्स, नाज़ुक त्वचा के लिए कोमल।"]
  },
  12: {
    it: ["Piumino per bambini", "Piumino caldo e leggero con esterno idrorepellente."],
    pt: ["Jaqueta puffer infantil", "Jaqueta puffer quente e leve com exterior resistente à água."],
    tr: ["Çocuk Şişme Mont", "Su itici dış yüzeyli sıcak ve hafif şişme mont."],
    ru: ["Детский пуховик", "Тёплая лёгкая куртка с водоотталкивающим верхом."],
    zh: ["儿童羽绒服", "保暖轻盈，外层防泼水。"],
    ja: ["キッズ パファージャケット", "撥水シェルの暖かく軽いパファージャケット。"],
    ko: ["키즈 패딩 재킷", "발수 겉감의 따뜻하고 가벼운 패딩 재킷."],
    hi: ["बच्चों की पफ़र जैकेट", "पानी-रोधी बाहरी परत वाली गर्म, हल्की पफ़र जैकेट।"]
  },
  13: {
    it: ["Sneakers quotidiane", "Sneakers ammortizzate con tomaia effetto pelle."],
    pt: ["Tênis do dia a dia", "Tênis com amortecimento e cabedal com aparência de couro."],
    tr: ["Günlük Spor Ayakkabı", "Deri görünümlü sade sayalı, yastıklı spor ayakkabı."],
    ru: ["Повседневные кроссовки", "Кроссовки с амортизацией и верхом под кожу."],
    zh: ["日常运动鞋", "缓震运动鞋，简洁仿皮鞋面。"],
    ja: ["エブリデイ スニーカー", "クッション性に優れたレザー調アッパーのスニーカー。"],
    ko: ["에브리데이 스니커즈", "깔끔한 가죽 느낌 갑피의 쿠션 스니커즈."],
    hi: ["एवरीडे स्नीकर्स", "चमड़े जैसे ऊपरी हिस्से वाले कुशन्ड स्नीकर्स।"]
  },
  14: {
    it: ["Scarpe Derby in pelle", "Scarpe Derby in pelle pieno fiore, rifinite a mano."],
    pt: ["Sapatos Derby de couro", "Sapatos Derby em couro legítimo com acabamento manual."],
    tr: ["Deri Derby Ayakkabı", "El işçiliğiyle bitirilmiş tam tahıllı deri derby ayakkabı."],
    ru: ["Кожаные дерби", "Дерби из натуральной кожи с ручной отделкой."],
    zh: ["真皮德比鞋", "全粒面真皮德比鞋，手工打磨。"],
    ja: ["レザー ダービーシューズ", "手仕上げのフルグレインレザー ダービーシューズ。"],
    ko: ["레더 더비 슈즈", "수작업으로 마감한 풀그레인 가죽 더비 슈즈."],
    hi: ["लेदर डर्बी शूज़", "हाथ से फ़िनिश किए गए फ़ुल-ग्रेन लेदर डर्बी जूते।"]
  },
  15: {
    it: ["Borsa tote strutturata", "Tote capiente con tasche interne — per laptop ed essenziali."],
    pt: ["Bolsa tote estruturada", "Tote espaçosa com bolsos internos — cabe notebook e itens do dia."],
    tr: ["Yapılandırılmış Tote Çanta", "İç cepli geniş çanta — dizüstü bilgisayar ve günlük eşyalar sığar."],
    ru: ["Структурированная сумка-тоут", "Вместительная сумка с карманами — подойдёт для ноутбука."],
    zh: ["硬挺托特包", "宽敞托特包带内袋，可放笔记本电脑和日常用品。"],
    ja: ["ストラクチャード トートバッグ", "内ポケット付きの大容量トート。ノートPCも日用品も。"],
    ko: ["스트럭처드 토트백", "내부 포켓이 있는 넉넉한 토트백 — 노트북과 소지품 수납."],
    hi: ["स्ट्रक्चर्ड टोट बैग", "अंदर जेबों वाला बड़ा टोट — लैपटॉप और रोज़ का सामान आ जाता है।"]
  },
  16: {
    it: ["Berretto in lana a coste", "Berretto caldo in misto merino con classica maglia a coste."],
    pt: ["Gorro de lã canelado", "Gorro quente de mistura de merino com tricô canelado clássico."],
    tr: ["Fitilli Yün Bere", "Klasik fitilli örgü, sıcak merinos karışımlı bere."],
    ru: ["Шапка из шерсти в рубчик", "Тёплая шапка из смеси мериноса классической вязки."],
    zh: ["罗纹羊毛针织帽", "美利奴混纺保暖针织帽，经典罗纹。"],
    ja: ["リブ編み ウールビーニー", "メリノ混の暖かいクラシックなリブニット帽。"],
    ko: ["립 울 비니", "클래식 립 니트의 따뜻한 메리노 혼방 비니."],
    hi: ["रिब्ड वूल बीनी", "क्लासिक रिब्ड बुनाई वाली गर्म मेरिनो-मिश्रित टोपी।"]
  }
};

/* Merge into PRODUCTS */
for (const p of PRODUCTS) {
  const tr = PRODUCT_TRANSLATIONS[p.id];
  if (!tr) continue;
  for (const [lang, [name, desc]] of Object.entries(tr)) {
    p.name[lang] = p.name[lang] || name;
    p.description[lang] = p.description[lang] || desc;
  }
}
