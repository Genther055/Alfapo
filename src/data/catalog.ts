import { PromCarouselItem } from "@/components/PromCarousel";
import type { CarouselItem } from "@/components/ProductCarousel";

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  shortDesc: string;
  turnaround: string;
  minQty: number;
  featured?: boolean;
  image?: string;
  images?: string[];
  badge?: string;
}

export const QUARTERLY_CALENDAR_IMAGES: string[] = [
  "/images/calendars/calendar-2.jpg",
  "/images/calendars/calendar-1.jpg",
  "/images/calendars/calendar-7.jpg",
  "/images/calendars/calendar-5.jpg",
  "/images/calendars/calendar-3.jpg",
  "/images/calendars/calendar-4.jpg",
  "/images/calendars/calendar-6.jpg",
  "/images/calendars/calendar-8.jpg",
];

export const CALENDAR_GALLERY_IMAGES: string[] = [
  "/images/calendars/calendar-9-flip.jpg",
  ...QUARTERLY_CALENDAR_IMAGES,
];

export interface CatalogCluster {
  id: string;
  code: string;
  title: string;
  description: string;
  items: ProductItem[];
}

// 1. Спеціалізована карусель: «Новорічна та подарункова поліграфія»
export const NEW_YEAR_GIFT_ITEMS: PromCarouselItem[] = [
  {
    id: "ny-gift-books",
    title: "Новорічні подарункові книги",
    image: "/images/seasonal/new-year-promo-1.jpg",
    link: "/catalog/ny-gift-books",
  },
  {
    id: "ny-quarter-cal",
    title: "Квартальні календарі (1 або 3 пружини)",
    image: "/images/calendars/calendar-2.jpg",
    link: "/catalog/ny-quarter-cal",
  },
  {
    id: "ny-desk-cal",
    title: "Перекидні календарі 2027",
    image: "/images/calendars/calendar-9-flip.jpg",
    link: "/catalog/ny-desk-cal",
  },
  {
    id: "ny-vip-notebooks",
    title: "VIP-блокноти для партнерів",
    image: "/images/products/square/hardcover-books-mockup.jpg",
    link: "/catalog/ny-vip-notebooks",
  },
  {
    id: "ny-cash-boxes",
    title: "Подарункові кашировані бокси",
    image: "/images/products/square/alfa-omega-rigid-box.jpg",
    link: "/catalog/ny-cash-boxes",
  },
  {
    id: "ny-craft-bags",
    title: "Крафтові пакети з тисненням",
    image: "/images/products/square/alfa-omega-craft-bag.jpg",
    link: "/catalog/ny-craft-bags",
  },
  {
    id: "ny-cards-foil",
    title: "Новорічні вітальні листівки",
    image: "/images/products/square/alfa-omega-greeting-cards.jpg",
    link: "/catalog/ny-cards-foil",
  },
  {
    id: "ny-shubers",
    title: "Шубери та святкові обічайки",
    image: "/images/products/square/alfa-omega-packaging-sleeve.jpg",
    link: "/catalog/ny-shubers",
  },
  {
    id: "ny-hangers",
    title: "Хенгери для подарункових наборів",
    image: "/images/products/square/alfa-omega-bottle-hanger.jpg",
    link: "/catalog/ny-hangers",
  },
  {
    id: "ny-pens",
    title: "Фірмові ручки з нанесенням",
    image: "/images/catalog/corp-banking-blanks.jpg",
    link: "/catalog/ny-pens",
  },
  {
    id: "ny-keychains",
    title: "Металеві брелоки з гравіюванням",
    image: "/images/products/square/luxury-boutique-souvenirs.jpg",
    link: "/catalog/ny-keychains",
  },
  {
    id: "ny-wall-cal",
    title: "Настінні календарі 2027",
    image: "/images/calendars/calendar-7.jpg",
    link: "/catalog/ny-wall-cal",
  },
];

// 2. Спеціалізована карусель: «Турбота про команду, ментальне здоров’я та Wellbeing»
export const WELLBEING_MENTAL_ITEMS: PromCarouselItem[] = [
  {
    id: "wb-guides",
    title: "Пам’ятки та гайди самодопомоги",
    image: "/images/products/square/wellness-cards-mockup.jpg",
    link: "/catalog/wb-guides",
  },
  {
    id: "wb-posters",
    title: "Плакати для зон відпочинку",
    image: "/images/products/square/alfa-omega-mindfulness-posters.jpg",
    link: "/catalog/wb-posters",
  },
  {
    id: "wb-notebooks",
    title: "Мотиваційні блокноти підтримки",
    image: "/images/products/square/stationery-mockup.jpg",
    link: "/catalog/wb-notebooks",
  },
  {
    id: "wb-trackers",
    title: "Трекери звичок, сну та балансу",
    image: "/images/products/square/alfa-omega-tracker-notepad.jpg",
    link: "/catalog/wb-trackers",
  },
  {
    id: "wb-thanks-cards",
    title: "Набори карток вдячності «Дякую»",
    image: "/images/products/square/alfa-omega-gratitude-cards.jpg",
    link: "/catalog/wb-thanks-cards",
  },
  {
    id: "wb-workbooks",
    title: "Воркбуки для саморефлексії",
    image: "/images/products/square/hardcover-books-mockup.jpg",
    link: "/catalog/wb-workbooks",
  },
  {
    id: "wb-mak-cards",
    title: "Метафоричні карти (МАК-колоди)",
    image: "/images/products/square/alfa-omega-mac-cards.jpg",
    link: "/catalog/wb-mak-cards",
  },
  {
    id: "wb-affirmations",
    title: "Колоди карток з афірмаціями",
    image: "/images/products/square/wellness-cards-mockup.jpg",
    link: "/catalog/wb-affirmations",
  },
  {
    id: "wb-books",
    title: "Добірка книг для ресурсу",
    image: "/images/products/square/hardcover-books-mockup.jpg",
    link: "/catalog/wb-books",
  },
  {
    id: "wb-bookmarks",
    title: "Дизайнерські закладки з цитатами",
    image: "/images/products/square/wellness-cards-mockup.jpg",
    link: "/catalog/wb-bookmarks",
  },
  {
    id: "wb-packaging",
    title: "Пакування з теплими стікерами",
    image: "/images/products/square/alfa-omega-eco-packaging.jpg",
    link: "/catalog/wb-packaging",
  },
  {
    id: "wb-stickers",
    title: "Ресурсні стікерпаки",
    image: "/images/products/square/alfa-omega-sticker-sheets.jpg",
    link: "/catalog/wb-stickers",
  },
];

// 3. Вітрина серійних етикеток (сторінка /catalog)
export const LABEL_SHOWCASE_ITEMS: CarouselItem[] = [
  {
    id: "label-kvass",
    title: "Етикетка для традиційних напоїв та бродіння",
    subtitle: "Фігурна висічна етикетка для скляної тари",
    category: "Напої та бродіння",
    image: "/images/catalog/showcase-beverage.jpg",
    description: "Преміальна фігурна самоклейна етикетка для скляних пляшок. Стійка до вологи, конденсату та охолодження в холодильних камерах.",
    badge: "Рулонна лінія",
    link: "/catalog/label-kvass",
  },
  {
    id: "label-mors",
    title: "Серійні етикетки для лінійки напоїв та соків",
    subtitle: "Серійний випуск для скляних пляшок 0,75 л та 0,33 л",
    category: "Безалкогольні напої",
    image: "/images/catalog/showcase-juice.jpg",
    description: "Друк серії смаків в одному тиражі на Konica Minolta AccurioLabel 400. Точна передача пастельних відтінків та гравюрних ілюстрацій.",
    badge: "AccurioLabel 400",
    link: "/catalog/label-mors",
  },
  {
    id: "coffee-sku",
    title: "Серійні етикетки для крафтової кави та чаю",
    subtitle: "Єдина колірна дизайн-система для кавових дой-паків",
    category: "Крафтова кава",
    image: "/images/catalog/showcase-coffee.jpg",
    description: "Єдина колірна дизайн-система для кавових дой-паків. Легка заміна сортів, ваги, дат обсмаження та QR-кодів без зупинки виробництва.",
    badge: "Серійний друк",
    link: "/catalog/coffee-sku",
  },
  {
    id: "food-delicco",
    title: "Етикетки для скляної тари, соусів та консервації",
    subtitle: "Промислове маркування харчової продукції",
    category: "Харчовий сектор",
    image: "/images/catalog/showcase-food.jpg",
    description: "Промислове тиражування самоклейної етикетки для скляних банок та пластикових відер. Стійкість до жирів, олій та перепадів температур.",
    badge: "Харчова тара",
    link: "/catalog/food-delicco",
  },
  {
    id: "polypropylene-roll",
    title: "Поліпропіленові рулонні етикетки",
    subtitle: "Білі та прозорі плівки PP для автоматичних аплікаторів",
    category: "Побутова хімія, косметика та HoReCa",
    image: "/images/catalog/showcase-polypropylene.jpg",
    description: "Вологостійкі та зносостійкі поліпропіленові етикетки для флаконів, дозаторів та каністр. Стійкість до води, олій та хімічних речовин.",
    badge: "Поліпропілен PP",
    link: "/catalog/polypropylene-roll",
  },
  {
    id: "olive-oil",
    title: "Серійні етикетки для лінійки олій",
    subtitle: "Масштабування від мініатюр до пляшок 1 л",
    category: "Олії та делікатеси",
    image: "/images/catalog/showcase-oil.jpg",
    description: "Пропорційне масштабування етикетки під будь-який діаметр пляшки з олієстійким ламінуванням.",
    badge: "Масштабування лінійки",
    link: "/catalog/olive-oil",
  },
  {
    id: "cosmetics-natural",
    title: "Етикетки для косметики та фармакології",
    subtitle: "Вологостійкі плівки для флаконів, баночок та туб",
    category: "Косметика та фарма",
    image: "/images/catalog/showcase-cosmetics.jpg",
    description: "Білі та прозорі вологостійкі поліпропіленові плівки із захисним лаком від стирання та хімічного впливу.",
    badge: "Стійка плівка",
    link: "/catalog/cosmetics-natural",
  },
  {
    id: "organic-milk",
    title: "Етикетки для молочної та фермерської продукції",
    subtitle: "Стійкість до вологи, конденсату та низьких температур",
    category: "Молочна продукція",
    image: "/images/catalog/showcase-dairy.jpg",
    description: "Друк на водостійкому поліпропілені з сертифікованими фарбами для прямого контакту з харчовою тарою.",
    badge: "Харчовий допуск",
    link: "/catalog/organic-milk",
  },
];

// 4. Вітрина пакувальних та преміум-рішень (сторінка /catalog)
export const PACKAGING_SHOWCASE_ITEMS: CarouselItem[] = [
  {
    id: "case-ao-showcase",
    title: "Фірмові комплекти пакування «Альфа і Омега»",
    subtitle: "Крафтові пакети, подарункові бокси та серійні етикетки",
    category: "Фірмове пакування",
    image: "/images/catalog/showcase-box-sets.jpg",
    description: "Комплексне виробництво брендованої упаковки: жорсткі коробки, крафтові пакети з золотим тисненням та контурна висічка.",
    badge: "Alfa & Omega Brand",
    link: "/catalog/case-ao-showcase",
  },
  {
    id: "case-packaging-line",
    title: "Пакування та коробки з індивідуальною висічкою",
    subtitle: "Крафтові пакети, фармацевтичні пачки та преміум-косметика",
    category: "Конструкторське бюро",
    image: "/images/catalog/showcase-boxes-custom.jpg",
    description: "Конструкторська розробка розгорток коробок, вирубних штампів та паперових пакетів для ритейлу й фармації.",
    badge: "Конструкторське бюро",
    link: "/catalog/case-packaging-line",
  },
  {
    id: "case-cosmetics",
    title: "Етикетки для лінійки органічної косметики",
    subtitle: "Флакони, баночки, туби та дозатори",
    category: "Косметичний сектор",
    image: "/images/catalog/showcase-organic-cosmetics.jpg",
    description: "Вологостійкі та олієстійкі плівкові етикетки з захисним лаком для флаконів, банок та косметичних туб.",
    badge: "Стійка плівка",
    link: "/catalog/case-cosmetics",
  },
  {
    id: "case-olive",
    title: "Серійні етикетки для скляної тари різного об'єму",
    subtitle: "Масштабування дизайну від мініатюр до пляшок 1 л",
    category: "Олії та делікатеси",
    image: "/images/catalog/showcase-glass-bottles.jpg",
    description: "Пропорційне масштабування етикеток під будь-який діаметр скляної пляшки з жиростійким покриттям.",
    badge: "Серійний друк",
    link: "/catalog/case-olive",
  },
  {
    id: "case-coffee",
    title: "Серійні етикетки для лінійки крафтової кави",
    subtitle: "Єдина колірна дизайн-система для кавових дой-паків",
    category: "Крафтові бренди",
    image: "/images/catalog/showcase-coffee-bags.jpg",
    description: "Зручне масштабування для брендів з широким асортиментом: зміна назв, ваги, дат обсмаження та QR-кодів в одному замовленні.",
    badge: "Серійний друк",
    link: "/catalog/case-coffee",
  },
  {
    id: "case-kids",
    title: "Дитячі книги, настільні ігри та картки",
    subtitle: "Тверда палітурка 7БЦ, ігрові поля, стікерпаки та фігурки",
    category: "Книги та ігри",
    image: "/images/catalog/showcase-kids-books.jpg",
    description: "Комплексний випуск дитячих розвиваючих наборів: настільні ігри з кубиками, картки з кругленими кутами, альбоми наліпок.",
    badge: "7БЦ Horizon",
    link: "/catalog/case-kids",
  },
];

// 5. Вітрина готових B2B-рішень (головна сторінка /)
export const HOME_CAROUSEL_ITEMS: CarouselItem[] = [
  {
    id: "home-ao-showcase",
    title: "Комплексні брендовані рішення «Альфа і Омега»",
    subtitle: "Крафтові пакети, шоубокси, фігурна етикетка та розгортки",
    category: "Фірмова продукція",
    image: "/images/branding/alfa-omega-showcase.jpg",
    description: "Повний асортимент представницької поліграфії з фірмовою символікою: пакети з гарячим тисненням, жорсткі коробки, самоклейні етикетки та контурна висічка.",
    badge: "Alfa & Omega Brand",
    link: "/catalog/home-ao-showcase",
  },
  {
    id: "home-packaging-mockup",
    title: "Пакування та коробки з індивідуальною висічкою",
    subtitle: "Крафтові пакети, фармацевтичні пачки та преміум-косметика",
    category: "Упаковка та розгортки",
    image: "/images/capabilities/mockup-pharma-box.jpg",
    description: "Індивідуальна конструкторська розробка розгорток коробок, вирубних штампів та паперових пакетів для ритейлу й фармації.",
    badge: "Конструкторське бюро",
    link: "/catalog/home-packaging-mockup",
  },
  {
    id: "home-cosmetics-line",
    title: "Етикетки для лінійки органічної косметики",
    subtitle: "Флакони, баночки, туби та сироватки",
    category: "Косметичний сектор",
    image: "/images/capabilities/mockup-delivery-box.jpg",
    description: "Вологостійкі та олієстійкі плівкові етикетки з шовковистим лаком для косметичних засобів та доглядових лінійок.",
    badge: "Стійка плівка",
    link: "/catalog/home-cosmetics-line",
  },
  {
    id: "home-olive-line",
    title: "Серійні етикетки для скляної тари різного об'єму",
    subtitle: "Масштабування дизайну від мініатюр до пляшок 1 л",
    category: "Олії та делікатеси",
    image: "/images/capabilities/mockup-food-retail.jpg",
    description: "Пропорційне масштабування етикеток під будь-який діаметр скляної пляшки з жиростійким покриттям.",
    badge: "Серійний друк",
    link: "/catalog/home-olive-line",
  },
  {
    id: "home-coffee-sku",
    title: "Серійні етикетки для лінійки крафтової кави",
    subtitle: "Єдина колірна дизайн-система для кавових дой-паків",
    category: "Крафтові бренди",
    image: "/images/products/stationery-mockup.jpg",
    description: "Зручне масштабування для брендів з широким асортиментом: зміна назв, ваги, дат обсмаження та QR-кодів в одному замовленні.",
    badge: "Серійний друк",
    link: "/catalog/home-coffee-sku",
  },
  {
    id: "home-craft-bottles",
    title: "Поліпропіленові серійні етикетки для ліній розливу",
    subtitle: "Флакони, банки, побутова хімія та харчова продукція",
    category: "Поліпропілен PP",
    image: "/images/capabilities/mockup-craft-distillery.jpg",
    description: "Промисловий рулонний друк на білих та прозорих поліпропіленових плівках і напівглянці для автоматичних ліній розливу та аплікаторів.",
    badge: "AccurioLabel 400",
    link: "/catalog/home-craft-bottles",
  },
];

export const CATALOG_CLUSTERS: CatalogCluster[] = [
  {
    id: "promo",
    code: "01",
    title: "Маркетинг та промо-поліграфія",
    description: "Рекламна та представницька продукція для бізнесу, рітейлу та івентів",
    items: [
      {
        id: "business-cards",
        name: "Візитівки",
        slug: "business-cards",
        category: "promo",
        shortDesc: "Класичний формат 90×50 мм або євро 85×55 мм. Крейдований картон 350 г/м², Soft-Touch ламінація, вибірковий УФ-лак, тиснення фольгою або шовкодрук.",
        turnaround: "1–2 робочих дні",
        minQty: 100,
        featured: true,
        image: "/images/catalog/promo-business-cards.jpg",
        badge: "Soft-Touch + Фольга",
      },
      {
        id: "flyers",
        name: "Листівки та флаєри",
        slug: "flyers",
        category: "promo",
        shortDesc: "Формати А6, А5, А4, Єврофлаєр розміром 210×100 мм. Друк цифровий Konica Minolta та офсетний на папері від 130 до 300 г/м².",
        turnaround: "1–2 робочих дні",
        minQty: 100,
        featured: true,
        image: "/images/catalog/promo-flyers.jpg",
        badge: "Konica Minolta",
      },
      {
        id: "hangers-promo",
        name: "Хенгери рекламні, дверні та подарункові",
        slug: "hangers",
        category: "promo",
        shortDesc: "Хенгери для дверей офісів і готелів, рекламні хенгери з QR-кодом для переходу на сайт, страхові та банківські продукти, хенгери для подарункових наборів.",
        turnaround: "2–3 робочих дні",
        minQty: 50,
        featured: true,
        image: "/images/catalog/promo-hangers.jpg",
        badge: "З вирубним гачком",
      },
      {
        id: "wobblers-shelf",
        name: "Воблери та шельфтокери для ритейлу",
        slug: "wobblers",
        category: "promo",
        shortDesc: "Фігурні рекламні воблери на гнучкій пластиковій ніжці та шельфтокери з бігуванням для полиць супермаркетів і аптек.",
        turnaround: "2–3 робочих дні",
        minQty: 50,
        image: "/images/catalog/promo-wobblers.jpg",
        badge: "POS-матеріали",
      },
      {
        id: "booklets",
        name: "Буклети та ліфлети",
        slug: "booklets",
        category: "promo",
        shortDesc: "Ліфлети з 1 чи 2 фальцями гармошка чи намотка. Автоматичне бігування та фальцювання Horizon до 10 фальців.",
        turnaround: "2–3 робочих дні",
        minQty: 50,
        image: "/images/catalog/promo-booklets.jpg",
        badge: "До 10 фальців",
      },
      {
        id: "posters",
        name: "Плакати, афіші, постери",
        slug: "posters",
        category: "promo",
        shortDesc: "Формати А3, А2, А1, А0. Інтер'єрний та офсетний друк стійкими пігментними фарбами високої роздільної здатності.",
        turnaround: "1–2 робочих дні",
        minQty: 1,
        image: "/images/catalog/promo-posters.jpg",
        badge: "1440 DPI",
      },
      {
        id: "diplomas-certificates",
        name: "Сертифікати, дипломи та подяки",
        slug: "certificates",
        category: "promo",
        shortDesc: "Друк на фактурних дизайнерських паперах верже, перламутр, льон. Тиснення золотою фольгою Kurz, захисні танкірні сітки.",
        turnaround: "1–2 робочих дні",
        minQty: 10,
        featured: true,
        image: "/images/catalog/promo-certificates.jpg",
        badge: "Дизайнерський папір",
      },
      {
        id: "tickets",
        name: "Квитки та купони",
        slug: "tickets",
        category: "promo",
        shortDesc: "Перфорація відривного корінця, наскрізна змінна нумерація, захисні фонові сітки та QR-коди для сканування.",
        turnaround: "1–2 робочих дні",
        minQty: 100,
        image: "/images/catalog/promo-tickets.jpg",
        badge: "Змінні дані",
      },
      {
        id: "scratch-cards",
        name: "Скретч-карти та промо-ігри",
        slug: "scratch-cards",
        category: "promo",
        shortDesc: "Нанесення захисного скретч-шару під монетку, генерація унікальних промокодів та пін-кодів для акцій.",
        turnaround: "3–4 робочих дні",
        minQty: 500,
        image: "/images/catalog/promo-scratch-cards.jpg",
        badge: "Скретч-покриття",
      },
    ],
  },
  {
    id: "corporate",
    code: "02",
    title: "Корпоративна поліграфія та документообіг",
    description: "Фірмова айдентика, представницькі папки, бланки та канцелярські матеріали",
    items: [
      {
        id: "letterheads",
        name: "Фірмові бланки та оголошення",
        slug: "letterheads",
        category: "corporate",
        shortDesc: "Формат А4 на європейському папері 80–100 г/м², сумісному з усіма типами офісних лазерних і струменевих принтерів.",
        turnaround: "1–2 робочих дні",
        minQty: 200,
        image: "/images/catalog/corp-letterheads.jpg",
        badge: "Сертифікований папір",
      },
      {
        id: "banking-blanks",
        name: "Операційні, касові та навігаційні бланки",
        slug: "banking-blanks",
        category: "corporate",
        shortDesc: "Касові ордери, квитанції, заяви, супровідні відомості, навігаційні картки для клієнтів відділень та черг.",
        turnaround: "1–2 робочих дні",
        minQty: 100,
        featured: true,
        image: "/images/catalog/corp-banking-blanks.jpg",
        badge: "Банківські бланки",
      },
      {
        id: "vip-notebooks-corp",
        name: "Брендовані VIP-блокноти для партнерів",
        slug: "vip-notebooks",
        category: "corporate",
        shortDesc: "Преміальна лінійка у стриманому фірмовому стилі. Дизайнерські картони, тиснення фольгою, лясе, індивідуальна персоналізація та подарункове пакування.",
        turnaround: "3–5 робочих днів",
        minQty: 20,
        featured: true,
        image: "/images/catalog/corp-vip-notebooks.jpg",
        badge: "VIP-серія",
      },
      {
        id: "notebooks",
        name: "Блокноти з фірмовою символікою",
        slug: "notebooks",
        category: "corporate",
        shortDesc: "Збірка на металеву пружину біла, чорна або золото, тверда або м'яка обкладинка з Soft-Touch ламінацією та вибірковим фольгуванням.",
        turnaround: "3–5 робочих днів",
        minQty: 20,
        featured: true,
        image: "/images/catalog/corp-notebooks.jpg",
        badge: "Пружина / Тверда",
      },
      {
        id: "cubes",
        name: "Листи для запису кубарики",
        slug: "cubes",
        category: "corporate",
        shortDesc: "Розмір 90×90 мм. Проклеєні по одному краю або насипом у фірмовій картонній коробці-диспенсері.",
        turnaround: "2–3 робочих дні",
        minQty: 10,
        image: "/images/catalog/corp-cubes.jpg",
        badge: "Диспенсер",
      },
      {
        id: "folders",
        name: "Папки з вклеєною кишенею",
        slug: "folders",
        category: "corporate",
        shortDesc: "Під документи А4. Цупкий картон 300–350 г/м², прорізи під візитку, варіанти з цільнокроєною або вклеєною кишенею.",
        turnaround: "3–4 робочих дні",
        minQty: 50,
        image: "/images/catalog/corp-folders.jpg",
        badge: "Під формат А4",
      },
      {
        id: "envelopes",
        name: "Конверти з логотипом",
        slug: "envelopes",
        category: "corporate",
        shortDesc: "Формати євро DL, С5, С4 з відривною силіконовою стрічкою, друк у 1–4 кольори або шовкодрук на дизайнерських паперах.",
        turnaround: "2–3 робочих дні",
        minQty: 100,
        image: "/images/catalog/corp-envelopes.jpg",
        badge: "Преміум конверти",
      },
      {
        id: "badges-lanyards",
        name: "Бейджі та брендовані стрічки",
        slug: "badges",
        category: "corporate",
        shortDesc: "Іменні акрилові та пластикові бейджі з віконцем, металеві магнітні кріплення, брендовані стрічки (лан'ярди) з карабінами.",
        turnaround: "3–4 робочих дні",
        minQty: 25,
        image: "/images/catalog/corp-badges.jpg",
        badge: "Брендовані стрічки",
      },
      {
        id: "stamps-seals",
        name: "Печатки та штампи",
        slug: "stamps",
        category: "corporate",
        shortDesc: "Виготовлення круглих печаток та прямокутних штампів на автоматичних оснастках Trodat та Colop. Лазерне гравіювання захисної гуми.",
        turnaround: "1 робочий день",
        minQty: 1,
        image: "/images/catalog/corp-stamps.jpg",
        badge: "Trodat / Colop",
      },
      {
        id: "official-record-books",
        name: "Посвідчення, перепустки та залікові книжки",
        slug: "official-books",
        category: "corporate",
        shortDesc: "Тверда коленкорова або бумвінілова обкладинка з тисненням золотом, вклейка бланків з захисними танкірними сітками, трудові книжки.",
        turnaround: "3–5 робочих днів",
        minQty: 20,
        image: "/images/catalog/corp-official-books.jpg",
        badge: "Держстандарт",
      },
    ],
  },
  {
    id: "labels",
    code: "03",
    title: "Етикетки, наліпки та упаковка",
    description: "Серійні етикетки SKU, цифрова рулонна лінія, шубери та кашировані коробки",
    items: [
      {
        id: "stickers",
        name: "Наліпки, стікери, етикетки",
        slug: "stickers",
        category: "labels",
        shortDesc: "Фігурна плотерна порізка по довільному контуру на самоклейці Raflatac чи вологостійкій плівці Ritrama. Стійкість до конденсату та жирів.",
        turnaround: "1–2 робочих дні",
        minQty: 50,
        featured: true,
        image: "/images/catalog/labels-stickers.jpg",
        badge: "Raflatac / Ritrama",
      },
      {
        id: "roll-labels",
        name: "Рулонна етикетка",
        slug: "roll-labels",
        category: "labels",
        shortDesc: "Цифровий комплекс Konica Minolta AccurioLabel 400. Будь-які форми без штампів на Scorpio Vorey. Ідеально для ліній розливу, пляшок, банок та пакетів.",
        turnaround: "3–5 робочих днів",
        minQty: 500,
        featured: true,
        image: "/images/catalog/labels-roll-labels.jpg",
        badge: "AccurioLabel 400",
      },
      {
        id: "thermal-labels",
        name: "Термоетикетки (Термо Еко та Термо Топ)",
        slug: "thermal-labels",
        category: "labels",
        shortDesc: "Рулонні самоклейні етикетки для термопринтерів, електронних ваг, логістичних операторів Нова Пошта, Rozetka та складського обліку.",
        turnaround: "1–2 робочих дні",
        minQty: 5,
        image: "/images/catalog/labels-thermal-labels.jpg",
        badge: "Еко / Топ",
      },
      {
        id: "tags",
        name: "Бірки та цінники",
        slug: "tags",
        category: "labels",
        shortDesc: "Для одягу, взуття, косметики та крафту. Свердління отворів, люверси, фігурна висічка, білий, крафтовий або дизайнерський картон.",
        turnaround: "2–3 робочих дні",
        minQty: 100,
        image: "/images/catalog/labels-tags.jpg",
        badge: "Фігурна висічка",
      },
      {
        id: "shubers-sleeves",
        name: "Шубери та картонні обічайки",
        slug: "shubers",
        category: "labels",
        shortDesc: "Брендовані рукави-обічайки з висічкою для подарункових боксів, текстилю, книг, кондитерських виробів та посуду.",
        turnaround: "3–4 робочих дні",
        minQty: 50,
        featured: true,
        image: "/images/catalog/labels-shubers.jpg",
        badge: "Обічайки",
      },
      {
        id: "srp-boxes",
        name: "Коробки, Showbox та упаковка SRP",
        slug: "boxes",
        category: "labels",
        shortDesc: "Шоубокси, ложементи, картонні обичайки та полично-готова упаковка для супермаркетів.",
        turnaround: "4–6 робочих днів",
        minQty: 50,
        featured: true,
        image: "/images/catalog/labels-boxes-srp.jpg",
        badge: "SRP & Showbox",
      },
      {
        id: "kraft-bags",
        name: "Фірмові крафтові пакети",
        slug: "craft-bags",
        category: "labels",
        shortDesc: "Екологічний бурий або вибілений крафт, кручені або плоскі ручки, нанесення логотипу в 1–4 кольори або тиснення металізованою фольгою.",
        turnaround: "3–5 робочих днів",
        minQty: 100,
        image: "/images/catalog/labels-craft-bags.jpg",
        badge: "Крафт + Фольга",
      },
      {
        id: "kashering",
        name: "Каширована преміум-упаковка та бокси",
        slug: "kashering",
        category: "labels",
        shortDesc: "Склейка лайнера з палітурним картоном товщиною до 3 мм. Преміальні подарункові бокси з ложементами, адвент-календарі та POS-дисплеї.",
        turnaround: "5–7 робочих днів",
        minQty: 50,
        image: "/images/catalog/labels-kashering.jpg",
        badge: "Картон до 3 мм",
      },
    ],
  },
  {
    id: "publishing",
    code: "04",
    title: "Багатосторінкові видання, палітурка та Wellbeing",
    description: "Книжкова мануфактура Horizon, 7БЦ, психологічні воркбуки та освітні видання",
    items: [
      {
        id: "hardcover-books",
        name: "Книги у твердій палітурці 7БЦ",
        slug: "hardcover-books",
        category: "publishing",
        shortDesc: "Ниткошвейний блок, палітурка на масивному європейському картоні 2–2.5 мм, прямий або круглений корінець, стрічка-лясе, каптал.",
        turnaround: "5–7 робочих днів",
        minQty: 10,
        featured: true,
        image: "/images/catalog/pub-hardcover-books.jpg",
        badge: "7БЦ Horizon",
      },
      {
        id: "wellbeing-workbooks",
        name: "Воркбуки, робочі зошити та МАК-карти",
        slug: "wellbeing-workbooks",
        category: "publishing",
        shortDesc: "Видання з ментального здоров'я та психологічної підтримки: воркбуки для арттерапії, щоденники вдячності, колоди асоціативних карт (МАК) з кругленими кутами.",
        turnaround: "3–5 робочих днів",
        minQty: 25,
        featured: true,
        image: "/images/catalog/pub-wellbeing-workbooks.jpg",
        badge: "Wellbeing & МАК",
      },
      {
        id: "catalogs",
        name: "Брошури та каталоги продукції",
        slug: "catalogs",
        category: "publishing",
        shortDesc: "Скріплення на металеву скобу, файлову євроскобу з вушком під папку або термобіндер КБС. Точна передача кольору CMYK за стандартом ISO.",
        turnaround: "3–5 робочих днів",
        minQty: 25,
        featured: true,
        image: "/images/catalog/pub-catalogs.jpg",
        badge: "Євроскоба / КБС",
      },
      {
        id: "kids-print",
        name: "Дитячі книги, розмальовки та ігри",
        slug: "kids-print",
        category: "publishing",
        shortDesc: "Activity books, стікербуки, альбоми колекціонера, карткові та настільні ігри з кубиками й фігурками, розмальовки.",
        turnaround: "4–6 робочих днів",
        minQty: 50,
        featured: true,
        image: "/images/catalog/pub-kids-print.jpg",
        badge: "Kids & Games",
      },
      {
        id: "offset-magazines",
        name: "Журнали та періодика",
        slug: "offset-magazines",
        category: "publishing",
        shortDesc: "Листовий друк Dominant 744 та Roland для періодики тиражами від 500 до 50 000+ примірників. Вигідна собівартість одиниці.",
        turnaround: "5–7 робочих днів",
        minQty: 500,
        image: "/images/catalog/pub-offset-magazines.jpg",
        badge: "Dominant 744",
      },
      {
        id: "notary-books",
        name: "Книги та журнали обліку («то» та «мо»)",
        slug: "notary-books",
        category: "publishing",
        shortDesc: "Виробництво бухгалтерських, кадрових, медичних, складських книг у твердій («то») та м'якій («мо») обкладинці з нумерацією сторінок і прошнуруванням.",
        turnaround: "2–4 робочих дні",
        minQty: 1,
        image: "/images/catalog/pub-notary-books.jpg",
        badge: "Тверда («то») / М'яка («мо»)",
      },
    ],
  },
  {
    id: "large-format",
    code: "05",
    title: "Широкоформатний друк та вивіски",
    description: "Інтер'єрне оформлення, екстер'єрна реклама та виставкові конструкції",
    items: [
      {
        id: "canvas",
        name: "Картини на художньому полотні",
        slug: "canvas",
        category: "large-format",
        shortDesc: "Натуральне бавовняне полотно, стійкі екосольвентні фарби без запаху, галерейна натяжка на дерев'яний підрамник.",
        turnaround: "1–2 робочих дні",
        minQty: 1,
        image: "/images/catalog/large-canvas.jpg",
        badge: "Бавовняне полотно",
      },
      {
        id: "banners",
        name: "Банери литі та ламіновані",
        slug: "banners",
        category: "large-format",
        shortDesc: "Литий вініл Frontlit 440–510 г/м², банерна сітка Mesh для вітрових навантажень. Проклейка підгинів, встановлення металевих люверсів.",
        turnaround: "1–2 робочих дні",
        minQty: 1,
        image: "/images/catalog/large-banners.jpg",
        badge: "Frontlit / Mesh",
      },
      {
        id: "signage",
        name: "Таблички та навігаційні покажчики",
        slug: "signage",
        category: "large-format",
        shortDesc: "Основа з ПВХ-пластику 3–5 мм або композиту. Стійкість до перепадів температури, ультрафіолету та опадів. Настільні та фасадні рішення.",
        turnaround: "2–3 робочих дні",
        minQty: 1,
        image: "/images/catalog/large-signage.jpg",
        badge: "Композит / ПВХ",
      },
      {
        id: "rollups",
        name: "Мобільні стенди ролап та павук",
        slug: "rollups",
        category: "large-format",
        shortDesc: "Алюмінієві касети 80×200 см, 100×200 см, 120×200 см із сумкою для транспортування. Полотно з блокаутом, що не просвічує.",
        turnaround: "1–2 робочих дні",
        minQty: 1,
        image: "/images/catalog/large-rollups.jpg",
        badge: "Мобільні стенди",
      },
    ],
  },
  {
    id: "special",
    code: "06",
    title: "Календарі, сувеніри, HoReCa та зразки",
    description: "Новорічні та квартальні календарі, корпоративний мерч, меню та Sample Box",
    items: [
      {
        id: "calendars",
        name: "Календарі квартальні, настільні та настінні",
        slug: "calendars",
        category: "special",
        shortDesc: "Квартальні 3-блочні з віконцем-курсором, настільні будиночки (перекидні та звичайні), настінні перекидні А3/А2, кишенькові календарики.",
        turnaround: "3–5 робочих днів",
        minQty: 20,
        featured: true,
        image: "/images/calendars/calendar-2.jpg",
        images: CALENDAR_GALLERY_IMAGES,
        badge: "Новорічна лінійка",
      },
      {
        id: "branded-pens-souvenirs",
        name: "Ручки з логотипом та металеві брелоки",
        slug: "souvenirs",
        category: "special",
        shortDesc: "Фірмові ручки з круговим повноколірним друком та металеві брелоки з лазерним гравіюванням логотипу та персоналізованими написами.",
        turnaround: "2–4 робочих дні",
        minQty: 50,
        featured: true,
        image: "/images/catalog/spec-souvenirs.jpg",
        badge: "Гравірування / УФ",
      },
      {
        id: "wellbeing-posters-office",
        name: "Плакати та інфографіка для зон відпочинку",
        slug: "wellbeing-posters",
        category: "special",
        shortDesc: "Візуальні постери для кімнат відпочинку, кухонь і бек-офісів: баланс роботи та відпочинку, цифрова гігієна, гімнастика для очей.",
        turnaround: "1–2 робочих дні",
        minQty: 1,
        image: "/images/catalog/spec-wellbeing-posters.jpg",
        badge: "Зони відпочинку",
      },
      {
        id: "restaurant-menus",
        name: "Меню для ресторанів та барів",
        slug: "restaurant-menus",
        category: "special",
        shortDesc: "Шкіряні та оксамитові обкладинки з тисненням фольгою, водостійкі синтетичні папери, щільна матова ламінація Soft-Touch, барні карти.",
        turnaround: "2–4 робочих дні",
        minQty: 5,
        featured: true,
        image: "/images/catalog/spec-restaurant-menus.jpg",
        badge: "Luxury HoReCa",
      },
      {
        id: "hospitality-suites",
        name: "Готельна поліграфія та велком-пакети",
        slug: "hospitality-suites",
        category: "special",
        shortDesc: "Папки гостя, room service буклети, дорхенгери на двері, холдери ключ-карт, фірмові конверти та сертифікати.",
        turnaround: "3–4 робочих дні",
        minQty: 25,
        featured: true,
        image: "/images/catalog/spec-hospitality-suites.jpg",
        badge: "Hotel & Resort",
      },
      {
        id: "sample-box",
        name: "Sample Box, зразки матеріалів",
        slug: "sample-box",
        category: "special",
        shortDesc: "Фізичний презентаційний каталог зразків: усі види самоклейки, дизайнерського паперу, фольги Kurz, лаків та Soft-Touch.",
        turnaround: "Відправка в день замовлення",
        minQty: 1,
        featured: true,
        image: "/images/catalog/spec-sample-box.jpg",
        badge: "Зразки для B2B",
      },
    ],
  },
];

// Додаткові описи для карток сезонних та Wellbeing-каруселей
const PROM_ITEM_DETAILS: Record<string, { desc: string; minQty: number; clusterId: string }> = {
  "ny-gift-books": {
    desc: "Подарункові новорічні книги у твердій палітурці 7БЦ з індивідуальним дизайном, стрічкою-лясе, тисненням золотою фольгою та святковим пакуванням.",
    minQty: 10,
    clusterId: "publishing",
  },
  "ny-quarter-cal": {
    desc: "Корпоративні квартальні календарі на 1 або 3 металеві пружини з віконцем-курсором, ламінацією шапки та індивідуальною сіткою.",
    minQty: 20,
    clusterId: "special",
  },
  "ny-desk-cal": {
    desc: "Перекидні календарі 2027 у фірмовому виконанні з патріотичним дизайном, яскравим друком та якісним кріпленням на кожен день року.",
    minQty: 20,
    clusterId: "special",
  },
  "ny-vip-notebooks": {
    desc: "Преміальні VIP-блокноти для партнерів у твердій обкладинці з дизайнерських матеріалів, тисненням фольгою, лясе та персоналізацією.",
    minQty: 20,
    clusterId: "corporate",
  },
  "ny-cash-boxes": {
    desc: "Жорсткі кашировані подарункові бокси з палітурного картону до 3 мм, ложементом, стрічками та гарячим тисненням фольгою.",
    minQty: 50,
    clusterId: "labels",
  },
  "ny-craft-bags": {
    desc: "Фірмові крафтові та дизайнерські паперові пакети з тисненням золотою або срібною фольгою та міцними ручками.",
    minQty: 100,
    clusterId: "labels",
  },
  "ny-cards-foil": {
    desc: "Святкові новорічні листівки на дизайнерському фактурному картоні з тисненням фольгою, конгревом та конвертами в тон.",
    minQty: 50,
    clusterId: "promo",
  },
  "ny-shubers": {
    desc: "Картонні шубери та святкові обічайки з фігурною висічкою для оформлення корпоративних подарункових боксів і наборів.",
    minQty: 50,
    clusterId: "labels",
  },
  "ny-hangers": {
    desc: "Фірмові хенгери для подарункових наборів і пляшок з дизайнерського картону з тисненням фольгою та індивідуальною висічкою.",
    minQty: 50,
    clusterId: "promo",
  },
  "ny-pens": {
    desc: "Корпоративні ручки з логотипом: повноколірний УФ-друк або лазерне гравіювання для святкових наборів і презентацій.",
    minQty: 50,
    clusterId: "special",
  },
  "ny-keychains": {
    desc: "Металеві брелоки з точним лазерним гравіюванням логотипу та персоналізованих написів у подарунковому пакуванні.",
    minQty: 50,
    clusterId: "special",
  },
  "ny-wall-cal": {
    desc: "Настінні перекидні календарі форматів А3 та А2 на металевій пружині з ригелем та високоякісним офсетним чи цифровим друком.",
    minQty: 20,
    clusterId: "special",
  },
  "wb-guides": {
    desc: "Друковані пам’ятки, буклети та гайди самодопомоги для корпоративних Wellbeing-програм на приємному тактильному папері.",
    minQty: 25,
    clusterId: "publishing",
  },
  "wb-posters": {
    desc: "Спокійні інтер’єрні плакати та інфографіка для зон відпочинку, кухонь і переговорних кімнат у високій роздільній здатності.",
    minQty: 1,
    clusterId: "special",
  },
  "wb-notebooks": {
    desc: "Мотиваційні блокноти підтримки з приємною матовою ламінацією Soft-Touch, дизайнерським внутрішнім блоком та закладкою.",
    minQty: 20,
    clusterId: "corporate",
  },
  "wb-trackers": {
    desc: "Настільні та відривні трекери звичок, сну, води та емоційного балансу на щільному офсетному папері для щоденних записів.",
    minQty: 25,
    clusterId: "publishing",
  },
  "wb-thanks-cards": {
    desc: "Набори карток вдячності «Дякую» з кругленими кутами та фірмовою коробочкою для формування культури взаємної підтримки в команді.",
    minQty: 25,
    clusterId: "publishing",
  },
  "wb-workbooks": {
    desc: "Психологічні воркбуки та робочі зошити для саморефлексії й арттерапії з комфортним розкриттям і якісним папером для письма.",
    minQty: 25,
    clusterId: "publishing",
  },
  "wb-mak-cards": {
    desc: "Колоди метафоричних асоціативних карт (МАК) на щільному картоні 350 г/м² із матовою ламінацією, кругленими кутами та коробочкою.",
    minQty: 25,
    clusterId: "publishing",
  },
  "wb-affirmations": {
    desc: "Колоди карток з афірмаціями та підтримувальними посланнями для команд і клієнтів у преміальному картонному футлярі.",
    minQty: 25,
    clusterId: "publishing",
  },
  "wb-books": {
    desc: "Корпоративні добірки книг для ресурсу та саморозвитку у твердій палітурці 7БЦ з брендованими суперобкладинками або закладками.",
    minQty: 10,
    clusterId: "publishing",
  },
  "wb-bookmarks": {
    desc: "Дизайнерські закладки з підтримувальними цитатами на фактурному картоні з ламінацією Soft-Touch або тисненням фольгою.",
    minQty: 50,
    clusterId: "promo",
  },
  "wb-packaging": {
    desc: "Крафтове та преміальне пакування з теплими брендованими стікерами для комплектації корпоративних наборів турботи.",
    minQty: 50,
    clusterId: "labels",
  },
  "wb-stickers": {
    desc: "Ресурсні стікерпаки з контурною плотерною порізкою на матовій або вологостійкій плівці для ноутбуків, блокнотів і подарунків.",
    minQty: 50,
    clusterId: "labels",
  },
};

function buildShowcaseProduct(item: CarouselItem, defaultClusterId: string, defaultMinQty: number): ProductItem {
  return {
    id: item.id,
    name: item.title,
    slug: item.id,
    category: defaultClusterId,
    shortDesc: item.description || item.subtitle || "Професійне виготовлення поліграфічної продукції у друкарні «Альфа і Омега».",
    turnaround: "3–5 робочих днів",
    minQty: defaultMinQty,
    image: item.image,
    badge: item.badge || item.category,
  };
}

export function getCatalogProductBySlug(slug: string): {
  product?: ProductItem;
  cluster?: CatalogCluster;
} {
  for (const cluster of CATALOG_CLUSTERS) {
    const found = cluster.items.find((i) => i.slug === slug);
    if (found) {
      return { product: found, cluster };
    }
  }

  const labelShowcase = LABEL_SHOWCASE_ITEMS.find((i) => i.id === slug);
  if (labelShowcase) {
    const cluster = CATALOG_CLUSTERS.find((c) => c.id === "labels") || CATALOG_CLUSTERS[0];
    return { product: buildShowcaseProduct(labelShowcase, "labels", 500), cluster };
  }

  const packagingShowcase = PACKAGING_SHOWCASE_ITEMS.find((i) => i.id === slug);
  if (packagingShowcase) {
    const clusterId = packagingShowcase.id === "case-kids" ? "publishing" : "labels";
    const cluster = CATALOG_CLUSTERS.find((c) => c.id === clusterId) || CATALOG_CLUSTERS[0];
    return { product: buildShowcaseProduct(packagingShowcase, clusterId, 50), cluster };
  }

  const homeShowcase = HOME_CAROUSEL_ITEMS.find((i) => i.id === slug);
  if (homeShowcase) {
    const cluster = CATALOG_CLUSTERS.find((c) => c.id === "labels") || CATALOG_CLUSTERS[0];
    return { product: buildShowcaseProduct(homeShowcase, "labels", 100), cluster };
  }

  const promItem = [...NEW_YEAR_GIFT_ITEMS, ...WELLBEING_MENTAL_ITEMS].find((i) => i.id === slug);
  if (promItem) {
    const details = PROM_ITEM_DETAILS[promItem.id] || {
      desc: "Професійне виготовлення поліграфічної продукції у друкарні «Альфа і Омега» у Вінниці.",
      minQty: 25,
      clusterId: "special",
    };
    const cluster = CATALOG_CLUSTERS.find((c) => c.id === details.clusterId) || CATALOG_CLUSTERS[0];
    const isQuarterlyCalendar = ["ny-quarter-cal", "ny-wall-cal"].includes(promItem.id);
    const orderedCalendarImages = isQuarterlyCalendar
      ? [promItem.image, ...QUARTERLY_CALENDAR_IMAGES.filter((img) => img !== promItem.image)]
      : undefined;
    return {
      product: {
        id: promItem.id,
        name: promItem.title,
        slug: promItem.id,
        category: details.clusterId,
        shortDesc: details.desc,
        turnaround: "3–5 робочих днів",
        minQty: details.minQty,
        image: promItem.image,
        images: orderedCalendarImages,
      },
      cluster,
    };
  }

  return {};
}

export function getAllCatalogSlugs(): { slug: string }[] {
  const slugSet = new Set<string>();
  CATALOG_CLUSTERS.forEach((cluster) => {
    cluster.items.forEach((item) => slugSet.add(item.slug));
  });
  LABEL_SHOWCASE_ITEMS.forEach((i) => slugSet.add(i.id));
  PACKAGING_SHOWCASE_ITEMS.forEach((i) => slugSet.add(i.id));
  HOME_CAROUSEL_ITEMS.forEach((i) => slugSet.add(i.id));
  NEW_YEAR_GIFT_ITEMS.forEach((i) => slugSet.add(i.id));
  WELLBEING_MENTAL_ITEMS.forEach((i) => slugSet.add(i.id));
  return Array.from(slugSet).map((slug) => ({ slug }));
}
