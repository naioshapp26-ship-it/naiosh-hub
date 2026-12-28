/**
 * دومينات الأنظمة الحية المعروضة في هوب
 * أضف هنا أي نظام جديد لما يوصّل الدومين من العميل.
 */
(() => {
  'use strict';

  const LIVE = {
    ERP: {
      url: 'https://web-production-419e2.up.railway.app/',
      domain: 'naiosherp.com',
      openInNewTab: true,
      label: 'نايوش إي آر بي (مباشر)',
    },
    NAIS: {
      url: 'https://www.naioshnais.com/',
      domain: 'www.naioshnais.com',
      openInNewTab: true,
      label: 'نايس (مباشر)',
    },
    LAW: {
      url: 'https://naiosh-law-production.up.railway.app/',
      domain: 'naioshlaw.com',
      openInNewTab: true,
      label: 'نايوش لو (مباشر)',
    },
    ACADEMY: {
      url: 'https://www.naioshacademy.com/',
      domain: 'www.naioshacademy.com',
      openInNewTab: true,
      label: 'أكاديمية نايوش (مباشر)',
    },
    FIT: {
      url: 'https://www.naioshfit.com/',
      domain: 'www.naioshfit.com',
      openInNewTab: true,
      label: 'نايوش فيت (مباشر)',
    },
    SMARTX: {
      url: 'https://smrttx.com/',
      domain: 'smrttx.com',
      openInNewTab: true,
      label: 'سمارتكس (مباشر)',
    },
    EDUSMARTX: {
      url: 'https://edusmrttx.com/',
      domain: 'edusmrttx.com',
      openInNewTab: true,
      label: 'إيديو سمارتكس (مباشر)',
    },
    EDUNAIOSH: {
      url: 'https://edunaiosh.com/',
      domain: 'edunaiosh.com',
      openInNewTab: true,
      label: 'نايوش (مباشر)',
    },
    /** نظام تحليل البيانات المستقل — NAIOSH Intelligence */
    ANALYSIS: {
      url: 'https://www.naioshai.com/',
      domain: 'www.naioshai.com',
      loginUrl: 'https://www.naioshai.com/#login',
      signupUrl: 'https://www.naioshai.com/',
      openInNewTab: true,
      label: 'نايوش للتحليل (مباشر)',
    },
  };

  const get = (code) => LIVE[String(code || '').toUpperCase()] || null;
  const url = (code) => get(code)?.url || null;
  const isLive = (code) => Boolean(url(code));

  window.HubLiveSystems = { LIVE, get, url, isLive };
})();
