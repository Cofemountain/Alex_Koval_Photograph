// Все фотографии взяты с Unsplash (свободная коммерческая лицензия Unsplash License)
// При появлении материалов заказчика достаточно заменить URL на локальные файлы в public/images/

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'Все работы' },
  { id: 'portraits', label: 'Портреты' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'brands', label: 'Бренды' },
];

export const PROJECTS = [
  {
    id: '01',
    slug: 'solstice-studio',
    title: 'Студия «Солнцестояние»',
    category: 'fashion',
    categoryLabel: 'Fashion-съёмка',
    year: '2026',
    client: 'Студия «Солнцестояние»',
    location: 'Компорта, Португалия',
    format: 'Средний формат + 35 мм',
    layoutSize: 'wide',
    featured: true,
    cover:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
    summary: 'Передать фактуру натурального льна и шерсти в мягком закатном свете побережья.',
    story: [
      'Студия «Солнцестояние» обратилась за лукбуком из 24 кадров к запуску осенней капсулы из необработанного льна и шерсти. Вместо стерильной студии мы провели два дня на побережье, снимая только в естественном свете.',
      'Итоговая серия вышла в печатном каталоге, витринах флагманского шоурума и digital-кампании, задав бренду спокойный и узнаваемый визуальный код.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: '02',
    slug: 'nora-vell',
    title: 'Нора Велл',
    category: 'portraits',
    categoryLabel: 'Портретная серия',
    year: '2026',
    client: 'Нора Велл (архитектор)',
    location: 'Берлин, Германия',
    format: 'Цифровой средний формат',
    layoutSize: 'narrow',
    featured: true,
    cover:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
    summary: 'Камерные студийные портреты с мягким дневным светом из северного окна.',
    story: [
      'Серия создавалась для персональной монографии и прессы архитектора Норы Велл. Главной задачей было сохранить естественность мимики и спокойную графичность композиции.',
      'Мы отказались от жёсткого импульсного света и отсняли всю серию за три часа у высокого окна студии.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: '03',
    slug: 'atelier-koma',
    title: 'Ателье Кома',
    category: 'brands',
    categoryLabel: 'Бренд-кампания',
    year: '2026',
    client: 'Ателье Кома',
    location: 'Цюрих, Швейцария',
    format: 'Средний формат',
    layoutSize: 'medium',
    featured: true,
    cover:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1200&q=85',
    summary: 'Тактильный минимализм ручной керамики и предметная эстетика для нового каталога.',
    story: [
      'Для керамической мастерской «Ателье Кома» требовалась визуальная библиотека, передающая вес глины, матовую глазурь и спокойную геометрию предметов.',
      'Снимки используются на сайте, в печатном лукбуке и на международных дизайн-выставках.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: '04',
    slug: 'monolith-archive',
    title: 'Архив Монолит',
    category: 'brands',
    categoryLabel: 'Редакционная съёмка',
    year: '2025',
    client: 'Журнал «Монолит»',
    location: 'Милан, Италия',
    format: '35 мм + цифровой',
    layoutSize: 'wide',
    featured: true,
    cover:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=85',
    summary: 'Диалог архитектуры, чистых линий и утренних теней в пространстве галереи.',
    story: [
      'Редакционная серия о современной бетонной архитектуре и интерьерах, где свет выступает главным строительным материалом.',
      'Съёмка заняла два рассвета, чтобы поймать максимально длинные и чистые тени на стенах.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1400&q=85',
    ],
  },
  {
    id: '05',
    slug: 'vera-and-co',
    title: 'Вера и Ко',
    category: 'fashion',
    categoryLabel: 'Лукбук',
    year: '2025',
    client: 'Вера и Ко',
    location: 'Синтра, Португалия',
    format: 'Средний формат',
    layoutSize: 'wide',
    featured: true,
    cover:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
    summary: 'Осенний трикотаж и спокойная динамика на фоне океанского тумана.',
    story: [
      'Кампания для независимой марки трикотажа «Вера и Ко». Мы объединили строгие силуэты с живым движением на ветру.',
      'Итоговая коллекция из 30 кадров легла в основу интернет-магазина и печатной рассылки бренда.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: '06',
    slug: 'golden-hour',
    title: 'Золотой час',
    category: 'portraits',
    categoryLabel: 'Авторская серия',
    year: '2025',
    client: 'Персональный проект',
    location: 'Лиссабон, Португалия',
    format: 'Плёнка 35 мм',
    layoutSize: 'narrow',
    featured: true,
    cover:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=85',
    summary: 'Тёплые портреты на 35-мм плёнку, снятые на улицах города в последний час света.',
    story: [
      'Личный фотопроект о людях творческих профессий: музыкантах, реставраторах и дизайнерах.',
      'Вся серия отснята на классическую плёнку без ретуши и постановочного света.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: '07',
    slug: 'nordic-lab',
    title: 'Нордик Лаб',
    category: 'brands',
    categoryLabel: 'Бренд-кампания',
    year: '2024',
    client: 'Нордик Лаб',
    location: 'Копенгаген, Дания',
    format: 'Цифровой средний формат',
    layoutSize: 'medium',
    featured: false,
    cover:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=85',
    summary: 'Чистая скандинавская эстетика для запуска линейки уходовой косметики.',
    story: [
      'Визуальный запуск бренда минималистичной косметики с акцентом на стекло, воду и холодный северный свет.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=1200&q=85',
    ],
  },
  {
    id: '08',
    slug: 'silent-form',
    title: 'Тихая форма',
    category: 'portraits',
    categoryLabel: 'Портрет',
    year: '2024',
    client: 'Мастерская скульптуры',
    location: 'Москва / Выезд',
    format: 'Средний формат',
    layoutSize: 'medium',
    featured: false,
    cover:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85',
    summary: 'Документальные портреты в мастерской среди гипсовых слепков и дневного света.',
    story: [
      'Репортаж о повседневной работе скульптора: руки, пыль в солнечных лучах и неторопливый ритм мастерской.',
    ],
    gallery: [
      'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=85',
    ],
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}

export function getNextProject(currentSlug) {
  const index = PROJECTS.findIndex((project) => project.slug === currentSlug);
  if (index === -1) return PROJECTS[0];
  return PROJECTS[(index + 1) % PROJECTS.length];
}

