/* FASTSTACK.DATA Trilingual Portfolio (UA / EN / RU)
 * Verified contact endpoints configured for live client inquiries.
 */
const SITE_CONFIG = {
  contactEmail: 'riazantsevivan123@gmail.com',
  usemeProfileUrl: 'https://useme.com/en/roles/contractor/735232/',
  kabanchikProfileUrl: ''
};

const SPECIMEN_DATA = {
  before: {
    rows: [
      { sku: '7', item: 'Кавомолка «Карпати» (дубль ×2)', price: '1 250 ₴', status: { en: 'SKU zero lost', ua: 'Нуль зрізано', ru: 'Ноль срезан' }, bad: true },
      { sku: '00482', item: '=CMD|"/C calc"!A0', price: '€29,90', status: { en: 'Formula risk', ua: 'Ризик формули', ru: 'Риск формулы' }, bad: true },
      { sku: '00910', item: 'Ð§Ð°Ð¹Ð½Ð¸Ðº 1.8Ð»', price: '$45.00', status: { en: 'Broken UTF-8', ua: 'Битий UTF-8', ru: 'Битый UTF-8' }, bad: true },
      { sku: '00482', item: 'Набір кераміки (порожній email)', price: '—', status: { en: 'Duplicate row', ua: 'Дублікат рядка', ru: 'Дубликат строки' }, muted: true }
    ],
    mRows: { en: '20 raw', ua: '20 сирих', ru: '20 сырых' },
    mSku: { en: 'Broken', ua: 'Зрізано', ru: 'Срезаны' },
    mSafe: { en: '4 unsafe', ua: '4 ризики', ru: '4 риска' }
  },
  after: {
    rows: [
      { sku: '00007', item: 'Кавомолка «Карпати» Про', price: '1250', status: { en: 'SKU preserved', ua: 'SKU збережено', ru: 'SKU сохранен' }, ok: true },
      { sku: '00482', item: '\'=CMD|"/C calc"!A0', price: '29.90', status: { en: 'Sanitized', ua: 'Знешкоджено', ru: 'Обезврежено' }, ok: true },
      { sku: '00910', item: 'Чайник скляний 1.8л', price: '45.00', status: { en: 'UTF-8 BOM', ua: 'UTF-8 BOM', ru: 'UTF-8 BOM' }, ok: true },
      { sku: '01001', item: 'Набір кераміки · [MISSING_EMAIL]', price: '690', status: { en: 'Flagged clean', ua: 'Позначено', ru: 'Помечено' }, ok: true }
    ],
    mRows: { en: '16 / 20', ua: '16 / 20', ru: '16 / 20' },
    mSku: { en: '100%', ua: '100%', ru: '100%' },
    mSafe: { en: '4 / 4', ua: '4 / 4', ru: '4 / 4' }
  }
};

const I18N = {
  en: {
    page_title: 'FASTSTACK.DATA — Excel/CSV Cleanup, Sourced Catalogs, Web Widgets & Dev/AI Motion Reels',
    menu_label: 'Toggle navigation',
    nav_services: 'Services',
    nav_demo: 'Live Cleaner',
    nav_reels: 'Motion Reels',
    nav_proofs: 'Sample Files',
    nav_book: 'Send Brief',
    hero_h1: 'Clean Excel/CSV tables, sourced catalogs, and lightweight web widgets.',
    hero_lead: 'Fixed scope with zero subscriptions: Excel-safe UTF-8 BOM encoding, preserved leading-zero SKUs, neutralized formula cells, and a row-level change log in 24–48h.',
    hero_cta_primary: 'Send Sample or Brief',
    hero_cta_reels: 'Watch Dev/AI Reels',
    fact_1_k: 'Turnaround',
    fact_1_v: '24–48h · fixed scope',
    fact_2_k: 'Languages',
    fact_2_v: 'UA / EN / RU · CET (UTC+1)',
    fact_3_k: 'Guarantee',
    fact_3_v: 'Change Log + 1 revision',
    spec_synthetic: 'Synthetic DEMO dataset · 20 rows',
    spec_before: 'Before (raw)',
    spec_after: 'After (clean)',
    spec_col_item: 'Item / Note',
    spec_col_price: 'Price',
    spec_col_status: 'Audit',
    spec_m_rows: 'Unique rows',
    spec_m_sku: 'Leading zeros',
    spec_m_safe: 'Formulas neutralized',
    spec_m_enc: 'Excel compatible',
    svc_h2: 'Three fixed-scope deliverables with explicit acceptance criteria',
    svc_sub: 'Every job starts with agreed columns, row limits, and one included revision. Short UA / EN / RU localization & proofreading (up to 500 words) is available on request.',
    s1_tag: 'Core service',
    s1_price: '900 ₴ / $20',
    s1_cap: 'up to 1,000 rows · 24h',
    s1_title: 'Excel / CSV Cleanup & Deduplication',
    s1_desc: 'Normalize up to 1,000 rows on an agreed duplicate key: delivered as UTF-8 BOM CSV, formatted .xlsx, and a row-level Change Log.',
    s1_b1: 'Preserves Cyrillic text and leading zeros (SKUs, postal codes, IDs)',
    s1_b2: 'Neutralizes Excel formula-injection characters (=, +, -, @)',
    s1_b3: 'Normalizes currencies and flags every missing required field',
    s2_tag: 'Data research',
    s2_price: '1,400 ₴ / $30',
    s2_cap: 'up to 100 rows · 24–48h',
    s2_title: 'Sourced Catalog or B2B Directory',
    s2_desc: 'Structured product catalog or company directory built from your export or permitted public pages — with verified source URLs on every row.',
    s2_b1: 'Publicly accessible sources only (no login or access-control bypass)',
    s2_b2: 'Exact source URL and verification date recorded per entry',
    s2_b3: 'Missing fields explicitly flagged — zero invented contacts',
    s3_tag: 'Web tool',
    s3_price: '1,800 ₴ / $40',
    s3_cap: 'single HTML file · 48h',
    s3_title: 'Responsive HTML5/JS Calculator or Mini-Widget',
    s3_desc: 'Lightweight single-file quote calculator, order estimator, or promo widget you can embed on any site with zero monthly SaaS fees.',
    s3_b1: 'Works cleanly on mobile and desktop with zero external dependencies',
    s3_b2: 'Instant text-copy summary and Excel UTF-8 BOM CSV export',
    s3_b3: 'Optional UA / EN / RU interface switch + 1 revision included',
    s_cta: 'Confirm scope',
    demo_h2: 'Test the live Table-to-CSV & Markdown cleaner in your browser',
    demo_sub: 'Switch synthetic demo datasets below — everything runs locally in your browser with UTF-8 BOM encoding and formula-injection sanitization.',
    demo_p1: 'Supplier Table (DEMO)',
    demo_p2: 'Formulas & Leading Zeros (DEMO)',
    demo_strip: 'Normalize currencies to pure numbers',
    demo_source_h: 'Source Table (Cyrillic, leading zeros, currencies)',
    demo_out_h: 'Cleaned Output',
    demo_dl_csv: 'Download Excel CSV',
    demo_cp_md: 'Copy Markdown',
    reels_h2: 'Motion Reels · Dev / AI Showreel',
    reels_sub: 'Screen-native product UI motion: GitHub AI tool walkthroughs and open-source creator-stack showcases, built frame by frame with deterministic GSAP choreography, studio voiceover, and -14.1 LUFS mastering.',
    reel1_tag: 'Dev / AI Tools',
    reel1_title: '4 Free GitHub AI Tools',
    reel1_desc: 'Screen-native product UI motion for four free GitHub AI coding tools, with kinetic captions and natural studio voiceover.',
    reel2_tag: 'Creator Stack · Open Source',
    reel2_title: '4 Local Open-Source Creator Tools',
    reel2_desc: 'Screen-native product UI motion for a local-first creator toolkit, with readable product beats and natural studio voiceover.',
    reels_cta_note: 'Watch all three Cinema-v5 reels in the full video and motion showcase.',
    reels_cta_btn: 'Open Full Showreel →',
    proofs_h2: 'Verified demo deliverables you can inspect before hiring',
    proofs_sub: 'Every sample below is clearly labeled as synthetic or public-homepage test data so you can inspect exact formatting standards upfront.',
    d1_title: 'Before/After Spreadsheet Cleanup',
    d1_desc: '20 messy synthetic rows deduplicated to 16 clean records with preserved leading-zero SKUs, neutralized formula cells, and a 2-sheet .xlsx Change Log.',
    d2_title: '10-Row Sourced Public Directory',
    d2_desc: '10 public Ukrainian B2B SaaS homepages verified HTTP 200 with direct source URLs, observed contacts, and explicit missing-field flags.',
    d3_title: 'Interactive Service Quote Calculator',
    d3_desc: 'Mobile-ready trilingual (UA / EN / RU) price estimator with express turnaround, discounts, copyable summary, and formula-safe CSV export.',
    d_dl_xlsx: 'Download .xlsx',
    d_dl_csv: 'Download .csv',
    d_view_log: 'Change Log',
    d_open_widget: 'Open Live Widget',
    book_h2: 'Send your sample file, raw clips, or task brief',
    book_sub: 'Share your requirements in Ukrainian, English, or Russian — we lock exact scope, turnaround, and settlement channel before work begins.',
    book_direct_lbl: 'Direct email:',
    book_btn_email: 'Email Task Brief',
    book_btn_useme: 'Profile & Deal on Useme',
    book_btn_kabanchik: 'Order via Kabanchik.ua',
    book_btn_copy: 'Copy Brief Template',
    book_pay_note: 'Scope caps, delivery date, and settlement channel are agreed upfront before starting.',
    footer_note: 'Static zero-tracker portfolio · UA / EN / RU',
    brief_copied: 'Task brief template copied — paste it into email, Useme, Telegram, or Freelancehunt.'
  },
  ua: {
    page_title: 'FASTSTACK.DATA — Очищення Excel/CSV, каталоги з джерелами, веб-віджети та Dev/AI Motion Reels',
    menu_label: 'Відкрити або закрити навігацію',
    nav_services: 'Послуги',
    nav_demo: 'Живе демо',
    nav_reels: 'Відео Reels',
    nav_proofs: 'Зразки файлів',
    nav_book: 'Надіслати ТЗ',
    hero_h1: 'Чисті таблиці Excel/CSV, каталоги з джерелами та легкі веб-віджети.',
    hero_lead: 'Фіксований обсяг без підписок: правильне кодування UTF-8 BOM, збережені артикули з нулями, знешкоджені формули та прозорий журнал змін за 24–48 год.',
    hero_cta_primary: 'Надіслати тестовий фрагмент',
    hero_cta_reels: 'Дивитись 9:16 Reels',
    fact_1_k: 'Термін',
    fact_1_v: '24–48 год · фіксований обсяг',
    fact_2_k: 'Мови',
    fact_2_v: 'UA / EN / RU · CET (UTC+1)',
    fact_3_k: 'Гарантія',
    fact_3_v: 'Change Log + 1 раунд правок',
    spec_synthetic: 'Синтетичний демо-набір · 20 рядків',
    spec_before: 'До (брудний)',
    spec_after: 'Після (чистий)',
    spec_col_item: 'Позиція / Примітка',
    spec_col_price: 'Ціна',
    spec_col_status: 'Аудит',
    spec_m_rows: 'Унікальних рядків',
    spec_m_sku: 'Нулі збережено',
    spec_m_safe: 'Формули знешкоджено',
    spec_m_enc: 'Сумісно з Excel',
    svc_h2: 'Три фіксовані формати робіт із чіткими критеріями приймання',
    svc_sub: 'До старту погоджуємо колонки, ліміт рядків та 1 включену правку. Короткий переклад або вичитка UA / EN / RU (до 500 слів) — за запитом.',
    s1_tag: 'Основна послуга',
    s1_price: '900 ₴ / $20',
    s1_cap: 'до 1 000 рядків · 24 год',
    s1_title: 'Очищення та дедуплікація Excel / CSV',
    s1_desc: 'Нормалізація таблиці за узгодженим ключем дублів: готовий UTF-8 BOM CSV, оформлений .xlsx і порядковий журнал змін.',
    s1_b1: 'Зберігає кирилицю та провідні нулі (артикули, індекси, ID)',
    s1_b2: 'Знешкоджує небезпечні формули Excel (=, +, -, @)',
    s1_b3: 'Нормалізує валюти та позначає кожне порожнє обов’язкове поле',
    s2_tag: 'Збір даних',
    s2_price: '1 400 ₴ / $30',
    s2_cap: 'до 100 позицій · 24–48 год',
    s2_title: 'Каталог або B2B-довідник із посиланнями',
    s2_desc: 'Структурована база товарів чи компаній із вашого вивантаження або відкритих публічних сторінок із точним URL джерела в кожному рядку.',
    s2_b1: 'Лише відкриті публічні сторінки (без обходу авторизації чи обмежень)',
    s2_b2: 'Точний URL джерела та дата перевірки для кожного запису',
    s2_b3: 'Відсутні дані чесно позначені прапорцями — нуль вигаданих контактів',
    s3_tag: 'Веб-інструмент',
    s3_price: '1 800 ₴ / $40',
    s3_cap: '1 HTML-файл · 48 год',
    s3_title: 'Адаптивний HTML5/JS калькулятор або віджет',
    s3_desc: 'Легкий автономний калькулятор вартості, форма кошторису чи промо-віджет для вашого сайту без бекенду та щомісячних платежів.',
    s3_b1: 'Коректно працює на смартфонах і ПК без сторонніх залежностей',
    s3_b2: 'Копіювання кошторису текстом та експорт у Excel UTF-8 BOM CSV',
    s3_b3: 'Опціональний перемикач UA / EN / RU + 1 правка у вартості',
    s_cta: 'Узгодити обсяг',
    demo_h2: 'Перевірте очищення таблиці в Excel CSV та Markdown наживо',
    demo_sub: 'Перемикайте синтетичні демо-набори нижче — уся обробка працює локально в браузері з UTF-8 BOM і захистом від формул.',
    demo_p1: 'Таблиця постачальників (DEMO)',
    demo_p2: 'Формули та нулі (DEMO)',
    demo_strip: 'Очистити валюти в чисті числа',
    demo_source_h: 'Вихідна таблиця (кирилиця, нулі, валюти)',
    demo_out_h: 'Очищений результат',
    demo_dl_csv: 'Завантажити Excel CSV',
    demo_cp_md: 'Копіювати Markdown',
    reels_h2: 'Motion Reels · Dev / AI Showreel',
    reels_sub: 'Нативний продуктовий UI-моушн: огляд GitHub AI-інструментів та локального open-source стеку для авторів — покадровий GSAP, студійна озвучка та мастеринг -14.1 LUFS.',
    reel1_tag: 'Dev / AI Tools',
    reel1_title: '4 Free GitHub AI Tools',
    reel1_desc: 'Нативний продуктовий UI-моушн для чотирьох безкоштовних GitHub AI-інструментів із кінетичними титрами та природною студійною озвучкою.',
    reel2_tag: 'Creator Stack · Open Source',
    reel2_title: '4 Local Open-Source Creator Tools',
    reel2_desc: 'Нативний продуктовий UI-моушн для локального стеку авторів із чіткими продуктовими бітами та природною студійною озвучкою.',
    reels_cta_note: 'Дивіться всі три рілзи Cinema-v5 у повній вітрині відео та моушн-робіт.',
    reels_cta_btn: 'Відкрити повний Showreel →',
    proofs_h2: 'Перевірені демо-файли для оцінки стандарту роботи',
    proofs_sub: 'Усі файли чесно позначені як демонстраційні (синтетичні або відкриті тестові дані), щоб ви перевірили якість оформлення до початку задачі.',
    d1_title: 'Очищення таблиці «До / Після»',
    d1_desc: '20 брудних синтетичних рядків очищено до 16 унікальних: збережено артикули з нулями, знешкоджено формули, додано 2-аркушевий .xlsx з Change Log.',
    d2_title: 'Довідник на 10 публічних компаній',
    d2_desc: '10 відкритих головних сторінок українських B2B SaaS (HTTP 200) із точними URL джерел, публічними контактами та прапорцями пропусків.',
    d3_title: 'Інтерактивний калькулятор послуг',
    d3_desc: 'Мобільний тримовний (UA / EN / RU) калькулятор із терміновістю, знижками, копіюванням заявки та безпечним експортом CSV.',
    d_dl_xlsx: 'Завантажити .xlsx',
    d_dl_csv: 'Завантажити .csv',
    d_view_log: 'Журнал змін',
    d_open_widget: 'Відкрити живий віджет',
    book_h2: 'Надішліть приклад файлу, сирі відео або коротке ТЗ',
    book_sub: 'Опишіть задачу українською, англійською чи російською — погоджуємо точний обсяг, термін і платформу розрахунку до старту робіт.',
    book_direct_lbl: 'Пряма пошта:',
    book_btn_email: 'Надіслати ТЗ на пошту',
    book_btn_useme: 'Профіль і угода на Useme',
    book_btn_kabanchik: 'Замовити на Kabanchik.ua',
    book_btn_copy: 'Скопіювати шаблон ТЗ',
    book_pay_note: 'Усі умови, ліміти та спосіб оплати фіксуємо прозоро до початку виконання.',
    footer_note: 'Статичне портфоліо без трекерів · UA / EN / RU',
    brief_copied: 'Шаблон ТЗ скопійовано — вставте його в лист, Useme, Telegram або Freelancehunt.'
  },
  ru: {
    page_title: 'FASTSTACK.DATA — Очистка Excel/CSV, каталоги с источниками, веб-виджеты и Dev/AI Motion Reels',
    menu_label: 'Открыть или закрыть навигацию',
    nav_services: 'Услуги',
    nav_demo: 'Живое демо',
    nav_reels: 'Видео Reels',
    nav_proofs: 'Примеры файлов',
    nav_book: 'Отправить ТЗ',
    hero_h1: 'Чистые таблицы Excel/CSV, каталоги с источниками и легкие веб-виджеты.',
    hero_lead: 'Фиксированный объем без подписок: кодировка UTF-8 BOM, сохраненные артикулы с нулями, обезвреженные формулы и прозрачный журнал изменений за 24–48 ч.',
    hero_cta_primary: 'Отправить тестовый фрагмент',
    hero_cta_reels: 'Смотреть 9:16 Reels',
    fact_1_k: 'Срок',
    fact_1_v: '24–48 ч · фиксированный объем',
    fact_2_k: 'Языки',
    fact_2_v: 'UA / EN / RU · CET (UTC+1)',
    fact_3_k: 'Гарантия',
    fact_3_v: 'Change Log + 1 раунд правок',
    spec_synthetic: 'Синтетический демо-набор · 20 строк',
    spec_before: 'До (грязный)',
    spec_after: 'После (чистый)',
    spec_col_item: 'Позиция / Заметка',
    spec_col_price: 'Цена',
    spec_col_status: 'Аудит',
    spec_m_rows: 'Уникальных строк',
    spec_m_sku: 'Нули сохранены',
    spec_m_safe: 'Формулы обезврежены',
    spec_m_enc: 'Совместимо с Excel',
    svc_h2: 'Три фиксированных формата работ с прозрачной приемкой',
    svc_sub: 'До старта фиксируем колонки, лимит строк и 1 включенную правку. Короткая локализация или вычитка UA / EN / RU (до 500 слов) — по запросу.',
    s1_tag: 'Основная услуга',
    s1_price: '900 ₴ / $20',
    s1_cap: 'до 1 000 строк · 24 ч',
    s1_title: 'Очистка и дедупликация Excel / CSV',
    s1_desc: 'Нормализация таблицы по согласованному ключу дублей: готовый UTF-8 BOM CSV, оформленный .xlsx и построчный журнал изменений.',
    s1_b1: 'Сохраняет кириллицу и ведущие нули (артикулы, индексы, ID)',
    s1_b2: 'Обезвреживает опасные формулы Excel (=, +, -, @)',
    s1_b3: 'Нормализует валюты и помечает каждое пустое обязательное поле',
    s2_tag: 'Сбор данных',
    s2_price: '1 400 ₴ / $30',
    s2_cap: 'до 100 позиций · 24–48 ч',
    s2_title: 'Каталог или B2B-справочник со ссылками',
    s2_desc: 'Структурированная база товаров или компаний из вашей выгрузки или открытых публичных страниц с точным URL источника в каждой строке.',
    s2_b1: 'Только открытые публичные страницы (без обхода авторизации и защит)',
    s2_b2: 'Точный URL источника и дата проверки для каждой записи',
    s2_b3: 'Отсутствующие данные явно помечены — ноль выдуманных контактов',
    s3_tag: 'Веб-инструмент',
    s3_price: '1 800 ₴ / $40',
    s3_cap: '1 HTML-файл · 48 ч',
    s3_title: 'Адаптивный HTML5/JS калькулятор или виджет',
    s3_desc: 'Легкий автономный калькулятор стоимости, форма сметы или промо-виджет для сайта без бэкенда и ежемесячных подписок.',
    s3_b1: 'Корректно работает на смартфонах и ПК без внешних зависимостей',
    s3_b2: 'Копирование сметы текстом и экспорт в Excel UTF-8 BOM CSV',
    s3_b3: 'Опциональный переключатель UA / EN / RU + 1 правка в цене',
    s_cta: 'Согласовать объем',
    demo_h2: 'Проверьте очистку таблицы в Excel CSV и Markdown вживую',
    demo_sub: 'Переключайте синтетические демо-наборы ниже — обработка идет локально в браузере с UTF-8 BOM и защитой от формул.',
    demo_p1: 'Таблица поставщиков (DEMO)',
    demo_p2: 'Формулы и нули (DEMO)',
    demo_strip: 'Очистить валюты в чистые числа',
    demo_source_h: 'Исходная таблица (кириллица, нули, валюты)',
    demo_out_h: 'Очищенный результат',
    demo_dl_csv: 'Скачать Excel CSV',
    demo_cp_md: 'Копировать Markdown',
    reels_h2: 'Motion Reels · Dev / AI Showreel',
    reels_sub: 'Нативный продуктовый UI-моушн: обзор GitHub AI-инструментов и локального open-source стека для авторов — покадровый GSAP, студийная озвучка и мастеринг -14.1 LUFS.',
    reel1_tag: 'Dev / AI Tools',
    reel1_title: '4 Free GitHub AI Tools',
    reel1_desc: 'Нативный продуктовый UI-моушн для четырёх бесплатных GitHub AI-инструментов с кинетическими субтитрами и естественной студийной озвучкой.',
    reel2_tag: 'Creator Stack · Open Source',
    reel2_title: '4 Local Open-Source Creator Tools',
    reel2_desc: 'Нативный продуктовый UI-моушн для локального стека авторов с чёткими продуктовыми блоками и естественной студийной озвучкой.',
    reels_cta_note: 'Смотрите все три рилза Cinema-v5 в полной витрине видео и моушн-работ.',
    reels_cta_btn: 'Открыть полный Showreel →',
    proofs_h2: 'Проверенные демо-файлы для оценки стандарта работы',
    proofs_sub: 'Все файлы честно помечены как демонстрационные (синтетические или открытые тестовые данные), чтобы вы видели реальное оформление до старта.',
    d1_title: 'Очистка таблицы «До / После»',
    d1_desc: '20 грязных синтетических строк очищено до 16 уникальных: сохранены артикулы с нулями, обезврежены формулы, добавлен 2-листовой .xlsx с Change Log.',
    d2_title: 'Справочник на 10 публичных компаний',
    d2_desc: '10 открытых главных страниц украинских B2B SaaS (HTTP 200) с точными URL источников, публичными контактами и флагами пропусков.',
    d3_title: 'Интерактивный калькулятор услуг',
    d3_desc: 'Мобильный трехъязычный (UA / EN / RU) калькулятор со срочностью, скидками, копированием сметы и безопасным экспортом CSV.',
    d_dl_xlsx: 'Скачать .xlsx',
    d_dl_csv: 'Скачать .csv',
    d_view_log: 'Журнал изменений',
    d_open_widget: 'Открыть живой виджет',
    book_h2: 'Пришлите пример файла, исходники видео или короткое ТЗ',
    book_sub: 'Опишите задачу на украинском, английском или русском — согласуем точный объем, срок и способ расчета до старта работ.',
    book_direct_lbl: 'Прямая почта:',
    book_btn_email: 'Отправить ТЗ на почту',
    book_btn_useme: 'Профиль и сделка на Useme',
    book_btn_kabanchik: 'Заказать на Kabanchik.ua',
    book_btn_copy: 'Скопировать шаблон ТЗ',
    book_pay_note: 'Все условия, лимиты и способ оплаты фиксируются заранее до начала выполнения.',
    footer_note: 'Статическое портфолио без трекеров · UA / EN / RU',
    brief_copied: 'Шаблон ТЗ скопирован — вставьте его в письмо, Useme, Telegram или Freelancehunt.'
  }
};

const PRESETS = {
  eu: [
    ['SKU', 'Товар / Item (DEMO)', 'Категорія', 'Ціна / Price'],
    ['00105', 'Кавомолка «Карпати» Про', 'Кухня', '1 250 ₴'],
    ['00482', 'Набір посуду — Кераміка (6 шт)', 'Посуд', '€29,90'],
    ['00910', 'Чайник скляний 1.8л', 'Кухня', '$45.00']
  ],
  saas: [
    ['SKU', 'Postal Code', 'Raw Note (Formula Test)', 'Price'],
    ['00007', '01001', '=CMD|"/C calc"!A0', '520 ₴'],
    ['00231', '01032', '@SUM(A1:A5) demo cell', '690 грн'],
    ['00999', '02140', '+1+1 formula check', '$18.75']
  ]
};

(function initPortfolio() {
  'use strict';

  let currentLang = 'en';
  let currentPreset = 'eu';
  let specimenMode = 'after';

  const els = {
    btnEn: document.getElementById('btnLangEn'),
    btnUa: document.getElementById('btnLangUa'),
    btnRu: document.getElementById('btnLangRu'),
    btnMenuToggle: document.getElementById('btnMenuToggle'),
    mobileNav: document.getElementById('mobileNav'),
    btnSpecBefore: document.getElementById('btnSpecBefore'),
    btnSpecAfter: document.getElementById('btnSpecAfter'),
    specimenBody: document.getElementById('specimenBody'),
    mRows: document.getElementById('mRows'),
    mSku: document.getElementById('mSku'),
    mSafe: document.getElementById('mSafe'),
    presetEu: document.getElementById('presetEu'),
    presetSaas: document.getElementById('presetSaas'),
    chkCurrency: document.getElementById('demoCleanCurrency'),
    srcTable: document.getElementById('demoSourceTable'),
    outPre: document.getElementById('demoOutput'),
    status: document.getElementById('demoStatus'),
    contactStatus: document.getElementById('contactStatus'),
    btnCsv: document.getElementById('btnDemoCsv'),
    btnMd: document.getElementById('btnDemoMd'),
    ctaEmail: document.getElementById('ctaEmail'),
    directEmailText: document.getElementById('directEmailText'),
    ctaKabanchik: document.getElementById('ctaKabanchik'),
    ctaUseme: document.getElementById('ctaUseme'),
    btnCopyBrief: document.getElementById('btnCopyBrief')
  };

  function applyConfigLinks() {
    if (SITE_CONFIG.contactEmail && SITE_CONFIG.contactEmail.includes('@')) {
      els.ctaEmail.href = `mailto:${SITE_CONFIG.contactEmail}?subject=FASTSTACK.DATA%20Task%20Brief`;
      els.ctaEmail.hidden = false;
      if (els.directEmailText) {
        els.directEmailText.href = `mailto:${SITE_CONFIG.contactEmail}`;
        els.directEmailText.textContent = SITE_CONFIG.contactEmail;
      }
    } else {
      els.ctaEmail.hidden = true;
    }

    if (SITE_CONFIG.usemeProfileUrl && SITE_CONFIG.usemeProfileUrl.startsWith('https://')) {
      els.ctaUseme.href = SITE_CONFIG.usemeProfileUrl;
      els.ctaUseme.hidden = false;
    } else {
      els.ctaUseme.hidden = true;
    }

    if (SITE_CONFIG.kabanchikProfileUrl && SITE_CONFIG.kabanchikProfileUrl.startsWith('https://')) {
      els.ctaKabanchik.href = SITE_CONFIG.kabanchikProfileUrl;
      els.ctaKabanchik.hidden = false;
    } else {
      els.ctaKabanchik.hidden = true;
    }
  }

  function renderSpecimen() {
    const state = SPECIMEN_DATA[specimenMode];
    els.specimenBody.textContent = '';
    state.rows.forEach((r) => {
      const tr = document.createElement('tr');
      const tdSku = document.createElement('td');
      tdSku.textContent = r.sku;
      if (r.bad) tdSku.className = 'cell-bad';
      if (r.ok) tdSku.className = 'cell-ok';
      if (r.muted) tdSku.className = 'cell-muted';

      const tdItem = document.createElement('td');
      tdItem.textContent = r.item;
      if (r.muted) tdItem.className = 'cell-muted';

      const tdPrice = document.createElement('td');
      tdPrice.textContent = r.price;
      if (r.muted) tdPrice.className = 'cell-muted';

      const tdStatus = document.createElement('td');
      const pill = document.createElement('span');
      pill.className = 'audit-pill ' + (r.ok ? 'is-ok' : 'is-bad');
      pill.textContent = r.status[currentLang] || r.status.en;
      tdStatus.appendChild(pill);

      tr.append(tdSku, tdItem, tdPrice, tdStatus);
      els.specimenBody.appendChild(tr);
    });

    els.mRows.textContent = state.mRows[currentLang] || state.mRows.en;
    els.mSku.textContent = state.mSku[currentLang] || state.mSku.en;
    els.mSafe.textContent = state.mSafe[currentLang] || state.mSafe.en;

    const isBefore = specimenMode === 'before';
    els.btnSpecBefore.classList.toggle('is-active', isBefore);
    els.btnSpecBefore.setAttribute('aria-pressed', String(isBefore));
    els.btnSpecAfter.classList.toggle('is-active', !isBefore);
    els.btnSpecAfter.setAttribute('aria-pressed', String(!isBefore));
  }

  function cleanCurrency(val) {
    const trimmed = String(val).trim();
    if (!/^(?:[$€£₴]|PLN|UAH|zł|грн)\s*\d[\d\s,.]*$|^\d[\d\s,.]*\s*(?:[$€£₴]|PLN|UAH|zł|грн)$/i.test(trimmed)) {
      return trimmed;
    }
    let num = trimmed.replace(/(?:[$€£₴]|PLN|UAH|zł|грн)/gi, '').replace(/\s+/g, '');
    if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(num)) {
      num = num.replace(/\./g, '').replace(',', '.');
    } else if (/^\d+,\d{1,2}$/.test(num)) {
      num = num.replace(',', '.');
    } else {
      num = num.replace(/,/g, '');
    }
    return num;
  }

  function neutralizeFormula(val) {
    const s = String(val ?? '');
    return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
  }

  function getProcessedRows() {
    const raw = PRESETS[currentPreset];
    const strip = els.chkCurrency.checked;
    return raw.map((row, rIdx) =>
      row.map((cell) => {
        if (rIdx === 0) return cell;
        const normalized = strip ? cleanCurrency(cell) : cell;
        return neutralizeFormula(normalized);
      })
    );
  }

  function toCsv(rows) {
    return '\uFEFF' + rows
      .map((r) => r.map((c) => {
        const s = String(c);
        return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      }).join(','))
      .join('\r\n');
  }

  function toMarkdown(rows) {
    const header = `| ${rows[0].join(' | ')} |`;
    const sep = `| ${rows[0].map(() => '---').join(' | ')} |`;
    const body = rows.slice(1).map((r) => `| ${r.map((c) => String(c).replace(/\|/g, '\\|')).join(' | ')} |`);
    return [header, sep, ...body].join('\n');
  }

  function renderDemo() {
    const raw = PRESETS[currentPreset];
    els.srcTable.textContent = '';
    const thead = document.createElement('thead');
    const hTr = document.createElement('tr');
    raw[0].forEach((h) => {
      const th = document.createElement('th');
      th.textContent = h;
      hTr.appendChild(th);
    });
    thead.appendChild(hTr);

    const tbody = document.createElement('tbody');
    raw.slice(1).forEach((row) => {
      const tr = document.createElement('tr');
      row.forEach((cell) => {
        const td = document.createElement('td');
        td.textContent = cell;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    els.srcTable.append(thead, tbody);

    const processed = getProcessedRows();
    els.outPre.textContent = toMarkdown(processed);
  }

  function setLang(lang) {
    const normalized = lang === 'uk' ? 'ua' : lang;
    currentLang = I18N[normalized] ? normalized : 'en';
    document.documentElement.lang = currentLang === 'ua' ? 'uk' : currentLang;
    const dict = I18N[currentLang];
    if (dict.page_title) document.title = dict.page_title;
    if (dict.menu_label && els.btnMenuToggle) els.btnMenuToggle.setAttribute('aria-label', dict.menu_label);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const map = { en: els.btnEn, ua: els.btnUa, ru: els.btnRu };
    Object.entries(map).forEach(([k, btn]) => {
      btn.classList.toggle('is-active', k === currentLang);
      btn.setAttribute('aria-pressed', String(k === currentLang));
    });
    renderSpecimen();
  }

  els.btnEn.addEventListener('click', () => setLang('en'));
  els.btnUa.addEventListener('click', () => setLang('ua'));
  els.btnRu.addEventListener('click', () => setLang('ru'));

  els.btnMenuToggle.addEventListener('click', () => {
    const open = els.mobileNav.hidden;
    els.mobileNav.hidden = !open;
    els.btnMenuToggle.setAttribute('aria-expanded', String(open));
  });

  els.mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      els.mobileNav.hidden = true;
      els.btnMenuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  els.btnSpecBefore.addEventListener('click', () => {
    specimenMode = 'before';
    renderSpecimen();
  });

  els.btnSpecAfter.addEventListener('click', () => {
    specimenMode = 'after';
    renderSpecimen();
  });

  els.presetEu.addEventListener('click', () => {
    currentPreset = 'eu';
    els.presetEu.classList.add('is-active');
    els.presetSaas.classList.remove('is-active');
    renderDemo();
  });

  els.presetSaas.addEventListener('click', () => {
    currentPreset = 'saas';
    els.presetSaas.classList.add('is-active');
    els.presetEu.classList.remove('is-active');
    renderDemo();
  });

  els.chkCurrency.addEventListener('change', renderDemo);

  els.btnCsv.addEventListener('click', () => {
    const csv = toCsv(getProcessedRows());
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `faststack-demo-${currentPreset}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    els.status.textContent = currentLang === 'ua'
      ? 'Завантажено Excel CSV (UTF-8 BOM, формули знешкоджено).'
      : (currentLang === 'ru' ? 'Скачан Excel CSV (UTF-8 BOM, формулы обезврежены).' : 'Downloaded Excel-ready UTF-8 BOM CSV (formula-safe).');
  });

  els.btnMd.addEventListener('click', async () => {
    const md = toMarkdown(getProcessedRows());
    try {
      await navigator.clipboard.writeText(md);
      els.status.textContent = currentLang === 'ua'
        ? 'Скопійовано Markdown-таблицю.'
        : (currentLang === 'ru' ? 'Markdown-таблица скопирована.' : 'Copied clean Markdown table to clipboard.');
    } catch {
      els.status.textContent = 'Select the preview block to copy.';
    }
  });

  els.btnCopyBrief.addEventListener('click', async () => {
    const template = currentLang === 'ua'
      ? 'Тип задачі (Очищення CSV/Excel | Каталог до 100 рядків | HTML5/JS віджет | 9:16 Reels монтаж):\nОбсяг / посилання на зразок або сирі кліпи:\nПотрібний формат (XLSX / CSV / HTML / MP4 9:16):\nБажаний термін (24–48 год):'
      : (currentLang === 'ru'
        ? 'Тип задачи (Очистка CSV/Excel | Каталог до 100 строк | HTML5/JS виджет | 9:16 Reels монтаж):\nОбъем / ссылка на пример или исходники:\nНужный формат (XLSX / CSV / HTML / MP4 9:16):\nЖелаемый срок (24–48 ч):'
        : 'Task type (CSV/Excel Cleanup | 100-Row Sourced Catalog | HTML5/JS Widget | 9:16 Reels Edit):\nVolume / link to sample file or raw clips:\nRequired format (XLSX / CSV / HTML / MP4 9:16):\nTarget turnaround (24–48h):');
    try {
      await navigator.clipboard.writeText(template);
      els.contactStatus.textContent = I18N[currentLang].brief_copied;
    } catch {
      els.contactStatus.textContent = SITE_CONFIG.contactEmail;
    }
  });

  applyConfigLinks();
  const initialLang = new URLSearchParams(window.location.search).get('lang') || 'en';
  setLang(initialLang);
  renderSpecimen();
  renderDemo();
})();
