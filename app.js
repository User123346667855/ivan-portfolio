/* FastStack Trilingual Portfolio (UA / EN / RU)
 * Fill in SITE_CONFIG with your approved contact email and verified profile links before deploying.
 */
const SITE_CONFIG = {
  contactEmail: 'riazantsevivan123@gmail.com',        // e.g. 'your.approved.email@example.com' (leave blank to use Copy Brief button only)
  kabanchikProfileUrl: '', // Paste your verified Kabanchik.ua performer profile URL once live
  usemeProfileUrl: ''      // Paste your Useme.com profile URL only after written support confirmation
};

const I18N = {
  en: {
    nav_services: 'Services',
    nav_demo: 'Live Demo',
    nav_proofs: 'Demo Files',
    nav_book: 'Request Sample',
    hero_eyebrow: 'CET TIMEZONE · UA / EN / RU · FIXED SCOPE',
    hero_h1: 'Clean Excel/CSV tables, sourced catalogs, and lightweight web widgets.',
    hero_lead: 'Clear scope caps, Excel-safe UTF-8 BOM encoding, transparent change logs, and zero monthly SaaS fees. Inspect the labeled demos below or send a small sample task first.',
    hero_cta_primary: 'Request Small Sample',
    hero_cta_secondary: 'Try Live Extractor Demo',
    fact_1_k: 'Turnaround',
    fact_1_v: '24–48h fixed scope',
    fact_2_k: 'Settlement',
    fact_2_v: 'Approved platform or agreed terms',
    fact_3_k: 'Revisions',
    fact_3_v: '1 scope revision included',
    svc_eyebrow: 'FIXED-SCOPE SERVICES · CLEAR CAPS',
    svc_h2: 'Three focused deliverables with explicit acceptance criteria',
    svc_sub: 'Every job starts with agreed columns, row caps, and one included revision. Short UA / EN / RU localization & proofreading (up to 500 words) is also available on request.',
    s1_tag: 'CORE OFFER #1',
    s1_price: '900 ₴ / $20',
    s1_title: 'Excel / CSV Cleanup & Deduplication',
    s1_desc: 'Clean and normalize up to 1,000 rows using an agreed duplicate key, delivered as UTF-8 BOM CSV, formatted .xlsx, and a row-level Change Log.',
    s1_b1: 'Preserves Cyrillic text and leading zeros (SKUs, postal codes, IDs)',
    s1_b2: 'Neutralizes Excel formula-injection characters (=, +, -, @)',
    s1_b3: 'Normalizes currencies & flags every missing required field',
    s2_tag: 'CORE OFFER #2',
    s2_price: '1,400 ₴ / $30',
    s2_title: 'Sourced Catalog or Directory (Up to 100 Rows)',
    s2_desc: 'Build a clean, structured product catalog or company directory from your export or permitted public pages — with verified source URLs on every row.',
    s2_b1: 'Publicly accessible sources only (no login/access-control bypass)',
    s2_b2: 'Exact source URL and verification date recorded per entry',
    s2_b3: 'Missing fields explicitly flagged — zero invented contacts',
    s3_tag: 'WEB TOOL',
    s3_price: '1,800 ₴ / $40',
    s3_title: 'Responsive HTML5/JS Calculator or Mini-Widget',
    s3_desc: 'A lightweight, single-file interactive quote calculator, order estimator, or promo widget you can embed on any site with zero monthly SaaS cost.',
    s3_b1: 'Works cleanly on mobile and desktop with zero external dependencies',
    s3_b2: 'Includes instant text-copy summary and Excel UTF-8 BOM CSV export',
    s3_b3: 'Optional UA / EN / RU interface switch + 1 revision included',
    s_cta: 'Request Scope & Sample',
    demo_eyebrow: 'INTERACTIVE DEMO — RUNS IN YOUR BROWSER',
    demo_h2: 'Test the live Table-to-CSV & Markdown cleaner right now',
    demo_sub: 'Switch synthetic demo datasets or toggle currency normalization below. CSV exports include UTF-8 BOM and formula-injection sanitization.',
    demo_p1: 'Synthetic Supplier Table (DEMO)',
    demo_p2: 'Formula & Leading-Zero Test (DEMO)',
    demo_strip: 'Normalize currency to pure numbers',
    demo_source_h: 'Source Demo Table (Cyrillic, leading zeros & mixed currencies)',
    demo_out_h: 'Cleaned Output Preview',
    demo_dl_csv: 'Download Excel CSV',
    demo_cp_md: 'Copy Markdown',
    proofs_eyebrow: 'VERIFIED DEMO SAMPLES · INSPECT BEFORE HIRING',
    proofs_h2: 'Three labeled demo deliverables you can inspect right now',
    proofs_sub: 'All files below are clearly labeled as demonstration samples (synthetic or public-homepage test data) so you can inspect real formatting quality before agreeing on a task.',
    d1_title: 'Before/After Spreadsheet Cleanup',
    d1_desc: '20 messy synthetic rows deduplicated to 16 clean records with preserved leading-zero SKUs, neutralized formula cells, and a 2-sheet .xlsx Change Log.',
    d2_title: '10-Row Sourced Public Directory',
    d2_desc: '10 public Ukrainian B2B SaaS homepages verified HTTP 200 with direct source URLs, observed contacts, and explicit missing-field flags.',
    d3_title: 'Interactive Service Quote Calculator',
    d3_desc: 'Mobile-ready trilingual (UA / EN / RU) price estimator with express turnaround, discounts, copyable summary, and formula-safe CSV export.',
    d_dl_xlsx: 'Download .xlsx',
    d_dl_csv: 'Download .csv',
    d_view_log: 'Change Log',
    d_open_widget: 'Open Interactive Widget',
    book_eyebrow: 'FAST START · CLEAR SCOPE BEFORE PAYMENT',
    book_h2: 'Send your sample file or task brief',
    book_sub: 'Share your columns, row count, or widget requirements in Ukrainian, English, or Russian. I confirm exact scope, turnaround, and approved settlement channel before work begins.',
    book_btn_email: 'Email Task Brief',
    book_btn_kabanchik: 'Order via Kabanchik.ua',
    book_btn_useme: 'Settle via Useme',
    book_btn_copy: 'Copy Task Brief Template',
    book_pay_note: 'Payment and platform terms are confirmed upfront before starting any paid order.',
    footer_note: 'Static zero-tracker portfolio · UA / EN / RU',
    brief_copied: 'Task brief template copied — paste it into Kabanchik, Useme, Telegram, or email.',
    email_unconfigured: 'Direct email is set after approval — use the Copy Task Brief button or message on your chosen platform.'
  },
  ua: {
    nav_services: 'Послуги',
    nav_demo: 'Живе демо',
    nav_proofs: 'Зразки файлів',
    nav_book: 'Запит зразка',
    hero_eyebrow: 'ЧАСОВИЙ ПОЯС CET · UA / EN / RU · ФІКСОВАНИЙ ОБСЯГ',
    hero_h1: 'Чисті таблиці Excel/CSV, каталоги з посиланнями та легкі веб-віджети.',
    hero_lead: 'Чіткі ліміти рядків, правильне кодування UTF-8 BOM для Excel, прозорий журнал змін і нуль щомісячних підписок. Перевірте позначені демо нижче перед замовленням.',
    hero_cta_primary: 'Запросити тестовий фрагмент',
    hero_cta_secondary: 'Перевірити демо наживо',
    fact_1_k: 'Термін',
    fact_1_v: '24–48 год у фіксованому обсязі',
    fact_2_k: 'Оплата',
    fact_2_v: 'Погоджена платформа або умови до старту',
    fact_3_k: 'Правки',
    fact_3_v: '1 раунд правок у межах ТЗ',
    svc_eyebrow: 'ПОСЛУГИ У ФІКСОВАНОМУ ОБСЯЗІ · ПРОЗОРІ ЛІМІТИ',
    svc_h2: 'Три чіткі формати робіт із зрозумілими критеріями приймання',
    svc_sub: 'Перед початком погоджуємо колонки, обсяг рядків та 1 включену правку. Також доступна коротка локалізація/вичитка UA / EN / RU (до 500 слів).',
    s1_tag: 'ОСНОВНА ПОСЛУГА #1',
    s1_price: '900 ₴ / $20',
    s1_title: 'Очищення та дедуплікація Excel / CSV',
    s1_desc: 'Очищення та нормалізація до 1 000 рядків за узгодженим ключем дублів: готовий UTF-8 BOM CSV, оформлений .xlsx і детальний Change Log.',
    s1_b1: 'Зберігає кирилицю та провідні нулі (артикули, індекси, ID)',
    s1_b2: 'Знешкоджує небезпечні формули Excel (=, +, -, @)',
    s1_b3: 'Нормалізує валюти та позначає кожне порожнє обов’язкове поле',
    s2_tag: 'ОСНОВНА ПОСЛУГА #2',
    s2_price: '1 400 ₴ / $30',
    s2_title: 'Збір каталогу чи бази (до 100 позицій)',
    s2_desc: 'Структурований каталог товарів або довідник компаній із вашої вигрузки чи відкритих публічних сторінок із посиланням на джерело у кожному рядку.',
    s2_b1: 'Лише відкриті публічні сторінки (без обходу авторизації чи обмежень)',
    s2_b2: 'Точне посилання на джерело та дата перевірки для кожного запису',
    s2_b3: 'Відсутні дані чесно позначені прапорцями — нуль вигаданих контактів',
    s3_tag: 'ВЕБ-ВІДЖЕТ',
    s3_price: '1 800 ₴ / $40',
    s3_title: 'Адаптивний HTML5/JS калькулятор або віджет',
    s3_desc: 'Легкий автономний калькулятор вартості, форма розрахунку замовлення чи промо-віджет для вашого сайту без бекенду та абонплат.',
    s3_b1: 'Коректно працює на смартфонах і ПК без сторонніх залежностей',
    s3_b2: 'Копіювання кошторису текстом та експорт у Excel UTF-8 BOM CSV',
    s3_b3: 'Перемикач мов UA / EN / RU + 1 правка включена у вартість',
    s_cta: 'Узгодити обсяг і тест',
    demo_eyebrow: 'ІНТЕРАКТИВНЕ ДЕМО — ПРАЦЮЄ У БРАУЗЕРІ',
    demo_h2: 'Перевірте очищення таблиці у Excel CSV та Markdown прямо зараз',
    demo_sub: 'Перемикайте синтетичні демо-набори нижче. Експорт CSV додає UTF-8 BOM та захист від ін’єкції формул.',
    demo_p1: 'Тестова таблиця постачальників (DEMO)',
    demo_p2: 'Перевірка формул і нулів (DEMO)',
    demo_strip: 'Очистити символи валют у чисті числа',
    demo_source_h: 'Вихідна демо-таблиця (кирилиця, провідні нулі та валюти)',
    demo_out_h: 'Попередній перегляд очищеного результату',
    demo_dl_csv: 'Завантажити Excel CSV',
    demo_cp_md: 'Копіювати Markdown',
    proofs_eyebrow: 'ПЕРЕВІРЕНІ ДЕМО-ЗРАЗКИ · ОЦІНІТЬ ЯКІСТЬ ДО СТАРТУ',
    proofs_h2: 'Три позначені демо-файли для перевірки формату',
    proofs_sub: 'Усі файли нижче чесно позначені як демонстраційні (синтетичні або публічні тестові дані), щоб ви бачили реальний стандарт оформлення.',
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
    book_eyebrow: 'ШВИДКИЙ СТАРТ · ПОГОДЖЕННЯ ДО ОПЛАТИ',
    book_h2: 'Надішліть приклад файлу або коротке ТЗ',
    book_sub: 'Опишіть колонки, кількість рядків або вимоги до віджета українською, англійською чи російською. Погоджуємо обсяг, термін і спосіб розрахунку до старту робіт.',
    book_btn_email: 'Надіслати ТЗ на пошту',
    book_btn_kabanchik: 'Замовити на Kabanchik.ua',
    book_btn_useme: 'Оформити через Useme',
    book_btn_copy: 'Скопіювати шаблон ТЗ',
    book_pay_note: 'Спосіб оплати та умови платформи узгоджуються заздалегідь до початку виконання.',
    footer_note: 'Статичне портфоліо без трекерів · UA / EN / RU',
    brief_copied: 'Шаблон ТЗ скопійовано — вставте його в Kabanchik, Useme, Telegram або лист.',
    email_unconfigured: 'Пряма пошта вказується після підтвердження — скористайтеся шаблоном ТЗ або платформою.'
  },
  ru: {
    nav_services: 'Услуги',
    nav_demo: 'Живое демо',
    nav_proofs: 'Примеры файлов',
    nav_book: 'Запрос образца',
    hero_eyebrow: 'ЧАСОВОЙ ПОЯС CET · UA / EN / RU · ФИКСИРОВАННЫЙ ОБЪЕМ',
    hero_h1: 'Чистые таблицы Excel/CSV, каталоги со ссылками и легкие веб-виджеты.',
    hero_lead: 'Понятные лимиты строк, кодировка UTF-8 BOM для Excel, прозрачный журнал изменений и ноль ежемесячных подписок. Проверьте помеченные демо ниже до заказа.',
    hero_cta_primary: 'Запросить тестовый фрагмент',
    hero_cta_secondary: 'Проверить демо вживую',
    fact_1_k: 'Срок',
    fact_1_v: '24–48ч в фиксированном объеме',
    fact_2_k: 'Оплата',
    fact_2_v: 'Согласованная платформа или условия до старта',
    fact_3_k: 'Правки',
    fact_3_v: '1 раунд правок по ТЗ включен',
    svc_eyebrow: 'УСЛУГИ В ФИКСИРОВАННОМ ОБЪЕМЕ · ЧЕТКИЕ ЛИМИТЫ',
    svc_h2: 'Три сфокусированных формата с прозрачными критериями приемки',
    svc_sub: 'До старта фиксируем колонки, лимит строк и 1 включенную правку. Также доступна короткая локализация/вычитка UA / EN / RU (до 500 слов).',
    s1_tag: 'ОСНОВНАЯ УСЛУГА #1',
    s1_price: '900 ₴ / $20',
    s1_title: 'Очистка и дедупликация Excel / CSV',
    s1_desc: 'Очистка и нормализация до 1 000 строк по согласованному ключу дублей: готовый UTF-8 BOM CSV, оформленный .xlsx и подробный Change Log.',
    s1_b1: 'Сохраняет кириллицу и ведущие нули (артикулы, индексы, ID)',
    s1_b2: 'Обезвреживает опасные формулы Excel (=, +, -, @)',
    s1_b3: 'Нормализует валюты и помечает каждое пустое обязательное поле',
    s2_tag: 'ОСНОВНАЯ УСЛУГА #2',
    s2_price: '1 400 ₴ / $30',
    s2_title: 'Сбор каталога или базы (до 100 позиций)',
    s2_desc: 'Структурированный каталог товаров или справочник компаний из вашей выгрузки или открытых публичных страниц со ссылкой на источник в каждой строке.',
    s2_b1: 'Только открытые публичные страницы (без обхода авторизации и защит)',
    s2_b2: 'Точный URL источника и дата проверки для каждой записи',
    s2_b3: 'Отсутствующие данные явно помечены — ноль выдуманных контактов',
    s3_tag: 'ВЕБ-ВИДЖЕТ',
    s3_price: '1 800 ₴ / $40',
    s3_title: 'Адаптивный HTML5/JS калькулятор или виджет',
    s3_desc: 'Легкий автономный калькулятор стоимости, форма расчета заказа или промо-виджет для сайта без бэкенда и абонплат.',
    s3_b1: 'Корректно работает на смартфонах и ПК без внешних зависимостей',
    s3_b2: 'Копирование сметы текстом и экспорт в Excel UTF-8 BOM CSV',
    s3_b3: 'Переключатель языков UA / EN / RU + 1 правка включена',
    s_cta: 'Согласовать объем и тест',
    demo_eyebrow: 'ИНТЕРАКТИВНОЕ ДЕМО — РАБОТАЕТ В БРАУЗЕРЕ',
    demo_h2: 'Проверьте очистку таблицы в Excel CSV и Markdown прямо сейчас',
    demo_sub: 'Переключайте синтетические демо-наборы ниже. Экспорт CSV включает UTF-8 BOM и защиту от инъекции формул.',
    demo_p1: 'Тестовая таблица поставщиков (DEMO)',
    demo_p2: 'Проверка формул и нулей (DEMO)',
    demo_strip: 'Очистить символы валют в чистые числа',
    demo_source_h: 'Исходная демо-таблица (кириллица, ведущие нули и валюты)',
    demo_out_h: 'Предпросмотр очищенного результата',
    demo_dl_csv: 'Скачать Excel CSV',
    demo_cp_md: 'Копировать Markdown',
    proofs_eyebrow: 'ПРОВЕРЕННЫЕ ДЕМО-ОБРАЗЦЫ · ОЦЕНИТЕ КАЧЕСТВО ДО СТАРТА',
    proofs_h2: 'Три помеченных демо-файла для проверки формата',
    proofs_sub: 'Все файлы ниже честно помечены как демонстрационные (синтетические или публичные тестовые данные), чтобы вы видели реальный стандарт оформления.',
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
    book_eyebrow: 'БЫСТРЫЙ СТАРТ · СОГЛАСОВАНИЕ ДО ОПЛАТЫ',
    book_h2: 'Пришлите пример файла или короткое ТЗ',
    book_sub: 'Опишите колонки, объем строк или требования к виджету на украинском, английском или русском. Согласуем объем, срок и способ расчета до начала работы.',
    book_btn_email: 'Отправить ТЗ на почту',
    book_btn_kabanchik: 'Заказать на Kabanchik.ua',
    book_btn_useme: 'Оформить через Useme',
    book_btn_copy: 'Скопировать шаблон ТЗ',
    book_pay_note: 'Способ оплаты и условия платформы согласуются заранее до начала выполнения.',
    footer_note: 'Статическое портфолио без трекеров · UA / EN / RU',
    brief_copied: 'Шаблон ТЗ скопирован — вставьте его в Kabanchik, Useme, Telegram или письмо.',
    email_unconfigured: 'Прямая почта добавляется после подтверждения — используйте шаблон ТЗ или выбранную платформу.'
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

  let currentLang = 'ua';
  let currentPreset = 'eu';

  const els = {
    btnEn: document.getElementById('btnLangEn'),
    btnUa: document.getElementById('btnLangUa'),
    btnRu: document.getElementById('btnLangRu'),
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
    ctaKabanchik: document.getElementById('ctaKabanchik'),
    ctaUseme: document.getElementById('ctaUseme'),
    btnCopyBrief: document.getElementById('btnCopyBrief')
  };

  function applyConfigLinks() {
    if (SITE_CONFIG.contactEmail && SITE_CONFIG.contactEmail.includes('@')) {
      els.ctaEmail.href = `mailto:${SITE_CONFIG.contactEmail}?subject=Fixed-Scope%20Task%20Brief`;
      els.ctaEmail.hidden = false;
    } else {
      els.ctaEmail.hidden = true;
    }

    if (SITE_CONFIG.kabanchikProfileUrl && SITE_CONFIG.kabanchikProfileUrl.startsWith('https://')) {
      els.ctaKabanchik.href = SITE_CONFIG.kabanchikProfileUrl;
      els.ctaKabanchik.hidden = false;
    } else {
      els.ctaKabanchik.hidden = true;
    }

    if (SITE_CONFIG.usemeProfileUrl && SITE_CONFIG.usemeProfileUrl.startsWith('https://')) {
      els.ctaUseme.href = SITE_CONFIG.usemeProfileUrl;
      els.ctaUseme.hidden = false;
    } else {
      els.ctaUseme.hidden = true;
    }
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
    currentLang = I18N[lang] ? lang : 'ua';
    document.documentElement.lang = currentLang === 'ua' ? 'uk' : currentLang;
    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const map = { en: els.btnEn, ua: els.btnUa, ru: els.btnRu };
    Object.entries(map).forEach(([k, btn]) => {
      btn.classList.toggle('is-active', k === currentLang);
      btn.setAttribute('aria-pressed', String(k === currentLang));
    });
  }

  els.btnEn.addEventListener('click', () => setLang('en'));
  els.btnUa.addEventListener('click', () => setLang('ua'));
  els.btnRu.addEventListener('click', () => setLang('ru'));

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
      ? 'Тип задачі (Очищення CSV/Excel | Каталог до 100 рядків | HTML5/JS віджет):\nКількість рядків / колонок або посилання:\nБажаний формат (XLSX / CSV / HTML):\nБажаний термін (24–48 год):'
      : (currentLang === 'ru'
        ? 'Тип задачи (Очистка CSV/Excel | Каталог до 100 строк | HTML5/JS виджет):\nКоличество строк / колонок или ссылки:\nНужный формат (XLSX / CSV / HTML):\nЖелаемый срок (24–48 ч):'
        : 'Task type (CSV/Excel Cleanup | 100-Row Sourced Catalog | HTML5/JS Widget):\nRow count / target columns or public URLs:\nRequired format (XLSX / CSV / HTML):\nTarget turnaround (24–48h):');
    try {
      await navigator.clipboard.writeText(template);
      els.contactStatus.textContent = I18N[currentLang].brief_copied;
    } catch {
      els.contactStatus.textContent = I18N[currentLang].email_unconfigured;
    }
  });

  applyConfigLinks();
  setLang('ua');
  renderDemo();
})();

