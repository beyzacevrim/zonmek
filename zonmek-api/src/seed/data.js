/**
 * Örnek içerik. Görseller Unsplash'ten (ücretsiz lisans) geçici olarak alınır;
 * gerçek ürün fotoğrafları geldiğinde yönetim panelinden değiştirilecek.
 * img: Unsplash fotoğraf kimliği.
 */
const t = (tr, en) => ({ tr, en });

export const IMG = {
  heroBreads: '1608198093002-ad4e005484ec',
  kneading: '1517686469429-8bdb88b9f907',
  wheatField: '1500382017468-9049fed747ef',
  wheatClose: '1499529112087-3cb3b73cec95',
  bakeryShelves: '1579697096985-41fe1430e5df',
  truck: '1601584115197-04ecc0da31d7',
  handsLoaf: '1486887396153-fa416526c108',
  lab: '1581093450021-4a7360e9a6b5',
  bakeryWorker: '1587241321921-91a834d6d191',
  warehouse: '1586528116311-ad8dd3c8310d',
  catering: '1608835291093-394b0c943a75',
  market: '1517433670267-08bbd4be890f',
  breakfast: '1504754524776-8f4f37790ca0',
  display: '1568254183919-78a4f43a2877',
  burgers: '1609167830220-7164aa360951',
};

export { categories, products } from './catalog.js';

export const slides = [
  {
    img: IMG.heroBreads,
    eyebrow: t('Geleneğin fırınından', 'From the oven of tradition'),
    title: t('Mayasında Emek Var.', 'Kneaded with Care.'),
    subtitle: t(
      'Sofranıza koyduğumuz her ekmeği, kendi evimizin sofrasına koyar gibi özenle hazırlıyoruz.',
      'We bake every loaf for your table with the same care we would for our own family.'
    ),
    buttonText: t('Ekmeklerimizi Tanıyın', 'Meet Our Breads'),
    buttonLink: '/urunler',
  },
  {
    img: IMG.kneading,
    eyebrow: t('Ustalarımızın elinden', 'Made by our master bakers'),
    title: t('Siz Uyurken Hamurunuz Mayalanıyor', 'While You Sleep, Your Dough Is Rising'),
    subtitle: t(
      'Ustalarımız gün doğmadan işbaşı yapar; siz uyandığınızda ekmeğiniz çoktan fırından çıkmış olur.',
      'Our bakers start before sunrise, so by the time you wake up, your bread is already out of the oven.'
    ),
    buttonText: t('Bizi Tanıyın', 'Get to Know Us'),
    buttonLink: '/kurumsal',
  },
  {
    img: IMG.bakeryShelves,
    eyebrow: t('Fırından yeni çıktı', 'Fresh out of the oven'),
    title: t('Kokusu Sofranıza Kadar Gelsin', 'Let the Aroma Reach Your Table'),
    subtitle: t(
      'Ekmeğiniz fırından çıktığı gibi yola koyulur; kapınıza ulaştığında hâlâ sıcacıktır.',
      'Your bread leaves the oven and heads straight to you; it is still warm when it reaches your door.'
    ),
    buttonText: t('Nasıl Üretiyoruz?', 'How We Bake'),
    buttonLink: '/uretim-kalite',
  },
  {
    img: IMG.truck,
    eyebrow: t('Fabrikadan okula', 'From factories to schools'),
    title: t('Emek Veren Herkesin Sofrasında', 'On the Table of Everyone Who Works Hard'),
    subtitle: t(
      'Vardiya yemeğinden okul kantinine, ekmeğiniz her gün aynı saatte, aynı tazelikte yanınızda.',
      'From the shift canteen to the school cafeteria, your bread arrives at the same time, just as fresh, every single day.'
    ),
    buttonText: t('Teklif İsteyin', 'Ask for a Quote'),
    buttonLink: '/teklif-al',
  },
  {
    img: IMG.wheatField,
    eyebrow: t('Herkese yetecek kadar', 'Enough for everyone'),
    title: t('Güzel Ekmek Herkesin Hakkı', "Good Bread Is Everyone's Right"),
    subtitle: t(
      'Kaliteli ekmeği her sofraya uygun fiyatla ulaştırmak bizim en büyük derdimiz.',
      'Bringing quality bread to every table at a fair price is what we care about most.'
    ),
    buttonText: t('Kimlere Hizmet Veriyoruz?', 'Who We Serve'),
    buttonLink: '/hizmet-noktalari',
  },
];

export const sectors = [
  {
    icon: 'Factory',
    img: IMG.warehouse,
    title: t('Kurumsal Firmalar & Fabrikalar', 'Corporations & Factories'),
    summary: t('Vardiyalı çalışan işletmeler için her öğüne taze ekmek.', 'Fresh bread for every meal at shift-based operations.'),
    description: t(
      'Yüzlerce çalışanın beslendiği fabrika ve kurumsal yemekhanelere vardiya saatlerine göre planlanmış, kesintisiz ekmek tedariki sağlıyoruz.',
      'We provide uninterrupted bread supply to factories and corporate canteens feeding hundreds of employees, planned around shift hours.'
    ),
    bullets: [
      t('Vardiya saatlerine uygun sevkiyat', 'Deliveries timed to shifts'),
      t('Sözleşmeli sabit fiyat', 'Fixed contract pricing'),
      t('Aylık faturalama', 'Monthly invoicing'),
    ],
  },
  {
    icon: 'ChefHat',
    img: IMG.catering,
    title: t('Catering Firmaları', 'Catering Companies'),
    summary: t('Standart gramaj, hijyenik ambalaj, zamanında teslim.', 'Standard weights, hygienic packaging, on-time delivery.'),
    description: t(
      'Catering operasyonlarının ihtiyaç duyduğu porsiyon kontrolüne uygun, standart gramajlı ürünlerle mutfaklarınızın yükünü hafifletiyoruz.',
      'Standard-weight products suited to portion control lighten the load on your catering kitchens.'
    ),
    bullets: [
      t('Porsiyon kontrollü ürünler', 'Portion-controlled products'),
      t('Özel ebat üretimi', 'Custom-size production'),
      t('Erken saat teslimatı', 'Early-hour delivery'),
    ],
  },
  {
    icon: 'Store',
    img: IMG.market,
    title: t('Marketler & Zincir Mağazalar', 'Markets & Retail Chains'),
    summary: t('Rafta her an taze ürün, düzenli ikmal.', 'Always-fresh shelves with regular replenishment.'),
    description: t(
      'Marketler ve zincir mağazalar için günde birden fazla sevkiyatla raflarınızı her an taze ve dolu tutuyoruz.',
      'Multiple daily deliveries keep your shelves fresh and stocked at all times.'
    ),
    bullets: [
      t('Günde çoklu sevkiyat', 'Multiple daily deliveries'),
      t('İade ve stok yönetimi', 'Returns & stock management'),
      t('Raf düzeni desteği', 'Shelf display support'),
    ],
  },
  {
    icon: 'GraduationCap',
    img: IMG.breakfast,
    title: t('Okullar & Yurtlar', 'Schools & Dormitories'),
    summary: t('Öğrencilerimize güvenle sunulacak sağlıklı ürünler.', 'Healthy products served safely to students.'),
    description: t(
      'Okul kantinleri, pansiyonlar ve öğrenci yurtları için besin değeri yüksek, hijyenik koşullarda üretilmiş ekmek ve unlu mamuller.',
      'Nutritious bread and pastries produced under hygienic conditions for school canteens, boarding houses and dormitories.'
    ),
    bullets: [
      t('Tam buğday ve tahıllı seçenekler', 'Whole wheat & multigrain options'),
      t('Kahvaltı paketleri', 'Breakfast packages'),
      t('Dönemlik anlaşmalar', 'Term-based agreements'),
    ],
  },
  {
    icon: 'Landmark',
    img: IMG.display,
    title: t('Kamu Kurumları', 'Public Institutions'),
    summary: t('İhale ve şartnamelere uygun, belgelendirilmiş üretim.', 'Certified production compliant with tenders and specifications.'),
    description: t(
      'Hastaneler, belediyeler ve kamu kurumlarının şartnamelerine uygun, izlenebilir ve belgelendirilmiş üretim süreçleriyle hizmet veriyoruz.',
      'We serve hospitals, municipalities and public bodies with traceable, certified processes that meet their specifications.'
    ),
    bullets: [
      t('Şartnameye uygun üretim', 'Specification-compliant production'),
      t('Parti bazlı izlenebilirlik', 'Batch-level traceability'),
      t('Resmi belgelendirme', 'Official documentation'),
    ],
  },
  {
    icon: 'UtensilsCrossed',
    img: IMG.burgers,
    title: t('Otel, Restoran & Kafeler', 'Hotels, Restaurants & Cafés'),
    summary: t('Menünüze özel ekmek çözümleri.', 'Bread solutions tailored to your menu.'),
    description: t(
      'Hamburger ekmeğinden çabataya, işletmenizin konseptine uygun ürünleri özel ebat ve reçetelerle üretiyoruz.',
      'From burger buns to ciabatta, we produce items in custom sizes and recipes to match your concept.'
    ),
    bullets: [
      t('Konsepte özel reçete', 'Concept-specific recipes'),
      t('Esnek sipariş miktarı', 'Flexible order quantities'),
      t('Hızlı teslimat', 'Fast delivery'),
    ],
  },
];

const LOREM_KVKK_TR = `Bu metin örnek amaçlıdır ve yayına alınmadan önce hukuk danışmanınız tarafından gözden geçirilmelidir.

1. Veri Sorumlusu
6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca kişisel verileriniz, veri sorumlusu sıfatıyla ZONMEK A.Ş. ("Şirket") tarafından aşağıda açıklanan kapsamda işlenebilecektir.

2. İşlenen Kişisel Veriler
İletişim, teklif ve başvuru formları aracılığıyla paylaştığınız ad-soyad, firma/kurum adı, e-posta adresi, telefon numarası, şehir ve mesaj içeriği.

3. İşleme Amaçları
Talebinizin değerlendirilmesi, size geri dönüş yapılması, teklif hazırlanması ve ticari ilişkinin yürütülmesi.

4. Aktarım
Kişisel verileriniz yasal yükümlülükler dışında üçüncü kişilerle paylaşılmaz.

5. Haklarınız
KVKK'nın 11. maddesi kapsamındaki haklarınızı kullanmak için iletişim sayfamızdaki adresler üzerinden bize başvurabilirsiniz.`;

const LOREM_KVKK_EN = `This text is a sample and must be reviewed by your legal counsel before publication.

1. Data Controller
Under the Turkish Personal Data Protection Law No. 6698 ("KVKK"), your personal data may be processed by ZONMEK A.Ş. ("Company") as data controller within the scope described below.

2. Data Processed
Name, company/institution, e-mail, phone, city and message content you share via our contact, quote and application forms.

3. Purposes
Evaluating your request, responding to you, preparing quotes and conducting the business relationship.

4. Transfers
Your personal data is not shared with third parties except for legal obligations.

5. Your Rights
You may exercise your rights under Article 11 of KVKK by contacting us via the addresses on our contact page.`;

export const settings = {
  contact: {
    phone: '0 (372) 500 06 67',
    phone2: '',
    whatsapp: '',
    email: 'info@zonmek.com.tr',
    address: t(
      'Ontemmuz Mah., Mimar Sinan Sok. No: 47/F, Merkez / Zonguldak',
      'Ontemmuz Mah., Mimar Sinan Sok. No: 47/F, Merkez / Zonguldak, Türkiye'
    ),
    workingHours: t('Üretim: 7/24 • Ofis: Hafta içi 08:00 – 18:00', 'Production: 24/7 • Office: Weekdays 08:00 – 18:00'),
    mapEmbedUrl: 'https://www.google.com/maps?q=Ontemmuz+Mahallesi+Mimar+Sinan+Sokak+47+Merkez+Zonguldak&output=embed',
  },
  social: { instagram: '', facebook: '', linkedin: '', x: '', youtube: '' },
  home: {
    introEyebrow: t('Biz Kimiz?', 'Who We Are'),
    introTitle: t(
      "Zonguldak'ın ekmek geleneğini endüstriyel güçle büyütüyoruz.",
      "Growing Zonguldak's bread tradition with industrial strength."
    ),
    introText: t(
      'ZONMEK A.Ş., Zonguldak merkezde doğmuş; bölgenin köklü ekmek kültürünü modern, hijyenik ve disiplinli endüstriyel üretimle buluşturan bir firmadır.\nAmacımız basit ama güçlü: vatandaşın ve kurumların kaliteli ekmeğe uygun fiyatla, zamanında ve güvenle ulaşmasını sağlamak. Önce Batı Karadeniz, ardından tüm Türkiye hedefiyle her gün daha fazla sofraya ulaşıyoruz.',
      "ZONMEK A.Ş. was born in central Zonguldak, bringing the region's deep-rooted bread culture together with modern, hygienic and disciplined industrial production.\nOur goal is simple but powerful: to ensure people and institutions reach quality bread at a fair price — on time and safely. Starting with the Western Black Sea and aiming for all of Türkiye, we reach more tables every day."
    ),
    productsTitle: t('Her sofraya, her ihtiyaca uygun ürünler', 'Products for every table and every need'),
    productsText: t(
      'Francaladan çavdara, hamburger ekmeğinden simide kadar geniş ürün yelpazemiz her saat taze üretilir.',
      'From francala to rye, from burger buns to simit, our wide range is baked fresh every hour.'
    ),
    qualityTitle: t('Temiz. Modern. Disiplinli.', 'Clean. Modern. Disciplined.'),
    qualityText: t(
      'Üretim tesisimizde hammadde kabulünden sevkiyata kadar her adım kayıt altındadır. Steril üretim alanları, düzenli hijyen denetimleri ve eğitimli, disiplinli ekibimizle kaliteyi şansa bırakmıyoruz.',
      'In our facility, every step from raw material intake to dispatch is recorded. With sterile production areas, regular hygiene audits and a trained, disciplined team, we leave nothing to chance.'
    ),
    sectorsTitle: t('Toplu tüketimin güvenilir çözüm ortağı', 'A trusted partner for mass consumption'),
    sectorsText: t(
      'Kurumsal firmalardan okullara, catering firmalarından kamu kurumlarına kadar ekmek ihtiyacınızı planlı ve kesintisiz karşılıyoruz.',
      'From corporations to schools, caterers to public institutions — we meet your bread needs in a planned, uninterrupted way.'
    ),
    ctaTitle: t('Kurumunuz için özel teklif alın', 'Get a custom quote for your institution'),
    ctaText: t(
      'Günlük ihtiyacınızı paylaşın, size en uygun ürün ve sevkiyat planını hazırlayalım.',
      'Share your daily needs and we will prepare the right product and delivery plan for you.'
    ),
  },
  about: {
    title: t('Mayasında Emek Var.', 'Kneaded with Dedication.'),
    lead: t(
      "Zonguldak'ta başlayan yolculuğumuz, geleneğin emeğini endüstrinin disiplininde büyütme hikâyesidir.",
      'Our journey, which began in Zonguldak, is the story of growing traditional craftsmanship with industrial discipline.'
    ),
    story: t(
      "Zonguldak, alın terinin ve emeğin şehridir. Madenden çıkan işçinin sofrasındaki sıcak ekmek, bu şehrin en değerli geleneklerinden biridir. ZONMEK A.Ş. bu geleneği miras alarak doğdu.\nGeleneksel ekmek ustalığını modern makine parkuru, steril üretim alanları ve planlı sevkiyat operasyonuyla birleştirdik. Böylece hem ustanın elinden çıkmış lezzeti hem de endüstriyel üretimin sağladığı standart kaliteyi aynı ekmekte buluşturduk.\nBugün Zonguldak merkezden başlayarak kurumsal firmalara, catering şirketlerine, marketlere, okullara, yurtlara ve kamu kurumlarına hizmet veriyoruz. Yarın ise Batı Karadeniz'in, ardından tüm Türkiye'nin ekmek ihtiyacına güvenle cevap veren bir marka olmayı hedefliyoruz.",
      "Zonguldak is a city of hard work and dedication. Warm bread on the table of a miner coming home is one of the city's most cherished traditions. ZONMEK A.Ş. was born inheriting this tradition.\nWe combined traditional baking craftsmanship with a modern machine park, sterile production areas and planned logistics. That way, the taste of the master's hand and the consistent quality of industrial production meet in the same loaf.\nToday, starting from central Zonguldak, we serve corporations, caterers, markets, schools, dormitories and public institutions. Tomorrow, we aim to be the trusted brand for the bread needs of the Western Black Sea region, and then all of Türkiye."
    ),
    vision: t(
      "Batı Karadeniz'den başlayarak Türkiye'nin dört bir yanında kaliteli ve uygun fiyatlı ekmeğin güvenilir adresi olmak.",
      'Starting from the Western Black Sea, to become the trusted source of quality, affordable bread across Türkiye.'
    ),
    mission: t(
      'Geleneksel ekmek kültürünü hijyenik, disiplinli ve sürdürülebilir endüstriyel üretimle buluşturarak; halkın ve kurumların ekmeğe kaliteli, taze ve uygun fiyatla ulaşmasını sağlamak.',
      'To bring traditional bread culture together with hygienic, disciplined and sustainable industrial production, ensuring people and institutions access quality, fresh and fairly priced bread.'
    ),
  },
  quality: {
    title: t('Üretimde kalite, düzen ve intizam', 'Quality, order and discipline in production'),
    lead: t(
      'Her ekmek, ölçülebilir standartlarla tanımlanmış bir sürecin ürünüdür. Hijyen ve sterilite bizim için bir seçenek değil, üretimin temelidir.',
      'Every loaf is the result of a process defined by measurable standards. Hygiene and sterility are not an option for us — they are the foundation of production.'
    ),
    steps: [
      {
        icon: 'Wheat',
        title: t('Hammadde Kabulü', 'Raw Material Intake'),
        text: t(
          'Un ve tüm hammaddeler analiz edilerek kabul edilir, parti numarasıyla kayıt altına alınır.',
          'Flour and all raw materials are analysed on arrival and logged with batch numbers.'
        ),
      },
      {
        icon: 'FlaskConical',
        title: t('Hamur Hazırlama', 'Dough Preparation'),
        text: t(
          'Reçeteler dijital tartım ve sıcaklık kontrolüyle her seferinde aynı standartta hazırlanır.',
          'Recipes are prepared to the same standard every time with digital weighing and temperature control.'
        ),
      },
      {
        icon: 'Timer',
        title: t('Kontrollü Fermantasyon', 'Controlled Fermentation'),
        text: t(
          'Nem ve sıcaklığı izlenen mayalandırma odalarında ekmek karakterini kazanır.',
          'Bread develops its character in proofing rooms with monitored humidity and temperature.'
        ),
      },
      {
        icon: 'Flame',
        title: t('Pişirme', 'Baking'),
        text: t(
          'Modern tünel ve taş tabanlı fırınlarda eşit ısı dağılımıyla pişirilir.',
          'Baked with even heat distribution in modern tunnel and stone-deck ovens.'
        ),
      },
      {
        icon: 'ShieldCheck',
        title: t('Kalite Kontrol', 'Quality Control'),
        text: t(
          'Gramaj, renk ve doku kontrolünden geçmeyen ürün sevk edilmez.',
          'No product ships without passing weight, colour and texture checks.'
        ),
      },
      {
        icon: 'Truck',
        title: t('Hijyenik Sevkiyat', 'Hygienic Dispatch'),
        text: t(
          'Kapalı kasalar ve düzenli dezenfekte edilen araçlarla, planlı rotalarda teslim edilir.',
          'Delivered on planned routes in closed crates and regularly disinfected vehicles.'
        ),
      },
    ],
    standards: [
      t('Steril ve kontrollü üretim alanları', 'Sterile, controlled production areas'),
      t('Düzenli hijyen ve sanitasyon denetimleri', 'Regular hygiene and sanitation audits'),
      t('Kişisel hijyen eğitimi almış personel', 'Staff trained in personal hygiene'),
      t('Parti bazlı ürün izlenebilirliği', 'Batch-level product traceability'),
      t('Haşere kontrol ve önleme programı', 'Pest control and prevention programme'),
      t('Gıda güvenliği yönetim sistemi (belge bilgileri eklenecek)', 'Food safety management system (certificate details to be added)'),
    ],
  },
  values: [
    {
      icon: 'Sparkles',
      img: IMG.lab,
      title: t('Temiz & Modern Üretim', 'Clean & Modern Production'),
      text: t(
        'Steril alanlar, modern makine parkuru ve sıkı hijyen protokolleri.',
        'Sterile areas, a modern machine park and strict hygiene protocols.'
      ),
    },
    {
      icon: 'Users',
      img: IMG.bakeryWorker,
      title: t('Disiplinli Ekip', 'Disciplined Team'),
      text: t('Eğitimli, düzenli ve işini sahiplenen çalışanlar.', 'Trained, orderly employees who own their work.'),
    },
    {
      icon: 'Clock',
      img: IMG.bakeryShelves,
      title: t('Her Saat Taze', 'Fresh Every Hour'),
      text: t('Kesintisiz üretimle her saat sıcak ve taze ürün.', 'Warm, fresh products every hour through continuous production.'),
    },
    {
      icon: 'Truck',
      img: IMG.truck,
      title: t('Düzenli Sevkiyat', 'Reliable Logistics'),
      text: t('Planlı rotalar, zamanında teslimat, kesintisiz operasyon.', 'Planned routes, on-time delivery, uninterrupted operation.'),
    },
    {
      icon: 'BadgeCheck',
      img: IMG.wheatClose,
      title: t('Üstün Kalite', 'Superior Quality'),
      text: t(
        'Hammaddeden sevkiyata kadar ölçülen ve kayıt altına alınan kalite.',
        'Quality measured and recorded from raw material to dispatch.'
      ),
    },
    {
      icon: 'HandCoins',
      img: IMG.market,
      title: t('Uygun Fiyat', 'Fair Pricing'),
      text: t(
        'Kaliteli ekmeği herkes için ulaşılabilir kılan fiyat politikası.',
        'A pricing policy that makes quality bread accessible to all.'
      ),
    },
  ],
  stats: [
    { value: 24, suffix: '/7', label: t('Kesintisiz üretim', 'Continuous production') },
    { value: 40, suffix: '+', label: t('Ürün çeşidi', 'Product varieties') },
    { value: 6, suffix: '', label: t('Hizmet sektörü', 'Sectors served') },
    { value: 100, prefix: '%', suffix: '', label: t('Hijyen denetimli üretim', 'Hygiene-audited production') },
  ],
  milestones: [
    {
      status: 'active',
      phase: t('1. Aşama', 'Phase 1'),
      title: t('Zonguldak', 'Zonguldak'),
      text: t(
        'Zonguldak merkezde kurulan tesisimizle şehrin kurumlarına ve halkına hizmet veriyoruz.',
        "Serving the city's institutions and people from our facility in central Zonguldak."
      ),
    },
    {
      status: 'next',
      phase: t('2. Aşama', 'Phase 2'),
      title: t('Batı Karadeniz', 'Western Black Sea'),
      text: t(
        'Bartın, Karabük, Düzce ve Bolu başta olmak üzere bölge geneline sevkiyat ağı.',
        'A distribution network across the region, led by Bartın, Karabük, Düzce and Bolu.'
      ),
    },
    {
      status: 'next',
      phase: t('3. Aşama', 'Phase 3'),
      title: t('Tüm Türkiye', 'All of Türkiye'),
      text: t(
        'Yeni üretim tesisleri ve lojistik altyapısıyla ülke çapında hizmet.',
        'Nationwide service with new production facilities and logistics infrastructure.'
      ),
    },
  ],
  legal: {
    kvkk: t(LOREM_KVKK_TR, LOREM_KVKK_EN),
    cookies: t(
      'Bu metin örnek amaçlıdır.\n\nWeb sitemiz yalnızca sitenin çalışması için zorunlu çerezleri kullanır (dil tercihi, güvenlik doğrulaması). Reklam veya izleme amaçlı üçüncü taraf çerezi kullanılmamaktadır.',
      'This text is a sample.\n\nOur website uses only cookies that are strictly necessary for it to function (language preference, security verification). No third-party advertising or tracking cookies are used.'
    ),
  },
  seo: {
    title: t('ZONMEK A.Ş. | Mayasında Emek Var', 'ZONMEK A.Ş. | Kneaded with Dedication'),
    description: t(
      'Zonguldak merkezli ZONMEK A.Ş.; geleneksel ekmek kültürünü hijyenik, modern endüstriyel üretimle buluşturur. Kurumsal firmalar, catering, okul, yurt ve kamu kurumlarına taze ekmek.',
      'Zonguldak-based ZONMEK A.Ş. combines traditional bread culture with hygienic, modern industrial production, supplying fresh bread to corporations, caterers, schools and public institutions.'
    ),
  },
  notifyEmail: '',
};

export const imagesFor = { aboutImage: IMG.handsLoaf, qualityImage: IMG.lab, homeQualityImage: IMG.bakeryWorker };

export const sampleMessages = [
  {
    type: 'quote',
    name: 'Ayşe Yılmaz',
    company: 'Örnek Catering Ltd.',
    email: 'ayse@example.com',
    phone: '0500 000 00 01',
    city: 'Zonguldak',
    sector: 'Catering',
    dailyVolume: '1.500 adet',
    products: ['Roll Ekmek', 'Sandviç Ekmeği'],
    message: 'Günlük yaklaşık 1.500 kişilik yemek servisimiz için roll ekmek ve sandviç ekmeği teklifi almak istiyoruz. (Örnek kayıt)',
  },
  {
    type: 'contact',
    name: 'Mehmet Demir',
    email: 'mehmet@example.com',
    phone: '',
    subject: 'Ürün içerikleri',
    message: 'Tam buğday ekmeğinizin içerik ve alerjen bilgilerini öğrenebilir miyim? (Örnek kayıt)',
  },
  {
    type: 'dealer',
    name: 'Fatma Kaya',
    company: 'Örnek Market',
    email: 'fatma@example.com',
    phone: '0500 000 00 02',
    city: 'Bartın',
    sector: 'Market',
    message: 'Bartın bölgesinde bayilik/dağıtım imkânları hakkında bilgi almak istiyoruz. (Örnek kayıt)',
  },
];
