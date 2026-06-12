import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'margiela-tabi',
    name: 'Tabi Leather Ankle Boots',
    brand: 'Maison Margiela',
    category: 'Взуття',
    price: 980,
    priceUah: 44100,
    image: '/src/assets/images/margiela_tabi_boots_1781245132838.jpg',
    images: [
      '/src/assets/images/margiela_tabi_boots_1781245132838.jpg'
    ],
    description: 'Культові чоботи Tabi від Maison Margiela з роздвоєним миском, створені з м’якої телячої шкіри напіванілінового дублення. Модель має циліндричний підбор, потаємні застібки-гачки та культовий білий стібок ззаду.',
    details: [
      '100% теляча шкіра ззовні',
      'Оригінальний розділений носок (Tabi)',
      'Шкіряна підошва та підкладка',
      'Фірмовий білий одиночний стібок на п’ятці',
      'Висота підбора: 8 см',
      'Зроблено в Італії'
    ],
    sizes: ['37', '38', '39', '40', '41', '42'],
    colors: ['Noir (Чорний)', 'Tan (Світло-коричневий)'],
    inStock: true,
    featured: true
  },
  {
    id: 'balenciaga-denim',
    name: 'Oversized Distressed Denim Jacket',
    brand: 'Balenciaga',
    category: 'Верхній одяг',
    price: 1250,
    priceUah: 56250,
    image: '/src/assets/images/balenciaga_denim_jacket_1781245149504.jpg',
    images: [
      '/src/assets/images/balenciaga_denim_jacket_1781245149504.jpg'
    ],
    description: 'Оверсайз джинсова куртка з виразним автентичним ефектом потертості від Демни Гвасалії. Вільний силует кокон, спущена лінія плеча, акцентований вишитий логотип Balenciaga на спині.',
    details: [
      '100% органічна міцна бавовна',
      'Оверсайз силует типу "unisex"',
      'Гравіровані металеві ґудзики-болти',
      'Контрастний брендований вишитий напис на спині',
      'Дві прорізні кишені з боків та дві нагрудні кишені',
      'Екологічний процес прання деніму'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Dark Blue (Темно-синій)', 'Washed Black (Потертий чорний)'],
    inStock: true,
    featured: true
  },
  {
    id: 'rick-owens-ramones',
    name: 'Ramones High-Top Sneakers',
    brand: 'Rick Owens',
    category: 'Взуття',
    price: 850,
    priceUah: 38250,
    image: '/src/assets/images/rick_owens_ramones_1781245164585.jpg',
    images: [
      '/src/assets/images/rick_owens_ramones_1781245164585.jpg'
    ],
    description: 'Знакові високі кеди з лінії DRKSHDW впізнаваного авангардного силуету. Виготовлені з високоякісної італійської шкіри на фактурній гумовій підошві з фірмовою пилкоподібною протекцією.',
    details: [
      'М’яка італійська шкіра Nappa',
      'Фірмові білі шнурки підвищеної довжини',
      'Бічна металева змійка YKK для швидкого взування',
      'Потовщений гумовий носок контрастного молочного кольору',
      'Серрейторна (зубчаста) амортизуюча підошва',
      'Зроблено в Італії'
    ],
    sizes: ['40', '41', '42', '43', '44', '45'],
    colors: ['Milk/Black (Молочний з чорним)'],
    inStock: true,
    featured: true
  },
  {
    id: 'jil-sander-coat',
    name: 'Minimalist Cashmere Blend Coat',
    brand: 'Jil Sander',
    category: 'Верхній одяг',
    price: 1950,
    priceUah: 87750,
    image: '/src/assets/images/jil_sander_coat_1781245274121.jpg',
    images: [
      '/src/assets/images/jil_sander_coat_1781245274121.jpg'
    ],
    description: 'Двобортне пальто прямого витонченого крою від дизайн-дуету Люсі та Люка Мейєрів. Продукт найчистішого мінімалізму, створений з преміальної суміші шерсті мериноса та кашеміру з потайними швами ручної роботи.',
    details: [
      '85% Шерсть мериноса верджин, 15% Монгольський кашемір',
      'Повна підкладка зі 100% дихаючої віскози',
      'Прямий подовжений силует з м’якими плечима',
      'Висококласні рогові ґудзики',
      'Ручна обробка внутрішніх швів за методом "Double-face"',
      'Мінімалістична шліца ззаду'
    ],
    sizes: ['FR 36', 'FR 38', 'FR 40', 'FR 42'],
    colors: ['Camel (Верблюжий)', 'Off-white (Молочний)'],
    inStock: true,
    featured: true
  },
  {
    id: 'margiela-5ac',
    name: '5AC Textured-Leather Medium Bag',
    brand: 'Maison Margiela',
    category: 'Аксесуари',
    price: 1600,
    priceUah: 72000,
    image: '/src/assets/images/margiela_5ac_bag_1781245178605.jpg',
    images: [
      '/src/assets/images/margiela_5ac_bag_1781245178605.jpg'
    ],
    description: 'Легендарна сумка 5AC, назва якої походить від закодованого французького слова "sac" (сумка). Її концептуальний дизайн дозволяє витягнути м’яку текстильну підкладку з фірмовою числовою нашивкою Margiela назовні або сховати її.',
    details: [
      'Фактурна зерниста теляча шкіра з унікальним рельєфом',
      'Текстильний висувний лайнер з нашивкою-календарем від 0 до 23',
      'Верхні шкіряні ручки округлої форми + регульований плечовий ремінь',
      'Металеві ніжки-заклепки на дні сумки для захисту від потертостей',
      'Надійний внутрішній замок із ключем у чохлі',
      'Зроблено у Франції'
    ],
    sizes: ['ONESIZE'],
    colors: ['Black (Чорний)', 'Chalk White (Крейдовий білий)'],
    inStock: true
  },
  {
    id: 'balenciaga-speed-2',
    name: 'Speed Trainer Stocking Sneakers',
    brand: 'Balenciaga',
    category: 'Взуття',
    price: 790,
    priceUah: 35550,
    image: '/src/assets/images/balenciaga_speed_sneakers_1781245191864.jpg',
    images: [
      '/src/assets/images/balenciaga_speed_sneakers_1781245191864.jpg'
    ],
    description: 'Абсолютний хайп-бестселер бренду. Високотехнологічний еластичний 3D-трикотаж облягає стопу подібно до шкарпетки. Легка ергономічна підошва "No Memory" забезпечує відчуття абсолютного комфорту.',
    details: [
      'Зносостійкий дихаючий 3D Knit верх',
      'Ультралегка вага: усього 240 г',
      'Контрастний білий логотип Balenciaga на бічній стороні',
      'Рельєфний логотип на задній частині підошви',
      'Перепад висоти стопи 10 мм для ортопедичної підтримки',
      'Італійська якість в’язки'
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: ['Pure Black (Чистий чорний)'],
    inStock: true
  },
  {
    id: 'raf-simons-hoodie',
    name: 'Antwerp Graphic Cotton Hoodie',
    brand: 'Raf Simons',
    category: 'Одяг',
    price: 620,
    priceUah: 27900,
    image: '/src/assets/images/raf_simons_hoodie_1781245208648.jpg',
    images: [
      '/src/assets/images/raf_simons_hoodie_1781245208648.jpg'
    ],
    description: 'Колекційне оверсайз худі від бельгійського майстра інтелектуального дизайну Рафа Сімонса. Створене з надважкого футера з фірмовими принтами, натхненними субкультурами Антверпена.',
    details: [
      '100% бавовна Loopback щільністю 520 г/м²',
      'Вільний панк-силует з розширеною плечовою лінією',
      'Капюшон з регульованими бавовняними стрічками-зав’язками',
      'Ексклюзивний шовкотрафаретний друк стійкими фарбами',
      'Еластичні фактурні резинкові манжети',
      'Дуже обмежений лімітований тираж'
    ],
    sizes: ['S', 'M', 'L'],
    colors: ['Washed Black (Змитий чорний)', 'Distressed Grey (Потертий сірий)'],
    inStock: true
  },
  {
    id: 'ann-demeulemeester-boots',
    name: 'Vitello Leather Combat Boots',
    brand: 'Ann Demeulemeester',
    category: 'Взуття',
    price: 910,
    priceUah: 40950,
    image: '/src/assets/images/ann_boots_1781245223071.jpg',
    images: [
      '/src/assets/images/ann_boots_1781245223071.jpg'
    ],
    description: 'Культові шнуровані берці Ann Demeulemeester з полірованого телячого бокс-кальфу Vitello. Поєднують вишукану готичну гранжевість та преміальну зносостійкість.',
    details: [
      '100% полірована шкіра Vitello з легким глянцем',
      'Висока шнурівка на 14 металевих люверсів',
      'Зручна блискавка з внутрішнього боку крою',
      'Посилений блоковий стійкий каблук 4 см',
      'Паяний міцний рант (Goodyear Welted)',
      'Зроблено в Італії'
    ],
    sizes: ['37', '38', '39', '40', '41', '42', '43'],
    colors: ['Glossy Black (Глянцевий чорний)'],
    inStock: true
  },
  {
    id: 'margiela-knit',
    name: 'Four-Stitch Distressed Cardigan',
    brand: 'Maison Margiela',
    category: 'Одяг',
    price: 750,
    priceUah: 33750,
    image: '/src/assets/images/margiela_cardigan_1781245235773.jpg',
    images: [
      '/src/assets/images/margiela_cardigan_1781245235773.jpg'
    ],
    description: 'Кардиган грубої в’язки з суміші альпаки, вовни та конопляного волокна. Делікатні деконструйовані розриви та спущені петлі роблять кожну річ унікальною.',
    details: [
      '50% Шерсть альпаки, 35% Меринос, 15% Натуральне волокно коноплі',
      'Вільна посадка деструктивного крою',
      'Контрастні рогові ґудзики з логотипом бренду',
      'Фірмові 4 білі стібки на спинці замість класичного ярлика',
      'V-подібний виріз горловини',
      'Природна фактура з ворсом'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Off-Black (Матово-чорний)', 'Sand Ivory (Пісочна кістка)'],
    inStock: true
  },
  {
    id: 'balenciaga-sunglasses',
    name: 'Shield Wrap-Around Sunglasses',
    brand: 'Balenciaga',
    category: 'Аксесуари',
    price: 420,
    priceUah: 18900,
    image: '/src/assets/images/balenciaga_glasses_1781245247166.jpg',
    images: [
      '/src/assets/images/balenciaga_glasses_1781245247166.jpg'
    ],
    description: 'Сонцезахисні окуляри у стилі "маски" футуристичного спортивного спрямування. Дужки плавно переходять у монолінзу із 100% захистом від шкідливого ультрафіолетового випромінювання.',
    details: [
      'Гнучкий надлегкий ацетатний каркас',
      'Монолінза із полікарбонату з високою роздільною здатністю',
      '100% захист від UVA/UVB випромінювання',
      'Мініатюрне лазерне гравірування логотипу на переніссі',
      'Покриття проти подряпин та запотівання',
      'Комплектується жорстким шкіряним футляром Balenciaga та серветкою'
    ],
    sizes: ['ONESIZE'],
    colors: ['Futuristic Silver (Срібний хром)', 'Total Black (Глибокий чорний)'],
    inStock: true
  },
  {
    id: 'rick-owens-cargo',
    name: 'Mastodon Cargo Cotton Pants',
    brand: 'Rick Owens',
    category: 'Одяг',
    price: 890,
    priceUah: 40050,
    image: '/src/assets/images/rick_owens_cargo_1781245260092.jpg',
    images: [
      '/src/assets/images/rick_owens_cargo_1781245260092.jpg'
    ],
    description: 'Вузькі звужені штани-карго Mastodon із важкого бавовняного трикотажу преміальної щільності. Величезні накладні 3D кишені з боків із клапанами на кнопках створюють унікальний об’єм та силует.',
    details: [
      '100% Органічна бавовна високої щільності (TE-патерн)',
      'Еластичний пояс із фірмовими наддовгими бежевими шнурками',
      'Еластичні манжети по низу штанин',
      'Штурмові накладні кишені з клапанами на срібних кнопках',
      'Додаткові кишені зі скошеним входом спереду',
      'Зроблено в Італії'
    ],
    sizes: ['30', '32', '34', '36'],
    colors: ['Dust (Пил)', 'Black (Чорний)'],
    inStock: false
  },
  {
    id: 'jil-sander-tote',
    name: 'Flat Shopper Canvas Tote Bag',
    brand: 'Jil Sander',
    category: 'Аксесуари',
    price: 580,
    priceUah: 26100,
    image: '/src/assets/images/jil_sander_tote_1781245286006.jpg',
    images: [
      '/src/assets/images/jil_sander_tote_1781245286006.jpg'
    ],
    description: 'Прямокутний плоский шопер преміального виконання від Jil Sander. Натуральний цупкий канвас у поєднанні зі шкіряними ременями та акуратним контрастним принтом логотипу бренду.',
    details: [
      '70% Льон преміального сорту, 30% Органічна бавовна',
      'Ручки з гладкої чорної телячої шкіри рослинного дублення',
      'Внутрішня шкіряна кишеня на блискавці для смартфона та документів',
      'Чіткий мінімалістичний друк логотипу Jil Sander спереду',
      'Магнітна прихована застібка зверху',
      'Зроблено в Італії'
    ],
    sizes: ['ONESIZE'],
    colors: ['Cream/Black (Кремовий з чорними ручками)'],
    inStock: true
  }
];
