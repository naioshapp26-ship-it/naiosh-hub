/**
 * مصادر معلومات القرين الذكي.
 * يقرأ نفس الملفات التي تبني صفحات هوب (الأنظمة، مركز المعلومات، السياسات، الأدلة، المتجر…)
 * إضافة إلى البيانات الحية المنشورة (المقالات، الفعاليات، المنتجات، فهرس البحث).
 * لا توجد نسخة ثانية من المحتوى: أي تعديل على المصدر يظهر هنا بعد النشر.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const ABOUT_HREFS = ['/about.html', '/hub-checklist.html', '/global-os.html'];
const LIVE_TTL_MS = 60 * 1000;
const MAX_TEXT = 1400;

/** صفحات الموقع العامة التي يُقرأ نصها كما هو (لا تُضاف صفحات الإدارة هنا) */
const PUBLIC_PAGES = [
  'about.html', 'privacy.html', 'terms.html', 'refund.html', 'sla.html', 'support.html', 'trial.html',
  'membership.html', 'create-account.html', 'register.html', 'register-freelancer.html', 'consultation.html',
  'complaints.html', 'suggestions.html', 'book-incubator.html', 'book-office.html', 'book-platform.html',
  'rent-systems.html', 'services.html', 'cost-reduction.html', 'quality.html', 'partnerships.html',
  'publish-research.html', 'competitions.html', 'systems-instructions.html', 'user-path.html', 'operating.html',
];

/* ---------- قراءة ملفات الواجهة ---------- */

/** يشغّل ملف بيانات من js/ داخل سياق معزول ويعيد الكائن الذي يضعه على window */
function loadBrowserData(file, globalName) {
  const noop = () => {};
  const document = {
    readyState: 'loading',
    addEventListener: noop,
    querySelector: () => null,
    querySelectorAll: () => [],
    getElementById: () => null,
    createElement: () => ({}),
    documentElement: {},
    body: null,
    head: null,
  };
  const storage = { getItem: () => null, setItem: noop, removeItem: noop };
  const window = {
    document,
    localStorage: storage,
    sessionStorage: storage,
    location: { pathname: '/', search: '', hash: '', href: '' },
    addEventListener: noop,
    dispatchEvent: noop,
  };
  window.window = window;
  const context = vm.createContext({
    window,
    document,
    localStorage: storage,
    sessionStorage: storage,
    location: window.location,
    navigator: {},
    console: { log: noop, warn: noop, error: noop, info: noop },
    setTimeout: noop,
    URL,
  });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', file), 'utf8'), context, { filename: file, timeout: 2000 });
  return window[globalName] || null;
}

function htmlToText(html) {
  return String(html)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|svg|nav|header|footer|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#\d+;|&[a-z]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const join = (...parts) =>
  parts
    .flat()
    .map((p) => (p == null ? '' : String(p).trim()))
    .filter(Boolean)
    .join(' · ');
const line = (label, value) => {
  const v = Array.isArray(value) ? value.filter(Boolean).join('، ') : value;
  return v || v === 0 ? `${label}: ${v}` : '';
};

/** يحوّل الرابط إلى مسار داخلي مطلق أو رابط https، ويرفض أي شيء آخر */
function safeHref(href) {
  const h = String(href || '').trim();
  if (/^https:\/\//i.test(h)) return h;
  if (!h || /^[a-z][a-z0-9+.-]*:/i.test(h) || h.startsWith('//') || h.startsWith('#')) return '';
  return h.startsWith('/') ? h : `/${h.replace(/^\.\//, '')}`;
}

function doc(kind, title, text, href = '', extra = {}) {
  return { kind, title: String(title || '').trim(), text: String(text || '').slice(0, MAX_TEXT), href: safeHref(href), ...extra };
}

/* ---------- المصادر الثابتة ---------- */

const STATIC_SOURCES = {
  'صفحات الأنظمة'() {
    return require('../scripts/landing-content').flatMap((s) => landingDocs(s, 'نظام', `/systems/${s.slug}`));
  },
  'صفحات القطاعات'() {
    return require('../scripts/sector-content').flatMap((s) => landingDocs(s, 'حل قطاعي', `/sectors/${s.slug}`));
  },
  'المواقع المباشرة'() {
    const { LIVE } = loadBrowserData('hub-live-systems.js', 'HubLiveSystems');
    return Object.entries(LIVE).map(([code, s]) =>
      doc('نظام', s.label, join(`الرمز: ${code}`, 'نظام مباشر يعمل على موقعه الخاص', line('الموقع', s.domain)), s.url)
    );
  },
  'سجل الأنظمة'() {
    const { APPS } = loadBrowserData('hub-marketplace-data.js', 'HubMarketplaceData');
    return APPS.filter((a) => a.status === 'active').map((a) =>
      doc('نظام', a.nameAr, join(`الرمز: ${a.code}`, line('التصنيف', a.category), a.desc || a.description), a.hubPath || a.url)
    );
  },
  'المنصات السيادية'() {
    const { list } = loadBrowserData('sovereign-platforms.js', 'HubSovereignPlatforms');
    return list.map((p) => doc('منصة', p.nameAr, join(p.role, p.desc), `platforms.html#${String(p.code).toLowerCase()}`));
  },
  'نظام التشغيل العالمي'() {
    const d = loadBrowserData('hub-global-os-data.js', 'HubGlobalOsData');
    return [
      doc('معلومة', d.brand.nameAr, join(d.brand.rule, d.brand.equation, d.brand.mantra), 'global-os.html'),
      ...d.systems.map((s) => doc('نظام', s.nameAr, join(s.nameEn, s.goal), s.href)),
      ...d.layers.map((l) => doc('معلومة', `طبقة ${l.ar}`, l.desc, 'global-os.html')),
    ];
  },
  'خدمات كل نظام'() {
    const { SYSTEM_SERVICES, PRINCIPLES } = loadBrowserData('hub-operating-model.js', 'HubOperatingModel');
    return [
      ...Object.entries(SYSTEM_SERVICES).map(([code, list]) =>
        doc('نظام', `خدمات نظام ${code}`, list.map((s) => s.nameAr).join('، '), 'operating.html')
      ),
      ...PRINCIPLES.map((p) => doc('معلومة', `مبدأ تشغيل: ${p.title}`, join(p.summary, p.detail), 'operating.html')),
    ];
  },
  'مركز المعلومات'() {
    const { PAGES } = loadBrowserData('hub-info-center-pages.js', 'HubInfoCenterPages');
    const k = loadBrowserData('hub-knowledge-center.js', 'HubKnowledgeCenter');
    return [
      ...PAGES.map((p) => doc('مركز المعلومات', p.shortTitle || p.title, join(p.title, p.subtitle, p.keywords), p.href)),
      ...k.KNOWLEDGE.map((x) =>
        doc('مركز المعلومات', x.title, join(x.type, x.summary, line('الجمهور', x.role), x.keywords), x.links?.[0]?.href || 'info-center.html')
      ),
      ...k.OPERATIONS.map((x) =>
        doc(
          'إجراء تشغيل',
          x.title,
          join(line('الهدف', x.goal), line('الصلاحية', x.permission), line('المدخلات', x.inputs), line('الخطوات', x.steps?.join(' ← ')), line('الناتج', x.output)),
          x.links?.[0]?.href || 'info-center.html'
        )
      ),
      ...k.COURSES.map((x) => doc('تدريب', x.title, join(line('الدور', x.role), line('الوحدات', x.units)), 'info-center.html')),
    ];
  },
  'أدلة التشغيل'() {
    const { MANUALS, MATRIX } = loadBrowserData('hub-ops-manuals.js', 'HubOpsManuals');
    return [
      ...MANUALS.flatMap((m) =>
        (m.procedures || []).map((p) =>
          doc('دليل تشغيل', p.title, join(m.title, line('من ينفّذ', p.who), line('الخطوات', p.does), line('بعدها', p.after)), 'ops-manuals.html')
        )
      ),
      doc('دليل تشغيل', 'مصفوفة الأدوار والصلاحيات', MATRIX.map((m) => `${m.role}: ${m.access}`).join(' · '), 'ops-manuals.html'),
    ];
  },
  'مواصفات المحركات'() {
    const { MODULES } = loadBrowserData('hub-engine-specs.js', 'HubEngineSpecs');
    return MODULES.map((m) =>
      doc('مواصفات', m.title, join(m.goal, line('المستخدمون', m.users), line('العمليات', m.ops), line('المسار', m.workflow)), m.href || 'engine-specs.html')
    );
  },
  'السياسات'() {
    const { SEED } = loadBrowserData('hub-policies-store.js', 'HubPoliciesStore');
    return SEED.filter((p) => p.status === 'published').map((p) =>
      doc('سياسة', p.title, join(p.summary, line('الجهة', p.department)), 'policies.html')
    );
  },
  'الخدمات'() {
    const { DEFAULT_SERVICES } = loadBrowserData('hub-services-catalog.js', 'HubServicesCatalog');
    return DEFAULT_SERVICES.map((s) => doc('خدمة', s.title, join('خدمة ضمن خدمات نايوش هوب', s.keywords), s.relatedHref || 'services.html'));
  },
  'الحلول'() {
    const { SEED_SOLUTIONS } = loadBrowserData('hub-solutions-data.js', 'HubSolutions');
    return SEED_SOLUTIONS.filter((s) => s.status === 'active').map((s) =>
      doc(
        'حل جاهز',
        s.name,
        join(s.fullDescription || s.description, line('لمن', s.audience), line('المخرجات', s.deliverables), line('المدة', s.duration), line('السعر', s.priceLabel)),
        'naiosh-solutions.html'
      )
    );
  },
  'الدورات والدبلومات'() {
    const { COURSES, DIPLOMAS } = loadBrowserData('hub-learning-catalog.js', 'HubLearningCatalog');
    const one = (kind, href) => (c) =>
      doc(
        kind,
        c.title,
        join(c.desc, line('المستوى', c.level), line('المدة', c.duration), line('الساعات', c.hours), line('السعر بالدولار', c.price), line('السعر بالنقاط', c.points), line('لمن', c.audience), line('ستتعلم', c.outcomes)),
        href
      );
    return [...COURSES.map(one('دورة', 'courses.html')), ...DIPLOMAS.map(one('دبلوم', 'diplomas.html'))];
  },
  'المتجر'() {
    const { STORE_ITEMS } = loadBrowserData('hub-marketplace-data.js', 'HubMarketplaceData');
    return STORE_ITEMS.filter((i) => i.status === 'active').map((i) =>
      doc('منتج في المتجر', i.title, join(i.desc, line('التصنيف', i.category), line('السعر بالدولار', i.price), line('السعر بالنقاط', i.points)), 'store.html')
    );
  },
  'الفروع'() {
    const { BRANCHES } = loadBrowserData('hub-branches-data.js', 'HubBranchesData');
    return [
      doc('فرع', 'قائمة فروع نايوش', `${BRANCHES.length} موقعًا: ${BRANCHES.map((b) => b.nameAr).join('، ')}`, 'branches.html'),
      ...BRANCHES.map((b) =>
        doc('فرع', b.nameAr, join(b.nameEn, line('النوع', b.type), line('ساعات العمل', b.hours), line('العنوان', b.address), line('الهاتف', b.phone)), 'branches.html')
      ),
    ];
  },
  'الحاضنات'() {
    const { INCUBATORS, SECTIONS } = loadBrowserData('hub-incubators-data.js', 'HubIncubatorsData');
    return [
      doc('حاضنة', 'أقسام الحاضنات', `${INCUBATORS.length} حاضنة في الأقسام: ${SECTIONS.map((s) => s.title).join('، ')}`, 'incubators.html'),
      ...INCUBATORS.map((i) => doc('حاضنة', `حاضنة ${i.name}`, line('القسم', i.sector), 'incubators.html')),
    ];
  },
  'القطاعات والفرص'() {
    const { SECTORS } = loadBrowserData('hub-sector-library.js', 'HubSectorLibrary');
    return SECTORS.map((s) =>
      doc(
        'قطاع أعمال',
        s.sectorNameAr,
        join(line('التخصصات', s.subSectors), line('المهارات', s.skills), line('احتياجات السوق', s.marketNeeds), line('فرص', (s.opportunityTemplates || []).map((o) => o.titleAr))),
        'side-projects.html'
      )
    );
  },
  'المشاريع الجانبية'() {
    const { projects } = JSON.parse(fs.readFileSync(path.join(ROOT, 'js', 'hub-side-projects-data.json'), 'utf8'));
    return projects.map((p) =>
      doc(
        'فكرة مشروع',
        p.title,
        join(line('رأس المال', p.capital), line('الصعوبة', p.difficulty), line('النوع', p.mode), line('العملاء', p.customers), line('المخاطر', p.risks), line('التراخيص', p.licenses), line('خطة 30 يومًا', p.plan30)),
        'side-projects.html',
        { weight: 0.55 }
      )
    );
  },
  'الوصف الوظيفي'() {
    const { ROLES } = loadBrowserData('hub-job-roles.js', 'HubJobRoles');
    return ROLES.map((r) => doc('وصف وظيفي', r.title, r.summary, 'job-roles.html', { weight: 0.8 }));
  },
  'صفحات الموقع'() {
    return PUBLIC_PAGES.filter((f) => fs.existsSync(path.join(ROOT, f))).flatMap((file) => {
      const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
      const title = htmlToText((/<title>([\s\S]*?)<\/title>/i.exec(html) || [])[1] || file).split('|')[0].trim();
      const text = htmlToText((/<body[\s\S]*<\/body>/i.exec(html) || [html])[0]);
      const chunks = [];
      for (let i = 0; i < text.length && chunks.length < 6; i += 1000) chunks.push(text.slice(i, i + 1100));
      return chunks.map((c) => doc('صفحة', title, c, file, { weight: 0.85 }));
    });
  },
};

function landingDocs(s, kind, href) {
  return [
    doc(kind, s.name || s.title, join(s.soon && 'الحالة: قريبًا، غير متاح بعد', s.title, s.tagline, s.desc, (s.features || []).map((f) => `${f.title}: ${f.text}`)), href, { weight: 1.3 }),
    ...(s.faq || []).map(([q, a]) => doc(kind, q, join(s.name, a), href)),
  ];
}

/* ---------- المصادر الحية ---------- */

const LIVE_SOURCES = {
  'الباقات'() {
    const { PACKAGES } = require('./hub-subscription-packages');
    return PACKAGES.map((p) =>
      doc('باقة', p.nameAr, join(`${p.points} نقطة`, p.priceUsd ? `${p.priceUsd} دولار` : 'مجانًا', p.descriptionAr), 'packages.html', { weight: 1.3 })
    );
  },
  'المقالات المنشورة'() {
    return (require('./hub-articles').readStore().articles || [])
      .filter((a) => a.status === 'published')
      .map((a) => doc('مقال', a.title, join(a.category, a.summary, htmlToText(a.body || '')), 'blog.html'));
  },
  'الفعاليات المنشورة'() {
    return (require('./hub-events').readStore().events || [])
      .filter((e) => e.status === 'published')
      .map((e) =>
        doc('فعالية', e.name, join(e.summary, line('التاريخ', e.startDate), line('الوقت', e.startTime), line('المدينة', e.city), e.pricing === 'paid' ? `${e.priceUsd} دولار` : 'مجانية'), 'events.html')
      );
  },
  'منتجات الأعضاء'() {
    const products = require('./hub-product-submissions');
    return products
      .listPublished()
      .map((s) => products.toStoreItem(s))
      .filter(Boolean)
      .map((i) => doc('منتج في المتجر', i.title || i.name, join(i.desc || i.description, line('السعر بالدولار', i.price)), 'store.html'));
  },
  'فهرس البحث'() {
    const file = path.join(ROOT, 'data', 'search-catalog.json');
    if (!fs.existsSync(file)) return [];
    return (JSON.parse(fs.readFileSync(file, 'utf8')).items || [])
      .filter((x) => x && x.status === 'published' && x.searchVisible !== false)
      .map((x) => doc('محتوى', x.title || x.name, join(x.summary || x.description, x.keywords), x.url || x.href || 'search.html'));
  },
};

function collect(sources) {
  const docs = [];
  for (const [name, read] of Object.entries(sources)) {
    try {
      docs.push(...read().filter((d) => d.title).map((d) => ({ ...d, source: name })));
    } catch (err) {
      // مصدر واحد معطّل لا يوقف القرين، لكنه يظهر في السجل
      console.error(`[companion] تعذّرت قراءة المصدر «${name}»:`, err.message);
    }
  }
  return docs;
}

/* ---------- البحث (BM25 مع تطبيع عربي) ---------- */

const STOP = new Set(
  'نايوش هوب 360 في من على الى عن مع هل ما ماذا هو هي هذا هذه ذلك كيف شو ايش وش وين اين متى بدي اريد ابغى ابي عندي عندكم لي لو سمحت انا انت كل او ان لا نعم يعني اللي التي الذي ثم قد كان تكون يكون الي the a an of to in is are how what and or for i my me do can'.split(' ')
);
/** كلمات الناس مقابل كلمات الموقع */
const SYNONYMS = {
  قديش: 'سعر', بكم: 'سعر', كم: 'سعر', تكلفه: 'سعر', اسعار: 'سعر', price: 'سعر', اشتراك: 'باقه', باقات: 'باقه',
  مرتجع: 'استرداد', استرجع: 'استرداد', ارجع: 'استرداد', الاسترجاع: 'استرداد', فلوسي: 'استرداد', بيت: 'منزلي', منزل: 'منزلي', قليل: 'منخفض',
  استرجاع: 'استرداد', refund: 'استرداد', موظفين: 'موظف', hr: 'موارد', محامي: 'محاماه', قانون: 'محاماه',
  كورس: 'دوره', كورسات: 'دوره', دورات: 'دوره', مخزن: 'مخزون', مستودع: 'مخزون', زباين: 'عملاء', زبون: 'عملاء', crm: 'عملاء',
  تواصل: 'دعم', مساعده: 'دعم', فروع: 'فرع', حاضنات: 'حاضنه', منصات: 'منصه', سياسات: 'سياسه', عياده: 'عيادات', مدرسه: 'مدارس',
};

function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[^\u0621-\u064Aa-z0-9]+/g, ' ')
    .trim();
}

function stem(word) {
  let w = word;
  if (/^[a-z0-9]+$/.test(w)) return w;
  const prefix = /^(وال|بال|كال|فال|ولل|ال|لل)/.exec(w);
  if (prefix && w.length - prefix[0].length >= 3) w = w.slice(prefix[0].length);
  w = SYNONYMS[w] || w;
  const suffix = /(ات|ون|ين|يه|ها|هم|كم|ه)$/.exec(w);
  if (suffix && w.length - suffix[0].length >= 3) w = w.slice(0, -suffix[0].length);
  return w;
}

function tokenize(s) {
  return normalize(s)
    .split(' ')
    .filter((w) => w.length > 1 && (SYNONYMS[w] || !STOP.has(w)))
    .map((w) => stem(SYNONYMS[w] || w));
}

function buildIndex(docs) {
  const postings = new Map();
  let total = 0;
  docs.forEach((d, i) => {
    // العنوان أهم من النص
    const title = tokenize(d.title);
    const terms = [...title, ...title, ...title, ...tokenize(d.text), ...tokenize(d.kind)];
    d.length = terms.length;
    total += terms.length;
    const tf = new Map();
    for (const t of terms) tf.set(t, (tf.get(t) || 0) + 1);
    for (const [t, n] of tf) {
      if (!postings.has(t)) postings.set(t, []);
      postings.get(t).push([i, n]);
    }
  });
  return { docs, postings, avg: total / (docs.length || 1) };
}

let staticDocs = null;
let cache = { at: 0, index: null };

function getIndex() {
  if (!staticDocs) staticDocs = collect(STATIC_SOURCES);
  if (!cache.index || Date.now() - cache.at > LIVE_TTL_MS) {
    cache = { at: Date.now(), index: buildIndex([...staticDocs, ...collect(LIVE_SOURCES)].map((d) => ({ ...d }))) };
  }
  return cache.index;
}

/** أفضل المقاطع المطابقة للسؤال، مع حد لكل نوع حتى لا يطغى مصدر واحد */
function search(query, { limit = 12, perKind = 4 } = {}) {
  const { docs, postings, avg } = getIndex();
  const terms = [...new Set(tokenize(query))];
  // سؤال عام مثل «ما هو نايوش هوب؟» لا يحوي كلمة مميزة — نعرّف بالمنصة
  if (!terms.length) return ABOUT_HREFS.flatMap((href) => docs.filter((d) => d.href === href).slice(0, 4));
  const scores = new Map();
  for (const t of terms) {
    const list = postings.get(t);
    if (!list) continue;
    const idf = Math.log(1 + (docs.length - list.length + 0.5) / (list.length + 0.5));
    for (const [i, n] of list) {
      const s = (idf * n * 2.2) / (n + 1.2 * (0.25 + (0.75 * docs[i].length) / avg));
      scores.set(i, (scores.get(i) || 0) + s);
    }
  }
  const ranked = [...scores].map(([i, s]) => ({ ...docs[i], score: s * (docs[i].weight || 1) })).sort((a, b) => b.score - a.score);
  const seen = new Set();
  const kinds = new Map();
  const out = [];
  for (const d of ranked) {
    const key = `${d.title}|${d.text.slice(0, 80)}`;
    if (seen.has(key) || (kinds.get(d.kind) || 0) >= perKind) continue;
    seen.add(key);
    kinds.set(d.kind, (kinds.get(d.kind) || 0) + 1);
    out.push(d);
    if (out.length >= limit) break;
  }
  return out;
}

function stats() {
  const bySource = {};
  for (const d of getIndex().docs) bySource[d.source] = (bySource[d.source] || 0) + 1;
  return { total: getIndex().docs.length, bySource };
}

module.exports = { search, stats, normalize, SOURCE_NAMES: [...Object.keys(STATIC_SOURCES), ...Object.keys(LIVE_SOURCES)] };
