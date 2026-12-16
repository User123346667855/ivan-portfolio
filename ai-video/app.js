(() => {
  'use strict';

  const HERO_REELS = {
    showreel: {
      src: './assets/media/agency-spec-showreel-30s.mp4',
      poster: './assets/media/agency-spec-showreel-30s-poster.jpg',
      duration: '0:32',
      titleKey: 'q1Title',
      spec: {
        en: '9:16 · 0:32 · -14.0 LUFS · Spec Showreel',
        ua: '9:16 · 0:32 · -14.0 LUFS · Спек-шоуріл'
      }
    },
    ad01: {
      src: './assets/media/ad01-pixar-barrier-story.mp4',
      poster: './assets/media/ad01-pixar-barrier-story-poster.jpg',
      duration: '0:18',
      titleKey: 'q2Title',
      spec: {
        en: '9:16 · 0:18 · -14.6 LUFS · Spec Concept',
        ua: '9:16 · 0:18 · -14.6 LUFS · Спек-концепт'
      }
    },
    reel01: {
      src: './assets/media/reel01-github-ai-tools.mp4',
      poster: './assets/media/reel01-github-ai-tools-poster.jpg',
      duration: '1:04',
      titleKey: 'q3Title',
      spec: {
        en: '9:16 · 1:04 · -14.0 LUFS · Original Editorial',
        ua: '9:16 · 1:04 · -14.0 LUFS · Оригінальна серія'
      }
    }
  };

  const I18N = {
    en: {
      pageTitle: 'Ivan Riazantsev | AI Video & Ad Creative Showreel',
      pageDesc: 'Playable 9:16 AI video ad concepts, code-driven motion reels, and a 2-minute production pipeline walkthrough by Ivan Riazantsev.',
      skip: 'Skip to showreel',
      brandName: 'Ivan Riazantsev',
      backPortfolio: 'Main Portfolio',
      backPortfolioAria: 'Back to main portfolio',
      navCatalog: 'Showreel',
      navWalkthrough: 'Workflow',
      navPipeline: 'Pipeline',
      navContact: 'Contact',
      headerCta: 'Book Test Cut',
      heroTitle: 'AI Video & Ad Creative Showreel',
      heroLead: 'Playable 9:16 performance ad concepts, code-driven motion reels, and a modular AI production workflow built for fast hook testing and broadcast-ready -14 LUFS sound.',
      queueTitle: 'Instant Screening Queue',
      queueHint: 'Click to load on stage',
      q1Title: '30s Agency Spec Showreel (3 Hooks)',
      q1Sub: 'Spec Showreel · Pixar 3D + UGC + Clinical VSL',
      q2Title: 'Pixar 3D Barrier Story: Skincare Spec Ad',
      q2Sub: 'Spec Concept · Character Consistency + Synced SFX',
      q3Title: '4 Free GitHub AI Tools: Kinetic UI Reel',
      q3Sub: 'Original Editorial Series · HyperFrames + GSAP',
      heroPrimaryCta: 'Explore All 8 Works',
      heroSecondaryCta: 'Watch 2-Min Pipeline',
      heroBaseline: '8 playable cuts · 9:16 & 16:9 · -14 LUFS mastered · Spec & original pieces clearly\u00A0labeled',
      catalogTitle: 'Selected Reels & Spec Ads',
      catalogLead: 'Every DTC piece is a self-produced spec concept demonstrating format range; Cinema-v3 episodes are original AI & developer motion reels.',
      filterAll: 'All',
      filterDtc: 'DTC Performance Ads',
      filterReels: 'Dynamic Motion Reels',
      filterWorkflow: 'Workflow Walkthrough',
      fShowreelTitle: '30s Agency Spec Showreel: 3 Direct-Response Angles',
      provSpecShowreel: 'Spec Concept / Self-Produced Pipeline · Meta & TikTok 9:16',
      fShowreelDesc: 'Compiled for performance creative directors who need to see format range in 30 seconds: rapid cuts across Pixar-style 3D character storytelling, POV UGC hook pacing, and clinical B-roll mini-VSL framing.',
      beat1: 'Hook A: 3D Pixar-style dry skin barrier story & hydration shield',
      beat2: 'Hook B: POV morning routine drama targeting $90 pilling creams',
      beat3: 'Hook C: Clinical B-roll VSL stability meter & safe-zone CTA card',
      specFormat: 'Format',
      specAudio: 'Audio Master',
      specTools: 'Tools Used',
      provSpec: 'Spec Concept / Self-Produced Pipeline',
      provEditorial: 'Original AI & Dev Editorial Series',
      provWalkthrough: 'Self-Produced Pipeline Demo · 16:9 Widescreen · Ukrainian Voiceover + English Visuals',
      ad01Title: 'Pixar 3D Barrier Story',
      ad01Desc: 'Consistent 3D character arc from dry-barrier thumb-stop to 72-hour hydration dome, built with Meta safe-zone overlays and beat-synced water & sparkle SFX.',
      ad02Title: 'UGC Drama Hook: Morning Routine',
      ad02Desc: 'Contrarian POV opening calling out pilling $90 creams under SPF, paired with 8-second absorption texture B-roll and sidechain-ducked neural voiceover.',
      ad03Title: 'Clinical B-Roll VSL: Potency Proof',
      ad03Desc: 'Ingredient-truth mini-VSL highlighting UV-blocking amber glass, animated stability bars, and a 3-step routine with swappable JSON hook configs.',
      reel01Title: '4 Free GitHub AI Tools',
      reel01Desc: 'Tactile @rourke-style motion graphics covering Cline, Crawl4AI, Docling, and ComfyUI with Whisper-synced kinetic captions and crisp UI cuts.',
      reel02Title: '4 Local Open-Source Creator Tools',
      reel02Desc: 'Code-rendered motion reel covering Whisper.cpp, Kokoro ONNX TTS, yt-dlp, and LosslessCut with millisecond SFX cues and tight safe-zone typography.',
      reel03Title: '4 Open-Source Backend & API Tools',
      reel03Desc: 'Fast-paced software explainer featuring FastAPI, Hono, Bun, and Bruno through tactile UI cards, digital click SFX, and broadcast-leveled narration.',
      wfTitle: '2-Minute AI Production Workflow Walkthrough',
      wfDesc: 'Inside the actual production system: prompt architecture, character consistency plates, JSON-driven HyperFrames + GSAP timelines for 60-second hook swaps, automated -14 LUFS voice/SFX mixing, and contact-sheet visual QA.',
      pipelineTitle: 'From Creative Brief to Final MP4',
      pipelineLead: 'Repeatable code-assisted workflow built so hook swaps, copy revisions, and bilingual EN/UA renders take minutes instead of full timeline rebuilds.',
      st1Title: 'Hook Matrix & Shot Script',
      st1Desc: 'Break the offer into 3 distinct opening angles (story, contrarian UGC, clinical proof) with exact 2-second thumb-stop pacing.',
      st2Title: 'Visual Consistency Plates',
      st2Desc: 'Generate character sheets, product plates, and AI B-roll with locked lighting, framing, and safe margins before animation begins.',
      st3Title: 'Code-Driven Motion & Safe Zones',
      st3Desc: 'Assemble scenes in HyperFrames + GSAP so headlines, CTAs, and 3–5 opening hooks can be swapped cleanly via config.',
      st4Title: '-14 LUFS Mix & Frame QA',
      st4Desc: 'Master EN/UA voiceover, SFX hits, and sidechain-ducked music to -14 LUFS, then audit contact sheets frame by frame before delivery.',
      trackATitle: 'For In-House Teams & Remote Roles',
      trackADesc: 'Available for full-time or part-time remote AI Video Editor / Performance Creative Producer roles. Fluent English for US/EU DTC accounts, native Ukrainian, disciplined Slack/Discord handoffs, and ready for a paid or scoped test assignment.',
      trackA1: 'Meta Reels, TikTok & YouTube Shorts (9:16 + 4:5 + 16:9)',
      trackA2: 'Separate voice, SFX, and music stems for 1-round revisions',
      trackA3: 'Custom agentic automation for fast weekly creative volume',
      trackBTitle: 'For Performance & Creative Agencies',
      trackBDesc: 'White-label AI video & motion graphics overflow partner. Send a brief or winning static angle and receive clean, editable 9:16 video variants ready for your client ad accounts with zero branding friction.',
      trackB1: 'Rapid hook-variant packs (3–5 opening hooks per body)',
      trackB2: 'Spec-to-production creative prototyping before full shoots',
      trackB3: 'Consistent -14 LUFS loudness and Meta UI safe-zone checks',
      contactTitle: 'Ready to Test a Creative Concept?',
      contactLead: 'Send a product URL, brief, or role description directly. I respond with a concrete format breakdown and turnaround estimate.',
      copyEmail: 'Copy Email',
      copiedEmail: 'Copied',
      backMainBtn: 'Back to Main Portfolio',
      honestyNote: 'Honest provenance: All skincare ads and the 30s agency reel are self-produced spec concepts created to demonstrate pipeline capability. Cinema-v3 reels are original editorial pieces. No third-party client endorsements or paid ROAS figures are claimed.'
    },
    ua: {
      pageTitle: 'Іван Рязанцев | Шоуріл AI-відео та рекламних креативів',
      pageDesc: 'Вертикальні 9:16 AI-креативи для реклами, кодові моушн-рілзи та 2-хвилинний розбір конвеєра відеопродакшну Івана Рязанцева.',
      skip: 'Перейти до шоурілу',
      brandName: 'Іван Рязанцев',
      backPortfolio: 'Головне портфоліо',
      backPortfolioAria: 'Повернутися до головного портфоліо',
      navCatalog: 'Шоуріл',
      navWalkthrough: 'Воркфлоу',
      navPipeline: 'Конвеєр',
      navContact: 'Контакти',
      headerCta: 'Тестовий ролик',
      heroTitle: 'Шоуріл AI-відео та рекламних креативів',
      heroLead: 'Вертикальні 9:16 рекламні концепти, динамічні кодові моушн-рілзи та модульний AI-конвеєр для швидкого тестування хуків зі зведенням звуку -14 LUFS.',
      queueTitle: 'Швидка черга перегляду',
      queueHint: 'Оберіть ролик для сцени',
      q1Title: '30-сек спек-шоуріл: 3 формати хуків',
      q1Sub: 'Спек-шоуріл · Pixar 3D + UGC + Клінічний VSL',
      q2Title: 'Pixar 3D-історія барʼєра: Skincare спек',
      q2Sub: 'Спек-концепт · Консистентність персонажа + SFX',
      q3Title: '4 безкоштовні GitHub AI-інструменти',
      q3Sub: 'Оригінальна серія · HyperFrames + GSAP',
      heroPrimaryCta: 'Усі 8 робіт',
      heroSecondaryCta: 'Конвеєр (2 хв)',
      heroBaseline: '8 відео в плеєрі · 9:16 та 16:9 · -14 LUFS · чесне маркування спек-робіт та авторських\u00A0серій',
      catalogTitle: 'Вибрані рілзи та спек-креативи',
      catalogLead: 'Усі DTC-ролики є власними спек-концептами для демонстрації продакшну; епізоди Cinema-v3 є оригінальною AI та dev-серією без вигаданих клієнтів.',
      filterAll: 'Усі',
      filterDtc: 'DTC Рекламні креативи',
      filterReels: 'Динамічні моушн-рілзи',
      filterWorkflow: 'Розбір конвеєра',
      fShowreelTitle: '30-сек спек-шоуріл: 3 формати direct-response реклами',
      provSpecShowreel: 'Спек-концепт / Власний конвеєр · Meta та TikTok 9:16',
      fShowreelDesc: 'Зібрано для креативних директорів і рекрутерів, щоб оцінити діапазон за 30 секунд: швидка нарізка 3D-історії в стилі Pixar, POV UGC-драми та клінічного B-roll міні-VSL.',
      beat1: 'Хук A: 3D-історія зневодненого барʼєра шкіри та щита зволоження',
      beat2: 'Хук B: POV-драма ранкової рутини проти кремів за $90, що скочуються',
      beat3: 'Хук C: Клінічний B-roll VSL зі шкалою стабільності та safe-zone CTA',
      specFormat: 'Формат',
      specAudio: 'Мастеринг звуку',
      specTools: 'Інструменти',
      provSpec: 'Спек-концепт / Власний конвеєр',
      provEditorial: 'Оригінальна AI та Dev серія',
      provWalkthrough: 'Демонстрація власного конвеєра · 16:9 · Українська озвучка + EN слайди',
      ad01Title: 'Pixar 3D-історія барʼєра шкіри',
      ad01Desc: 'Консистентна 3D-арка персонажа від першого кадру болю до 72-годинного щита зволоження, з безпечними зонами Meta та синхронними SFX.',
      ad02Title: 'POV UGC-драма: Ранкова рутина',
      ad02Desc: 'Контрастний POV-хук проти кремів за $90 під SPF, макро-кадри 8-секундного поглинання гелю та нейро-озвучка з sidechain-дакінгом.',
      ad03Title: 'Клінічний B-Roll VSL: Стабільність формули',
      ad03Desc: 'Міні-VSL про окислення вітаміну C у темному склі, анімована шкала стабільності та 3-кроковий протокол із заміною хуків через JSON.',
      reel01Title: '4 безкоштовні GitHub AI-інструменти',
      reel01Desc: 'Динамічна моушн-графіка в стилі @rourke про Cline, Crawl4AI, Docling і ComfyUI: кінетичні титри за Whisper та чисті UI-переходи.',
      reel02Title: '4 локальні open-source інструменти для кріейторів',
      reel02Desc: 'Кодовий 9:16 рілз про Whisper.cpp, Kokoro ONNX TTS, yt-dlp і LosslessCut із мілісекундними SFX-мітками та чистою safe-zone типографікою.',
      reel03Title: '4 open-source інструменти для Backend та API',
      reel03Desc: 'Швидкий девелоперський шорт про FastAPI, Hono, Bun і Bruno з тактильними UI-картками, цифровими кліками та вирівняним звуком -14 LUFS.',
      wfTitle: '2-хвилинний розбір AI-конвеєра відеопродакшну',
      wfDesc: 'Огляд реальної системи зсередини: архітектура промптів, листи консистентності, JSON-сцени в HyperFrames + GSAP для заміни хуків за хвилини, автоматичний мікс -14 LUFS та QA через контакт-листи.',
      pipelineTitle: 'Від креативного брифу до фінального MP4',
      pipelineLead: 'Повторюваний кодовий воркфлоу, де заміна хуків, тексту або перезбірка під EN/UA займає хвилини без руйнування таймлайну.',
      st1Title: 'Матриця хуків та сценарій',
      st1Desc: 'Розбивка оферу на 3 різні кути входу (3D-історія, контрастний UGC, клінічний доказ) із ритмом перших 2 секунд.',
      st2Title: 'Листи візуальної консистентності',
      st2Desc: 'Генерація референсів персонажа, продукт-плейтів і AI B-roll із фіксованим світлом і безпечними відступами.',
      st3Title: 'Кодовий моушн та Safe Zones',
      st3Desc: 'Збірка сцен у HyperFrames + GSAP, щоб тестувати 3–5 нових хуків на робочому тілі креативу через конфіг.',
      st4Title: 'Зведення -14 LUFS та покадровий QA',
      st4Desc: 'Автоматичний мастеринг EN/UA озвучки, SFX та музики до -14 LUFS і перевірка контакт-листів перед здачею.',
      trackATitle: 'Для продуктових команд та віддаленої роботи',
      trackADesc: 'Відкритий до full-time або part-time позицій AI Video Editor / Performance Creative Producer. Вільна англійська для US/EU ринку, рідна українська, чіткі дедлайни та готовність до тестового завдання.',
      trackA1: 'Meta Reels, TikTok та YouTube Shorts (9:16 + 4:5 + 16:9)',
      trackA2: 'Окремі доріжки голосу, SFX і музики для швидких правок в 1 раунд',
      trackA3: 'Кастомні AI-скіли для стабільного тижневого обсягу креативів',
      trackBTitle: 'Для перформанс- та креативних агенцій',
      trackBDesc: 'White-label партнер із AI-відео та моушн-графіки. Надсилаєте бриф або робочий статичний кут — отримуєте чисті 9:16 відео-варіанти під кабінети клієнтів без зайвого тертя.',
      trackB1: 'Пакети варіацій хуків (3–5 відкриваючих хуків на одне тіло)',
      trackB2: 'Швидке прототипування спек-креативів перед великими зйомками',
      trackB3: 'Стабільна гучність -14 LUFS та перевірка безпечних зон Meta UI',
      contactTitle: 'Готові протестувати креативний концепт?',
      contactLead: 'Надішліть посилання на продукт, бриф або опис вакансії. Відповім із конкретною пропозицією форматів і термінами.',
      copyEmail: 'Скопіювати email',
      copiedEmail: 'Скопійовано',
      backMainBtn: 'До головного портфоліо',
      honestyNote: 'Чесне походження робіт: усі skincare-ролики та 30-секундний агенційний шоуріл є власними спек-концептами для демонстрації конвеєра. Серія Cinema-v3 — оригінальні авторські епізоди. Жодних вигаданих клієнтів чи показників ROAS.'
    }
  };

  let currentLang = 'en';
  let currentHeroKey = 'showreel';

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const total = Math.floor(sec);
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function pauseAllExcept(activeVideo) {
    document.querySelectorAll('.video-el').forEach((v) => {
      if (v !== activeVideo && !v.paused) {
        v.pause();
      }
    });
  }

  function setupPlayer(card) {
    const viewport = card.querySelector('.video-viewport');
    const video = card.querySelector('.video-el');
    const seek = card.querySelector('.seek-bar');
    const timecode = card.querySelector('[data-timecode]');
    const playBtns = card.querySelectorAll('[data-action="play"]');
    const muteBtn = card.querySelector('[data-action="mute"]');
    const fsBtn = card.querySelector('[data-action="fullscreen"]');

    if (!viewport || !video) return;

    const initialDurationText = timecode ? (timecode.textContent.split('/')[1] || '0:00').trim() : '0:00';

    function syncUI() {
      const playing = !video.paused && !video.ended;
      viewport.classList.toggle('is-playing', playing);
      viewport.classList.toggle('is-muted', video.muted || video.volume === 0);

      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      const cur = Number.isFinite(video.currentTime) ? video.currentTime : 0;

      if (seek && dur > 0) {
        seek.value = String((cur / dur) * 100);
      }
      if (timecode) {
        const durLabel = dur > 0 ? formatTime(dur) : initialDurationText;
        timecode.textContent = `${formatTime(cur)} / ${durLabel}`;
      }
    }

    function togglePlay() {
      if (video.paused || video.ended) {
        pauseAllExcept(video);
        const p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } else {
        video.pause();
      }
    }

    playBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlay();
      });
    });

    viewport.addEventListener('click', (e) => {
      if (e.target.closest('.player-bar') || e.target.closest('.center-play')) return;
      togglePlay();
    });

    if (muteBtn) {
      muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        video.muted = !video.muted;
        syncUI();
      });
    }

    if (fsBtn) {
      fsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (video.requestFullscreen) {
          video.requestFullscreen().catch(() => {});
        } else if (typeof video.webkitEnterFullscreen === 'function') {
          video.webkitEnterFullscreen();
        }
      });
    }

    if (seek) {
      seek.addEventListener('click', (e) => e.stopPropagation());
      seek.addEventListener('input', () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          video.currentTime = (Number(seek.value) / 100) * video.duration;
        }
      });
    }

    ['play', 'pause', 'ended', 'timeupdate', 'loadedmetadata', 'volumechange'].forEach((ev) => {
      video.addEventListener(ev, syncUI);
    });

    syncUI();
  }

  function updateHeroStageCopy() {
    const reel = HERO_REELS[currentHeroKey];
    if (!reel) return;
    const dict = I18N[currentLang] || I18N.en;
    const titleEl = document.getElementById('hero-active-title');
    const specEl = document.getElementById('hero-active-spec');
    if (titleEl) titleEl.textContent = dict[reel.titleKey] || '';
    if (specEl) specEl.textContent = reel.spec[currentLang] || reel.spec.en;
  }

  function switchHeroReel(key, autoPlay) {
    const reel = HERO_REELS[key];
    const heroVideo = document.getElementById('hero-video');
    if (!reel || !heroVideo) return;

    currentHeroKey = key;

    document.querySelectorAll('[data-hero-reel]').forEach((btn) => {
      const active = btn.getAttribute('data-hero-reel') === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const isSameSrc = heroVideo.getAttribute('src') === reel.src;
    if (!isSameSrc) {
      heroVideo.pause();
      heroVideo.setAttribute('poster', reel.poster);
      heroVideo.setAttribute('src', reel.src);
      heroVideo.load();
      const tc = heroVideo.closest('[data-player-card]')?.querySelector('[data-timecode]');
      if (tc) tc.textContent = `0:00 / ${reel.duration}`;
      const seek = heroVideo.closest('[data-player-card]')?.querySelector('.seek-bar');
      if (seek) seek.value = '0';
    }

    updateHeroStageCopy();

    if (autoPlay) {
      pauseAllExcept(heroVideo);
      const p = heroVideo.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
  }

  function applyFilter(category) {
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const items = document.querySelectorAll('[data-category]');
    items.forEach((el) => {
      const match = category === 'all' || el.getAttribute('data-category') === category;
      el.hidden = !match;
      if (!match) {
        const v = el.querySelector('.video-el');
        if (v && !v.paused) v.pause();
      }
    });

    const grid = document.getElementById('reel-grid');
    if (grid) {
      const hasVisibleChild = Array.from(grid.children).some((c) => !c.hidden);
      grid.hidden = !hasVisibleChild;
    }
  }

  function applyLanguage(lang, syncUrl) {
    const normalized = lang === 'ua' || lang === 'uk' ? 'ua' : 'en';
    currentLang = normalized;
    const dict = I18N[normalized];

    document.documentElement.lang = normalized === 'ua' ? 'uk' : 'en';
    document.title = dict.pageTitle;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict.pageDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === normalized;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    updateHeroStageCopy();

    if (syncUrl && window.history && typeof window.history.replaceState === 'function') {
      try {
        const url = new URL(window.location.href);
        if (normalized === 'ua') {
          url.searchParams.set('lang', 'ua');
        } else {
          url.searchParams.delete('lang');
        }
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }
  }

  function setupCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    if (!btn) return;
    let timer = null;

    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email') || 'riazantsevivan123@gmail.com';
      const label = btn.querySelector('span');
      const setCopied = () => {
        if (label) label.textContent = I18N[currentLang].copiedEmail;
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
          if (label) label.textContent = I18N[currentLang].copyEmail;
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(setCopied).catch(() => {});
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-player-card]').forEach(setupPlayer);

    document.querySelectorAll('[data-hero-reel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-hero-reel');
        if (key) switchHeroReel(key, true);
      });
    });

    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        if (cat) applyFilter(cat);
      });
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-btn');
        if (lang) applyLanguage(lang, true);
      });
    });

    setupCopyEmail();

    const params = new URLSearchParams(window.location.search);
    const initialLang = (params.get('lang') || 'en').toLowerCase();
    applyLanguage(initialLang === 'ua' || initialLang === 'uk' ? 'ua' : 'en', false);
  });
})();
