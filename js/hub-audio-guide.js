/**
 * الدليل الصوتي المحوكم لنايوش هوب
 * أيقونة مستقلة في الهيرو · فصحى/لهجات · إنجليزي · أوردو · سرعة · تشغيل/إيقاف/إيقاف مؤقت
 */
(() => {
  'use strict';

  if (window.__hubAudioGuideMounted) return;

  const ASSET_PREFIX = (() => {
    const path = (window.location.pathname || '').replace(/\\/g, '/');
    return path.includes('/systems/') ? '../' : '';
  })();

  const STORAGE_KEY = 'naiosh_hub_audio_guide_prefs_v1';

  const LANGS = [
    { id: 'ar-fusha', label: 'العربية الفصحى', locale: 'ar-SA', group: 'ar' },
    { id: 'ar-eg', label: 'لهجة مصرية', locale: 'ar-EG', group: 'ar' },
    { id: 'ar-sa', label: 'لهجة سعودية / خليجية', locale: 'ar-SA', group: 'ar' },
    { id: 'ar-ae', label: 'لهجة إماراتية', locale: 'ar-AE', group: 'ar' },
    { id: 'ar-iq', label: 'لهجة عراقية', locale: 'ar-IQ', group: 'ar' },
    { id: 'ar-sy', label: 'لهجة شامية', locale: 'ar-SY', group: 'ar' },
    { id: 'ar-jo', label: 'لهجة أردنية', locale: 'ar-JO', group: 'ar' },
    { id: 'ar-ma', label: 'لهجة مغاربية', locale: 'ar-MA', group: 'ar' },
    { id: 'en', label: 'English', locale: 'en-US', group: 'en' },
    { id: 'ur', label: 'اردو (Urdu)', locale: 'ur-PK', group: 'ur' },
  ];

  const SPEED_MIN = 0.6;
  const SPEED_MAX = 1.6;
  const SPEED_STEP = 0.1;

  const readPrefs = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {};
    } catch {
      return {};
    }
  };

  const writePrefs = (prefs) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* ignore */
    }
  };

  const ensureCss = () => {
    if (document.querySelector('link[data-hub-audio-css]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${ASSET_PREFIX}css/hub-audio-guide.css?v=3`;
    link.setAttribute('data-hub-audio-css', '1');
    document.head.appendChild(link);
  };

  const ensureScripts = () =>
    new Promise((resolve) => {
      if (window.HubAudioGuideScripts) {
        resolve();
        return;
      }
      const existing = document.querySelector('script[data-hub-audio-scripts]');
      if (existing) {
        existing.addEventListener('load', () => resolve());
        existing.addEventListener('error', () => resolve());
        return;
      }
      const s = document.createElement('script');
      s.src = `${ASSET_PREFIX}js/hub-audio-guide-scripts.js?v=1`;
      s.async = true;
      s.setAttribute('data-hub-audio-scripts', '1');
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });

  /** وحدة صوت نايوش: تشغّل التسجيل بصوته إن وُجد، وإلا يبقى نطق المتصفح */
  const ensureVoiceEngine = () =>
    new Promise((resolve) => {
      if (window.NaioshVoice) {
        resolve();
        return;
      }
      const s = document.createElement('script');
      s.src = `${ASSET_PREFIX}naiosh-voice/naiosh-voice-engine.js?v=1`;
      s.onload = () => resolve();
      s.onerror = () => resolve();
      document.head.appendChild(s);
    });

  const langMeta = (id) => LANGS.find((l) => l.id === id) || LANGS[0];

  const FEMALE_HINTS =
    /female|woman|girl|أنثى|انثى|حور|هدى|هدي|سلمى|سلمي|ليلى|ليلي|نورا|هبة|فاطمة|فاطمه|عائشة|عايشة|zira|susan|samantha|karen|moira|tessa|fiona|victoria|hazel|heather|anna|allison|ava|emma|sara|sarah|layla|salma|hoda|heba|nora|laila/i;
  const MALE_HINTS =
    /male|man|boy|ذكر|رجل|ماجد|نايف|طارق|عمر|أحمد|احمد|محمود|يوسف|mark|david|daniel|thomas|alex|james|george|fred|bruce|ravi|maged|naayf|tariq|omar|ahmed|yousef|youssef/i;

  const guessGender = (voice) => {
    const name = String(voice?.name || voice?.voiceURI || '');
    if (FEMALE_HINTS.test(name)) return 'female';
    if (MALE_HINTS.test(name)) return 'male';
    return '';
  };

  const voicesForLocale = (locale) => {
    const voices = window.speechSynthesis?.getVoices?.() || [];
    if (!voices.length) return [];
    const primary = String(locale || '').toLowerCase();
    const prefix = primary.split('-')[0];
    const exact = voices.filter((v) => String(v.lang || '').toLowerCase() === primary);
    const regional = voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(prefix + '-'));
    const langOnly = voices.filter((v) => String(v.lang || '').toLowerCase().startsWith(prefix));
    const seen = new Set();
    return [...exact, ...regional, ...langOnly].filter((v) => {
      const key = `${v.name}|${v.lang}|${v.voiceURI}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  const pickVoice = (locale, gender = 'female') => {
    const list = voicesForLocale(locale);
    if (!list.length) return null;
    const want = gender === 'male' ? 'male' : 'female';
    const matched = list.find((v) => guessGender(v) === want);
    if (matched) return matched;
    // إن لم يتوفر صوت مطابق للجنس — اختر أول صوت للغة، مع تعديل النبرة لاحقًا
    return list[0] || null;
  };

  const pitchForGender = (gender) => (gender === 'male' ? 0.85 : 1.12);

  const chunkText = (text, max = 180) => {
    const clean = String(text || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];
    const parts = clean.split(/(?<=[.!?؟۔。])\s+/);
    const chunks = [];
    let buf = '';
    parts.forEach((p) => {
      if ((buf + ' ' + p).trim().length <= max) {
        buf = (buf + ' ' + p).trim();
      } else {
        if (buf) chunks.push(buf);
        if (p.length <= max) buf = p;
        else {
          for (let i = 0; i < p.length; i += max) chunks.push(p.slice(i, i + max));
          buf = '';
        }
      }
    });
    if (buf) chunks.push(buf);
    return chunks;
  };

  const init = async () => {
    if (window.__hubAudioGuideMounted || document.querySelector('[data-hub-audio-root]')) return;
    window.__hubAudioGuideMounted = true;
    ensureCss();
    await Promise.all([ensureScripts(), ensureVoiceEngine()]);

    const prefs = readPrefs();
    let lang = prefs.lang || 'ar-fusha';
    let gender = prefs.gender === 'male' ? 'male' : 'female';
    let rate = Number(prefs.rate);
    if (!Number.isFinite(rate) || rate < SPEED_MIN || rate > SPEED_MAX) rate = 1;
    let open = false;
    let state = 'idle'; // idle | playing | paused
    let queue = [];
    let queueIndex = 0;
    let currentUtter = null;

    const root = document.createElement('div');
    root.setAttribute('data-hub-audio-root', '1');
    root.innerHTML = `
      <div class="hub-audio-panel" data-hub-audio-panel hidden>
        <div class="hub-audio-panel-head">
          <div>
            <h3><i class="fas fa-headset"></i> الدليل الصوتي المحوكم</h3>
            <p>فصحى · لهجات · English · اردو · صوت ذكر/أنثى · سرعة · تشغيل</p>
          </div>
          <button type="button" class="hub-audio-close" data-hub-audio-close aria-label="إغلاق"><i class="fas fa-xmark"></i></button>
        </div>
        <div class="hub-audio-grid">
          <div class="hub-audio-field hub-audio-gender-field" data-hub-audio-gender-wrap>
            <label>صوت العربية</label>
            <button type="button" class="hub-audio-gender-toggle" data-hub-audio-gender aria-pressed="false" title="تبديل صوت ذكر / أنثى">
              <i class="fas fa-venus" aria-hidden="true"></i>
              <span data-hub-audio-gender-label>صوت أنثى</span>
            </button>
          </div>
          <div class="hub-audio-field">
            <label for="hub-audio-lang">اللغة / اللهجة</label>
            <select id="hub-audio-lang" data-hub-audio-lang>
              <optgroup label="العربية">
                ${LANGS.filter((l) => l.group === 'ar')
                  .map((l) => `<option value="${l.id}">${l.label}</option>`)
                  .join('')}
              </optgroup>
              <optgroup label="International">
                ${LANGS.filter((l) => l.group !== 'ar')
                  .map((l) => `<option value="${l.id}">${l.label}</option>`)
                  .join('')}
              </optgroup>
            </select>
          </div>
          <div class="hub-audio-field">
            <div class="hub-audio-speed-row">
              <label for="hub-audio-rate">سرعة الصوت</label>
              <span data-hub-audio-rate-label>1.0×</span>
            </div>
            <input id="hub-audio-rate" data-hub-audio-rate type="range" min="${SPEED_MIN}" max="${SPEED_MAX}" step="${SPEED_STEP}" value="1" />
          </div>
          <div class="hub-audio-controls" role="group" aria-label="تحكم التشغيل">
            <button type="button" class="is-play" data-hub-audio-play><i class="fas fa-play"></i> تشغيل</button>
            <button type="button" class="is-pause" data-hub-audio-pause><i class="fas fa-pause"></i> إيقاف مؤقت</button>
            <button type="button" class="is-stop" data-hub-audio-stop><i class="fas fa-stop"></i> إيقاف</button>
          </div>
          <div class="hub-audio-controls hub-audio-controls--nav" role="group" aria-label="تنقل">
            <button type="button" class="is-prev" data-hub-audio-prev-step><i class="fas fa-backward-step"></i> خطوة للخلف</button>
            <button type="button" class="is-top" data-hub-audio-to-top><i class="fas fa-arrow-up"></i> للأعلى</button>
            <button type="button" class="is-back" data-hub-page-back><i class="fas fa-arrow-right"></i> رجوع صفحة</button>
          </div>
        </div>
        <div class="hub-audio-status" data-hub-audio-status>جاهز لقراءة الصفحة الحالية والأنظمة التابعة.</div>
        <div class="hub-audio-badge"><i class="fas fa-shield-halved"></i> محوكم · يظهر في كل صفحات هوب والأنظمة</div>
        <div class="hub-audio-preview" data-hub-audio-preview></div>
      </div>
      <div class="hub-audio-dock" data-hub-audio-dock aria-label="أدوات الدليل الصوتي والتنقل">
        <button type="button" class="hub-audio-fab" data-hub-audio-fab aria-label="الدليل الصوتي" title="الدليل الصوتي — تشغيل">
          <i class="fas fa-headphones"></i>
          <span class="hub-audio-fab-label">دليل صوتي</span>
        </button>
        <button type="button" class="hub-audio-dock-btn is-gender" data-hub-audio-gender title="تبديل صوت ذكر / أنثى" aria-label="تبديل صوت ذكر / أنثى">
          <i class="fas fa-venus" data-hub-audio-gender-icon aria-hidden="true"></i>
        </button>
        <button type="button" class="hub-audio-dock-btn is-prev" data-hub-audio-prev-step title="رجوع خطوة في الدليل" aria-label="رجوع خطوة في الدليل">
          <i class="fas fa-backward-step"></i>
        </button>
        <button type="button" class="hub-audio-dock-btn is-back" data-hub-page-back title="رجوع للصفحة السابقة" aria-label="رجوع للصفحة السابقة">
          <i class="fas fa-arrow-right"></i>
        </button>
        <button type="button" class="hub-audio-dock-btn is-top" data-hub-audio-to-top title="الرجوع لأعلى الصفحة" aria-label="الرجوع لأعلى الصفحة">
          <i class="fas fa-arrow-up"></i>
        </button>
      </div>
    `;
    document.body.appendChild(root);

    const panel = root.querySelector('[data-hub-audio-panel]');
    const fab = root.querySelector('[data-hub-audio-fab]');
    const langSelect = root.querySelector('[data-hub-audio-lang]');
    const rateInput = root.querySelector('[data-hub-audio-rate]');
    const rateLabel = root.querySelector('[data-hub-audio-rate-label]');
    const statusEl = root.querySelector('[data-hub-audio-status]');
    const previewEl = root.querySelector('[data-hub-audio-preview]');

    langSelect.value = lang;
    rateInput.value = String(rate);
    rateLabel.textContent = `${rate.toFixed(1)}×`;

    const setStatus = (msg) => {
      if (statusEl) statusEl.textContent = msg;
    };

    const isArabicLang = () => String(lang || '').startsWith('ar');

    const syncGenderUi = () => {
      const female = gender !== 'male';
      const label = female ? 'صوت أنثى' : 'صوت ذكر';
      const icon = female ? 'fas fa-venus' : 'fas fa-mars';
      root.querySelectorAll('[data-hub-audio-gender]').forEach((btn) => {
        btn.classList.toggle('is-male', !female);
        btn.classList.toggle('is-female', female);
        btn.setAttribute('aria-pressed', String(!female));
        btn.title = female ? 'التبديل إلى صوت ذكر' : 'التبديل إلى صوت أنثى';
        const iconEl = btn.querySelector('i');
        if (iconEl) iconEl.className = icon;
      });
      root.querySelectorAll('[data-hub-audio-gender-label]').forEach((el) => {
        el.textContent = label;
      });
      const wrap = root.querySelector('[data-hub-audio-gender-wrap]');
      if (wrap) wrap.hidden = !isArabicLang();
      root.querySelectorAll('.hub-audio-dock-btn.is-gender').forEach((btn) => {
        btn.hidden = !isArabicLang();
      });
    };

    const setPlayingUi = (playing) => {
      fab.classList.toggle('is-playing', playing);
      root.querySelector('[data-hub-audio-dock]')?.classList.toggle('is-playing', playing);
      document.querySelectorAll('[data-hub-audio-hero]').forEach((el) => el.classList.toggle('is-playing', playing));
    };

    const buildScript = () => {
      const governed = window.HubAudioGuideScripts?.resolveScript?.(lang) || '';
      const live = window.HubAudioGuideScripts?.extractLivePageText?.() || '';
      const pageKey = window.HubAudioGuideScripts?.pageKeyFromPath?.() || '';
      // عند وجود تسجيل بصوت نايوش نكتفي بالنص المعتمد حتى لا يختلط بصوت المتصفح
      if (window.NaioshVoice?.has(governed)) return window.NaioshVoice.normalize(governed);
      let text = governed;
      if (live && !String(pageKey).startsWith('system:')) {
        text = `${governed} ${live}`.trim();
      }
      return text.replace(/\s+/g, ' ').trim();
    };

    const makeQueue = (text) => {
      const nv = window.NaioshVoice;
      if (!nv?.has(text)) return chunkText(text);
      const parts = nv.sentences(text);
      return parts.every((p) => nv.has(p)) ? parts : [text];
    };

    const refreshPreview = () => {
      const text = buildScript();
      if (previewEl) previewEl.textContent = text.slice(0, 700) + (text.length > 700 ? '…' : '');
      return text;
    };

    const cancelSpeech = () => {
      try {
        window.speechSynthesis?.cancel?.();
      } catch {
        /* ignore */
      }
      currentUtter = null;
      queue = [];
      queueIndex = 0;
      state = 'idle';
      setPlayingUi(false);
    };

    const speakNext = () => {
      if (!window.speechSynthesis) {
        setStatus('المتصفح لا يدعم القراءة الصوتية. جرّب Chrome أو Edge.');
        state = 'idle';
        setPlayingUi(false);
        return;
      }
      if (queueIndex >= queue.length) {
        state = 'idle';
        setPlayingUi(false);
        setStatus('انتهى الدليل الصوتي لهذه الصفحة.');
        return;
      }
      const meta = langMeta(lang);
      const utter = new SpeechSynthesisUtterance(queue[queueIndex]);
      utter.lang = meta.locale;
      utter.rate = rate;
      const useGender = isArabicLang() ? gender : 'female';
      utter.pitch = isArabicLang() ? pitchForGender(useGender) : 1;
      utter.naioshPitch = 1; // صوت نايوش بنبرته الأصلية
      const voice = pickVoice(meta.locale, useGender);
      if (voice) utter.voice = voice;
      utter.onend = () => {
        queueIndex += 1;
        if (state === 'playing') speakNext();
      };
      utter.onerror = () => {
        queueIndex += 1;
        if (state === 'playing') speakNext();
      };
      currentUtter = utter;
      state = 'playing';
      setPlayingUi(true);
      const genderLabel = isArabicLang() ? (gender === 'male' ? 'ذكر' : 'أنثى') : '';
      setStatus(
        `تشغيل… (${queueIndex + 1}/${queue.length}) · ${meta.label}${genderLabel ? ` · ${genderLabel}` : ''} · ${rate.toFixed(1)}×`
      );
      window.speechSynthesis.speak(utter);
    };

    const play = () => {
      if (!window.speechSynthesis) {
        setStatus('المتصفح لا يدعم Web Speech API.');
        return;
      }
      if (state === 'paused') {
        window.speechSynthesis.resume();
        state = 'playing';
        setPlayingUi(true);
        setStatus('استئناف التشغيل…');
        return;
      }
      cancelSpeech();
      const text = refreshPreview();
      if (!text) {
        setStatus('لا يوجد نص معتمد لهذه الصفحة.');
        return;
      }
      queue = makeQueue(text);
      queueIndex = 0;
      state = 'playing';
      // voices may load async
      const start = () => speakNext();
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) {
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.onvoiceschanged = null;
          start();
        };
        // fallback kick
        setTimeout(start, 250);
      } else {
        start();
      }
      writePrefs({ lang, rate, gender });
    };

    const toggleGender = () => {
      if (!isArabicLang()) {
        setStatus('تبديل صوت الذكر/الأنثى متاح مع اللغة العربية.');
        return;
      }
      gender = gender === 'male' ? 'female' : 'male';
      writePrefs({ lang, rate, gender });
      syncGenderUi();
      setStatus(gender === 'male' ? 'تم التبديل إلى صوت ذكر.' : 'تم التبديل إلى صوت أنثى.');
      if (state === 'playing' || state === 'paused') {
        const keepIndex = queueIndex;
        const keepQueue = queue.slice();
        try {
          window.speechSynthesis?.cancel?.();
        } catch {
          /* ignore */
        }
        queue = keepQueue.length ? keepQueue : makeQueue(refreshPreview());
        queueIndex = Math.min(keepIndex, Math.max(0, queue.length - 1));
        state = 'playing';
        speakNext();
      }
    };

    const pause = () => {
      if (state !== 'playing') return;
      try {
        window.speechSynthesis.pause();
        state = 'paused';
        setPlayingUi(false);
        setStatus('إيقاف مؤقت.');
      } catch {
        setStatus('تعذّر الإيقاف المؤقت في هذا المتصفح.');
      }
    };

    const stop = () => {
      cancelSpeech();
      setStatus('تم الإيقاف.');
    };

    const prevStep = () => {
      if (!queue.length) {
        const text = refreshPreview();
        queue = makeQueue(text);
        queueIndex = 0;
      }
      if (!queue.length) {
        setStatus('لا توجد خطوات صوتية في هذه الصفحة.');
        return;
      }
      try {
        window.speechSynthesis?.cancel?.();
      } catch {
        /* ignore */
      }
      queueIndex = Math.max(0, queueIndex - 1);
      state = 'playing';
      setOpen(true);
      speakNext();
      setStatus(`رجوع خطوة… (${queueIndex + 1}/${queue.length})`);
    };

    const goToTop = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setStatus('تم الرجوع لأعلى الصفحة.');
    };

    const goPageBack = () => {
      try {
        if (document.referrer && new URL(document.referrer).origin === window.location.origin && window.history.length > 1) {
          window.history.back();
          return;
        }
      } catch {
        /* ignore */
      }
      if (window.history.length > 1) {
        window.history.back();
        return;
      }
      window.location.href = `${ASSET_PREFIX}index.html`;
    };

    const setOpen = (next) => {
      open = next;
      panel.hidden = !open;
      panel.classList.toggle('is-open', open);
      if (open) refreshPreview();
    };

    const mountHeroIcon = () => {
      const hero =
        document.querySelector('section.hero') ||
        document.querySelector('.hero') ||
        document.querySelector('[aria-label*="هيرو"]');
      if (!hero || hero.querySelector('[data-hub-audio-hero]')) return;
      const style = window.getComputedStyle(hero);
      if (style.position === 'static') hero.style.position = 'relative';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hub-audio-hero-btn';
      btn.setAttribute('data-hub-audio-hero', '1');
      btn.setAttribute('aria-label', 'الدليل الصوتي المحوكم لنايوش هوب');
      btn.title = 'الدليل الصوتي المحوكم';
      btn.innerHTML = '<i class="fas fa-headphones" aria-hidden="true"></i><span>الدليل الصوتي</span>';
      btn.addEventListener('click', () => {
        setOpen(true);
        play();
      });
      hero.appendChild(btn);
    };

    fab.addEventListener('click', () => {
      if (!open) {
        setOpen(true);
        play();
        return;
      }
      setOpen(false);
    });
    root.querySelector('[data-hub-audio-close]')?.addEventListener('click', () => setOpen(false));
    root.querySelectorAll('[data-hub-audio-play]').forEach((el) => el.addEventListener('click', play));
    root.querySelectorAll('[data-hub-audio-pause]').forEach((el) => el.addEventListener('click', pause));
    root.querySelectorAll('[data-hub-audio-stop]').forEach((el) => el.addEventListener('click', stop));
    root.querySelectorAll('[data-hub-audio-prev-step]').forEach((el) => el.addEventListener('click', prevStep));
    root.querySelectorAll('[data-hub-audio-to-top]').forEach((el) => el.addEventListener('click', goToTop));
    root.querySelectorAll('[data-hub-page-back]').forEach((el) => el.addEventListener('click', goPageBack));
    root.querySelectorAll('[data-hub-audio-gender]').forEach((el) => el.addEventListener('click', toggleGender));

    langSelect.addEventListener('change', () => {
      lang = langSelect.value;
      writePrefs({ lang, rate, gender });
      syncGenderUi();
      refreshPreview();
      if (state === 'playing' || state === 'paused') {
        cancelSpeech();
        play();
      }
    });

    rateInput.addEventListener('input', () => {
      rate = Number(rateInput.value) || 1;
      rateLabel.textContent = `${rate.toFixed(1)}×`;
      writePrefs({ lang, rate, gender });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && open) setOpen(false);
    });

    mountHeroIcon();
    syncGenderUi();
    refreshPreview();
    setStatus('جاهز. اختَر اللغة وصوت الذكر/الأنثى ثم اضغط تشغيل.');

    window.HubAudioGuide = {
      open: () => setOpen(true),
      close: () => setOpen(false),
      play,
      pause,
      stop,
      prevStep,
      goToTop,
      goPageBack,
      toggleGender,
      setGender: (value) => {
        gender = value === 'male' ? 'male' : 'female';
        writePrefs({ lang, rate, gender });
        syncGenderUi();
      },
      setLang: (id) => {
        if (!LANGS.some((l) => l.id === id)) return;
        lang = id;
        langSelect.value = id;
        writePrefs({ lang, rate, gender });
        syncGenderUi();
        refreshPreview();
      },
      setRate: (value) => {
        const next = Math.min(SPEED_MAX, Math.max(SPEED_MIN, Number(value) || 1));
        rate = next;
        rateInput.value = String(next);
        rateLabel.textContent = `${next.toFixed(1)}×`;
        writePrefs({ lang, rate, gender });
      },
      LANGS,
    };
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      init().catch(() => {});
    });
  } else {
    init().catch(() => {});
  }
})();
