(() => {
  'use strict';

  const EMAIL = 'riazantsevivan123@gmail.com';

  const HERO_REELS = {
    reel01: {
      src: './assets/media/reel01-github-ai-tools.mp4',
      poster: './assets/media/reel01-github-ai-tools-poster.jpg',
      duration: '0:41',
      episode: 'Cinema-v5 01',
      titleKey: 'reel01Title',
      loudness: '-14.1 LUFS'
    },
    reel02: {
      src: './assets/media/reel02-local-creator-stack.mp4',
      poster: './assets/media/reel02-local-creator-stack-poster.jpg',
      duration: '0:40',
      episode: 'Cinema-v5 02',
      titleKey: 'reel02Title',
      loudness: '-14.1 LUFS'
    },
    reel03: {
      src: './assets/media/reel03-backend-api-tools.mp4',
      poster: './assets/media/reel03-backend-api-tools-poster.jpg',
      duration: '0:44',
      episode: 'Cinema-v5 03',
      titleKey: 'reel03Title',
      loudness: '-14.1 LUFS'
    }
  };

  const I18N = {
    en: {
      pageTitle: 'Ivan Riazantsev | Short-Form Tech Motion Reels',
      pageDesc: 'Original short-form tech, SaaS, and creator motion reels by Ivan Riazantsev. Screen-native product UI motion, deterministic GSAP choreography, Whisper-synced captions, studio voiceover, and -14.1 LUFS mastering.',
      skip: 'Skip to selected work',
      brandName: 'Ivan Riazantsev',
      backPortfolio: 'Main Portfolio',
      backPortfolioAria: 'Back to main portfolio',
      navLabel: 'Primary',
      navWork: 'Work',
      navCraft: 'Craft',
      navContact: 'Contact',
      languageLabel: 'Language',
      headerCta: 'Discuss a reel',
      heroTitle: 'Short-Form Tech, SaaS & Creator Motion Reels',
      heroLead: 'Code-driven motion for software, AI tools, and creator products. Screen-native product UI motion, terminal demos, Whisper-synced captions, and natural studio voiceover.',
      capabilitiesLabel: 'Production capabilities',
      capability1: 'HyperFrames + GSAP',
      capability2: 'UI + terminal demos',
      capability3: 'Whisper-synced captions',
      capability4: 'Studio voice · -14.1 LUFS',
      heroPrimaryCta: 'Watch the reels',
      heroSecondaryCta: 'Start a project',
      selectorTitle: 'Screening room',
      selectorHint: 'Select a reel',
      reel01Title: '4 Free GitHub AI Tools',
      reel01Short: 'Developer tools · Kinetic UI',
      reel02Title: '4 Local Open-Source Creator Tools',
      reel02Short: 'Creator stack · Local workflows',
      reel03Title: '4 Open-Source Backend & API Tools',
      reel03Short: 'SaaS infrastructure · Product motion',
      heroBaseline: '3 original reels · 9:16 · 30 fps · EN / UA / RU',
      nowScreening: 'Now screening',
      workTitle: 'Three reels. One visual system.',
      workLead: 'Original Cinema-v5 editorials built around useful software, screen-native product UI, precise motion, and natural studio voiceover.',
      workMeta: 'Selected work / 01—03',
      categoryDev: 'Developer tools',
      categoryCreator: 'Creator stack',
      categorySaas: 'SaaS infrastructure',
      provEditorial: 'Original editorial series',
      reel01Desc: 'Cline, Crawl4AI, Docling, and ComfyUI explained through tactile code windows, kinetic captions, and crisp developer-tool UI.',
      reel02Desc: 'Whisper.cpp, Kokoro-82M, yt-dlp, and LosslessCut connected into a local creator workflow with waveform motion and readable product beats.',
      reel03Desc: 'FastAPI, Hono, Bun, and Bruno framed as a sharp product story: build, run, and test APIs through clean UI choreography and voice-led pacing.',
      craftTitle: 'Built frame by frame.',
      craftLead: 'A repeatable motion system for explaining complex products without losing pace, clarity, or personality.',
      craftMeta: 'Script → motion → captions → mix',
      craft1Title: 'Editorial systems',
      craft1Desc: 'Utility-led scripts and shot logic that give every frame a job: orient, demonstrate, prove, or move forward.',
      craft2Title: 'Code-driven motion',
      craft2Desc: 'HyperFrames + deterministic GSAP choreography, tactile screen-native UI and terminal demos, and product-led motion built for clarity.',
      craft3Title: 'Caption sync',
      craft3Desc: 'Whisper-timed kinetic text, deliberate reading beats, and safe-zone typography built for small screens.',
      craft4Title: 'Voice-first mix',
      craft4Desc: 'Natural studio voiceover leads. SFX and music support. -14.1 LUFS mastering keeps the story clear.',
      honestyNote: 'Original editorial productions. Product interfaces shown in the reels are illustrative demo UI, not client endorsements. No fabricated customers or performance claims.',
      contactTitle: 'Have a product worth explaining?',
      contactLead: 'Send the tool, workflow, or idea. I’ll reply with a clear motion direction, format, and next step.',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
      copyFailed: 'Copy failed',
      backMainBtn: 'Back to Main Portfolio',
      footerNote: 'Short-form tech motion · EN / UA / RU · Available for product and creator-tool storytelling.',
      play: 'Play',
      pause: 'Pause',
      playPause: 'Play or pause',
      mute: 'Mute',
      unmute: 'Unmute',
      fullscreen: 'Fullscreen',
      seek: 'Seek',
      playerError: 'This reel could not be loaded. Please try again.'
    },
    ua: {
      pageTitle: 'Іван Рязанцев | Короткі tech-моушн-рілзи',
      pageDesc: 'Оригінальні короткі tech-, SaaS- і creator-моушн-рілзи Івана Рязанцева. Нативний продуктовий UI-моушн, детермінована GSAP-хореографія, титри за Whisper, студійна озвучка та мастеринг -14.1 LUFS.',
      skip: 'Перейти до вибраних робіт',
      brandName: 'Іван Рязанцев',
      backPortfolio: 'Головне портфоліо',
      backPortfolioAria: 'Повернутися до головного портфоліо',
      navLabel: 'Основна навігація',
      navWork: 'Роботи',
      navCraft: 'Підхід',
      navContact: 'Контакти',
      languageLabel: 'Мова',
      headerCta: 'Обговорити рілз',
      heroTitle: 'Короткі моушн-рілзи про tech, SaaS і creator-інструменти',
      heroLead: 'Кодова моушн-графіка для софту, AI-інструментів і продуктів для авторів. Нативний продуктовий UI-моушн, термінальні демо, титри за Whisper і природна студійна озвучка.',
      capabilitiesLabel: 'Можливості продакшну',
      capability1: 'HyperFrames + GSAP',
      capability2: 'UI + термінальні демо',
      capability3: 'Титри за Whisper',
      capability4: 'Студійний голос · -14.1 LUFS',
      heroPrimaryCta: 'Дивитися рілзи',
      heroSecondaryCta: 'Почати проєкт',
      selectorTitle: 'Кімната перегляду',
      selectorHint: 'Оберіть рілз',
      reel01Title: '4 безкоштовні GitHub AI-інструменти',
      reel01Short: 'Developer-інструменти · кінетичний UI',
      reel02Title: '4 локальні open-source інструменти для авторів',
      reel02Short: 'Creator stack · локальні процеси',
      reel03Title: '4 open-source інструменти для Backend та API',
      reel03Short: 'SaaS-інфраструктура · продуктовий моушн',
      heroBaseline: '3 оригінальні рілзи · 9:16 · 30 fps · EN / UA / RU',
      nowScreening: 'Зараз на екрані',
      workTitle: 'Три рілзи. Одна візуальна система.',
      workLead: 'Оригінальні редакційні серії Cinema-v5 про корисний софт, нативний продуктовий UI-моушн, точний моушн і природну студійну озвучку.',
      workMeta: 'Вибрані роботи / 01—03',
      categoryDev: 'Developer-інструменти',
      categoryCreator: 'Creator stack',
      categorySaas: 'SaaS-інфраструктура',
      provEditorial: 'Оригінальна редакційна серія',
      reel01Desc: 'Cline, Crawl4AI, Docling і ComfyUI — через тактильні кодові вікна, кінетичні титри та чистий developer-інтерфейс.',
      reel02Desc: 'Whisper.cpp, Kokoro-82M, yt-dlp і LosslessCut в одному локальному creator-процесі: рух хвиль, зрозумілі продуктові біти.',
      reel03Desc: 'FastAPI, Hono, Bun і Bruno в чіткій продуктовій історії: створення, запуск і тестування API через UI-хореографію та голосовий темп.',
      craftTitle: 'Зібрано покадрово.',
      craftLead: 'Повторювана моушн-система для пояснення складних продуктів без втрати темпу, ясності й характеру.',
      craftMeta: 'Сценарій → моушн → титри → мікс',
      craft1Title: 'Редакційна система',
      craft1Desc: 'Сценарій і логіка кадрів, де кожен має задачу: орієнтувати, демонструвати, доводити або рухати історію далі.',
      craft2Title: 'Кодовий моушн',
      craft2Desc: 'Таймлайни HyperFrames + детермінована GSAP-хореографія, тактильний нативний продуктовий UI, термінальні демо та продуктовий моушн для ясності.',
      craft3Title: 'Синхронні титри',
      craft3Desc: 'Кінетичний текст за таймінгом Whisper, вимірювані паузи для читання й типографіка в безпечних зонах.',
      craft4Title: 'Voice-first мікс',
      craft4Desc: 'Природна студійна озвучка веде історію. SFX і музика підтримують. Мастеринг -14.1 LUFS тримає звук зрозумілим.',
      honestyNote: 'Оригінальні редакційні роботи. Інтерфейси продуктів у рілзах — ілюстративні демо UI, а не підтвердження співпраці з клієнтами. Жодних вигаданих клієнтів або показників.',
      contactTitle: 'Є продукт, який варто пояснити?',
      contactLead: 'Надішліть інструмент, процес чи ідею. Відповім із чітким моушн-напрямом, форматом і наступним кроком.',
      copyEmail: 'Скопіювати email',
      copiedEmail: 'Скопійовано',
      copyFailed: 'Не вдалося скопіювати',
      backMainBtn: 'До головного портфоліо',
      footerNote: 'Короткі tech-моушн-рілзи · EN / UA / RU · для продуктів і creator-інструментів.',
      play: 'Дивитися',
      pause: 'Пауза',
      playPause: 'Відтворити або поставити на паузу',
      mute: 'Вимкнути звук',
      unmute: 'Увімкнути звук',
      fullscreen: 'На весь екран',
      seek: 'Перемотати',
      playerError: 'Не вдалося завантажити рілз. Спробуйте ще раз.'
    },
    ru: {
      pageTitle: 'Иван Рязанцев | Короткие tech-моушн-рилзы',
      pageDesc: 'Оригинальные короткие tech-, SaaS- и creator-моушн-рилзы Ивана Рязанцева. Кодовый UI, терминальные и продуктовые истории с субтитрами по Whisper и естественной студийной озвучкой.',
      skip: 'Перейти к избранным работам',
      brandName: 'Иван Рязанцев',
      backPortfolio: 'Главное портфолио',
      backPortfolioAria: 'Вернуться в главное портфолио',
      navLabel: 'Основная навигация',
      navWork: 'Работы',
      navCraft: 'Подход',
      navContact: 'Контакты',
      languageLabel: 'Язык',
      headerCta: 'Обсудить рилз',
      heroTitle: 'Короткие моушн-рилзы про tech, SaaS и creator-инструменты',
      heroLead: 'Кодовая моушн-графика для софта, AI-инструментов и продуктов для авторов. Нативный продуктовый UI-моушн, терминальные демо, субтитры по Whisper и естественная студийная озвучка.',
      capabilitiesLabel: 'Возможности продакшена',
      capability1: 'HyperFrames + GSAP',
      capability2: 'UI + терминальные демо',
      capability3: 'Субтитры по Whisper',
      capability4: 'Студийный голос · -14.1 LUFS',
      heroPrimaryCta: 'Смотреть рилзы',
      heroSecondaryCta: 'Начать проект',
      selectorTitle: 'Комната просмотра',
      selectorHint: 'Выберите рилз',
      reel01Title: '4 бесплатных GitHub AI-инструмента',
      reel01Short: 'Developer-инструменты · кинетический UI',
      reel02Title: '4 локальных open-source инструмента для авторов',
      reel02Short: 'Creator stack · локальные процессы',
      reel03Title: '4 open-source инструмента для Backend и API',
      reel03Short: 'SaaS-инфраструктура · продуктовый моушн',
      heroBaseline: '3 оригинальных рилза · 9:16 · 30 fps · EN / UA / RU',
      nowScreening: 'Сейчас на экране',
      workTitle: 'Три рилза. Одна визуальная система.',
      workLead: 'Оригинальные редакционные серии Cinema-v5 о полезном софте, нативном продуктовом UI-моушне, точном моушне и естественной студийной озвучке.',
      workMeta: 'Избранные работы / 01—03',
      categoryDev: 'Developer-инструменты',
      categoryCreator: 'Creator stack',
      categorySaas: 'SaaS-инфраструктура',
      provEditorial: 'Оригинальная редакционная серия',
      reel01Desc: 'Cline, Crawl4AI, Docling и ComfyUI — через тактильные кодовые окна, кинетические субтитры и чистый developer-интерфейс.',
      reel02Desc: 'Whisper.cpp, Kokoro-82M, yt-dlp и LosslessCut в одном локальном creator-процессе: движение волн и читабельные продуктовые блоки.',
      reel03Desc: 'FastAPI, Hono, Bun и Bruno в четкой продуктовой истории: создание, запуск и тестирование API через UI-хореографию и голосовой темп.',
      craftTitle: 'Собрано покадрово.',
      craftLead: 'Повторяемая моушн-система для объяснения сложных продуктов без потери темпа, ясности и характера.',
      craftMeta: 'Сценарий → моушн → субтитры → микс',
      craft1Title: 'Редакционная система',
      craft1Desc: 'Сценарий и логика кадров, где у каждого есть задача: ориентировать, демонстрировать, доказывать или двигать историю дальше.',
      craft2Title: 'Кодовый моушн',
      craft2Desc: 'Таймлайны HyperFrames + детерминированная GSAP-хореография, тактильный нативный продуктовый UI, терминальные демо и продуктовый моушн для ясности.',
      craft3Title: 'Синхронные субтитры',
      craft3Desc: 'Кинетический текст по таймингу Whisper, выверенные паузы для чтения и типографика в безопасных зонах.',
      craft4Title: 'Voice-first микс',
      craft4Desc: 'Естественная студийная озвучка ведет историю. SFX и музыка поддерживают. Мастеринг -14.1 LUFS держит звук понятным.',
      honestyNote: 'Оригинальные редакционные работы. Интерфейсы продуктов в рилзах — иллюстративные демо UI, а не подтверждение сотрудничества с клиентами. Никаких выдуманных клиентов или показателей.',
      contactTitle: 'Есть продукт, который стоит объяснить?',
      contactLead: 'Пришлите инструмент, процесс или идею. Отвечу с четким моушн-направлением, форматом и следующим шагом.',
      copyEmail: 'Скопировать email',
      copiedEmail: 'Скопировано',
      copyFailed: 'Не удалось скопировать',
      backMainBtn: 'В главное портфолио',
      footerNote: 'Короткие tech-моушн-рилзы · EN / UA / RU · для продуктов и creator-инструментов.',
      play: 'Смотреть',
      pause: 'Пауза',
      playPause: 'Воспроизвести или поставить на паузу',
      mute: 'Выключить звук',
      unmute: 'Включить звук',
      fullscreen: 'На весь экран',
      seek: 'Перемотать',
      playerError: 'Не удалось загрузить рилз. Попробуйте еще раз.'
    }
  };

  let currentLang = 'en';
  let currentHeroKey = 'reel01';

  function formatTime(seconds, round = false) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const total = round ? Math.round(seconds) : Math.floor(seconds);
    const minutes = Math.floor(total / 60);
    return `${minutes}:${String(total % 60).padStart(2, '0')}`;
  }

  function pauseAllExcept(activeVideo) {
    document.querySelectorAll('.video-el').forEach((video) => {
      if (video !== activeVideo && !video.paused) video.pause();
    });
  }

  function updatePlayerLabels(card) {
    const video = card.querySelector('.video-el');
    if (!video) return;

    const dict = I18N[currentLang];
    const titleKey = video.dataset.playerTitleKey;
    const title = dict[titleKey] || video.getAttribute('aria-label') || '';
    const playing = !video.paused && !video.ended;
    const muted = video.muted || video.volume === 0;
    const centerPlay = card.querySelector('.center-play');
    const playButton = card.querySelector('.ctrl-btn[data-action="play"]');
    const muteButton = card.querySelector('.ctrl-btn[data-action="mute"]');
    const fullscreenButton = card.querySelector('.ctrl-btn[data-action="fullscreen"]');
    const seek = card.querySelector('.seek-bar');

    video.setAttribute('aria-label', title);
    if (centerPlay) centerPlay.setAttribute('aria-label', `${playing ? dict.pause : dict.play}: ${title}`);
    if (playButton) playButton.setAttribute('aria-label', `${dict.playPause}: ${title}`);
    if (muteButton) {
      muteButton.setAttribute('aria-label', `${muted ? dict.unmute : dict.mute}: ${title}`);
      muteButton.setAttribute('aria-pressed', String(muted));
    }
    if (fullscreenButton) fullscreenButton.setAttribute('aria-label', `${dict.fullscreen}: ${title}`);
    if (seek) {
      seek.setAttribute('aria-label', `${dict.seek}: ${title}`);
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
      seek.setAttribute('aria-valuetext', `${formatTime(current)} / ${formatTime(duration, true)}`);
    }
  }

  function showPlayerError(card) {
    const viewport = card.querySelector('.video-viewport');
    if (!viewport || viewport.querySelector('.player-error')) return;
    const message = document.createElement('p');
    message.className = 'player-error';
    message.setAttribute('role', 'status');
    message.textContent = I18N[currentLang].playerError;
    viewport.append(message);
  }

  function setupPlayer(card) {
    const viewport = card.querySelector('.video-viewport');
    const video = card.querySelector('.video-el');
    const seek = card.querySelector('.seek-bar');
    const timecode = card.querySelector('[data-timecode]');
    const playButtons = card.querySelectorAll('[data-action="play"]');
    const muteButton = card.querySelector('[data-action="mute"]');
    const fullscreenButton = card.querySelector('[data-action="fullscreen"]');

    if (!viewport || !video) return;

    function syncUI() {
      const playing = !video.paused && !video.ended;
      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const current = Number.isFinite(video.currentTime) ? video.currentTime : 0;
      const progress = duration > 0 ? (current / duration) * 100 : 0;

      viewport.classList.toggle('is-playing', playing);
      viewport.classList.toggle('is-muted', video.muted || video.volume === 0);
      if (seek) {
        seek.value = String(Math.round(progress * 10));
        seek.style.setProperty('--progress', `${progress}%`);
      }
      const cardKey = card.dataset.playerCard;
      const fallbackDur = cardKey === 'hero' ? HERO_REELS[currentHeroKey]?.duration : HERO_REELS[cardKey]?.duration;
      if (timecode) timecode.textContent = `${formatTime(current)} / ${duration > 0 ? formatTime(duration, true) : (fallbackDur || '0:00')}`;
      updatePlayerLabels(card);
    }

    function togglePlay() {
      if (video.paused || video.ended) {
        pauseAllExcept(video);
        const result = video.play();
        if (result && typeof result.catch === 'function') result.catch(() => {});
      } else {
        video.pause();
      }
    }

    playButtons.forEach((button) => {
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        togglePlay();
      });
    });

    video.addEventListener('click', (event) => {
      event.stopPropagation();
      togglePlay();
    });

    if (muteButton) {
      muteButton.addEventListener('click', (event) => {
        event.stopPropagation();
        video.muted = !video.muted;
        syncUI();
      });
    }

    if (fullscreenButton) {
      fullscreenButton.addEventListener('click', async (event) => {
        event.stopPropagation();
        try {
          if (document.fullscreenElement) {
            await document.exitFullscreen();
          } else if (viewport.requestFullscreen) {
            await viewport.requestFullscreen();
          } else if (typeof video.webkitEnterFullscreen === 'function') {
            video.webkitEnterFullscreen();
          }
        } catch (_) {}
      });
    }

    if (seek) {
      seek.addEventListener('click', (event) => event.stopPropagation());
      seek.addEventListener('input', () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = (Number(seek.value) / 1000) * video.duration;
          syncUI();
        }
      });
    }

    ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'durationchange', 'volumechange', 'emptied'].forEach((eventName) => {
      video.addEventListener(eventName, syncUI);
    });

    video.addEventListener('error', () => showPlayerError(card));
    video.addEventListener('loadeddata', () => {
      const error = viewport.querySelector('.player-error');
      if (error) error.remove();
    });

    syncUI();
  }

  function updateHeroStageCopy() {
    const reel = HERO_REELS[currentHeroKey];
    if (!reel) return;
    const dict = I18N[currentLang];
    const title = document.getElementById('hero-active-title');
    const spec = document.getElementById('hero-active-spec');
    const episode = document.getElementById('hero-episode');
    if (title) title.textContent = dict[reel.titleKey];
    if (spec) spec.textContent = `9:16 · ${reel.duration} · ${reel.loudness} · ${dict.provEditorial}`;
    if (episode) episode.textContent = reel.episode;
  }

  function switchHeroReel(key, autoPlay) {
    const reel = HERO_REELS[key];
    const heroVideo = document.getElementById('hero-video');
    const heroCard = heroVideo ? heroVideo.closest('[data-player-card]') : null;
    if (!reel || !heroVideo || !heroCard) return;

    currentHeroKey = key;
    document.querySelectorAll('[data-hero-reel]').forEach((button) => {
      const active = button.dataset.heroReel === key;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    if (heroVideo.getAttribute('src') !== reel.src) {
      heroVideo.pause();
      heroVideo.poster = reel.poster;
      heroVideo.src = reel.src;
      heroVideo.dataset.playerTitleKey = reel.titleKey;
      heroVideo.load();
      const timecode = heroCard.querySelector('[data-timecode]');
      const seek = heroCard.querySelector('.seek-bar');
      if (timecode) timecode.textContent = `0:00 / ${reel.duration}`;
      if (seek) {
        seek.value = '0';
        seek.style.setProperty('--progress', '0%');
      }
    }

    updateHeroStageCopy();
    updatePlayerLabels(heroCard);

    if (autoPlay) {
      pauseAllExcept(heroVideo);
      const result = heroVideo.play();
      if (result && typeof result.catch === 'function') result.catch(() => {});
    }
  }

  function applyLanguage(language, syncUrl) {
    const normalized = language === 'ua' || language === 'uk' ? 'ua' : (language === 'ru' ? 'ru' : 'en');
    currentLang = normalized;
    const dict = I18N[normalized];

    document.documentElement.lang = normalized === 'ua' ? 'uk' : normalized;
    document.title = dict.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', dict.pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (dict[key] !== undefined) element.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
      const key = element.dataset.i18nAria;
      if (dict[key] !== undefined) element.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-lang-btn]').forEach((button) => {
      const active = button.dataset.langBtn === normalized;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-player-card]').forEach(updatePlayerLabels);
    document.querySelectorAll('.player-error').forEach((message) => {
      message.textContent = dict.playerError;
    });
    updateHeroStageCopy();

    if (syncUrl && window.history && typeof window.history.replaceState === 'function') {
      try {
        const url = new URL(window.location.href);
        if (normalized === 'en') url.searchParams.delete('lang');
        else url.searchParams.set('lang', normalized);
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }
  }

  function fallbackCopy(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (_) {}
    field.remove();
    return copied;
  }

  function setupCopyEmail() {
    const button = document.getElementById('copy-email-btn');
    const status = document.getElementById('copy-status');
    if (!button) return;
    let resetTimer = null;

    button.addEventListener('click', async () => {
      const label = button.querySelector('span');
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await Promise.race([
            navigator.clipboard.writeText(EMAIL),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Clipboard timeout')), 800))
          ]);
          copied = true;
        } catch (_) {}
      }
      if (!copied) copied = fallbackCopy(EMAIL);

      const dict = I18N[currentLang];
      const message = copied ? dict.copiedEmail : dict.copyFailed;
      if (label) label.textContent = message;
      if (status) status.textContent = message;
      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        if (label) label.textContent = I18N[currentLang].copyEmail;
        if (status) status.textContent = '';
      }, 2200);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-player-card]').forEach(setupPlayer);

    document.querySelectorAll('[data-hero-reel]').forEach((button) => {
      button.addEventListener('click', () => {
        const key = button.dataset.heroReel;
        if (key) switchHeroReel(key, true);
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach((button) => {
      button.addEventListener('click', () => {
        const language = button.dataset.langBtn;
        if (language) applyLanguage(language, true);
      });
    });

    setupCopyEmail();
    const params = new URLSearchParams(window.location.search);
    applyLanguage(params.get('lang') || 'en', false);
  });
})();
