#!/usr/bin/env node
/**
 * يبني صفحات هبوط الأنظمة في landing/<slug>.html من scripts/landing-content.js
 * الخادم يقدّمها على الروابط النظيفة /systems/<slug>
 *   node scripts/build-landing.js
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'landing');
const SITE = 'https://www.naioshhub.com';
const systems = require('./landing-content');
const sectors = require('./sector-content');

const esc = (v) =>
  String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

function page(s, base = 'systems') {
  const url = `${SITE}/${base}/${s.slug}`;
  const ogImage = s.media && s.media[0] ? SITE + s.media[0].src : `${SITE}/assets/hub-icon-512.png`;
  // After sign-up the trial continues where the system gets activated
  const next = encodeURIComponent(s.trialNext || `rent-systems.html?system=${s.launch || s.code}`);
  const trialHref = s.soon
    ? `/consultation.html?topic=interest&system=${s.code}`
    : `/create-account.html?intent=trial&system=${s.code}&next=${next}`;
  const trialLabel = s.soon ? 'سجّل اهتمامك' : 'ابدأ تجربة مجانية';
  const demoHref = `/consultation.html?topic=demo&system=${s.code}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: s.name,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: s.desc,
    url,
    publisher: { '@type': 'Organization', name: 'نايوش هوب', url: SITE },
  };
  const others = base === 'systems' ? systems.filter((o) => o.slug !== s.slug) : systems;

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(s.title)} | نايوش هوب</title>
  <meta name="description" content="${esc(s.desc)}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="ar_SA" />
  <meta property="og:site_name" content="نايوش هوب" />
  <meta property="og:title" content="${esc(s.name)} — ${esc(s.tagline)}" />
  <meta property="og:description" content="${esc(s.desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(s.name)} — ${esc(s.tagline)}" />
  <meta name="twitter:description" content="${esc(s.desc)}" />
  <meta name="twitter:image" content="${ogImage}" />
  <link rel="icon" href="/assets/hub-icon-192.png?v=official1" type="image/png" />
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <link rel="stylesheet" href="/css/hub-landing.css?v=4" />
  <script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body class="hub-landing" data-track-view="landing_view" data-track-system="${s.code}" data-system-code="${s.code}">
  <header class="ld-top">
    <a class="ld-brand" href="/"><img src="/assets/hub-icon-192.png?v=official1" alt="" width="36" height="36" /><span>نايوش هوب</span></a>
    <nav class="ld-nav" aria-label="الأنظمة">
      ${others.map((o) => `<a href="/systems/${o.slug}">${esc(o.name)}</a>`).join('\n      ')}
      <a href="/packages.html">الباقات</a>
    </nav>
    <a class="ld-btn ld-btn--sm" href="/login.html">دخول</a>
  </header>

  <main>
    <section class="ld-hero">
      <div class="ld-hero-text">
        <span class="ld-kicker"><i class="fas ${s.icon}" aria-hidden="true"></i> ${esc(s.name)}${s.soon ? ' <em class="ld-soon">قريبًا</em>' : ''}</span>
        <h1>${esc(s.tagline)}</h1>
        <p>${esc(s.desc)}</p>
        <div class="ld-ctas">
          <a class="ld-btn" href="${trialHref}" data-track="trial_click" data-track-system="${s.code}">${trialLabel}</a>
          <a class="ld-btn ld-btn--ghost" href="${demoHref}" data-track="demo_click" data-track-system="${s.code}">احجز عرضًا توضيحيًا</a>
        </div>
        <p class="ld-note"><i class="fas fa-circle-check" aria-hidden="true"></i> حساب واحد في نايوش هوب لكل أنظمتك</p>
      </div>
      <div class="ld-hero-art" aria-hidden="true"><i class="fas ${s.icon}"></i></div>
    </section>

    <section class="ld-section ld-problem">
      <h2>${esc(s.problem.title)}</h2>
      <ul>
        ${s.problem.points.map((p) => `<li><i class="fas fa-xmark" aria-hidden="true"></i> ${esc(p)}</li>`).join('\n        ')}
      </ul>
    </section>

${
  s.bundle
    ? `
    <section class="ld-section">
      <h2>الأنظمة المقترحة لك</h2>
      <p class="ld-lead">ابدأ بنظام واحد، وأضف الباقي من الحساب نفسه حين تحتاجه.</p>
      <div class="ld-features">
        ${s.bundle
          .map(
            (b) => `<a class="ld-feature ld-feature--link" href="${esc(b.href)}"><div class="ld-ico"><i class="fas ${b.icon}" aria-hidden="true"></i></div><h3>${esc(b.name)}</h3><p>${esc(b.text)}</p><span class="ld-more">التفاصيل والأسعار <i class="fas fa-arrow-left" aria-hidden="true"></i></span></a>`
          )
          .join('\n        ')}
      </div>
    </section>
`
    : ''
}${
  s.features
    ? `
    <section class="ld-section">
      <h2>كيف يساعدك ${esc(s.name)}؟</h2>
      <div class="ld-features">
        ${s.features
          .map(
            (f) => `<article class="ld-feature"><div class="ld-ico"><i class="fas ${f.icon}" aria-hidden="true"></i></div><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></article>`
          )
          .join('\n        ')}
      </div>
    </section>
`
    : ''
}${
  s.media && s.media.length
    ? `
    <section class="ld-section">
      <h2>من داخل النظام</h2>
      <div class="ld-media">
        ${s.media.map((m) => `<figure><img src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" /></figure>`).join('\n        ')}
      </div>
    </section>
`
    : ''
}
${
  base === 'systems'
    ? `
    <section class="ld-section" id="pricing">
      <h2>الأسعار والباقات</h2>
      <p class="ld-lead">رصيد نقاط واحد يكفي كل الأنظمة، بلا اشتراك شهري: الرصيد يبقى حتى تستهلك نقاطك. الأسعار بالريال السعودي (الدولار = 3.75 ريال) وشاملة ضريبة القيمة المضافة، والخدمات متاحة للأعضاء أصحاب صفحة العضوية.</p>
      <div class="ld-plans" data-ld-plans data-system="${s.code}">
        <div class="ld-plan ld-plan--ask">
          <h3>اعرف السعر المناسب لمنشأتك</h3>
          <p>احجز عرضًا توضيحيًا قصيرًا، ونرسل لك السعر حسب عدد المستخدمين واحتياجك.</p>
          <a class="ld-btn" href="${demoHref}" data-track="demo_click" data-track-system="${s.code}">احجز عرضًا توضيحيًا</a>
        </div>
      </div>
    </section>
`
    : ''
}${
  s.testimonials && s.testimonials.length
    ? `
    <section class="ld-section">
      <h2>ماذا يقول عملاؤنا</h2>
      <div class="ld-quotes">
        ${s.testimonials.map((t) => `<blockquote><p>«${esc(t.text)}»</p><cite>${esc(t.name)} — ${esc(t.org)}</cite></blockquote>`).join('\n        ')}
      </div>
    </section>
`
    : ''
}
    <section class="ld-section">
      <h2>أسئلة شائعة</h2>
      <div class="ld-faq">
        ${s.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </section>

    <section class="ld-final">
      <h2>جاهز تبدأ مع ${esc(s.name)}؟</h2>
      <div class="ld-ctas">
        <a class="ld-btn" href="${trialHref}" data-track="trial_click" data-track-system="${s.code}">${trialLabel}</a>
        <a class="ld-btn ld-btn--ghost-light" href="${demoHref}" data-track="demo_click" data-track-system="${s.code}">احجز عرضًا توضيحيًا</a>
      </div>
    </section>
  </main>

  <footer class="ld-foot">
    <a href="/about.html">من نحن</a> · <a href="/packages.html">الباقات</a> · <a href="/privacy.html">الخصوصية</a> · <a href="/terms.html">الشروط</a> · <a href="/refund.html">الاسترجاع</a> · <a href="/sla.html">مستوى الخدمة</a> · <a href="/support.html">تواصل معنا</a>
    <div>© 2026 نايوش هوب</div>
  </footer>

  <script src="/js/hub-pricing.js?v=3"></script>
  <script src="/js/hub-landing.js?v=2" defer></script>
  <script src="/js/hub-track.js?v=1" defer></script>
  <script src="/js/hub-toast.js?v=1"></script>
  <script src="/js/hub-codes-data.js?v=1" defer></script>
  <script src="/js/hub-codes.js?v=1" defer></script>
</body>
</html>
`;
}

fs.mkdirSync(OUT, { recursive: true });
systems.forEach((s) => {
  fs.writeFileSync(path.join(OUT, `${s.slug}.html`), page(s), 'utf8');
  console.log(`landing/${s.slug}.html → /systems/${s.slug}`);
});
sectors.forEach((s) => {
  fs.writeFileSync(path.join(OUT, `sector-${s.slug}.html`), page(s, 'sectors'), 'utf8');
  console.log(`landing/sector-${s.slug}.html → /sectors/${s.slug}`);
});
