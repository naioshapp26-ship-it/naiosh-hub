/*
 * Site banner (part of C-01): fills the pinned announcement banner with information
 * from the site and changes what it shows once a day (Asia/Riyadh midnight).
 *
 * Sources:
 *  - Systems and services of the hub (FACTS below, taken from hub-ready-sites.js)
 *  - Newest published articles   GET /api/hub/articles/public
 *  - Upcoming published events   GET /api/hub/events/public
 *
 * The day's picks are cached in localStorage so every page shows the same
 * banner all day and the APIs are called at most once a day per browser.
 */
(function () {
  'use strict';

  var TIME_ZONE = 'Asia/Riyadh';
  var ITEMS_PER_DAY = 4;
  var CACHE_KEY = 'hubSiteBanner.v2';
  var BRAND = 'نايوش هوب 360';
  var SEP = '   ✦   ';

  var FACTS = [
    'نايوش إي آر بي: المبيعات · المخزون · المالية · الموارد',
    'نايس: رؤية لحظية للعمليات والعملاء',
    'نايوش فيت: اشتراكات وبرامج ومتابعة',
    'أكاديمية نايوش: دورات وشهادات ومسارات',
    'نايوش لو: عقود وقضايا وامتثال',
    'سمارتكس: قاعات افتراضية واجتماعات تفاعلية',
    'إيديو سمارتكس: إدارة أنظمة تعليمية متكاملة',
    'نظام التعلم LMS: مسارات ومحتوى وتقييم',
    'إدارة علاقات العملاء CRM: عملاء محتملون وخط مبيعات ودعم',
    'الفروع: شبكة فروع نايوش العالمية',
    'الحاضنات القطاعية: بيئة تشغيل جاهزة لكل قطاع',
    'المنصات التشغيلية: فعّل ما تحتاجه منشأتك من حساب واحد',
    'مكتبي: مكتبك الإلكتروني واختصارات مساحتك والأنظمة الحية',
    'استوديو الإعلانات: ارفع إعلانك واظهره على الرئيسية والفروع والمنصات',
    'نظام الأرشفة: أرشفة وتصنيف وبحث للمستندات',
    'استوديو الفعاليات: تذاكر وبث واستضافة',
    'مركز المعلمين: أدوات المعلم والمحتوى والشهادات',
    'حاضنة السلامة والصحة المهنية',
    'قناتي: قناتك الخاصة لرفع الفيديوهات وربط يوتيوب',
    'المشاريع الجانبية: اكتشف فرص دخل جديدة واختبرها داخل هوب',
    'سجل الأنظمة: كل أنظمة نايوش وبوابة الذكاء الاصطناعي في مكان واحد',
    'شراكاتي: شراكات التشغيل والأكاديمية والتسويق',
    'دردشة داخلية بين الفرق والفروع وغرفة العمليات',
    'آلية التشغيل: ادخل · اشترِ · شغّل',
    'سجل الأنظمة: كل الأنظمة والمواقع الجاهزة في مكان واحد'
  ];

  function todayKey() {
    try {
      /* en-CA gives YYYY-MM-DD */
      return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());
    } catch (e) {
      return new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(0, 10);
    }
  }

  function dayNumber(key) {
    var p = key.split('-');
    return Math.floor(Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000);
  }

  function readCache(key) {
    try {
      var c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      return c && c.day === key && Array.isArray(c.items) && c.items.length ? c.items : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(key, items) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ day: key, items: items }));
    } catch (e) {}
  }

  function getJson(url) {
    if (!window.fetch) return Promise.resolve(null);
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (ctrl) ctrl.abort();
    }, 5000);
    return fetch(url, { headers: { Accept: 'application/json' }, signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .catch(function () {
        return null;
      })
      .finally(function () {
        clearTimeout(timer);
      });
  }

  function clean(text, max) {
    var t = String(text || '').replace(/\s+/g, ' ').trim();
    return t.length > max ? t.slice(0, max - 1) + '…' : t;
  }

  /* Live items: the newest article and the next upcoming event, if any. */
  function liveItems(key) {
    var base = /\/systems\//.test(location.pathname) ? '../' : '/';
    return Promise.all([getJson(base + 'api/hub/articles/public'), getJson(base + 'api/hub/events/public')]).then(
      function (res) {
        var out = [];
        var articles = (res[0] && res[0].items) || [];
        articles
          .filter(function (a) {
            return a && a.title;
          })
          .sort(function (a, b) {
            return String(b.publishedAt || b.updatedAt || '').localeCompare(String(a.publishedAt || a.updatedAt || ''));
          })
          .slice(0, 2)
          .forEach(function (a) {
            out.push('مقال جديد: ' + clean(a.title, 70));
          });
        var events = (res[1] && res[1].items) || [];
        events
          .filter(function (e) {
            return e && e.name && !e.archived && String(e.startDate || '') >= key;
          })
          .sort(function (a, b) {
            return String(a.startDate).localeCompare(String(b.startDate));
          })
          .slice(0, 2)
          .forEach(function (e) {
            out.push('فعالية قادمة: ' + clean(e.name, 60) + ' — ' + e.startDate);
          });
        return out;
      }
    );
  }

  /* Rotates through FACTS by day, so each day shows the next few. */
  function dailyFacts(key) {
    var start = (dayNumber(key) * ITEMS_PER_DAY) % FACTS.length;
    var out = [];
    for (var i = 0; i < ITEMS_PER_DAY; i++) out.push(FACTS[(start + i) % FACTS.length]);
    return out;
  }

  function render(items) {
    var track = document.getElementById('announcement-track');
    if (!track) return;
    track.textContent = [BRAND].concat(items).join(SEP);
    /* Keep the same reading speed whatever the text length (~90px/s). */
    var distance = track.scrollWidth + window.innerWidth;
    track.style.animationDuration = Math.max(20, Math.round(distance / 90)) + 's';
  }

  function run() {
    if (!document.getElementById('announcement-track')) return;
    var key = todayKey();
    var cached = readCache(key);
    if (cached) {
      render(cached);
      return;
    }
    var facts = dailyFacts(key);
    render(facts);
    liveItems(key).then(function (live) {
      var items = live.concat(facts).slice(0, ITEMS_PER_DAY + 2);
      writeCache(key, items);
      render(items);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
