/**
 * Ürün kataloğu (kategoriler + ürünler).
 * Görseller geçici Unsplash fotoğraflarıdır; gerçek ürün fotoğrafları yönetim panelinden yüklenecek.
 * İçindekiler, raf ömrü ve ambalaj bilgisi firmadan teyit edilip panelden girilecek (boş alanlar sitede gizlenir).
 */
const t = (tr, en) => ({ tr, en });

const P = {
  francala: '1620921568790-c1cf8984624c',
  baguette: '1568471173242-461f0a730452',
  panLoaf: '1598373182133-52452f7691ef',
  bun: '1571091718767-18b5b1457add',
  smash: '1609167830220-7164aa360951',
  roll: '1595535873420-a599195b3f4a',
  flat: '1597079910443-60c43fc4f729',
  village: '1586444248902-2f64eddc13df',
  ciabatta: '1586765501019-cbe3973ef8fa',
  wholeWheat: '1549931319-a545dcf3bc73',
  rye: '1534620808146-d33bb39128b2',
  multigrain: '1509440159596-0249088772ff',
  artisan: '1608198093002-ad4e005484ec',
  wheat: '1499529112087-3cb3b73cec95',
  acma: '1483695028939-5bb13f8648b0',
  pogaca: '1530610476181-d83430b64dcd',
  simit: '1568254183919-78a4f43a2877',
  breakfast: '1504754524776-8f4f37790ca0',
};

const GLUTEN = t('Gluten (buğday) içerir.', 'Contains gluten (wheat).');
const GLUTEN_RYE = t('Gluten (buğday, çavdar) içerir.', 'Contains gluten (wheat, rye).');
const GLUTEN_SESAME = t('Gluten ve susam içerir.', 'Contains gluten and sesame.');
const GLUTEN_MILK = t('Gluten ve süt ürünü içerir.', 'Contains gluten and dairy.');
const GLUTEN_WALNUT = t('Gluten ve ceviz (sert kabuklu meyve) içerir.', 'Contains gluten and walnuts (tree nuts).');

export const categories = [
  {
    key: 'sofra',
    slug: 'sofra-ekmekleri',
    name: t('Sofra Ekmekleri', 'Table Breads'),
    description: t(
      'Her gün taze, her saat sıcak; sofraların temel ekmekleri.',
      'Fresh every day, warm every hour: the everyday breads of every table.'
    ),
  },
  {
    key: 'ozel',
    slug: 'ozel-ekmekler',
    name: t('Özel Ekmekler', 'Specialty Breads'),
    description: t(
      'Artizan, ata tohumu ve İtalyan usulü özel reçeteler.',
      'Artisan, heritage-grain and Italian-style specialty recipes.'
    ),
  },
  {
    key: 'endustriyel',
    slug: 'endustriyel-fast-food',
    name: t('Endüstriyel & Fast Food', 'Foodservice & Fast Food'),
    description: t(
      'Restoran, büfe, catering ve kurumsal mutfaklar için standart ölçülü ürünler.',
      'Standard-sized products for restaurants, kiosks, caterers and corporate kitchens.'
    ),
  },
  {
    key: 'unlu',
    slug: 'unlu-mamuller',
    name: t('Unlu Mamuller', 'Bakery Goods'),
    description: t(
      'Lavaş, yufka, simit, poğaça ve açma: sabahların ve sofraların vazgeçilmezleri.',
      'Flatbreads, yufka, simit, poğaça and açma: essentials of every morning and table.'
    ),
  },
];

/* ---------- SOFRA EKMEKLERİ ---------- */
const sofra = [
  {
    img: P.francala,
    featured: true,
    weight: '240 g',
    name: t('Tekli Ekmek (Francala)', 'Classic White Loaf (Francala)'),
    shortDescription: t('Çıtır kabuk, yumuşacık iç. Sofraların klasik ekmeği.', 'Crispy crust, soft crumb. The classic loaf of every table.'),
    description: t(
      'Geleneksel reçetesine sadık kalınarak modern fırınlarımızda pişirilen francala; altın renkli çıtır kabuğu ve yumuşak içiyle her öğünün eşlikçisidir.',
      'Baked in our modern ovens while staying true to its traditional recipe, our francala is the companion of every meal with its golden crispy crust and soft crumb.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.francala,
    weight: '200 g',
    name: t('Tekli Ekmek (Francala)', 'Classic White Loaf (Francala)'),
    shortDescription: t('Klasik francalanın 200 gramlık pratik boyu.', 'The handy 200 g size of our classic francala.'),
    description: t(
      'Sevilen francala lezzeti, tek kişilik ve toplu tüketim noktaları için daha küçük gramajda.',
      'The beloved francala taste in a smaller size, ideal for single servings and mass catering.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.wholeWheat,
    weight: '200 g',
    name: t('Kepek Ekmeği', 'Bran Bread'),
    shortDescription: t('Lif bakımından zengin, hafif ve doyurucu.', 'Rich in fibre, light and filling.'),
    description: t(
      'Buğday kepeğiyle hazırlanan ekmeğimiz, dengeli beslenmek isteyenler için günlük sofraya lifli bir alternatif sunar.',
      'Made with wheat bran, this loaf offers a fibre-rich alternative for those who want a balanced everyday diet.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.wholeWheat,
    weight: '350 g',
    name: t('Tambuğday Ekmeği', 'Whole Wheat Bread'),
    shortDescription: t('Tam buğday ununun doğal lezzeti.', 'The natural flavour of whole wheat flour.'),
    description: t(
      'Tam buğday unuyla hazırlanan, yoğun dokulu ve besleyici ekmeğimiz; tokluk hissini uzun süre korur.',
      'Made with whole wheat flour, our dense and nourishing loaf keeps you full for longer.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.multigrain,
    weight: '350 g',
    name: t('Tahıllı Ekmek', 'Multigrain Bread'),
    shortDescription: t('Tahıl ve tohumlarla zenginleştirilmiş.', 'Enriched with grains and seeds.'),
    description: t(
      'Farklı tahıl ve tohumların bir araya geldiği ekmeğimiz, kahvaltıdan akşam yemeğine her sofraya renk ve lezzet katar.',
      'Combining a variety of grains and seeds, our loaf brings colour and flavour to every meal from breakfast to dinner.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.rye,
    weight: '350 g',
    name: t('Çavdar Ekmeği', 'Rye Bread'),
    shortDescription: t('Koyu renkli, aromatik ve doyurucu.', 'Dark, aromatic and hearty.'),
    description: t(
      'Çavdar unuyla hazırlanan ekmeğimiz, hafif ekşimsi aroması ve sıkı dokusuyla uzun süre taze kalır.',
      'Made with rye flour, our loaf stays fresh for longer thanks to its slightly tangy aroma and firm texture.'
    ),
    allergens: GLUTEN_RYE,
  },
  {
    img: P.village,
    featured: true,
    weight: '700 g',
    name: t('Ekşi Mayalı Köy Ekmeği', 'Sourdough Village Bread'),
    shortDescription: t('Ekşi maya ile uzun fermantasyon, kalın çıtır kabuk.', 'Long sourdough fermentation, thick crispy crust.'),
    description: t(
      'Ekşi mayayla sabırla mayalanan köy ekmeğimiz; kalın kabuğu, derin aroması ve uzun süre taze kalan iç dokusuyla eski fırın ekmeklerinin tadını sofranıza getirir.',
      'Patiently fermented with sourdough, our village bread brings the taste of old-fashioned oven bread to your table with its thick crust, deep aroma and long-lasting soft crumb.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.flat,
    weight: '300 g',
    name: t('Bazlama Ekmeği', 'Bazlama Flatbread'),
    shortDescription: t('Yumuşacık, kabarık geleneksel bazlama.', 'Soft, fluffy traditional bazlama.'),
    description: t(
      'Sacda pişmiş gibi yumuşak ve kabarık bazlamamız; kahvaltılarda, tostlarda ve sıcak yemeklerin yanında ideal.',
      'Soft and fluffy as if baked on a griddle, our bazlama is ideal for breakfast, toasties and alongside hot dishes.'
    ),
    allergens: GLUTEN,
  },
];

/* ---------- ÖZEL EKMEKLER ---------- */
const ozel = [
  {
    img: P.artisan,
    weight: '700 g',
    name: t('Artizan Zeytinli Domatesli Ekmek', 'Artisan Olive & Tomato Bread'),
    shortDescription: t('Zeytin ve domatesin Akdeniz lezzeti.', 'The Mediterranean flavour of olives and tomatoes.'),
    description: t(
      'Zeytin ve domatesle zenginleştirilen artizan ekmeğimiz, uzun fermantasyonla gelişen aromasıyla kahvaltı ve meze sofralarının yıldızı.',
      'Enriched with olives and tomatoes, our artisan loaf develops its aroma through long fermentation — the star of breakfast and meze tables.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.multigrain,
    featured: true,
    weight: '700 g',
    name: t('Artizan Cevizli Ekmek', 'Artisan Walnut Bread'),
    shortDescription: t('Bol cevizli, çıtır kabuklu artizan ekmek.', 'Artisan loaf with plenty of walnuts and a crispy crust.'),
    description: t(
      'Cömertçe eklenen cevizleriyle hem lezzetli hem besleyici artizan ekmeğimiz, peynir tabakları ve kahvaltılar için mükemmel bir eşlikçi.',
      'Generously filled with walnuts, our artisan loaf is both tasty and nourishing — a perfect partner for cheese boards and breakfasts.'
    ),
    allergens: GLUTEN_WALNUT,
  },
  {
    img: P.wheat,
    featured: true,
    weight: '500 g',
    name: t('Siyez Ekmek', 'Einkorn (Siyez) Bread'),
    shortDescription: t('Ata tohumu siyez buğdayıyla.', 'Made with heritage einkorn wheat.'),
    description: t(
      'Anadolu’nun kadim ata tohumu siyez buğdayından hazırlanan ekmeğimiz, kendine has aroması ve doğal lezzetiyle öne çıkar.',
      'Made from einkorn, Anatolia’s ancient heritage wheat, our bread stands out with its distinctive aroma and natural taste.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.village,
    weight: '500 – 700 g',
    name: t('Karakılçık Ekmek', 'Karakılçık Heritage Wheat Bread'),
    shortDescription: t('Ata tohumu karakılçık buğdayından.', 'From heritage karakılçık wheat.'),
    description: t(
      'Yerli ata tohumu karakılçık buğdayıyla hazırlanan ekmeğimiz; koyu kabuğu ve zengin aromasıyla geleneksel lezzeti yaşatır.',
      'Made with native karakılçık heritage wheat, our bread keeps traditional flavour alive with its dark crust and rich aroma.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.village,
    weight: '500 – 700 g',
    name: t('Sarı Buğday Ekmek', 'Golden Wheat Bread'),
    shortDescription: t('Sarı buğdayın kendine has rengi ve tadı.', 'The distinctive colour and taste of golden wheat.'),
    description: t(
      'Sarı buğday unuyla hazırlanan ekmeğimiz, altın sarısı iç dokusu ve hafif tatlımsı aromasıyla sofralara farklı bir lezzet getirir.',
      'Made with golden wheat flour, our loaf brings a different taste to the table with its golden crumb and mildly sweet aroma.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.ciabatta,
    weight: '120 g',
    name: t('Focaccia', 'Focaccia'),
    shortDescription: t('Zeytinyağlı, yumuşak İtalyan ekmeği.', 'Soft Italian bread with olive oil.'),
    description: t(
      'Zeytinyağıyla hazırlanan, yumuşak ve hava kabarcıklı focaccia; sandviçler, kafeler ve servis tabakları için ideal.',
      'Made with olive oil, our soft and airy focaccia is ideal for sandwiches, cafés and serving platters.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.ciabatta,
    featured: true,
    weight: '110 g',
    name: t('Ciabatta', 'Ciabatta'),
    shortDescription: t('İnce çıtır kabuk, bol gözenekli iç.', 'Thin crispy crust, open airy crumb.'),
    description: t(
      'Yüksek hidrasyonlu hamuruyla hazırlanan ciabatta; çıtır kabuğu ve hafif dokusuyla gurme sandviçlerin vazgeçilmezi.',
      'Made with a high-hydration dough, our ciabatta is a must for gourmet sandwiches with its crispy crust and light texture.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.ciabatta,
    weight: '110 g',
    name: t('Zeytinli Domatesli Ciabatta', 'Olive & Tomato Ciabatta'),
    shortDescription: t('Zeytin ve domatesle zenginleştirilmiş ciabatta.', 'Ciabatta enriched with olives and tomatoes.'),
    description: t(
      'Klasik ciabattamıza zeytin ve domatesin Akdeniz dokunuşu; sandviçlere ve servis sepetlerine renk katar.',
      'Our classic ciabatta with a Mediterranean touch of olives and tomatoes, adding colour to sandwiches and bread baskets.'
    ),
    allergens: GLUTEN,
  },
];

/* ---------- ENDÜSTRİYEL & FAST FOOD ---------- */
const rollDesc = (tr, en) =>
  t(
    `${tr} Otel, restoran, okul ve catering servislerinde porsiyon kontrolünü kolaylaştırır.`,
    `${en} Makes portion control easy for hotels, restaurants, schools and caterers.`
  );

const endustriyel = [
  {
    img: P.roll,
    weight: '50 g',
    name: t('Roll Ekmek', 'Bread Roll'),
    shortDescription: t('Tek porsiyonluk sade roll ekmek.', 'Single-serving plain bread roll.'),
    description: rollDesc('Yumuşak içli, tek porsiyonluk sade roll ekmek.', 'A soft, single-serving plain bread roll.'),
    allergens: GLUTEN,
  },
  {
    img: P.roll,
    weight: '50 g',
    name: t('Kepekli Roll Ekmek', 'Bran Bread Roll'),
    shortDescription: t('Lifli, tek porsiyonluk roll ekmek.', 'Fibre-rich, single-serving bread roll.'),
    description: rollDesc('Buğday kepeğiyle hazırlanan tek porsiyonluk roll ekmek.', 'A single-serving bread roll made with wheat bran.'),
    allergens: GLUTEN,
  },
  {
    img: P.roll,
    weight: '50 g',
    name: t('Tuzsuz Roll Ekmek', 'Salt-Free Bread Roll'),
    shortDescription: t('Tuz kısıtlaması olan menüler için.', 'For salt-restricted menus.'),
    description: rollDesc(
      'Tuz eklenmeden hazırlanan, hastane ve diyet menülerine uygun roll ekmek.',
      'A bread roll made without added salt, suitable for hospital and diet menus.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.roll,
    weight: '50 g',
    name: t('Tambuğdaylı Roll Ekmek', 'Whole Wheat Bread Roll'),
    shortDescription: t('Tam buğday unlu, tek porsiyonluk roll.', 'Single-serving whole wheat roll.'),
    description: rollDesc('Tam buğday unuyla hazırlanan tek porsiyonluk roll ekmek.', 'A single-serving bread roll made with whole wheat flour.'),
    allergens: GLUTEN,
  },
  {
    img: P.baguette,
    weight: '110 g',
    name: t('Gurme Sandviç Ekmeği (Susamlı)', 'Gourmet Sandwich Bread (Sesame)'),
    shortDescription: t('Susamlı, çıtır kabuklu gurme sandviç ekmeği.', 'Sesame-topped gourmet sandwich bread with a crispy crust.'),
    description: t(
      'Kafe, büfe ve restoranlar için geliştirilen susamlı sandviç ekmeğimiz; içi yumuşak, kabuğu çıtır ve malzemeyi taşıyacak kadar sağlam.',
      'Developed for cafés, kiosks and restaurants, our sesame sandwich bread has a soft crumb and a crispy crust sturdy enough to hold any filling.'
    ),
    allergens: GLUTEN_SESAME,
  },
  {
    img: P.baguette,
    weight: '110 g',
    name: t('Sandviç Ekmeği (Susamsız)', 'Sandwich Bread (No Sesame)'),
    shortDescription: t('Sade, susamsız sandviç ekmeği.', 'Plain sandwich bread without sesame.'),
    description: t(
      'Gurme sandviç ekmeğimizin susamsız hali; sade lezzetiyle her türlü sandviç tarifine uyum sağlar.',
      'The sesame-free version of our gourmet sandwich bread, suiting any sandwich recipe with its plain taste.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.bun,
    featured: true,
    weight: '110 g',
    name: t('Gurme Hamburger Ekmeği', 'Gourmet Burger Bun'),
    shortDescription: t('Yumuşak, parlak kabuklu gurme burger ekmeği.', 'Soft gourmet burger bun with a glossy crust.'),
    description: t(
      'Gurme burger restoranları için hazırlanan, yumuşak dokulu ve parlak kabuklu hamburger ekmeğimiz; ızgarada şeklini korur, sosu dağıtmaz.',
      'Made for gourmet burger restaurants, our soft, glossy bun holds its shape on the grill and keeps sauces in place.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.smash,
    weight: '110 g',
    name: t('Smash Hamburger Ekmeği', 'Smash Burger Bun'),
    shortDescription: t('Smash burgerler için yumuşak ve dayanıklı.', 'Soft yet sturdy, made for smash burgers.'),
    description: t(
      'İnce ve çıtır smash köftelerle uyum için özel olarak geliştirilen, yumuşak ama dağılmayan hamburger ekmeği.',
      'A soft yet sturdy bun specially developed to pair with thin, crispy smash patties.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.bun,
    weight: '70 g',
    name: t('Büfe Hamburger Ekmeği', 'Kiosk Burger Bun'),
    shortDescription: t('Büfe ve hızlı servis için ekonomik boy.', 'Economical size for kiosks and quick service.'),
    description: t(
      'Büfe, kantin ve hızlı servis noktaları için uygun gramajlı, yumuşak hamburger ekmeği.',
      'A soft burger bun in a practical size for kiosks, canteens and quick-service outlets.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.bun,
    weight: '50 g',
    name: t('Mini Burger Ekmeği', 'Mini Burger Bun'),
    shortDescription: t('Kokteyl ve ikramlar için mini boy.', 'Mini size for cocktails and catering.'),
    description: t(
      'Kokteyl, organizasyon ve ikram menüleri için hazırlanan mini burger ekmeği.',
      'A mini burger bun made for cocktail parties, events and catering menus.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.roll,
    weight: '50 g',
    name: t('Mini Bull', 'Mini Bull'),
    shortDescription: t('Mini boy, yumuşak servis ekmeği.', 'Soft mini serving bread.'),
    description: t(
      'Yemek servislerinde ve ikram sepetlerinde kullanılan, yumuşak dokulu mini servis ekmeği.',
      'A soft mini serving bread for meal services and bread baskets.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.panLoaf,
    name: t('Jumbo Tost Ekmeği', 'Jumbo Toast Bread'),
    shortDescription: t('Geniş dilimli jumbo tost ekmeği.', 'Wide-sliced jumbo toast bread.'),
    allergens: GLUTEN,
  },
  {
    img: P.panLoaf,
    name: t('Büfe Tost Ekmeği', 'Kiosk Toast Bread'),
    shortDescription: t('Büfeler için standart tost ekmeği.', 'Standard toast bread for kiosks.'),
    allergens: GLUTEN,
  },
  {
    img: P.panLoaf,
    name: t('Ayvalık Tost Ekmeği', 'Ayvalık Toast Bread'),
    shortDescription: t('Ayvalık tostu için uzun, yumuşak ekmek.', 'Long, soft bread for Ayvalık-style toasties.'),
    allergens: GLUTEN,
  },
  {
    img: P.panLoaf,
    name: t('Tambuğday Tost Ekmeği', 'Whole Wheat Toast Bread'),
    shortDescription: t('Tam buğday unlu tost ekmeği.', 'Whole wheat toast bread.'),
    allergens: GLUTEN,
  },
];

/* ---------- UNLU MAMULLER ---------- */
const tortilla = (whole, size, weight) => ({
  img: P.flat,
  weight: `${size} · ${weight}`,
  name: whole ? t(`Tambuğday Tortilla Lavaş ${size}`, `Whole Wheat Tortilla Wrap ${size}`) : t(`Tortilla Lavaş ${size}`, `Tortilla Wrap ${size}`),
  shortDescription: whole
    ? t('Tam buğday unlu, esnek tortilla lavaş.', 'Flexible whole wheat tortilla wrap.')
    : t('İnce, esnek ve yırtılmayan tortilla lavaş.', 'Thin, flexible, tear-resistant tortilla wrap.'),
  description: t(
    'Dürüm, wrap ve quesadilla için ideal; katlandığında kırılmayan esnek dokusuyla yoğun servislerde zaman kazandırır.',
    'Ideal for dürüm, wraps and quesadillas; its flexible texture does not crack when folded, saving time during busy service.'
  ),
  allergens: GLUTEN,
});

const pogaca = (trName, enName, allergens, featured = false) => ({
  img: P.pogaca,
  featured,
  weight: '90 g',
  name: t(trName, enName),
  shortDescription: t('Yumuşacık, günlük taze poğaça.', 'Soft poğaça, baked fresh daily.'),
  description: t(
    `Kahvaltıların ve çay saatlerinin vazgeçilmezi ${trName.toLocaleLowerCase('tr')}; her sabah taze pişirilir.`,
    `A breakfast and tea-time favourite, our ${enName.toLowerCase()} is baked fresh every morning.`
  ),
  allergens,
});

const acma = (trName, enName, allergens) => ({
  img: P.acma,
  weight: '120 g',
  name: t(trName, enName),
  shortDescription: t('Kat kat, yumuşak dokulu açma.', 'Soft, layered açma.'),
  description: t(
    `Yumuşak ve hafif dokulu ${trName.toLocaleLowerCase('tr')}; kahvaltılar ve ara öğünler için doyurucu bir lezzet.`,
    `Soft and light, our ${enName.toLowerCase()} is a satisfying treat for breakfast and snacks.`
  ),
  allergens,
});

const unlu = [
  {
    img: P.flat,
    weight: '60 g',
    name: t('Tandır Lavaş', 'Tandır Lavash'),
    shortDescription: t('Tandır usulü ince lavaş.', 'Thin tandır-style lavash.'),
    description: t(
      'Tandır usulüyle pişirilen ince ve yumuşak lavaşımız; kebap, dürüm ve ızgara servisleri için ideal.',
      'Baked tandır-style, our thin and soft lavash is ideal for kebabs, wraps and grill service.'
    ),
    allergens: GLUTEN,
  },
  tortilla(false, '30 cm', '90 g'),
  tortilla(true, '30 cm', '90 g'),
  tortilla(false, '20 cm', '45 g'),
  tortilla(true, '20 cm', '45 g'),
  {
    img: P.flat,
    weight: '1000 g',
    name: t('El Açması Yufka', 'Hand-Rolled Yufka'),
    shortDescription: t('Usta elinde açılmış ince yufka.', 'Thin yufka rolled by hand.'),
    description: t(
      'Usta ellerde tek tek açılan yufkamız; börek, gözleme ve dürümler için ince ve esnek yapısını korur.',
      'Rolled sheet by sheet by our masters, our yufka stays thin and flexible for börek, gözleme and wraps.'
    ),
    allergens: GLUTEN,
  },
  {
    img: P.simit,
    featured: true,
    weight: '90 g',
    name: t('Simit', 'Simit'),
    shortDescription: t('Pekmeze batırılmış, bol susamlı, çıtır çıtır.', 'Dipped in grape molasses, generously sesame-coated and crunchy.'),
    description: t(
      'Pekmezli suya batırılıp bol susama bulanan simitlerimiz, sabahlara çıtır bir başlangıç sunar.',
      'Dipped in molasses water and coated with plenty of sesame, our simit offers a crunchy start to every morning.'
    ),
    allergens: GLUTEN_SESAME,
  },
  {
    img: P.simit,
    weight: '90 g',
    name: t('Pastane Simiti', 'Bakery-Style Simit'),
    shortDescription: t('Yumuşak dokulu pastane usulü simit.', 'Soft, bakery-style simit.'),
    description: t(
      'Pastane usulü hazırlanan yumuşak dokulu simidimiz; çay ve kahvaltı sofralarının sevilen lezzeti.',
      'Made bakery-style with a soft texture, our simit is a favourite at tea and breakfast tables.'
    ),
    allergens: GLUTEN_SESAME,
  },
  pogaca('Kaşarlı Poğaça', 'Kashar Cheese Poğaça', GLUTEN_MILK, true),
  pogaca('Peynirli Poğaça', 'White Cheese Poğaça', GLUTEN_MILK),
  pogaca('Zeytinli Poğaça', 'Olive Poğaça', GLUTEN),
  pogaca('Patatesli Poğaça', 'Potato Poğaça', GLUTEN),
  acma('Kaşarlı Açma', 'Kashar Cheese Açma', GLUTEN_MILK),
  acma('Zeytinli Açma', 'Olive Açma', GLUTEN),
  acma('Patatesli Açma', 'Potato Açma', GLUTEN),
  {
    img: P.breakfast,
    weight: '1 kg',
    name: t('Kurabiye Çeşitleri', 'Assorted Cookies'),
    shortDescription: t('Tuzlu ve tatlı kurabiye çeşitleri.', 'Assorted savoury and sweet cookies.'),
    description: t(
      'Çay saatleri, ikramlar ve kurumsal organizasyonlar için kilogramla sunulan kurabiye çeşitlerimiz.',
      'Our assorted cookies, sold by the kilogram for tea time, hospitality and corporate events.'
    ),
    allergens: t('Gluten içerir. İçeriği çeşide göre değişir.', 'Contains gluten. Contents vary by variety.'),
  },
  {
    img: P.simit,
    weight: '200 g',
    name: t('Kandil Simidi', 'Kandil Simit'),
    shortDescription: t('Kandil gecelerinin geleneksel lezzeti.', 'The traditional treat of Kandil nights.'),
    description: t(
      'Mübarek kandil gecelerinde sevdiklerinize ikram edebileceğiniz geleneksel kandil simidi.',
      'A traditional kandil simit to share with loved ones on holy Kandil nights.'
    ),
    allergens: GLUTEN_SESAME,
  },
  {
    img: P.pogaca,
    name: t('Sade Poğaça', 'Plain Poğaça'),
    shortDescription: t('Yumuşacık, sade poğaça.', 'Soft, plain poğaça.'),
    allergens: GLUTEN,
  },
];

export const products = [
  ...sofra.map((p) => ({ cat: 'sofra', ...p })),
  ...ozel.map((p) => ({ cat: 'ozel', ...p })),
  ...endustriyel.map((p) => ({ cat: 'endustriyel', ...p })),
  ...unlu.map((p) => ({ cat: 'unlu', ...p })),
];
